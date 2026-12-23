import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  BRAINWAVE_BANDS,
  SOLFEGGIO_FREQUENCIES,
  NOISE_TYPES,
  classifyBrainwaveBand,
  computeBinauralPair,
  computeMonauralParams,
  computeGreenNoiseBiquad,
  generateNoiseBuffer,
  clampGain
} from '../public/audio-core.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('all 5 brainwave bands are defined with valid ranges and presets', () => {
  const expected = ['delta', 'theta', 'alpha', 'beta', 'gamma'];
  assert.deepEqual(Object.keys(BRAINWAVE_BANDS), expected);
  for (const key of expected) {
    const band = BRAINWAVE_BANDS[key];
    assert.ok(band.beatHz >= band.range[0] && band.beatHz <= band.range[1]);
    assert.ok(band.carrierHz >= 100 && band.carrierHz <= 400);
  }
});

test('classifyBrainwaveBand maps frequencies into delta/theta/alpha/beta/gamma', () => {
  assert.equal(classifyBrainwaveBand(2), 'delta');
  assert.equal(classifyBrainwaveBand(6), 'theta');
  assert.equal(classifyBrainwaveBand(10), 'alpha');
  assert.equal(classifyBrainwaveBand(18), 'beta');
  assert.equal(classifyBrainwaveBand(40), 'gamma');
});

test('computeBinauralPair returns stereo frequencies and rejects out-of-range inputs', () => {
  const pair = computeBinauralPair(200, 6);
  assert.deepEqual(pair, { leftHz: 200, rightHz: 206, beatHz: 6, band: 'theta' });
  assert.throws(() => computeBinauralPair(10, 6), RangeError);
  assert.throws(() => computeBinauralPair(200, 0.1), RangeError);
  assert.throws(() => computeBinauralPair(Number.NaN, 6), RangeError);
});

test('computeMonauralParams returns summed dual-oscillator metadata without headphone requirement', () => {
  const params = computeMonauralParams(220, 10);
  assert.equal(params.freqA, 220);
  assert.equal(params.freqB, 230);
  assert.equal(params.beatHz, 10);
  assert.equal(params.requiresHeadphones, false);
});

test('SOLFEGGIO_FREQUENCIES contains all 9 canonical Solfeggio tones', () => {
  const expectedHz = [174, 285, 396, 417, 528, 639, 741, 852, 963];
  assert.deepEqual(SOLFEGGIO_FREQUENCIES.map((f) => f.hz), expectedHz);
});

test('computeGreenNoiseBiquad yields stable band-pass coefficients at 500 Hz', () => {
  const coeff = computeGreenNoiseBiquad(48000, 500, Math.SQRT1_2);
  assert.equal(coeff.b1, 0);
  assert.ok(Math.abs(coeff.b0 + coeff.b2) < 1e-12);
  assert.ok(coeff.a2 > 0 && coeff.a2 < 1);
});

test('generateNoiseBuffer produces bounded non-zero buffers for all 4 noise types', () => {
  assert.deepEqual(NOISE_TYPES, ['white', 'pink', 'brown', 'green']);
  for (const type of NOISE_TYPES) {
    const buf = generateNoiseBuffer(type, 4096, 42);
    assert.equal(buf.length, 4096);
    let sumSq = 0;
    for (const s of buf) {
      assert.ok(Number.isFinite(s) && s >= -1 && s <= 1);
      sumSq += s * s;
    }
    const rms = Math.sqrt(sumSq / buf.length);
    assert.ok(rms > 0.01 && rms < 1, `${type} RMS out of expected range: ${rms}`);
  }
  assert.throws(() => generateNoiseBuffer('violet', 1024), RangeError);
  assert.throws(() => generateNoiseBuffer('white', 0), RangeError);
});

test('clampGain caps volume at 0.5 for hearing safety', () => {
  assert.equal(clampGain(-0.2), 0);
  assert.equal(clampGain(0.25), 0.25);
  assert.equal(clampGain(0.95), 0.5);
  assert.equal(clampGain(Number.NaN), 0);
});

test('PWA manifest, service worker, and required audit/COCOMO docs exist', () => {
  const requiredFiles = [
    'public/index.html',
    'public/app.js',
    'public/audio-core.mjs',
    'public/styles.css',
    'public/manifest.webmanifest',
    'public/sw.js',
    'public/icon.svg',
    'README.md',
    'docs/ownership-theft-report.md',
    'docs/cocomo-2000-report.md',
    'docs/sdlc.md',
    'docs/agile-sprints.md'
  ];
  for (const rel of requiredFiles) {
    const full = path.join(ROOT, rel);
    assert.ok(fs.existsSync(full), `Missing required file: ${rel}`);
  }
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.name, 'Brain Beats');
  assert.equal(manifest.display, 'standalone');
});
