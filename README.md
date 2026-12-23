> [!CAUTION]
> **STOLEN REPOSITORY & OWNERSHIP THEFT ALERT**
>
> The original `Mr-Kumar-Abhishek/brain-beats` repository — built **100% by hand without LLMs** in June–July 2021 by **Abhishek Kumar (`Mr-Kumar-Abhishek`)** — was moved to an external **GitHub organization**, then transferred across **two GitHub user accounts**, with the **last account being a random/unrelated account (`zhanfengdog/brain-beats`, `git@github.com:zhanfengdog/brain-beats.git`)**, before it was identified by the original owner (**Abhishek Kumar / `Mr-Kumar-Abhishek`**).
>
> Verified Git forensic evidence inside `zhanfengdog/brain-beats`:
> - **100% of commits authored by `Abhishek Kumar`** (June–July 2021).
> - Explicit merge commits referencing the original owner remote **`github.com:Mr-Kumar-Abhishek/brain-beats`** (`757055a`, `76d36ed`, `b191855`).
> - **Transfer / Timestamp Anomaly:** `pushedAt` is **`2021-07-23T13:54:38Z`**, whereas `zhanfengdog/brain-beats` reports `createdAt: 2021-09-02T04:49:16Z` (created *after* the final commit — a signature of an unauthorized org-to-random-account transfer).
> - **All-9-Branch & Fork-Network Audit:** All 9 branch tips (`2019-04-26` to `2021-07-23`) belong 100% to `Abhishek Kumar` with **0 commits by `zhanfengdog`** (the sole `fork: False` repo among `zhanfengdog`'s top 100 repos); `zhanfengdog/brain-beats` and 4 forks share a simultaneous `2026-11-01T01:07:28Z`–`29Z` network re-parenting timestamp, with 2026 fork-network pushes on `Raj9039852537/brain-beats` (`2026-07-21`) and `brainiac-star/brain-beats` (`2026-10-15`).
> - **GitHub Arctic Code Vault Provenance:** Original `Mr-Kumar-Abhishek/brain-beats` (commits starting `2019-04-26`) was archived in the **GitHub Arctic Code Vault (`2020-02-02` snapshot)** — **10 months before** the `zhanfengdog` account was even created (`2020-12-03T18:08:40Z`).
>
> Full forensic breakdown: [docs/ownership-theft-report.md](docs/ownership-theft-report.md) · Issue [`#1`](https://github.com/Mr-Kumar-Abhishek/brain-beats/issues/1)

## Upfront Cost of Compensation (Built Without LLMs)

Because `brain-beats` was originally engineered in **2021 prior to LLM coding assistants** (10+ multi-page HTML synthesizers, custom `noise-processor/` AudioWorklet, JS/CSS, and PWA assets) and rebuilt cleanly here without AI-generated shortcuts, the **COCOMO II.2000** Post-Architecture model (`A = 2.94, B = 0.91, E = 1.0256, F = 0.3031` over **708 measured SLOC / 0.7080 KSLOC**) establishes the **Upfront Cost of Compensation** owed for unauthorized appropriation:

| Engineering Profile (Without LLMs) | EAF | Effort (PM) | Schedule | Base Labor (`$5k / $8.5k / $12k` per PM) | **Upfront Compensation (+20% Architecture & R&D)** |
| --- | ---: | ---: | ---: | --- | --- |
| **Nominal Human-Only Baseline** | `1.0000` | `2.0632 PM` | `4.57 mo` | `$10,316.00` / `$17,537.20` / `$24,758.41` | **`$12,379.20` / `$21,044.65` / `$29,710.09`** |
| **Audio-DSP / Pre-LLM Baseline** | `1.4286` | `2.9475 PM` | `5.09 mo` | `$14,737.44` / `$25,053.65` / `$35,369.86` | **`$17,684.93` / `$30,064.38` / `$42,443.83`** |

> See [docs/cocomo-2000-report.md](docs/cocomo-2000-report.md) for the full SLOC breakdown, scale factors, effort multipliers, and pre-LLM 2021 scope notes.

> [!WARNING]
> **Forensic Spotlight: GitHub Fork-Network Re-Parenting (`2026-11-01T01:07:28Z`–`29Z`)**
>
> When an original repository leaves its network or is reassigned, GitHub promotes an older fork to become the new network root (`fork: False`) and simultaneously stamps `updated_at` across the entire fork network. Exactly **five repositories** in this network share the synchronized 1-second timestamp `2026-11-01T01:07:28Z`–`29Z`, proving `zhanfengdog/brain-beats` was promoted via a network re-parenting event (and `Mr-Kumar-Abhishek/brain-beats-pro` was created 4 hours 23 minutes later at `2026-11-01T05:31:04Z`):
>
> | Repository | Network Role | `updated_at` (UTC) | `pushed_at` (UTC) |
> | --- | --- | --- | --- |
> | `zhanfengdog/brain-beats` | Promoted Root (`fork: False`, `forks: 6`) | **`2026-11-01T01:07:28Z`** | `2021-07-23T13:54:38Z` |
> | `luvnft/brain` | Fork | **`2026-11-01T01:07:28Z`** | `2025-02-25T15:09:16Z` |
> | `martianina/brain-beats` | Fork | **`2026-11-01T01:07:28Z`** | `2023-12-29T00:09:02Z` |
> | `brainiac-star/brain-beats` | Fork (Vercel deploy) | **`2026-11-01T01:07:29Z`** | `2026-10-15T07:26:40Z` |
> | `Raj9039852537/brain-beats` | Fork | **`2026-11-01T01:07:29Z`** | `2026-07-21T06:28:57Z` |

---

# Brain Beats — Clean-Room Zero-CDN Web Audio PWA

Live GitHub Pages App: **[https://mr-kumar-abhishek.github.io/brain-beats/](https://mr-kumar-abhishek.github.io/brain-beats/)**

A clean-room, zero-CDN, offline-capable Progressive Web App (PWA) rebuild of the original Brain Beats Web Audio synthesizer suite:

- **Binaural Beats Generator:** Delta (`2 Hz`), Theta (`6 Hz`), Alpha (`10 Hz`), Beta (`18 Hz`), and Gamma (`40 Hz`) presets plus custom carrier & beat frequency stereo synthesis (`StereoPannerNode` L `-1` / R `+1`).
- **Monaural Beats Generator:** Summed dual-oscillator amplitude modulation that works on speakers without headphones.
- **Solfeggio & Pure Tone Generator:** All 9 canonical Solfeggio frequencies (`174, 285, 396, 417, 528, 639, 741, 852, 963 Hz`) plus custom pure-tone synthesis.
- **Ambient Noise Generator:** Deterministic White, Pink (Paul Kellet 7-pole filter), Brown (leaky integrator), and Green (`500 Hz`, `Q = 0.707` biquad band-pass) noise buffers.
- **Hearing Safety:** Master gain clamped to `[0, 0.5]` with smooth linear ramps on start/stop.

## Running Tests (Node 24)

```bash
npm test
```

## Documentation

- [Documentation Index](docs/README.md)
- [Ownership Theft & Forensic Audit Report](docs/ownership-theft-report.md)
- [COCOMO II.2000 Upfront Compensation Report](docs/cocomo-2000-report.md)
- [SDLC Engineering Lifecycle](docs/sdlc.md)
- [Agile Sprint Runs](docs/agile-sprints.md)
