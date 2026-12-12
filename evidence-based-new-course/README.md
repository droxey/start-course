# Evidence based new course pack

Use this pack to start a new course.
Do not use it to change a live course.
Do not change the original template files to adopt it.

The pack stays in `start-course`.
Copy only the files you need into the new course repo.
Then replace every placeholder in those copies.
Keep student data out of the course repo.

## The idea in one page

A working product shows that a team shipped something.
It does not prove what each person learned.
So this pack grades the product and the person in separate rows.

Each graded project has a short individual demo.
Each rubric names the target knowledge.
Each assignment states the AI boundary in plain words.
Activity counts can set a floor.
Activity counts never stand in for learning.

Students get the rules and the reasons.
Daily instructor use is one private tracker and one audit page.
Evidence notes and the pilot sheet are optional reference.

## Hard rules

A course may not opt out of a hard rule.

1. Use this pack for new courses only. Leave live courses and originals alone.
2. Give every graded project an individual demo. Grade the demo in its own row.
3. Keep the demo at 5 to 7 minutes. Demos are live by default. Use a recorded, written, or other format when access or schedule needs it. Ask for one small current change. Ask one short delayed question when the delayed default applies.
4. Never treat commits, chat, attendance, or AI output alone as learning.
5. A course may set and grade a minimum process floor. The sample uses 5 commits per person. More commits do not mean more learning.
6. Never let an unvalidated LLM or Jev percentage or label decide a grade. The same ban covers grouping and intervention.
7. Validate an automated scorer and repeat its runs before you trust it. Report learning as demonstrated, partial, or not yet.
8. State the AI boundary on every assignment. Name allowed AI use, required disclosure, and unaided work.
9. Report instructor progress by section or cohort, assignment, and milestone. Never report pooled totals alone.
10. Separate functional correctness from target knowledge in every graded rubric. Product quality also gets its own row or rows.
11. Passing tests alone never earn a target knowledge row. The row needs named knowledge and visible evidence.
12. Keep progress tracking in a private spreadsheet only. Put no student data in the course repo.

## Defaults

A course may opt out of a default.
The course must state the reason first.
See the opt out method below.

| Default | What it means |
| --- | --- |
| Lesson exit | Each lesson ends with 5 minutes of individual exit evidence. |
| Peer uptake | Each team project has one peer uptake artifact. It names a peer idea, what the team tested, and what changed. If nothing changed, it says why the team rejected the idea. Message counts do not count. |
| Delayed transfer | The next individual demo includes one delayed item 1 to 2 weeks later. |
| Repair and retry | A partial or not yet result gets one targeted repair and one changed retry. The course sets the window. The retry can recover the demo row. |
| AI boundary | Disclosed AI may support team building and repair. Students write one short AI log per milestone, plus one rejected suggestion. They do not log each use. Exit evidence, demos, delayed transfer, and retries stay unaided. An assignment may tighten this default. |
| Instructor pack | Daily use is one private tracker and one audit page. Evidence notes stay optional reference. Students do not need the pack. |
| Pilot sheet | Optional reference only. The instructor may track delayed results, late work, retries, and scoring time. Make no causal claim without a fair comparison. |

## How to opt out

1. Write one short entry. Name the default, the reason, and what replaces it.
2. Say that nothing replaces it when that is the choice.
3. Keep the entry in [the opt out log](instructor-pack/opt-out-log.md) or the course [DECISIONS.md](core/DECISIONS.md). Pick one place.
4. Tell students the rule that applies to them. Put that rule in the syllabus or the assignment.

An opt out never removes a hard rule.
An assignment may tighten the AI default.
An assignment may not hide its AI boundary.

## Access and makeups

Keep the same target knowledge for every student.
Demos are live by default.
Use a recorded, written, or other format when access or schedule needs it.
Adjust the time or window when a student needs it.
Approved accommodations apply.
A missed demo gets a changed makeup task.
Do not reuse the exact missed task.

## File map

### Core

- [Syllabus](core/syllabus.md). The student facing course page.
- [AGENTS.md](core/AGENTS.md). Working rules for agents in the new course repo.
- [DECISIONS.md](core/DECISIONS.md). The dated course decision log.
- [Setup](core/setup.md). Placeholders, preview, and launch checks.
- [Sidebar](core/_sidebar.md). The starting navigation.

### Templates and samples

- [Lesson template](templates/LESSON_TEMPLATE.md). Copy this file for each new lesson.
- [Vibe coding hackathon](templates/hackathon_vibe_coding.md). An event template with a graded course note.
- [Sample lesson](lessons/sample_lesson.md). A filled agentic coding lesson.
- [Sample project](assignments/sample_project.md). A filled team project for a new course.
- [Sample rubric](assignments/sample_rubric.md). The complete rubric for the sample project.

### Examples

- [Examples](examples/README.md). Filled examples for a new course.
- [Example course outline](examples/example-course-outline.md). A 4 week map and a 24 week map for agentic coding and AI software engineering.
- [ACS easy, stack undo](examples/acs-stack-undo.md). [ACS medium, LRU cache](examples/acs-example.md). [ACS hard, graph search](examples/acs-graph-search.md). Same project shape, three levels.

### Rubrics

- [Rubric index](rubrics/README.md)
- [Code review](rubrics/code_review_rubric.md)
- [Coding challenges](rubrics/coding_challenge_rubrics.md)
- [Hackathon](rubrics/hackathon_rubric.md)
- [Instructor hiring](rubrics/instructor_hiring_rubric.md)
- [Internship and job readiness](rubrics/internship_job_readiness_rubric.md)
- [Presentation and public speaking](rubrics/presentation_public_speaking_rubric.md)
- [Project rubric template](rubrics/project_rubric_template.md)
- [Word Jumble example](rubrics/word_jumble_rubric_example.md)
- [Writing and blog post](rubrics/writing_blog_post_rubric.md)

### Optional instructor pack

- [Instructor pack](instructor-pack/README.md)
- [Evidence notes](instructor-pack/evidence-notes.md)
- [Audit checklist](instructor-pack/audit-checklist.md)
- [Opt out log](instructor-pack/opt-out-log.md)
- [Progress tracker template](instructor-pack/progress-tracker-template.csv)
- [Pilot sheet template](instructor-pack/pilot-sheet-template.csv)

Keep a filled tracker outside the course repo.
The templates in this pack hold no student data.

## Start a new course

1. Leave the pack in `start-course`. Copy only the files the new course needs.
2. Follow [setup](core/setup.md) and replace every placeholder.
3. Pick the rubrics the course needs.
4. Record each opt out and its reason.
5. Write the first lesson from the lesson template.
6. Write the first project with its rubric beside it.
7. Check every link before you publish.
