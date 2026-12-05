import React, { useRef, useState } from "react";
import { analyzeScreenshotWithAI } from "../utils/geminiService.js";

const MAX_FILE_BYTES = 4 * 1024 * 1024; // 4 MB
const ALLOWED_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

export default function ScreenshotScanner({ apiKey, useProxy }) {
  const [previewUrl, setPreviewUrl] = useState("");
  const [fileInfo, setFileInfo] = useState(null);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState("");
  const inputRef = useRef(null);

  const handleFileChange = e => {
    setError("");
    setAiResult("");
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_TYPES.has(file.type)) {
      setError("Unsupported file type. Please upload a PNG, JPG, or WEBP screenshot.");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError("File is too large (max 4 MB). Please upload a smaller screenshot.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      const base64 = dataUrl.split(",")[1] || "";
      setPreviewUrl(dataUrl);
      setFileInfo({ name: file.name, mimeType: file.type, base64 });
    };
    reader.readAsDataURL(file);
  };

  const handleClear = () => {
    setPreviewUrl("");
    setFileInfo(null);
    setConsent(false);
    setError("");
    setAiResult("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleAnalyze = async () => {
    setError("");
    if (!fileInfo) {
      setError("Please upload a screenshot first.");
      return;
    }
    if (!consent) {
      setError("Please confirm explicit consent before sending the screenshot to Gemini AI.");
      return;
    }

    setLoading(true);
    try {
      const text = await analyzeScreenshotWithAI({
        apiKey,
        useProxy,
        base64Data: fileInfo.base64,
        mimeType: fileInfo.mimeType
      });
      setAiResult(text);
    } catch (err) {
      setError(err.message || "Unable to analyze screenshot.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="result-block" style={{ marginTop: 22 }}>
      <h3>📸 Optional AI Screenshot Scanner (Gemini)</h3>
      <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", marginBottom: 12 }}>
        Upload a screenshot of a suspicious SMS, WhatsApp chat, email, website, or call screen.
      </p>

      <div className="validation-msg" role="note" style={{ marginBottom: 14 }}>
        <span aria-hidden="true">🔒</span>
        <span>
          <strong>Privacy Warning:</strong> Before uploading, crop or hide any OTPs, passwords, Aadhaar/PAN numbers, or bank card details. Screenshots are only sent to Gemini AI when you explicitly consent below.
        </span>
      </div>

      {error && (
        <div className="validation-msg" role="alert" style={{ borderColor: "var(--danger)", background: "var(--danger-bg)" }}>
          <span aria-hidden="true">⚠️</span>
          <span>{error}</span>
        </div>
      )}

      <div className="scanner-actions">
        <label className="btn btn-secondary" style={{ cursor: "pointer" }}>
          Upload Screenshot (PNG/JPG/WEBP)
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
        {fileInfo && (
          <button type="button" className="btn btn-ghost" onClick={handleClear}>
            Clear Screenshot
          </button>
        )}
      </div>

      {previewUrl && (
        <div style={{ margin: "14px 0" }}>
          <img
            src={previewUrl}
            alt="Uploaded suspicious contact screenshot preview"
            style={{ maxWidth: "100%", maxHeight: 280, borderRadius: "var(--radius-sm)", border: "1px solid var(--border-subtle)" }}
          />
        </div>
      )}

      <label className="check-item" style={{ marginBottom: 14 }}>
        <input
          type="checkbox"
          checked={consent}
          onChange={e => setConsent(e.target.checked)}
        />
        <span>
          I have hidden sensitive OTPs/passwords/card numbers and explicitly consent to send this screenshot to Gemini AI for scam-signal analysis.
        </span>
      </label>

      <button
        type="button"
        className="btn btn-primary"
        onClick={handleAnalyze}
        disabled={loading || !fileInfo || !consent}
      >
        {loading ? "Analyzing Screenshot with Gemini..." : "✨ Analyze Screenshot with Gemini AI"}
      </button>

      {aiResult && (
        <div className="hl-detail-box" style={{ marginTop: 16 }} aria-live="polite">
          <strong>Gemini AI Screenshot Analysis (Educational Guidance):</strong>
          <p style={{ marginTop: 6, marginBottom: 0, whiteSpace: "pre-wrap" }}>{aiResult}</p>
        </div>
      )}
    </div>
  );
}
