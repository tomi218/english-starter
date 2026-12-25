export type Accent = "en-US" | "en-GB";

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function speakEnglish(
  text: string,
  options?: { accent?: Accent; rate?: number }
): void {
  if (!isSpeechSupported() || !text.trim()) return;

  const accent = options?.accent ?? "en-US";
  const rate = options?.rate ?? 1;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = accent;
  utterance.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const exactVoice =
    voices.find((v) => v.lang.toLowerCase() === accent.toLowerCase()) ??
    voices.find((v) => v.lang.toLowerCase().startsWith(accent.slice(0, 2).toLowerCase()));

  if (exactVoice) {
    utterance.voice = exactVoice;
  }

  window.speechSynthesis.speak(utterance);
}
