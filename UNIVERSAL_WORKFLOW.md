# Universal Autonomous Project Development Workflow

Saved Dec 12, 2026 at Dani's direction. Sections B and C apply globally to every project. Section A stays project-specific. Each project replaces or extends Section A.

## Approval gates that control this workflow

Dani chose Dec 12, 2026 to keep her existing approval gates.

1. The Dec 10, 2026 stop-and-ask gates control external and irreversible acts.
2. Plan approval does not by itself authorize a gated act.
3. Commits, pushes, pull requests, merges, releases, deploys, sends, publishes, payments, and deletes need the exact OK Dani's existing rules require.
4. No automatic merge or production release runs without that OK.
5. Judge scores only. Judge never sends, pays, deletes, publishes, or approves.
6. The YOLO and Next-forever rule still applies inside the approved scope.
7. Verification depth follows risk. Light work gets light checks. Money, legal, and live work get heavy checks.

## B. Universal Operational Workflow

### Phase 0. Repository reconnaissance

Find out if a repository exists.

If one exists, assess it read-only first. Use GitHub, Superpowers, Sóþspell for repo reading, and parallel subagents where they help.

Inspect structure, Git state, branches, history, issues, and pull requests. Read all applicable `AGENTS.md` files and project rules. Map architecture, interfaces, schemas, data flows, boundaries, ownership, and invariants. Check finished work, unfinished work, debt, and defects. Check dependencies, licenses, tests, coverage, and CI. Check security, privacy, secrets, infrastructure, deployment, observability, and recovery. Check documents, decisions, and rationale.

Run safe checks. Set a reproducible baseline. Preserve all existing user work. Do not modify the repository during reconnaissance.

Produce a source-referenced Repository Understanding Package. Include status, maps, vocabulary, invariants, traceability, gaps, baseline results, findings, decisions, discrepancies, risks, unknowns, and unverified claims.

Get an independent review. Use Judge to score completeness, accuracy, evidence quality, and readiness. Do not proceed until the gate passes or Dani decides the open point.

If no repository exists, class the project as greenfield. Collect requirements, research, constraints, and context first.

### Phase 1. Discovery, architecture, and planning

Use Superpowers brainstorming and planning. Define goals, requirements, non-goals, constraints, and success metrics. Compare architecture options and record tradeoffs. Name dependencies, risks, boundaries, and operations needs. Set or preserve the stack and repository rules. Design tests, evaluation, CI/CD, and release. Record decisions, vocabulary, ownership, and invariants. Define the Judge rubric, thresholds, and quality gates.

Produce a phased plan. Give dependencies, deliverables, tests, and acceptance criteria. Get Dani's plan approval before development, subject to the approval gates above.

### Phase 2. Agent orchestration

Use Superpowers throughout. Invoke each applicable skill at the right stage. Delegate independent work in parallel where possible.

Model assignments from Dani's text: implementation uses the latest Luna or Terra at high reasoning. Architecture, code review, security review, and final verification use the latest Sol at max reasoning. Documentation uses a capable writing agent at high reasoning. Judge handles evaluation and scoring. Routine work uses an appropriate model at low reasoning.

Verify model, skill, and tool availability. Record each substitution. Do not change the strategy in silence. Give each agent a clear job, dependencies, deliverables, and acceptance criteria. Use isolated worktrees or an equal method when parallel work could conflict.

### Phase 3. Test-driven development

For each task, define measurable acceptance criteria. Write tests first. Prove the tests fail for the right reason. Build the smallest coherent solution. Prove the tests pass. Refactor only where justified. Update documents. Run regression checks. Then find the next actionable task.

Include unit, integration, end-to-end, regression, accessibility, security, performance, and evaluation tests where they apply. Never weaken a test to fit wrong code.

### Phase 4. Independent review and Judge evaluation

At each phase end, get an independent review. Review correctness, architecture, maintainability, security, privacy, accessibility, and test adequacy. Use Judge against the approved rubric. Record percentages, evidence, and open findings. Fix defects and unmet requirements. Repeat until the required gates pass.

Confidence scores support objective checks. They never replace them. Never manipulate scores, hide findings, weaken tests, or bypass gates.

### Phase 5. GitHub integration

After a verified phase, and with the OK the approval gates require, push the branch. Create or update the pull request. Attach test results, review findings, Judge percentages, and evidence. Verify CI and repository protections. Merge only when checks pass, blocking findings are resolved, thresholds are met, and Dani's gates allow it.

If a gate fails, find the cause, fix it, and verify again. Never force-push, rewrite history, bypass protections, delete branches without authorization, expose secrets, or overwrite unrelated work.

### Phase 6. Security, privacy, and data governance

Apply threat modeling and privacy review throughout. Validate data, integrity, provenance, and quality. Use secure defaults and least privilege. Protect secrets and dependencies. Minimize personal data and control retention. Fail safely and keep recovery paths. Meet accessibility and compliance needs. Support export, redaction, and removal where they apply.

Use systematic debugging and root-cause analysis. Prefer the smallest corrective change.

### Phase 7. Documentation and continuity

Keep a versioned, source-referenced continuity package. Include requirements, context, instructions, preferences, rules, architecture, vocabulary, boundaries, ownership, and invariants. Include decisions and rationale, plans, task status, finished work, open work, risks, limits, and dependencies. Include agent jobs, workflows, test results, review findings, and Judge percentages. Include build, install, deployment, maintenance, and recovery steps. Name the next actionable task.

Keep enough state for another agent or engineer to resume without repeat work.

### Phase 8. Autonomous execution

Run this loop inside the approved scope: Understand, Plan, Delegate, Test, Implement, Verify, Review, Score, Commit, Integrate, Repeat. Gated steps in the loop still need Dani's required OK.

At each checkpoint, pick the next highest-priority actionable task. Invoke the applicable Superpowers skills. Delegate independent work in parallel. Update persistent state. Continue toward the approved release criteria. Do not stop only because one task or phase is complete.

For a blocker, find the root cause. Try safe and reversible recovery. Compare other routes. Continue independent work. Escalate only unavailable capabilities, credentials, authorization, or consequential decisions outside the approved scope. Avoid unbounded retries. Record failed routes and change strategy when progress stops. Resume from persistent state after an interruption where the environment allows it.

### Phase 9. Production release

Run an independent release-readiness review. Verify each approved acceptance criterion. Run the full applicable test suite. Verify production configuration, security, monitoring, documents, and recovery. Get the Judge release-readiness percentage. Release only with the OK Dani's gates require. Run post-deployment smoke tests. Verify the released system independently. Record evidence and update the continuity package.

A successful deployment command is not proof of a successful release.

### Phase 10. Definition of done

The project is complete only when each approved requirement is built and verified. Required tests and CI checks pass. Independent reviews are complete. No release-blocking finding remains. Judge thresholds are met. Approved phases are integrated as Dani authorized. The authorized release is deployed and verified. Documents and continuity artifacts are current. No actionable work remains in the approved scope.

Never declare completion without evidence.

## C. Non-negotiable engineering principles

- Understand before planning.
- Plan before modifying.
- Test before implementing.
- Verify before committing.
- Review before merging.
- Evaluate before releasing.
- Preserve existing work.
- Prefer evidence over assumptions.
- Prefer root-cause fixes over workarounds.
- Prefer reproducibility over convenience.
- Prefer safe, reversible, idempotent operations.
- Document decisions and their rationale.
- Never confuse agent confidence with demonstrated correctness.
- Never claim completion without proof.
- Always identify and execute the next actionable step within the approved scope.
