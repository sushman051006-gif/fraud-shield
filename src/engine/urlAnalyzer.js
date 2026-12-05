import {
  BRAND_ALLOWLIST,
  GOV_KEYWORDS,
  SUSPICIOUS_TLDS,
  URGENT_URL_WORDS,
  URL_SHORTENERS,
  isDomainMatchOrSubdomain
} from "../data/officialDomains.js";

export function analyzeURL(rawUrl) {
  const findings = [];
  const hasExplicitProtocol = /^https?:\/\//i.test(rawUrl);
  const parseTarget = hasExplicitProtocol ? rawUrl : "https://" + rawUrl;

  let parsed;
  try {
    parsed = new URL(parseTarget);
  } catch {
    findings.push({
      ruleId: "URL_MALFORMED",
      category: "URL",
      severity: "medium",
      weight: 20,
      title: "Malformed or deceptive URL",
      explanation: "This link could not be parsed as a standard web address.",
      matchedText: rawUrl,
      entityKey: rawUrl.toLowerCase(),
      recommendedAction: "Do not click malformed links."
    });
    return findings;
  }

  const hostname = parsed.hostname.toLowerCase();
  const fullLower = rawUrl.toLowerCase();

  if (parsed.username || parsed.password || rawUrl.includes("@")) {
    findings.push({
      ruleId: "URL_USERINFO_AT",
      category: "URL",
      severity: "high",
      weight: 30,
      title: "Hidden @ trick in URL",
      explanation: "URLs containing '@' can disguise the real destination website after the @ symbol.",
      matchedText: rawUrl,
      entityKey: hostname,
      recommendedAction: "Never click links that contain '@' before the domain."
    });
  }

  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname) || hostname.startsWith("[")) {
    findings.push({
      ruleId: "URL_IP_ADDRESS",
      category: "URL",
      severity: "high",
      weight: 40,
      title: "IP address used instead of domain name",
      explanation: "Legitimate banks and government portals do not ask you to log in via raw IP addresses.",
      matchedText: rawUrl,
      entityKey: hostname,
      recommendedAction: "Do not open raw IP links."
    });
  }

  if (hostname.includes("xn--")) {
    findings.push({
      ruleId: "URL_PUNYCODE",
      category: "URL",
      severity: "high",
      weight: 35,
      title: "Punycode lookalike domain (xn--)",
      explanation: "Punycode domains can imitate real brand names using lookalike Unicode characters.",
      matchedText: rawUrl,
      entityKey: hostname,
      recommendedAction: "Do not trust lookalike domains."
    });
  }

  if (URL_SHORTENERS.has(hostname) || hostname === "t.me") {
    findings.push({
      ruleId: "URL_SHORTENER",
      category: "URL",
      severity: "medium",
      weight: 25,
      title: hostname === "t.me" ? "Telegram redirect link (t.me)" : "Shortened URL hides final destination",
      explanation: "Shortened or redirect links hide where you will actually land until you click.",
      matchedText: rawUrl,
      entityKey: hostname,
      recommendedAction: "Avoid clicking shortened links from unknown senders."
    });
  }

  let isAllowlistedOfficial = false;
  for (const entry of BRAND_ALLOWLIST) {
    const matchesOfficial = entry.domains.some(d => isDomainMatchOrSubdomain(hostname, d));
    if (matchesOfficial) {
      isAllowlistedOfficial = true;
      break;
    }
    const mentionsBrand = entry.keywords.some(kw => hostname.includes(kw));
    if (mentionsBrand && !matchesOfficial) {
      findings.push({
        ruleId: "URL_BRAND_IMPERSONATION",
        category: "URL",
        severity: "high",
        weight: 45,
        title: `Possible ${entry.brand.toUpperCase()} brand impersonation`,
        explanation: `The domain "${hostname}" mentions "${entry.brand}" but is NOT an official allowlisted domain.`,
        matchedText: rawUrl,
        entityKey: hostname,
        recommendedAction: `Visit the official ${entry.brand.toUpperCase()} website or app directly instead.`
      });
      break;
    }
  }

  if (!isAllowlistedOfficial && !hostname.endsWith(".gov.in") && !hostname.endsWith(".nic.in")) {
    if (GOV_KEYWORDS.some(kw => hostname.includes(kw))) {
      findings.push({
        ruleId: "URL_FAKE_GOV",
        category: "URL",
        severity: "high",
        weight: 40,
        title: "Fake government-looking domain",
        explanation: `The domain "${hostname}" uses government-related words without an official .gov.in or .nic.in ending.`,
        matchedText: rawUrl,
        entityKey: hostname,
        recommendedAction: "Official Indian government portals end in .gov.in or .nic.in."
      });
    }
  }

  if (SUSPICIOUS_TLDS.some(tld => hostname.endsWith(tld))) {
    findings.push({
      ruleId: "URL_SUSPICIOUS_TLD",
      category: "URL",
      severity: "medium",
      weight: 25,
      title: "Unusual domain ending",
      explanation: `The domain "${hostname}" uses a high-abuse domain extension commonly seen in phishing campaigns.`,
      matchedText: rawUrl,
      entityKey: hostname,
      recommendedAction: "Do not enter passwords or bank details on unfamiliar domain endings."
    });
  }

  if (/^http:\/\//i.test(rawUrl)) {
    findings.push({
      ruleId: "URL_NO_HTTPS",
      category: "URL",
      severity: "medium",
      weight: 15,
      title: "Unencrypted HTTP link (No HTTPS)",
      explanation: "This link uses http:// instead of https://, meaning any data entered is unencrypted.",
      matchedText: rawUrl,
      entityKey: hostname,
      recommendedAction: "Never enter sensitive details on non-HTTPS websites."
    });
  }

  const hyphenCount = (hostname.match(/-/g) || []).length;
  if (hyphenCount >= 2) {
    findings.push({
      ruleId: "URL_MANY_HYPHENS",
      category: "URL",
      severity: "medium",
      weight: 15,
      title: "Multiple hyphens in domain name",
      explanation: `The domain "${hostname}" contains ${hyphenCount} hyphens, a frequent pattern in spoofed domains.`,
      matchedText: rawUrl,
      entityKey: hostname,
      recommendedAction: "Verify the exact official domain name."
    });
  }

  const matchedUrgentWords = URGENT_URL_WORDS.filter(w => fullLower.includes(w));
  if (matchedUrgentWords.length > 0 && !isAllowlistedOfficial) {
    findings.push({
      ruleId: "URL_URGENT_WORDS",
      category: "URL",
      severity: "medium",
      weight: 15,
      title: "Urgent action words inside link",
      explanation: `The link contains urgency/account keywords (${matchedUrgentWords.join(", ")}), commonly used in phishing URLs.`,
      matchedText: rawUrl,
      entityKey: hostname,
      recommendedAction: "Do not log in through links sent in messages."
    });
  }

  const hostNoWww = hostname.replace(/^www\./, "");
  const dotCount = (hostNoWww.match(/\./g) || []).length;
  if (dotCount >= 3) {
    findings.push({
      ruleId: "URL_EXCESSIVE_SUBDOMAINS",
      category: "URL",
      severity: "medium",
      weight: 10,
      title: "Excessive subdomains in link",
      explanation: `The domain "${hostname}" uses many nested subdomains to look official.`,
      matchedText: rawUrl,
      entityKey: hostname,
      recommendedAction: "Inspect the rightmost part of the domain carefully."
    });
  }

  return findings;
}
