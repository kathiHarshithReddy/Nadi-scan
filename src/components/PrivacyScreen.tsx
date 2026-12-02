import React, { useEffect } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { TRANSLATIONS } from '../lib/i18n';
import { speakText, triggerHaptic } from '../lib/speech';
import type { LanguageCode } from '../types/nadiscan';

interface PrivacyScreenProps {
  lang: LanguageCode;
  onContinue: () => void;
}

export const PrivacyScreen: React.FC<PrivacyScreenProps> = ({ lang, onContinue }) => {
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    speakText(t.privacyStatement, lang);
  }, [lang, t.privacyStatement]);

  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col items-center justify-between gap-8 px-4 py-8 text-center sm:px-6">
      <div className="flex flex-col items-center gap-5 rounded-3xl border border-[#D4E2DC] bg-white p-7 sm:p-10 shadow-sm">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E5F4EA] text-[#1F7A53]">
          <ShieldCheck className="h-11 w-11" aria-hidden="true" />
        </div>

        <p className="text-[18px] font-semibold text-[#1F7A53]">
          {t.privacyTitle}
        </p>

        <h1 className="text-[26px] sm:text-[32px] font-extrabold leading-tight text-[#102A26] text-balance">
          {t.privacyStatement}
        </h1>

        <p className="text-[20px] font-medium leading-relaxed text-[#3D5E58] max-w-lg">
          {t.privacySubnote}
        </p>
      </div>

      <button
        type="button"
        onClick={() => {
          triggerHaptic('tap');
          onContinue();
        }}
        className="flex min-h-[72px] w-full max-w-md items-center justify-center gap-3 rounded-2xl bg-[#0F6E6E] px-6 py-4 text-[22px] font-bold text-white shadow-md transition hover:bg-[#0B5555] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F6E6E]/40 active:scale-[0.98]"
      >
        <span>{t.privacyAction}</span>
        <ArrowRight className="h-7 w-7 shrink-0" aria-hidden="true" />
      </button>
    </section>
  );
};
