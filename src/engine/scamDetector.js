import { CHANNEL_ADVICE, IDENTITY_ADVICE } from "../data/scamExamples.js";
import { extractEntities } from "./entityExtractor.js";
import { analyzePhone } from "./phoneAnalyzer.js";
import { analyzeSMSSender } from "./smsAnalyzer.js";
import { analyzeURL } from "./urlAnalyzer.js";
import { analyzeEmail } from "./emailAnalyzer.js";
import { analyzeTextPatterns } from "./textAnalyzer.js";
import { calculateRiskScore } from "./riskCalculator.js";

export function inferChannelFromText(text) {
  const lower = (text || "").toLowerCase();
  if (lower.includes("video call") || lower.includes("skype") || lower.includes("digital arrest")) return "Video Call";
  if (lower.includes("whatsapp") || lower.includes("wa.me")) return "WhatsApp";
  if (/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(text) && (lower.includes("subject") || lower.includes("dear ") || lower.includes("regards"))) return "Email";
  if (/\b[A-Z]{2}-[A-Z0-9]{4,9}\b/.test(text)) return "SMS";
  if (/https?:\/\/|www\.|t\.me\//i.test(text)) return "SMS";
  return "Phone Call";
}

export function detectClaimedIdentity(text, explicitIdentity) {
  if (explicitIdentity) return explicitIdentity;
  const lower = (text || "").toLowerCase();
  if (/\b(cbi|police|inspector|court|arrest|warrant|fir|narcotics|cyber\s*cell|ed\b)\b/.test(lower)) return "Police / CBI / Court";
  if (/\b(sbi|hdfc|icici|axis|bank|kyc|paytm|phonepe|upi|yono|debit card|credit card|account.*blocked)\b/.test(lower)) return "Bank";
  if (/\b(fedex|dhl|india\s*post|parcel|courier|customs|package)\b/.test(lower)) return "Courier";
  if (/\b(work from home|earn\s*rs|per day|job|hr\.|registration fee|investment|trading|part.?time|telegram)\b/.test(lower)) return "Job / Investment";
  if (/\b(income\s*tax|uidai|aadhaar|pan\s*card|electricity|bescom|government|parivahan)\b/.test(lower)) return "Government / Tax";
  if (/\b(mom|dad|brother|sister|uncle|aunt|friend|relative)\b/.test(lower)) return "Family or Friend";
  return "Someone Else";
}

export function generateRecommendations(channel, identity) {
  return {
    channelTitle: `${channel} Safety Advice`,
    channelTips: CHANNEL_ADVICE[channel] || CHANNEL_ADVICE["Phone Call"],
    identityTitle: `Verifying "${identity}" Safely`,
    identityTips: IDENTITY_ADVICE[identity] || IDENTITY_ADVICE["Someone Else"]
  };
}

export function runScamScan(payload) {
  const rawText = payload.rawText || "";
  const entities = extractEntities(rawText);
  const channel = payload.channel || inferChannelFromText(rawText);
  const identity = detectClaimedIdentity(rawText, payload.identity);

  const rawFindings = [];
  const highlights = [];

  for (const p of entities.phones) {
    const pf = analyzePhone(p);
    rawFindings.push(...pf);
    highlights.push({
      start: p.index,
      end: p.index + p.raw.length,
      color: "orange",
      title: pf[0]?.title || "Phone number",
      reason: pf[0]?.explanation || "Phone number detected."
    });
  }

  for (const u of entities.urls) {
    const uf = analyzeURL(u.value);
    rawFindings.push(...uf);
    highlights.push({
      start: u.index,
      end: u.index + u.raw.length,
      color: "red",
      title: uf[0]?.title || "Extracted Link",
      reason: uf[0]?.explanation || "Link detected. Inspect the domain before opening."
    });
  }

  for (const em of entities.emails) {
    const ef = analyzeEmail(em.value, identity);
    rawFindings.push(...ef);
    highlights.push({
      start: em.index,
      end: em.index + em.raw.length,
      color: "orange",
      title: ef[0]?.title || "Email address",
      reason: ef[0]?.explanation || "Email address detected."
    });
  }

  if (channel === "SMS" && payload.primaryInput && entities.smsSenders.length === 0 && entities.phones.length === 0) {
    rawFindings.push(...analyzeSMSSender(payload.primaryInput, identity));
  } else {
    for (const s of entities.smsSenders) {
      rawFindings.push(...analyzeSMSSender(s.value, identity));
    }
  }

  const textAnalysis = analyzeTextPatterns(rawText);
  rawFindings.push(...textAnalysis.findings);
  highlights.push(...textAnalysis.highlights);

  if (payload.quickChecks) {
    if (payload.quickChecks.unexpected) {
      rawFindings.push({
        ruleId: "QC_UNEXPECTED",
        category: "Context",
        severity: "medium",
        weight: 10,
        title: "Unexpected unsolicited contact",
        explanation: "They contacted you first when you were not expecting it.",
        matchedText: "Guided check",
        entityKey: "QC_UNEXPECTED",
        recommendedAction: "Be extra cautious with unsolicited approaches."
      });
    }
    if (payload.quickChecks.authority) {
      rawFindings.push({
        ruleId: "QC_AUTHORITY",
        category: "Context",
        severity: "medium",
        weight: 15,
        title: "Claims official authority",
        explanation: "They claim to represent an official organization or trusted company.",
        matchedText: "Guided check",
        entityKey: "QC_AUTHORITY",
        recommendedAction: "Verify using official contact details you look up yourself."
      });
    }
    if (payload.quickChecks.action) {
      rawFindings.push({
        ruleId: "QC_ACTION",
        category: "Context",
        severity: "medium",
        weight: 15,
        title: "Requests clicking, installing, or switching apps",
        explanation: "Pushing victims to click links, install apps, or move to another app is a common scam tactic.",
        matchedText: "Guided check",
        entityKey: "QC_ACTION",
        recommendedAction: "Do not install apps or follow links from unverified contacts."
      });
    }
  }

  const scored = calculateRiskScore(rawFindings);
  const recommendations = generateRecommendations(channel, identity);

  return {
    ...scored,
    channel,
    identity,
    entities,
    highlights,
    rawInput: rawText,
    recommendations
  };
}
