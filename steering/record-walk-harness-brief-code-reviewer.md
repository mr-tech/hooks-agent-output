# Brief — code-reviewer-record-walk-harness

Duties negated: none.

Then read `/usr/local/bin/hooks/agent-output/steering/record-walk-harness-brief-common.md` whole.

You are `code-reviewer-record-walk-harness`. You start on the fixer's committed document,
`implementation/record-walk-harness-implementation.md` (its `Handoff-At` names the SHA and range; read them there). The chain builds in
the shared record repository on `master`; no branch exists. The determination's stage set has QA Phase 2 after you (the tool adds 20 or
more production lines); re-derive the production-line count yourself and record it.

Your document: `code-review/record-walk-harness-code-review.md` <!-- check-repo:ignore: names the reviewer's document before it writes it -->.
On an APPROVED verdict at a SHA, send `steering-hooks-cleanup` the spawn cue for `qa-record-walk-harness` (no QA session is live yet);
nothing else about the verdict is sent — your committed document is read. A REJECTED round goes back to `fixer-record-walk-harness`,
which is live, by SendMessage.
