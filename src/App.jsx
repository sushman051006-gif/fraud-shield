import React, { useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import ScamTicker from "./components/ScamTicker.jsx";
import MessageScanner from "./components/MessageScanner.jsx";
import GuidedScanner from "./components/GuidedScanner.jsx";
import ScreenshotScanner from "./components/ScreenshotScanner.jsx";
import ResultsDashboard from "./components/ResultsDashboard.jsx";
import ScamAwareness from "./components/ScamAwareness.jsx";
import Footer from "./components/Footer.jsx";
import { runScamScan } from "./engine/scamDetector.js";

const SCAN_STAGES = [
  "1. Reading suspicious details",
  "2. Checking contact information",
  "3. Looking for scam tricks",
  "4. Preparing your safety plan"
];

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [mode, setMode] = useState("smart");
  const [messageText, setMessageText] = useState("");
  const [validationMsg, setValidationMsg] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanStageIdx, setScanStageIdx] = useState(-1);
  const [result, setResult] = useState(null);

  // Optional Gemini AI runtime config (kept in memory only, never persisted)
  const [aiKey, setAiKey] = useState("");
  const [useProxy, setUseProxy] = useState(false);

  const resultsRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  const handleStartScan = async payload => {
    if (isScanning) return;
    setIsScanning(true);
    setResult(null);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stepDelay = reducedMotion ? 40 : 320;

    for (let i = 0; i < SCAN_STAGES.length; i++) {
      setScanStageIdx(i);
      await new Promise(resolve => setTimeout(resolve, stepDelay));
    }

    const scanOutput = runScamScan(payload);
    setScanStageIdx(-1);
    setIsScanning(false);
    setResult(scanOutput);

    setTimeout(() => {
      resultsRef.current?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start"
      });
    }, 50);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar theme={theme} onToggleTheme={handleToggleTheme} />

      <main id="main-content">
        <Hero onSelectMode={nextMode => { setMode(nextMode); setValidationMsg(""); }} />
        <ScamTicker />

        <section id="scanner" className="section">
          <div className="container">
            <div className="section-header">
              <h2>Approach Scanner</h2>
              <p>Paste a suspicious message or walk through a quick 3-step contact check. Everything runs locally on your device.</p>
            </div>

            <div className="glass-card">
              <div className="mode-tabs" role="tablist" aria-label="Scanner modes">
                <button
                  type="button"
                  id="tabSmart"
                  className="mode-tab"
                  role="tab"
                  aria-selected={mode === "smart"}
                  aria-controls="panelSmart"
                  onClick={() => { setMode("smart"); setValidationMsg(""); }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  Smart Message Scan
                </button>
                <button
                  type="button"
                  id="tabGuided"
                  className="mode-tab"
                  role="tab"
                  aria-selected={mode === "guided"}
                  aria-controls="panelGuided"
                  onClick={() => { setMode("guided"); setValidationMsg(""); }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  Guided Contact Check
                </button>
              </div>

              {validationMsg && (
                <div className="validation-msg" role="alert" aria-live="polite">
                  <span aria-hidden="true">⚠️</span>
                  <span>{validationMsg}</span>
                </div>
              )}

              {mode === "smart" ? (
                <MessageScanner
                  messageText={messageText}
                  onChangeText={setMessageText}
                  onScan={handleStartScan}
                  onClear={() => {
                    setMessageText("");
                    setValidationMsg("");
                    setResult(null);
                  }}
                  onValidationError={setValidationMsg}
                  isScanning={isScanning}
                />
              ) : (
                <GuidedScanner
                  onScan={handleStartScan}
                  onResetResults={() => setResult(null)}
                  onValidationError={setValidationMsg}
                  isScanning={isScanning}
                />
              )}

              {/* Optional Gemini AI Key Settings (Session Memory Only) */}
              <details style={{ marginTop: 22, paddingTop: 16, borderTop: "1px solid var(--border-subtle)" }}>
                <summary style={{ cursor: "pointer", fontWeight: 700, fontSize: "0.92rem", color: "var(--accent-primary)" }}>
                  ⚙️ Optional Gemini AI Settings (For AI Explanation &amp; Screenshot Scanner)
                </summary>
                <div style={{ marginTop: 14 }}>
                  <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>
                    Your API key is kept strictly in browser memory for this session and is never saved to localStorage or source code. On Vercel/Netlify, you can check "Use /api/gemini proxy" instead.
                  </p>
                  <label className="check-item" style={{ marginBottom: 12 }}>
                    <input
                      type="checkbox"
                      checked={useProxy}
                      onChange={e => setUseProxy(e.target.checked)}
                    />
                    <span>Use deployed <code>/api/gemini</code> serverless proxy (recommended in production)</span>
                  </label>
                  {!useProxy && (
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label htmlFor="geminiApiKeyInput" className="form-label">Gemini API Key (session-only, masked)</label>
                      <input
                        id="geminiApiKeyInput"
                        type="password"
                        className="form-input"
                        placeholder="Paste your Gemini API key here (e.g. AIza...)"
                        value={aiKey}
                        onChange={e => setAiKey(e.target.value)}
                        autoComplete="off"
                      />
                    </div>
                  )}
                </div>
              </details>

              <ScreenshotScanner apiKey={aiKey} useProxy={useProxy} />
            </div>

            {isScanning && (
              <div className="scanning-panel" aria-live="polite">
                <h3>Analyzing with Local Rule Engine...</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem" }}>
                  Running local rule-based checks on your device (no external threat intelligence databases).
                </p>
                <ul className="scan-stages">
                  {SCAN_STAGES.map((label, idx) => (
                    <li
                      key={label}
                      className={`scan-stage ${idx === scanStageIdx ? "current" : idx < scanStageIdx ? "done" : ""}`}
                    >
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div ref={resultsRef}>
              <ResultsDashboard result={result} apiKey={aiKey} useProxy={useProxy} />
            </div>
          </div>
        </section>

        <ScamAwareness />
      </main>

      <Footer />
    </>
  );
}
