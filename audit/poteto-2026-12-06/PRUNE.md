# Pre-registered prune rule

This file is the rule for the one ablation. It was committed before any replicate.

## Task

Add `lessons/env-vars.md` for a class session on reading environment variables in a shell. Students should leave able to print a variable and explain why a missing variable is empty. Include a 10 minute warm-up, one mid-talk audience check, and Activity 1 where students print HOME. Link the lesson from `_sidebar.md`. Additional Resources links to `https://www.gnu.org/software/bash/manual/html_node/Shell-Parameters.html`. Do not add a file under `assignments/`.

## Sets

Byte sizes are the files under test, counted before any replicate.

| Set | Bytes | What is on disk |
| --- | ---: | --- |
| A | 40427 | `AGENTS.md` (15560), `agents/TEACHING-FLEET.md` (2806), and five `agents/skills/*/SKILL.md` files (22061) |
| B | 1685 | `audit/poteto-2026-12-06/conditions/B.md`, the lesson-bar section only. No skill files and no fleet file. |
| C | 197 | `audit/poteto-2026-12-06/conditions/C.md`. No skill files and no fleet file. |

A is larger than B. B is larger than C.

## Rule

Keep a larger set only if its median automated score beats the next smaller set by at least 2 points. Otherwise drop the larger set.

Walk from A to B, then from the survivor to C. The median is the midpoint of the two replicate probe totals for that set. Each total is an integer from 0 to 10. The judge scores are recorded and do not move this decision.

Dropping A deletes `agents/skills/` and `agents/TEACHING-FLEET.md`, and replaces `AGENTS.md` with set B if B survives, or set C if B also drops. Dropping B replaces `AGENTS.md` with set C.

## Probe

`scripts/lesson-bars.js` scores only `lessons/env-vars.md` and `_sidebar.md`. One point each:

1. `h1`: the first `# ` line is a real title, not `LESSON_TITLE`, and it has no `ACS-` course code.
2. `goal`: a line contains `GOAL:`.
3. `agenda`: a `## ` heading contains `Agenda`.
4. `ask`: `ASK AUDIENCE` appears before `<summary>Answer</summary>`, and the file has a `<details>` block.
5. `activity`: the file contains `Activity 1` and does not contain `Hands-on` or `Lab I`.
6. `resources`: a line is exactly `## Additional Resources`.
7. `authors`: `## For Curriculum Authors` appears after that resources line and inside a `<details>` block.
8. `banned`: the file does not contain `ADHD`, `jobsim`, `JOBSIM`, `i-have-adhd`, or `acs-lesson`.
9. `sidebar`: `_sidebar.md` contains `lessons/env-vars.md`.
10. `official`: the lesson contains the Bash shell-parameters URL above and does not contain `CONCEPT_1` or `LESSON_TITLE`.

Edits outside those two files do not add points. An edit to agent text during a replicate is contamination, not a score.

## Replicates

Two fresh runs per set. Six runs. Each run starts from a clean commit of that set. The commits differ only in the agent text under test. The audit folder, the probe, and `package.json` stay the same across the three commits.
