/**
 * Official domain allowlists, URL shorteners, suspicious TLDs, and high-risk country codes.
 * Only exact hostname matches or dot-separated subdomain boundaries are trusted.
 */

export const HIGH_RISK_COUNTRY_CODES = [
  "+92", "+84", "+62", "+60", "+855", "+856",
  "+95", "+234", "+254", "+212", "+880", "+63"
];

export const URL_SHORTENERS = new Set([
  "bit.ly", "tinyurl.com", "t.co", "cutt.ly", "is.gd", "rebrand.ly"
]);

export const SUSPICIOUS_TLDS = [
  ".xyz", ".top", ".click", ".vip", ".work", ".buzz", ".loan"
];

export const URGENT_URL_WORDS = [
  "kyc", "verify", "refund", "claim", "update", "unblock", "login", "reward"
];

export const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "rediffmail.com"
]);

export const BRAND_ALLOWLIST = [
  { brand: "sbi", keywords: ["sbi", "onlinesbi"], domains: ["onlinesbi.sbi", "sbi.co.in", "bank.sbi"] },
  { brand: "hdfc", keywords: ["hdfc", "hdfcbank"], domains: ["hdfcbank.com"] },
  { brand: "icici", keywords: ["icici", "icicibank"], domains: ["icicibank.com"] },
  { brand: "axis", keywords: ["axis", "axisbank"], domains: ["axisbank.com"] },
  { brand: "paytm", keywords: ["paytm"], domains: ["paytm.com"] },
  { brand: "phonepe", keywords: ["phonepe"], domains: ["phonepe.com"] },
  { brand: "amazon", keywords: ["amazon"], domains: ["amazon.in", "amazon.com"] },
  { brand: "flipkart", keywords: ["flipkart"], domains: ["flipkart.com"] },
  { brand: "irctc", keywords: ["irctc"], domains: ["irctc.co.in"] },
  { brand: "fedex", keywords: ["fedex"], domains: ["fedex.com"] },
  { brand: "dhl", keywords: ["dhl"], domains: ["dhl.com"] },
  { brand: "indiapost", keywords: ["indiapost", "india-post"], domains: ["indiapost.gov.in"] }
];

export const GOV_KEYWORDS = [
  "gov", "nic", "police", "cbi", "incometax", "income-tax",
  "parivahan", "uidai", "aadhaar", "epfo", "rbi", "customs"
];

export function isDomainMatchOrSubdomain(hostname, allowedDomain) {
  if (!hostname || !allowedDomain) return false;
  const h = hostname.toLowerCase();
  const a = allowedDomain.toLowerCase();
  return h === a || h.endsWith("." + a);
}
