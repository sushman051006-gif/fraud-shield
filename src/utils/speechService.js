export function isSpeechSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function speakSafetySummary(result, { onStart, onEnd, onError }) {
  if (!isSpeechSupported()) {
    onError?.("Text-to-speech is not supported in this browser.");
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const topWarnings = result.findings
      .filter(f => f.weight > 0)
      .slice(0, 3)
      .map(f => f.title)
      .join(". ");

    const speechText = [
      `Fraud Shield risk score: ${result.score} out of 100.`,
      result.bannerHeadline,
      topWarnings ? `Main warning signs: ${topWarnings}.` : "",
      `Safety advice: ${result.recommendations.identityTips[0] || ""}`
    ].filter(Boolean).join(" ");

    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.lang = "en-IN";
    utterance.rate = 0.95;
    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = () => onError?.("Unable to play speech on this device.");
    window.speechSynthesis.speak(utterance);
  } catch {
    onError?.("Speech synthesis failed.");
  }
}

export function stopSpeaking() {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}
