import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Camera,
  Heart,
  RefreshCw,
  Sun,
  Wind,
} from 'lucide-react';
import { TRANSLATIONS } from '../lib/i18n';
import {
  extractFaceRois,
  getFallbackOvalRois,
  getMediaPipeFaceLandmarker,
} from '../lib/mediapipeFace';
import {
  analyzeRppgBuffer,
  createDemoRppgSample,
  extractRoiGreenAndBrightness,
  type RppgSample,
} from '../lib/rppg';
import { speakText, triggerHaptic } from '../lib/speech';
import type { LanguageCode, ScanVitals } from '../types/nadiscan';

interface FaceScanScreenProps {
  lang: LanguageCode;
  demoMode: boolean;
  onEnableDemoMode: () => void;
  onComplete: (vitals: ScanVitals) => void;
}

type ScanPhase =
  | 'ready'
  | 'scanning'
  | 'camera_denied'
  | 'poor_signal';

const REAL_SCAN_SECONDS = 30;
const DEMO_SCAN_SECONDS = 6;

export const FaceScanScreen: React.FC<FaceScanScreenProps> = ({
  lang,
  demoMode,
  onEnableDemoMode,
  onComplete,
}) => {
  const t = TRANSLATIONS[lang];
  const [phase, setPhase] = useState<ScanPhase>('ready');
  const [secondsLeft, setSecondsLeft] = useState<number>(
    demoMode ? DEMO_SCAN_SECONDS : REAL_SCAN_SECONDS
  );
  const [progress, setProgress] = useState<number>(0);
  const [coachingText, setCoachingText] = useState<string>(t.scanCoaching.holdStill);
  const [qualityOk, setQualityOk] = useState<boolean>(true);
  const [liveVitals, setLiveVitals] = useState<ScanVitals>({
    heartRateBpm: null,
    breathingRateRpm: null,
    hrvRmssdMs: null,
    stressEstimate: null,
    confidence: 0,
  });
  const [waveform, setWaveform] = useState<number[]>([]);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const offscreenCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const samplesRef = useRef<RppgSample[]>([]);
  const lastCoachRef = useRef<string>('');
  const lastCoachSpeakMsRef = useRef<number>(0);
  const prevFaceCenterRef = useRef<{ x: number; y: number } | null>(null);
  const scanStartMsRef = useRef<number>(0);
  const lastAnalyzeMsRef = useRef<number>(0);
  const completedRef = useRef<boolean>(false);

  const stopCameraAndLoop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, []);

  useEffect(() => {
    speakText(t.scanReadyPrompt, lang);
    return () => {
      stopCameraAndLoop();
    };
  }, [lang, stopCameraAndLoop, t.scanReadyPrompt]);

  const maybeSpeakCoach = useCallback(
    (message: string) => {
      const now = performance.now();
      if (
        message !== lastCoachRef.current &&
        now - lastCoachSpeakMsRef.current > 4500
      ) {
        lastCoachRef.current = message;
        lastCoachSpeakMsRef.current = now;
        speakText(message, lang);
      }
    },
    [lang]
  );

  const finishScan = useCallback(
    (isDemoRun: boolean) => {
      if (completedRef.current) return;
      completedRef.current = true;
      stopCameraAndLoop();

      const analysis = analyzeRppgBuffer(samplesRef.current);
      const finalVitals: ScanVitals = {
        ...analysis.vitals,
        isDemo: isDemoRun,
      };

      if (
        !isDemoRun &&
        (finalVitals.heartRateBpm === null || finalVitals.confidence < 0.22)
      ) {
        setLiveVitals(finalVitals);
        setPhase('poor_signal');
        speakText(t.poorSignalTitle + '. ' + t.poorSignalBody, lang);
        return;
      }

      triggerHaptic('tap');
      onComplete(finalVitals);
    },
    [lang, onComplete, stopCameraAndLoop, t.poorSignalBody, t.poorSignalTitle]
  );

  const startDemoScan = useCallback(() => {
    stopCameraAndLoop();
    completedRef.current = false;
    samplesRef.current = [];
    setPhase('scanning');
    setSecondsLeft(DEMO_SCAN_SECONDS);
    setProgress(0);
    setQualityOk(true);
    setCoachingText(t.scanCoaching.demoRunning);
    speakText(t.scanCoaching.keepGoing, lang);

    const startWall = performance.now();
    // Pre-seed 16s of virtual baseline so FFT resolves accurately right inside the 6s demo presentation
    const virtualScale = 4; // 6s real time -> 24s rPPG buffer at 30fps
    let lastSampleVirtualMs = 0;

    const step = (now: number) => {
      const elapsedReal = now - startWall;
      const totalRealMs = DEMO_SCAN_SECONDS * 1000;
      const frac = Math.min(1, elapsedReal / totalRealMs);
      setProgress(frac);
      setSecondsLeft(Math.max(0, Math.ceil((totalRealMs - elapsedReal) / 1000)));

      const targetVirtualMs = elapsedReal * virtualScale;
      while (lastSampleVirtualMs <= targetVirtualMs) {
        samplesRef.current.push(createDemoRppgSample(lastSampleVirtualMs, 76, 16));
        lastSampleVirtualMs += 33;
      }

      if (elapsedReal - lastAnalyzeMsRef.current > 350 && samplesRef.current.length >= 150) {
        lastAnalyzeMsRef.current = elapsedReal;
        const analysis = analyzeRppgBuffer(samplesRef.current);
        setLiveVitals({ ...analysis.vitals, isDemo: true });
        setWaveform(analysis.hrWaveform);
      }

      if (frac >= 1) {
        finishScan(true);
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  }, [finishScan, lang, stopCameraAndLoop, t.scanCoaching.demoRunning, t.scanCoaching.keepGoing]);

  const startRealCameraScan = useCallback(async () => {
    stopCameraAndLoop();
    completedRef.current = false;
    samplesRef.current = [];
    prevFaceCenterRef.current = null;
    lastCoachRef.current = '';
    setLiveVitals({
      heartRateBpm: null,
      breathingRateRpm: null,
      hrvRmssdMs: null,
      stressEstimate: null,
      confidence: 0,
    });
    setWaveform([]);

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setPhase('camera_denied');
      speakText(t.cameraDeniedSpoken, lang);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 },
          frameRate: { ideal: 30 },
        },
        audio: false,
      });

      streamRef.current = stream;
      setPhase('scanning');
      setSecondsLeft(REAL_SCAN_SECONDS);
      setProgress(0);
      setCoachingText(t.scanCoaching.holdStill);
      speakText(t.scanCoaching.holdStill, lang);

      // Kick off MediaPipe FaceLandmarker load in parallel
      const landmarkerPromise = getMediaPipeFaceLandmarker();
      let landmarker: Awaited<ReturnType<typeof getMediaPipeFaceLandmarker>> = null;
      landmarkerPromise.then((lm) => {
        landmarker = lm;
      });

      if (!offscreenCanvasRef.current) {
        const c = document.createElement('canvas');
        c.width = 160;
        c.height = 120;
        offscreenCanvasRef.current = c;
      }

      // Wait briefly for video element mount and stream attach
      await new Promise((r) => setTimeout(r, 80));
      const videoEl = videoRef.current;
      if (videoEl) {
        videoEl.srcObject = stream;
        await videoEl.play().catch(() => undefined);
      }

      scanStartMsRef.current = 0;
      lastAnalyzeMsRef.current = 0;
      let goodFramesRun = 0;

      const tick = (now: number) => {
        const video = videoRef.current;
        const canvas = offscreenCanvasRef.current;
        if (!video || !canvas || video.readyState < 2) {
          rafRef.current = requestAnimationFrame(tick);
          return;
        }

        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          rafRef.current = requestAnimationFrame(tick);
          return;
        }

        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const frameData = ctx.getImageData(0, 0, canvas.width, canvas.height);

        let rois = getFallbackOvalRois();
        let faceDetected = true;
        let lowMotion = true;

        if (landmarker) {
          const detected = extractFaceRois(landmarker, video, now);
          if (!detected) {
            faceDetected = false;
          } else {
            rois = [
              detected.foreheadBox,
              detected.leftCheekBox,
              detected.rightCheekBox,
            ];
            if (prevFaceCenterRef.current) {
              const dx = detected.centerPoint.x - prevFaceCenterRef.current.x;
              const dy = detected.centerPoint.y - prevFaceCenterRef.current.y;
              if (Math.hypot(dx, dy) > 0.035) {
                lowMotion = false;
              }
            }
            prevFaceCenterRef.current = detected.centerPoint;
          }
        }

        const roiStats = extractRoiGreenAndBrightness(
          frameData.data,
          canvas.width,
          canvas.height,
          rois
        );

        const enoughLight = roiStats.brightnessMean >= 55;
        const frameQualityOk = faceDetected && enoughLight && lowMotion;
        setQualityOk(frameQualityOk);

        if (!faceDetected) {
          setCoachingText(t.scanCoaching.findingFace);
          maybeSpeakCoach(t.scanCoaching.findingFace);
        } else if (!enoughLight) {
          setCoachingText(t.scanCoaching.brighterPlace);
          maybeSpeakCoach(t.scanCoaching.brighterPlace);
        } else if (!lowMotion) {
          setCoachingText(t.scanCoaching.holdStill);
          maybeSpeakCoach(t.scanCoaching.holdStill);
        } else {
          goodFramesRun++;
          if (goodFramesRun > 15 && scanStartMsRef.current === 0) {
            scanStartMsRef.current = now;
          }
          if (scanStartMsRef.current > 0) {
            const coachMsg =
              goodFramesRun > 90
                ? t.scanCoaching.keepGoing
                : t.scanCoaching.faceLight;
            setCoachingText(coachMsg);
            if (goodFramesRun === 95) {
              maybeSpeakCoach(t.scanCoaching.keepGoing);
            }
          }
        }

        if (scanStartMsRef.current > 0 && faceDetected && enoughLight) {
          samplesRef.current.push({
            timestampMs: now - scanStartMsRef.current,
            green: roiStats.greenMean,
            brightness: roiStats.brightnessMean,
          });
        }

        if (scanStartMsRef.current > 0) {
          const elapsed = now - scanStartMsRef.current;
          const totalMs = REAL_SCAN_SECONDS * 1000;
          const frac = Math.min(1, elapsed / totalMs);
          setProgress(frac);
          setSecondsLeft(Math.max(0, Math.ceil((totalMs - elapsed) / 1000)));

          if (
            elapsed - lastAnalyzeMsRef.current > 1200 &&
            samplesRef.current.length >= 150
          ) {
            lastAnalyzeMsRef.current = elapsed;
            const analysis = analyzeRppgBuffer(samplesRef.current);
            setLiveVitals(analysis.vitals);
            setWaveform(analysis.hrWaveform);
          }

          if (frac >= 1) {
            finishScan(false);
            return;
          }
        }

        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
    } catch {
      stopCameraAndLoop();
      setPhase('camera_denied');
      speakText(t.cameraDeniedSpoken, lang);
    }
  }, [
    finishScan,
    lang,
    maybeSpeakCoach,
    stopCameraAndLoop,
    t.cameraDeniedSpoken,
    t.scanCoaching.brighterPlace,
    t.scanCoaching.faceLight,
    t.scanCoaching.findingFace,
    t.scanCoaching.holdStill,
    t.scanCoaching.keepGoing,
  ]);

  // If user toggles Demo Mode while on ready or camera_denied, start demo smoothly
  const handleStartClick = () => {
    triggerHaptic('tap');
    if (demoMode) {
      startDemoScan();
    } else {
      startRealCameraScan();
    }
  };

  // Build SVG waveform path from live filtered HR samples
  const waveformPath = React.useMemo(() => {
    if (waveform.length < 2) return '';
    const min = Math.min(...waveform);
    const max = Math.max(...waveform);
    const span = Math.max(0.001, max - min);
    return waveform
      .map((v, i) => {
        const x = (i / (waveform.length - 1)) * 280;
        const y = 44 - ((v - min) / span) * 36;
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [waveform]);

  const beatDurationSec =
    liveVitals.heartRateBpm && liveVitals.heartRateBpm > 35
      ? Math.max(0.42, Math.min(1.4, 60 / liveVitals.heartRateBpm))
      : 0.85;

  const ringRadius = 114;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset = ringCircumference * (1 - progress);

  if (phase === 'camera_denied') {
    return (
      <section className="mx-auto flex w-full max-w-2xl flex-col items-center gap-6 px-4 py-6 text-center sm:px-6">
        <div className="w-full overflow-hidden rounded-3xl border border-[#D4E2DC] bg-white p-5 shadow-sm">
          <div className="mx-auto max-w-sm overflow-hidden rounded-2xl bg-[#EEF5F1]">
            <img
              src="/src/assets/images/camera_guide_illustration_1796187114089.jpg"
              alt={t.cameraDeniedTitle}
              referrerPolicy="no-referrer"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <h1 className="mt-5 text-[26px] font-extrabold text-[#102A26]">
            {t.cameraDeniedTitle}
          </h1>
          <p className="mt-3 text-[20px] font-medium leading-relaxed text-[#3D5E58]">
            {t.cameraDeniedBody}
          </p>
        </div>

        <button
          type="button"
          onClick={handleStartClick}
          className="flex min-h-[68px] w-full max-w-md items-center justify-center gap-3 rounded-2xl bg-[#0F6E6E] px-6 py-4 text-[22px] font-bold text-white shadow-md hover:bg-[#0B5555] active:scale-[0.98]"
        >
          <RefreshCw className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{t.tryAgain}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onEnableDemoMode();
            startDemoScan();
          }}
          className="min-h-[48px] px-4 py-2 text-[18px] font-semibold text-[#0F6E6E] underline underline-offset-4"
        >
          {t.useDemoScan}
        </button>
      </section>
    );
  }

  if (phase === 'poor_signal') {
    return (
      <section className="mx-auto flex w-full max-w-2xl flex-col items-center gap-6 px-4 py-6 text-center sm:px-6">
        <div className="w-full rounded-3xl border border-[#E7C98B] bg-[#FFFBEB] p-6 sm:p-8 shadow-sm text-left">
          <div className="flex items-center gap-3 text-[#B45309]">
            <AlertCircle className="h-8 w-8 shrink-0" aria-hidden="true" />
            <h1 className="text-[24px] font-extrabold text-[#102A26]">
              {t.poorSignalTitle}
            </h1>
          </div>
          <p className="mt-3 text-[20px] font-medium text-[#3D5E58]">
            {t.poorSignalBody}
          </p>
          <ul className="mt-4 flex flex-col gap-2.5 text-[19px] font-medium text-[#102A26]">
            {t.poorSignalTips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <Sun className="mt-1 h-5 w-5 shrink-0 text-[#B45309]" aria-hidden="true" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={handleStartClick}
          className="flex min-h-[68px] w-full max-w-md items-center justify-center gap-3 rounded-2xl bg-[#0F6E6E] px-6 py-4 text-[22px] font-bold text-white shadow-md hover:bg-[#0B5555] active:scale-[0.98]"
        >
          <RefreshCw className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{t.tryAgain}</span>
        </button>

        <button
          type="button"
          onClick={() => onComplete(liveVitals)}
          className="min-h-[48px] px-4 py-2 text-[19px] font-semibold text-[#0F6E6E] underline underline-offset-4"
        >
          {t.continueAnyway}
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-5 px-4 py-4 sm:px-6">
      <div className="text-center">
        <h1 className="text-[26px] sm:text-[30px] font-extrabold text-[#102A26]">
          {t.scanTitle}
        </h1>
        <p className="mt-1 text-[20px] font-semibold text-[#0F6E6E]" role="status" aria-live="polite">
          {phase === 'scanning' ? coachingText : t.scanReadyPrompt}
        </p>
      </div>

      {/* Camera / Face Oval Ring Container */}
      <div className="relative flex h-[280px] w-[280px] sm:h-[300px] sm:w-[300px] items-center justify-center">
        {/* Video or Demo Visual inside circle */}
        <div className="relative h-[202px] w-[158px] overflow-hidden rounded-[999px] border-2 border-[#C6DDD4] bg-[#14332F] shadow-inner">
          {!demoMode ? (
            <video
              ref={videoRef}
              playsInline
              muted
              autoPlay
              className="h-full w-full scale-x-[-1] object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#174A44] to-[#0E312D] text-[#E6F4F1] p-4 text-center">
              <div className="h-24 w-20 rounded-full border-2 border-dashed border-[#8CD3C4]/70 flex items-center justify-center">
                <Camera className="h-9 w-9 text-[#8CD3C4]" aria-hidden="true" />
              </div>
              <span className="mt-3 text-[16px] font-semibold text-[#CBEBE4]">
                {t.demoModeOn}
              </span>
            </div>
          )}

          {phase === 'ready' && !demoMode && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#102A26]/65 p-4 text-center text-white">
              <Camera className="h-10 w-10 mb-2" aria-hidden="true" />
              <span className="text-[17px] font-semibold leading-snug">
                {t.scanCoaching.findingFace}
              </span>
            </div>
          )}
        </div>

        {/* Animated Countdown Ring */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
          viewBox="0 0 260 260"
          aria-hidden="true"
        >
          <circle
            cx="130"
            cy="130"
            r={ringRadius}
            fill="none"
            stroke="#DCEAE4"
            strokeWidth="12"
          />
          <circle
            cx="130"
            cy="130"
            r={ringRadius}
            fill="none"
            stroke={qualityOk ? '#0F6E6E' : '#B45309'}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringDashOffset}
            style={{ transition: 'stroke-dashoffset 180ms linear' }}
          />
        </svg>
      </div>

      {phase === 'ready' ? (
        <button
          type="button"
          onClick={handleStartClick}
          className="flex min-h-[72px] w-full max-w-md items-center justify-center gap-3 rounded-2xl bg-[#0F6E6E] px-6 py-4 text-[22px] font-bold text-white shadow-md transition hover:bg-[#0B5555] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F6E6E]/40 active:scale-[0.98]"
        >
          <Camera className="h-7 w-7 shrink-0" aria-hidden="true" />
          <span>{t.scanStartButton}</span>
        </button>
      ) : (
        <div className="flex w-full max-w-xl flex-col gap-4">
          {/* Countdown & Synced Pulsing Heart */}
          <div className="flex items-center justify-between rounded-2xl border border-[#D4E2DC] bg-white px-5 py-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div
                className="animate-heartbeat flex h-12 w-12 items-center justify-center rounded-full bg-[#FDE8E8] text-[#B91C1C]"
                style={{ '--beat-duration': `${beatDurationSec}s` } as React.CSSProperties}
              >
                <Heart className="h-7 w-7 fill-current" aria-hidden="true" />
              </div>
              <div>
                <div className="text-[16px] font-semibold text-[#466861]">
                  {t.scanMetrics.heartRate}
                </div>
                <div className="text-[24px] font-extrabold text-[#102A26] tabular-nums">
                  {liveVitals.heartRateBpm !== null
                    ? `${liveVitals.heartRateBpm} ${t.scanMetrics.bpmUnit}`
                    : '—'}
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-[30px] font-extrabold text-[#0F6E6E] tabular-nums leading-none">
                {secondsLeft}s
              </div>
              <div className="text-[15px] font-medium text-[#466861]">
                {t.scanSecondsLeft}
              </div>
            </div>
          </div>

          {/* Live Pulse Waveform + Breathing & Stress Estimate */}
          <div className="rounded-2xl border border-[#D4E2DC] bg-white p-4 shadow-sm">
            <svg
              viewBox="0 0 280 50"
              className="h-14 w-full"
              role="img"
              aria-label={t.scanMetrics.heartRate}
            >
              <path
                d={waveformPath || 'M0,25 L280,25'}
                fill="none"
                stroke="#0F6E6E"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-[#E6EFEA] pt-3 text-[17px]">
              <div className="flex items-center gap-2">
                <Wind className="h-5 w-5 shrink-0 text-[#0F6E6E]" aria-hidden="true" />
                <div>
                  <div className="text-[15px] text-[#466861]">
                    {t.scanMetrics.breathing}
                  </div>
                  <div className="font-bold text-[#102A26] tabular-nums">
                    {liveVitals.breathingRateRpm !== null
                      ? `${liveVitals.breathingRateRpm} ${t.scanMetrics.rpmUnit}`
                      : '—'}
                  </div>
                </div>
              </div>

              <div>
                <div className="text-[15px] text-[#466861]">
                  {t.scanMetrics.stressEstimateLabel}
                </div>
                <div className="font-bold text-[#102A26]">
                  {liveVitals.stressEstimate
                    ? t.scanMetrics.stressValues[liveVitals.stressEstimate]
                    : '—'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Bottom Time-Remaining Progress Bar */}
      <div className="mt-1 w-full max-w-xl pt-1" data-testid="face-scan-progress-container">
        <div className="mb-1.5 flex items-center justify-between text-[14px] font-medium text-[#466861] tabular-nums">
          <span>{t.scanTitle}</span>
          <span>
            {secondsLeft} {t.scanSecondsLeft}
          </span>
        </div>
        <div
          role="progressbar"
          data-testid="face-scan-progress-bar"
          aria-label={t.scanSecondsLeft}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          className="h-2.5 w-full overflow-hidden rounded-full bg-[#DCECE6]"
        >
          <div
            className="h-full rounded-full bg-[#4AA39B] transition-[width] duration-200 ease-linear"
            style={{ width: `${Math.min(100, Math.max(0, Math.round(progress * 100)))}%` }}
          />
        </div>
      </div>
    </section>
  );
};
