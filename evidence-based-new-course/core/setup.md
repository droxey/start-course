# Course setup

Set up a new course from this pack.
This file is for the instructor and agents.
It is not a syllabus page.
Do not link it from the sidebar.

Agent rules are in [AGENTS.md](AGENTS.md).
Hard rules and defaults are in the [pack index](../README.md).

## Copy files as needed

The pack stays in `start-course`.

1. Create the new course repo.
2. Copy only the files the course needs.
3. Keep the samples in `start-course` unless the course needs a copy.
4. Keep filled instructor files private.
5. Fix relative links in the copies.
6. Run the link check before you publish.

In this pack, the syllabus is `core/syllabus.md`.
In a course repo, it may become the root `README.md`.
Update its links when you move it.

## Replace the placeholders

Search for `COURSE_`, `DATE_`, `_URL`, `REPO_NAME`, `GITHUB_ORG`, `CONCEPT_`, `LESSON_TITLE`, `EXIT_`, and `_PLACE`.
Run `npm run check-links`. It lists every token it still finds.
Replace every token or delete the row that holds it.

| Token | Where | What goes there |
| --- | --- | --- |
| `COURSE_TITLE` | Syllabus heading and site title | Full course title |
| `COURSE_NAME` | Site sidebar name | Short course name |
| `COURSE_DESCRIPTION` | Syllabus and site description | One plain paragraph |
| `COURSE_WHY` | Syllabus | Why the work matters |
| `COURSE_INSTRUCTOR` | Syllabus and site author | Instructor name |
| `INSTRUCTOR_EMAIL` | Syllabus | Course contact email |
| `COURSE_KEYWORDS` | Site keywords | Topic words |
| `COURSE_DELIVERY` | Syllabus | Online or in person |
| `COURSE_WEEKS` | Syllabus | Number of weeks |
| `COURSE_SESSIONS` | Syllabus | Number of sessions |
| `COURSE_CREDITS` | Syllabus | Credit line for this course |
| `COURSE_OUTCOME_1` to `COURSE_OUTCOME_4` | Syllabus | One action outcome each |
| `COURSE_START` and `COURSE_END` | Syllabus | Term dates |
| `COURSE_MEETING_DAYS` and `COURSE_MEETING_TIME` | Syllabus | Days, time, and time zone |
| `PREREQUISITE_1` and `PREREQUISITE_2` | Syllabus | Real prerequisite names |
| `DATE_*` and `HOLIDAY_NAME` | Syllabus schedule | Real session dates |
| `LESSON_TITLE` | Lesson heading and schedule | Topic name |
| `CONCEPT_1` to `CONCEPT_3` | Lesson template | Terms for that lesson |
| `ACTIVITY_AI_ALLOWED` | Lesson template | The activity where AI use is allowed |
| `EXIT_PROMPT` and `EXIT_SUBMISSION_PLACE` | Lesson template | The exit prompt and where answers go |
| `BEFORE_NEXT_SESSION`, `SUBMISSION_PLACE`, and `FIRST_STUCK_STEP` | Lesson template | Wrap up: work due, where it goes, first step when stuck |
| `TUTORIAL_NAME` and `TUTORIAL_WHY` | Syllabus | Tutorial name and reason |
| `SUBMISSION_SYSTEM` and `SUBMISSION_URL` | Syllabus | Where work goes |
| `RETRY_WINDOW` | Syllabus | Days a student has for a retry |
| `RECORDINGS_URL` and `RECORDING_DEADLINE` | Syllabus | Where and when recordings land |
| `GITHUB_ORG` and `REPO_NAME` | Site config | Real org and repo names |

Do not invent a date, link, or credit line.
Leave the token in place until you know the fact.
Do not publish a page with tokens still in it.

### Placeholder checklist

- [ ] Course title, name, description, why, instructor, and email are filled.
- [ ] Delivery, weeks, sessions, credits, outcomes, and prerequisites are filled.
- [ ] Start, end, meeting days, meeting time, session dates, and holidays are real.
- [ ] Lesson titles, concepts, tutorial, and retry window are filled.
- [ ] Submission place, system, URL, recordings, GitHub org, and repo are real.
- [ ] A final token search finds no token on a page students will see.

## Lock the course choices

1. Read the defaults in the [pack index](../README.md).
2. Keep each default or record an opt out with a reason.
3. Set the retry window for the course.
4. Set the course process floor, if the course uses one. The sample uses 5 commits per person.
5. Name the target knowledge for each graded project.
6. Write the AI boundary on each assignment.
7. Add the choices to [DECISIONS.md](DECISIONS.md).

## Lessons

Copy the [lesson template](../templates/LESSON_TEMPLATE.md) for each lesson.
Name the file for its topic.
Keep instructor notes in the bottom details block only.
That block comes after `## Additional Resources`.
The resources heading keeps that exact spelling.
List official docs first in that section.
Link the lesson in the sidebar after the file exists.

Run every command in a lesson before class.
Mark a command for a check if you cannot run it yet.
Do not present an untested command as tested.

## Private tracking

Keep progress in a private spreadsheet only.
Put no student names or grades in the repo.
Break each report out by section or cohort.
Break it out by assignment and milestone too.
Never use pooled totals alone.

Daily instructor use is one private tracker and one audit page.
The [instructor pack](../instructor-pack/README.md) holds the blank tracker.
Copy it to a private place before you fill it.
Evidence notes and the pilot sheet are optional reference.
Make no causal claim without a fair comparison.

## Preview and publish

Use the preview command the course repo already provides.
In the starter repo, that command is below.

```bash
npm install
npm run serve
npm run check-links
```

Open the local site and click every sidebar link.
Check the syllabus on a phone width too.
Publish only after the instructor approves the course facts.

## Launch check

- [ ] Every placeholder is replaced or its row is gone.
- [ ] The schedule shows real dates and topics.
- [ ] Each opt out has a stated reason.
- [ ] Each assignment states its AI boundary.
- [ ] Each graded project has an individual demo row.
- [ ] Each rubric names target knowledge and visible evidence.
- [ ] The retry window is on the syllabus.
- [ ] No student data is in the repo.
- [ ] Every link opens a file on disk.
