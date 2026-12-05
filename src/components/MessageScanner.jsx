import React from "react";
import { DEMO_EXAMPLES } from "../data/scamExamples.js";

export default function MessageScanner({
  messageText,
  onChangeText,
  onScan,
  onClear,
  onValidationError,
  isScanning
}) {
  const handlePaste = async () => {
    onValidationError("");
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      onValidationError("Clipboard paste is not supported in this browser. Please paste manually into the box.");
      return;
    }
    try {
      const clip = await navigator.clipboard.readText();
      onChangeText(clip);
    } catch {
      onValidationError("Clipboard permission was denied. Please paste manually using Ctrl+V or long-press.");
    }
  };

  const handleSubmit = () => {
    const trimmed = messageText.trim();
    if (!trimmed) {
      onValidationError("Please paste a suspicious message, phone number, email, or link to scan.");
      return;
    }
    if (trimmed.length < 5 && !/\d{5,}/.test(trimmed)) {
      onValidationError("Please enter more details (at least a full phone number, link, or short sentence) so we can analyze it accurately.");
      return;
    }
    onValidationError("");
    onScan({ rawText: trimmed });
  };

  return (
    <div id="panelSmart" role="tabpanel" aria-labelledby="tabSmart">
      <label htmlFor="messageInput" className="form-label">
        Suspicious SMS, WhatsApp, email, call transcript, or link
      </label>
      <textarea
        id="messageInput"
        className="scanner-textarea"
        placeholder="Paste the suspicious message you received here..."
        maxLength={10000}
        value={messageText}
        onChange={e => {
          onValidationError("");
          onChangeText(e.target.value);
        }}
      />

      <div className="scanner-meta">
        <span>🔒 Your message never leaves this browser tab.</span>
        <span>{messageText.length.toLocaleString()} / 10,000 characters</span>
      </div>

      <div className="scanner-actions">
        <button type="button" className="btn btn-primary" onClick={handleSubmit} disabled={isScanning}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          Scan Message
        </button>
        <button type="button" className="btn btn-secondary" onClick={handlePaste} disabled={isScanning}>
          Paste from Clipboard
        </button>
        <button type="button" className="btn btn-ghost" onClick={onClear} disabled={isScanning}>
          Clear
        </button>
      </div>

      <div className="examples-box">
        <span className="examples-label">Try a one-tap demo example:</span>
        <div className="chips-row">
          {DEMO_EXAMPLES.map(ex => (
            <button
              key={ex.id}
              type="button"
              className="chip-btn"
              onClick={() => {
                onValidationError("");
                onChangeText(ex.text);
              }}
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
