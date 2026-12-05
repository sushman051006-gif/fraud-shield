export function generateReport(result) {
  const now = new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
  const warningsText = result.findings
    .filter(f => f.weight > 0)
    .map((f, idx) => `${idx + 1}. [${f.severity.toUpperCase()}] ${f.title} (+${f.weight}) — ${f.explanation}`)
    .join("\n") || "No high-risk warning rules triggered.";

  const adviceText = [
    ...result.recommendations.channelTips,
    ...result.recommendations.identityTips
  ].map(t => `- ${t}`).join("\n");

  return [
    "FRAUD SHIELD — 1930 CYBERCRIME REPORT SUMMARY",
    "==============================================",
    `Date & Time: ${now}`,
    `Contact Channel: ${result.channel}`,
    `Claimed Identity: ${result.identity}`,
    `Risk Score: ${result.score}/100 (${result.level})`,
    `Verdict: ${result.bannerHeadline}`,
    "",
    "Entered Details:",
    result.rawInput.slice(0, 1000),
    "",
    "Warning Signs Detected:",
    warningsText,
    "",
    "Recommended Safety Actions:",
    adviceText,
    "",
    "Note: Generated locally by Fraud Shield Approach Scanner (heuristic risk guidance)."
  ].join("\n");
}
