# Sample project. Ship a link cleaner with a coding agent

Hey y'all. This is a filled sample for a new agentic coding course.
It is not a live course assignment.
The lesson before it is the [sample lesson](../lessons/sample_lesson.md).
The grading rows are in the [sample rubric](sample_rubric.md).

## Description

Your team will build a small command line tool.
The tool cleans a CSV file of saved links.
A coding agent will write much of the code.
Your team owns the tickets, the checks, and the diffs.

### Why this assignment?

Agents make code cheap.
Judgment stays expensive.
So yes, the link cleaner is tiny. That's on purpose.
I'm grading your judgment here.
You will scope work, test claims, and review changes you did not type.

## The product

The tool reads a CSV file with `title`, `url`, and `tag` columns.
It writes a clean CSV file and a short report.

Your tool must do the work below.

1. Trim spaces from every field.
2. Drop rows with no URL.
3. Remove exact duplicate URLs and keep the first row.
4. Lowercase tags.
5. Sort rows by tag, then by title.
6. Print counts for rows read, rows kept, and rows dropped.
7. Exit with a clear error if the input file is missing.

Use Python 3 and the standard library only.
Include a sample input file with at least 10 rows.
Use made up links only.
Put no personal data in the repo.

One command must run the tool from a clean clone.
State that command in your README.
One command must run the tests.
Use `python3 -m unittest -v` unless your instructor says otherwise.

## Target knowledge

Each person must show the knowledge below.
The team product alone does not show it.

1. Scope a ticket with non goals and acceptance checks.
2. Read an agent diff and map each hunk to a check.
3. Write a test for an edge case and explain the expected output.
4. Trace data from input row to output row.
5. Name one failure mode and the guard that covers it.

## Milestones

Your instructor sets the dates.
Do not skip a milestone because the agent finished early.

| Milestone | Your team hands in |
| --- | --- |
| 1. Tickets | `TICKETS.md` with at least 3 scoped tickets. Each ticket has checks and non goals. |
| 2. First slice | The tool reads the CSV and prints counts. Tests cover a missing file and an empty URL. |
| 3. Peer uptake | One artifact from another team idea. See the peer uptake section. |
| 4. Full tool | All seven product rules work. README shows the run command and test command. |
| 5. Demos | Each person gives an individual demo. See the demo section. |

## Process floor

This sample asks for at least 5 commits per person.
Your course may set a different floor.
Commits should land across the milestones.
The floor shows that work happened over time.
More commits do not mean more learning.
Commit counts alone earn no target knowledge row.

## AI boundary

Read this section before you start.

Allowed with disclosure:

- A coding agent may draft code from your tickets.
- AI may suggest tests, names, and README text.
- AI may help you repair a failing check.

Disclosure:

- Keep `AI_LOG.md` in the repo.
- Write one short log per milestone. Name the tool, the ticket, and what you kept or changed.
- Add one rejected suggestion and say why you rejected it.
- You don't need to log every prompt or each AI use.

Unaided:

- Your individual demo stays unaided.
- The delayed question stays unaided.
- A retry stays unaided.
- Unaided means no AI tool and no teammate help.

Your instructor may tighten this boundary in writing.
Nobody may loosen it in chat.

## Peer uptake

Trade a review with another team at Milestone 3.
Your team hands in one peer uptake artifact.
Put it in `PEER_UPTAKE.md`.

1. Name the peer idea in one or two sentences.
2. Say what you tested.
3. Show what changed in code, tests, or scope.
4. If you rejected the idea, say why and show the test.

Message counts do not count.
One tested idea beats twenty comments.

## Individual demo

Each person demos alone for 5 to 7 minutes.
Demos are live by default.
Talk to me if access or your schedule needs a recorded, written, or other format.
The target stays the same either way.
The demo has its own graded row.
Bring the team repo at the submitted commit.

You will do two things.

1. Make one small current change the instructor names. One example is a flag that filters by tag.
2. Answer one short delayed question from earlier work, when this is not the first demo.

You may read your own code and tests during the demo.
Use no AI tool and no teammate help.
Say your plan out loud before you type.
Run the tests before you call the change done.

## Delayed transfer

The next project demo holds one delayed item from this project.
It lands 1 to 2 weeks later.
Expect a small changed case, not the same task.
One example is a duplicate rule for URLs that differ only by a trailing slash.

## Repair and retry

A partial or not yet result gets one targeted repair.
The instructor names the one row to repair first.
Then you get one changed retry in the course window.
The syllabus states the window.
The retry task differs from the first task.
The retry can recover the demo row.
Disclosed AI may help with repair study.
The retry itself stays unaided.

## Access and makeups

The target knowledge stays the same for every student.
We can adjust the time, format, or window.
Approved accommodations apply.
If you miss your demo, you'll get a changed makeup task.
It checks the same target knowledge.
Tell me as early as you can.

## Deliverable

Submit the repo link in the place your instructor names.
The repo must hold the items below.

- Tool code and tests
- Sample input with made up links
- `README.md` with the run and test commands
- `TICKETS.md`
- `AI_LOG.md`
- `PEER_UPTAKE.md`

## Assessing the assignment

Use the [sample rubric](sample_rubric.md).
Product rows and target rows stay separate.
Passing tests alone never earn a target row.
