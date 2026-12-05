import { HIGH_RISK_COUNTRY_CODES } from "../data/officialDomains.js";

export function analyzePhone(phoneObj) {
  const findings = [];
  const { raw, hasPlus, digits, normalized } = phoneObj;

  const sortedCodes = [...HIGH_RISK_COUNTRY_CODES].sort((a, b) => b.length - a.length);
  const matchedHighRiskCode = hasPlus ? sortedCodes.find(code => normalized.startsWith(code)) : null;

  if (matchedHighRiskCode) {
    findings.push({
      ruleId: "PHONE_FOREIGN_HIGH_RISK",
      category: "Phone Number",
      severity: "high",
      weight: 40,
      title: `Foreign number (${matchedHighRiskCode})`,
      explanation: `This number uses country code ${matchedHighRiskCode}. Unexpected calls or messages from foreign codes are a common scam signal, though country codes alone are contextual warnings and not proof of fraud.`,
      matchedText: raw,
      entityKey: normalized,
      recommendedAction: "Do not answer or call back unless you personally know someone in that country."
    });
    return findings;
  }

  if (hasPlus && normalized.startsWith("+91")) {
    const rest = digits.slice(2);
    if (rest.length !== 10) {
      findings.push({
        ruleId: "PHONE_INVALID_91_LEN",
        category: "Phone Number",
        severity: "medium",
        weight: 20,
        title: "Incorrect +91 phone number length",
        explanation: "Indian mobile numbers after +91 must be exactly 10 digits. Unusual lengths can indicate spoofing or VoIP masking.",
        matchedText: raw,
        entityKey: normalized,
        recommendedAction: "Verify the contact independently before responding."
      });
    } else if (!/^[6-9]/.test(rest)) {
      findings.push({
        ruleId: "PHONE_UNUSUAL_IN_FORMAT",
        category: "Phone Number",
        severity: "medium",
        weight: 15,
        title: "Unusual Indian mobile format",
        explanation: "Standard Indian mobile numbers begin with 6, 7, 8, or 9.",
        matchedText: raw,
        entityKey: normalized,
        recommendedAction: "Check the number independently."
      });
    } else {
      findings.push({
        ruleId: "PHONE_NORMAL_INDIAN",
        category: "Phone Number",
        severity: "info",
        weight: 0,
        title: "Normal Indian mobile number format",
        explanation: "Indian-looking numbers can still be spoofed. Verify independently.",
        matchedText: raw,
        entityKey: normalized,
        recommendedAction: "Confirm the caller's identity through an official app or saved number."
      });
    }
    return findings;
  }

  if (hasPlus && !normalized.startsWith("+91")) {
    findings.push({
      ruleId: "PHONE_FOREIGN",
      category: "Phone Number",
      severity: "medium",
      weight: 30,
      title: "Foreign phone number",
      explanation: "This number originates outside India (+91). Country codes are contextual warning signals, not proof of fraud.",
      matchedText: raw,
      entityKey: normalized,
      recommendedAction: "Be cautious if an Indian bank, police, or courier contacts you from a foreign number."
    });
    return findings;
  }

  if (/^140\d{7,}$/.test(digits)) {
    findings.push({
      ruleId: "PHONE_140_PROMO",
      category: "Phone Number",
      severity: "medium",
      weight: 20,
      title: "140-series promotional/telemarketing number",
      explanation: "140-series numbers are telemarketing lines, often used for unsolicited offers.",
      matchedText: raw,
      entityKey: normalized,
      recommendedAction: "Never share OTPs or bank details on promotional calls."
    });
    return findings;
  }

  if (/^(1800|1860)\d{6,}$/.test(digits)) {
    findings.push({
      ruleId: "PHONE_TOLL_FREE",
      category: "Phone Number",
      severity: "info",
      weight: 10,
      title: "1800/1860 toll-free-style number",
      explanation: "Scammers sometimes ask victims to call fake 1800/1860 numbers listed in messages.",
      matchedText: raw,
      entityKey: normalized,
      recommendedAction: "Cross-check the toll-free number on the official organization website."
    });
    return findings;
  }

  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    findings.push({
      ruleId: "PHONE_NORMAL_INDIAN",
      category: "Phone Number",
      severity: "info",
      weight: 0,
      title: "Normal Indian mobile number format",
      explanation: "Indian-looking numbers can still be spoofed. Verify independently.",
      matchedText: raw,
      entityKey: normalized,
      recommendedAction: "Verify the sender independently before trusting."
    });
  } else {
    findings.push({
      ruleId: "PHONE_UNUSUAL_IN_FORMAT",
      category: "Phone Number",
      severity: "medium",
      weight: 15,
      title: "Unusual phone number format",
      explanation: "This number does not follow standard 10-digit Indian mobile formatting.",
      matchedText: raw,
      entityKey: normalized,
      recommendedAction: "Verify independently through an official channel."
    });
  }

  return findings;
}
