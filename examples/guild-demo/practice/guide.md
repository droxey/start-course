# Practice issue 17 · Add support hours

**Repository** `help-center`  
**Stakeholder** Customer support

Customers ask when they can reach the support team. Add this line to help.txt.

~~~text
Support hours: Mon-Fri, 9 AM-5 PM ET.
~~~

The learner will make one commit on a feature branch. The main branch should still point to the starting commit.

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

## Guild-demo references

- [Your first guild](https://docs.guild-demo/getting-started/first-guild)
- [Group chat](https://docs.guild-demo/concepts/group-chat)
- [Run transcript](https://docs.guild-demo/concepts/run-transcript) and [System prompt](https://docs.guild-demo/concepts/system-prompt)
- [Save a recipe](https://docs.guild-demo/getting-started/save-a-recipe)
