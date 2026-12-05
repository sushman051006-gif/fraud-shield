import React, { useEffect, useState } from "react";
import RiskGauge from "./RiskGauge.jsx";
import MessageHighlighter from "./MessageHighlighter.jsx";
import SafetyRecommendations from "./SafetyRecommendations.jsx";
import EmergencyActions from "./EmergencyActions.jsx";
import { generateAIExplanation } from "../utils/geminiService.js";

export default function ResultsDashboard({ result, apiKey, useProxy }) {
  const [aiConsent, setAiConsent] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiExplanation, setAiExplanation] = useState("");
  const [aiError, setAiError] = useState("");

  useEffect(() => {
    setAiConsent(false);
    setAiExplanation("");
    setAiError("");
  }, [result]);

  if (!result) return null;

  const allEntities = [
    ...result.entities.urls.map(u => ({ type: "LINK (non-clickable)", val: u.value, tag: "tag-high" })),
    ...result.entities.phones.map(p => ({ type: "PHONE", val: p.raw, tag: "tag-med" })),
    ...result.entities.emails.map(e => ({ type: "EMAIL", val: e.value, tag: "tag-med" })),
    ...result.entities.smsSenders.map(s => ({ type: "SMS ID", val: s.value, tag: "tag-info" }))
  ];

  const stats = [
    { label: "Channel", val: result.channel },
    { label: "Claimed Identity", val: result.identity },
    { label: "Risk Score", val: `${result.score} / 100` },
    { label: "Warnings Found", val: String(result.warningCount) },
    { label: "Links Detected", val: String(result.entities.urls.length) },
    { label: "Phones / Emails", val: `${result.entities.phones.length} / ${result.entities.emails.length}` }
  ];

  const handleGenerateAI = async () => {
    setAiError("");
    if (!aiConsent) {
      setAiError("Please confirm consent before sending this message to Gemini AI.");
      return;
    }
    setAiLoading(true);
    try {
      const text = await generateAIExplanation({ apiKey, useProxy, result });
      setAiExplanation(text);
    } catch (err) {
      setAiError(err.message || "Failed to generate AI explanation.");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="results-section" aria-live="polite">
      <div className="glass-card">
        {result.level === "RED" && (
          <div className="emergency-banner" role="alert">
            <h3>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              Immediate Safety Action Required
            </h3>
            <ul>
              <li><strong>Stop communicating</strong> with this caller or sender immediately.</li>
              <li><strong>Do not send money</strong>, gift cards, or UPI transfers.</li>
              <li><strong>Do not share OTPs</strong>, PINs, passwords, or screen-sharing access.</li>
              <li><strong>Verify independently</strong> using official numbers or apps you already trust.</li>
              <li>If money has already been transferred, <strong>contact 1930 promptly</strong>.</li>
            </ul>
          </div>
        )}

        <div className="results-top-grid">
          <RiskGauge score={result.score} level={result.level} label={result.label} />

          <div>
            <div className={`verdict-banner ${result.level.toLowerCase()}`}>
              <h3 style={{ marginBottom: 4 }}>{result.bannerHeadline}</h3>
              <p style={{ marginBottom: 0, fontSize: "0.92rem" }}>{result.bannerSub}</p>
            </div>

            <div className="summary-grid">
              {stats.map(st => (
                <div key={st.label} className="summary-stat">
                  <span className="summary-stat-label">{st.label}</span>
                  <span className="summary-stat-val">{st.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="result-block">
          <h3>Extracted Entities</h3>
          <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginBottom: 10 }}>
            Suspicious links are intentionally non-clickable for your safety.
          </p>
          <div className="entity-list">
            {allEntities.length === 0 ? (
              <span style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                No phone numbers, links, emails, or SMS sender IDs were detected.
              </span>
            ) : (
              allEntities.map((ent, idx) => (
                <span key={idx} className="entity-chip">
                  <span className={`entity-tag ${ent.tag}`}>{ent.type}</span>
                  <span>{ent.val}</span>
                </span>
              ))
            )}
          </div>
        </div>

        <MessageHighlighter text={result.rawInput} highlights={result.highlights} />

        <div className="result-block">
          <h3>Explainable Findings</h3>
          <div className="findings-list">
            {result.findings.length === 0 ? (
              <p style={{ color: "var(--text-secondary)" }}>
                No specific warning rules were triggered. Still verify unexpected contacts independently.
              </p>
            ) : (
              result.findings.map(f => {
                const icon = f.severity === "high" ? "🚨" : f.severity === "medium" ? "⚠️" : "ℹ️";
                return (
                  <div key={`${f.ruleId}-${f.entityKey}`} className={`finding-card sev-${f.severity}`}>
                    <div className="finding-top">
                      <div className="finding-title">{icon} {f.title}</div>
                      <span className="finding-weight">
                        {f.weight > 0 ? `+${f.weight} risk` : "Informational (+0)"}
                      </span>
                    </div>
                    {f.matchedText && <div className="finding-matched">Matched: {f.matchedText}</div>}
                    <p style={{ fontSize: "0.9rem", marginBottom: 6 }}>{f.explanation}</p>
                    <div className="finding-action">Recommended action: {f.recommendedAction}</div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Optional Gemini AI Plain-English Explanation */}
        <div className="result-block">
          <h3>✨ Optional Gemini AI Plain-English Explanation</h3>
          <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", marginBottom: 10 }}>
            Get a concise (&lt; 140 words) AI explanation of the scam signals. AI treats message content as untrusted data and never overrides the deterministic score ({result.score}/100).
          </p>
          <label className="check-item" style={{ marginBottom: 12 }}>
            <input
              type="checkbox"
              checked={aiConsent}
              onChange={e => setAiConsent(e.target.checked)}
            />
            <span>I consent to send this suspicious message text (without any extra personal info) to Gemini AI for explanation.</span>
          </label>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={!aiConsent || aiLoading}
            onClick={handleGenerateAI}
          >
            {aiLoading ? "Asking Gemini AI..." : "✨ Explain with Gemini AI"}
          </button>
          {aiError && (
            <div className="validation-msg" role="alert" style={{ marginTop: 12, borderColor: "var(--danger)", background: "var(--danger-bg)" }}>
              <span aria-hidden="true">⚠️</span>
              <span>{aiError}</span>
            </div>
          )}
          {aiExplanation && (
            <div className="hl-detail-box" style={{ marginTop: 12 }} aria-live="polite">
              <strong>Gemini AI Summary:</strong>
              <p style={{ marginTop: 6, marginBottom: 0, whiteSpace: "pre-wrap" }}>{aiExplanation}</p>
            </div>
          )}
        </div>

        <SafetyRecommendations recommendations={result.recommendations} />
        <EmergencyActions result={result} />
      </div>
    </div>
  );
}
