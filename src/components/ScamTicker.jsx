import React from "react";
import { TICKER_ITEMS } from "../data/scamExamples.js";

export default function ScamTicker() {
  const renderItems = (ariaHidden = false) =>
    TICKER_ITEMS.map((item, idx) => (
      <span key={`${ariaHidden ? "dup" : "main"}-${idx}`} className="ticker-item" aria-hidden={ariaHidden || undefined}>
        {item.before}
        <span className={item.tone === "red" ? "kw-red" : "kw-amber"}>{item.highlight}</span>
        {item.after}
      </span>
    ));

  return (
    <section className="ticker-section" aria-label="Example scam messages">
      <div className="container">
        <div className="ticker-wrap">
          <div className="ticker-header">
            <span className="ticker-label">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              Example Scam Messages (Fictional Samples — Not Live Threat Intelligence)
            </span>
            <span>Hover or focus to pause</span>
          </div>
          <div className="ticker-viewport">
            <div className="ticker-track">
              {renderItems(false)}
              {renderItems(true)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
