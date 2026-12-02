import type {
  BaselineComparison,
  ProfileType,
  QuestionAnswer,
  ReasonCode,
  ScanRecord,
  ScanVitals,
  TrafficLight,
} from '../types/nadiscan';

const MATERNAL_DANGER_IDS = new Set([
  'heavy_bleeding',
  'severe_headache_vision',
  'face_hand_swelling',
  'reduced_fetal_movement',
]);

const PCOS_QUESTION_IDS = new Set([
  'pcos_irregular_periods',
  'pcos_pain_bleeding',
  'pcos_weight_acne_hair',
]);

function escalate(current: TrafficLight, next: TrafficLight): TrafficLight {
  const rank: Record<TrafficLight, number> = { green: 0, amber: 1, red: 2 };
  return rank[next] > rank[current] ? next : current;
}

/**
 * Computes personal baseline statistics from prior valid scans (>= 3 required),
 * isolated to a single local family profile when localProfileId is provided.
 */
export function computeBaselineStats(
  history: ScanRecord[],
  current?: { heartRateBpm: number | null; breathingRateRpm: number | null },
  localProfileId?: string
): BaselineComparison {
  const profileHistory = localProfileId
    ? history.filter((s) => (s.localProfileId || 'profile_1') === localProfileId)
    : history;

  const validScans = profileHistory.filter(
    (s) => s.vitals.heartRateBpm !== null && s.vitals.confidence >= 0.22
  );

  if (validScans.length < 3) {
    return {
      hasEnoughHistory: false,
      priorValidScans: validScans.length,
      baselineHrBpm: null,
      baselineBrRpm: null,
      hrDeltaBpm: null,
      brDeltaRpm: null,
      isHrHigherThanUsual: false,
      isHrLowerThanUsual: false,
      isBrHigherThanUsual: false,
    };
  }

  const hrSum = validScans.reduce((acc, s) => acc + (s.vitals.heartRateBpm ?? 0), 0);
  const baselineHrBpm = Math.round(hrSum / validScans.length);

  const brScans = validScans.filter((s) => s.vitals.breathingRateRpm !== null);
  const baselineBrRpm =
    brScans.length >= 3
      ? Math.round(
          brScans.reduce((acc, s) => acc + (s.vitals.breathingRateRpm ?? 0), 0) / brScans.length
        )
      : null;

  const hrDeltaBpm =
    current?.heartRateBpm !== null && current?.heartRateBpm !== undefined
      ? current.heartRateBpm - baselineHrBpm
      : null;

  const brDeltaRpm =
    baselineBrRpm !== null &&
    current?.breathingRateRpm !== null &&
    current?.breathingRateRpm !== undefined
      ? current.breathingRateRpm - baselineBrRpm
      : null;

  const isHrHigherThanUsual =
    hrDeltaBpm !== null &&
    hrDeltaBpm >= 15 &&
    (current?.heartRateBpm ?? 0) >= 88;

  const isHrLowerThanUsual =
    hrDeltaBpm !== null &&
    hrDeltaBpm <= -15 &&
    (current?.heartRateBpm ?? 100) <= 58;

  const isBrHigherThanUsual =
    brDeltaRpm !== null &&
    brDeltaRpm >= 5 &&
    (current?.breathingRateRpm ?? 0) >= 22;

  return {
    hasEnoughHistory: true,
    priorValidScans: validScans.length,
    baselineHrBpm,
    baselineBrRpm,
    hrDeltaBpm,
    brDeltaRpm,
    isHrHigherThanUsual,
    isHrLowerThanUsual,
    isBrHigherThanUsual,
  };
}

export interface EvaluationInput {
  profile: ProfileType;
  vitals: ScanVitals;
  answers: QuestionAnswer[];
  history: ScanRecord[];
  localProfileId?: string;
}

export interface EvaluationResult {
  trafficLight: TrafficLight;
  reasons: ReasonCode[];
  baselineComparison: BaselineComparison;
}

/**
 * Deterministic rule-based screening engine.
 * Pregnancy danger signs ALWAYS trigger RED immediately.
 * PCOS mode with 2+ signs triggers AMBER advising ASHA/PHC visit.
 */
export function evaluateScreening(input: EvaluationInput): EvaluationResult {
  const { profile, vitals, answers, history, localProfileId } = input;
  let trafficLight: TrafficLight = 'green';
  const reasons: ReasonCode[] = [];

  const baselineComparison = computeBaselineStats(
    history,
    {
      heartRateBpm: vitals.heartRateBpm,
      breathingRateRpm: vitals.breathingRateRpm,
    },
    localProfileId
  );

  // 1. Pregnancy danger-sign check: ANY danger sign = RED immediately
  if (profile === 'pregnant') {
    const anyDanger = answers.some(
      (a) => MATERNAL_DANGER_IDS.has(a.questionId) && a.answer === 'yes'
    );
    if (anyDanger) {
      trafficLight = 'red';
      reasons.push('maternal_danger_sign');
    }
  }

  // 2. Period / PCOS screening check: 2+ signs -> AMBER advising ASHA / PHC
  if (profile === 'pcos') {
    const pcosYesCount = answers.filter(
      (a) => PCOS_QUESTION_IDS.has(a.questionId) && a.answer === 'yes'
    ).length;
    if (pcosYesCount >= 2) {
      trafficLight = escalate(trafficLight, 'amber');
      reasons.push('pcos_multiple_signs');
    } else if (pcosYesCount === 1) {
      reasons.push('pcos_single_sign');
    }
  }

  // 3. General symptom checks
  const answerMap = new Map<string, QuestionAnswer>();
  for (const a of answers) {
    answerMap.set(a.questionId, a);
  }

  if (answerMap.get('chest_breathlessness')?.answer === 'yes') {
    trafficLight = escalate(trafficLight, 'red');
    reasons.push('chest_or_breathing_symptom');
  }

  if (answerMap.get('fever_weakness')?.answer === 'yes') {
    trafficLight = escalate(trafficLight, 'amber');
    reasons.push('fever_or_weakness');
  }

  const sleptBadly = answerMap.get('poor_sleep')?.answer === 'yes';
  if (sleptBadly) {
    reasons.push('poor_sleep');
  }

  // 4. Vital sign thresholds (only when confidence is adequate)
  if (vitals.heartRateBpm !== null && vitals.confidence >= 0.22) {
    if (vitals.heartRateBpm > 120) {
      trafficLight = escalate(trafficLight, 'red');
      reasons.push('very_high_hr');
    } else if (vitals.heartRateBpm < 45) {
      trafficLight = escalate(trafficLight, 'red');
      reasons.push('very_low_hr');
    } else if (vitals.heartRateBpm > 100) {
      trafficLight = escalate(trafficLight, 'amber');
      reasons.push('elevated_hr');
    } else if (vitals.heartRateBpm < 50) {
      trafficLight = escalate(trafficLight, 'amber');
      reasons.push('low_hr');
    }
  } else {
    reasons.push('low_signal_confidence');
  }

  if (vitals.breathingRateRpm !== null) {
    if (vitals.breathingRateRpm > 30) {
      trafficLight = escalate(trafficLight, 'red');
      reasons.push('very_fast_breathing');
    } else if (vitals.breathingRateRpm > 24) {
      trafficLight = escalate(trafficLight, 'amber');
      reasons.push('fast_breathing');
    }
  }

  // 5. Personal baseline shifts (after 3+ scans for this local profile)
  if (baselineComparison.hasEnoughHistory) {
    if (baselineComparison.isHrHigherThanUsual) {
      trafficLight = escalate(trafficLight, 'amber');
      reasons.push('hr_higher_than_baseline');
    }
    if (baselineComparison.isHrLowerThanUsual) {
      trafficLight = escalate(trafficLight, 'amber');
      reasons.push('hr_lower_than_baseline');
    }
    if (baselineComparison.isBrHigherThanUsual) {
      trafficLight = escalate(trafficLight, 'amber');
      reasons.push('br_higher_than_baseline');
    }
  }

  // 6. Combined mild signals
  if (vitals.stressEstimate === 'high') {
    reasons.push('high_stress_estimate');
    if (sleptBadly || (vitals.heartRateBpm !== null && vitals.heartRateBpm >= 90)) {
      trafficLight = escalate(trafficLight, 'amber');
    }
  } else if (sleptBadly && vitals.heartRateBpm !== null && vitals.heartRateBpm >= 92) {
    trafficLight = escalate(trafficLight, 'amber');
  }

  if (reasons.length === 0) {
    reasons.push('all_calm');
  }

  return {
    trafficLight,
    reasons,
    baselineComparison,
  };
}

/**
 * Formats a compact <= 160 character plain-text SMS for rural users without mobile data.
 */
export function formatCompactSms(record: ScanRecord): string {
  const statusTag =
    record.trafficLight === 'red'
      ? 'RED-URGENT'
      : record.trafficLight === 'amber'
        ? 'AMBER-CHECK'
        : 'GREEN-OK';

  const profileShort: Record<ProfileType, string> = {
    myself: 'Self',
    pregnant: 'Pregnant',
    elder: 'Elder',
    pcos: 'Period/PCOS',
  };

  const hrPart =
    record.vitals.heartRateBpm !== null ? `HR:${record.vitals.heartRateBpm}` : 'HR:--';
  const brPart =
    record.vitals.breathingRateRpm !== null ? `BR:${record.vitals.breathingRateRpm}` : 'BR:--';

  const actionNote =
    record.trafficLight === 'red'
      ? 'Visit doctor/108 today.'
      : record.trafficLight === 'amber'
        ? 'Meet ASHA/PHC soon.'
        : 'Looks calm.';

  const prefix = `NadiScan ${statusTag} | ${profileShort[record.profile]} | ${hrPart} ${brPart} | `;
  const suffix = ' (Screening aid only)';
  const available = Math.max(0, 160 - prefix.length - suffix.length);
  const clippedAction =
    actionNote.length <= available
      ? actionNote
      : actionNote.slice(0, Math.max(0, available - 1)) + '.';

  const full = `${prefix}${clippedAction}${suffix}`;
  return full.length <= 160 ? full : full.slice(0, 160);
}

/**
 * Filters records belonging to today's local calendar date for the ASHA Village Queue.
 */
export function getTodaysQueueRecords(
  history: ScanRecord[],
  referenceDate: Date = new Date()
): ScanRecord[] {
  const y = referenceDate.getFullYear();
  const m = referenceDate.getMonth();
  const d = referenceDate.getDate();

  return history.filter((rec) => {
    const dt = new Date(rec.createdAtIso);
    return (
      dt.getFullYear() === y &&
      dt.getMonth() === m &&
      dt.getDate() === d
    );
  });
}

/**
 * Exports all today's village screenings into one consolidated plain-text report.
 */
export function formatVillageQueueExport(
  records: ScanRecord[],
  referenceDate: Date = new Date()
): string {
  const dateStr = referenceDate.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const header = `NadiScan ASHA Village Camp Report (${dateStr}) — Total: ${records.length}`;
  if (records.length === 0) {
    return `${header}\nNo screenings recorded today.\nScreening aid only, not a medical diagnosis.`;
  }

  const lines = records.map((r, idx) => {
    const timeStr = new Date(r.createdAtIso).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const hr = r.vitals.heartRateBpm !== null ? `${r.vitals.heartRateBpm} BPM` : '--';
    const br = r.vitals.breathingRateRpm !== null ? `${r.vitals.breathingRateRpm} RPM` : '--';
    const light = r.trafficLight.toUpperCase();
    return `${idx + 1}. [${timeStr}] ${r.profile} | ${light} | HR: ${hr} | BR: ${br} | ${r.oneLineReason}`;
  });

  return [
    header,
    '----------------------------------------',
    ...lines,
    '----------------------------------------',
    'Note: NadiScan is a screening aid, not a medical diagnosis.',
  ].join('\n');
}
