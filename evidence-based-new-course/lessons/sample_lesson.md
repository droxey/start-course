# Write a ticket a coding agent can finish

⭐️ **GOAL:** You will scope one agent ticket, check its diff, and prove the fix with a test.

Hey y'all. This is a filled sample for a new agentic coding course.
It is not a live course lesson.
Yes, `slugify` is tiny. That's on purpose.
The function isn't the point. Your judgment is.
The matching project is the [sample project](../assignments/sample_project.md).

<!-- omit in toc -->
## ⏱ Agenda

- [**5m**] Attendance and announcements
- [**15m**] ☀️ Warm up
- [**35m**] 📚 TT: Scope, checks, and the diff
- [**10m**] 🌴 Break
- [**20m**] 💻 Activity 1: Fix slugify with an agent
- [**25m**] 💻 Activity 2: Break the fix on purpose
- [**5m**] Exit evidence
- [**5m**] Wrap up

<!-- > -->

<!-- omit in toc -->
## 🏆 Objectives

By the end of this session, you will be able to do the work below.

1. Identify the scope, the non goals, and the files an agent may touch.
1. Explain why an acceptance check beats a vague prompt.
1. Review an agent diff and prove the result with a test.

## AI boundary for this lesson

You may use a coding agent in Activity 1 and Activity 2.
Write one short disclosure note for the lesson.
Name the tool, the ticket you gave it, and what you kept or changed.
You don't need to log every prompt.
Exit evidence stays unaided.
Unaided means no AI tool and no teammate help.

<!-- > -->

## [**5m**] Attendance and announcements

Open a terminal and your coding agent.
You need Python 3 and git today.
No paid tool is required for the checks.

<!-- > -->

## [**15m**] ☀️ Warm up

Here is the whole bug report a teammate left you.

> Slugify is broken. Please fix it.

The code is one line.

```python
def slugify(title):
    return title.lower().replace(" ", "-")
```

Predict the output for each input below.
Write your prediction before you run anything.

1. `"Hello World"`
1. `"Hello  World!"`
1. `"  AI & Code  "`
1. `""`

Now run the function on all four inputs.
Circle each output you would not ship in a URL.
That gap is the real ticket.
"Fix it" never said what fixed means.

<!-- > -->

## [**35m**] 📚 TT: Scope, checks, and the diff

An agent is fast at producing a plausible change.
Plausible is the problem.
Your job moves up a level.
You define done, then you check the work.

A ticket an agent can finish has five parts.

1. The problem, with one failing example.
2. The scope. Name the files the agent may touch.
3. The non goals. Name what stays alone.
4. Acceptance checks. Give inputs and exact outputs.
5. The command that proves the work.

Here is that ticket for slugify.

```text
Problem: slugify("Hello  World!") returns "hello--world!".
Scope: change slugify in slugs.py only. Add tests in test_slugs.py.
Non goals: no new dependencies. No rename. No other functions.
Checks: "Hello World" gives "hello-world".
"Hello  World!" gives "hello-world".
"  AI & Code  " gives "ai-code".
"" gives "".
Prove it: python3 -m unittest -v
```

> **ASK AUDIENCE:** What breaks first if the ticket has no non goals?

<details>
<summary>Answer</summary>

The agent can fix the bug and also rename, reformat, or add a dependency. Your review now covers work nobody asked for.

</details>

Watch the smallest path.
We hand the agent the ticket above.
Then we read the diff before we run a thing.

```bash
git diff
python3 -m unittest -v
```

Read the diff in a fixed order.
First, which files changed?
Next, does each change map to a check?
Last, what did the agent assume that the ticket never said?

> **ASK AUDIENCE:** Which check proves the empty string case is handled?

<details>
<summary>Answer</summary>

A test that calls slugify with an empty string and expects an empty string. The agent saying done proves nothing.

</details>

Failure modes to expect today are below.

- The agent fixes spaces and leaves punctuation.
- The agent adds a library for a ten line job.
- The tests only repeat the happy path.
- The diff touches files outside the scope.
- The agent reports success and never ran the command.

> **ASK AUDIENCE:** When would you not hand a task to an agent at all?

<details>
<summary>Answer</summary>

When you cannot state the check, or when a wrong change costs more than the time you save. Secrets and production data also stay out.

</details>

> **ASK AUDIENCE:** What does Activity 1 ask you to hand back?

<details>
<summary>Answer</summary>

A ticket, a diff inside scope, and a passing unittest run.

</details>

<aside class="notes">
Run the agent live if the room tool allows it. If the agent nails it, use the punctuation case to show why checks still matter.
</aside>

<!-- > -->

## [**10m**] 🌴 Break

<!-- > -->

## [**20m**] 💻 Activity 1: Fix slugify with an agent

Work in breakouts of 3 to 4 people.
One person drives the agent.
One person owns the ticket.
One person owns the diff review.

1. Create `slugs.py` with the warm up function.
2. Write your ticket with all five parts.
3. Give the ticket to your coding agent.
4. Read `git diff` before you accept anything.
5. Send back one correction if the diff leaves scope.
6. Run `python3 -m unittest -v`.

Save the ticket as `TICKET.md`.
Put your one short disclosure note at the bottom.
Name the tool and what you kept or changed.

> **✅ DONE WHEN:**
>
> 1. The unittest run passes and covers all four warm up inputs.
> 1. You can point at each diff hunk and name its check.

<!-- > -->

## [**25m**] 💻 Activity 2: Break the fix on purpose

Trade repos with another breakout.
Your job is to break their slugify with one new input.
Try tabs, numbers, repeated dashes, or a title with only punctuation.

1. Write the input and the output you expect.
2. Run their function on your input.
3. If it breaks, file the case as a failing test.
4. If it holds, say which check protected it.
5. Return the repo with your test and one plain sentence.

The owning team then decides.
Fix the case, or write why the case sits outside scope.
An agent may help with the fix.
Fold that help into the same short note in `TICKET.md`.

> **✅ DONE WHEN:**
>
> 1. Another team case exists as a test in your repo.
> 1. You can explain the failure or the scope call in one sentence.

<!-- > -->

## [**5m**] Exit evidence

Work alone for 5 minutes.
Use no AI tool and no teammate help.

A teammate writes this ticket.

> Make the search faster.

Rewrite it with a problem, a scope, and one acceptance check.
Invent the failing example if you need one.
Keep it to four lines or fewer.
Submit it in the place your instructor names.

<!-- > -->

## [**5m**] Wrap up

- Keep `TICKET.md`. The sample project uses the same shape.
- Read the [sample project](../assignments/sample_project.md) before the next session.
- If your agent drifts, shrink the scope before you add words.

<!-- > -->

## Additional Resources

1. [Python unittest docs](https://docs.python.org/3/library/unittest.html)
1. [git diff docs](https://git-scm.com/docs/git-diff)

<details>
<summary>For Curriculum Authors</summary>

## For Curriculum Authors

### In Class

- Test the slugify starter and one good fix before class.
- Keep a saved agent diff ready in case the live tool fails.
- Use breakouts of 3 to 4 people.
- Visit rooms and ask to see the ticket first.
- Debrief one out of scope diff after Activity 1.
- Read exit answers before you plan the next repair.

### Facilitator Notes

- Live code the first five minutes only.
- Narrate the diff review order out loud.
- Do not grade prompt length or chat counts.
- Grade the check and the review, if you grade this at all.
- Adjust time or format for approved accommodations.
- Keep the target knowledge the same.

### Expert Follow-Ups

- Add a check for non English titles.
- State the expected output before anyone codes it.
- Compare two agent diffs for the same ticket.

</details>
