import React from "react";
import { SCAM_AWARENESS_CARDS } from "../data/scamExamples.js";

export default function ScamAwareness() {
  return (
    <>
      <section id="how-it-works" className="section">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Three simple steps to evaluate a suspicious approach before sharing any personal data or money.</p>
          </div>
          <div className="cards-grid-3">
            <div className="info-card">
              <span className="step-num">1</span>
              <h3>Paste or enter suspicious details</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
                Paste an SMS, WhatsApp forward, email, or link — or answer three guided questions about who contacted you.
              </p>
            </div>
            <div className="info-card">
              <span className="step-num">2</span>
              <h3>Detect common scam warning signs</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
                Our local rule engine extracts phone numbers, links, sender IDs, and pressure phrases to compute an explainable 0–100 risk score.
              </p>
            </div>
            <div className="info-card">
              <span className="step-num">3</span>
              <h3>Verify independently and take action</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
                Follow tailored channel advice, listen with Read Aloud, check with family on WhatsApp, or report directly to 1930 and cybercrime.gov.in.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="scam-awareness" className="section">
        <div className="container">
          <div className="section-header">
            <h2>Scam Awareness Guide</h2>
            <p>Recognize common Indian scam approaches before panic or excitement takes over.</p>
          </div>
          <div className="cards-grid-3">
            {SCAM_AWARENESS_CARDS.map(card => (
              <article key={card.title} className="info-card">
                <h3>{card.title}</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>{card.description}</p>
                <div className="scam-tip">
                  <strong>Safety tip:</strong> {card.tip}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="privacy" className="section">
        <div className="container">
          <div className="glass-card">
            <div className="section-header" style={{ marginBottom: 18 }}>
              <h2>Privacy-First by Design</h2>
              <p>Fraud Shield is built so panicked users can check suspicious messages without exposing sensitive details.</p>
            </div>
            <div className="privacy-grid">
              <div className="privacy-item"><span>✅</span><div><strong>Core scans happen locally:</strong> All text analysis, entity extraction, and scoring run inside your browser.</div></div>
              <div className="privacy-item"><span>✅</span><div><strong>No accounts required:</strong> Use every feature immediately with zero sign-up or login.</div></div>
              <div className="privacy-item"><span>✅</span><div><strong>No tracking used:</strong> No analytics cookies, ad trackers, or behavioral profiling.</div></div>
              <div className="privacy-item"><span>✅</span><div><strong>No scan history stored:</strong> Suspicious messages are never saved to localStorage or external databases.</div></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
