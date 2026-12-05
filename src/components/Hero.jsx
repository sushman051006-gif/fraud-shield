import React from "react";
import ShieldAnimation from "./ShieldAnimation.jsx";

export default function Hero({ onSelectMode }) {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            The Approach Stage — Early Scam Detection
          </div>
          <p className="hero-tagline">Spot it. Stop it. Before it costs anything.</p>
          <h1>Not every stranger is who they claim to be.</h1>
          <p className="hero-sub">
            Check suspicious calls, messages, links and identities before scammers gain your trust. Designed to help you answer one question calmly: <strong>"Who is contacting me, and can I trust them?"</strong>
          </p>

          <div className="hero-ctas">
            <a href="#scanner" className="btn btn-primary" onClick={() => onSelectMode("smart")}>
              Scan a Suspicious Message
            </a>
            <a href="#scanner" className="btn btn-secondary" onClick={() => onSelectMode("guided")}>
              Check a Phone Number or Link
            </a>
          </div>

          <div className="trust-pills" aria-label="Key privacy and usability guarantees">
            <span className="trust-pill">🔒 Runs Locally in Browser</span>
            <span className="trust-pill">⚡ Instant Rule-Based Analysis</span>
            <span className="trust-pill">👤 No Account Required</span>
            <span className="trust-pill">🇮🇳 Free-to-Use for Everyone</span>
          </div>
        </div>

        <ShieldAnimation />
      </div>
    </section>
  );
}
