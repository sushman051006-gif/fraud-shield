import React, { useState } from "react";
import { generateReport } from "../utils/reportGenerator.js";
import { speakSafetySummary, stopSpeaking } from "../utils/speechService.js";
import { buildWhatsAppShareUrl } from "../utils/whatsappService.js";

export default function EmergencyActions({ result }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [reportText, setReportText] = useState("");

  const handleReadAloud = () => {
    speakSafetySummary(result, {
      onStart: () => {
        setIsSpeaking(true);
        setFeedback("Speaking safety summary...");
      },
      onEnd: () => {
        setIsSpeaking(false);
        setFeedback("");
      },
      onError: msg => {
        setIsSpeaking(false);
        setFeedback(msg);
      }
    });
  };

  const handleStopSpeech = () => {
    stopSpeaking();
    setIsSpeaking(false);
    setFeedback("Speech stopped.");
  };

  const handleCopyReport = async () => {
    const formatted = generateReport(result);
    setReportText(formatted);

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(formatted);
        setFeedback("1930 report copied to clipboard. You can review it below.");
        return;
      } catch {
        // Fallback below
      }
    }
    setFeedback("Clipboard access denied — please copy the report manually from the box below.");
  };

  return (
    <>
      <div className="safety-actions-bar">
        <button type="button" className="btn btn-secondary" onClick={handleReadAloud}>
          🔊 Read Aloud
        </button>
        {isSpeaking && (
          <button type="button" className="btn btn-ghost" onClick={handleStopSpeech}>
            ⏹ Stop Speaking
          </button>
        )}
        <a
          href={buildWhatsAppShareUrl(result)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary"
        >
          💬 Ask Family on WhatsApp
        </a>
        <button type="button" className="btn btn-secondary" onClick={handleCopyReport}>
          📋 Copy Report for 1930
        </button>
        <a href="tel:1930" className="btn btn-danger">
          📞 Call 1930
        </a>
        <a
          href="https://cybercrime.gov.in"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          🌐 Report Cybercrime
        </a>
      </div>

      <div className="action-feedback" aria-live="polite">{feedback}</div>

      {reportText && (
        <div className="report-preview">
          <label htmlFor="reportTextarea" className="form-label">
            Formatted 1930 Incident Report (Review or Copy):
          </label>
          <textarea id="reportTextarea" className="report-pre" readOnly value={reportText} />
        </div>
      )}
    </>
  );
}
