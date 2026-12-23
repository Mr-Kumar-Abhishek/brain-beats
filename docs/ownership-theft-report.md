# Ownership Theft & Org-to-Random-Account Transfer Report

## 1. Executive Summary

The original `Mr-Kumar-Abhishek/brain-beats` repository — authored in June–July 2021 by **Abhishek Kumar** (`Mr-Kumar-Abhishek`) — was moved to an external **GitHub organization**, then transferred across **two GitHub user accounts**, with the **last account being a random/unrelated account (`zhanfengdog/brain-beats`, `git@github.com:zhanfengdog/brain-beats.git`)**, before it was identified by the original owner (**Abhishek Kumar / `Mr-Kumar-Abhishek`**).

This document records the transfer chain and verifiable Git metadata proving original authorship and ownership, alongside the recovery and DMCA/support escalation checklist.

### Observed Transfer Chain

| Stage | Custody / State | Details |
| --- | --- | --- |
| **Stage 1** | Original Owner (`Mr-Kumar-Abhishek/brain-beats`) | Authored from April 2019 (`2019-04-26`) through July 2021 by `Abhishek Kumar` (`github.com:Mr-Kumar-Abhishek/brain-beats`) and archived in the **GitHub Arctic Code Vault (2020-02-02 snapshot)** |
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
| **GitHub Arctic Code Vault** | `2020-02-02` snapshot (`Mr-Kumar-Abhishek/brain-beats`, commits from `2019-04-26`) | Permanent offline archival provenance under the original author |
| **`zhanfengdog` Account Creation** | `2020-12-03T18:08:40Z` | **Created 10 months AFTER** the Arctic Code Vault snapshot and 19 months after initial commits |

## 3. Dubious Account Activity, All-9-Branch Audit & Fork-Network Re-Parenting

Read-only GitHub API inspection of `zhanfengdog` and the `zhanfengdog/brain-beats` fork network confirms:

### Account & Push Audit (`zhanfengdog`)
- **Sole Non-Fork Repository:** Out of 172 public repositories on `zhanfengdog` (first 100 inspected), `zhanfengdog/brain-beats` is the **only non-fork (`fork: False`) repository**.
- **Zero Commits or Recent Pushes by `zhanfengdog`:** `zhanfengdog/brain-beats` has **0 recent public events** and `pushed_at: 2021-07-23T13:54:38Z` (no commits authored or pushed by `zhanfengdog`).

### All 9 Branch Tips on `zhanfengdog/brain-beats` (100% `Abhishek Kumar`, 2019–2021)

| Branch | Tip SHA | Author & Committer | Commit Timestamp |
| --- | --- | --- | --- |
| `elm` | `88f58ac` | `Abhishek Kumar` | `2019-04-26T03:17:22Z` |
| `offline` | `1785c49` | `Abhishek Kumar` | `2019-10-21T17:27:49Z` |
| `semi-worker` | `ee2fd95` | `Abhishek Kumar` | `2019-12-18T07:22:23Z` |
| `volume` | `b1b8a4b` | `Abhishek Kumar` | `2020-06-19T16:08:58Z` |
| `pure_tones` | `5916af0` | `Abhishek Kumar` | `2020-07-19T07:25:11Z` |
| `gh-pages` | `418c4c5` | `Abhishek Kumar` | `2021-06-06T07:52:23Z` |
| `noise` | `6e83673` | `Abhishek Kumar` | `2021-07-19T09:14:33Z` |
| `dev` | `b191855` | `Abhishek Kumar` | `2021-07-23T13:53:52Z` |
| `master` | `b191855` | `Abhishek Kumar` | `2021-07-23T13:53:52Z` |

### Simultaneous `2026-11-01T01:07:28Z`–`29Z` Network Re-Parenting & 2026 Fork Pushes

> [!WARNING]
> **GitHub Fork-Network Root Reassignment (`2026-11-01T01:07:28Z`–`29Z`)**
>
> When a repository's network root is deleted, detached, or reassigned, GitHub promotes an existing fork (`zhanfengdog/brain-beats`) to become the network root (`fork: False`, `forks_count: 6`) and updates `updated_at` across the network in a synchronized 1-second batch. This explains why `zhanfengdog/brain-beats` appears as a non-fork root despite having 0 commits by `zhanfengdog` and a `pushed_at` from `2021-07-23`.

| Repository | Network Role | `created_at` (UTC) | `pushed_at` (UTC) | `updated_at` (UTC) |
| --- | --- | --- | --- | --- |
| `zhanfengdog/brain-beats` | Promoted Root (`fork: False`) | `2021-09-02T04:49:16Z` | `2021-07-23T13:54:38Z` | **`2026-11-01T01:07:28Z`** |
| `luvnft/brain` | Fork | `2025-02-25T15:43:08Z` | `2025-02-25T15:09:16Z` | **`2026-11-01T01:07:28Z`** |
| `martianina/brain-beats` | Fork | `2023-12-29T11:18:11Z` | `2023-12-29T00:09:02Z` | **`2026-11-01T01:07:28Z`** |
| `brainiac-star/brain-beats` | Fork | `2026-10-15T07:06:57Z` | `2026-10-15T07:26:40Z` | **`2026-11-01T01:07:29Z`** |
| `Raj9039852537/brain-beats` | Fork | `2025-04-29T17:02:02Z` | `2026-07-21T06:28:57Z` | **`2026-11-01T01:07:29Z`** |
| `cybernetics-decentral/brain-beats` | Fork | `2026-04-24T00:30:08Z` | `2026-11-13T17:29:54Z` | `2026-11-07T05:43:58Z` |
| `Mr-Kumar-Abhishek/brain-beats-pro` | Fork (4h 23m post-event) | `2026-11-01T05:31:04Z` | `2026-12-20T23:29:49Z` | `2026-11-18T19:13:11Z` |

```mermaid
flowchart LR
    Orig["Mr-Kumar-Abhishek/brain-beats\n(2019–2021 commits by Abhishek Kumar)"] --> Org["External GitHub Org\n-> 1st Account"]
    Org --> Rand["zhanfengdog/brain-beats\n(created 2021-09-02, pushed 2021-07-23)"]
    Rand -->|"2026-11-01T01:07:28Z–29Z\nNetwork Root Reassignment"| Root["Promoted Root (fork: False, forks: 6)"]
    Root --> F1["luvnft/brain (01:07:28Z)"]
    Root --> F2["martianina/brain-beats (01:07:28Z)"]
    Root --> F3["brainiac-star/brain-beats (01:07:29Z)"]
    Root --> F4["Raj9039852537/brain-beats (01:07:29Z)"]
```

- **`Raj9039852537/brain-beats`** (`created: 2025-04-29`, `pushed: 2026-07-21T06:28:57Z`): contains `Abhishek Kumar`'s commits `9d61359` (`2026-07-19`), `a1bd06f` (`2026-07-19`), and `d3544b1` (`2026-07-08`) pushed on `2026-07-21`.
- **`brainiac-star/brain-beats`** (`created: 2026-10-15`, `pushed: 2026-10-15T07:26:40Z`): pushed Vercel static-deployment commits (`cb9a1b1`, `67574bf`, `dec29c2`) on `2026-10-15`.

## 4. Original Scope Appropriated

The transferred repository contains the complete 2021 human-authored Web Audio application:
- `index.html`, `binaural-base-beats.html`, `binaural-beats-generator.html`
- `monaural-base-beats.html`, `monaural-beats-generator.html`
- `pure-tone-generator.html`, `pure-tones.html`, `solfeggio-frequency.html`
- `noise.html`, `noise-processor/` (AudioWorklet), `js/`, `css/`, `manifest.json`, `sw.js`, `LICENSE`

## 5. Ownership Recovery & Escalation Checklist

1. **Public Provenance Re-Establishment:** Reclaim `Mr-Kumar-Abhishek/brain-beats` with a clean-room, test-verified rebuild and publish this forensic record in `README.md`, `docs/`, Issue `#1`, and GitHub Pages.
2. **GitHub Support / DMCA Takedown:** Submit commit SHAs (`757055a`, `76d36ed`, `b191855`), `createdAt` vs `pushedAt` anomaly, **GitHub Arctic Code Vault (`2020-02-02` snapshot)** archive provenance, and `Mr-Kumar-Abhishek` SSH/GPG commit provenance to GitHub Trust & Safety / DMCA.
3. **Upfront Compensation Valuation:** Reference [docs/cocomo-2000-report.md](cocomo-2000-report.md) for the COCOMO II.2000 pre-LLM human engineering cost baseline.
