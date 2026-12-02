import React, { useEffect, useRef } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileText,
  Heart,
  Hospital,
  MessageSquare,
  PhoneCall,
  RefreshCw,
  Share2,
  ShieldAlert,
  Volume2,
  Wind,
} from 'lucide-react';
import { getLanguageNameEnglish, TRANSLATIONS } from '../lib/i18n';
import { speakText, triggerHaptic } from '../lib/speech';
import { formatCompactSms } from '../lib/triage';
import type { LanguageCode, ScanRecord } from '../types/nadiscan';

interface ResultScreenProps {
  lang: LanguageCode;
  record: ScanRecord;
  isOnline: boolean;
  onUpdateExplanation: (id: string, explanation: string, oneLineReason: string) => void;
  onOpenSummary: () => void;
  onStartNewCheck: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  lang,
  record,
  isOnline,
  onUpdateExplanation,
  onOpenSummary,
  onStartNewCheck,
}) => {
  const t = TRANSLATIONS[lang];
  const fetchedRef = useRef<string | null>(null);
  const spokenRef = useRef<string | null>(null);

  const isMaternalUrgent =
    record.profile === 'pregnant' &&
    record.reasons.includes('maternal_danger_sign');

  // Trigger haptic and speak result aloud
  useEffect(() => {
    if (spokenRef.current !== record.id) {
      spokenRef.current = record.id;
      triggerHaptic(record.trafficLight);
      const badge = t.resultLabels[record.trafficLight].badge;
      speakText(`${badge}. ${record.explanation}`, lang);
    }
  }, [lang, record.explanation, record.id, record.trafficLight, t.resultLabels]);

  // Enrich with Gemini warm rural-friendly explanation when online
  useEffect(() => {
    if (!isOnline || fetchedRef.current === record.id) return;
    fetchedRef.current = record.id;

    const baselineNote = record.baselineComparison?.isHrHigherThanUsual
      ? t.baselineAlerts.hrHigher
      : record.baselineComparison?.isHrLowerThanUsual
        ? t.baselineAlerts.hrLower
        : record.baselineComparison?.isBrHigherThanUsual
          ? t.baselineAlerts.brHigher
          : '';

    fetch('/api/explain-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        languageName: getLanguageNameEnglish(lang),
        profile: t.profiles[record.profile].title,
        profileKey: record.profile,
        trafficLight: record.trafficLight,
        vitals: record.vitals,
        answers: record.answers.map((a) => ({
          question: t.questions[a.questionId].text,
          answer: a.answer,
        })),
        reasons: record.reasons.map((r) => t.reasonTexts[r]),
        baselineNote,
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { explanation?: string; oneLineReason?: string } | null) => {
        if (data?.explanation && data?.oneLineReason) {
          onUpdateExplanation(record.id, data.explanation, data.oneLineReason);
          speakText(
            `${t.resultLabels[record.trafficLight].badge}. ${data.explanation}`,
            lang
          );
        }
      })
      .catch(() => {
        // Offline fallback already displayed
      });
  }, [
    isOnline,
    lang,
    onUpdateExplanation,
    record.answers,
    record.baselineComparison,
    record.id,
    record.profile,
    record.reasons,
    record.trafficLight,
    record.vitals,
    t.baselineAlerts.brHigher,
    t.baselineAlerts.hrHigher,
    t.baselineAlerts.hrLower,
    t.profiles,
    t.questions,
    t.reasonTexts,
    t.resultLabels,
  ]);

  const lightStyles = {
    green: {
      circleBg: 'bg-[#15803D]',
      surfaceBg: 'bg-[#ECFDF3] border-[#A7DFBE]',
      badgeText: 'text-[#14532D]',
      icon: <CheckCircle2 className="h-20 w-20 text-white" aria-hidden="true" />,
    },
    amber: {
      circleBg: 'bg-[#D97706]',
      surfaceBg: 'bg-[#FFFBEB] border-[#F3D18A]',
      badgeText: 'text-[#78350F]',
      icon: <AlertTriangle className="h-20 w-20 text-white" aria-hidden="true" />,
    },
    red: {
      circleBg: 'bg-[#DC2626]',
      surfaceBg: 'bg-[#FEF2F2] border-[#F5B7B7]',
      badgeText: 'text-[#7F1D1D]',
      icon: <ShieldAlert className="h-20 w-20 text-white" aria-hidden="true" />,
    },
  }[record.trafficLight];

  const shareText = [
    `NadiScan (${t.profiles[record.profile].title})`,
    `${t.resultLabels[record.trafficLight].badge}`,
    record.vitals.heartRateBpm !== null
      ? `${t.vitalCards.heartRate}: ${record.vitals.heartRateBpm} ${t.scanMetrics.bpmUnit}`
      : '',
    record.vitals.breathingRateRpm !== null
      ? `${t.vitalCards.breathingRate}: ${record.vitals.breathingRateRpm} ${t.scanMetrics.rpmUnit}`
      : '',
    record.oneLineReason,
    t.screeningDisclaimer,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const compactSms = formatCompactSms(record);
  const smsHref = `sms:?body=${encodeURIComponent(compactSms)}`;

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-5 px-4 py-5 sm:px-6">
      {/* Giant Traffic-Light Card */}
      <div
        className={`flex w-full flex-col items-center rounded-3xl border-2 p-6 sm:p-8 text-center shadow-sm ${lightStyles.surfaceBg}`}
      >
        <div
          data-testid="traffic-light-circle"
          data-level={record.trafficLight}
          className={`flex h-36 w-36 items-center justify-center rounded-full shadow-md ${lightStyles.circleBg}`}
        >
          {lightStyles.icon}
        </div>

        <h1 className={`mt-5 text-[28px] sm:text-[34px] font-extrabold ${lightStyles.badgeText}`}>
          {t.resultLabels[record.trafficLight].badge}
        </h1>

        <p className="mt-2 text-[22px] font-bold text-[#102A26] text-balance">
          {isMaternalUrgent
            ? t.maternalUrgentFallback.oneLineReason
            : record.oneLineReason}
        </p>

        <p className="mt-3 max-w-xl text-[20px] font-medium leading-relaxed text-[#243E39]">
          {record.explanation}
        </p>
      </div>

      {/* Red-Alert Emergency Strip */}
      {record.trafficLight === 'red' && (
        <div
          data-testid="red-emergency-strip"
          className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2"
        >
          <a
            href="tel:108"
            className="flex min-h-[72px] items-center justify-center gap-3 rounded-2xl bg-[#B91C1C] px-5 py-4 text-[21px] font-extrabold text-white shadow-md transition hover:bg-[#991B1B] active:scale-[0.98]"
          >
            <PhoneCall className="h-7 w-7 shrink-0" aria-hidden="true" />
            <span>{t.emergencyCall108}</span>
          </a>

          <a
            href="https://www.google.com/maps/search/Primary+Health+Centre+near+me"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[72px] items-center justify-center gap-3 rounded-2xl border-2 border-[#B91C1C] bg-white px-5 py-4 text-[21px] font-extrabold text-[#991B1B] shadow-sm transition hover:bg-[#FEF2F2] active:scale-[0.98]"
          >
            <Hospital className="h-7 w-7 shrink-0" aria-hidden="true" />
            <span>{t.emergencyNearestPhc}</span>
          </a>
        </div>
      )}

      {/* Baseline Change Alert if triggered */}
      {record.baselineComparison?.hasEnoughHistory &&
        (record.baselineComparison.isHrHigherThanUsual ||
          record.baselineComparison.isHrLowerThanUsual ||
          record.baselineComparison.isBrHigherThanUsual) && (
          <div className="w-full rounded-2xl border border-[#E7C98B] bg-[#FFFBEB] px-5 py-4 text-[19px] font-bold text-[#78350F]">
            {record.baselineComparison.isHrHigherThanUsual && t.baselineAlerts.hrHigher}
            {record.baselineComparison.isHrLowerThanUsual && t.baselineAlerts.hrLower}
            {record.baselineComparison.isBrHigherThanUsual && ` ${t.baselineAlerts.brHigher}`}
            {record.baselineComparison.baselineHrBpm !== null && (
              <span className="block mt-1 text-[17px] font-medium tabular-nums">
                {t.baselineAlerts.usualHrIs}: {record.baselineComparison.baselineHrBpm}{' '}
                {t.scanMetrics.bpmUnit}
              </span>
            )}
          </div>
        )}

      {/* Vitals Summary Strip */}
      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#D4E2DC] bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-[17px] font-semibold text-[#466861]">
            <Heart className="h-5 w-5 text-[#B91C1C]" aria-hidden="true" />
            <span>{t.vitalCards.heartRate}</span>
          </div>
          <div className="mt-1 text-[24px] font-extrabold text-[#102A26] tabular-nums">
            {record.vitals.heartRateBpm !== null
              ? `${record.vitals.heartRateBpm} ${t.scanMetrics.bpmUnit}`
              : '—'}
          </div>
          {record.vitals.heartRateBpm === null && (
            <div className="text-[15px] font-medium text-[#B45309]">
              {t.vitalCards.confidenceLow}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#D4E2DC] bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2 text-[17px] font-semibold text-[#466861]">
            <Wind className="h-5 w-5 text-[#0F6E6E]" aria-hidden="true" />
            <span>{t.vitalCards.breathingRate}</span>
          </div>
          <div className="mt-1 text-[24px] font-extrabold text-[#102A26] tabular-nums">
            {record.vitals.breathingRateRpm !== null
              ? `${record.vitals.breathingRateRpm} ${t.scanMetrics.rpmUnit}`
              : '—'}
          </div>
        </div>

        <div className="rounded-2xl border border-[#D4E2DC] bg-white p-4 shadow-sm">
          <div className="text-[17px] font-semibold text-[#466861]">
            {t.vitalCards.stressEstimate}
          </div>
          <div className="mt-1 text-[21px] font-extrabold text-[#102A26]">
            {record.vitals.stressEstimate
              ? t.scanMetrics.stressValues[record.vitals.stressEstimate]
              : '—'}
          </div>
        </div>
      </div>

      {/* Action Buttons: Listen, WhatsApp, Offline SMS, Doctor Summary */}
      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => {
            triggerHaptic('tap');
            speakText(
              `${t.resultLabels[record.trafficLight].badge}. ${record.explanation}`,
              lang
            );
          }}
          className="flex min-h-[68px] items-center justify-center gap-2.5 rounded-2xl border-2 border-[#0F6E6E] bg-white px-4 py-3 text-[20px] font-bold text-[#0F6E6E] shadow-sm hover:bg-[#EEF5F1] active:scale-[0.98]"
        >
          <Volume2 className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{t.listenAgain}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            triggerHaptic('tap');
            onOpenSummary();
          }}
          className="flex min-h-[68px] items-center justify-center gap-2.5 rounded-2xl bg-[#0F6E6E] px-4 py-3 text-[20px] font-bold text-white shadow-sm hover:bg-[#0B5555] active:scale-[0.98]"
        >
          <FileText className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{t.doctorSummaryBtn}</span>
        </button>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[68px] items-center justify-center gap-2.5 rounded-2xl bg-[#1F7A53] px-4 py-3 text-[20px] font-bold text-white shadow-sm hover:bg-[#176041] active:scale-[0.98]"
        >
          <Share2 className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{t.shareWhatsApp}</span>
        </a>

        <a
          href={smsHref}
          className="flex min-h-[68px] items-center justify-center gap-2.5 rounded-2xl border-2 border-[#1F7A53] bg-[#E5F4EA] px-4 py-3 text-[20px] font-bold text-[#14532D] shadow-sm hover:bg-[#D5ECDD] active:scale-[0.98]"
        >
          <MessageSquare className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{t.sendSms}</span>
        </a>
      </div>

      <button
        type="button"
        onClick={onStartNewCheck}
        className="inline-flex min-h-[52px] items-center gap-2 px-4 py-2 text-[19px] font-semibold text-[#0F6E6E] underline underline-offset-4"
      >
        <RefreshCw className="h-5 w-5" aria-hidden="true" />
        <span>{t.newCheckBtn}</span>
      </button>

      <footer className="pt-2 text-center text-[16px] font-medium text-[#466861]">
        {t.screeningDisclaimer}
      </footer>
    </section>
  );
};
