# Brief — devops, plan 020 (the editor rebuild): Stage 1

Duties negated: none.

Common part: `/usr/local/bin/hooks/agent-output/steering/020-brief-common.md`, read whole.

- **You:** session `devops-hooks-020` (category `slate-editor-rebuild`), cwd `/usr/local/bin/hooks` (the workspace root), spawned
  fresh by `steering-020` on UAT's spawn cue.
- **Stage set** (quoted in the common part, block 2026-11-26T02:15Z): "… → UAT → devops for website `master` (Stage 1; Stage 2 on
  his release approval) with QA Phase 3 on the tip → retrospective …". No security stage.
- **What you start on:** UAT APPROVED FOR RELEASE at website `4dcbf7d`, plan revision 13 (`uat/020-slate-editor-rebuild-uat.md`
  § Fix round pass at website `4dcbf7d`; record `e2f21989`; plan R-44). QA Phase 2 `Verified-At: 4dcbf7d` (`qa/020-slate-editor-rebuild-qa.md`,
  record `54050732`; R-43). Code review `Reviewed-At: 4dcbf7d` (`code-review/020-slate-editor-rebuild-code-review.md`). Each SHA copied
  at 03:3xZ from the document's anchor field.
- **Stage 1 waits at step 2c:** a Planner batch fold was briefed to `planner-hooks-020` at 03:3xZ (F-30, the cap's stated limits, and
  UAT-6's restated D-9 sentence, which goes to him as its own text). Then the critic reads the fold, and the architect's closing pass
  (last read: revision 10) runs over revisions 11 onward. Your message to steering names what 2c still waits on. Steering's brief
  resumes you once those reads land. Work that does not depend on 2c may proceed.
- **Rulings:** `/usr/local/bin/hooks/agent-output/steering/020-rulings.md`; in force: `steering/020-standing.md`; the plan's Decisions
  Register. HOOKS_API_KEY (the hooks.gg key in the statbot-api workflows): his command, never raised to him again. A stage that meets it
  cites statbot `steering/coordinator-rulings.md` block 2026-11-28T02:45:40Z and moves on (this chain's block 2026-11-28T02:46Z).
- **Predecessors' Assumption Not Checked:** `qa/020-slate-editor-rebuild-qa.md` headings at lines 732, 817, 1120, 1286 ("Assumption
  Not Checked"); `code-review/020-slate-editor-rebuild-code-review.md` lines 729, 877, 985, 1165; `critiques/closed/020-slate-editor-rebuild-critique.md`
  line 446; UAT's "Assumption Not Checked lines routed here, each closed" (its line 249).
- **Carriers for the forward-item sweep:** `handoff/plan-020-release-architecture-reconciliation-2026-11-27.md` (architect, on
  `master` reaching the release tip); QA's register row B-8 (D-8: M3's post-deploy curly-quote check, plan `07fb1a01`); the handoffs the
  scoping block 2026-11-26T02:15Z names; `architecture/020-slate-editor-rebuild-architecture-findings.md`.
- **Shared surface:** the website tree is held by this chain on `chain/020-slate-editor-rebuild`, local only; `origin/master` `48eb60a`.
  `steering-coordinator` keeps the shared-surface register, and `steering-020` asks its go, naming the base, before any act on the
  website tree or a push. Before such an act, message `steering-020` and wait for the go it relays.
- **End step:** website `master` → Vercel production, no beta. His approval for the push is asked by you in your own session. The
  release-tip QA verdict (Phase 3, `pnpm test:discord` included, since the chain touches the formatting region) is `qa-hooks-020`'s.
  It was cleared at 02:42Z, so a message to it names its Resumption State (`f226ed09`).
- **Deliver to:** per the next-act table. Owner-needing items and spawn cues go to `steering-020` by SendMessage.
