# ACS example, medium. Data structures, an LRU cache

This is the medium filled example for a new course. It does not describe a live course, and it carries no live course dates, rosters, or grades.

The shape matches the easy and hard examples. Trace first. Build in milestones. Grade product, target knowledge, and demo in separate rows. Here you use that shape for two structures and one shared invariant.

A cache holds 3 items. You put in A, B, and C. You read A. Then you put in D.

Predict it before you code anything. Which item leaves?

B leaves. Reading A made A recent again, so B became the least recently used item. If your code evicts A, your cache tracks age. It does not track use.

## What you build

Your team builds an LRU cache in Python 3, standard library only.

1. `get(key)` returns the value and marks the key as most recently used. A missing key returns `None`.
2. `put(key, value)` adds or updates a key and marks it as most recently used.
3. A put past capacity evicts the least recently used key.
4. Capacity is at least 1. A smaller capacity raises `ValueError`.
5. One command runs the tests from a clean clone: `python3 -m unittest -v`.

Build the core from a hash map and a doubly linked list. Skip `OrderedDict` and `functools.lru_cache` for the core, please. They already solved the problem I am asking you to learn.

## Target knowledge

Each person shows this knowledge. The team repo alone does not show it.

1. Say what the hash map does and what the linked list does. The map finds the node. The list holds the order.
2. Trace a get, an update, and an eviction by hand.
3. State the invariant. Every key in the map sits in the list exactly once, and the list runs from least to most recently used.
4. Explain the cost. Get and put run in average O(1) time, and moving a node you already hold takes O(1) pointer work.
5. Name one edge case and the test that covers it. Capacity 1 and updating a key you already hold are good places to look.

## Correctness stays separate

Correctness and target knowledge get separate rows. The demo gets its own row too.

| Row | Evidence |
| --- | --- |
| Correctness | The cache meets the five product rules above. Tests pass from a clean clone. |
| Target knowledge | You trace the map and list, state the invariant, and explain the cost. |
| Individual demo | You make one small change and answer one delayed question, unaided. |

Passing tests can earn the correctness row. Passing tests alone never earn the target row. A green suite with no trace is partial at best.

Rows use demonstrated, partial, or not yet. No unvalidated model label decides a grade, a group, or an intervention.

## Exit evidence

The lesson ends with 5 minutes of exit evidence. Work alone, with no AI tool and no teammate help.

Capacity is 2. You put `x=1`, then `y=2`. You read `x`. You put `z=3`.

1. Which key leaves?
2. What does the hash map give you here?
3. What does the linked list give you that the map cannot?

Three short answers. I read these before I plan the next repair, so a wrong trace helps me more than a copied right one.

## Milestones

Your instructor sets the dates.

| Milestone | Your team hands in |
| --- | --- |
| 1. Trace first | A hand trace of the A, B, C, D case above, plus your node and map design. No cache code yet. |
| 2. First slice | `get` and `put` work with no eviction. Tests cover a missing key and an update. |
| 3. Peer uptake | One tested idea from another team. See the peer uptake section. |
| 4. Full cache | Eviction works. Tests cover capacity 1, bad capacity, and order after a get. README shows the test command. |
| 5. Demos | Each person gives an individual demo. |

The sample process floor is five commits per person, spread across the milestones. The floor shows work happened over time. More commits do not mean more learning, and commits, chat, hours, and AI output never count alone.

## AI boundary

Read this before you start.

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

1. Name the peer idea in one or two sentences. A sentinel node at each end is a classic one.
2. Say what you tested.
3. Show what changed in code or tests.
4. If you rejected the idea, show the test and say why.

One tested idea beats twenty comments. Message count earns no row.

## Individual demo and delayed question

Each person demos alone for 5 to 7 minutes. Demos run live by default, with another format when needed. Bring the team repo at the submitted commit.

1. Make one small current change your instructor names. One example is `peek(key)`, which reads a value and leaves the order alone.
2. Answer one short delayed question from work 1 to 2 weeks back. Expect a changed case. One shape is a hash map trace where two keys land in the same bucket.

You may read your own code and tests. Say your plan out loud before you type, then run the tests before you call the change done. If `peek` moves the node, you will see it in the order test. Good. That is what the test is for.

The next project demo holds one delayed item from this cache, 1 to 2 weeks later. Expect a changed case there too, such as a capacity change on a cache that already holds items.

## Repair and retry

Partial or not yet gets one targeted repair. Your instructor names the one row to repair first. Maybe your trace is fine and your cost story falls apart. Then the repair is cost, and only cost.

Then you get one changed retry in the course window. The syllabus states the window. The retry task differs from the first task, it stays unaided, and it can recover the demo row. Disclosed AI may help with repair study.

## Access

The target knowledge stays the same for everyone. We can adjust the time, format, or window, and approved accommodations apply. If you miss your demo, you get a changed makeup task. Tell your instructor as early as you can.

## For the instructor

Students get the plain rules above. Citations, limits, and audit steps stay in the instructor pack, which is optional reference beyond one tracker and one audit page.

Report progress by section or cohort, assignment, and milestone. Pooled totals never stand alone. Real tracking lives in a private spreadsheet only, with no student data in the course repo. Make no causal claim without a fair comparison.
