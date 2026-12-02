import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Mic, MicOff, Volume2, X } from 'lucide-react';
import { getLanguageNameEnglish, TRANSLATIONS } from '../lib/i18n';
import { getBcp47Locale, speakText, triggerHaptic } from '../lib/speech';
import type {
  AnswerValue,
  LanguageCode,
  ProfileType,
  QuestionAnswer,
  QuestionId,
} from '../types/nadiscan';

interface QuestionsScreenProps {
  lang: LanguageCode;
  profile: ProfileType;
  onComplete: (answers: QuestionAnswer[]) => void;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
}

function localInterpretTranscript(transcript: string): AnswerValue {
  const s = transcript.toLowerCase().trim();
  const yesWords = [
    'yes',
    'yeah',
    'yep',
    'haan',
    'ha',
    'हाँ',
    'हां',
    'ji',
    'houdu',
    'ಹೌದು',
    'aam',
    'ஆம்',
    'avunu',
    'అవును',
    'bad',
    'poor',
    'pain',
    'fever',
    'weak',
    'less',
    'bleeding',
    'swelling',
    'headache',
  ];
  const noWords = [
    'no',
    'nope',
    'nah',
    'nahi',
    'nahin',
    'नहीं',
    'illa',
    'ಇಲ್ಲ',
    'illai',
    'இல்லை',
    'ledu',
    'కాదు',
    'లేదు',
    'good',
    'fine',
    'well',
    'normal',
  ];

  if (noWords.some((w) => s.includes(w))) return 'no';
  if (yesWords.some((w) => s.includes(w))) return 'yes';
  return 'unclear';
}

export const QuestionsScreen: React.FC<QuestionsScreenProps> = ({
  lang,
  profile,
  onComplete,
}) => {
  const t = TRANSLATIONS[lang];

  const questionIds: QuestionId[] = useMemo(() => {
    if (profile === 'pregnant') {
      return [
        'heavy_bleeding',
        'severe_headache_vision',
        'face_hand_swelling',
        'reduced_fetal_movement',
      ];
    }
    if (profile === 'pcos') {
      return [
        'pcos_irregular_periods',
        'pcos_pain_bleeding',
        'pcos_weight_acne_hair',
      ];
    }
    return ['chest_breathlessness', 'poor_sleep', 'fever_weakness'];
  }, [profile]);

  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<QuestionAnswer[]>([]);
  const [listening, setListening] = useState(false);
  const [interpreting, setInterpreting] = useState(false);
  const [transcriptNote, setTranscriptNote] = useState<string>('');
  const [micUnsupported, setMicUnsupported] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const currentQuestionId = questionIds[stepIndex];
  const currentQuestion = t.questions[currentQuestionId];

  useEffect(() => {
    setTranscriptNote('');
    setMicUnsupported(false);
    speakText(currentQuestion.spoken, lang);
    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore
      }
    };
  }, [currentQuestion.spoken, lang, stepIndex]);

  const recordAnswer = useCallback(
    (ans: QuestionAnswer) => {
      triggerHaptic('tap');
      const next = [...answers, ans];
      if (stepIndex + 1 >= questionIds.length) {
        onComplete(next);
      } else {
        setAnswers(next);
        setStepIndex(stepIndex + 1);
      }
    },
    [answers, onComplete, questionIds.length, stepIndex]
  );

  const interpretWithGemini = useCallback(
    async (spokenText: string) => {
      setInterpreting(true);
      setTranscriptNote(spokenText);

      try {
        const res = await fetch('/api/interpret-answer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            transcript: spokenText,
            questionId: currentQuestionId,
            questionText: currentQuestion.text,
            languageName: getLanguageNameEnglish(lang),
          }),
        });

        if (res.ok) {
          const data = (await res.json()) as {
            answer?: AnswerValue;
            severity?: QuestionAnswer['severity'];
            briefSummary?: string;
          };
          if (data.answer === 'yes' || data.answer === 'no') {
            setInterpreting(false);
            recordAnswer({
              questionId: currentQuestionId,
              answer: data.answer,
              severity: data.severity,
              rawTranscript: spokenText,
              briefSummary: data.briefSummary,
            });
            return;
          }
        }
      } catch {
        // Offline or network error -> fall back locally
      }

      const localAns = localInterpretTranscript(spokenText);
      setInterpreting(false);
      if (localAns === 'yes' || localAns === 'no') {
        recordAnswer({
          questionId: currentQuestionId,
          answer: localAns,
          rawTranscript: spokenText,
        });
      }
    },
    [currentQuestion.text, currentQuestionId, lang, recordAnswer]
  );

  const handleMicPress = () => {
    triggerHaptic('tap');
    if (listening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // Ignore
      }
      setListening(false);
      return;
    }

    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike })
        .webkitSpeechRecognition;

    if (!SpeechRec) {
      setMicUnsupported(true);
      speakText(t.micNotSupported, lang);
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang = getBcp47Locale(lang);
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      recognitionRef.current = rec;

      rec.onresult = (event) => {
        const spoken = event.results?.[0]?.[0]?.transcript ?? '';
        setListening(false);
        if (spoken.trim()) {
          void interpretWithGemini(spoken.trim());
        }
      };
      rec.onerror = () => {
        setListening(false);
      };
      rec.onend = () => {
        setListening(false);
      };

      setListening(true);
      rec.start();
    } catch {
      setListening(false);
      setMicUnsupported(true);
    }
  };

  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-5 sm:px-6">
      {/* Progress text (unboxed, high contrast) */}
      <div className="flex items-center justify-between text-[18px] font-bold text-[#0F6E6E]">
        <span>
          {t.questionStepLabel} {stepIndex + 1} / {questionIds.length}
        </span>
        <button
          type="button"
          onClick={() => speakText(currentQuestion.spoken, lang)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#C6DDD4] bg-[#EEF5F1] px-4 py-2 text-[17px] font-semibold text-[#0F6E6E]"
          aria-label={t.listenAgain}
        >
          <Volume2 className="h-5 w-5" aria-hidden="true" />
          <span>{t.listenAgain}</span>
        </button>
      </div>

      {/* Question Card */}
      <div className="rounded-3xl border border-[#D4E2DC] bg-white p-6 sm:p-8 shadow-sm">
        <h1 className="text-[25px] sm:text-[30px] font-extrabold leading-snug text-[#102A26] text-balance">
          {currentQuestion.text}
        </h1>

        {transcriptNote && (
          <p className="mt-4 text-[18px] font-medium text-[#3D5E58]">
            {t.youSaidLabel} “{transcriptNote}”
          </p>
        )}

        {micUnsupported && (
          <p className="mt-4 text-[18px] font-medium text-[#B45309]">
            {t.micNotSupported}
          </p>
        )}
      </div>

      {/* Giant Yes / No Tap Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <button
          type="button"
          disabled={interpreting}
          onClick={() =>
            recordAnswer({ questionId: currentQuestionId, answer: 'yes' })
          }
          className="flex min-h-[84px] items-center justify-center gap-3 rounded-2xl border-2 border-[#15803D] bg-[#E8F7EE] px-4 py-4 text-[24px] font-extrabold text-[#14532D] shadow-sm transition hover:bg-[#D5F0DF] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#15803D]/30 active:scale-[0.98]"
        >
          <Check className="h-8 w-8 shrink-0" aria-hidden="true" />
          <span>{t.yesButton}</span>
        </button>

        <button
          type="button"
          disabled={interpreting}
          onClick={() =>
            recordAnswer({ questionId: currentQuestionId, answer: 'no' })
          }
          className="flex min-h-[84px] items-center justify-center gap-3 rounded-2xl border-2 border-[#B91C1C]/40 bg-[#FEF2F2] px-4 py-4 text-[24px] font-extrabold text-[#7F1D1D] shadow-sm transition hover:bg-[#FEE2E2] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B91C1C]/30 active:scale-[0.98]"
        >
          <X className="h-8 w-8 shrink-0" aria-hidden="true" />
          <span>{t.noButton}</span>
        </button>
      </div>

      {/* Voice Mic Input Button */}
      <button
        type="button"
        onClick={handleMicPress}
        disabled={interpreting}
        className={`flex min-h-[68px] w-full items-center justify-center gap-3 rounded-2xl px-6 py-4 text-[21px] font-bold shadow-sm transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F6E6E]/40 active:scale-[0.98] ${
          listening
            ? 'bg-[#B45309] text-white'
            : 'bg-[#0F6E6E] text-white hover:bg-[#0B5555]'
        }`}
      >
        {listening ? (
          <>
            <MicOff className="h-7 w-7 shrink-0" aria-hidden="true" />
            <span>{t.listeningNow}</span>
          </>
        ) : (
          <>
            <Mic className="h-7 w-7 shrink-0" aria-hidden="true" />
            <span>{interpreting ? t.checkingAnswer : t.speakButton}</span>
          </>
        )}
      </button>
    </section>
  );
};
