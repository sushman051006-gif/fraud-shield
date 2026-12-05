import React from "react";

export default function ShieldAnimation() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="radar-shell">
        <div className="radar-ring" />
        <div className="radar-sweep" />
        <svg className="shield-core" width="116" height="128" viewBox="0 0 116 128" fill="none">
          <defs>
            <linearGradient id="heroShieldGrad" x1="12" y1="8" x2="104" y2="120" gradientUnits="userSpaceOnUse">
              <stop stopColor="#06B6D4" />
              <stop offset="1" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
          <path d="M58 6L12 24V58C12 89.2 31.8 113.5 58 122C84.2 113.5 104 89.2 104 58V24L58 6Z" fill="#0F172A" fillOpacity="0.88" stroke="url(#heroShieldGrad)" strokeWidth="4" />
          <path d="M58 18L22 32V58C22 83 37.6 102.6 58 110C78.4 102.6 94 83 94 58V32L58 18Z" fill="url(#heroShieldGrad)" fillOpacity="0.16" />
          <path d="M41 62L53 74L77 48" stroke="#22C55E" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
