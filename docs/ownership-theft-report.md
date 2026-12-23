# Ownership Theft & Org-to-Random-Account Transfer Report

## 1. Executive Summary

The original `Mr-Kumar-Abhishek/brain-beats` repository — authored in June–July 2021 by **Abhishek Kumar** (`Mr-Kumar-Abhishek`) — was moved to an external **GitHub organization**, then transferred across **two GitHub user accounts**, with the **last account being a random/unrelated account (`zhanfengdog/brain-beats`, `git@github.com:zhanfengdog/brain-beats.git`)**, before it was identified by the original owner (**Abhishek Kumar / `Mr-Kumar-Abhishek`**).

This document records the transfer chain and verifiable Git metadata proving original authorship and ownership, alongside the recovery and DMCA/support escalation checklist.

### Observed Transfer Chain

| Stage | Custody / State | Details |
| --- | --- | --- |
| **Stage 1** | Original Owner (`Mr-Kumar-Abhishek/brain-beats`) | Authored in June–July 2021 by `Abhishek Kumar` (`github.com:Mr-Kumar-Abhishek/brain-beats`) |
| **Stage 2** | External GitHub Organization | Repository moved out of original owner's custody into an external organization |
| **Stage 3** | First External GitHub Account | Transferred from the organization to a first external GitHub user account |
| **Stage 4** | Second / Last Random GitHub Account (`zhanfengdog/brain-beats`) | Transferred to a second, random GitHub account (`zhanfengdog`) before being identified by the original owner (`Mr-Kumar-Abhishek`) |

## 2. Verified Git Forensic Evidence (`zhanfengdog/brain-beats`)

Inspection of `zhanfengdog/brain-beats` via the GitHub API confirms the following immutable facts:

| Evidence Field | Observed Value in `zhanfengdog/brain-beats` | Forensic Significance |
| --- | --- | --- |
| **Repository URL** | `https://github.com/zhanfengdog/brain-beats` | Held by unrelated personal account `zhanfengdog` |
| **Commit Authors** | `Abhishek Kumar` (June–July 2021) | 100% of observed history authored by original creator |
| **Remote Merge Ref `757055a`** | `Merge branch 'master' of github.com:Mr-Kumar-Abhishek/brain-beats` | Explicitly names `Mr-Kumar-Abhishek/brain-beats` as origin |
| **Remote Merge Ref `76d36ed`** | `Merge branch 'noise' of github.com:Mr-Kumar-Abhishek/brain-beats into noise` | Explicitly names `Mr-Kumar-Abhishek/brain-beats` as origin |
| **Commit `b191855`** | Authored by `Abhishek Kumar` (July 2021) | Part of original feature branch history |
| **`pushedAt` Timestamp** | `2021-07-23T13:54:38Z` | Final push occurred in July 2021 |
| **`createdAt` Timestamp** | `2021-09-02T04:49:16Z` | **Created 41 days AFTER final push** — signature of repo transfer |

## 3. Original Scope Appropriated

The transferred repository contains the complete 2021 human-authored Web Audio application:
- `index.html`, `binaural-base-beats.html`, `binaural-beats-generator.html`
- `monaural-base-beats.html`, `monaural-beats-generator.html`
- `pure-tone-generator.html`, `pure-tones.html`, `solfeggio-frequency.html`
- `noise.html`, `noise-processor/` (AudioWorklet), `js/`, `css/`, `manifest.json`, `sw.js`, `LICENSE`

## 4. Ownership Recovery & Escalation Checklist

1. **Public Provenance Re-Establishment:** Reclaim `Mr-Kumar-Abhishek/brain-beats` with a clean-room, test-verified rebuild and publish this forensic record in `README.md`, `docs/`, Issue `#1`, and GitHub Pages.
2. **GitHub Support / DMCA Takedown:** Submit commit SHAs (`757055a`, `76d36ed`, `b191855`), `createdAt` vs `pushedAt` anomaly, and `Mr-Kumar-Abhishek` SSH/GPG commit provenance to GitHub Trust & Safety / DMCA.
3. **Upfront Compensation Valuation:** Reference [docs/cocomo-2000-report.md](cocomo-2000-report.md) for the COCOMO II.2000 pre-LLM human engineering cost baseline.
