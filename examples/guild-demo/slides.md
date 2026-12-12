<!-- .slide: id="issue" class="cover" data-background-color="#10291f" -->

<div class="hero">
  <div class="hero-copy">
    <p class="eyebrow">A guild-demo walkthrough</p>
    <h1>Build your <br>first guild</h1>
    <p class="hero-description">Turn a GitHub issue into a Git assignment you can grade.</p>
    <p class="session-meta">Rehearsal plan · 30 min core</p>
  </div>
  <article class="issue" aria-label="Sample GitHub issue 17">
    <header><span>help-center</span><span>Sample issue #17</span></header>
    <div class="issue-body">
      <h2>Add support hours</h2>
      <p>Customers need to know when they can reach the support team.</p>
      <div class="diff" aria-label="Line to add to help.txt">
        <span class="diff-file">help.txt</span>
        <code><span aria-hidden="true">+</span> Support hours: Mon-Fri, 9 AM-5 PM ET.</code>
      </div>
    </div>
  </article>
</div>

Notes:

**Say · about 45 seconds**

“Support gets the same question every week. When can I reach a person? The issue asks for one line in the help file. That’s a small enough change for someone learning Git, but it still gives them a real reason to use a branch. We’ll use two agents in guild-demo to turn this ticket into a short assignment. One will write the lab. The other will check what a student would actually hand in. Then we’ll run Git and see whether the evidence is enough to grade it.”

**Show.** Read the issue title and point to the exact line. The issue and chat replies in this deck are teaching examples. The Git verification runs against a local practice repository. The live walkthrough uses the open-source guild-demo app with a connected model.

**Delivery plan · rehearsal target.** Allow 30 minutes for the core walkthrough, with a running Guild-demo instance, connected model, selectable machine, Python 3, Git 2.28+, and a Bash-compatible terminal ready before the session. If the deck's local server occupies one terminal, prepare a second terminal in the bundle's main folder for the Git commands. This estimate has not been validated in a learner rehearsal. Narration belongs inside the segments below. Do not add its duration again.

| Minutes | Activity |
| --- | --- |
| 0 to 2 | Introduce the ticket and required evidence |
| 2 to 7 | Create the roles and save their Tasks |
| 7 to 15 | Draft, review, inspect, revise, and demonstrate the Git checks |
| 15 to 25 | Learners complete the Git exercise and run the checker |
| 25 to 28 | Review submitted evidence and debrief |
| 28 to 30 | Buffer for a slow response or a failed check |

The first seven slides form the core route. The final reuse slide is optional and needs 3 to 5 additional minutes. Installation, machine connection, and account/model setup need separate time. The Git demonstration is inside the 7 to 15 minute block. The following ten minutes are for learner work. The live block contains four sequential model replies. Record their times along with the inspection and demonstration. The two-minute buffer is shared across the session and can be spent earlier if needed. Once it is exhausted, use the fixed samples, identify unfinished live steps, and preserve the learner-work block. Use `practice/guide.md` for the same schedule, learner routes, and recovery steps. Rehearse with the intended setup and adjust this plan before promising a delivery time.

**Sources**

- [guild-demo documentation](https://docs.guild-demo/)
- [example-org/guild-demo on GitHub](https://github.com/example-org/guild-demo)

---

<!-- .slide: id="team" -->

## Set up the two agents

Create `curriculum-lab` and use the same connected model for both agents.

<div class="guild-map" aria-label="The curriculum-lab guild has one group chat and two agents">
  <div class="guild-bar"><strong>curriculum-lab</strong><span>Group chat</span></div>
  <div class="role-grid">
    <div class="role">
      <p class="role-name"><span aria-hidden="true"></span>@lesson-planner</p>
      <p>Turn the issue into a short Git lab.</p>
    </div>
    <div class="role">
      <p class="role-name"><span aria-hidden="true"></span>@assignment-reviewer</p>
      <p>Check what the learner will submit.</p>
    </div>
  </div>
</div>

For each agent, open **Prompt**, edit **Task**, and save.

Notes:

**Say · about 55 seconds**

“This guild is the team’s workspace. Its group chat lets me see the handoff in one place. Each agent has a model, a set of available tools, and a standing Task. I’ll keep the model the same for both agents so we can see what the job instructions change. The planner gets a job it can repeat on the next ticket. The reviewer gets a specific check for evidence. When I send today’s issue in a minute, that issue will arrive as a chat message. The saved Task will already be part of the agent’s system prompt.”

**Show.** With guild-demo open and a model connected, click **Create a guild** and name it `curriculum-lab`. For each role, click **Add agent** and choose **Agent**. Fill in Identity, use the connected model, select the machine, and leave repositories unselected. Open the agent’s **Prompt** tab, replace **Task**, and click **Save**. If a name is already taken on the instance, append a suffix and choose the corresponding handle in Group chat.

**Planner Task**

> Turn a work ticket into a short Git lab for a beginner. Give one demonstration and one assignment. Preserve the ticket’s acceptance criteria and follow the requested scope for each draft. Post one reply in Group chat and wait for the operator.

**Reviewer Task**

> Check the draft for a named submission branch and a request for the full commit SHA. For each check, quote evidence from the draft or state what is missing. Start with READY or NEEDS REVISION. Post one reply in Group chat and wait for the operator.

**Sources**

- [Connect a model](https://docs.guild-demo/getting-started/model-keys)
- [Your first guild](https://docs.guild-demo/getting-started/first-guild)
- [Task](https://docs.guild-demo/concepts/task)

---

<!-- .slide: id="draft" -->

## Send the issue to the planner

<div class="thread" aria-label="Example Group chat message and reply">
  <div class="turn operator">
    <p class="byline">You</p>
    <p><strong>@lesson-planner</strong> Draft a 10-minute Git branches lab for issue #17. Leave the submission instructions for the next pass.</p>
  </div>
  <div class="turn agent">
    <p class="byline">Lesson planner · sample reply</p>
    <p>On a new branch, add the hours to <code>help.txt</code> and commit once. Keep <code>main</code> at its starting commit.</p>
  </div>
</div>

Notes:

**Say · about 50 seconds**

“I select the planner from the at-sign menu and send the ticket. The mention directs this request to the planner. Sending a fresh message to the group without an agent tag can wake both agents. In this exercise I want the reviewer to wait until there is a draft on the screen. I’ve asked the planner to leave submission instructions for a second pass. Read the reply as a student. You can make the edit and commit it, but what exactly would you send me to show you did the work?”

**Show.** In **Group chat**, pick `@lesson-planner` from the `@` menu, then paste the request below. Watch for the responding row and wait for the reply. Let learners name the missing evidence before advancing.

> Draft a 10-minute Git branches lab for help-center issue #17, “Add support hours.” Include a demonstration and an assignment. In the assignment, tell the learner to add the exact line `Support hours: Mon-Fri, 9 AM-5 PM ET.` to `help.txt` on a new branch and commit once. Keep `main` at its starting commit. Leave the submission instructions for the next pass.

**Sources**

- [Group chat and mention routing](https://docs.guild-demo/concepts/group-chat)

---

<!-- .slide: id="review" -->

## Hand the draft to the reviewer

Tag `@assignment-reviewer` and include the exact draft in the same message.

<div class="handoff" aria-label="The assignment reviewer identifies two gaps in the first draft">
  <div class="excerpt">
    <p class="byline">First draft</p>
    <blockquote>“On a new branch, add the hours to <code>help.txt</code> and commit once.”</blockquote>
  </div>
  <span class="arrow" aria-hidden="true"></span>
  <div class="verdict">
    <p class="byline">Sample review</p>
    <h3>Needs revision</h3>
    <ul><li>Name the submission branch.</li><li>Ask for the full commit SHA.</li></ul>
  </div>
</div>

Notes:

**Say · about 55 seconds**

“I choose the reviewer in the at-sign menu and paste the draft into that same message. The draft says to use a new branch. A grader still needs to know which branch to look at. It says to commit once. The full commit SHA, or commit identifier, tells the grader exactly which version the student submitted. The reviewer has two concrete gaps to point to. Notice how small the handoff is. I choose the text to review, and the reviewer gives me the decision and its evidence.”

**Show.** Tag the reviewer, then paste `Review the draft below using your Task. Assess only the wording in the draft.` On a new line paste `Draft:` and the planner’s actual assignment, or use the fixed first draft below to reproduce the lesson. Check the verdict against the draft yourself.

> On a new branch, add `Support hours: Mon-Fri, 9 AM-5 PM ET.` to `help.txt` and commit once. Keep `main` at its starting commit.

**Sources**

- [Group chat routing and replies](https://docs.guild-demo/concepts/group-chat)

---

<!-- .slide: id="inspect" -->

## Inspect the reviewer’s run

On the reviewer’s reply, choose **Inspect run**.

<div class="inspection" aria-label="Three views in the Guild-demo run transcript">
  <div class="inspect-row">
    <strong>Conversation</strong><span>See what woke the agent and what it posted.</span>
  </div>
  <div class="inspect-row inspect-emphasis">
    <strong>System</strong><span>Find the draft in <code>&lt;state&gt;</code> and the checklist in <code>&lt;task&gt;</code>.</span>
  </div>
  <div class="inspect-row">
    <strong>Tools</strong><span>See which tools were available to this run.</span>
  </div>
</div>

Notes:

**Say · about 55 seconds**

“I can open the session behind this reply. Conversation shows what woke the agent and what it posted. To check the wording the reviewer received, I open System and find the draft in the State section. I open the Task section right there to check the two rules I saved. If the verdict surprises me, I can check both the draft and the instructions before I ask for another review. Tools lists what the agent was offered. If I want evidence that it used a tool, I look for the call and result in Conversation.”

**Show.** Click **Inspect run** on the reviewer’s Group chat reply. In **Conversation**, point to the message that woke the agent and the post with its verdict. Switch to **System** and find the draft in the chat history inside `<state>`. Open `<task>` and read the two checklist items. If **Tools** appears, show the offered tools. Ask learners where they would go to find a recorded command and its output.

**Sources**

- [Your first guild and Inspect run](https://docs.guild-demo/getting-started/first-guild)
- [Run transcript](https://docs.guild-demo/concepts/run-transcript) and [System prompt](https://docs.guild-demo/concepts/system-prompt)

---

<!-- .slide: id="verify" -->

## Verify the revision in Git

Ask for branch `docs/support-hours` and its full commit SHA.

<div class="verify-grid">
  <div class="branch-diagram" role="img" aria-label="The main branch points at lab-start. The docs/support-hours branch adds one commit after lab-start.">
    <div class="branch-stop"><span class="commit-dot"></span><div><strong>main</strong><span>lab-start</span></div></div>
    <div class="branch-stop feature"><span class="commit-dot"></span><div><strong>docs/support-hours</strong><span>Add support hours</span></div></div>
  </div>
  <div class="terminal" aria-label="Output of the included Git exercise">
    <div class="terminal-title">Local Git lab</div>
    <pre><code><span class="command">$ python3 practice/git_lab.py demo</span>
<span class="pass">PASS</span>  Submitted SHA matches docs/support-hours
<span class="pass">PASS</span>  Branch adds one commit from lab-start
<span class="pass">PASS</span>  help.txt contains the support hours
<span class="pass">PASS</span>  main still points to lab-start</code></pre>
  </div>
</div>

Notes:

**Say · about 65 seconds**

“Now I ask for the missing evidence in the assignment itself. The student will submit the branch name and full commit identifier. The branch name tells the grader where to look. The identifier pins the exact version it should check. In the diagram, `main` still points to the original commit. Our new branch has one more commit with the hours. Watch what happens when I run the included lab. The script asks Git four questions, including whether that committed file contains the exact support line. A text review tells us the instructions ask for evidence. These checks tell us the submitted work meets the ticket.”

**Show.** Tag the planner and request a revision that names `docs/support-hours` and asks the learner to submit it with the full SHA. Tag the reviewer with that revised text to recheck it. From the source bundle’s main folder, run `python3 practice/git_lab.py demo` to create a temporary Git repository, make the change, commit it, and verify it. For a learner attempt, follow `practice/guide.md` and run the checker on the commit the learner submits.

**Timing checkpoint.** The revision, final review, and completed Git demonstration finish the eight-minute instructor block. Then give learners the full ten-minute work block to create and check their own commit. If a live step consumes the shared buffer, identify that step as unfinished and use the fixed sample to continue.

**If a check fails.** Use the recovery section in the practice guide. Check the committed file and branch tip, not just the text visible in the editor. The recovered submission must still have one commit after `lab-start`. If the practice history no longer meets that rule, follow the guide’s fresh-repository route and collect the full SHA from the recovered submission.

**Revised assignment**

> Create branch `docs/support-hours` from `lab-start`. Add `Support hours: Mon-Fri, 9 AM-5 PM ET.` to `help.txt` and commit once. Keep `main` at `lab-start`. Submit the branch name and full commit SHA.

---

<!-- .slide: id="practice" -->

## Try the review yourself

<div class="practice" data-practice>
  <div class="practice-controls" role="group" aria-label="Choose a practice draft">
    <button type="button" data-review="first" aria-pressed="true">Check first draft</button>
    <button type="button" data-review="revised" aria-pressed="false">Check revision</button>
  </div>
  <div class="practice-grid">
    <div class="practice-draft">
      <p class="byline" id="practice-label"></p>
      <p data-draft-output></p>
    </div>
    <div class="practice-result" role="status" aria-live="polite" aria-atomic="true">
      <p class="byline">Rubric check</p>
      <p class="result-status" data-result>What’s missing?</p>
      <ul data-checklist hidden>
        <li data-check="branch"></li>
        <li data-check="sha"></li>
      </ul>
    </div>
  </div>
  <template data-draft="first" data-label="First draft">On a new branch, add the hours to help.txt and commit once. Keep main at lab-start.</template>
  <template data-draft="revised" data-label="Revised draft">Create branch docs/support-hours. Add the hours to help.txt and commit once. Keep main at lab-start. Submit the branch name and full commit SHA.</template>
</div>

<p class="practice-paths"><strong>Support:</strong> use the guide commands. <strong>Stretch:</strong> sketch a new ticket.</p>

<p class="replay-caption">Fixed-rubric offline replay. Live prompts are in the notes.</p>

Notes:

**Say · about 45 seconds**

“Look at the first draft and predict the two items the reviewer will flag. Now check it. The replay checks the same two pieces of evidence each time. Switch to the revision and see which exact wording passes. To do this with a live guild, start with the two saved Tasks, tag the planner with the issue, and send the draft to the reviewer. Before you call the assignment ready, open the reviewer’s run and point to the evidence. For a stretch, sketch a new one-line ticket and explain which checker rules would need to change.”

**Show.** Give learners a moment to predict the result. Click **Check first draft**, then **Check revision**. Ask one learner to point to the branch name and another to the request for the full SHA. For hands-on work, give them `practice/guide.md` from the source bundle. Slides 2 to 6 carry the setup, Tasks, messages, and expected checks.

**Choose a route.** Learners who want support can use the fixed draft and reference commands in the guide, then submit the same branch name and full SHA as everyone else. Learners ready for a stretch can propose a new one-line ticket and explain which checker rules would need to change. Keep that design exercise separate from the checked support-hours submission. The supplied checker is specific to this ticket.

**Debrief.** Ask learners to show the named branch, full submitted SHA, and checker output. If live model wording differs, assess the actual draft against the two reviewer criteria or use the fixed draft to reproduce the teaching case. The offline replay practices the review criteria. It does not demonstrate a live Guild-demo run. Use the guide’s recovery steps for unavailable prerequisites or failed Git checks.

**Sources**

- [Install guild-demo](https://docs.guild-demo/getting-started/install)
- [Connect a model](https://docs.guild-demo/getting-started/model-keys)

---

<!-- .slide: id="save" -->

<p class="optional-label">Optional extension · allow 3 to 5 extra minutes</p>

## Reuse the approved lab

<dl class="storage">
  <div><dt>Task</dt><dd>“Check for a branch name and a full commit SHA.”</dd></div>
  <div><dt>Shared note</dt><dd>The approved lab, open to both agents.</dd></div>
  <div><dt>Memory</dt><dd>The reviewer’s own reminder of where to find that note.</dd></div>
  <div><dt>Recipe</dt><dd>The two roles and their Tasks, ready to set up again.</dd></div>
</dl>

Notes:

**Say · about 60 seconds**

“The core exercise is finished. If you want to reuse this work, the check for a branch and commit belongs in the reviewer’s Task because it should apply to the next assignment, too. The approved lab belongs in a shared note that both roles can access. Memory is the continuity one agent writes for itself. The reviewer might keep a short pointer to where its approved labs live. I can check that in its State tab if it writes a reminder. When I want a second team with the same roles and Tasks, I export a recipe and choose the model for each role when I apply it.”

**Scope.** This is an optional tour after the core assignment. It adds no required submission. The concepts below can be discussed without claiming that a shared note has been created during this lesson.

**Show.** In the guild’s **State**, open **Notes** and inspect an existing approved-lab note that grants both roles access. If that note is not present, explain its intended role and use the linked Notes documentation when preparing a separate creation demonstration. In the reviewer’s **State**, open **Memory** to inspect what it retained, if present. To reuse the configuration, open **Guild options**, choose **Save as recipe**, select **Approve**, then **Export** the JSON. The new guild gets its own model selections and connections when the recipe is applied. A routine can later wake an agent on a schedule, for example to remind the reviewer to check a periodic assignment queue.

**Sources**

- [Task](https://docs.guild-demo/concepts/task), [Notes](https://docs.guild-demo/concepts/notes), and [Memory](https://docs.guild-demo/concepts/memory)
- [Save a recipe](https://docs.guild-demo/getting-started/save-a-recipe) and [Add a routine](https://docs.guild-demo/getting-started/add-a-routine)
