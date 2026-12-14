# Live Guild-demo acceptance

**Decision: UNKNOWN.** No live roles or model calls were made. No human learner timed the lab. Keep PR #52 in draft.

- Source commit: `dfa84111f9fd5aa10ad377b5dc04a453ce1c4f3e`
- Evidence recorded: 2026-12-10T05:47:22.248Z
- Access: [deployment record](https://github.com/droxey/bots.ac/blob/main/deploy/caprover/README.md) documents a protected Guild-demo installation; the candidate returned a sign-in requirement. Its UI, working model, and selectable machine were not verified. The public Guild-demo site was not a test console. The staging host did not permit reading the observer report. No credentials, permissions, or infrastructure were changed.
- Actual model/version, requests and replies, and elapsed times: not observed. No raw live receipts exist.

| Core segment | Budget | Observed live or human time |
| --- | ---: | --- |
| Ticket introduction | 2 min | Not measured |
| Agent setup | 5 min | Not measured |
| Draft, review, inspect, revise, final review, and instructor Git demo | 8 min | Not measured |
| Learner Git exercise | 10 min | Not measured |
| Debrief | 3 min | Not measured |
| Shared buffer | 2 min | Not measured |
| Core total | 30 min | Not measured |

Slide 8 is optional and excluded. From this exact checkout, `python3 practice/git_lab.py demo` passed all four checks, all ten Git regression tests passed, and a separate **scripted** submission also passed the actual checker: `docs/support-hours`, `b90b03ed700a1e082cd77e9d67ffa90f47acd8cc`. The [command output](acceptance-results.json) is technical evidence only, not a learner trial or a live Git-demo timing.

## Authenticated browser access check

At 2026-12-10T12:33:56.576Z, the user-authorized read-only TinyFish run to `https://bots.ac/` completed in 33 seconds and reported **Cloudflare HTTP 521** before the Guild-demo UI loaded. This records an origin connection error observed during the check, not a diagnosis of the cause or proof that sign-in succeeded. Model and machine availability were not observable. No prompts or settings were submitted. Run duration is browser automation time, not lesson timing. See the [sanitized receipt](acceptance-results.json).

## To close the gate

1. Use an authorized existing Guild-demo test instance with a working model and selectable machine. Follow the [practice guide](practice/guide.md).
2. Record the four sequential live requests and replies with model IDs, wall-clock start/end, durations, and retries. If the review uses the fixed sample, keep the generated draft separately and explicitly label which input the reviewer saw. Expect the reviewer to identify both the missing branch name and the missing full SHA. Independently check that the accepted revision preserves the full Git contract, not just the two fields the reviewer checks.
3. Time the full core with a real learner. Record the branch they actually submit, the full SHA, and the checker’s complete output. The checker assumes a branch name rather than accepting it as an argument, so record the learner-supplied branch separately. Keep raw receipts with the tested source identity.
