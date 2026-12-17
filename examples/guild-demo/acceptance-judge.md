# Judge acceptance

**Decision: UNKNOWN.** No pass-3 Judge request was submitted, and none of the four regression cases ran. There are no current scores, confidence values, model version, run IDs, or raw live responses.

- Source commit: `dfa84111f9fd5aa10ad377b5dc04a453ce1c4f3e`
- Threshold recorded before any evaluation: 2026-12-10T05:47:22.248Z; **at least 3.0/4 on each of the five quality metrics**, plus no independently confirmed critical contradiction and all four regressions behaving as expected.
- The six verbatim questions and scoring anchors were recovered and cross-checked between the saved original and standalone pass-2 audit JSON files. The [machine-readable evidence](acceptance-results.json) also records the four separate, unexecuted regression requests.
- The designated worker `htch-runtime` was reachable, but SentinelX refused to read its required host instructions under the current read policy. Prior credential checks are historical, not a fresh verdict on credential availability. TinyFish showed no confirmed Judge Playground sign-in. No other evaluator or host was substituted, and no model charge was incurred.

## Historical results only

Metric order: guide alignment, scope discipline, learner independence, assessment traceability, timing readiness.

| Revision | Resolved model | Five scores (/4) | Reported confidence | Critical mismatch output |
| --- | --- | --- | --- | --- |
| Original audit | `judge-1.14.0` | 3.68 / 3.25 / 2.88 / 3.88 / 1.21 | 74% / 51% / 89% / 90% / 82% | 0.08 |
| Standalone pass 2 | `judge-1.14.0` | 3.80 / 3.95 / 3.89 / 3.93 / 3.24 | 85% / 97% / 92% / 95% / 53% | 0.12 |
| Separate [repository revision](walkthrough-audit.md) | Not recorded (`judge-latest` alias only) | 3.73 / 3.89 / 3.93 / 3.95 / 3.91 | 79% / 91% / 94% / 98% / 93% | 0.08 |
| Pass 3 | Not run | Not measured | Not measured | Not measured |

No pass-3 change can be calculated. The standalone results were based on source-checked synopses, not a full-text pass-3 submission; that input difference must be disclosed in any comparison. Judge confidence is not independently measured accuracy.

## To close the gate

Use an authorized Judge route on the designated worker and confirm any charge approval required. Submit the pinned pass-3 slides and notes, guide, checker, and relevant replay code using the unchanged rubric. Save the exact request and raw response, resolved model, timestamps and run ID, scores and confidence, and independent verification. Run the four fixtures separately. If a score is below threshold, fix the source issue, then rerun both failing and previously passing cases against the new pinned source.
