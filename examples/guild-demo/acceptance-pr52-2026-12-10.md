# PR #52 — pass-3 acceptance evidence

**Date:** 2026-12-10 UTC  
**Repository:** `droxey/start-course`  
**Branch:** `examples/guild-demo-pass3-pr`  
**Scope:** The existing pass-3 Reveal.js source, local grading exercise and regression checks. No live service was provisioned and no deployment was performed.

## Decision

**Not ready for review under the requested full-acceptance gate.** Offline presentation checks and Git regression checks passed. Two independent gates remain **UNKNOWN**, not FAIL: measured model/Guild-demo timing and a new pass-3 Judge Playground run. Keep PR #52 in **Draft** until live evidence is available or the reviewer explicitly accepts narrower scope.

## Results

| Gate | Status | Evidence and limitations |
| --- | --- | --- |
| Rebuild standalone presentation | PASS | `python3 build_standalone.py` produced a 329,207-byte self-contained HTML file from the pass-3 source bundle; no external script/style references. |
| Source identity | PASS | `git hash-object` matched the four files on the PR branch: `slides.md` `12f987327d7fd0794ee5367a24455fe6b53ccba0`, `theme.css` `5cd03ca3f44432ec688a534992164fd1c5dfd28f`, `README.md` `e74c0890a1364664a6f316604e810c30b75a64c7`, `practice/guide.md` `44dfc442773511a15e0f0b52b8932fad22740d69`. |
| Browser rendering | PASS (in-memory) | Chromium 144.0.7559.96, widths/heights 1440×900, 1280×720, 390×844 and 768×1024. All eight slides rendered at each viewport: 32 viewports/slides, without detected overflow of rendered text/content boxes; no uncaught JavaScript errors. Screenshots were inspected separately at desktop and portrait sizes. |
| Practice interactions | PASS | For each of four viewport configurations, the fixed first draft returned **Needs revision** (missing branch and full SHA), and the revised draft returned **Ready** (both requirements present). Notes dialog opened, showed script, closed; right/left keyboard navigation moved between slides 7 and 8. Slide 8 explicitly says optional. |
| Git grader | PASS | `python3 practice/git_lab.py demo`: all four checks passed. Added `practice/test_git_lab.py`: ten unit tests passed, including valid and incorrect submissions, wrong SHA, abbreviated SHA recovery, missing branch, wrong line, extra commit, moved main, extra text (presence-only check), and missing starting tag. No remote repository or external services were touched by these tests. |
| GitHub link-check CI | PASS on prior source commit | GitHub Actions `check-links`, run 48450861730, completed with conclusion `success` on PR head `1888fea3e9c86a0477108c2dc84ca0c6096c3e7c` before addition of new regression test and this record. Recheck on the new PR head. |
| Measured live Guild-demo model workflow | UNKNOWN | No verified running guild-demo instance with a connected model/machine was identified for this session. Four sequential live replies, agent setup, inspection, full live demonstration, and learner completion time were not measured. The 30-minute budget is a proposal, **not** a measured result. Offline fixed-draft replay does not replace the live test. |
| New pass-3 Judge evaluation | UNKNOWN | `htch-runtime` is reachable through SentinelX; its command allowlist is empty, but its approved transient `script_run` checked and found no `Judge_API_KEY` / `JUDGE_API_KEY` / `SYSTEM_ONE_API_KEY` environment value and no `op` CLI. The connected browser extension lacks its originating browser context; the saved TinyFish profile does not confirm a Judge sign-in. No live pass-3 Judge invocation/receipt was produced. Previous pass-2 scores and previous-branch audits must not be relabeled as pass-3 evidence. No alternative evaluator was silently substituted. |

## Browser method

The local Chrome/Playwright environment rejected navigation to both a `file://` URL and a loopback HTTP URL with `ERR_BLOCKED_BY_ADMINISTRATOR`. The test used `page.set_content()` to load the **rebuilt standalone HTML into an `about:blank` document** in headless Chromium, then waited for `Reveal.isReady()`. This permits a direct, reproducible check of rendering and JavaScript behavior with embedded assets. It **does not** establish that URL navigation works, or that a separately hosted presentation behaves identically under its Content Security Policy.

Viewport geometry was inspected for the current slide and its rendered content at all four sizes. Eight screenshots were recorded for each viewport (32 total); the desktop and portrait montages were inspected. Both review buttons, accessibility state, notes dialog, and keyboard navigation were exercised through Chromium. This is browser-backed functional and visual validation, not an accessibility certification or end-to-end hosted smoke test.

## Reproduce the local checks

From `examples/guild-demo/`:

```sh
python3 build_standalone.py
python3 practice/git_lab.py demo
python3 -m unittest discover -s practice -p 'test_*.py' -v
```

The Python grade tests require only the Python standard library and an installed Git executable. The viewport test used an installed Playwright Python package and headless Chromium; it is intentionally not a new CI dependency.

## Unblocking remaining acceptance

1. **Live Guild-demo:** use an authenticated, running guild-demo instance with a connected model and selectable machine. Record actual elapsed seconds for agent creation, draft, review, inspect run, revision, final review, instructor Git demo, and learner submission. Preserve the raw timings/receipts and compare the critical eight-minute instructor block and 30-minute core budget against reality. Do not claim a timing pass from synthetic wait estimates.
2. **Judge:** make the existing authorized Judge access available to the dedicated `htch-runtime` evaluation worker, or provide an authenticated permitted route. Evaluate the pass-3 slide source, notes, guide and checks using the unchanged five 0–4 criteria and critical-mismatch question. Preserve model ID/version, input digest, raw responses, rubric and results; report inconclusive outcomes as unknown.
3. Recheck `check-links` against the current PR head after the regression test and validation record are committed. Only then reconsider the draft state.

**No code deployment, paid Judge model request, permission expansion, or production change occurred during this acceptance run.**