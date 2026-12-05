export function calculateRiskScore(rawFindings) {
  const dedupedMap = new Map();
  for (const f of rawFindings) {
    const key = `${f.ruleId}::${f.entityKey || f.matchedText || ""}`;
    if (!dedupedMap.has(key)) {
      dedupedMap.set(key, f);
    }
  }

  const findings = Array.from(dedupedMap.values());
  let score = 0;
  let warningCount = 0;

  for (const f of findings) {
    if (f.weight > 0) {
      score += f.weight;
      warningCount += 1;
    }
  }

  if (warningCount >= 3) {
    score += 15;
  }

  score = Math.min(100, Math.max(0, score));

  let level = "GREEN";
  let label = "No obvious warning signs";
  let bannerHeadline = "No obvious warning signs were detected. This does not prove the contact is genuine.";
  let bannerSub = "Always verify unexpected requests independently before sharing OTPs, personal info, or money.";

  if (score >= 60) {
    level = "RED";
    label = "Very likely a scam approach";
    bannerHeadline = "Stop. This contact shows strong scam warning signs.";
    bannerSub = "Do not reply, click links, install apps, or send money. Verify independently or call 1930.";
  } else if (score >= 30) {
    level = "ORANGE";
    label = "Suspicious. Do not trust yet";
    bannerHeadline = "Be careful. Verify this contact before responding.";
    bannerSub = "Multiple contextual warning signs were found. Confirm through an official app or trusted family member.";
  }

  const sevOrder = { high: 0, medium: 1, info: 2 };
  findings.sort((a, b) => (sevOrder[a.severity] ?? 3) - (sevOrder[b.severity] ?? 3) || b.weight - a.weight);

  return {
    score,
    warningCount,
    level,
    label,
    bannerHeadline,
    bannerSub,
    findings
  };
}
