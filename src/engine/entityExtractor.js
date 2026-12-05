/**
 * Normalize a raw phone string into structured metadata.
 */
export function normalizePhoneNumber(raw) {
  const trimmed = (raw || "").trim();
  const hasPlus = trimmed.startsWith("+");
  const digits = trimmed.replace(/\D/g, "");
  return {
    raw: trimmed,
    hasPlus,
    digits,
    normalized: hasPlus ? "+" + digits : digits
  };
}

/**
 * Extract emails, URLs, SMS sender IDs, and phone numbers from text.
 * Avoids treating monetary amounts (Rs 5000, ₹500) as phone numbers
 * and avoids extracting email domains as duplicate URLs.
 */
export function extractEntities(text) {
  const emails = [];
  const urls = [];
  const phones = [];
  const smsSenders = [];

  const seenEmails = new Set();
  const seenUrls = new Set();
  const seenPhones = new Set();
  const seenSenders = new Set();

  // 1. Emails
  const emailRegex = /\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/g;
  const emailSpans = [];
  let m;
  while ((m = emailRegex.exec(text)) !== null) {
    const val = m[0].toLowerCase();
    emailSpans.push({ start: m.index, end: m.index + m[0].length });
    if (!seenEmails.has(val)) {
      seenEmails.add(val);
      emails.push({ value: val, raw: m[0], index: m.index });
    }
  }

  const isInsideEmail = (idx, len) =>
    emailSpans.some(sp => (idx >= sp.start && idx < sp.end) || (idx + len > sp.start && idx < sp.end));

  // 2. URLs (with protocol or bare domain/path)
  const urlRegex = /(?:https?:\/\/[^\s<>"']+|(?<![@\w])(?:www\.[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+|(?:bit\.ly|tinyurl\.com|t\.co|cutt\.ly|is\.gd|rebrand\.ly|t\.me)\/[a-zA-Z0-9_.-]+|[a-zA-Z0-9-]+\.(?:com|in|co\.in|org|net|xyz|top|click|vip|work|buzz|loan|sbi|gov\.in|nic\.in)(?:\/[^\s<>"']*)?))/gi;
  while ((m = urlRegex.exec(text)) !== null) {
    if (isInsideEmail(m.index, m[0].length)) continue;
    const cleaned = m[0].replace(/[.,;:!?)]+$/, "");
    const normKey = cleaned.toLowerCase();
    if (!seenUrls.has(normKey)) {
      seenUrls.add(normKey);
      urls.push({ value: cleaned, raw: cleaned, index: m.index });
    }
  }

  // 3. SMS Sender IDs (e.g., VM-SBIINB, AX-HDFCBK)
  const senderRegex = /\b[A-Z]{2}-[A-Z0-9]{4,9}\b/g;
  while ((m = senderRegex.exec(text)) !== null) {
    const val = m[0].toUpperCase();
    if (!seenSenders.has(val)) {
      seenSenders.add(val);
      smsSenders.push({ value: val, raw: m[0], index: m.index });
    }
  }

  // 4. Phone Numbers (excluding currency prefixes)
  const phoneRegex = /(?:(?:\+|00)\d{1,3}[\s.-]?)?(?:\(?\d{3,5}\)?[\s.-]?){1,3}\d{3,5}/g;
  while ((m = phoneRegex.exec(text)) !== null) {
    const rawMatch = m[0].trim();
    const digits = rawMatch.replace(/\D/g, "");
    const isTollOrPromo = /^(1800|1860|140)\d{6,8}$/.test(digits);
    if (digits.length < 10 && !isTollOrPromo) continue;
    if (digits.length > 15) continue;

    const prefix = text.slice(Math.max(0, m.index - 12), m.index).toLowerCase();
    if (/(?:rs\.?|inr|₹|\$)\s*$/.test(prefix)) continue;

    const norm = normalizePhoneNumber(rawMatch);
    if (!seenPhones.has(norm.normalized)) {
      seenPhones.add(norm.normalized);
      phones.push({ ...norm, index: m.index });
    }
  }

  return { emails, urls, phones, smsSenders };
}
