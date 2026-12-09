# Grade one project across several objectives

Use the [assessment template](assessment-template.md) to design a project for your course. This worked example uses one shift-handoff report to assess three things: selecting the right records, producing a usable report, and verifying a change. The first two objectives run through the same command the operator uses. The third uses a short prediction and an observed result from the same project.

## The ticket

The support lead needs a list of open tickets at shift change. Given a JSON file containing an array of records with string fields `id` and `status`, print the IDs whose status is exactly `open`, one per line, in input order. When none qualify, print nothing. Assume valid input and unique IDs. The operator runs `python3 handoff.py tickets.json`.

## Walkthrough and live demo

1. Open [tickets.json](tickets.json). Predict which IDs the next shift should receive. The second record is closed.
2. Read the input file, parse its JSON array, and visit the records in order. Print the ID for each open record. The [reference implementation](handoff.py) shows a complete version for the instructor demo.
3. Run `python3 handoff.py tickets.json`. Expect two lines, first `T-14`, then `T-03`. A sorted report would put the wrong ticket first.
4. Run `python3 -m unittest -v test_handoff` from this folder. Each test name identifies an acceptance criterion. Read the expected and actual output when a check fails, change the implementation, then rerun.

## Your assignment

Deliver your own `handoff.py` and a short `verification.md` together in one submission. Use the command and input contract from the ticket. You may use the demo as a reference. For a guided start, mark each example record “include” or “skip” before writing the loop. For a stretch, add a regression test for a mistake you actually made.

For the verification note, take one of your own input files and change one ticket from closed to open. Include the before and after inputs or a readable diff. Before running the changed input, predict the exact output in order and explain where the changed ticket should appear. Run the same command and paste the observed output. If it differs, identify the discrepancy and repeat after your fix.

## Instructor grading map

| Objective | Where learners practice | Evidence in the final submission | Decision and feedback |
| --- | --- | --- | --- |
| O1. Select records by a stated rule | Steps 1–3, then implement the ticket | Run the submitted command on a mixed fixture with fresh IDs and on input with no open tickets | Both O1 tests must pass. A failure shows an omission, an unwanted ID, or output for an empty result. Revisit the status condition. |
| O2. Deliver the report in the operator’s format and order | Steps 2–4, then use the same command on a new input | Run the submitted command with multiple open IDs in deliberately unsorted order | The O2 test compares stdout exactly. If the IDs are correct, check ordering, separators, and extra output. |
| O3. Verify and explain the effect of one input change | Predict in step 1 and compare in step 3, then repeat with a new case | Read the input change, prediction, explanation and observed output in verification.md. Replay the changed case. | Mark demonstrated when the single change is identifiable, the predicted placement follows the rule, and the reported final result agrees with the replay. Return the specific missing or conflicting evidence for revision. |

Report each required objective as **demonstrated**, **revise**, or **missing evidence**. This example is complete when all three are demonstrated. A runtime failure may affect several tests: report the command error first and reassess after repair. The automated result covers O1 and O2. The instructor records O3 after reviewing the note.

To grade a different submission, keep the instructor tests in this folder and run:

~~~sh
HANDOFF_SUBMISSION=/path/to/submission/handoff.py python3 -m unittest -v test_handoff
~~~

For a Docker run of the included example:

~~~sh
docker run --rm --network none -v "$PWD:/work:ro" -w /work python:3.12-slim python -B -m unittest -v test_handoff
~~~

## Design reference

The Tweet Generator tutorial builds one application in stages. Its separate test suite exercises specific behaviors such as histogram frequencies, weighted sampling and data-structure operations. Its performance-analysis chapter also asks learners to benchmark and explain complexity. This example adapts the relationship between instruction, project and evidence using an original ticket, fixtures, rubric and tests.

[Tweet Generator tutorial](https://tech-at-du.github.io/Tweet-Generator/) · [Test suite](https://github.com/Tech-at-DU/Tweet-Generator-Tests) · [Historical grading runner](https://github.com/Tech-at-DU/Tweet-Generator-Autograder)
