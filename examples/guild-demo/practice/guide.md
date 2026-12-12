# Practice issue 17 · Add support hours

**Repository** `help-center`  
**Stakeholder** Customer support

Customers ask when they can reach the support team. Add this line to help.txt.

~~~text
Support hours: Mon-Fri, 9 AM-5 PM ET.
~~~

The learner will make one commit on a feature branch. The main branch should still point to the starting commit.

## Before you start

Have a running guild-demo instance, a connected model, a machine available to select when adding agents, Python 3, Git 2.28 or later, and this source bundle open in a Bash-compatible terminal. The reference commands below use Bash syntax. Installation, machine connection, and account setup happen before the session. [Install guild-demo](https://docs.guild-demo/getting-started/install) · [Connect a model](https://docs.guild-demo/getting-started/model-keys)

If you are serving the deck with the README's `python3 -m http.server` command, leave that terminal running and open a second terminal in the bundle's main folder for the Git commands.

From the bundle's main folder, confirm the local tools are available.

~~~sh
python3 --version
git --version
~~~

## Provisional 30-minute core schedule

This rehearsal budget covers **slides 1 to 7**. Completion time is still unmeasured. It assumes the prerequisites above already work. Narration, demonstration, and model response time belong inside these blocks. Do not add the speaker-note estimates to the total. Record actual times during the first rehearsal and revise the budget if needed.

| Activity | Minutes | What to show or produce |
| --- | ---: | --- |
| Read the ticket | 2 | Identify the stakeholder, file, and exact support line. |
| Set up the roles | 5 | Save both Tasks and select the correct agent mentions. |
| Draft, review, inspect, revise, and demonstrate Git checks | 8 | Find the two missing submission details, inspect the run, re-review the revision, and run `python3 practice/git_lab.py demo`. |
| Complete the Git learner exercise | 10 | Make the required commit and check the submitted SHA. |
| Debrief and compare the fixed drafts | 3 | Use slide 7 to explain which wording supplies the two review checks. |
| Buffer | 2 | Absorb a short delay or record unfinished work. |
| **Core total** | **30** | **Required work ends after slide 7.** |

The optional reuse discussion on slide 8 adds a provisional **3 to 5 minutes after the core**. It is unmeasured and is not included in the 30-minute total. Installing tools or repairing an unavailable service requires separate time.

The instructor's completed Git example belongs in the eight-minute demonstration block. The next ten minutes are reserved for learners to create and check their own commit. The live block requires four sequential model replies: draft, first review, revision, and final review. Time those replies and the inspection work during rehearsal. Use no more than the shared two-minute buffer for delays. If the live work is still incomplete, use the fixed samples, identify the unfinished live steps, and preserve the learner-work block. Do not report a sample replay as a completed live walkthrough.

## Choose your support route

Both routes use the same ticket, submission, and Git checker.

| Route | How to work |
| --- | --- |
| Beginner support | Use the copy-ready Tasks and fixed first draft below. Follow the reference Git commands one at a time. Before committing, check that you are on `docs/support-hours` and that `help.txt` contains the exact line. Ask for help at the first unexpected result. |
| Stretch | Start with the ticket and required submission, then attempt the Git work without the reference commands. Explain why a named branch and full SHA solve different grading problems. If time remains, propose a new one-line ticket as a design-only discussion. Keep this exercise's graded commit unchanged. The supplied checker still targets the original ticket's branch and support line. |

### Required submission

Create `docs/support-hours` from `lab-start`, add the exact support line to the committed `help.txt`, and make one commit. Keep `main` at `lab-start`. Submit **the branch name and its full commit SHA**. These requirements are the same for both routes. The optional discussion does not add another required deliverable.

## Live walkthrough in guild-demo

Use the running instance and connected model checked before the session.

1. In guild-demo, create the guild `curriculum-lab`. Add two standard agents named `lesson-planner` and `assignment-reviewer`. Use the same model, select the available machine, and choose no repositories when prompted. On a shared instance, append a unique suffix to each agent name when needed and use the resulting mentions.
1. Select each agent, open **Prompt**, paste the corresponding **Task** below, and save.
1. In **Group chat**, use the **@** menu to tag the planner and send **Draft request**. Wait for the planner’s reply.
1. Tag the reviewer and include the assignment text within the same **Review request** message. Use the sample first draft to reproduce the expected gap.
1. On the reviewer’s reply, select **Inspect run**. In **Conversation**, find what woke the agent and the verdict it posted. In **System**, locate the exact draft in the chat history inside `<state>` and the checklist inside `<task>`. If **Tools** appears, it lists what the run was offered. Look in Conversation for recorded calls and their results.
1. Tag the planner with **Revision request**. Send the revised assignment to the reviewer using the same **Review request**. Expect **READY** if the revised text supplies both pieces of evidence. The Git lab below verifies the submitted work.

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

## Run the Git lab

Use Python 3, Git 2.28 or later, and the Bash-compatible terminal prepared above. During the instructor demonstration block, run the completed example from the bundle’s main folder against a temporary local repository.

~~~sh
python3 practice/git_lab.py demo
~~~

Then begin the ten-minute learner-work block. To do the work yourself, create a new practice repository and commit the help text.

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

The text check establishes that the exact line is present. It does not check for duplicate occurrences or unrelated edits. The offline replay on slide 7 checks only the branch name and full-SHA wording in two fixed drafts. It does not grade a learner's repository.

## Recover from a blocked step

| What happened | Next step |
| --- | --- |
| A prerequisite is missing | Arrange setup outside this session's 30-minute budget. Without live Guild-demo access, use the fixed draft replay to practice the review. Without Python or Git, inspect the example output. Record the live or Git work as unfinished until you can perform it. |
| The live draft differs from the sample | Check its wording against the same two review criteria. Use the fixed first draft to reproduce the intended missing-evidence example, and identify it as a sample. Keep the exact file, line, branch, one-commit, and `main` requirements in the final assignment. |
| An agent does not reply | Check the selected `@` handle, saved Task, and model connection. Read any available run error. If the buffer is used up, continue with the fixed sample and record that the live step was not completed. |
| Python cannot find `practice/git_lab.py` | Return to the bundle's main folder, which contains `README.md` and the `practice` folder. The checker commands run there. The learner's Git commands run inside `help-center`. |
| The submitted SHA is wrong or abbreviated | From the bundle's main folder, run `git -C help-center rev-parse docs/support-hours`. Copy the full result and rerun the checker with that value. |
| A Git check fails | Read the specific failure. Confirm the branch, submitted SHA, committed file, and `main` position. If the practice history no longer meets the one-commit requirement, start a fresh practice repository in an unused directory and repeat the reference sequence with that directory. Preserve the old attempt while diagnosing it. |

Use the checker on the learner's actual submission after recovery. A passing sample or successful text review does not establish that the learner's Git work passed.

## Optional reuse after the core · slide 8

Allow an additional provisional **3 to 5 minutes**, with prerequisites still available. This extension is outside the 30-minute core and does not affect its required submission.

- **Task:** keep the recurring branch-and-SHA checks in the reviewer's standing instructions.
- **Shared note:** discuss keeping the approved lab where both roles have access. For a live demonstration, follow the [Notes documentation](https://docs.guild-demo/concepts/notes) for the current creation and access steps.
- **Memory:** distinguish one agent's retained reminders from the shared lab. Inspect retained Memory if present. Do not assume a reminder was written.
- **Recipe:** to demonstrate the documented export flow, open **Guild options**, choose **Save as recipe**, select **Approve**, then **Export** the JSON. Consult [Save a recipe](https://docs.guild-demo/getting-started/save-a-recipe) if the interface differs. Applying a recipe involves choosing the new guild's models and connections.

A scheduled routine is a possible later discussion, not a setup step or deliverable in this exercise.

## Guild-demo references

- [Your first guild](https://docs.guild-demo/getting-started/first-guild)
- [Group chat](https://docs.guild-demo/concepts/group-chat)
- [Run transcript](https://docs.guild-demo/concepts/run-transcript) and [System prompt](https://docs.guild-demo/concepts/system-prompt)
- [Save a recipe](https://docs.guild-demo/getting-started/save-a-recipe)
