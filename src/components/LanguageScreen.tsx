import React, { useEffect } from 'react';
import { ChevronRight, Stethoscope, Volume2 } from 'lucide-react';
import { LANGUAGE_OPTIONS, TRANSLATIONS } from '../lib/i18n';
import { speakText, triggerHaptic } from '../lib/speech';
import type { LanguageCode } from '../types/nadiscan';

interface LanguageScreenProps {
  currentLang: LanguageCode;
  ashaCampMode: boolean;
  onToggleAshaCampMode: () => void;
  onSelectLanguage: (lang: LanguageCode) => void;
}

export const LanguageScreen: React.FC<LanguageScreenProps> = ({
  currentLang,
  ashaCampMode,
  onToggleAshaCampMode,
  onSelectLanguage,
}) => {
  const t = TRANSLATIONS[currentLang];

  useEffect(() => {
    speakText(t.languageSpokenPrompt, currentLang);
  }, [currentLang, t.languageSpokenPrompt]);

  const handleChoose = (code: LanguageCode, prompt: string) => {
    triggerHaptic('tap');
    speakText(prompt, code);
    onSelectLanguage(code);
  };

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-col gap-3.5 px-4 py-3 sm:px-6 sm:py-5">
      <div className="flex flex-col items-center text-center gap-1.5">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F6E6E] text-white shadow-sm">
          <svg
            className="h-7 w-7"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 19h6l3.5-9 5 17 4.5-12 3.5 4H32"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="text-[26px] sm:text-[32px] font-extrabold tracking-tight text-[#102A26] text-balance leading-tight">
          {t.appName}
        </h1>
        <p className="text-[18px] sm:text-[20px] font-medium text-[#2F524C] max-w-xl text-balance leading-snug">
          {t.tagline}
        </p>

        <button
          type="button"
          onClick={() => speakText(t.languageSpokenPrompt, currentLang)}
          className="mt-0.5 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#C6DDD4] bg-[#EEF5F1] px-4 py-1.5 text-[17px] font-semibold text-[#0F6E6E] hover:bg-[#E1EFE8] active:scale-[0.98] transition"
          aria-label={t.listenAgain}
        >
          <Volume2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{t.listenAgain}</span>
        </button>
      </div>

      <h2 className="text-center text-[20px] font-bold text-[#102A26]">
        {t.languageTitle}
      </h2>

      <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3.5">
        {LANGUAGE_OPTIONS.map((option) => (
          <button
            key={option.code}
            type="button"
            onClick={() => handleChoose(option.code, option.choosePrompt)}
            className="group flex min-h-[64px] w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.75rem)] items-center justify-between rounded-2xl border-2 border-[#C6DDD4] bg-white px-5 py-2.5 text-left shadow-sm transition hover:border-[#0F6E6E] hover:bg-[#EEF5F1] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F6E6E]/40 active:scale-[0.98]"
          >
            <div className="flex flex-col">
              <span className="text-[23px] font-bold leading-snug text-[#102A26]">
                {option.nativeName}
              </span>
              {option.nativeName !== option.englishName && (
                <span className="text-[14px] font-medium text-[#466861]">
                  {option.englishName}
                </span>
              )}
            </div>
            <ChevronRight
              className="h-7 w-7 shrink-0 text-[#0F6E6E] transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        ))}
      </div>

      {/* ASHA Worker Mode Toggle */}
      <div className="mx-auto mt-1 w-full max-w-xl">
        <button
          type="button"
          onClick={() => {
            triggerHaptic('tap');
            onToggleAshaCampMode();
          }}
          aria-pressed={ashaCampMode}
          className={`flex min-h-[60px] w-full items-center justify-between gap-3 rounded-2xl border px-5 py-3 text-left transition ${
            ashaCampMode
              ? 'border-[#0F6E6E] bg-[#E3F2EE] text-[#0B5555]'
              : 'border-[#D4E2DC] bg-white/80 text-[#2F524C] hover:bg-[#EEF5F1]'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <Stethoscope className="h-6 w-6 shrink-0 text-[#0F6E6E]" aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-[18px] font-bold leading-snug text-[#102A26]">
                {t.ashaCampModeLabel}
              </div>
              <div className="text-[14px] font-medium text-[#466861] leading-snug">
                {t.ashaCampModeSub}
              </div>
            </div>
          </div>

          <span
            className={`inline-flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-colors ${
              ashaCampMode ? 'bg-[#0F6E6E] justify-end' : 'bg-[#CBDAD4] justify-start'
            }`}
            aria-hidden="true"
          >
            <span className="h-5 w-5 rounded-full bg-white shadow-sm" />
          </span>
        </button>
      </div>
    </section>
  );
};
