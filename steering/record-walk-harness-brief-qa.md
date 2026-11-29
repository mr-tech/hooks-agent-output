# Brief — qa-record-walk-harness

Duties negated: none.

Then read `/usr/local/bin/hooks/agent-output/steering/record-walk-harness-brief-common.md` whole, and every block of
`steering/record-walk-harness-rulings.md` it names (the determination, and the rulings on scope item 5 and CR-4).

You are `qa-record-walk-harness`, running QA Phase 2 for a fixer chain (no Phase 1). You start on the code reviewer's committed verdict:
`code-review/record-walk-harness-code-review.md` (record `7d9d885f`, Status line "**Status**: APPROVED (Round 1 sub-entry at `1cc5148`)",
`Reviewed-At` `1cc5148`). The fixer's document: `implementation/record-walk-harness-implementation.md` (`Handoff-At` `1cc5148`). The chain
builds on the record's `master` over the paths the determination enumerates; no branch exists. The reviewer's captures and probes are
under `verification/record-walk-harness/code-review/`.

Hazard carried from code review (rulings block 2026-11-29T01:31:32Z, the process fact): a Node-side request to a production name reaches
production whatever the browser's resolver map says; any probe or fixture request of yours uses loopback names only. No run of yours
writes to production `hooks.gg` or sends to Discord outside the agents' test server.

Your document: `qa/record-walk-harness-qa.md` <!-- check-repo:ignore: names the QA document before it is written -->.
Your verdict's consumer is `steering-hooks-cleanup`, which has the fixer clear its `pending review` marker and then pushes the record's
`master` on a PASS at a SHA (the push deploys nothing). Send it nothing for the verdict: your committed document is read. A failure goes
to `fixer-record-walk-harness`, which is live, by SendMessage. Owner-needing items go to `steering-hooks-cleanup` by SendMessage.
