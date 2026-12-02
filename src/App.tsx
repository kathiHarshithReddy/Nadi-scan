import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, EyeOff, Volume2, WifiOff } from 'lucide-react';
import { CalculatorShield } from './components/CalculatorShield';
import { DoctorSummaryScreen } from './components/DoctorSummaryScreen';
import { FaceScanScreen } from './components/FaceScanScreen';
import { HistoryScreen } from './components/HistoryScreen';
import { LanguageScreen } from './components/LanguageScreen';
import { PrivacyScreen } from './components/PrivacyScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { QuestionsScreen } from './components/QuestionsScreen';
import { ResultScreen } from './components/ResultScreen';
import { TRANSLATIONS } from './lib/i18n';
import { speakText, stopSpeaking } from './lib/speech';
import {
  clearScanHistory,
  loadActiveLocalProfileId,
  loadLocalProfiles,
  loadScanHistory,
  saveActiveLocalProfileId,
  saveLocalProfiles,
  saveScanRecord,
} from './lib/storage';
import { evaluateScreening } from './lib/triage';
import type {
  LanguageCode,
  LocalFamilyProfile,
  ProfileType,
  QuestionAnswer,
  ScanRecord,
  ScanVitals,
  ScreenStep,
} from './types/nadiscan';

export default function App() {
  const [lang, setLang] = useState<LanguageCode>('en');
  const [step, setStep] = useState<ScreenStep>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'profile';
      }
    }
    return 'language';
  });
  const [profile, setProfile] = useState<ProfileType>('myself');
  const [vitals, setVitals] = useState<ScanVitals>({
    heartRateBpm: null,
    breathingRateRpm: null,
    hrvRmssdMs: null,
    stressEstimate: null,
    confidence: 0,
  });
  const [history, setHistory] = useState<ScanRecord[]>(() => loadScanHistory());
  const [localProfiles, setLocalProfiles] = useState<LocalFamilyProfile[]>(() =>
    loadLocalProfiles()
  );
  const [activeLocalProfileId, setActiveLocalProfileId] = useState<string>(() =>
    loadActiveLocalProfileId()
  );
  const [activeRecord, setActiveRecord] = useState<ScanRecord | null>(null);
  const [demoMode, setDemoMode] = useState<boolean>(false);
  const [ashaCampMode, setAshaCampMode] = useState<boolean>(false);
  const [privacySeenInCamp, setPrivacySeenInCamp] = useState<boolean>(false);
  const [isShielded, setIsShielded] = useState<boolean>(false);
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const t = TRANSLATIONS[lang];

  const activeLocalProfile =
    localProfiles.find((p) => p.id === activeLocalProfileId) ?? localProfiles[0];

  const handleSelectLocalProfile = (id: string) => {
    setActiveLocalProfileId(id);
    saveActiveLocalProfileId(id);
  };

  const handleAddLocalProfile = () => {
    const nextNum = localProfiles.length + 1;
    const newProfile: LocalFamilyProfile = {
      id: `profile_${Date.now()}`,
      name: `${t.profileDefaultPrefix} ${nextNum}`,
    };
    const updated = saveLocalProfiles([...localProfiles, newProfile]);
    setLocalProfiles(updated);
    setActiveLocalProfileId(newProfile.id);
    saveActiveLocalProfileId(newProfile.id);
  };

  const handleBack = () => {
    stopSpeaking();
    if (step === 'profile') setStep('language');
    else if (step === 'privacy') setStep('profile');
    else if (step === 'scan') setStep(ashaCampMode && privacySeenInCamp ? 'profile' : 'privacy');
    else if (step === 'questions') setStep('scan');
    else if (step === 'result') setStep('profile');
    else if (step === 'summary') setStep(activeRecord ? 'result' : 'history');
    else if (step === 'history') setStep('profile');
  };

  const handleCompleteQuestions = useCallback(
    (answers: QuestionAnswer[]) => {
      const evaluation = evaluateScreening({
        profile,
        vitals,
        answers,
        history,
        localProfileId: activeLocalProfileId,
      });

      const isMaternalUrgent =
        profile === 'pregnant' &&
        evaluation.reasons.includes('maternal_danger_sign');

      let fallback = isMaternalUrgent
        ? t.maternalUrgentFallback
        : t.fallbackResults[evaluation.trafficLight];

      if (profile === 'pcos') {
        const hasMultiplePcos = evaluation.reasons.includes('pcos_multiple_signs');
        fallback = hasMultiplePcos ? t.pcosFallbacks.multipleSigns : t.pcosFallbacks.calm;
      }

      const record: ScanRecord = {
        id: `scan_${Date.now()}`,
        createdAtIso: new Date().toISOString(),
        language: lang,
        profile,
        localProfileId: activeLocalProfileId,
        vitals,
        answers,
        trafficLight: evaluation.trafficLight,
        reasons: evaluation.reasons,
        explanation: fallback.explanation,
        oneLineReason: fallback.oneLineReason,
        baselineComparison: evaluation.baselineComparison,
      };

      const updatedHistory = saveScanRecord(record);
      setHistory(updatedHistory);
      setActiveRecord(record);
      setStep('result');
    },
    [
      activeLocalProfileId,
      history,
      lang,
      profile,
      t.fallbackResults,
      t.maternalUrgentFallback,
      t.pcosFallbacks.calm,
      t.pcosFallbacks.multipleSigns,
      vitals,
    ]
  );

  const handleUpdateExplanation = useCallback(
    (id: string, explanation: string, oneLineReason: string) => {
      setActiveRecord((prev) => {
        if (!prev || prev.id !== id) return prev;
        const updated = { ...prev, explanation, oneLineReason };
        setHistory(saveScanRecord(updated));
        return updated;
      });
    },
    []
  );

  const handleUpdateDoctorQuestions = useCallback(
    (id: string, doctorQuestions: string[]) => {
      setActiveRecord((prev) => {
        if (!prev || prev.id !== id) return prev;
        const updated = { ...prev, doctorQuestions };
        setHistory(saveScanRecord(updated));
        return updated;
      });
    },
    []
  );

  const headerSpokenPrompt =
    step === 'profile'
      ? t.profileSpokenPrompt
      : step === 'privacy'
        ? t.privacyStatement
        : step === 'scan'
          ? t.scanReadyPrompt
          : step === 'history'
            ? t.historyTitle
            : null;

  return (
    <div className="min-h-dvh bg-[#FBF9F4] text-[#102A26] flex flex-col">
      {isShielded && (
        <CalculatorShield
          lang={lang}
          onUnlock={() => setIsShielded(false)}
        />
      )}

      {/* Compact Sticky Top Bar (< 15% mobile viewport) */}
      <header className="no-print sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#DCE7E1] bg-[#FBF9F4]/95 px-4 backdrop-blur-sm">
        <div className="flex items-center gap-2 min-w-0">
          {step !== 'language' ? (
            <button
              type="button"
              onClick={handleBack}
              aria-label={t.back}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl px-2.5 text-[18px] font-bold text-[#0F6E6E] hover:bg-[#EEF5F1]"
            >
              <ArrowLeft className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{t.back}</span>
            </button>
          ) : (
            <span className="text-[20px] font-extrabold tracking-tight text-[#0F6E6E] whitespace-nowrap">
              {t.appName}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {headerSpokenPrompt && (
            <button
              type="button"
              onClick={() => speakText(headerSpokenPrompt, lang)}
              aria-label={t.listenAgain}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#C6DDD4] bg-[#EEF5F1] px-3 py-1 text-[15px] font-bold text-[#0F6E6E] hover:bg-[#E1EFE8]"
            >
              <Volume2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{t.listenAgain}</span>
            </button>
          )}

          {!isOnline && (
            <span
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#B45309]"
              role="status"
            >
              <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{t.offlineNote}</span>
            </span>
          )}

          {/* Discreet Quick Hide Privacy Shield Button */}
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setIsShielded(true);
            }}
            aria-label={t.quickHide}
            title={t.quickHide}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-[#5D7A74] hover:bg-[#EEF5F1] hover:text-[#102A26]"
          >
            <EyeOff className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Discreet corner Demo Mode toggle for stage presentations */}
          <button
            type="button"
            onClick={() => setDemoMode((d) => !d)}
            aria-pressed={demoMode}
            aria-label={demoMode ? t.demoModeOn : t.demoModeOff}
            className={`min-h-[36px] rounded-lg px-2.5 py-1 text-[13px] font-semibold transition ${
              demoMode
                ? 'bg-[#0F6E6E] text-white'
                : 'text-[#6A8882] hover:bg-[#EEF5F1] hover:text-[#102A26]'
            }`}
          >
            {demoMode ? t.demoModeOn : t.demoModeOff}
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-center pb-8">
        {step === 'language' && (
          <LanguageScreen
            currentLang={lang}
            ashaCampMode={ashaCampMode}
            onToggleAshaCampMode={() => setAshaCampMode((m) => !m)}
            onSelectLanguage={(selected) => {
              setLang(selected);
              setStep('profile');
            }}
          />
        )}

        {step === 'profile' && (
          <ProfileScreen
            lang={lang}
            historyCount={history.length}
            activeFamilyProfileName={activeLocalProfile?.name ?? 'Profile 1'}
            ashaCampMode={ashaCampMode}
            onSelectProfile={(p) => {
              setProfile(p);
              if (ashaCampMode && privacySeenInCamp) {
                setStep('scan');
              } else {
                setStep('privacy');
              }
            }}
            onOpenHistory={() => setStep('history')}
          />
        )}

        {step === 'privacy' && (
          <PrivacyScreen
            lang={lang}
            onContinue={() => {
              if (ashaCampMode) {
                setPrivacySeenInCamp(true);
              }
              setStep('scan');
            }}
          />
        )}

        {step === 'scan' && (
          <FaceScanScreen
            lang={lang}
            demoMode={demoMode}
            onEnableDemoMode={() => setDemoMode(true)}
            onComplete={(scannedVitals) => {
              setVitals(scannedVitals);
              setStep('questions');
            }}
          />
        )}

        {step === 'questions' && (
          <QuestionsScreen
            lang={lang}
            profile={profile}
            onComplete={handleCompleteQuestions}
          />
        )}

        {step === 'result' && activeRecord && (
          <ResultScreen
            lang={lang}
            record={activeRecord}
            isOnline={isOnline}
            onUpdateExplanation={handleUpdateExplanation}
            onOpenSummary={() => setStep('summary')}
            onStartNewCheck={() => {
              stopSpeaking();
              setStep('profile');
            }}
          />
        )}

        {step === 'summary' && activeRecord && (
          <DoctorSummaryScreen
            lang={lang}
            record={activeRecord}
            isOnline={isOnline}
            onUpdateDoctorQuestions={handleUpdateDoctorQuestions}
            onBack={() => setStep('result')}
          />
        )}

        {step === 'history' && (
          <HistoryScreen
            lang={lang}
            history={history}
            localProfiles={localProfiles}
            activeLocalProfileId={activeLocalProfileId}
            ashaCampMode={ashaCampMode}
            onSelectLocalProfile={handleSelectLocalProfile}
            onAddLocalProfile={handleAddLocalProfile}
            onSelectRecord={(rec) => {
              setActiveRecord(rec);
              setStep('summary');
            }}
            onClearHistory={() => {
              clearScanHistory();
              setHistory([]);
            }}
            onStartNewCheck={() => setStep('profile')}
          />
        )}
      </main>
    </div>
  );
}
