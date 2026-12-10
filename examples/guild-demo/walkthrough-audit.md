> **Historical evaluation:** This report applies to the earlier branch revision referenced below, not pass 3. For current source-specific validation and outstanding checks, see [validation-pass3.md](validation-pass3.md).

# Walkthrough rehearsal and Judge results

The revised teaching materials are at commit `924381dcaa2ed76f895a906feed31d21faeab00b`. The [practice guide](practice/guide.md) sets aside 30 minutes for the core walkthrough, including a ten-minute Git block, a three-minute debrief and a two-minute buffer. Slide 7 adds three optional minutes.

## Offline rehearsal

The full eight-slide run took **3 min 40 sec** (219.71 seconds). The core route took **3 min 12 sec** (192.23 seconds). Slide 7 accounted for 27.48 seconds.

A timed automated rehearsal opened the standalone deck offline, navigated the slides in order, played synthesized readings of the eight speaker scripts at real-time speed, ran the Git demo, selected both fixed review examples, and completed and checked a fresh practice submission. The core time subtracts the measured slide 7 interval from the full run. These timings describe a scripted presentation and automated Git work. Live reply latency and learner completion still need a classroom pilot. During that pilot, record time from ticket handoff to the first successful check and the fraction of learners who pass on their first attempt.

The supplied demo and the separate practice submission each passed all four checks. In a separate recovery trial, the checker rejected the starting SHA and accepted the full feature-branch SHA after correction. Desktop and portrait rendering, speaker notes, both review buttons and the offline deck passed browser checks. The repository link check and five unit tests passed.

## Judge Playground

The rerun used the same five 0–4 rubrics and contradiction question with `judge-latest`. The comparison uses the saved pre-revision audit. Each run used a source-checked synopsis of the slides, notes, and bundled guide. The guide served as the lesson-plan reference. Confidence is Judge’s displayed confidence for its rating.

| Metric | Before / 4 | Revised / 4 | Revised confidence |
| --- | ---: | ---: | ---: |
| Guide alignment | 3.68 | 3.73 | 79% |
| Scope discipline | 3.25 | 3.89 | 91% |
| Learner independence | 2.88 | 3.93 | 94% |
| Assessment traceability | 3.88 | 3.95 | 98% |
| Timing readiness | 1.21 | 3.91 | 93% |

Judge returned **8% true** on the critical-mismatch question in both runs. The published assignment and checker agree on the named branch, full SHA, exact line in the committed file, one commit from the starting tag, and the position of main.
