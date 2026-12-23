# COCOMO II.2000 Upfront Cost of Compensation Report (Built Without LLMs)

## 1. Scope & Measured Codebase Size

This report applies the **COCOMO II.2000 Post-Architecture Model** to the clean-room `Mr-Kumar-Abhishek/brain-beats` rebuild, while noting that the original 2021 `brain-beats` codebase (10+ HTML synthesizer pages, custom `noise-processor/` AudioWorklet, JS/CSS, and PWA files) was engineered **100% manually without LLM assistance**.

### Exact Measured SLOC (Non-Empty, Non-Comment Lines)

| File | Measured SLOC |
| --- | ---: |
| `public/audio-core.mjs` | 135 |
| `public/app.js` | 231 |
| `public/index.html` | 76 |
| `public/styles.css` | 137 |
| `public/sw.js` | 27 |
| `tests/brain-beats.test.mjs` | 102 |
| **Total Measured SLOC** | **708 SLOC (`0.7080 KSLOC`)** |

## 2. COCOMO II.2000 Parameters

- **Model Constants:** $A = 2.94$, $B = 0.91$, $C = 3.67$, $D = 0.28$
- **Scale Factors ($\sum SF_j = 11.56$):**
  - `PREC` (Precedentedness): `2.48`
  - `FLEX` (Development Flexibility): `2.03`
  - `RESL` (Architecture / Risk Resolution): `2.83`
  - `TEAM` (Team Cohesion): `1.10`
  - `PMAT` (Process Maturity): `3.12`
- **Derived Exponents:**
  - $E = B + 0.01 \times 11.56 = 1.0256$
  - $F = D + 0.2 \times (E - B) = 0.3031$

## 3. Effort, Schedule & Upfront Compensation (Without LLMs)

Formulae:
$$\text{PM} = 2.94 \times (\text{KSLOC})^{1.0256} \times \text{EAF}, \qquad \text{TDEV} = 3.67 \times (\text{PM})^{0.3031}$$

An **Upfront Architecture & R&D Overhead (+20%)** is added to reflect pre-LLM acoustic/DSP research, cross-browser Web Audio testing, and PWA offline caching validation.

| Profile | EAF | Effort (PM) | Schedule (Months) | `$5,000/PM` (+20%) | `$8,500/PM` (+20%) | `$12,000/PM` (+20%) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Nominal Human-Only** | `1.0000` | `2.0632` | `4.57` | `$10,316.00` (**`$12,379.20`**) | `$17,537.20` (**`$21,044.65`**) | `$24,758.41` (**`$29,710.09`**) |
| **Audio-DSP / Pre-LLM** | `1.4286` | `2.9475` | `5.09` | `$14,737.44` (**`$17,684.93`**) | `$25,053.65` (**`$30,064.38`**) | `$35,369.86` (**`$42,443.83`**) |

<!-- BEGIN_BRAIN_DATA_ADDENDUM -->

---

## Antigravity Brain Data & AI Session Telemetry (`COCOMO II.2000 AI-Tools Calibrated Addendum`)

> Measured from `/home/userland/.gemini/antigravity-cli/brain` across **5** attributed AI session(s) and enriched via `gh` for `Mr-Kumar-Abhishek/brain-beats`.

| Metric | Value |
| :--- | ---: |
| **GitHub Repository (`gh`)** | [`Mr-Kumar-Abhishek/brain-beats`](https://github.com/Mr-Kumar-Abhishek/brain-beats) (Public, `32 KB` on GitHub) |
| **Primary Language (`gh`)** | `JavaScript` |
| **Attributed AI Sessions** | **5** |
| **Deduplicated Brain Data** | **0.62 MB** (`636.6 KB`) |
| **Raw Brain On-Disk Footprint** | 1.34 MB (`1,376.8 KB`) |
| **Estimated AI Tokens (`chars / 4`)** | **39,042** tokens |
| **Recorded Tool Calls** | 0 |
| **Brain Density (`KB / Code SLOC`)** | `0.73 KB/SLOC` (`44.5 tokens/SLOC`) |
| **Brain-to-GitHub Repo Size Ratio** | `19.89x` |
| **COCOMO II.2000 AI-Tools Calibrated Cost** | **$6,002** (`5,10,187 INR`, `0.53 PM`) |
| **Brain-Weighted Pro LLM Allocation (0.73% share)** | **$3** (`219 INR`) |

### Brain Data Category Breakdown (Deduplicated)

| Brain Category | Size (KB) | Size (MB) | Share |
| :--- | ---: | ---: | ---: |
| Transcripts (`transcript_full.jsonl`) | 294.2 KB | 0.29 MB | 46.2% |
| Steps, Tasks & Messages | 312.0 KB | 0.30 MB | 49.0% |
| Scratch Scripts (`scratch/`) | 20.1 KB | 0.02 MB | 3.2% |
| Artifacts & Media (`.md`, `.png`, `.jpg`) | 10.3 KB | 0.01 MB | 1.6% |

<!-- END_BRAIN_DATA_ADDENDUM -->
