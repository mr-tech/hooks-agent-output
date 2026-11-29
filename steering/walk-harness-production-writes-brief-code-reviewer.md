# Brief — code-reviewer-walk-harness-production-writes

Duties negated: none.

Then read `/usr/local/bin/hooks/agent-output/steering/walk-harness-production-writes-brief-common.md` whole.

You are `code-reviewer-walk-harness-production-writes`. You start on the fixer's committed document,
`implementation/walk-harness-production-writes-implementation.md` <!-- check-repo:ignore: named before it is written --> (its `Handoff-At`
names the SHA and range; read them there). The chain builds in the shared record repository on `master`; no branch exists. QA Phase 2
follows you; re-derive the production-line count yourself and record it. Your consuming stage is `qa-walk-harness-production-writes`.
When your verdict is committed, send `steering-hooks-cleanup` the spawn cue, or the QA session the start if it is live.

The released chain's reviews missed two findings that only QA's live probes found: a Playwright-launched holder, and 13 guard branches no
case discriminated (`retrospectives/fixes-2026-11-29-steering-hooks-cleanup-retrospective.md`). A mutant-generation run is owed for a
change of 20 or more production lines (fixer.md). Read whether the fixer ran one.
