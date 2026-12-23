# Software Development Lifecycle (SDLC)

1. **Forensic Discovery & Requirements:** Verified ownership theft evidence from `zhanfengdog/brain-beats` and defined clean-room parity requirements (Binaural, Monaural, Solfeggio/Pure Tone, Noise Synthesis, Zero-CDN PWA).
2. **Architecture & DSP Design:** Separated pure mathematical DSP functions (`public/audio-core.mjs`) from Web Audio API DOM bindings (`public/app.js`) for deterministic TDD verification.
3. **Test-Driven Implementation:** Built `tests/brain-beats.test.mjs` using Node 24 `node:test` covering frequency bands, biquad filter stability, noise RMS bounds, gain clamping, and PWA/documentation integrity.
4. **CI/CD & GitHub Pages Delivery:** Automated verification on Node 24 (`actions/checkout@v7`, `actions/setup-node@v6`) and zero-downtime deployment to GitHub Pages (`actions/deploy-pages@v5`).
