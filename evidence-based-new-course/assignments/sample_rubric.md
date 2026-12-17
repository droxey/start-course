# Sample rubric. Link cleaner with a coding agent

This rubric grades the [sample project](sample_project.md).
The shared rubric rules live once in the [rubric index](../rubrics/README.md).
Read them there.
This page holds only the rows for this project.

## Product rows. Team evidence

| Row | Demonstrated | Partial | Not yet |
| --- | --- | --- | --- |
| Functional correctness | All seven product rules work on the sample input. The test command passes from a clean clone. | Five or six rules work. Or tests pass only on a team machine. | Four or fewer rules work. Or the tool does not run. |
| Error handling | A missing file gives a clear error and a nonzero exit. Rows with no URL drop without a crash. | One of the two cases works. | The tool crashes with a raw traceback on both cases. |
| Product quality | The README run command works as written. Output sorts and counts as specified. Sample data is made up. | The tool works but the README or output needs guesswork. | A new user cannot run the tool from the README. |
| Tickets and disclosure | `TICKETS.md` holds at least 3 scoped tickets with checks and non goals. `AI_LOG.md` holds one short log per milestone, with tool, ticket, and kept or changed work. One rejected suggestion has a reason. | Tickets or log exist with named gaps. | Tickets or disclosure are missing. |
| Peer uptake | `PEER_UPTAKE.md` names a peer idea, the test, and the change. A rejected idea shows the test and the reason. | The idea is named but the test or result is thin. | No artifact, or only message counts. |

## Process floor. Individual evidence

| Row | Demonstrated | Partial | Not yet |
| --- | --- | --- | --- |
| Commit floor | The student has at least 5 commits across the milestones. | The student has 5 commits in one late burst, or 3 to 4 commits across milestones. | The student has 2 or fewer commits. |

This sample sets the floor at 5 commits per person.
A course may set a different floor.

## Target knowledge rows. Individual evidence

| Row | Named knowledge and visible evidence | Partial | Not yet |
| --- | --- | --- | --- |
| Scoping | The student explains one ticket scope, its non goals, and its checks. The student names what the agent was told to leave alone. | The student describes the ticket but cannot defend a non goal or check. | The student cannot explain the ticket. |
| Diff review | The student maps diff hunks to checks and names one agent assumption. | The student reads the diff but misses the assumption or a hunk. | The student cannot say what changed. |
| Edge case testing | The student shows one edge test, states the expected output first, and runs it. | The test exists but the expected output is shaky. | No edge test the student can explain. |
| Data trace | The student traces one row from input to output or to a drop, with the rule that acted. | The trace skips a rule or needs heavy prompting. | The student cannot follow a row. |
| Failure modes | The student names one failure mode and shows the guard or test that covers it. | The failure is real but the guard is vague. | No failure mode named. |

## Individual demo row

Demos are live by default.
A recorded, written, or other format may fit an access or schedule need.
The student may read the team code and tests.

| Row | Demonstrated | Partial | Not yet |
| --- | --- | --- | --- |
| Individual demo | The student states a plan, makes the small current change, and runs the tests. The delayed question answer is correct when one applies. | The change works with prompting, or tests stay unrun, or the delayed answer is half right. | The change does not work, or the student cannot start without help. |

A missed demo gets a changed makeup task with the same target knowledge.

## Delayed transfer

Grade the delayed item from this project inside the next demo row.

## Passing

A student passes when no row reads not yet after the retry window.
The instructor may set a stricter course bar in the syllabus.
State that bar before the project starts.
