import React, { useEffect } from 'react';
import {
  Baby,
  ChevronRight,
  Flower2,
  HeartHandshake,
  History,
  UserRound,
} from 'lucide-react';
import { TRANSLATIONS } from '../lib/i18n';
import { speakText, triggerHaptic } from '../lib/speech';
import type { LanguageCode, ProfileType } from '../types/nadiscan';

interface ProfileScreenProps {
  lang: LanguageCode;
  historyCount: number;
  activeFamilyProfileName: string;
  ashaCampMode: boolean;
  onSelectProfile: (profile: ProfileType) => void;
  onOpenHistory: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  lang,
  historyCount,
  activeFamilyProfileName,
  ashaCampMode,
  onSelectProfile,
  onOpenHistory,
}) => {
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    speakText(t.profileSpokenPrompt, lang);
  }, [lang, t.profileSpokenPrompt]);

  const cards: Array<{
    id: ProfileType;
    icon: React.ReactNode;
    accentBg: string;
  }> = [
    {
      id: 'myself',
      icon: <UserRound className="h-8 w-8 text-[#0F6E6E]" aria-hidden="true" />,
      accentBg: 'bg-[#E3F2EE]',
    },
    {
      id: 'pregnant',
      icon: <Baby className="h-8 w-8 text-[#1F7A53]" aria-hidden="true" />,
      accentBg: 'bg-[#E5F4EA]',
    },
    {
      id: 'elder',
      icon: <HeartHandshake className="h-8 w-8 text-[#0F6E6E]" aria-hidden="true" />,
      accentBg: 'bg-[#E3F2EE]',
    },
    {
      id: 'pcos',
      icon: <Flower2 className="h-8 w-8 text-[#1F7A53]" aria-hidden="true" />,
      accentBg: 'bg-[#E5F4EA]',
    },
  ];

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 py-5 sm:px-6">
      <div className="text-center">
        <h1 className="text-[28px] sm:text-[32px] font-extrabold text-[#102A26] text-balance">
          {t.profileTitle}
        </h1>
        <p className="mt-1.5 text-[19px] font-medium text-[#3D5E58]">
          {t.profileSubtitle}
          {!ashaCampMode ? ` · ${t.activeFamilyProfileLabel}: ${activeFamilyProfileName}` : ''}
        </p>
      </div>

      <div className="flex flex-col gap-3.5">
        {cards.map((card) => {
          const copy = t.profiles[card.id];
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                triggerHaptic('tap');
                onSelectProfile(card.id);
              }}
              className="group flex min-h-[88px] w-full items-center gap-4 rounded-2xl border-2 border-[#C6DDD4] bg-white px-5 py-3.5 text-left shadow-sm transition hover:border-[#0F6E6E] hover:bg-[#EEF5F1] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F6E6E]/40 active:scale-[0.98]"
            >
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${card.accentBg}`}
              >
                {card.icon}
              </div>
              <div className="flex flex-1 flex-col">
                <span className="text-[22px] sm:text-[24px] font-bold text-[#102A26] leading-snug">
                  {copy.title}
                </span>
                <span className="text-[17px] font-medium text-[#3D5E58] leading-snug">
                  {copy.subtitle}
                </span>
              </div>
              <ChevronRight
                className="h-7 w-7 shrink-0 text-[#0F6E6E] transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      <div className="pt-1 flex justify-center">
        <button
          type="button"
          onClick={onOpenHistory}
          className="inline-flex min-h-[52px] items-center gap-2.5 px-4 py-2 text-[19px] font-semibold text-[#0F6E6E] underline underline-offset-4 hover:text-[#0B5555]"
        >
          <History className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>
            {ashaCampMode ? t.todaysQueueTitle : t.viewHistoryLink}
            {historyCount > 0 ? ` (${historyCount})` : ''}
          </span>
        </button>
      </div>
    </section>
  );
};
