import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeRppgBuffer,
  createDemoRppgSample,
  extractRoiGreenAndBrightness,
  type RppgSample,
} from './rppg';

test('extractRoiGreenAndBrightness averages green channel accurately', () => {
  // 4x4 RGBA image, all pixels R=100, G=160, B=80, A=255
  const width = 4;
  const height = 4;
  const data = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    data[i * 4] = 100;
    data[i * 4 + 1] = 160;
    data[i * 4 + 2] = 80;
    data[i * 4 + 3] = 255;
  }

  const res = extractRoiGreenAndBrightness(data, width, height, [
    { x: 0.25, y: 0.25, w: 0.5, h: 0.5 },
  ]);
  assert.ok(res.pixelCount > 0);
  assert.equal(res.greenMean, 160);
  assert.ok(Math.abs(res.brightnessMean - (0.299 * 100 + 0.587 * 160 + 0.114 * 80)) < 0.01);
});

test('analyzeRppgBuffer recovers synthetic 76 BPM pulse and 16 RPM breathing', () => {
  const samples: RppgSample[] = [];
  // 24 seconds at ~30 fps
  for (let ms = 0; ms <= 24000; ms += 33) {
    samples.push(createDemoRppgSample(ms, 76, 16));
  }

  const result = analyzeRppgBuffer(samples);
  assert.ok(result.vitals.confidence > 0.35, `Expected good confidence, got ${result.vitals.confidence}`);
  assert.ok(result.vitals.heartRateBpm !== null);
  assert.ok(
    Math.abs((result.vitals.heartRateBpm ?? 0) - 76) <= 3,
    `Expected HR ~76 BPM, got ${result.vitals.heartRateBpm}`
  );
  assert.ok(result.vitals.breathingRateRpm !== null);
  assert.ok(
    Math.abs((result.vitals.breathingRateRpm ?? 0) - 16) <= 3,
    `Expected BR ~16 RPM, got ${result.vitals.breathingRateRpm}`
  );
  assert.ok(result.vitals.stressEstimate !== null);
});

test('analyzeRppgBuffer rejects short or flat/noisy signals without inventing numbers', () => {
  const shortSamples: RppgSample[] = [];
  for (let ms = 0; ms <= 2000; ms += 33) {
    shortSamples.push({ timestampMs: ms, green: 120, brightness: 120 });
  }
  const shortRes = analyzeRppgBuffer(shortSamples);
  assert.equal(shortRes.vitals.heartRateBpm, null);
  assert.equal(shortRes.vitals.confidence, 0);

  const flatSamples: RppgSample[] = [];
  for (let ms = 0; ms <= 15000; ms += 33) {
    flatSamples.push({ timestampMs: ms, green: 128, brightness: 128 });
  }
  const flatRes = analyzeRppgBuffer(flatSamples);
  assert.equal(flatRes.vitals.heartRateBpm, null);
});
