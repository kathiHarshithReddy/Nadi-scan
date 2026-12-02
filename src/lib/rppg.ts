import type { ScanVitals, StressLevel } from '../types/nadiscan';

export interface RppgSample {
  timestampMs: number;
  green: number;
  brightness: number;
}

export interface RoiBox {
  x: number; // 0..1 normalized
  y: number; // 0..1 normalized
  w: number; // 0..1 normalized
  h: number; // 0..1 normalized
}

export interface RoiExtractionResult {
  greenMean: number;
  brightnessMean: number;
  pixelCount: number;
}

/**
 * Extracts average green-channel intensity and perceived luminance
 * from normalized ROI bounding boxes on an RGBA canvas buffer.
 */
export function extractRoiGreenAndBrightness(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  boxes: RoiBox[]
): RoiExtractionResult {
  let greenSum = 0;
  let brightnessSum = 0;
  let count = 0;

  for (const box of boxes) {
    const startX = Math.max(0, Math.floor(box.x * width));
    const endX = Math.min(width - 1, Math.floor((box.x + box.w) * width));
    const startY = Math.max(0, Math.floor(box.y * height));
    const endY = Math.min(height - 1, Math.floor((box.y + box.h) * height));

    const step = width > 240 ? 2 : 1;
    for (let y = startY; y <= endY; y += step) {
      for (let x = startX; x <= endX; x += step) {
        const idx = (y * width + x) * 4;
        const r = rgba[idx];
        const g = rgba[idx + 1];
        const b = rgba[idx + 2];
        greenSum += g;
        brightnessSum += 0.299 * r + 0.587 * g + 0.114 * b;
        count++;
      }
    }
  }

  if (count === 0) {
    return { greenMean: 0, brightnessMean: 0, pixelCount: 0 };
  }

  return {
    greenMean: greenSum / count,
    brightnessMean: brightnessSum / count,
    pixelCount: count,
  };
}

/**
 * Linearly interpolates irregular camera frame timestamps onto a uniform sampling grid.
 */
export function resampleUniform(
  samples: RppgSample[],
  targetFs = 30
): { values: number[]; fs: number; durationSec: number } {
  if (samples.length < 2) {
    return { values: [], fs: targetFs, durationSec: 0 };
  }

  const sorted = [...samples].sort((a, b) => a.timestampMs - b.timestampMs);
  const t0 = sorted[0].timestampMs;
  const tEnd = sorted[sorted.length - 1].timestampMs;
  const durationSec = (tEnd - t0) / 1000;

  if (durationSec <= 0) {
    return { values: [], fs: targetFs, durationSec: 0 };
  }

  const totalOut = Math.floor(durationSec * targetFs) + 1;
  const values: number[] = new Array(totalOut);
  const stepMs = 1000 / targetFs;

  let srcIdx = 0;
  for (let i = 0; i < totalOut; i++) {
    const t = t0 + i * stepMs;
    while (srcIdx < sorted.length - 2 && sorted[srcIdx + 1].timestampMs < t) {
      srcIdx++;
    }
    const a = sorted[srcIdx];
    const b = sorted[Math.min(srcIdx + 1, sorted.length - 1)];
    const span = b.timestampMs - a.timestampMs;
    const alpha = span > 0 ? Math.max(0, Math.min(1, (t - a.timestampMs) / span)) : 0;
    values[i] = a.green + (b.green - a.green) * alpha;
  }

  return { values, fs: targetFs, durationSec };
}

/**
 * Moving-average detrending to remove slow illumination drift and DC offset.
 */
export function detrendMovingAverage(signal: number[], windowSamples: number): number[] {
  const n = signal.length;
  if (n === 0) return [];
  const half = Math.max(1, Math.floor(windowSamples / 2));
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] + signal[i];
  }

  const out = new Array<number>(n);
  for (let i = 0; i < n; i++) {
    const left = Math.max(0, i - half);
    const right = Math.min(n - 1, i + half);
    const mean = (prefix[right + 1] - prefix[left]) / (right - left + 1);
    out[i] = signal[i] - mean;
  }
  return out;
}

interface BiquadCoeffs {
  b0: number;
  b1: number;
  b2: number;
  a1: number;
  a2: number;
}

function designButterworthLowpass(fs: number, cutoffHz: number): BiquadCoeffs {
  const safeCutoff = Math.min(cutoffHz, fs * 0.45);
  const ita = 1.0 / Math.tan((Math.PI * safeCutoff) / fs);
  const q = Math.SQRT2;
  const b0 = 1.0 / (1.0 + q * ita + ita * ita);
  const b1 = 2 * b0;
  const b2 = b0;
  const a1 = 2 * (1 - ita * ita) * b0;
  const a2 = (1 - q * ita + ita * ita) * b0;
  return { b0, b1, b2, a1, a2 };
}

function designButterworthHighpass(fs: number, cutoffHz: number): BiquadCoeffs {
  const safeCutoff = Math.max(0.01, Math.min(cutoffHz, fs * 0.45));
  const ita = Math.tan((Math.PI * safeCutoff) / fs);
  const q = Math.SQRT2;
  const b0 = 1.0 / (1.0 + q * ita + ita * ita);
  const b1 = -2 * b0;
  const b2 = b0;
  const a1 = 2 * (ita * ita - 1) * b0;
  const a2 = (1 - q * ita + ita * ita) * b0;
  return { b0, b1, b2, a1, a2 };
}

function applyBiquad(signal: number[], c: BiquadCoeffs): number[] {
  const out = new Array<number>(signal.length);
  let x1 = 0;
  let x2 = 0;
  let y1 = 0;
  let y2 = 0;
  for (let i = 0; i < signal.length; i++) {
    const x0 = signal[i];
    const y0 = c.b0 * x0 + c.b1 * x1 + c.b2 * x2 - c.a1 * y1 - c.a2 * y2;
    out[i] = y0;
    x2 = x1;
    x1 = x0;
    y2 = y1;
    y1 = y0;
  }
  return out;
}

function applyZeroPhaseBiquad(signal: number[], c: BiquadCoeffs): number[] {
  const forward = applyBiquad(signal, c);
  const reversed = forward.slice().reverse();
  const backward = applyBiquad(reversed, c);
  return backward.reverse();
}

/**
 * Zero-phase Butterworth band-pass filter.
 */
export function biquadBandpass(
  signal: number[],
  fs: number,
  lowHz: number,
  highHz: number
): number[] {
  if (signal.length < 12) return signal.slice();
  const hpf = designButterworthHighpass(fs, lowHz);
  const lpf = designButterworthLowpass(fs, highHz);
  const highPassed = applyZeroPhaseBiquad(signal, hpf);
  return applyZeroPhaseBiquad(highPassed, lpf);
}

/**
 * Iterative radix-2 Cooley-Tukey FFT on real-valued input.
 * Applies a Hann window and zero-pads to at least minFftSize.
 */
export function computeFftSpectrum(
  signal: number[],
  fs: number,
  minFftSize = 1024
): { freqs: number[]; magnitudes: number[] } {
  const n = signal.length;
  if (n === 0) return { freqs: [], magnitudes: [] };

  let fftSize = 1;
  while (fftSize < Math.max(n, minFftSize)) {
    fftSize <<= 1;
  }

  const real = new Float64Array(fftSize);
  const imag = new Float64Array(fftSize);

  for (let i = 0; i < n; i++) {
    const hann = n > 1 ? 0.5 * (1 - Math.cos((2 * Math.PI * i) / (n - 1))) : 1;
    real[i] = signal[i] * hann;
  }

  // Bit-reversal permutation
  let j = 0;
  for (let i = 1; i < fftSize; i++) {
    let bit = fftSize >> 1;
    while (j & bit) {
      j ^= bit;
      bit >>= 1;
    }
    j ^= bit;
    if (i < j) {
      const tr = real[i];
      real[i] = real[j];
      real[j] = tr;
      const ti = imag[i];
      imag[i] = imag[j];
      imag[j] = ti;
    }
  }

  // Butterfly stages
  for (let len = 2; len <= fftSize; len <<= 1) {
    const angle = (-2 * Math.PI) / len;
    const wlenR = Math.cos(angle);
    const wlenI = Math.sin(angle);
    for (let i = 0; i < fftSize; i += len) {
      let wR = 1;
      let wI = 0;
      const half = len >> 1;
      for (let k = 0; k < half; k++) {
        const uR = real[i + k];
        const uI = imag[i + k];
        const vR = real[i + k + half] * wR - imag[i + k + half] * wI;
        const vI = real[i + k + half] * wI + imag[i + k + half] * wR;
        real[i + k] = uR + vR;
        imag[i + k] = uI + vI;
        real[i + k + half] = uR - vR;
        imag[i + k + half] = uI - vI;
        const nextWR = wR * wlenR - wI * wlenI;
        wI = wR * wlenI + wI * wlenR;
        wR = nextWR;
      }
    }
  }

  const halfBins = fftSize >> 1;
  const freqs = new Array<number>(halfBins);
  const magnitudes = new Array<number>(halfBins);
  for (let k = 0; k < halfBins; k++) {
    freqs[k] = (k * fs) / fftSize;
    magnitudes[k] = Math.hypot(real[k], imag[k]);
  }

  return { freqs, magnitudes };
}

export interface FrequencyEstimate {
  dominantHz: number;
  ratePerMinute: number;
  snrConfidence: number; // 0..1
}

export function estimateRateFromSpectrum(
  signal: number[],
  fs: number,
  minHz: number,
  maxHz: number
): FrequencyEstimate | null {
  const { freqs, magnitudes } = computeFftSpectrum(signal, fs, 2048);
  if (freqs.length === 0) return null;

  let bestIdx = -1;
  let bestPower = -1;
  let totalPower = 0;
  let binCount = 0;

  for (let i = 1; i < freqs.length - 1; i++) {
    const f = freqs[i];
    if (f >= minHz && f <= maxHz) {
      const p = magnitudes[i] * magnitudes[i];
      totalPower += p;
      binCount++;
      if (p > bestPower) {
        bestPower = p;
        bestIdx = i;
      }
    }
  }

  if (bestIdx <= 0 || binCount === 0 || totalPower <= 0) {
    return null;
  }

  // Parabolic interpolation for sub-bin accuracy
  const y0 = magnitudes[bestIdx - 1];
  const y1 = magnitudes[bestIdx];
  const y2 = magnitudes[bestIdx + 1];
  const denom = y0 - 2 * y1 + y2;
  const delta = denom !== 0 ? (0.5 * (y0 - y2)) / denom : 0;
  const binStepHz = freqs[1] - freqs[0];
  const refinedHz = Math.max(minHz, Math.min(maxHz, freqs[bestIdx] + delta * binStepHz));

  // Peak energy concentration vs background noise in the band
  const meanPower = totalPower / binCount;
  const snrRatio = bestPower / Math.max(meanPower, 1e-9);
  const snrConfidence = Math.max(0, Math.min(1, (snrRatio - 1.5) / 10));

  return {
    dominantHz: refinedHz,
    ratePerMinute: refinedHz * 60,
    snrConfidence,
  };
}

export interface PeakHrvResult {
  peakIndices: number[];
  hrvRmssdMs: number | null;
  stressEstimate: StressLevel | null;
}

export function detectPeaksAndHrv(filteredHrSignal: number[], fs: number): PeakHrvResult {
  const n = filteredHrSignal.length;
  if (n < fs * 3) {
    return { peakIndices: [], hrvRmssdMs: null, stressEstimate: null };
  }

  let mean = 0;
  for (let i = 0; i < n; i++) mean += filteredHrSignal[i];
  mean /= n;

  let variance = 0;
  for (let i = 0; i < n; i++) {
    const d = filteredHrSignal[i] - mean;
    variance += d * d;
  }
  const std = Math.sqrt(variance / n);
  if (std < 1e-6) {
    return { peakIndices: [], hrvRmssdMs: null, stressEstimate: null };
  }

  const minDistanceSamples = Math.max(4, Math.round(0.32 * fs)); // max ~187 BPM
  const threshold = mean + 0.25 * std;
  const peaks: number[] = [];

  for (let i = 1; i < n - 1; i++) {
    if (
      filteredHrSignal[i] > threshold &&
      filteredHrSignal[i] >= filteredHrSignal[i - 1] &&
      filteredHrSignal[i] > filteredHrSignal[i + 1]
    ) {
      if (peaks.length === 0 || i - peaks[peaks.length - 1] >= minDistanceSamples) {
        peaks.push(i);
      } else if (filteredHrSignal[i] > filteredHrSignal[peaks[peaks.length - 1]]) {
        peaks[peaks.length - 1] = i;
      }
    }
  }

  const ibisMs: number[] = [];
  for (let i = 1; i < peaks.length; i++) {
    const ibi = ((peaks[i] - peaks[i - 1]) / fs) * 1000;
    if (ibi >= 320 && ibi <= 1500) {
      ibisMs.push(ibi);
    }
  }

  if (ibisMs.length < 4) {
    return { peakIndices: peaks, hrvRmssdMs: null, stressEstimate: null };
  }

  // Filter extreme artifact jumps (>35% difference from median IBI)
  const sortedIbis = [...ibisMs].sort((a, b) => a - b);
  const medianIbi = sortedIbis[Math.floor(sortedIbis.length / 2)];
  const cleanIbis = ibisMs.filter((v) => Math.abs(v - medianIbi) <= medianIbi * 0.35);

  if (cleanIbis.length < 3) {
    return { peakIndices: peaks, hrvRmssdMs: null, stressEstimate: null };
  }

  let sqDiffSum = 0;
  for (let i = 1; i < cleanIbis.length; i++) {
    const diff = cleanIbis[i] - cleanIbis[i - 1];
    sqDiffSum += diff * diff;
  }
  const rmssd = Math.sqrt(sqDiffSum / (cleanIbis.length - 1));

  let stressEstimate: StressLevel = 'calm';
  if (rmssd < 20) {
    stressEstimate = 'high';
  } else if (rmssd < 38) {
    stressEstimate = 'mild';
  }

  return {
    peakIndices: peaks,
    hrvRmssdMs: Math.round(rmssd),
    stressEstimate,
  };
}

export interface RppgAnalysisOutput {
  vitals: ScanVitals;
  hrWaveform: number[];
}

/**
 * Full rPPG pipeline: resample -> detrend -> bandpass HR (0.7-3.5 Hz) & BR (0.1-0.5 Hz)
 * -> FFT rate estimation + HRV proxy.
 * Never invents numbers if signal quality or duration is insufficient.
 */
export function analyzeRppgBuffer(samples: RppgSample[]): RppgAnalysisOutput {
  if (samples.length < 120) {
    return {
      vitals: {
        heartRateBpm: null,
        breathingRateRpm: null,
        hrvRmssdMs: null,
        stressEstimate: null,
        confidence: 0,
      },
      hrWaveform: [],
    };
  }

  const { values, fs, durationSec } = resampleUniform(samples, 30);
  if (durationSec < 6 || values.length < 150) {
    return {
      vitals: {
        heartRateBpm: null,
        breathingRateRpm: null,
        hrvRmssdMs: null,
        stressEstimate: null,
        confidence: 0,
      },
      hrWaveform: [],
    };
  }

  // Trim first 1.5s settling edge if buffer is >= 10s
  const trim = durationSec >= 10 ? Math.floor(1.5 * fs) : 0;
  const trimmed = values.slice(trim);

  // Detrend with ~1s window for HR
  const hrDetrended = detrendMovingAverage(trimmed, fs);
  const hrFiltered = biquadBandpass(hrDetrended, fs, 0.7, 3.5);

  // Detrend with ~8s window for slow respiratory modulation (0.1 - 0.5 Hz)
  const brDetrended = detrendMovingAverage(trimmed, fs * 8);
  const brFiltered = biquadBandpass(brDetrended, fs, 0.1, 0.5);

  const hrEstimate = estimateRateFromSpectrum(hrFiltered, fs, 0.7, 3.5);
  const brEstimate = estimateRateFromSpectrum(brFiltered, fs, 0.12, 0.5);
  const peakHrv = detectPeaksAndHrv(hrFiltered, fs);

  const confidence = hrEstimate ? Number(hrEstimate.snrConfidence.toFixed(2)) : 0;
  const recentWave = hrFiltered.slice(-90);

  if (!hrEstimate || confidence < 0.22) {
    return {
      vitals: {
        heartRateBpm: null,
        breathingRateRpm: null,
        hrvRmssdMs: null,
        stressEstimate: null,
        confidence,
      },
      hrWaveform: recentWave,
    };
  }

  return {
    vitals: {
      heartRateBpm: Math.round(hrEstimate.ratePerMinute),
      breathingRateRpm:
        brEstimate && brEstimate.snrConfidence >= 0.15
          ? Math.round(brEstimate.ratePerMinute)
          : null,
      hrvRmssdMs: peakHrv.hrvRmssdMs,
      stressEstimate: peakHrv.stressEstimate ?? 'calm',
      confidence,
    },
    hrWaveform: recentWave,
  };
}

/**
 * Generates realistic synthetic rPPG green-channel samples for Demo Mode
 * (e.g. 76 BPM pulse + 16 breaths/min modulation + gentle HRV).
 */
export function createDemoRppgSample(elapsedMs: number, baseHrBpm = 76, baseBrRpm = 16): RppgSample {
  const t = elapsedMs / 1000;
  const hrFreq = baseHrBpm / 60;
  const brFreq = baseBrRpm / 60;
  // Subtle respiratory sinus arrhythmia phase modulation
  const rsaPhase = 0.25 * Math.sin(2 * Math.PI * brFreq * t);
  const pulse =
    0.85 * Math.sin(2 * Math.PI * hrFreq * t + rsaPhase) +
    0.25 * Math.sin(4 * Math.PI * hrFreq * t + rsaPhase + 0.6);
  const breathing = 0.45 * Math.sin(2 * Math.PI * brFreq * t);
  const green = 138 + pulse + breathing;
  return {
    timestampMs: elapsedMs,
    green,
    brightness: 145,
  };
}
