# Example course outline

Two maps, same rules. Pick the 4-week agentic course or the 24-week AI software engineering course.

This is a new course example. It does not edit a live course.

You can already build and debug a small app. You want agents in your workflow and you still want to own the code. Fair. That is the whole course.

Pick one main toolchain for labs and demo the other tools. Four tool setups will eat week 1, y'all.

Start with the filled pair. The [sample lesson](../lessons/sample_lesson.md) scopes one agent ticket and checks its diff. The [sample project](../assignments/sample_project.md) shows the project shape, with milestones, a demo row, and a done bar you can run. Swap in your topic. Keep the checks.

## Rules both maps keep

Every graded project gets an individual demo. Demos run 5 to 7 minutes, live by default, with another format when needed. You make one small current change and answer one short delayed question from work 1 to 2 weeks back.

Product or correctness gets its own row. Named target knowledge gets its own row too. Passing tests alone never earn the target row.

Disclosed AI can help team building and repair. Keep one short AI log per milestone. Name the tool, what you kept or changed, and one suggestion you rejected. Exit evidence, demos, delayed items, and retries stay unaided.

The sample process floor is five commits per person, spread across the milestones. More commits do not mean more learning. Commits, chat, hours, and AI output never count alone.

Lessons end with 5 minutes of unaided exit evidence by default. Team projects hand in one peer uptake artifact. Name the peer idea, what you tested, and what changed or why you rejected it.

Partial or not yet gets one targeted repair and one changed retry in the course window. The retry can recover the demo row. No unvalidated model label decides a grade, a group, or an intervention.

Progress reports split by section or cohort, assignment, and milestone. Pooled totals never stand alone. Real tracking lives in a private spreadsheet only, with no student data in the course repo.

The target knowledge stays the same for everyone. Time, format, or window can change, and approved accommodations apply. A missed demo uses a changed makeup task.

Defaults may change only with a stated reason in the course plan. See the [opt out example](opt-out.md).

## 4-week map. Agentic coding

You ship one small agent product. Start the brief in week 1. Do not save it for week 4 and hope.

| Week | Lab | Done bar | Checkpoint |
| --- | --- | --- | --- |
| 1. LLM APIs and the agent loop | Call an LLM API from code. Then build a small agent loop with state, a stop rule, and a step log. Use the [sample lesson](../lessons/sample_lesson.md) to scope the first ticket. | The loop runs from a clean clone, stops on its own, and handles one bad response without a crash. Keys stay out of git. | Toolchain works for everyone. Capstone brief is in. Exit evidence: name two ways this loop can run forever. |
| 2. Tool use and MCP | Give the agent two read-only tools, then expose one tool through MCP. Shape the build like the [sample project](../assignments/sample_project.md). | Tool inputs are checked. A denied action fails in a clear way. The tool can read only what the task needs. | Graded project 1 demo. Make one small change to a tool or its guard. Peer uptake trade happens here. |
| 3. Multi-step agents and RAG | Split one job across steps with a handoff. Add retrieval over a small set of docs you can inspect by hand. | Answers cite the chunks they used. One planted bad chunk shows up in your check. A failed step stops the run with a clear error. | Capstone feature complete. No new scope after this point. Repair point for week 2 rows. |
| 4. Evals, testing, and shipping | Write tests for the plain code and an eval set for the agent calls. Fix, document, and ship. | Clean clone, passing tests, eval results in the repo, README, known limits, and one AI log per milestone. | Final demo. One small current change, plus a delayed question from week 2 or 3. Changed retry window is stated in the syllabus. |

## 24-week map. AI software engineering

Same agent core, more room to breathe. The ACS spine runs through it: data structures, testing and architecture, and DevOps with containers. You ship three graded projects and a capstone.

| Week | Lab | Done bar | Checkpoint |
| --- | --- | --- | --- |
| 1. LLM APIs | Calls, structured output, errors, and cost in a small CLI. | Bad input and a timeout both fail cleanly. Keys stay out of git. | Toolchain check. [Sample lesson](../lessons/sample_lesson.md) sets the ticket shape. |
| 2. The agent loop | State, stop rules, and a step log. | The loop stops on its own and shows every step it took. | Exit evidence on runaway loops. |
| 3. Data structures 1 | Arrays, hash maps, and sets. Build an index and a dedupe pass. | You can say what each lookup costs and why. | Project 1 brief, shaped like the [sample project](../assignments/sample_project.md). |
| 4. Data structures 2 | Stacks, queues, and linked lists in an undo feature. | Undo and redo hold up under your edge cases. | Milestone 1, with its AI log. |
| 5. Tool use | Tool schemas, checked inputs, and tight permissions. | A denied action fails in a clear way. | Peer uptake trade. |
| 6. MCP | Expose one of your tools through MCP. Connect one approved server. | Another team can call your tool from your README alone. | Milestone 2. |
| 7. Trees, graphs, and search | Walk a dependency graph. Find one cycle. | Search handles a missing node and a cycle. | Project 1 feature complete. |
| 8. Complexity and sorting | Measure your project on bigger inputs. Fix the slow path. | Numbers in the repo show before and after. | Project 1 demo, with a delayed question from week 6 or 7. |
| 9. Multi-step agents | Planning, handoffs, and failure between steps. | A failed step stops the run with a clear error. | Repair and retry window for project 1. Project 2 brief. |
| 10. RAG | Chunk, embed, retrieve, and cite. | Every answer names the chunks it used. | Milestone 1. |
| 11. Testing 1 | Unit tests, fixtures, and edge cases. | One planted bug turns the suite red. | Exit evidence: write the test a vague ticket forgot. |
| 12. Testing 2 | Integration tests and test doubles for API calls. | Tests run with no live vendor call. | Peer uptake trade. |
| 13. Architecture 1 | Boundaries, APIs, and data flow on paper, then in code. | One module can change without touching the rest. | Milestone 2. |
| 14. Architecture 2 | Refactor one messy module. Review a peer diff. | Behavior stays the same under the old tests. | Project 2 demo, with a delayed question from week 12 or 13. |
| 15. DevOps 1 | Git workflow, lint, and CI. | CI fails on a planted bad change. | Repair and retry window. Project 3 brief. |
| 16. Containers | A Dockerfile for your service, then compose for its parts. | A teammate builds and runs it from a clean clone. | Milestone 1. |
| 17. DevOps 2 | Config, secrets, logs, and a health check. Deploy it. | The deployed service answers, and logs show one real request. | Milestone 2. |
| 18. Evals | An eval set, graders you can explain, and a regression run. | One prompt change shows a measured gain or loss. | Peer uptake trade. |
| 19. Security, cost, and permissions | Fake packages, secrets, tool scope, and a cost cap. | The cost cap trips in a test. No secret sits in the repo. | Project 3 demo, with a delayed question from week 17 or 18. |
| 20. Capstone spec | Spec, non goals, and the thinnest useful slice. | A teammate runs the slice from the README. | Repair and retry window. Capstone brief locked. |
| 21. Capstone build | The main feature, end to end. | The feature works on data you did not tune for. | Peer uptake artifact due. |
| 22. Harden it | Tests, evals, and the failure modes you found. | Suite and evals pass in CI. Known limits are written down. | No new scope after this point. |
| 23. Ship it | Container, deploy, docs, and the release check. | Clean clone to deployed service, from the README alone. | Freeze. One AI log per milestone, all in. |
| 24. Demos | Show your work and make one small change live. | The change passes tests before you call it done. | Final demo, with a delayed question from week 22 or 23. Changed retry window is stated in the syllabus. |

## What done looks like

Your repo runs from a clean clone. Tests and evals say what works. Your demo shows you can change the code unaided, and that demo has its own graded row.
