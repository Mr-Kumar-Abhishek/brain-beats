/**
 * Pure, deterministic Web Audio DSP & frequency-calculation core for Brain Beats.
 * Zero external dependencies; safe to run in Node 24 tests and browser ES modules.
 */

export const BRAINWAVE_BANDS = Object.freeze({
  delta: Object.freeze({ key: 'delta', label: 'Delta', beatHz: 2, carrierHz: 180, range: [0.5, 4], summary: 'Deep restorative sleep' }),
  theta: Object.freeze({ key: 'theta', label: 'Theta', beatHz: 6, carrierHz: 200, range: [4, 8], summary: 'Meditation & deep learning' }),
  alpha: Object.freeze({ key: 'alpha', label: 'Alpha', beatHz: 10, carrierHz: 220, range: [8, 14], summary: 'Relaxed focus & flow' }),
  beta: Object.freeze({ key: 'beta', label: 'Beta', beatHz: 18, carrierHz: 250, range: [14, 30], summary: 'Active problem solving' }),
  gamma: Object.freeze({ key: 'gamma', label: 'Gamma', beatHz: 40, carrierHz: 300, range: [30, 100], summary: 'High-level cognition' })
});

export const SOLFEGGIO_FREQUENCIES = Object.freeze([
  Object.freeze({ hz: 174, name: '174 Hz', purpose: 'Foundation & grounding' }),
  Object.freeze({ hz: 285, name: '285 Hz', purpose: 'Restorative calm' }),
  Object.freeze({ hz: 396, name: '396 Hz', purpose: 'Tension release' }),
  Object.freeze({ hz: 417, name: '417 Hz', purpose: 'Transition & clarity' }),
  Object.freeze({ hz: 528, name: '528 Hz', purpose: 'Harmonic resonance' }),
  Object.freeze({ hz: 639, name: '639 Hz', purpose: 'Balanced connection' }),
  Object.freeze({ hz: 741, name: '741 Hz', purpose: 'Alertness & expression' }),
  Object.freeze({ hz: 852, name: '852 Hz', purpose: 'Deep introspection' }),
  Object.freeze({ hz: 963, name: '963 Hz', purpose: 'Elevated stillness' })
]);

export const NOISE_TYPES = Object.freeze(['white', 'pink', 'brown', 'green']);

function assertFiniteRange(value, min, max, name) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min || value > max) {
    throw new RangeError(`${name} must be a finite number in [${min}, ${max}], got ${value}`);
  }
}

/**
 * Classifies a beat frequency (Hz) into a standard brainwave band key.
 */
export function classifyBrainwaveBand(beatHz) {
  assertFiniteRange(beatHz, 0.5, 100, 'beatHz');
  if (beatHz < 4) return 'delta';
  if (beatHz < 8) return 'theta';
  if (beatHz < 14) return 'alpha';
  if (beatHz < 30) return 'beta';
  return 'gamma';
}

/**
 * Computes left and right stereo oscillator frequencies for binaural beats.
 */
export function computeBinauralPair(carrierHz, beatHz) {
  assertFiniteRange(carrierHz, 40, 1000, 'carrierHz');
  assertFiniteRange(beatHz, 0.5, 100, 'beatHz');
  return {
    leftHz: carrierHz,
    rightHz: carrierHz + beatHz,
    beatHz,
    band: classifyBrainwaveBand(beatHz)
  };
}

/**
 * Computes dual-oscillator parameters for monaural beats (audible without headphones).
 */
export function computeMonauralParams(carrierHz, beatHz) {
  assertFiniteRange(carrierHz, 40, 1000, 'carrierHz');
  assertFiniteRange(beatHz, 0.5, 100, 'beatHz');
  return {
    freqA: carrierHz,
    freqB: carrierHz + beatHz,
    beatHz,
    modulationDepth: 1.0,
    requiresHeadphones: false
  };
}

/**
 * Computes normalized second-order band-pass biquad coefficients for Green Noise (500 Hz, Q = 0.707).
 */
export function computeGreenNoiseBiquad(sampleRate = 48000, centerHz = 500, q = Math.SQRT1_2) {
  assertFiniteRange(sampleRate, 8000, 192000, 'sampleRate');
  assertFiniteRange(centerHz, 20, sampleRate / 2 - 1, 'centerHz');
  assertFiniteRange(q, 0.1, 20, 'q');

  const omega = (2 * Math.PI * centerHz) / sampleRate;
  const alpha = Math.sin(omega) / (2 * q);
  const cosW = Math.cos(omega);
  const a0 = 1 + alpha;

  return {
    b0: alpha / a0,
    b1: 0,
    b2: -alpha / a0,
    a1: (-2 * cosW) / a0,
    a2: (1 - alpha) / a0
  };
}

/**
 * Clamps output gain safely to [0, 0.5] to protect listener hearing.
 */
export function clampGain(gain) {
  if (typeof gain !== 'number' || !Number.isFinite(gain)) return 0;
  return Math.min(0.5, Math.max(0, gain));
}

function createMulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates a deterministic Float32Array noise buffer in [-1, 1] for white, pink, brown, or green noise.
 */
export function generateNoiseBuffer(type, length, seed = 1337) {
  if (!NOISE_TYPES.includes(type)) {
    throw new RangeError(`Unsupported noise type: ${type}`);
  }
  if (!Number.isInteger(length) || length <= 0) {
    throw new RangeError(`length must be a positive integer, got ${length}`);
  }

  const rand = createMulberry32(seed);
  const out = new Float32Array(length);

  if (type === 'white') {
    for (let i = 0; i < length; i++) {
      out[i] = Math.max(-1, Math.min(1, rand() * 2 - 1));
    }
    return out;
  }

  if (type === 'pink') {
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = rand() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      const sample = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
      out[i] = Math.max(-1, Math.min(1, sample));
    }
    return out;
  }

  if (type === 'brown') {
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = rand() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      out[i] = Math.max(-1, Math.min(1, lastOut * 3.5));
    }
    return out;
  }

  // Green noise: 500 Hz band-pass biquad filter over white noise, normalized for steady ambient level
  const { b0, b1, b2, a1, a2 } = computeGreenNoiseBiquad(48000, 500, Math.SQRT1_2);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < length; i++) {
    const x0 = rand() * 2 - 1;
    const y0 = b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1;
    x1 = x0;
    y2 = y1;
    y1 = y0;
    out[i] = Math.max(-1, Math.min(1, y0 * 3.2));
  }
  return out;
}
