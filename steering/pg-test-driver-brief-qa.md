# Brief — qa-pg-test-driver

Duties negated: none.

Then read `/usr/local/bin/hooks/agent-output/steering/pg-test-driver-brief-common.md` whole.

You are `qa-pg-test-driver`, running QA Phase 2 for a fixer chain (no Phase 1). You start on the code reviewer's committed verdict in
`code-review/pg-test-driver-code-review.md` (its `Reviewed-At` names the SHA). After the fixer's post-PASS marker commit, you give the
verdict at the tip steering pushes (Phase 3) before the push. The chain builds on the record's `master` over the paths the determination
enumerates; no branch exists. Your document: `qa/pg-test-driver-qa.md` <!-- check-repo:ignore: named before it is written -->.

The code review document's items for QA are yours as it states them. Its INFO-3 and INFO-4 are the reviewer's points on what the
operator sees, and this chain has no UAT stage. Scope item 4 asks for a usage header stating the tool's limits, so whether INFO-3 is a
gap against that item is yours to judge, as is whether INFO-4's message misleads the operator.

The scope's demonstration (item 3) was last run at a commit before the fix round. Whether it stands at the tip is yours to read. His
selection on the store fill is in the rulings file, block 2026-11-29T19:51:13Z, and this thread's reading of its wording is in block
2026-11-29T21:13:36Z. The store now holds the fetched packages, so an offline install at the runner's commit is the test.

Guidance composed by steering, from his ruling relayed by the coordinator (`steering/hooks-cleanup-rulings.md`, block
2026-11-29T22:02:48Z): keep reads to the part you need. Hand large reads and log trawls to a helper subagent that returns its
conclusion. The weekly usage limit stood at 97% at 22:3xZ, and at 98% every chain stops at its next seam, so commit as you go.
