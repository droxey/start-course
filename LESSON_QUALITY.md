# Lesson quality: ACS and Transfotech

This is a production gate, distinct from the pre-registered ten-point ablation in PR #49. The original `scripts/lesson-bars.js`, `scripts/lesson-bars.test.js`, `audit/poteto-2026-12-06/`, ACS lesson template, and 197-byte root `AGENTS.md` are unchanged. The original experiment is reproducible from the merged commit `343d49b87c2fe130a601e03b9d5af539ec9e6932` and the three clean condition commits named in the original report. Do not rerun the experiment with the new scorer and present the results as the original experiment.

## Run the checks

Requires Node.js 22 or later. No extra packages or network calls are needed by the new checks.

```sh
npm test
npm run check-links
npm run check-lessons -- --root examples/acs
npm run check-lessons -- --root examples/transfotech
```

The root template and existing ACS clones remain backward-compatible: `npm test` continues to run the original tests and also runs the new regression suite. If there is no root `lesson-quality.json`, the new production gate reports `skipped: true` in `npm test`. An explicit `npm run check-lessons` fails when the manifest is missing. A skip does not mean a course passed validation.

## Opt in a course clone

- ACS: keep `templates/LESSON_TEMPLATE.md` unchanged. Use the `acs` profile in the manifest; the additional Transfotech requirements do not apply. For existing course content, review migration failures before activating the stricter structural checks.
- Transfotech: in the course clone, copy `templates/transfotech/LESSON_TEMPLATE.md` over `templates/LESSON_TEMPLATE.md` once. The original starter path, Docsify navigation, Reveal slide separator comments and author-block placement still work with the existing root instructions. Do not replace the template in Start Course itself.
- Copy the example manifest as a starting point into the course root and replace its inventory with real lesson paths, per-lesson source URLs, rubric and grader paths, and independent practice estimates. Remove the deprecated `lessons/Lesson1.md` pointer in new opt-in course clones; the gate intentionally treats all flat lesson Markdown files other than `README.md` as actual lessons. Do not delete historical ACS content merely to pass a migration.
- In a Transfotech clone, change the final part of the package `test` script from `node scripts/validate-lessons.js --if-configured` to `node scripts/validate-lessons.js`. Run `npm test` and `npm run check-links` locally before pushing. This makes deletion of the manifest fail instead of silently disabling validation. Keep example fixtures in place because the regression tests use them.
- Copy the exemplar lesson and assignment materials if they fit the actual course. Add the lesson to the course sidebar and syllabus; do not overwrite the course sidebar with an example sidebar. The examples are not added to the root syllabus or navigation.

See [ACS HTTP fixture](examples/acs/lessons/http-status.md), [Transfotech template](templates/transfotech/LESSON_TEMPLATE.md), and [Transfotech exemplar](examples/transfotech/lessons/support-triage.md).

For Transfotech, use the recording-folder link in the syllabus (see [example syllabus](examples/transfotech/README.md)); replace its placeholder at the first class. No per-lesson recording gate. The existing ACS syllabus and workflows stay unchanged.

## Contract

The manifest schema is versioned. Its `profile` is `acs` or `transfotech`. `lessons` maps flat repo-relative lesson paths to a list of reviewed `officialUrls`; for Transfotech each entry also specifies `practiceMinutes`, `rubric`, and `grader`. The gate reads the actual lesson and sidebar, checks registered files and rejects missing files, unregistered lesson files, unknown profiles, invalid paths, and missing evidence. The report includes each check ID, pass/fail and evidence text. Any failed deterministic check exits 1. The production gate does not use a compensating numeric score.

The common profile checks canonical Markdown structure, goal, agenda, audience question/answer, activity naming, exact resources heading, final author details block, banned terms, unresolved standard template placeholders, exact sidebar links and the configured topic references. The Transfotech profile adds 110 instructional minutes plus a single 10-minute break, agreement between timed headings and agenda links, identifiable objectives, job context, guide, demo, three assignment tracks, submission, grading and progression. All objective IDs must map to positive-point rubric criteria totaling 100 and every criterion must appear in the lesson. The grader and rubric files must exist; the production gate does not execute arbitrary grader scripts or infer their behavior.

This is a canonical Markdown subset parser. Use plain inline Markdown links, standard fenced code, and separate-line details tags. It is not a general Markdown/HTML or accessibility parser. The link checker does not fetch external URLs or validate rendered Docsify anchors. The timing checks establish the declared budget, not the actual learner workload. Template placeholders, semantic objective alignment, source relevance, instructions hidden in other HTML, true differentiation and real project integration still need author review. A structural pass is not evidence of learning. Dani authorizes content pushes directly; there is no additional approval state.

## Human or Jev-assisted review (proposed rubric)

For each lesson and objective, return `pass`, `fail`, or `needs_evidence` with an exact excerpt and a corrective action. Do not infer evidence from a heading, a score, or a claimed assessment.

| Criterion | Pass evidence |
| --- | --- |
| Observable objective | A learner action, object, condition where needed, and an observable outcome. |
| Assessment alignment | The assignment requires that action and a real grader probe or clearly defined human check assesses it. |
| Job relevance | A plausible work request, stakeholder, artifact and reason for the outcome. |
| Instructional coherence | The guide and demonstration enable the assignment without requiring untaught knowledge. |
| Differentiation | Beginner scaffolding, reduced-hint intermediate route and advanced stretch preserve the same core completion bar. |
| Workload feasibility | Rehearsal or learner evidence supports the 110-minute plan and declared outside practice. |
| Progression | The artifact has a concrete use in a module project and a plausible relationship to the capstone; distinguish approved from proposed project choices. |
| Feedback quality | Each grader criterion tests the intended behavior and gives a specific next action; human-only judgments are separate. |

A Jev classifier can return an array of records with `criterion`, `objective_id` (or null), `verdict`, `evidence`, and `correction`. Supply the exact lesson, assignment, rubric and grader under review and the criteria above. Require `needs_evidence` when a rehearsal, recording, source review or curriculum decision is absent. Do not treat classifier confidence as measured student learning. Before relying on classifier results, calibrate on blinded positive/negative fixtures and compare against instructor labels; record version, inputs, output and disagreements. If Jev is unavailable, the same rubric is a human review checklist. See the proposed labels in [calibration fixtures](examples/transfotech/jev-calibration.json). No Jev result is claimed.

## Curriculum gate, not lesson gate

Run `npm run check-curriculum -- examples/transfotech/curriculum-plan.json` to validate an illustrative 24-week plan. The generic validator checks week coverage, phase ranges, project and rubric descriptions, progression, lab done bars and practice accounting. Institution-specific milestones and workload targets are advisory warnings, not universal rules. See [course-specific notes](examples/transfotech/COURSE_NOTES.md). The plan is not a finalized syllabus.

## Assessment safety

The [Docker runner](examples/transfotech/assignments/triage/README.md) and example grader use Node assertions on varied fictional ticket arrays and reports criterion-level JSON feedback. Students may run it on their own code; it is not a secure execution environment. Do not execute untrusted submissions on an instructor machine, with credentials, or in a privileged job. For summative use, keep authoritative grader and held-out tests outside student-controlled repositories, use a resource- and time-limited isolated environment without secrets or unnecessary network access, and separately assess code explanation and AI-use compliance. The public fixture tests are formative, not hidden evidence.
