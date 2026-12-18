# Prioritize a support queue with JavaScript

**GOAL:** Ship a function that turns open support tickets into an ordered worklist so urgent requests reach the right person first.

## Agenda

- [10m Warm Up](#10m-warm-up)
- [35m TT and Demo](#35m-tt-and-demo)
- [10m Break](#10m-break)
- [25m Activity 1 Guided Lab](#25m-activity-1-guided-lab)
- [30m Activity 2 Independent Assignment](#30m-activity-2-independent-assignment)
- [10m Wrap Up](#10m-wrap-up)

<!-- > -->

## Objectives

- O1: Select only open tickets from a valid array and return their IDs.
- O2: Order open tickets by numeric priority (1 is highest), preserving arrival order for ties.
- O3: Return an empty array for empty or closed-only input without modifying the input array or its objects.

<!-- > -->

## 10m Warm Up

### Job Context

You are on the engineering team for a small help desk. The ticket export mixes resolved and open requests. The support lead needs a worklist that puts the highest-priority open tickets first, without altering the original export.

Read these three records together: A is open at priority 2, B is closed at priority 1, C is open at priority 1. Write down the two IDs you would hand to support, in order. If you are new to files or terminals, locate the project folder with a partner. If you already know JavaScript, explain what to do with two tickets of equal priority.

<!-- > -->

## 35m TT and Demo

### Live Demonstration

- 5m: Inspect a ticket object, the input array, and the output contract; identify the status, priority and ID fields.
- 10m: Use `filter` to remove closed tickets and inspect the intermediate array.
- 10m: Sort the filtered array by numeric priority, then use `map` to return IDs. Show that filtering first protects the original array order. Explain stable tie order.
- 5m: Introduce the wrong sort direction and inspect the failing grader feedback. Fix it and rerun.
- 5m: Predict the output for a closed-only list and an equal-priority pair; verify both.

> **ASK AUDIENCE:** If priority 1 is most urgent, should the comparator subtract `b.priority` from `a.priority`, or the other way around?

<details>
<summary>Answer</summary>

Use `a.priority - b.priority` for ascending numeric priority. The smallest number comes first.

</details>

> **ASK AUDIENCE:** Why filter before sorting?

<details>
<summary>Answer</summary>

The filtered array is new; sorting it does not reorder the original array. Its objects remain shared, so do not edit the objects either.

</details>

<!-- > -->

## 10m Break

<!-- > -->

## 25m Activity 1 Guided Lab

### Step-by-Step Guide

Prerequisites: Node.js 22, a text editor, and the basics of arrays, objects and functions. This is a late Phase 1 lesson, not the first programming session. All data is fictional. Use AI as a tutor for explanations and debugging questions, not to generate your final answer.

1. Open the course folder. Open a terminal in that folder and run `node --version`. Expect a version beginning with `v22`. If Node is missing, use the instructor-provided working lab environment.
2. Open the [starter](../assignments/triage/triage.js) and [sample tickets](../assignments/triage/tickets.json). In the starter, find the `triage(tickets)` function. The sample includes open and closed tickets with priorities from 1 to 3.
3. In the function, create a new array using `tickets.filter(ticket => ticket.status === "open")`. Log the array temporarily. It should contain ticket IDs A, C and D. Remove the log after checking.
4. Sort the filtered array using `.sort((a, b) => a.priority - b.priority)`. On the sample, C and D have equal priority and stay in arrival order; A comes later. Do not call `sort` on `tickets` itself.
5. Map the sorted records to their IDs using `.map(ticket => ticket.id)`, and return that array. Save the file.
6. From the course folder, run `node -e "console.log(require('./assignments/triage/triage').triage(require('./assignments/triage/tickets.json')))"`. Expect `[ 'C', 'D', 'A' ]`. If you see `undefined`, check that your function returns the mapped array; if B appears, check the status predicate.
7. Run `node assignments/triage/grader.js assignments/triage/triage.js`. Read the JSON feedback. It should report 100 available points with all four criteria passed. If a criterion fails, use the feedback to fix just that behavior, then rerun.

<!-- > -->

## 30m Activity 2 Independent Assignment

### Assignment

The support lead has another queue tomorrow. Implement the same function for any valid ticket array, not just the sample. Each record has a unique string ID, a status of open or closed, and an integer priority from 1 to 3. Return only the open IDs in ascending numeric priority, preserve arrival order for ties, and leave the source records unchanged. Empty and closed-only arrays return `[]`.

Use the written guide and recordings linked from the syllabus. Try a new dataset of your own before checking the grader. All tracks use the same contract and four common-core criteria.

### Beginner

Use the starter and the guide one step at a time. Check the filtered IDs, then the ordered IDs, then the returned array. Ask the tutor AI to explain a confusing error without writing the solution. Verify each change on the sample, then create a second small input with a closed ticket and a tie.

### Intermediate

Use the starter signature and acceptance contract, but do not consult the intermediate code hints until you hit a blocker. Construct your own test input with at least one closed ticket and an equal-priority pair. Reproduce one failure, fix it, and describe the evidence.

### Advanced

Complete the same contract without scaffolding. Optional extension: write a separate `triageWithLimit(tickets, limit)` function that returns at most the first `limit` IDs without altering `triage`. Add boundary tests for limits of zero and larger than the queue. Extension results are not required for the common-core grade.

### Submission

Submit your modified `assignments/triage/triage.js` in your course assignment repository, plus a short `triage-notes.md` with your alternate input, expected output, actual output, and one fix you verified. Submit the repository link via the course assignment channel (to be selected before launch). Done means the four core checks pass; the alternate-input explanation is reviewed separately.

### Automated Grading

Run `node assignments/triage/grader.js assignments/triage/triage.js` locally on your own code. Read the `score`, `checks` and corrective feedback. The [rubric](../assignments/triage/rubric.json) is the source of points and objective mapping. See the [Docker grading instructions](../assignments/triage/README.md) for isolated execution.

- `open-only` (30): Closed tickets never appear and all open IDs appear (O1).
- `priority-order` (30): Numeric priority and stable arrival-order ties are correct (O2).
- `empty-queue` (20): Empty and closed-only queues return an empty array (O3).
- `no-mutation` (20): The input order and ticket objects stay unchanged (O3).

A partial score identifies what to fix. The automated score is not a judgment of the explanation or AI-use compliance. The instructor reviews the notes and a brief code walkthrough separately. The public grader is formative; for a graded submission, run trusted evaluator code with additional private cases in an isolated, time-limited, credential-free environment.

<!-- > -->

## 10m Wrap Up

### Practice Workload

- Independent practice: 90m
- 20m revisit the guide and reproduce the demo; 35m finish or refine the common-core implementation and alternate input; 20m rerun checks and document a fix; 15m review a peer's work or your own code against the rubric. Optional extensions are outside the common estimate.

### Project Progression

Reuse this function in the proposed Phase 1 support-queue command-line project. In Phase 2 the same records can drive a browser worklist; in Phase 3 they can come from an API and database. The capstone may reuse this tested domain logic if the team selects a support workflow. These project choices are illustrative, pending curriculum approval. During Phase 1 use AI as a tutor, not a code generator.

<!-- > -->

## Additional Resources

1. [JavaScript Array filter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)
2. [JavaScript Array sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
3. [JavaScript Array map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map)
4. [Node.js test runner](https://nodejs.org/api/test.html)

<details>
<summary>For Curriculum Authors</summary>

## For Curriculum Authors

### In Class

- Use a clean starter and fictional data. Rehearse the timing with a beginner; do not assume terminal navigation or editor familiarity.
- At the first class, update the syllabus recording-folder link. Confirm the submission channel before launch.
- Review the alternate-input explanation and verify learners can explain the behavior without generated code.
- Keep any summative test cases and authoritative grader outside student-controlled repositories. Do not execute untrusted submissions on the instructor host.

</details>
