# Brief — code reviewer, plan 020 (the editor rebuild)

Duties negated: none.

Common part: `/usr/local/bin/hooks/agent-output/steering/020-brief-common.md`, read whole. Rulings: `steering/020-rulings.md`
(index of what is in force: `steering/020-standing.md`).

From `steering-020`, written 2026-11-27T02:1xZ. Your session name is `code-reviewer-hooks-020` (category `slate-editor-rebuild`).

- **What you review:** plan 020 (`planning/020-slate-editor-rebuild.md`, revision 8, record `2db817c6`), milestone M2, on the
  implementer's committed document `implementation/020-slate-editor-rebuild-m2-implementation.md` (record `805bb498`), its
  `Handoff-At` field naming the tree. Its Outstanding Items carry the implementer's stated deviations; read them there.
- **Standing rulings that bear on review:** rulings block "2026-11-26T13:41Z" (AC-2.11's operations limb: a finding on it below HIGH
  is a stated limit carried to QA Phase 2; a HIGH finding goes to `steering-020` by SendMessage).
- **Runs:** the website tree is the implementer's; run nothing there that writes. A build or suite run of your own goes in an
  isolated export with its own install. The box has had out-of-memory kills today and swap is near full: one heavy run at a time,
  `--maxWorkers` on every vitest run, MemoryMax sized to `free -m` available at launch (rulings block "2026-11-26T17:35Z").
- **Deliver to:** on APPROVED, QA (`qa-hooks-020`), whose Phase 2 starts on your committed verdict; on REJECTED, the implementer
  (`implementer-hooks-020`), or `steering-020` when no session of that name is listed. Send owner-needing items and spawn cues to
  `steering-020` by SendMessage.
