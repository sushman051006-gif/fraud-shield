export function analyzeTextPatterns(text) {
  const findings = [];
  const highlights = [];

  const patternGroups = [
    {
      ruleId: "TEXT_POLICE_THREAT",
      category: "Message Pattern",
      severity: "high",
      weight: 30,
      color: "red",
      title: "Police, court, or digital arrest threat",
      explanation: "Scammers impersonate CBI, police, or courts to create panic and demand money or video-call compliance.",
      recommendedAction: "Hang up immediately. Indian law does not have 'digital arrest'. Call 112 or 1930.",
      regex: /\b(digital arrest|arrest warrant|cbi investigation|cbi\b|inspector\s+[a-z]+|cyber\s*crime\s*(?:cell|department)|money laundering|narcotics|fir registered|supreme court)\b/gi
    },
    {
      ruleId: "TEXT_KYC_BLOCK",
      category: "Message Pattern",
      severity: "high",
      weight: 25,
      color: "red",
      title: "KYC or account-block claim",
      explanation: "Threatening that your bank account, SIM, or electricity will be blocked is a classic phishing trick.",
      recommendedAction: "Never update KYC via links in messages. Open your official bank app.",
      regex: /\b(account(?:\s+will\s+be)?\s+(?:blocked|suspended|frozen)|update\s+(?:your\s+)?kyc|kyc\s+(?:pending|expired|update)|electricity\s+(?:connection\s+)?will\s+be\s+disconnected|sim\s+will\s+be\s+blocked)\b/gi
    },
    {
      ruleId: "TEXT_PRIZE_LOTTERY",
      category: "Message Pattern",
      severity: "high",
      weight: 25,
      color: "orange",
      title: "Prize, lottery, or reward claim",
      explanation: "Unexpected lottery wins, cashbacks, or KBC prizes are used to lure victims into paying processing fees.",
      recommendedAction: "Ignore prize claims you never entered and never pay fees to claim a reward.",
      regex: /\b(lottery|won\s+a?\s*(?:prize|rs\.?|₹)?|lucky draw|claim your prize|kbc\b|cashback\s+reward)\b/gi
    },
    {
      ruleId: "TEXT_JOB_OFFER",
      category: "Message Pattern",
      severity: "high",
      weight: 25,
      color: "orange",
      title: "Easy-money job offer or fee demand",
      explanation: "Promises of high daily pay for simple tasks, especially with a registration fee, are classic task-scam approaches.",
      recommendedAction: "Never pay a registration or deposit fee for a job.",
      regex: /\b(work from home|earn\s+(?:rs\.?|₹)?\s*\d[\d,]*\s*(?:per\s*day|daily|every\s*day)|registration fee|security deposit|part[\s-]time\s+job|like\s+videos?)\b/gi
    },
    {
      ruleId: "TEXT_COURIER_CUSTOMS",
      category: "Message Pattern",
      severity: "medium",
      weight: 20,
      color: "red",
      title: "Parcel, courier, or customs problem",
      explanation: "Fake courier alerts claim a parcel is detained by customs to extract fees or personal details.",
      recommendedAction: "Track parcels only on the official courier website you open yourself.",
      regex: /\b(customs clearance|parcel\s+(?:detained|held|has been held)|package\s+held|illegal items|customs duty)\b/gi
    },
    {
      ruleId: "TEXT_PRESSURE",
      category: "Message Pattern",
      severity: "medium",
      weight: 15,
      color: "red",
      title: "Urgency and isolation pressure",
      explanation: "Scammers rush you ('immediately', 'within 24 hours', 'do not disconnect') so you don't pause to verify.",
      recommendedAction: "Take a breath, disconnect, and verify with a trusted family member.",
      regex: /\b(within 24 hours|immediately|do not disconnect|don't disconnect|do not tell anyone|today only|last warning)\b/gi
    },
    {
      ruleId: "TEXT_OTP_CREDENTIAL_REQUEST",
      category: "Message Pattern",
      severity: "high",
      weight: 40,
      color: "red",
      title: "OTP, PIN, or sensitive credential request",
      explanation: "Banks, police, and genuine companies never ask you to share an OTP, UPI PIN, MPIN, or CVV on a call or message.",
      recommendedAction: "Never share OTPs, PINs, or CVVs with anyone. Hang up immediately.",
      regex: /(?<!do not |never |don't )\b(?:share\s+(?:the\s+|your\s+)?otp|asked?\s+(?:for\s+)?otp|asking\s+(?:for\s+)?otp|tell\s+(?:me\s+)?(?:the\s+)?otp|send\s+(?:the\s+)?otp|enter\s+(?:your\s+)?(?:otp|upi\s*pin|mpin|atm\s*pin|cvv)|(?:otp|upi\s*pin|mpin|cvv)\s+(?:to|for)\s+(?:send|receive|verify|refund|claim))\b/gi
    },
    {
      ruleId: "TEXT_MONEY_TRANSFER_REQUEST",
      category: "Message Pattern",
      severity: "high",
      weight: 30,
      color: "orange",
      title: "Request to send or transfer money",
      explanation: "Asking you to send or transfer money—especially alongside an OTP or urgency—is a major scam warning sign.",
      recommendedAction: "Do not send money or approve any UPI collect/payment request.",
      regex: /(?<!do not |never |don't )\b(?:send\s+money|transfer\s+money|pay\s+money|asked?\s+(?:for\s+)?money|asking\s+(?:for\s+)?money|upi\s+transfer)\b/gi
    },
    {
      ruleId: "TEXT_CLICK_INSTALL",
      category: "Message Pattern",
      severity: "medium",
      weight: 15,
      color: "red",
      title: "Instruction to click, call, or install app",
      explanation: "Asking you to install remote-access apps (AnyDesk, TeamViewer) or click unverified links puts your device at risk.",
      recommendedAction: "Never install screen-sharing apps or APKs for strangers.",
      regex: /\b(click\s+(?:the\s+)?link|click here|install\s+(?:this\s+)?(?:app|application)|anydesk|teamviewer|quicksupport|download\s+apk)\b/gi
    }
  ];

  for (const group of patternGroups) {
    let match;
    const matches = [];
    while ((match = group.regex.exec(text)) !== null) {
      matches.push(match[0]);
      highlights.push({
        start: match.index,
        end: match.index + match[0].length,
        color: group.color,
        title: group.title,
        reason: group.explanation
      });
    }
    if (matches.length > 0) {
      findings.push({
        ruleId: group.ruleId,
        category: group.category,
        severity: group.severity,
        weight: group.weight,
        title: group.title,
        explanation: group.explanation,
        matchedText: [...new Set(matches)].join(", "),
        entityKey: group.ruleId,
        recommendedAction: group.recommendedAction
      });
    }
  }

  const payRegex = /\b(?:pay|send|transfer)\s+(?:rs\.?|₹|inr)?\s*\d[\d,]*/gi;
  let pm;
  while ((pm = payRegex.exec(text)) !== null) {
    highlights.push({
      start: pm.index,
      end: pm.index + pm[0].length,
      color: "orange",
      title: "Payment request",
      reason: "Asking for an upfront payment, fee, or transfer is a major financial warning sign."
    });
  }

  return { findings, highlights };
}
