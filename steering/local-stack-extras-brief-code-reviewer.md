# Brief — code-reviewer-local-stack-extras

Duties negated: none.

Then read `/usr/local/bin/hooks/agent-output/steering/local-stack-extras-brief-common.md` whole.

You are `code-reviewer-local-stack-extras`. You start on the fixer's committed document,
`implementation/local-stack-extras-implementation.md`. Read the SHA and its base in the document's `Handoff-At` and record, not in
this brief. The chain builds in the shared record repository on `master`, and no branch exists. QA Phase 2 follows you: re-derive the
production-line count yourself and record it. Your consuming stage is `qa-local-stack-extras`. When your verdict is committed, send
`steering-hooks-cleanup` the spawn cue, or send the QA session the start if it is live.

Read the work against these:
- **The determination's five scope items and its exclusions.** That is `steering/local-stack-extras-rulings.md`, block
  2026-11-29T23:19:09Z. Whether every change, `CLAUDE.md`'s local-build line included, falls inside its paths and scope is yours to
  judge, not the fixer's word.
- **His selection on `serve`'s env.** That is block 2026-11-29T23:26:31Z of the same file, chosen as "Fake Pusher, keep sign-in". Read
  from the code whether what was built matches its binding content: which keys are faked, which five are passed from `.env.local`
  without being printed, `NEXTAUTH_URL`, and the database. The update-save error after the DB write is a stated limit he accepted. It
  is not a finding.
- **The two fired handoffs**, `handoff/uat-local-stack-test-free-port-race-2026-11-11.md` and
  `handoff/uat-local-stack-down-removes-by-name-2026-11-28.md`, each against its own acceptance.
- **The safety properties.** `serve` and the image server bind loopback alone. `serve` refuses without the tool's own `up` container
  and its moved id range. The real-Docker case never touches `hooks-postgres-local` or a live stack, and removes what it started.
  Nothing prints a value from `.env.local`.

The record-tool chains before this one missed findings that only QA's live probes found
(`retrospectives/fixes-2026-11-29-steering-hooks-cleanup-retrospective.md`). The fixer ran a generated-mutant check, so read its
survivors and their dispositions in its document. Any run of yours that starts a container, `next dev` or a server removes it, and is
capped.
