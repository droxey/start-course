# Repair and retry

Partial or not yet gets one targeted repair and one changed retry. Each course sets the retry window in advance. This example uses seven days.

## Example

Demo result: partial. The learner added the lint step. They could not read the failed CI log or name the failing file.

Targeted repair: work through two failed logs from the course sample repo. For each log, write the failing step, file, and first fix you would try. Disclosed AI may help during repair.

Changed retry, unaided: a new branch has a failing type check. Find the failing step and file. Make the small fix. Run the check.

Delayed question: what did the log tell you that the agent summary left out?

## Scoring

The retry can recover the demo row in full. Score the changed task, not effort or time spent.

Demonstrated: correct step, file, fix, and check.

Partial: right file, but the fix or check is incomplete.

Not yet: the learner still cannot use the log to find the failure.

## Guardrails

One repair targets one named gap. Do not assign the whole project again. Do not reuse the first demo prompt. A retry that repeats a memorized answer proves little.

Demos are live by default. A recorded, written, or other format may fit an access or schedule need. Keep the same target knowledge for every learner. Adjust time or window as needed. Approved accommodations apply.
