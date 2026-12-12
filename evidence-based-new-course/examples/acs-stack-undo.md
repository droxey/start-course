# ACS example, easy. Data structures, stack undo and redo

Hey y'all. This is the easy ACS example for a new course. It does not describe a live course. It carries no live dates, rosters, or grades.

The shape matches the medium and hard examples. Trace first. Build in milestones. Grade product, target knowledge, and demo in separate rows. Here you use that shape for one structure and clear state changes.

You type `cat`. You undo once. You type `r`.

Predict it before you code. What text do you see? Can you redo?

You see `car`. Redo is gone. A new edit clears the redo stack.

## What you build

Your team builds a small text editor core in Python 3. Use the standard library only.

1. `type_text(text)` adds text and clears redo.
2. `delete(count)` removes up to that many characters.
3. `undo()` reverses the last edit. It does nothing when undo is empty.
4. `redo()` reapplies the last undone edit. It does nothing when redo is empty.
5. `text()` returns the current text.
6. One command runs the tests from a clean clone: `python3 -m unittest -v`.

Use two stacks that you build and name. Do not hide history in a library undo tool.

## Target knowledge

Each person shows this knowledge. The team repo alone does not show it.

1. Trace both stacks after an edit, undo, and new edit.
2. Say why a new edit clears redo.
3. State the invariant. Each edit sits in one stack at a time.
4. Explain the cost. Push and pop take O(1) time, apart from text size.
5. Name one edge case and its test. Empty undo is a good place to look.

## Correctness stays separate

| Row | Evidence |
| --- | --- |
| Correctness | The editor meets the six product rules. Tests pass from a clean clone. |
| Target knowledge | You trace both stacks, state the invariant, and explain the cost. |
| Individual demo | You make one small change and answer one delayed question, unaided. |

Passing tests can earn the correctness row. Passing tests alone never earn the target row.

Rows use demonstrated, partial, or not yet. No unvalidated model label decides a grade, a group, or an intervention.

## Exit evidence

The lesson ends with 5 minutes of exit evidence. Work alone, with no AI tool and no teammate help.

You type `hi`. You type `!`. You undo. You type `?`.

1. What text do you see?
2. What sits in each stack?
3. Why can redo do nothing here?

Three short answers. A wrong trace helps me plan the next repair.

## Milestones

Your instructor sets the dates.

| Milestone | Your team hands in |
| --- | --- |
| 1. Trace first | A hand trace of the `cat` case. No editor code yet. |
| 2. First slice | Type, delete, and undo work. Tests cover empty undo. |
| 3. Peer uptake | One tested idea from another team. |
| 4. Full editor | Redo works. A new edit clears redo. README shows the test command. |
| 5. Demos | Each person gives an individual demo. |

The sample process floor is five commits per person, spread across the milestones. More commits do not mean more learning. Commits, chat, hours, and AI output never count alone.

## AI boundary

Allowed with disclosure:

- AI may draft code, tests, and README text for team building.
- AI may help you repair a failing check.
- AI may quiz you on traces while you study.

Disclosure:

- Keep one short AI log per milestone in `AI_LOG.md`.
- Name the tool, what you asked for, and what you kept or changed.
- Name one suggestion you rejected and say why.

Unaided:

- Exit evidence, your demo, the delayed question, and any retry stay unaided.
- Unaided means no AI tool and no teammate help.

Your instructor may tighten this boundary in writing before work starts.

## Peer uptake

Trade a review with another team at milestone 3. Hand in one artifact in `PEER_UPTAKE.md`.

1. Name the peer idea in one or two sentences.
2. Say what you tested.
3. Show what changed in code or tests.
4. If you rejected the idea, show the test and say why.

Message count earns no row.

## Individual demo and delayed question

Each person demos alone for 5 to 7 minutes. Demos run live by default, with another format when needed. Bring the team repo at the submitted commit.

1. Make one small current change your instructor names. One example is `can_undo()`.
2. Answer one short delayed question from work 1 to 2 weeks back. Expect a changed case.

Say your plan before you type. Run the tests before you call it done.

The next project demo holds one delayed item from this editor, 1 to 2 weeks later.

## Repair and retry

Partial or not yet gets one targeted repair. Your instructor names the one row to repair first.

Then you get one changed retry in the course window. The retry differs from the first task. It stays unaided. It can recover the demo row. Disclosed AI may help with repair study.

## Access

The target knowledge stays the same for everyone. We can adjust the time, format, or window. Approved accommodations apply. If you miss your demo, you get a changed makeup task.

## For the instructor

Students get the plain rules above. Citations, limits, and audit steps stay in the instructor pack.

Report progress by section or cohort, assignment, and milestone. Pooled totals never stand alone. Real tracking lives in a private spreadsheet only, with no student data in the course repo. Make no causal claim without a fair comparison.
