import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeBaselineStats,
  evaluateScreening,
  formatCompactSms,
  formatVillageQueueExport,
  getTodaysQueueRecords,
} from './triage';
import type { ScanRecord, ScanVitals } from '../types/nadiscan';

function makeCalmVitals(overrides: Partial<ScanVitals> = {}): ScanVitals {
  return {
    heartRateBpm: 74,
    breathingRateRpm: 16,
    hrvRmssdMs: 44,
    stressEstimate: 'calm',
    confidence: 0.72,
    ...overrides,
  };
}

function makeHistoryRecord(
  hr: number,
  br = 16,
  id = 'h',
  localProfileId = 'profile_1',
  createdAtIso = new Date().toISOString()
): ScanRecord {
  return {
    id,
    createdAtIso,
    language: 'en',
    profile: 'myself',
    localProfileId,
    vitals: makeCalmVitals({ heartRateBpm: hr, breathingRateRpm: br }),
    answers: [],
    trafficLight: 'green',
    reasons: ['all_calm'],
    explanation: 'Calm',
    oneLineReason: 'Calm',
  };
}

test('calm vitals and no symptoms return green', () => {
  const res = evaluateScreening({
    profile: 'myself',
    vitals: makeCalmVitals(),
    answers: [
      { questionId: 'chest_breathlessness', answer: 'no' },
      { questionId: 'poor_sleep', answer: 'no' },
      { questionId: 'fever_weakness', answer: 'no' },
    ],
    history: [],
  });
  assert.equal(res.trafficLight, 'green');
  assert.ok(res.reasons.includes('all_calm'));
});

test('resting HR > 100 triggers amber; HR > 120 or chest discomfort triggers red', () => {
  const amber = evaluateScreening({
    profile: 'myself',
    vitals: makeCalmVitals({ heartRateBpm: 108 }),
    answers: [{ questionId: 'chest_breathlessness', answer: 'no' }],
    history: [],
  });
  assert.equal(amber.trafficLight, 'amber');
  assert.ok(amber.reasons.includes('elevated_hr'));

  const redHr = evaluateScreening({
    profile: 'myself',
    vitals: makeCalmVitals({ heartRateBpm: 126 }),
    answers: [{ questionId: 'chest_breathlessness', answer: 'no' }],
    history: [],
  });
  assert.equal(redHr.trafficLight, 'red');
  assert.ok(redHr.reasons.includes('very_high_hr'));

  const redSymptom = evaluateScreening({
    profile: 'elder',
    vitals: makeCalmVitals({ heartRateBpm: 78 }),
    answers: [{ questionId: 'chest_breathlessness', answer: 'yes' }],
    history: [],
  });
  assert.equal(redSymptom.trafficLight, 'red');
  assert.ok(redSymptom.reasons.includes('chest_or_breathing_symptom'));
});

test('pregnancy mode: ANY danger sign forces immediate red even with normal vitals', () => {
  const res = evaluateScreening({
    profile: 'pregnant',
    vitals: makeCalmVitals({ heartRateBpm: 76, breathingRateRpm: 16 }),
    answers: [
      { questionId: 'heavy_bleeding', answer: 'no' },
      { questionId: 'severe_headache_vision', answer: 'yes' },
      { questionId: 'face_hand_swelling', answer: 'no' },
      { questionId: 'reduced_fetal_movement', answer: 'no' },
    ],
    history: [],
  });
  assert.equal(res.trafficLight, 'red');
  assert.ok(res.reasons.includes('maternal_danger_sign'));
});

test('PCOS profile: 1 sign stays green with pcos_single_sign; 2+ signs escalates to amber', () => {
  const oneSign = evaluateScreening({
    profile: 'pcos',
    vitals: makeCalmVitals(),
    answers: [
      { questionId: 'pcos_irregular_periods', answer: 'yes' },
      { questionId: 'pcos_pain_bleeding', answer: 'no' },
      { questionId: 'pcos_weight_acne_hair', answer: 'no' },
    ],
    history: [],
  });
  assert.equal(oneSign.trafficLight, 'green');
  assert.ok(oneSign.reasons.includes('pcos_single_sign'));

  const twoSigns = evaluateScreening({
    profile: 'pcos',
    vitals: makeCalmVitals(),
    answers: [
      { questionId: 'pcos_irregular_periods', answer: 'yes' },
      { questionId: 'pcos_pain_bleeding', answer: 'no' },
      { questionId: 'pcos_weight_acne_hair', answer: 'yes' },
    ],
    history: [],
  });
  assert.equal(twoSigns.trafficLight, 'amber');
  assert.ok(twoSigns.reasons.includes('pcos_multiple_signs'));
});

test('personal baseline isolates per localProfileId after 3+ scans', () => {
  const history = [
    makeHistoryRecord(68, 15, '1', 'profile_1'),
    makeHistoryRecord(70, 16, '2', 'profile_1'),
    makeHistoryRecord(72, 15, '3', 'profile_1'),
    makeHistoryRecord(82, 16, '4', 'profile_2'),
  ];

  const p1Baseline = computeBaselineStats(
    history,
    { heartRateBpm: 92, breathingRateRpm: 16 },
    'profile_1'
  );
  assert.equal(p1Baseline.hasEnoughHistory, true);
  assert.equal(p1Baseline.baselineHrBpm, 70);
  assert.equal(p1Baseline.isHrHigherThanUsual, true);

  const p2Baseline = computeBaselineStats(
    history,
    { heartRateBpm: 92, breathingRateRpm: 16 },
    'profile_2'
  );
  assert.equal(p2Baseline.hasEnoughHistory, false);
  assert.equal(p2Baseline.priorValidScans, 1);

  const evalP1 = evaluateScreening({
    profile: 'myself',
    vitals: makeCalmVitals({ heartRateBpm: 92 }),
    answers: [{ questionId: 'chest_breathlessness', answer: 'no' }],
    history,
    localProfileId: 'profile_1',
  });
  assert.equal(evalP1.trafficLight, 'amber');
  assert.ok(evalP1.reasons.includes('hr_higher_than_baseline'));
});

test('formatCompactSms produces <= 160 char plain-text alert', () => {
  const rec = makeHistoryRecord(124, 26, 'sms_1');
  rec.profile = 'pregnant';
  rec.trafficLight = 'red';
  const sms = formatCompactSms(rec);
  assert.ok(sms.length <= 160, `SMS exceeded 160 chars: ${sms.length}`);
  assert.ok(sms.includes('RED-URGENT'));
  assert.ok(sms.includes('HR:124'));
});

test('ASHA village queue filters today records and formats consolidated export', () => {
  const today = new Date('2026-12-01T10:00:00');
  const yesterday = new Date('2026-11-30T10:00:00');
  const records = [
    makeHistoryRecord(72, 16, 't1', 'profile_1', today.toISOString()),
    makeHistoryRecord(88, 20, 'y1', 'profile_2', yesterday.toISOString()),
  ];
  const todays = getTodaysQueueRecords(records, today);
  assert.equal(todays.length, 1);
  assert.equal(todays[0].id, 't1');

  const exported = formatVillageQueueExport(todays, today);
  assert.ok(exported.includes('Total: 1'));
  assert.ok(exported.includes('72 BPM'));
});
