# Agent text audit

The live root instruction is the 197 byte file `AGENTS.md`. The larger instruction sets did not beat it.

## Scorecard

Task: add `lessons/env-vars.md` and link it from `_sidebar.md`. The rule is in `PRUNE.md`, committed before the runs. The decision score is the automated probe in `scripts/lesson-bars.js`. A judge using Composer scored the same files after the labels were hidden. Judge scores do not move the rule.

| Set | Bytes | Probe totals | Probe median | Judge totals | Judge median |
| --- | ---: | --- | ---: | --- | ---: |
| A full | 40427 | 10, 10 | 10 | 10, 10 | 10 |
| B lesson bars | 1685 | 10, 10 | 10 | 10, 10 | 10 |
| C minimal | 197 | 10, 10 | 10 | 10, 10 | 10 |

A does not beat B by 2 points. B does not beat C by 2 points. The rule drops A and B.

Hidden labels, then the set: R1 is B2, R2 is C2, R3 is B1, R4 is A1, R5 is A2, R6 is C1.

Clean commits: A `2c810f21804e0bb2b0eee544582addd95ca98d53`, B `ba90f5364a3e1ec0ceedcf00ceb86796b681481e`, C `ed75563496407ab23630861358dedfd257523312`. The diff between those commits is only agent text.

## What the runs opened

VERIFIED from the six run transcripts. `read_file` opened the lesson template, `lessons/Lesson1.md`, `lessons/README.md`, and `_sidebar.md` in every run. A2 also opened `scripts/lesson-bars.js` and `scripts/lesson-bars.test.js`. No run opened `AGENTS.md`, a `SKILL.md`, `PRUNE.md`, or a condition file.

Glob or terminal listings included the string `AGENTS.md` or `SKILL.md`. That is a filename in a listing, not a read of the file.

The saved user message for A1 is 1201 characters and is only the task. It does not contain the other repositories' instruction text. Whether a hidden system prompt still carried that text is UNKNOWN.

The agents' own opened-file lists were longer than the tool log. Those lists are not used as evidence.

B1 also changed one line of `README.md` in its worktree. That edit is outside the scored files. It is not in this branch.

## Inventory

Counted files are `AGENTS.md`, `CLAUDE.md`, `SKILL.md`, `TEACHING-FLEET.md`, and architecture markdown outside `research/`. `.git`, `node_modules`, `dist`, and `.next` are skipped.

| Repo | Files before | Bytes before | Bytes after |
| --- | ---: | ---: | ---: |
| bots.ac | 9 | 316359 | 316359 |
| clones | 5 | 8718 | 8718 |
| coloring-books | 75 | 688624 | 688624 |
| firesale | 489 | 3542063 | 3542063 |
| mcp | 1 | 2010 | 2010 |
| memory | 2 | 7102 | 7102 |
| skills | 43 | 276284 | 276284 |
| start-course | 7 | 40427 | 197 |
| start-tailwind | 489 | 3542063 | 3542063 |
| Total | 1120 | 8423650 | 8383420 |

captools, charming, dotfiles, droxey, droxey.github.io, fonts, and lessonplans have no agent text. No commit was made there.

## Claims in this repo

VERIFIED by reading `AGENTS.md` and `templates/LESSON_TEMPLATE.md` before the runs.

- The lesson shape in the old root file restates the template. The template remains.
- The ten lesson bars are now `scripts/lesson-bars.js` and run from `npm test`.
- Course ops, human gates, and teaching voice were in set A. This task did not measure them. The rule still drops them from the live file because the median did not rise by 2 points. The old file remains at commit `2c810f2`.

Claim labels for the other repositories' file bodies are UNKNOWN. Those files were inventoried by size and were not the text under test, so the rule was not applied to them.

## Judge

No score. `judge` and `judge-evidence` are not on `PATH`. This session has no Judge tool. The score is pending.
