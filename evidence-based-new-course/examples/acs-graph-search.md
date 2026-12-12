# ACS example, hard. Data structures, graph search

Hey y'all. This is the hard ACS example for a new course. It does not describe a live course. It carries no live dates, rosters, or grades.

The shape matches the easy and medium examples. Trace first. Build in milestones. Grade product, target knowledge, and demo in separate rows. Here you use that shape to choose a search and defend the path.

A depends on B and C. B depends on D. C depends on D. D depends on B.

Predict it before you code. Can you build A? Where is the cycle?

You cannot build A. B and D wait on each other. Your tool must name that cycle.

## What you build

Your team builds a dependency checker in Python 3. Use the standard library only.

1. `add_edge(item, needs)` records one directed edge.
2. `reachable(start)` returns every item the start can reach.
3. `shortest_path(start, goal)` returns one shortest path by edge count, or `None`.
4. `find_cycle()` returns one cycle, or `None` when the graph has none.
5. A missing start or goal raises `KeyError`.
6. One command runs the tests from a clean clone: `python3 -m unittest -v`.

Store the graph as an adjacency list. Use breadth first search for shortest path. Use depth first search with states for the cycle check.

## Target knowledge

Each person shows this knowledge. The team repo alone does not show it.

1. Trace the queue, visited set, and parent map for one search.
2. Say why breadth first search finds a shortest path by edge count.
3. State the cycle invariant. A gray node sits on the current depth first path.
4. Explain the cost. Each search takes O(V + E) time with an adjacency list.
5. Name one edge case and its test. A self loop is a good place to look.

## Correctness stays separate

| Row | Evidence |
| --- | --- |
| Correctness | The checker meets the six product rules. Tests pass from a clean clone. |
| Target knowledge | You trace both searches, state the invariant, and explain the cost. |
| Individual demo | You make one small change and answer one delayed question, unaided. |

Passing tests can earn the correctness row. Passing tests alone never earn the target row.

Rows use demonstrated, partial, or not yet. No unvalidated model label decides a grade, a group, or an intervention.

## Exit evidence

The lesson ends with 5 minutes of exit evidence. Work alone, with no AI tool and no teammate help.

Edges are A to B, A to C, B to D, and C to E. D also points to E.

1. What is one shortest path from A to E?
2. When do you mark a node visited?
3. Why does that timing matter?

Three short answers. A wrong trace helps me plan the next repair.

## Milestones

Your instructor sets the dates.

| Milestone | Your team hands in |
| --- | --- |
| 1. Trace first | Hand traces for breadth first and depth first search. No checker code yet. |
| 2. First slice | Reachable and shortest path work. Tests cover a missing node. |
| 3. Peer uptake | One tested idea from another team. |
| 4. Full checker | Cycle check works. Tests cover a self loop and a clean graph. README shows the test command. |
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

1. Make one small current change your instructor names. One example is `dependents(item)`, which lists direct incoming edges.
2. Answer one short delayed question from work 1 to 2 weeks back. Expect a changed graph.

Say your plan before you type. Run the tests before you call it done.

The next project demo holds one delayed item from this graph, 1 to 2 weeks later.

## Repair and retry

Partial or not yet gets one targeted repair. Your instructor names the one row to repair first.

Then you get one changed retry in the course window. The retry differs from the first task. It stays unaided. It can recover the demo row. Disclosed AI may help with repair study.

## Access

The target knowledge stays the same for everyone. We can adjust the time, format, or window. Approved accommodations apply. If you miss your demo, you get a changed makeup task.

## For the instructor

Students get the plain rules above. Citations, limits, and audit steps stay in the instructor pack.

Report progress by section or cohort, assignment, and milestone. Pooled totals never stand alone. Real tracking lives in a private spreadsheet only, with no student data in the course repo. Make no causal claim without a fair comparison.
