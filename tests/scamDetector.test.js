import test from "node:test";
import assert from "node:assert/strict";
import { runScamScan } from "../src/engine/scamDetector.js";

test("Test 1: Bank KYC Scam returns RED verdict with all expected findings", () => {
  const res = runScamScan({
    rawText: "Your SBI account will be blocked today. Update KYC now: http://sbi-kyc-update.xyz/login or call +92 300 1234567. VM-SBIINB"
  });
  assert.equal(res.level, "RED");
  assert.ok(res.score >= 60);
  const ids = new Set(res.findings.map(f => f.ruleId));
  assert.ok(ids.has("URL_BRAND_IMPERSONATION"));
  assert.ok(ids.has("URL_SUSPICIOUS_TLD"));
  assert.ok(ids.has("URL_NO_HTTPS"));
  assert.ok(ids.has("URL_URGENT_WORDS"));
  assert.ok(ids.has("PHONE_FOREIGN_HIGH_RISK"));
  assert.ok(ids.has("TEXT_KYC_BLOCK"));
});

test("Test 2: Digital Arrest returns RED verdict and Police/CBI/Court advice", () => {
  const res = runScamScan({
    rawText: "This is Inspector Sharma from CBI. You are under digital arrest. Do not disconnect. Call +84 912 345 678 immediately."
  });
  assert.equal(res.level, "RED");
  assert.ok(res.score >= 60);
  const ids = new Set(res.findings.map(f => f.ruleId));
  assert.ok(ids.has("TEXT_POLICE_THREAT"));
  assert.ok(ids.has("PHONE_FOREIGN_HIGH_RISK"));
  assert.ok(ids.has("TEXT_PRESSURE"));
  assert.ok(res.recommendations.identityTitle.includes("Police / CBI / Court"));
});

test("Test 3: Fake Job Offer extracts link & free email without treating Rs 5000 as phone", () => {
  const res = runScamScan({
    rawText: "Work from home! Earn Rs 5000 per day. Join t.me/easyearn. Pay Rs 500 registration fee. Contact hr.jobs@gmail.com."
  });
  assert.ok(res.level === "ORANGE" || res.level === "RED");
  assert.ok(res.entities.urls.some(u => u.value === "t.me/easyearn"));
  assert.ok(res.findings.some(f => f.ruleId === "EMAIL_FREE_PROVIDER_OFFICIAL"));
  assert.equal(res.entities.phones.length, 0);
});

test("Test 4: Normal Indian Number returns GREEN with spoofing advisory", () => {
  const res = runScamScan({ rawText: "+91 98765 43210" });
  assert.equal(res.level, "GREEN");
  assert.equal(res.score, 0);
  assert.ok(res.findings.some(f => f.explanation.includes("spoofed")));
});

test("Test 5: Official SBI website returns GREEN with no brand impersonation false positive", () => {
  const res = runScamScan({ rawText: "https://www.onlinesbi.sbi" });
  assert.equal(res.level, "GREEN");
  assert.equal(res.score, 0);
  assert.ok(!res.findings.some(f => f.ruleId === "URL_BRAND_IMPERSONATION"));
});

test("Test 6: Foreign WhatsApp Number (+84) returns ORANGE contextual warning", () => {
  const res = runScamScan({
    rawText: "+84 912 345 678",
    channel: "WhatsApp",
    identity: "Someone Else"
  });
  assert.equal(res.level, "ORANGE");
  assert.equal(res.score, 40);
  assert.ok(res.findings.some(f => f.ruleId === "PHONE_FOREIGN_HIGH_RISK"));
});

test("Edge Case: Duplicate URLs and repeated phrases are deduplicated", () => {
  const res = runScamScan({
    rawText: "http://sbi-kyc.xyz http://sbi-kyc.xyz update kyc update kyc"
  });
  assert.equal(res.findings.filter(f => f.ruleId === "URL_BRAND_IMPERSONATION").length, 1);
  assert.equal(res.findings.filter(f => f.ruleId === "TEXT_KYC_BLOCK").length, 1);
});

test("Edge Case: URL with @ trick is flagged", () => {
  const res = runScamScan({ rawText: "Login at https://sbi.co.in@evil.xyz/login" });
  assert.ok(res.findings.some(f => f.ruleId === "URL_USERINFO_AT"));
});

test("Edge Case: Malformed URL does not throw", () => {
  const res = runScamScan({ rawText: "Visit http://[invalid-url" });
  assert.ok(res.score >= 0);
});

test("OTP & Money Transfer Request on Call returns RED verdict", () => {
  const res = runScamScan({ rawText: "someone via call asked otp to send money" });
  assert.equal(res.level, "RED");
  assert.ok(res.score >= 60);
  assert.ok(res.findings.some(f => f.ruleId === "TEXT_OTP_CREDENTIAL_REQUEST"));
  assert.ok(res.findings.some(f => f.ruleId === "TEXT_MONEY_TRANSFER_REQUEST"));
});
