# Integrate SmallDocs into Start Course

Work in the `droxey/start-course` repository to evaluate and integrate [SmallDocs](https://github.com/espressoplease/smalldocs) as an optional presentation renderer for technical curricula.

The goal is to produce exceptionally clean, boring, consistent, readable instructional slides without introducing unnecessary complexity or compromising instructional quality.

## 1. Inspect the existing project

- Read the repository's instructions, architecture, lesson templates, presentation tooling, and quality gates.
- Preserve existing Reveal.js support and backward compatibility.
- Review the existing Guilds.run presentation and the SmallDocs pilot artifacts from our previous conversation.
- Read the official SmallDocs documentation, including its agent skill, templates, CLI, export capabilities, and licensing restrictions.

## 2. Establish a reusable presentation design system

Create a deliberately restrictive, curriculum-agnostic presentation theme:

- White backgrounds and near-black text.
- One restrained accent color.
- Inter typography and readable monospace code.
- Generous whitespace and consistent visual hierarchy.
- One primary concept per slide.
- Minimal, meaningful diagrams using Mermaid where appropriate.
- No decorative illustrations, gradients, unnecessary icons, animations, or generic AI-generated design elements.
- Accessible contrast, readable projected text, and consistent spacing.

Use Impeccable and Unslop where applicable. Simplicity is a design requirement, not an absence of design.

## 3. Integrate SmallDocs

- Install and pin a verified SmallDocs version.
- Keep standard Markdown as the canonical instructional source.
- Implement a repeatable presentation build workflow.
- Support native presentation, PDF export, and PowerPoint export where supported.
- Preserve instructor notes separately from student-facing content.
- Document installation, authoring, rendering, exporting, and troubleshooting.
- Add SmallDocs-specific agent instructions and reusable templates without duplicating existing repository guidance.
- Avoid unnecessary dependencies, infrastructure, and abstraction.

## 4. Use Guilds.run as the reference implementation

Convert our existing eight-slide Guilds.run lesson into a working SmallDocs presentation.

Preserve its learning objectives, instructor narration, practical assignment, automated grading criteria, and instructional sequence.

Use the existing Reveal.js presentation as the baseline. Do not rewrite the lesson simply to make the candidate score better.

Render and inspect both presentations. Verify code readability, layout consistency, clipping, overflow, diagram legibility, and export fidelity.

## 5. Mandatory Jev comparative evaluation

**Jev evaluation is a required acceptance gate, not an optional recommendation.**

Use Jev through the TypeSafe API or Jev Playground. Retrieve the API credential from the authorized secret manager. Never commit credentials or private secret-manager references.

Evaluate the original Reveal.js presentation and the actual rendered SmallDocs presentation using identical evaluation criteria, model versions, and scoring scales.

| Metric | Weight |
|---|---:|
| Concept clarity | 20% |
| Cognitive load | 15% |
| Actionability | 15% |
| Visual hierarchy and readability | 20% |
| Assessment fidelity | 15% |
| Active learning and feedback | 15% |

Score each metric from 0 to 4 using explicit scoring anchors. Higher scores must consistently represent better outcomes, including lower unnecessary cognitive load.

Also evaluate:

- Visual consistency
- Typography and code legibility
- Information density
- Instructional completeness
- Beginner accessibility
- Visual distraction
- Maintainability
- Authoring complexity
- Export fidelity

Use multiple paired evaluation runs with randomized presentation order to reduce evaluation bias. Where Jev supports visual inputs, evaluate actual rendered slides rather than relying solely on Markdown. Otherwise, clearly distinguish Jev's text-based evaluation from independent visual inspection.

For each metric, report the baseline score, candidate score, delta, confidence, supporting evidence, and any disagreement between evaluation runs.

Include an independent review to challenge Jev's conclusions.

Do not fabricate scores, substitute another evaluator for Jev, or silently skip this requirement. If Jev is unavailable, investigate the connection and report the blocker. Do not mark the integration as accepted until the Jev comparison succeeds.

## 6. Establish acceptance criteria

Use the following proposed thresholds:

- Weighted Jev score improves by at least 10 percentage points.
- Visual hierarchy and readability improve.
- Unnecessary cognitive load decreases.
- No regression in instructional accuracy, assessment fidelity, or learner independence.
- All original grading criteria remain intact.
- No unintended clipping or overflow.
- Native SmallDocs rendering succeeds.
- Supported exports are verified.
- Existing Reveal.js lessons continue to work.
- Another lesson can use the template without introducing custom presentation infrastructure.

Treat small score differences with low confidence as inconclusive rather than evidence of improvement.

## 7. Prevent overengineering

Start Course must remain reusable across different courses, institutions, subjects, audiences, and instructional durations.

Do not hardcode organization-specific requirements into the general presentation system.

Presentation tooling must support, rather than replace, the established instructional model:

1. Written step-by-step guide.
2. Live demonstration.
3. Practical assignment.
4. Automated grading and feedback.
5. Cumulative project progression.

## 8. Deliverables

Produce:

- SmallDocs integration and reusable theme.
- Reference Guilds.run presentation.
- Native rendered presentation and supported exports.
- Side-by-side visual comparison.
- Machine-readable Jev evaluation results.
- Before-and-after metrics table with scores, deltas, confidence, and evidence.
- Regression tests and build verification.
- Updated documentation and agent instructions.
- A concise decision report recommending adoption, revision, or rejection.

Save evaluation evidence in the repository so future presentation changes can be compared against the same baseline.

Implement the changes on a dedicated branch and create a pull request. Clearly identify any unverified functionality, unresolved blockers, licensing concerns, or decisions requiring my approval.

**SmallDocs should become the default presentation renderer only if the evidence demonstrates that it produces cleaner, more understandable instructional materials without sacrificing teaching effectiveness.**
