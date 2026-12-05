import React, { useMemo, useState } from "react";

export default function MessageHighlighter({ text, highlights }) {
  const [selected, setSelected] = useState(null);

  const segments = useMemo(() => {
    if (!text) return [];
    if (!highlights || highlights.length === 0) {
      return [{ text, meta: null, key: "plain-0" }];
    }

    const sorted = [...highlights].sort((a, b) => {
      if (a.color === "red" && b.color !== "red") return -1;
      if (b.color === "red" && a.color !== "red") return 1;
      return (b.end - b.start) - (a.end - a.start);
    });

    const occupied = new Array(text.length).fill(null);
    for (const h of sorted) {
      const start = Math.max(0, h.start);
      const end = Math.min(text.length, h.end);
      for (let i = start; i < end; i++) {
        if (!occupied[i]) occupied[i] = h;
      }
    }

    const result = [];
    let i = 0;
    while (i < text.length) {
      const current = occupied[i];
      let j = i + 1;
      while (j < text.length && occupied[j] === current) j++;
      result.push({ text: text.slice(i, j), meta: current, key: `${i}-${j}` });
      i = j;
    }
    return result;
  }, [text, highlights]);

  return (
    <div className="result-block">
      <h3>Interactive Message Highlighting</h3>
      <div className="highlight-legend">
        <span className="legend-item"><span className="legend-swatch swatch-red" /> Red: Suspicious URLs, threats, urgency, manipulation</span>
        <span className="legend-item"><span className="legend-swatch swatch-orange" /> Orange: Phone numbers, emails, payment/money bait</span>
      </div>

      <div className="highlighted-message">
        {segments.length === 0 ? "(No message text entered.)" : segments.map(seg =>
          seg.meta ? (
            <button
              key={seg.key}
              type="button"
              className={`hl-btn ${seg.meta.color === "red" ? "hl-red" : "hl-orange"}`}
              aria-label={`${seg.meta.title}: ${seg.text}. Activate to view explanation.`}
              onClick={() => setSelected(seg.meta)}
            >
              {seg.text}
            </button>
          ) : (
            <React.Fragment key={seg.key}>{seg.text}</React.Fragment>
          )
        )}
      </div>

      {selected && (
        <div className="hl-detail-box" aria-live="polite">
          <strong>{selected.title}: </strong>
          {selected.reason}
        </div>
      )}
    </div>
  );
}
