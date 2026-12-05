import React from "react";

export default function SafetyRecommendations({ recommendations }) {
  const blocks = [
    { title: recommendations.channelTitle, tips: recommendations.channelTips },
    { title: recommendations.identityTitle, tips: recommendations.identityTips }
  ];

  return (
    <div className="result-block">
      <h3>Personalized Safety Plan</h3>
      <div className="advice-grid">
        {blocks.map((blk, idx) => (
          <div key={idx} className="advice-card">
            <h4>{blk.title}</h4>
            <ul>
              {blk.tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
