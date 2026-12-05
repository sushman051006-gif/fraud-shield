import React, { useEffect, useState } from "react";

export default function RiskGauge({ score, level, label }) {
  const [displayScore, setDisplayScore] = useState(score);
  const arcLength = 301.6;

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setDisplayScore(score);
      return;
    }

    let rafId;
    const duration = 650;
    const start = performance.now();

    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayScore(Math.round(score * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      }
    }

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [score]);

  const offset = arcLength - (arcLength * displayScore) / 100;
  const angle = -90 + (180 * displayScore) / 100;
  const colorMap = { GREEN: "#22C55E", ORANGE: "#F59E0B", RED: "#EF4444" };
  const strokeColor = colorMap[level] || "#06B6D4";

  return (
    <div className="gauge-card">
      <svg
        className="gauge-svg"
        viewBox="0 0 240 145"
        role="img"
        aria-label={`Risk score ${score} out of 100. ${level} risk: ${label}.`}
      >
        <path d="M 24 122 A 96 96 0 0 1 216 122" fill="none" stroke="rgba(148,163,184,0.22)" strokeWidth="18" strokeLinecap="round" />
        <path d="M 24 122 A 96 96 0 0 1 76 37" fill="none" stroke="#22C55E" strokeWidth="6" strokeOpacity="0.45" />
        <path d="M 79 35 A 96 96 0 0 1 161 35" fill="none" stroke="#F59E0B" strokeWidth="6" strokeOpacity="0.45" />
        <path d="M 164 37 A 96 96 0 0 1 216 122" fill="none" stroke="#EF4444" strokeWidth="6" strokeOpacity="0.45" />
        <path
          d="M 24 122 A 96 96 0 0 1 216 122"
          fill="none"
          stroke={strokeColor}
          strokeWidth="18"
          strokeLinecap="round"
          strokeDasharray={arcLength}
          strokeDashoffset={offset}
        />
        <g transform={`rotate(${angle} 120 122)`}>
          <line x1="120" y1="122" x2="120" y2="42" stroke="var(--text-primary)" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="120" cy="122" r="7" fill="var(--text-primary)" />
        </g>
        <text x="120" y="98" textAnchor="middle" className="gauge-score-text">{displayScore}</text>
        <text x="120" y="116" textAnchor="middle" fill="var(--text-secondary)" fontSize="12" fontWeight="600">out of 100</text>
      </svg>

      <div className={`verdict-badge verdict-${level.toLowerCase()}`}>
        {level} — {label}
      </div>
      <p style={{ fontSize: "0.76rem", color: "var(--text-secondary)", marginTop: 10, marginBottom: 0 }}>
        Heuristic risk indicator, not a verified probability of fraud. Never treat any result as a guarantee of authenticity.
      </p>
    </div>
  );
}
