import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { getLanguageNameEnglish, TRANSLATIONS } from '../lib/i18n';
import type { LanguageCode, ScanRecord } from '../types/nadiscan';

interface DoctorSummaryScreenProps {
  lang: LanguageCode;
  record: ScanRecord;
  isOnline: boolean;
  onUpdateDoctorQuestions: (id: string, questions: string[]) => void;
  onBack: () => void;
}

export const DoctorSummaryScreen: React.FC<DoctorSummaryScreenProps> = ({
  lang,
  record,
  isOnline,
  onUpdateDoctorQuestions,
  onBack,
}) => {
  const t = TRANSLATIONS[lang];
  const fallbackQuestions =
    record.profile === 'pregnant'
      ? t.fallbackDoctorQuestions.pregnant
      : record.profile === 'pcos'
        ? t.fallbackDoctorQuestions.pcos
        : t.fallbackDoctorQuestions.general;

  const [questions, setQuestions] = useState<string[]>(
    record.doctorQuestions && record.doctorQuestions.length > 0
      ? record.doctorQuestions
      : fallbackQuestions
  );
  const [loading, setLoading] = useState<boolean>(
    isOnline && (!record.doctorQuestions || record.doctorQuestions.length === 0)
  );
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (
      !isOnline ||
      fetchedRef.current ||
      (record.doctorQuestions && record.doctorQuestions.length > 0)
    ) {
      setLoading(false);
      return;
    }
    fetchedRef.current = true;
    setLoading(true);

    fetch('/api/doctor-questions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        languageName: getLanguageNameEnglish(lang),
        profile: t.profiles[record.profile].title,
        trafficLight: record.trafficLight,
        vitals: record.vitals,
        answers: record.answers.map((a) => ({
          question: t.questions[a.questionId].text,
          answer: a.answer,
        })),
        reasons: record.reasons.map((r) => t.reasonTexts[r]),
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { questions?: string[] } | null) => {
        if (data?.questions && data.questions.length > 0) {
          setQuestions(data.questions);
          onUpdateDoctorQuestions(record.id, data.questions);
        }
      })
      .catch(() => {
        // Keep localized fallback
      })
      .finally(() => {
        setLoading(false);
      });
  }, [
    isOnline,
    lang,
    onUpdateDoctorQuestions,
    record.answers,
    record.doctorQuestions,
    record.id,
    record.profile,
    record.reasons,
    record.trafficLight,
    record.vitals,
    t.profiles,
    t.questions,
    t.reasonTexts,
  ]);

  const formattedDate = new Date(record.createdAtIso).toLocaleString(
    lang === 'en' ? 'en-IN' : `${lang}-IN`,
    { dateStyle: 'medium', timeStyle: 'short' }
  );

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col gap-5 px-4 py-5 sm:px-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[52px] items-center gap-2 rounded-xl border border-[#C6DDD4] bg-white px-4 py-2 text-[19px] font-bold text-[#102A26] hover:bg-[#EEF5F1]"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          <span>{t.back}</span>
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-[56px] items-center gap-2.5 rounded-2xl bg-[#0F6E6E] px-6 py-3 text-[20px] font-bold text-white shadow-sm hover:bg-[#0B5555]"
        >
          <Printer className="h-6 w-6" aria-hidden="true" />
          <span>{t.summaryPrintBtn}</span>
        </button>
      </div>

      <article className="print-only-page rounded-3xl border border-[#C6DDD4] bg-white p-6 sm:p-9 shadow-sm">
        <header className="border-b border-[#D4E2DC] pb-4">
          <h1 className="text-[26px] sm:text-[30px] font-extrabold text-[#102A26]">
            {t.summaryTitle}
          </h1>
          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-[18px] text-[#3D5E58]">
            <span>
              <strong>{t.summaryDateLabel}:</strong>{' '}
              <span className="tabular-nums">{formattedDate}</span>
            </span>
            <span>
              <strong>{t.summaryPersonLabel}:</strong>{' '}
              {t.profiles[record.profile].title}
            </span>
          </div>
        </header>

        {/* Result Banner */}
        <div className="mt-5 border-b border-[#E6EFEA] pb-5">
          <h2 className="text-[20px] font-bold text-[#0F6E6E]">
            {t.summaryResultHeading}
          </h2>
          <p className="mt-1 text-[24px] font-extrabold text-[#102A26]">
            {t.resultLabels[record.trafficLight].badge}
          </p>
          <p className="mt-1 text-[19px] text-[#243E39]">{record.explanation}</p>
        </div>

        {/* Vitals */}
        <div className="mt-5 border-b border-[#E6EFEA] pb-5">
          <h2 className="text-[20px] font-bold text-[#0F6E6E]">
            {t.summaryVitalsHeading}
          </h2>
          <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 text-[19px]">
            <div>
              <dt className="text-[16px] text-[#466861]">{t.vitalCards.heartRate}</dt>
              <dd className="font-bold text-[#102A26] tabular-nums">
                {record.vitals.heartRateBpm !== null
                  ? `${record.vitals.heartRateBpm} ${t.scanMetrics.bpmUnit}`
                  : t.vitalCards.confidenceLow}
              </dd>
            </div>
            <div>
              <dt className="text-[16px] text-[#466861]">{t.vitalCards.breathingRate}</dt>
              <dd className="font-bold text-[#102A26] tabular-nums">
                {record.vitals.breathingRateRpm !== null
                  ? `${record.vitals.breathingRateRpm} ${t.scanMetrics.rpmUnit}`
                  : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-[16px] text-[#466861]">{t.vitalCards.stressEstimate}</dt>
              <dd className="font-bold text-[#102A26]">
                {record.vitals.stressEstimate
                  ? t.scanMetrics.stressValues[record.vitals.stressEstimate]
                  : '—'}
              </dd>
            </div>
          </dl>
        </div>

        {/* Answers Given */}
        <div className="mt-5 border-b border-[#E6EFEA] pb-5">
          <h2 className="text-[20px] font-bold text-[#0F6E6E]">
            {t.summaryAnswersHeading}
          </h2>
          <ul className="mt-3 flex flex-col gap-2.5 text-[18px]">
            {record.answers.map((ans) => (
              <li
                key={ans.questionId}
                className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-[#F1F5F3] pb-2 last:border-b-0"
              >
                <span className="text-[#102A26]">
                  {t.questions[ans.questionId].text}
                </span>
                <strong
                  className={`shrink-0 ${
                    ans.answer === 'yes' ? 'text-[#B91C1C]' : 'text-[#15803D]'
                  }`}
                >
                  {ans.answer === 'yes' ? t.yesButton : t.noButton}
                </strong>
              </li>
            ))}
          </ul>
        </div>

        {/* Questions to ask your doctor */}
        <div className="mt-5">
          <h2 className="text-[20px] font-bold text-[#0F6E6E]">
            {t.summaryQuestionsHeading}
          </h2>
          {loading ? (
            <p className="mt-2 text-[18px] text-[#466861]">
              {t.summaryLoadingQuestions}
            </p>
          ) : (
            <ol className="mt-3 list-decimal pl-6 flex flex-col gap-2 text-[19px] text-[#102A26]">
              {questions.map((q, idx) => (
                <li key={idx}>{q}</li>
              ))}
            </ol>
          )}
        </div>

        <footer className="mt-6 border-t border-[#D4E2DC] pt-4 text-[16px] font-semibold text-[#466861]">
          {t.screeningDisclaimer}
        </footer>
      </article>
    </section>
  );
};
