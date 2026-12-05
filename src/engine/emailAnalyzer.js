import { FREE_EMAIL_DOMAINS, SUSPICIOUS_TLDS } from "../data/officialDomains.js";

export function analyzeEmail(email, claimedIdentity) {
  const findings = [];
  const parts = email.toLowerCase().split("@");
  if (parts.length !== 2) return findings;
  const domain = parts[1];

  const officialClaims = ["Bank", "Police / CBI / Court", "Courier", "Government / Tax", "Job / Investment"];
  if (FREE_EMAIL_DOMAINS.has(domain)) {
    if (officialClaims.includes(claimedIdentity)) {
      findings.push({
        ruleId: "EMAIL_FREE_PROVIDER_OFFICIAL",
        category: "Email",
        severity: "high",
        weight: 35,
        title: `Free email provider (${domain}) used for official claim`,
        explanation: `Someone claiming to represent ${claimedIdentity} is using a free email service (${domain}). While a free email address is a contextual warning and not proof of fraud, real institutions normally use their own official domain.`,
        matchedText: email,
        entityKey: email.toLowerCase(),
        recommendedAction: "Verify the sender through the organization's official website."
      });
    } else {
      findings.push({
        ruleId: "EMAIL_FREE_PROVIDER_INFO",
        category: "Email",
        severity: "info",
        weight: 0,
        title: `Free email provider (${domain})`,
        explanation: "This email uses a free consumer email provider. Treat unsolicited requests cautiously.",
        matchedText: email,
        entityKey: email.toLowerCase(),
        recommendedAction: "Verify the sender independently if they ask for money or details."
      });
    }
    return findings;
  }

  if (SUSPICIOUS_TLDS.some(tld => domain.endsWith(tld))) {
    findings.push({
      ruleId: "EMAIL_SUSPICIOUS_TLD",
      category: "Email",
      severity: "medium",
      weight: 25,
      title: "Email domain uses unusual extension",
      explanation: `The email domain "${domain}" uses a high-abuse extension.`,
      matchedText: email,
      entityKey: domain,
      recommendedAction: "Do not trust unexpected emails from unfamiliar domains."
    });
  }

  if (domain.includes("xn--")) {
    findings.push({
      ruleId: "EMAIL_PUNYCODE",
      category: "Email",
      severity: "high",
      weight: 35,
      title: "Punycode lookalike email domain",
      explanation: `The email domain "${domain}" uses Punycode (xn--) which can mimic trusted brands.`,
      matchedText: email,
      entityKey: domain,
      recommendedAction: "Do not reply or open attachments."
    });
  }

  return findings;
}
