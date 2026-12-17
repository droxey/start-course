# Normalize incoming support tickets

**GOAL:** Turn messy support requests into predictable records that a service desk can route safely.

## Agenda

| Stage | Minutes |
| --- | ---: |
| Ticket | 5 |
| Warm-up | 10 |
| Concepts | 20 |
| Live demonstration | 25 |
| Break | 10 |
| Guided practice | 20 |
| Independent assignment | 20 |
| Verification and handoff | 10 |

## Objectives

- O1: Given a valid request object, return a new object with a trimmed title and a lowercase priority from the allowed set, passing the trim and normalize checks.
- O2: Given missing, blank, invalid or non-string fields, return null without throwing, passing the blank, invalid and types checks.

## Job context

A service desk receives requests from a web form, email imports and coworkers. " HIGH " and "high" should enter the same queue. A blank title or unknown priority should not enter any queue. Your team needs one consistent intake rule before it can build the dashboard.

Prerequisites: basic JavaScript objects, strings, functions, conditionals and a working Node.js 22 terminal. If opening files or running a command is new, use the first ten minutes with the instructor or a partner: open the provided lab folder in the editor, open its terminal, and run `node --version`. A learner who has not practiced functions should use the starter and guided route rather than start from a blank file.

## Ticket

Create `normalizeTicket(input)` with this contract: accept an object whose title and priority are strings. Trim both strings, convert priority to lowercase, and accept only low, medium or high. Reject an empty title, unsupported priority, null, an array or a missing/non-string field by returning null. Return only title and priority in a new object; do not modify the input.

## Warm-up

Run `node --version`. In the Node REPL, type `" HIGH ".trim().toLowerCase()` and predict the output. Try the same operation on `null`; observe the error. Exit the REPL with `.exit`. Explain to a partner why a form field needs a type check first.

## Concepts

Show the difference between raw and normalized input, a string type check, an early return and an allowlist. Compare valid input with blank and unknown values. Explain why rejection is better than guessing the priority. The shared artifact is a pure function: the same input always produces the same result and the original stays intact.

> **ASK AUDIENCE:** If the form sends priority as a number, should we convert it into a string and send it to a queue?

<details>
<summary>Answer</summary>

No. The contract requires a string and one of three allowed values. Reject the request before routing it, rather than silently guessing its meaning.

</details>

## Live demonstration

Open a copy of the starter. In 25 minutes, implement the title and priority checks, show an invalid value causing a failure before type guards exist, add guards, then run the grader again. Use the sample requests below. Narrate why a field is rejected; do not paste an AI-generated solution. Save the recording after the session.

- 5m: Show the starter and one failing test.
- 8m: Build the valid-input path and verify whitespace and case normalization.
- 7m: Add rejection and type guards, rerun the grader and show the score change.
- 5m: Demonstrate a fresh input and explain why the original object is unchanged.

## Step-by-step guide

1. Open [starter.cjs](/examples/transfotech-intake/labs/ticket-intake/starter.cjs ':ignore') in the provided lab folder. Copy it to `submission.cjs` in that folder. Keep the export named `normalizeTicket`.
2. From the lab folder, run `node grade.cjs submission.cjs`. The starter intentionally fails valid-input checks. Each failed check includes a correction hint.
3. Before reading fields, use the null, object and array checks in the starter. Verify both fields have type string. Return null when either check fails.
4. Create two new local values: trim the title, and trim then lowercase the priority. Do not assign into the original input.
5. Return null when the trimmed title is empty or the priority is not in the allowlist `low`, `medium`, `high`. Otherwise return a new object containing the title and priority only.
6. Run `node grade.cjs submission.cjs` again. Fix one failing case at a time and rerun. Expect 100 core points and five passing checks.
7. Try one new ticket, e.g. title `" Reset VPN "`, priority `" Medium "`. Predict the result before running it. Change priority to `"urgent"`; expect null. Explain why the type guards run before string methods.

## Activity 1

Guided practice (20m). Use the starter and work through steps 1–5 with a partner. The instructor models how to read the first failure; each learner predicts the normalized result before running the next check. The done bar is a passing trim and normalize check, plus an explanation of one early return.

## Activity 2

Independent practice (20m). Use the assignment below. Change at least one input from the demonstration and rerun the grader. The goal is the same intake contract, not an unrelated extra feature.

## Assignment

Choose a route based on today's warm-up. All routes submit the same function, must pass the same five checks, and write a short explanation. In Phase 1, AI is a tutor: ask for explanations, not generated solutions; students must demonstrate their own reasoning.

### Beginner

Start with the provided starter. Follow the guide one step at a time, using the sample ticket with `" Password reset "` and `" HIGH "`. Record a prediction and actual output for an unknown priority. If blocked, read the grader's feedback and ask a partner to explain the failed check before editing.

### Core

Start from an empty file with `module.exports = { normalizeTicket };` and implement the shared contract without the scaffold. Use a new input, run all five checks, and explain one failure and its correction. The same done bar applies.

### Advanced

Complete the shared contract first. Optionally export `normalizeBatch(inputs)` returning `{ accepted, rejected }`, where `accepted` holds normalized tickets and `rejected` holds zero-based input indexes. Preserve order. Run `node grade.cjs submission.cjs --stretch` and explain the batch policy. Stretch feedback is separate; it cannot raise or lower the core grade.

## Deliverables

Submit `submission.cjs` and `reflection.md` through the course's approved submission channel when assigned. Include one prediction, one actual result, and one correction or justification in the reflection. Run the grader before submitting. In-class handoff (10m): verify the score, explain one rejection to a partner, and record which test guided the correction. Suggested outside-class practice (45–60m): repeat with two fresh inputs and add a test of your own. This is a proposed workload, separate from contact hours.

## Grading and feedback

[Core rubric](/examples/transfotech-intake/labs/ticket-intake/rubric.json ':ignore') and [grader](/examples/transfotech-intake/labs/ticket-intake/grade.cjs ':ignore') are provided. In the lab folder run `node grade.cjs submission.cjs` for JSON feedback; the command exits nonzero if any core check fails.

O1 is assessed by `trim` and `normalize`; O2 by `blank`, `invalid` and `types`. Each check is worth 20 points. The shared done bar is 100/100 for deterministic tests. A short instructor check of the reflection and a fresh-input explanation verifies understanding; do not infer understanding from a passing test suite alone. The optional stretch test is reported separately.

## Project progression

Proposed Phase 1 service-desk intake module: this function is the boundary for importing support tickets. A later lab stores accepted records in an array and generates queue counts; the module checkpoint assembles intake, filtering, summaries and tests. A later full-stack capstone may reuse the same validation contract at its API boundary. The module sequence and capstone domain are proposed, not approved.

## Recording

The recording will be posted after delivery in the approved course recording location. This example has not been taught or recorded yet.

## Additional Resources

- [MDN: String trim](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim)
- [MDN: String toLowerCase](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase)

<details>
<summary>For Curriculum Authors</summary>

## For Curriculum Authors

- Prepare Node 22, a starter copy and the reference implementation. Run the grader and test suite before class.
- Reserve a 10-minute break after the live demo. Avoid filling that break with teaching.
- Use the warm-up to select a route. Check an unseen case orally after practice. Do not require the optional batch extension to pass.
- After delivery, post the recording, update the manifest status and link, and run the delivery check. Review the proposed module checkpoint against the final syllabus.

</details>
