import {
  BRAINWAVE_BANDS,
  SOLFEGGIO_FREQUENCIES,
  NOISE_TYPES,
  computeBinauralPair,
  computeMonauralParams,
  generateNoiseBuffer,
  clampGain
} from './audio-core.mjs';

const state = {
  mode: 'binaural',
  playing: false,
  carrierHz: 200,
  beatHz: 6,
  pureHz: 528,
  noiseType: 'green',
  gain: 0.22,
  ctx: null,
  masterGain: null,
  nodes: []
};

const el = {
  tabs: document.querySelectorAll('[data-tab]'),
  panels: document.querySelectorAll('[data-panel]'),
  binauralPresets: document.getElementById('binaural-presets'),
  solfeggioPresets: document.getElementById('solfeggio-presets'),
  noisePresets: document.getElementById('noise-presets'),
  carrierRange: document.getElementById('carrier-hz'),
  beatRange: document.getElementById('beat-hz'),
  pureRange: document.getElementById('pure-hz'),
  gainRange: document.getElementById('master-gain'),
  carrierVal: document.getElementById('carrier-val'),
  beatVal: document.getElementById('beat-val'),
  pureVal: document.getElementById('pure-val'),
  gainVal: document.getElementById('gain-val'),
  readout: document.getElementById('synth-readout'),
  playBtn: document.getElementById('play-toggle')
};

function stopAudio() {
  if (state.ctx && state.masterGain) {
    const now = state.ctx.currentTime;
    state.masterGain.gain.cancelScheduledValues(now);
    state.masterGain.gain.setValueAtTime(state.masterGain.gain.value, now);
    state.masterGain.gain.linearRampToValueAtTime(0, now + 0.04);
  }
  for (const node of state.nodes) {
    try { node.stop?.(); } catch {}
    try { node.disconnect?.(); } catch {}
  }
  state.nodes = [];
  state.playing = false;
  el.playBtn.textContent = 'Start Audio Engine';
  el.playBtn.classList.remove('active');
}

function ensureContext() {
  if (!state.ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    state.ctx = new AudioCtx();
    state.masterGain = state.ctx.createGain();
    state.masterGain.gain.value = 0;
    state.masterGain.connect(state.ctx.destination);
  }
  if (state.ctx.state === 'suspended') {
    state.ctx.resume();
  }
}

function startAudio() {
  stopAudio();
  ensureContext();
  const ctx = state.ctx;
  const now = ctx.currentTime;
  const targetGain = clampGain(state.gain);

  if (state.mode === 'binaural') {
    const { leftHz, rightHz } = computeBinauralPair(state.carrierHz, state.beatHz);
    const oscL = ctx.createOscillator();
    const oscR = ctx.createOscillator();
    const panL = ctx.createStereoPanner();
    const panR = ctx.createStereoPanner();
    oscL.frequency.value = leftHz;
    oscR.frequency.value = rightHz;
    panL.pan.value = -1;
    panR.pan.value = 1;
    oscL.connect(panL).connect(state.masterGain);
    oscR.connect(panR).connect(state.masterGain);
    oscL.start(now);
    oscR.start(now);
    state.nodes.push(oscL, oscR, panL, panR);
  } else if (state.mode === 'monaural') {
    const { freqA, freqB } = computeMonauralParams(state.carrierHz, state.beatHz);
    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    const mix = ctx.createGain();
    mix.gain.value = 0.5;
    oscA.frequency.value = freqA;
    oscB.frequency.value = freqB;
    oscA.connect(mix);
    oscB.connect(mix);
    mix.connect(state.masterGain);
    oscA.start(now);
    oscB.start(now);
    state.nodes.push(oscA, oscB, mix);
  } else if (state.mode === 'pure') {
    const osc = ctx.createOscillator();
    osc.frequency.value = state.pureHz;
    osc.connect(state.masterGain);
    osc.start(now);
    state.nodes.push(osc);
  } else if (state.mode === 'noise') {
    const len = ctx.sampleRate * 4;
    const samples = generateNoiseBuffer(state.noiseType, len, 20210723);
    const audioBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    audioBuf.copyToChannel(samples, 0);
    const src = ctx.createBufferSource();
    src.buffer = audioBuf;
    src.loop = true;
    src.connect(state.masterGain);
    src.start(now);
    state.nodes.push(src);
  }

  state.masterGain.gain.cancelScheduledValues(now);
  state.masterGain.gain.setValueAtTime(0, now);
  state.masterGain.gain.linearRampToValueAtTime(targetGain, now + 0.08);
  state.playing = true;
  el.playBtn.textContent = 'Stop Audio Engine';
  el.playBtn.classList.add('active');
}

function updateReadout() {
  el.carrierVal.textContent = `${state.carrierHz} Hz`;
  el.beatVal.textContent = `${state.beatHz} Hz`;
  el.pureVal.textContent = `${state.pureHz} Hz`;
  el.gainVal.textContent = `${Math.round(clampGain(state.gain) * 200)}%`;

  if (state.mode === 'binaural') {
    const pair = computeBinauralPair(state.carrierHz, state.beatHz);
    el.readout.textContent = `Binaural (${pair.band.toUpperCase()}) — Left ${pair.leftHz} Hz / Right ${pair.rightHz} Hz (Headphones recommended)`;
  } else if (state.mode === 'monaural') {
    const params = computeMonauralParams(state.carrierHz, state.beatHz);
    el.readout.textContent = `Monaural — ${params.freqA} Hz + ${params.freqB} Hz summed (${params.beatHz} Hz pulse, speakers OK)`;
  } else if (state.mode === 'pure') {
    el.readout.textContent = `Pure Tone / Solfeggio — ${state.pureHz} Hz sine wave`;
  } else {
    el.readout.textContent = `Noise Synthesis — ${state.noiseType.toUpperCase()} noise buffer`;
  }
}

function renderPresets() {
  Object.values(BRAINWAVE_BANDS).forEach((band) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip';
    btn.textContent = `${band.label} (${band.beatHz} Hz)`;
    btn.title = band.summary;
    btn.addEventListener('click', () => {
      state.carrierHz = band.carrierHz;
      state.beatHz = band.beatHz;
      el.carrierRange.value = String(band.carrierHz);
      el.beatRange.value = String(band.beatHz);
      updateReadout();
      if (state.playing) startAudio();
    });
    el.binauralPresets.appendChild(btn);
  });

  SOLFEGGIO_FREQUENCIES.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip';
    btn.textContent = `${item.name} · ${item.purpose}`;
    btn.addEventListener('click', () => {
      state.pureHz = item.hz;
      el.pureRange.value = String(item.hz);
      updateReadout();
      if (state.playing && state.mode === 'pure') startAudio();
    });
    el.solfeggioPresets.appendChild(btn);
  });

  NOISE_TYPES.forEach((type) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip';
    btn.textContent = type === 'green' ? 'Green (500 Hz)' : type[0].toUpperCase() + type.slice(1);
    btn.addEventListener('click', () => {
      state.noiseType = type;
      updateReadout();
      if (state.playing && state.mode === 'noise') startAudio();
    });
    el.noisePresets.appendChild(btn);
  });
}

el.tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    state.mode = tab.dataset.tab;
    el.tabs.forEach((t) => t.classList.toggle('active', t === tab));
    el.panels.forEach((p) => {
      const show = p.dataset.panel === state.mode || (p.dataset.panel === 'carrier-beat' && (state.mode === 'binaural' || state.mode === 'monaural'));
      p.hidden = !show;
    });
    updateReadout();
    if (state.playing) startAudio();
  });
});

el.carrierRange.addEventListener('input', (e) => {
  state.carrierHz = Number(e.target.value);
  updateReadout();
  if (state.playing) startAudio();
});

el.beatRange.addEventListener('input', (e) => {
  state.beatHz = Number(e.target.value);
  updateReadout();
  if (state.playing) startAudio();
});

el.pureRange.addEventListener('input', (e) => {
  state.pureHz = Number(e.target.value);
  updateReadout();
  if (state.playing && state.mode === 'pure') startAudio();
});

el.gainRange.addEventListener('input', (e) => {
  state.gain = Number(e.target.value);
  updateReadout();
  if (state.playing && state.ctx && state.masterGain) {
    state.masterGain.gain.setTargetAtTime(clampGain(state.gain), state.ctx.currentTime, 0.03);
  }
});

el.playBtn.addEventListener('click', () => {
  if (state.playing) stopAudio();
  else startAudio();
});

renderPresets();
updateReadout();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
