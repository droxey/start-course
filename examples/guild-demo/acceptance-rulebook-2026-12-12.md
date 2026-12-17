# Rulebook prose pass

**Date:** December 12, 2026, America/New_York
**Rule source:** `agents_write_public_content.md` on `master`, merged into this branch before the edit.

## What changed

`README.md`, `slides.md`, and `practice/guide.md` now follow the public writing rules for ranges and sentence breaks.

- Ranges use the word "to". Example: "3 to 5 minutes".
- Prose semicolons are periods.
- The quoted Say paragraphs are unchanged. The narration word counts in `validation-pass3.md` still apply.
- Git commands, Tasks, and the exact support-hours line are unchanged.

## Checks run with this edit

| Check | Result |
| --- | --- |
| `python3 practice/git_lab.py demo` | Four checks passed. |
| `python3 -m unittest discover -s practice -p 'test_*.py'` | 10 tests passed. |
| `markdownlint-cli2` v0.24.2 with `.markdownlint.json` | 0 issues on the four edited Markdown files. |
| `npm test` and `npm run check-links` | Passed. Local links resolve. |
| `python3 build_standalone.py` | Built. The generated HTML was not committed. |
| Headless Chrome at `http://127.0.0.1:8765/` | Slide 1 and slide 8 rendered at 1440 by 900. Slide 8 shows "3 to 5". The other six slides and the portrait size were not rechecked in this pass. |

## Still unknown

Live Guild-demo timing is not measured. A new pass-3 Judge run was not submitted. PR #52 stays a draft until those gates have evidence, or until Dani accepts the narrower offline scope.
