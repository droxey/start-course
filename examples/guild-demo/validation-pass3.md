# Guild-demo walkthrough: local rehearsal and pacing validation

**Date:** December 8, 2026, America/New_York  
**Baseline:** the standalone pass-2 deck and its matching source bundle  
**Updated deliverables:** `GitHub-Guild-demo-pass3.html` and `GitHub-Guild-demo-Reveal-pass3.zip`

## Result

The documented local learner route passed in a fresh practice repository. The completed demonstration, learner submission, and recovery from an abbreviated commit SHA all behaved as described. The review also found and corrected missing preparation instructions and an ambiguity about where the instructor's Git demonstration fits in the schedule.

The **30-minute core remains an unmeasured rehearsal target**. This pass did not measure a live Guild-demo session, model response time, human narration, or actual learner completion. Browser rendering could not be checked because the available browser rejected navigation to the local presentation file under its URL security policy. No visual pass is claimed.

This validation concerns the standalone package from this conversation. It does not validate or overwrite a separately revised repository branch.

## What actually ran

The learner rehearsal used a fresh isolated copy of the bundle, Bash, Python 3.12.16, and Git 2.56.1. Existing learner attempts and the original pass-2 source remained unchanged.

| Step | Observed result |
| --- | --- |
| Run the documented Python and Git version checks | Both tools available; exit 0. |
| Run `python3 practice/git_lab.py demo` | All four checks passed; exit 0. |
| Follow the guide's repository setup, branch, edit, commit, and SHA commands | One commit created on `docs/support-hours`; full SHA returned; exit 0. |
| Check that learner submission using its full SHA | All four checks passed; exit 0. |
| Submit an abbreviated SHA | Full-SHA check failed as expected; exit 1. The three unrelated checks still passed. |
| Follow the documented `git -C help-center rev-parse docs/support-hours` recovery | Full SHA recovered; resubmission passed all four checks without changing history. |

The scripted rehearsal submission used branch `docs/support-hours`, commit `edea9f2e0f958c2909f1e3fff2d92f613aafe2a9`.

The four checks establish that the submitted full SHA matches the feature-branch tip, the tip has `lab-start` as its sole parent, the committed `help.txt` contains the exact support-hours line, and `main` remains at `lab-start`. The content check does not reject duplicate occurrences of the line or unrelated edits.

Cumulative command execution was approximately **0.198 seconds** for prerequisite checks, demonstration, learner commands, and grading, plus **0.093 seconds** for the recovery checks. Those are machine execution measurements. They exclude reading, typing, thinking, explanation, and model response time and cannot establish a ten-minute learner completion time.

The accompanying JSON preserves the exact commands, outputs, exit codes, timings, and source hashes. The executable guide blocks and checker are unchanged in pass 3, so this evidence applies to those unchanged commands; the command suite was not repeated after prose-only changes.

## Corrections made

1. **Supported command environment:** the guide and preparation notes now name a Bash-compatible terminal. Native PowerShell was not tested.
2. **Second terminal:** the README and guide now explain that the presentation server stays running in its terminal and that the Git exercise needs another terminal opened in the bundle's main folder.
3. **Selectable machine:** the preparation list and guide now include the machine already required by slide 2's agent-creation instructions. This resolves an internal documentation gap; it is not a new verification of the current Guild-demo interface.
4. **Explicit demonstration budget:** the instructor's completed Git example now sits inside the eight-minute draft/review/inspection/revision block. The following ten minutes remain learner work. The two-minute buffer is shared across the entire session. If it is exhausted, the instructions call for clearly identified fixed samples and an explicit record of unfinished live steps.

These corrections affect only the README, practice guide, and the speaker notes of slides 1 and 6. The visible slide content, narration paragraphs, CSS, replay JavaScript, Git checker, runtime, assignment, and slide order remain unchanged. An independent diff review found no assignment drift or inconsistent timing instructions.

## Narration and timing analysis

Only each slide's quoted **Say** paragraph was counted. Headings, demonstration cues, prompts, code outside those paragraphs, and references were excluded. Contractions and hyphenated terms count as one token. Exact extraction rules and text are preserved in the JSON.

| Slide | Words | Stated narration allowance | Calculated duration at an assumed 120–150 words/minute |
| --- | ---: | ---: | ---: |
| 1 · Issue | 88 | 45 sec | 35–44 sec |
| 2 · Agents | 97 | 55 sec | 39–49 sec |
| 3 · Draft | 91 | 50 sec | 36–46 sec |
| 4 · Review | 87 | 55 sec | 35–44 sec |
| 5 · Inspect | 95 | 55 sec | 38–48 sec |
| 6 · Verify | 105 | 65 sec | 42–53 sec |
| 7 · Practice | 96 | 45 sec | 38–48 sec |
| **Core** | **659** | **6 min 10 sec** | **4 min 24 sec–5 min 30 sec** |
| 8 · Optional reuse | 108 | 60 sec | 43–54 sec |

These speaking rates are explicit planning assumptions, not measurements of Dani's delivery. The core narration reserve exceeds the calculated core totals at those rates. Slide 7 has the closest individual allowance: its 96 words take 48 seconds at the slower assumption. Actions, pauses, learner responses, and live inspection still need separate observed time within the overall schedule.

### The live block is the main timing uncertainty

The eight-minute instructor block contains four sequential replies: initial draft, first review, revision, and final review. Slides 3–6 allocate 225 seconds to narration, leaving 255 seconds for the replies and other actions.

| Assumed time per model reply | Four replies combined | Time left for actions in the eight-minute block |
| --- | ---: | ---: |
| 15 sec | 1 min | 3 min 15 sec |
| 30 sec | 2 min | 2 min 15 sec |
| 60 sec | 4 min | 15 sec |

The remaining actions include selecting mentions, copying and reading messages, opening and finding transcript evidence, answering learner questions, switching to the terminal, and demonstrating the Git checks. This is a conservative sensitivity calculation that assumes narration and waiting do not overlap. Actual overlap, latency, and action time have not been measured. The two-minute buffer can be used once; it cannot be counted again at the end.

The calculation identifies where to measure first. It does not establish that the full lesson fits in 30 minutes or that it necessarily exceeds 30 minutes.

## Packaging verification

- The original pass-2 source hashes remained unchanged.
- The updated source still contains eight slides with eight notes sections.
- Visible content before each Notes section is byte-for-byte unchanged.
- All fenced guide commands and prompts are unchanged.
- The standalone HTML contains the exact revised Markdown and no external runtime script or stylesheet dependencies.
- The source ZIP passed its integrity check, and every archived file matched the source bytes. The archive's root folder is `guild-demo/`.

| Artifact | SHA-256 |
| --- | --- |
| Standalone HTML | `77ea7e3a8888cb1f258ce5a400a24d46e5538f045c157e9e4aa83eb6eeb49de2` |
| Editable source ZIP | `19c918a2a51636475b02d2205bd80d590aa002d5ae272476d84ba3dd5425f26f` |

## Unverified work and concrete acceptance checks

### Browser rendering and controls

The planned viewport checks were 1280×720, 1366×768, 1024×768, and 390×844. None completed. The browser rejected the local file URL because that protocol is not allowed; no alternate browser path was used to bypass the restriction.

When a permitted presentation preview is available, inspect all slides for clipping, overlap, and readable text. Give particular attention to slide 6's terminal right edge in portrait, slide 7 in both checked states and its bottom captions, the cover's rehearsal label, the optional-slide label, and the notes timing table. Confirm keyboard navigation, the two replay buttons, Read notes, and closing the notes dialog. Static inspection alone established no CSS defect, so no speculative layout change was made.

### Full live rehearsal

Use the intended Guild-demo instance, connected model, and selectable machine. Record elapsed wall-clock time at each checkpoint and preserve actual learner evidence. No running Guild-demo instance was available for this pass.

| Segment | Planned budget | Evidence still needed |
| --- | ---: | --- |
| Ticket and required evidence | 2 min | Actual explanation and comprehension-check time. |
| Role setup | 5 min | Create both roles, save Tasks, select correct mentions. |
| Live sequence and instructor Git demo | 8 min | Time all four replies; inspect the actual reviewer transcript; run the demo. |
| Learner work | 10 min | Actual independent attempt with branch, full SHA, and checker output. |
| Debrief | 3 min | Identify evidence in the two drafts and in learner submissions. |
| Shared buffer | 2 min | Record where it was spent and which work, if any, remained unfinished. |

A successful complete rehearsal needs the live steps to finish, the intended learner route to produce a valid submission, and the observed total to support the claimed duration. A run that falls back to samples is still useful teaching evidence, but it must record which live work was not completed. The optional reuse discussion remains outside the core and requires its own unmeasured 3–5 minutes.

## Applicability

This validation covers the pass-3 sources. No new Judge run or live latency/learner timing measurement is claimed. The historical `walkthrough-audit.md` evaluated a different revision.
