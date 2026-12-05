import React, { useState } from "react";
import { GUIDED_EXAMPLES } from "../data/scamExamples.js";

const CHANNELS = [
  { id: "Phone Call", label: "Phone Call" },
  { id: "SMS", label: "SMS" },
  { id: "WhatsApp", label: "WhatsApp" },
  { id: "Video Call", label: "Video Call" },
  { id: "Email", label: "Email" },
  { id: "Website or Advertisement", label: "Website or Advertisement" }
];

const IDENTITIES = [
  { id: "Bank", label: "🏦 Bank" },
  { id: "Police / CBI / Court", label: "👮 Police / CBI / Court" },
  { id: "Courier", label: "📦 Courier" },
  { id: "Job / Investment", label: "💼 Job / Investment" },
  { id: "Family or Friend", label: "👨‍👩‍👧 Family or Friend" },
  { id: "Government / Tax", label: "🏛️ Government / Tax" },
  { id: "Someone Else", label: "👤 Someone Else" }
];

function ChannelIcon({ channel }) {
  const props = { width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, "aria-hidden": true };
  if (channel === "Phone Call") return <svg {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>;
  if (channel === "SMS") return <svg {...props}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><line x1="8" y1="9" x2="16" y2="9" /><line x1="8" y1="13" x2="13" y2="13" /></svg>;
  if (channel === "WhatsApp") return <svg {...props}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>;
  if (channel === "Video Call") return <svg {...props}><polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" /></svg>;
  if (channel === "Email") return <svg {...props}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>;
  return <svg {...props}><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>;
}

export default function GuidedScanner({ onScan, onResetResults, onValidationError, isScanning }) {
  const [step, setStep] = useState(1);
  const [channel, setChannel] = useState("");
  const [identity, setIdentity] = useState("");
  const [primaryInput, setPrimaryInput] = useState("");
  const [details, setDetails] = useState("");
  const [checks, setChecks] = useState({ unexpected: false, authority: false, action: false });

  const handleNext = () => {
    onValidationError("");
    if (step === 1 && !channel) {
      onValidationError("Please select how they contacted you before continuing.");
      return;
    }
    if (step === 2 && !identity) {
      onValidationError("Please select who they claim to be before continuing.");
      return;
    }
    setStep(prev => Math.min(3, prev + 1));
  };

  const handleReset = () => {
    setStep(1);
    setChannel("");
    setIdentity("");
    setPrimaryInput("");
    setDetails("");
    setChecks({ unexpected: false, authority: false, action: false });
    onValidationError("");
    onResetResults();
  };

  const handleScan = () => {
    const combined = [primaryInput.trim(), details.trim()].filter(Boolean).join("\n");
    if (!combined || (combined.length < 5 && !/\d{5,}/.test(combined))) {
      onValidationError("Please enter a valid phone number, sender ID, email, URL, or message details.");
      return;
    }
    onValidationError("");
    onScan({
      rawText: combined,
      primaryInput: primaryInput.trim(),
      channel,
      identity,
      quickChecks: checks
    });
  };

  const primaryMeta =
    channel === "Email"
      ? { label: "Sender Email Address", placeholder: "e.g. support@gmail.com" }
      : channel === "Website or Advertisement"
      ? { label: "Website URL", placeholder: "e.g. https://www.onlinesbi.sbi" }
      : channel === "SMS"
      ? { label: "SMS Sender ID or Phone Number", placeholder: "e.g. VM-SBIINB or +91 98765 43210" }
      : { label: "Caller / Sender Phone Number", placeholder: "e.g. +84 912 345 678 or +91 98765 43210" };

  return (
    <div id="panelGuided" role="tabpanel" aria-labelledby="tabGuided">
      <div className="wizard-progress" aria-label="Wizard progress">
        <div className={`step-pill ${step === 1 ? "active" : step > 1 ? "done" : ""}`}>1. Channel</div>
        <div className={`step-pill ${step === 2 ? "active" : step > 2 ? "done" : ""}`}>2. Identity</div>
        <div className={`step-pill ${step === 3 ? "active" : ""}`}>3. Details</div>
      </div>

      {step === 1 && (
        <div>
          <h3>Step 1: How did they contact you?</h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", marginBottom: 16 }}>
            Select the channel used to reach you.
          </p>
          <div className="channel-grid">
            {CHANNELS.map(ch => (
              <button
                key={ch.id}
                type="button"
                className="select-card"
                aria-pressed={channel === ch.id}
                onClick={() => {
                  setChannel(ch.id);
                  onValidationError("");
                }}
              >
                <ChannelIcon channel={ch.id} />
                {ch.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h3>Step 2: Who do they claim to be?</h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", marginBottom: 16 }}>
            Choose the organization or person they say they represent.
          </p>
          <div className="identity-grid">
            {IDENTITIES.map(idObj => (
              <button
                key={idObj.id}
                type="button"
                className="identity-chip"
                aria-pressed={identity === idObj.id}
                onClick={() => {
                  setIdentity(idObj.id);
                  onValidationError("");
                }}
              >
                {idObj.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <h3>Step 3: Enter contact details</h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", marginBottom: 14 }}>
            Enter the phone number, sender ID, email, or website link, plus any message details.
          </p>

          <div className="form-group">
            <label htmlFor="guidedPrimaryInput" className="form-label">{primaryMeta.label}</label>
            <input
              id="guidedPrimaryInput"
              type="text"
              className="form-input"
              placeholder={primaryMeta.placeholder}
              value={primaryInput}
              onChange={e => setPrimaryInput(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="guidedDetailsInput" className="form-label">Optional message details or what they said</label>
            <textarea
              id="guidedDetailsInput"
              className="scanner-textarea"
              style={{ minHeight: 110 }}
              placeholder="e.g. They asked me to update KYC immediately or stay on video call..."
              value={details}
              onChange={e => setDetails(e.target.value)}
            />
          </div>

          <div className="check-list">
            <label className="check-item">
              <input
                type="checkbox"
                checked={checks.unexpected}
                onChange={e => setChecks(prev => ({ ...prev, unexpected: e.target.checked }))}
              />
              <span>They contacted me first, and I was not expecting it.</span>
            </label>
            <label className="check-item">
              <input
                type="checkbox"
                checked={checks.authority}
                onChange={e => setChecks(prev => ({ ...prev, authority: e.target.checked }))}
              />
              <span>They claim to represent an official organization or a company I trust.</span>
            </label>
            <label className="check-item">
              <input
                type="checkbox"
                checked={checks.action}
                onChange={e => setChecks(prev => ({ ...prev, action: e.target.checked }))}
              />
              <span>They want me to click a link, install an app, call another number, or move to another app.</span>
            </label>
          </div>
        </div>
      )}

      <div className="wizard-nav">
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button type="button" className="btn btn-ghost" disabled={step === 1} onClick={() => setStep(s => Math.max(1, s - 1))}>
            Back
          </button>
          <button type="button" className="btn btn-ghost" onClick={handleReset}>
            Reset
          </button>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {step < 3 ? (
            <button type="button" className="btn btn-primary" onClick={handleNext}>
              Next
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={handleScan} disabled={isScanning}>
              Scan Contact
            </button>
          )}
        </div>
      </div>

      <div className="examples-box" style={{ marginTop: 18 }}>
        <span className="examples-label">One-tap guided examples:</span>
        <div className="chips-row">
          {GUIDED_EXAMPLES.map(ex => (
            <button
              key={ex.id}
              type="button"
              className="chip-btn"
              onClick={() => {
                setChannel(ex.channel);
                setIdentity(ex.identity);
                setPrimaryInput(ex.primaryInput);
                setDetails(ex.details);
                setChecks(ex.checks);
                setStep(3);
                onValidationError("");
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
