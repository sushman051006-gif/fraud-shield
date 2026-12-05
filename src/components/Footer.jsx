import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <strong style={{ fontSize: "1.05rem", color: "var(--text-primary)" }}>
              Fraud Shield: Approach Scanner
            </strong>
            <p style={{ marginTop: 8 }}>
              Built for <strong>PromptWars x Quad Bengaluru</strong> (Hack2Skill, Google for Developers, Quad AI) — Challenge: Fraud Shield — Fighting AI-Powered Scams (The Approach).
            </p>
          </div>
          <div>
            <strong style={{ color: "var(--text-primary)" }}>Emergency &amp; Reporting</strong>
            <ul style={{ listStyle: "none", padding: 0, margin: "8px 0 0", display: "flex", flexDirection: "column", gap: 6 }}>
              <li><a href="tel:1930">National Cybercrime Helpline: 1930</a></li>
              <li><a href="tel:112">Emergency Response: 112</a></li>
              <li><a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer">Official Portal: cybercrime.gov.in</a></li>
            </ul>
          </div>
          <div>
            <strong style={{ color: "var(--text-primary)" }}>Project Limitations</strong>
            <p style={{ marginTop: 8 }}>
              Uses deterministic local heuristics only. Does not verify live phone ownership, domain reputation, or external threat feeds.
            </p>
          </div>
        </div>
        <div className="footer-disclaimer">
          <strong>Disclaimer:</strong> Fraud Shield provides educational risk guidance, not a guarantee of authenticity. Always verify suspicious contacts independently.
        </div>
      </div>
    </footer>
  );
}
