export function analyzeSMSSender(sender, claimedIdentity) {
  const findings = [];
  const val = (sender || "").trim();
  if (!val) return findings;

  const isOfficialClaim = ["Bank", "Police / CBI / Court", "Courier", "Government / Tax"].includes(claimedIdentity);
  const digits = val.replace(/\D/g, "");

  if (/^[A-Z]{2}-[A-Z0-9]{4,9}$/i.test(val)) {
    findings.push({
      ruleId: "SMS_REGISTERED_FORMAT",
      category: "SMS Sender",
      severity: "info",
      weight: 0,
      title: "Registered-looking SMS sender ID",
      explanation: `Sender ID "${val}" matches Indian DLT header formatting, though sender formatting alone does not guarantee authenticity.`,
      matchedText: val,
      entityKey: val.toUpperCase(),
      recommendedAction: "Verify any urgent request inside the official app rather than clicking SMS links."
    });
  } else if ((digits.length === 10 && /^[6-9]/.test(digits)) || /^\+?91[6-9]\d{9}$/.test(val.replace(/\s+/g, ""))) {
    if (isOfficialClaim) {
      findings.push({
        ruleId: "SMS_MOBILE_AS_OFFICIAL",
        category: "SMS Sender",
        severity: "high",
        weight: 35,
        title: "Ordinary mobile number acting as official organization",
        explanation: `Official organizations (${claimedIdentity}) do not send automated alerts from ordinary 10-digit personal mobile numbers.`,
        matchedText: val,
        entityKey: val,
        recommendedAction: "Do not reply or click links. Check your official app directly."
      });
    } else {
      findings.push({
        ruleId: "SMS_MOBILE_OTHER",
        category: "SMS Sender",
        severity: "medium",
        weight: 15,
        title: "SMS from ordinary mobile number",
        explanation: "This SMS came from a personal mobile number rather than an official business header.",
        matchedText: val,
        entityKey: val,
        recommendedAction: "Confirm who sent it before trusting."
      });
    }
  } else {
    findings.push({
      ruleId: "SMS_UNUSUAL_FORMAT",
      category: "SMS Sender",
      severity: "medium",
      weight: 20,
      title: "Unusual SMS sender format",
      explanation: "This sender ID does not match standard Indian registered SMS headers.",
      matchedText: val,
      entityKey: val,
      recommendedAction: "Treat unexpected messages from unusual sender IDs with caution."
    });
  }

  return findings;
}
