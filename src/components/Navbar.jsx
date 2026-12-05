import React, { useState } from "react";

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="brand" aria-label="Fraud Shield Home">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="navShieldGrad" x1="4" y1="3" x2="32" y2="33" gradientUnits="userSpaceOnUse">
                <stop stopColor="#06B6D4" />
                <stop offset="1" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
            <path d="M18 3L5 8.5V17.5C5 25.4 10.5 31.7 18 33.5C25.5 31.7 31 25.4 31 17.5V8.5L18 3Z" fill="url(#navShieldGrad)" fillOpacity="0.18" stroke="url(#navShieldGrad)" strokeWidth="2.2" />
            <path d="M13 18.2L16.5 21.7L23.5 14.5" stroke="#22C55E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>
            Fraud Shield
            <span className="brand-sub">Approach Scanner</span>
          </span>
        </a>

        <nav aria-label="Primary Navigation">
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#scanner">Scanner</a></li>
            <li><a href="#how-it-works">How It Works</a></li>
            <li><a href="#scam-awareness">Scam Awareness</a></li>
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-btn"
            onClick={onToggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title="Toggle light or dark theme"
          >
            <span aria-hidden="true">{theme === "dark" ? "☀️" : "🌙"}</span>
          </button>
          <a href="tel:1930" className="helpline-btn" aria-label="Call National Cybercrime Helpline 1930">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            1930
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobileDrawer"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen(prev => !prev)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobileDrawer" className="mobile-drawer">
          <a href="#home" onClick={() => setMobileOpen(false)}>Home</a>
          <a href="#scanner" onClick={() => setMobileOpen(false)}>Scanner</a>
          <a href="#how-it-works" onClick={() => setMobileOpen(false)}>How It Works</a>
          <a href="#scam-awareness" onClick={() => setMobileOpen(false)}>Scam Awareness</a>
          <a href="#privacy" onClick={() => setMobileOpen(false)}>Privacy</a>
        </div>
      )}
    </header>
  );
}
