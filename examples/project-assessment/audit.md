# Verification record

## Executed checks

- Python 3.13.5: reference demo printed `onions: 2` and `eggs: 2`; all four unittest methods passed (O1–O3).
- The grader accepted the reference and rejected all ten synthetic wrong programs: ignored pantry, included zero, included negative, sorted all, sorted mixed only, extra heading, hardcoded demo, blank on empty, wrong delimiter, and runtime error. See `verify_grader.py` for reproducible fixtures.
- The O4 instructor example was replayed and printed `lemons: 1` exactly. Human judgment of student explanations still needs a pilot.

## Pending checks

Docker is not installed in the verification environment; the documented command has not been executed. No learner pilot or actual Judge result is claimed. Browser access required the originating browser context, and the known credential host was offline. The generic template is unchanged.

## Judge audit

Use `python3 judge-audit.py` to inspect the full request (state includes the actual source files). With an authorized `Judge_API_KEY` already set in a trusted environment, run `python3 judge-audit.py --run > judge-results.json`. Do not store the key with course files. Save the returned resolved model, scores, confidences, probability distributions, and mismatch result together with the audited commit. The seven 0–4 metrics assess familiarity, alignment, traceability, feedback, differentiation, grader coverage, and transfer; the separate Noul question detects contradictions. Do not use model confidence as a substitute for executed tests or as an automatic student grade.

Proposed review rule: any score below 3, confidence below 0.8, or critical-mismatch probability at least 0.2 prompts human review. Calibrate these thresholds with known good and bad lesson fixtures before using them as gates.
