# Practice issue 17 · Add support hours

**Repository** `help-center`  
**Stakeholder** Customer support

Customers ask when they can reach the support team. Add this line to help.txt.

~~~text
Support hours: Mon-Fri, 9 AM-5 PM ET.
~~~

The learner will make one commit on a feature branch. The main branch should still point to the starting commit.

## Walkthrough timing

Reserve **30 minutes for the core walkthrough** or **33 minutes with the optional reuse demo**. These are teaching estimates. Start the clock with the issue on screen. The blocks include narration and actions together.

| Core clock | Slide | What happens |
| --- | --- | --- |
| 0–2 min | 1 | Read the ticket. Open the running instance and check the connected model. Ask what a grader would need. |
| 2–7 min | 2 | Create the guild and two agents. Save both Tasks. |
| 7–9 min | 3 | Send the ticket, allow time for the planner’s reply, and predict what is missing. |
| 9–11 min | 4 | Send the draft to the reviewer, wait for its verdict, and identify the two missing details. |
| 11–13 min | 5 | Inspect the actual run and locate the draft and checklist. |
| 13–15 min | 6 | Request and review the revision, allow time for replies, then show how to start the Git lab. |
| Optional +3 min | 7 | Export the two roles as a recipe if you expect to reuse them. Otherwise go straight to slide 8. |
| 15–25 min | 8 | Run the Git demo and compare the drafts. Give learners the keyboard to complete issue 17, check their commit, and submit. |
| 25–28 min | 8 | Inspect a submission and debrief. Ask which check ties the submission to one commit. |
| 28–30 min | 8 | Buffer for a slow reply or one retry. |

For a pilot, record elapsed time from handing over the ticket to the first four-check pass. Count first-attempt passes out of all learners who attempted the ticket.

Before class, install Python 3 and Git 2.28+ and open the example folder. Run `python3 --version` and `git --version`. For a live demo, start guild-demo and connect a model before the clock starts. If an agent stays silent, check the selected mention, model connection, and saved Task. If a reply differs from the sample, grade its actual wording against the two review criteria. If a reply takes more than a minute, use the sample draft or revision below to continue. If Python or Git is missing, use the standalone deck to practice the review, then return to the Git task after installation. If the instance is unavailable, use the slide examples for the chat and transcript discussion, then run the local Git lab.

## Live walkthrough in guild-demo

Start with a running instance and a connected model. [Install guild-demo](https://docs.guild-demo/getting-started/install) · [Connect a model](https://docs.guild-demo/getting-started/model-keys)

1. In guild-demo, create the guild `curriculum-lab`. Add two standard agents named `lesson-planner` and `assignment-reviewer`. Use the same model and choose no repositories when prompted. On a shared instance, append a unique suffix to each agent name when needed and use the resulting mentions.
2. Select each agent, open **Prompt**, paste the corresponding **Task** below, and save.
3. In **Group chat**, use the **@** menu to tag the planner and send **Draft request**. Wait for the planner’s reply.
4. Tag the reviewer and include the assignment text within the same **Review request** message. Use the sample first draft to reproduce the expected gap.
5. On the reviewer’s reply, select **Inspect run**. In **Conversation**, find what woke the agent and the verdict it posted. In **System**, locate the exact draft in the chat history inside `<state>` and the checklist inside `<task>`. If **Tools** appears, it lists what the run was offered. Look in Conversation for recorded calls and their results.
6. Tag the planner with **Revision request**. Send the revised assignment to the reviewer using the same **Review request**. Expect **READY** if the revised text supplies both pieces of evidence. The Git lab below verifies the submitted work.

### Planner Task

~~~text
Turn a work ticket into a short Git lab for a beginner. Give one demonstration
and one assignment. Preserve the ticket’s acceptance criteria and follow the
requested scope for each draft. Post one reply in Group chat and wait for the
operator.
~~~

### Reviewer Task

~~~text
Check the draft for a named submission branch and a request for the full commit
SHA. For each check, quote evidence from the draft or state what is missing.
Start with READY or NEEDS REVISION. Post one reply in Group chat and wait for
the operator.
~~~

### Draft request

~~~text
Draft a 10-minute Git branches lab for help-center issue #17, “Add support
hours.” Include a demonstration and an assignment. In the assignment, tell
the learner to add the exact line “Support hours: Mon-Fri, 9 AM-5 PM ET.” to
help.txt on a new branch and commit once. Keep main at its starting commit.
Leave the submission instructions for the next pass.
~~~

### Review request with sample first draft

~~~text
Review the draft below using your Task. Assess only the wording in the draft.

Draft:
On a new branch, add the line “Support hours: Mon-Fri, 9 AM-5 PM ET.” to
help.txt and commit once. Keep main at its starting commit.
~~~

Expected decision **NEEDS REVISION**. The draft needs a branch name and a request for the full commit SHA.

### Revision request

~~~text
Revise the assignment for issue #17. Name the branch docs/support-hours and
ask the learner to submit that branch name and its full commit SHA. Keep the
same file, exact line, and one-commit requirement. Keep main at lab-start,
the tag for the starting commit.
~~~

Expected assignment **Create branch docs/support-hours from lab-start. Add the specified line to help.txt and commit once. Keep main at lab-start. Submit the branch name and full commit SHA.**

## Your assignment

For guided practice, use the copy-ready Tasks and fixed first draft above.

Start at `lab-start`. Create `docs/support-hours`, add the exact support-hours line from issue 17 to `help.txt`, and commit once. Keep `main` at `lab-start`. Run the checker on your own repository. Hand in two lines: your branch name and its full commit SHA. The instructor needs access to your practice repository to verify that submission.

If this is your first branch, follow the commands below one at a time. If you already use Git, work from the ticket and use the checker as your feedback. For an extra challenge, show how the checker responds to a stale SHA and explain why the correct branch name alone is insufficient.

## Run the Git lab

Use Python 3 and Git 2.28 or later. From the bundle’s main folder, run the completed example against a temporary local repository.

~~~sh
python3 practice/git_lab.py demo
~~~

To do the work yourself, create a new practice repository and commit the help text.

~~~sh
python3 practice/git_lab.py start help-center
cd help-center
git switch -c docs/support-hours
printf '%s\n' 'Support hours: Mon-Fri, 9 AM-5 PM ET.' >> help.txt
git add help.txt
git commit -m 'Add support hours'
git rev-parse HEAD
cd ..
~~~

In a real assignment, give learners the issue and stop after repository setup. They can use the reference commands when they need help.

Verify the submission by replacing `FULL_COMMIT_SHA` with the SHA the learner supplied.

~~~sh
python3 practice/git_lab.py check help-center FULL_COMMIT_SHA
~~~

The checker reads the commit at the branch tip. It checks that the SHA matches the submission, that the feature branch adds one commit to `lab-start`, that the committed help file has the exact requested line, and that `main` points to `lab-start`. A failed check returns a nonzero exit status. The live model may phrase its review differently. Grade the Git evidence with the checker.

### If a check fails

- **Wrong directory.** Run the checker from the example folder with the practice directory as its first argument. Run Git inspection commands inside the practice directory.
- **Branch missing.** In the practice repository, run `git branch --show-current` and check the spelling against `docs/support-hours`.
- **SHA mismatch.** Run `git rev-parse docs/support-hours`, copy the entire result, and check again from the example folder.
- **Wrong line or commit count.** Use `git show docs/support-hours:help.txt` and `git log --oneline lab-start..docs/support-hours` to see what the grader reads. For a fresh attempt, start a new practice directory and use that directory in the check command.
- **Main moved.** Compare `git rev-parse main` and `git rev-parse lab-start`. Start a fresh practice directory if you committed on main.

## Guild-demo references

- [Your first guild](https://docs.guild-demo/getting-started/first-guild)
- [Group chat](https://docs.guild-demo/concepts/group-chat)
- [Run transcript](https://docs.guild-demo/concepts/run-transcript) and [System prompt](https://docs.guild-demo/concepts/system-prompt)
- [Save a recipe](https://docs.guild-demo/getting-started/save-a-recipe)
