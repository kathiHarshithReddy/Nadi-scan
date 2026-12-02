import type { LanguageCode, TrafficLight } from '../types/nadiscan';

const LANG_TO_BCP47: Record<LanguageCode, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
  kn: 'kn-IN',
  ta: 'ta-IN',
  te: 'te-IN',
};

export function getBcp47Locale(lang: LanguageCode): string {
  return LANG_TO_BCP47[lang] || 'en-IN';
}

export function stopSpeaking(): void {
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Ignore
  }
}

export function speakText(
  text: string,
  lang: LanguageCode,
  options?: { rate?: number; onEnd?: () => void }
): void {
  try {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      options?.onEnd?.();
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const bcp47 = getBcp47Locale(lang);
    utterance.lang = bcp47;
    // Slow, clear speech rate for rural & elder accessibility
    utterance.rate = options?.rate ?? 0.82;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      const exactMatch = voices.find((v) => v.lang.toLowerCase() === bcp47.toLowerCase());
      const prefix = bcp47.split('-')[0].toLowerCase();
      const langMatch = voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
      if (exactMatch) {
        utterance.voice = exactMatch;
      } else if (langMatch) {
        utterance.voice = langMatch;
      }
    }

    if (options?.onEnd) {
      utterance.onend = () => options.onEnd?.();
      utterance.onerror = () => options.onEnd?.();
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    options?.onEnd?.();
  }
}

export function triggerHaptic(level: TrafficLight | 'tap'): void {
  try {
    if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
    if (level === 'tap') {
      navigator.vibrate(25);
    } else if (level === 'green') {
      navigator.vibrate([60, 50, 80]);
    } else if (level === 'amber') {
      navigator.vibrate([120, 80, 120]);
    } else if (level === 'red') {
      navigator.vibrate([220, 90, 220, 90, 260]);
    }
  } catch {
    // Ignore unsupported vibration
  }
}
