## ACS lesson plan bars

Standing bars for lesson Markdown live in [`agents/skills/acs-lesson-plan/SKILL.md`](agents/skills/acs-lesson-plan/SKILL.md):

- Sole template: copy `templates/LESSON_TEMPLATE.md` → `lessons/<topic>.md` — never author from Lesson2
- File naming: `topic_name.md` (never `LessonNN.md` as canonical content)
- Header: no Author / Session / Bars / Accuracy / MVP meta stack — open with `# Title` → `GOAL:` → agenda
- H1 is topic + optional day only — never a course code
- Additional Resources: heading is exactly `## Additional Resources` — topic sources only; never pedagogy / how-to-teach links; never rename or add parentheticals (“official first” is link order inside the section)
- Author directives: `## For Curriculum Authors` at the bottom after Additional Resources, contents in `<details>` (`### In Class` / facilitator / Expert follow-ups — never header or mid-body)
- Activity labels: `Activity 1` / `Activity 2` (never Hands-on); labs stay `Lab 1` / `Lab 2` — never Roman (`Lab I`)
- TT pulses: `> **💬 ASK AUDIENCE:** <question ≤60s>` plus `<details><summary>Answer</summary>` — never open-body Question/Expected paragraphs
- Voice: on-the-job / builder; `GOAL:`; `PROTIP:` / `BE AWARE:` callouts (never hire-bar; never “rookie tip/trap”)
- Never write `jobsim`, `JOBSIM`, or `job simulator`
- Never cite skill names in lesson Markdown
- TT: 30–40m with 3–4 mid-talk 💬 ASK AUDIENCE pulse checks
- Never put the word ADHD (or other diagnosis labels) in a lesson file
- Course-level ops → setup.md; lesson-level instructor notes → lesson template author details only; never put skill names in `lessons/*.md`
