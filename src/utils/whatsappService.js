export function buildWhatsAppShareUrl(result) {
  const mainWarnings = result.findings
    .filter(f => f.weight > 0)
    .slice(0, 3)
    .map(f => f.title)
    .join(", ") || "None";

  const text = `Please check this with me before I do anything. Fraud Shield found warning signs in a contact. Risk score: ${result.score}/100. Main warnings: ${mainWarnings}. Can you help me verify it?`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
