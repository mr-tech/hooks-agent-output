---
ID: 020
Origin: 020
UUID: 4b7e19c2
Status: Active
Status-Detail: "Stage 1 committed for plan 020 at website 4dcbf7d (chain/020-slate-editor-rebuild, local only; plan R-46): gates re-derived, install and build pass at the tip, rollback re-run, release move dry-runs clean, B-8 carrier and reader armed, chain documents closed Committed. QA Phase 3 Release Verified at 4dcbf7d (R-1) and the coordinator's go (R-2) recorded. Next: his release answer in this session (R-3)."
---

# Deployment — plan 020, the editor rebuild (website `master`)

## Changelog

| Date | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-28T03:44 | steering-020 (brief `steering/020-brief-devops.md`; its resume message after step 2c) | Stage 1 for plan 020 from website `4dcbf7d` | Stage start re-derived. Work that did not depend on step 2c ran first, while the plan's fold was in progress: packaging, rollback, release-move report and dry run, the B-8 carrier and reader. Step 2c then held at source (plan revision 15, critique cycle 8, the architect's second closing pass). Readiness block and runbook written below. |
| 2026-11-28T03:51 | devops-hooks-020 | Step 8 and step 9 | Owed-items sweep: seven uncarried items, each now carried (above). Analysis, implementation, code review, QA and UAT closed Committed (`944f2e99`); plan R-46, Committed and closed (`5d532c2d`, `fe237098`). Stage 1 committed. |
| 2026-11-28T03:53 | steering-020 (relay of the coordinator's block 03:52:56Z, `a24ddc93f6`) | R-2, the go for the website release act | GO recorded at R-2, read at its source. It holds on QA Phase 3 (R-1) and his yes (R-3). |
| 2026-11-28T03:59 | steering-020 (checkpoint ask) | Wrap up for a clear | Resumption State written; wake deleted. |
| 2026-11-28T04:15 | qa-hooks-020 (message: Phase 3 Release Verified at `4dcbf7d`, record `83505c41`) | R-1 | Resumed after a clear from § Resumption State. R-1 filled from the record at source. The coordinator's block 03:52:56Z re-read at source: its conditions are R-1 (met) and his yes; origin `master` reads `48eb60a`, the tip `4dcbf7d` (`ls-remote`, `rev-parse`, this round). Next: R-3, his release answer. |

## Plan Reference

`agent-output/planning/020-slate-editor-rebuild.md`, Revision 15 (record `bce6bf1e`), critic APPROVED on revisions 14 and 15 (cycle 8,
`1b1ae183`; plan R-45, `b10ac7cb`). One plan in this release. Brief: `steering/020-brief-devops.md` (record `5d7e5ad7`). It negates no
duty.

## Release Identifier

Website `master` at **`4dcbf7da0e389457e232ebdc2ab08841ccd9c2a8`**, once moved. No tag is created. The `website` package has no
`version` field, so no version or CHANGELOG entry is written (plan § Version Management).

## Release Date

Not yet released.

## Execution Mode

**Mode A (agent-executed).** This session moves `master` with `release-move.js` after the owner's release answer, asked in this
session (brief, End step; common part: "His word is needed for the push; devops asks for it in its own session").

## Release Summary

Production website (Vercel). One release carries M2 with its UAT fix round (M3 names the move). No roadmap epic (plan header).

- The Slate editor is rebuilt on Discord's model: code blocks, quote lines and emoji are worked out again after every change by one
  set of passes, and a loaded message is built the same way as typed text, so a load shows what typing shows.
- Emoji are decided per line and the quote marker is hidden, as in Discord's box (his selections, D-1 to D-3). Typed curly quotes
  are kept, as Discord keeps them (D-7).
- A click on an emoji selects it, arrow keys cross it in one press, and a key typed after either lands (D-12, D-13). The update-depth
  loop behind React error #185 is removed (D-11).
- Typing in a 2,000-line description costs about 72 ms from key to screen, **the same as the released editor** (D-14, UAT-6). The
  release notes must not claim faster typing (UAT-6).

## Repositories and SHAs shipped

| Repository | From (`master` at origin) | To | Content |
|---|---|---|---|
| `website` | `48eb60a02f4af4f27f1a5426bbe7e58301b1d148` | `4dcbf7da0e389457e232ebdc2ab08841ccd9c2a8` | 21 commits, no merge commit, 60 files: all under `src/components/SlateEditor/` but `src/@types/slate.d.ts` |

Chain branch `chain/020-slate-editor-rebuild`, local only, tip `4dcbf7d` (read 2026-11-28T03:3xZ, `git rev-parse`; the shared tree is
on it, clean but for the untracked `.playwright-mcp/`). Nothing was committed to the website by this stage.

## Serving Ref at cutover

`master` at origin, the one serving ref (`release-move.js --report`: "one serving ref at origin (master); no pair", exit 0,
`verification/020/devops/stage1-release-move-report-4dcbf7d.txt`). Read at the remote this round: `48eb60a`.

## Stage 1 — plan commit (2026-11-28)

**Stage start.** UAT committed at `e2f21989`: `Verified-At: 4dcbf7d`, APPROVED FOR RELEASE (§ Fix round pass). Plan R-44 (`1901cd1c`).
UAT's message was not the start; the record was.

**QA verdict carried forward.** QA Phase 2 on the UAT fix round, `Verified-At: 4dcbf7d` (record `54050732`): QA Complete. Code review
APPROVED, Round 3, `Reviewed-At: 4dcbf7d`. The release-tip freshness check is Phase 2A's, against the assembled tip.

**Blocking-condition register** (QA's register; its header makes the UAT document and this record authoritative on execution; UAT's
"Register at `4dcbf7d`" re-read at this write).

| Row | Class | Terminal state |
|---|---|---|
| B-1, B-2, B-4, B-5, B-6, B-7, B-10, B-11, B-12 | observable pre-release | EXECUTED 2026-11-28 at `4dcbf7d`, PASS (UAT § Fix round pass) |
| B-14 | observable pre-release | EXECUTED 2026-11-28, PASS: limbs (i) to (viii) and the oracle limb |
| B-13 | observable pre-release | EXECUTED 2026-11-28: text drags and the drop from outside PASS; a range grabbed by its picture is stated limit X-22 (b) |
| B-3 | observable pre-release | EXECUTED 2026-11-27, FAIL against its 16 ms prediction; dispositioned by the plan as stated limit X-21 (his selection, D-9, restated D-14); re-read at parity with production on 2026-11-28 |
| B-15 | observable pre-release | EXECUTED by QA, PASS (QA § Phase 2 — the UAT fix round) |
| B-9 | — | WITHDRAWN at minting (QA's record) |
| B-8 | post-deploy-observable | Carried: `handoff/020-slate-editor-rebuild-post-deploy-b8-2026-11-28.md` |

**Plan at rest (step 2c).** Re-read at source after steering's resume message. Revision 15 is critic-approved and the critique is closed
Resolved (`01e7ee23`). Every Planner batch row is discharged or dispositioned; F-32 LOW is parked with no revision before release, and
its row states nothing post-closure is owed. The architect's second closing pass, over revisions 11 to 15 at `4dcbf7d`, is APPROVED and
the findings document is closed Resolved (`f19b01da`).

**Release consistency.** No `version` field, none synthesised. `git diff --numstat 48eb60a 4dcbf7d -- package.json pnpm-lock.yaml
vercel.json .github next.config.js src/env.mjs prisma src/server/db` lists nothing, so the cross-repository pins are unchanged from
019's release, where each was fetched by SHA: `project-utils` `40ba5d3a…`, `paracord` `3f203086…`. Slate stays at 0.123 (X-9: no
upgrade, its two handoffs unfired). Consumers of `website`: none; `preview-image-generator` screenshots `/preview`, which the range does
not touch (X-1, X-2).

**Tip-moving housekeeping (plan M3): none owed, so no commit is added.** No version field. A sweep of `48eb60a..4dcbf7d` for the
Test Conventions' ID-token class: 190 added comment and test-title lines, 2 matches, each the number "1,000" in a test title; 202 added
inline comment texts, 0 matches; 0 added or renamed basenames match.

**Tree.** Website: only the untracked `.playwright-mcp/`. Record: `git status --porcelain -- verification/020 verification/slate-editor-rebuild`
lists 227 entries, all untracked captured images (they stay out of commits); nothing modified or staged.

**Packaging at the tip** (a `git archive` export of `4dcbf7d`, no `.env` file; script `verification/020/devops/stage1-package.sh`, run in
a capped scope, MemoryMax 6G).
- `pnpm install --frozen-lockfile --prefer-offline` under pnpm **10.28.2**, node v24.14.0: exit 0 (`stage1-install-4dcbf7d.txt`).
  10.28.2 is `packageManager`'s pin and the deploy host's version read in 019's Vercel build log; the lockfile is unchanged since then.
- `SKIP_ENV_VALIDATION=1 pnpm build`: exit 0, Next.js 16.4.6 (`stage1-build-4dcbf7d.txt`).
- Built assets: one wasm under `.next/static`, 1,230,190 bytes, sha256 `da7b9e5e…57fb0`, equal to the installed package's and to 019's
  release; 0 client files name `discord.com/assets` (`stage1-assets-4dcbf7d.txt`).

**Rollback re-run at the tip (owed by plan M3).** On a scratch clone (the shared tree untouched): `git revert --no-edit 48eb60a..4dcbf7d`
exit 0, 21 revert commits, tree `f50f8aa…`, equal to `48eb60a`'s; `git apply --check -R` of the range's binary diff at `4dcbf7d` exit 0
(`verification/020/devops/stage1-rollback-4dcbf7d.txt`).

**Post-deploy row (step 8).** B-8's carrier, reader and schedule are in place: kit `verification/020/post-deploy/kit/`; crontab lines
installed this round (hourly at minute 37, gated on the carrier's E-WEBSITE-PUSH and E-PLATFORM-READ); the gate read closed ("E-WEBSITE-PUSH
not filled"); `--smoke` passed after the carrier's last write. Production base read by the scheduled script, 2026-11-28T03:38Z:
limb 2 U+0027, as QA's base. The same script on a local build of `4dcbf7d` read U+2019, so it tells the two editors apart.

**Workspace `CLAUDE.md` Test Conventions.** This chain touches the formatting region, so `pnpm test:discord` runs through QA at Phase 3,
not through this stage.

**Forward items (owed-items sweep).** A helper swept the eight chain documents for owed items (Assumption Not Checked, outstanding
items, routing and deferral phrases): 99 rows, 59 closed in the record, 33 carried, 7 uncarried
(`verification/020/devops/stage1-owed-items-sweep.md`). The seven, each now carried:
- Five fired handoffs this chain discharged, which no carrier yet said so: listed under "Handoffs the chain answered" below, for
  steering to close at the chain's closure.
- The implementer's unverified assumption that the first edit after a load parses every line once, and the critique's stated limit
  on the caret after a copy or cut with only a caret: written into `handoff/slate-formatting-unwalked-browser-behaviour-2026-11-25.md`
  (612ecc22) § Plan 020. That handoff is the report carrier the plan's X-16 to X-18, X-21 to X-23 and X-25 name, yet held none of
  020's items and its trigger had fired; the same section now carries those limits, and its `Review-Trigger` is restated to the next
  report or the next chain touching the editor. Its `Owning-Stage` still names `steering-hooks-fixer`, a retired thread.

**Handoffs the chain answered** (closing them `Addressed` is steering's, at the chain's closure; each is `Open` at this write):
- `handoff/slate-smart-quote-repair-untested-2026-11-24.md` (c9255485): the repair is removed (AC-2.15, D-7); discharged at release.
- `handoff/slateeditor-index-preexisting-react-hooks-lint-errors-2026-11-24.md` (67001740): AC-2.18, met by the release commands at
  QA Phase 2.
- `handoff/slate-editor-rebuild-retrospective-019-seeds-2026-11-25.md`: its three seeds are M2's Stops (plan § Fired handoffs).
- `handoff/fix-emoji-pretransform-widths-picker-guild-emoji-ime-2026-11-23.md` (5b19c3e4): item 1, the picker, walked PASS (B-5);
  item 2 stays open (X-11).
- `handoff/slate-formatting-unwalked-browser-behaviour-2026-11-25.md` (612ecc22): items 2 to 4 discharged; it stays open as the report
  carrier.
- Stays open, not answered: `handoff/slate-code-line-emoji-load-normaliser-disagree-2026-11-25.md` (b8d8f875; X-14); the architect's
  inbox entry of 2026-11-27 asks for its title and trigger to be re-aimed at `codeFence.ts` `afterLine` and `withPasses.ts`.

**Architecture.** The findings document is closed Resolved. The release reconciliation is carried by
`handoff/plan-020-release-architecture-reconciliation-2026-11-27.md` (architect, on `master` reaching the release tip).

**Documents closed (step 8).** Closed documents for Plan 020: analysis, implementation (M2), code-review, qa and uat moved to
`closed/` as Committed (`944f2e99`); planning Committed (R-46, `5d532c2d`) and moved (`fe237098`). Each Resumption State is replaced by
a line naming the record that holds it. The critique and the architecture findings were already closed Resolved.

## Release readiness — re-derivation block (before any ref moves)

| Item | Statement | Basis |
|---|---|---|
| Deploy mechanism | No `.github/workflows` and no `vercel.json` at `4dcbf7d` | **Re-derived**: `git ls-tree -r 4dcbf7d -- .github vercel.json .vercelignore` lists nothing; `release-move.js --dry-run`: "a push to master triggers no GitHub Actions workflow" |
| Deploy mechanism | A push to `master` deploys to Vercel production through the Vercel project's Git integration | **Accepted as written** (named risk): project settings are not read. Evidence: 019's release, and `vercel ls --prod` (look-only, 2026-11-28T03:3xZ) listing production deployments of `hooks-gg-website` |
| Deploy evidence | The platform read: `vercel ls --prod` and `vercel inspect <url>` for the deployment the push creates | **Re-derived**: CLI 29.1.1, signed in, the project linked (`website/.vercel/project.json` keys `orgId`, `projectId`); the list read this round |
| Environment, schema | No new variable, no schema change | **Re-derived**: the numstat above lists no `src/env.mjs`, `prisma` or `src/server/db` path |
| Ordering | One repository, one ref, no step before or after the push on another service | **Re-derived** from the diff's file list |
| Rollback | `git revert --no-edit 48eb60a..4dcbf7d` on `master` (21 commits, tree back to `48eb60a`'s), then the push, on his approval (a production push), moved with `release-move.js --reason` | **Re-derived** on a scratch clone (above) |
| Rollback limit | Messages saved by the rebuild keep curly quotes after a revert; 019's editor straightens a line's quotes the next time it is edited | **Accepted as written** (plan M3; no stored representation changes) |
| Serving refs | `master` only; the move is a fast-forward from `48eb60a` | **Re-derived**: `release-move.js --report` exit 0; `--dry-run` exit 0, every check passed, evidence none (a real move refuses without it) (`stage1-release-move-dryrun-4dcbf7d.txt`) |
| Exclusions a verdict declared | `.playwright-mcp/` (untracked, 17 paths): `release-move.js` leaves untracked paths alone | **Re-derived** by the dry run |

**Open disagreements with predecessor documents.** None open. Before the fold, the plan's `Status-Detail` still narrated the UAT failure
at `e97cc3b`; revision 15 rewrote it.

**Predecessors' assumptions the release exercises.** None open. Each Assumption Not Checked the brief names is closed in the record:
QA Phase 3's Assumption Not Checked (Vercel's online install gives the bundle this box built; served wasm sha256 `da7b9e5e…57fb0`) is read at R-8. QA's at lines 732 (jsdom reproduces the loop) and 817 (a dispatched click drives the void) at the fix round's reds and B-14, B-15; 1120
by UAT running 019's scripts and by revision 6; 1286 (human-pace typing) TRUE by UAT's E10. Code review's at 729 (#185 on the desktop
hop) by B-15 and UAT's walks; 877 (Up and Down, spacer clicks) and 985 (a click on text between emoji) by B-14 (vi) to (viii); 1165
(Ctrl+A over an emoji end) TRUE in UAT. The critique's at 446 closed at its own seam. That Vercel's online install gives the tree this
box built: the lockfile is 019's, whose Vercel build read pnpm 10.28.2. No live session can run anything further before the push.

**Release-tip verdict (Phase 2A step 3).** The tip is QA Phase 2's `Verified-At` itself (tree of `4dcbf7d`), so the Phase 2 verdict
covers it. QA Phase 3 is still run: the stage set names it, and the workspace `CLAUDE.md` requires `pnpm test:discord` at Phase 3 for a
chain touching the region. Its record is the evidence the release move cites.

### Runbook

| Row | Step | Predicted | Result | Abort |
|---|---|---|---|---|
| R-1 | QA Phase 3 on `4dcbf7d`: `pnpm test` offline, `pnpm test:discord`, and the open-handoff sweep (`qa-phase-3.md` step 1b) | Both commands exit 0; drift-alarm hashes equal or the outcome cause recorded | **PASS**, read at source 2026-11-28T04:15Z: `qa/website-4dcbf7d-release-tip-qa.md`, committed at record `83505c41` (`git diff --quiet HEAD` clean), `Phase: 3`, `Status: Release Verified`, `Verified-At: 4dcbf7da…`. Offline 5,609 of 5,609 exit 0; `test:discord` 41 of 41 exit 0, drift hashes equal, outcome cause none; typecheck exit 0; gated time-based set within bounds; step 1b: 15 of 44 open handoffs matched, none holds the release | Any non-zero exit the workspace table holds the gate on, or a release-tip record not at `Release Verified`: no push |
| R-2 | Steering relays the coordinator's go for the website push (brief, Shared surface), naming the base `48eb60a` | go | **GO** (statbot `steering/coordinator-rulings.md` block 2026-11-28T03:52:56Z, record `a24ddc93f6`, relayed by steering-020; read at source): R-4 to R-8 as written, dry run first, fast-forward only, no force, the tool's switch of the tree to `master`, before and after SHAs and time recorded. Held on R-1 (Release Verified at `4dcbf7d`) and R-3 (his yes). Origin `master` other than `48eb60a`, a tip other than `4dcbf7d`, or a revert push asks the coordinator again. `.playwright-mcp/` is this chain's and stays | No go: no push |
| R-3 | His release answer, asked in this session | yes | | Anything but yes: no push, record "Aborted" |
| R-4 | `git -C /usr/local/bin/hooks/website ls-remote origin refs/heads/master` | `48eb60a…` | | Another value: re-assemble the tip; the verdicts re-key |
| R-5 | `node ~/.claude/tools/release-move.js /usr/local/bin/hooks/website master 4dcbf7da0e389457e232ebdc2ab08841ccd9c2a8 --dry-run --qa-record <the release-tip record>` | every check passed | Rehearsed 2026-11-28T03:44:40Z without evidence: every check passed, nothing moved | Any refusal: stop |
| R-6 | The same without `--dry-run` | `master` moves to `4dcbf7d` at origin and locally; the tree is switched to `master` | | Any refusal: stop, report, do not retry in another form |
| R-7 | `git -C /usr/local/bin/hooks/website ls-remote origin refs/heads/master`; fill E-WEBSITE-PUSH in the B-8 carrier | `4dcbf7d…` | | Another value: stop and report |
| R-8 | `vercel ls --prod`, then `vercel inspect <newest production url>`: built from `4dcbf7d`, Ready, serving the production alias; fill E-PLATFORM-READ; `post-deploy-launcher.js … --smoke` | Ready on the alias; SMOKE OK | | Errored or unserved: the record stays `Active`, steering told; still building: wait |

## Pre-Release Verification

| Check | State |
|---|---|
| UAT approval | APPROVED FOR RELEASE at `4dcbf7d` |
| QA approval | QA Complete at `4dcbf7d` (Phase 2) |
| Release-tip verdict | Release Verified at `4dcbf7d` (QA Phase 3, record `83505c41`; R-1) |
| Release consistency | Done (above) |
| Packaging integrity | Install and build pass at the tip (above) |
| Workspace cleanliness | Done (above) |

## User Confirmation

Not yet asked.

## Release Execution

Not yet executed.

## Post-Release Status

Not yet released. Post-deploy row: B-8, in `handoff/020-slate-editor-rebuild-post-deploy-b8-2026-11-28.md`.

## Next Actions

- His release answer in this session (R-3); then R-4 to R-8 and Phase 2D.

## Resumption State

Checkpointed at steering-020's ask (context size), at a seam: Stage 1 committed, R-2 recorded (`1fff7ed2`).

- **Done.** Stage 1, every step: the record above, plan R-46 Committed and closed, chain documents closed (`944f2e99`, `fe237098`).
  B-8 carrier, reader kit and crontab lines armed, with a passing `--smoke` (`9326b109`). R-2 GO recorded.
- **Waiting on.** R-1: `qa-hooks-020`'s Phase 3 release-tip record at `Release Verified` for `4dcbf7d`, cued 2026-11-28T03:5xZ (message to
  `qa-hooks-020`). Steering messages this session, naming this section, when it lands.
- **Next, in order.** Read QA's release-tip record (path, `Phase: 3`, `Status: Release Verified`, `Verified-At: 4dcbf7d`, committed at
  the record's HEAD) and fill R-1. Re-read the coordinator's block 03:52:56Z conditions. Then R-3: his release question by selection
  prompt in this session (Escalation Form; read `references/escalation.md` first). The summary is § Release Summary, including the
  no-faster-typing line (UAT-6), the stated limits and the rollback with its limit. Then R-4 (`ls-remote` reads `48eb60a`, else back to
  the coordinator through steering), R-5 dry run with `--qa-record`, R-6 the move, R-7 the after-read and the B-8 carrier's
  E-WEBSITE-PUSH, R-8 the Vercel read (`vercel ls --prod` from `website/`, then `vercel inspect <url>`), E-PLATFORM-READ, `--smoke`.
  Then Phase 2D (`release-procedures/references/deployment-record.md`).
- **Tree.** Website `chain/020-slate-editor-rebuild` at `4dcbf7d`, untracked `.playwright-mcp/` only (the chain's; it stays). Origin
  `master` `48eb60a`. Record repository on `master` at `1fff7ed2` before this write; nothing of this stage's left uncommitted.
- **Processes and scratch.** No process of this stage runs (the units `devops020-pkg` and `devops020-next` are inactive). The
  scratchpad is emptied; nothing in it is kept. The owed-items sweep report is kept at `verification/020/devops/stage1-owed-items-sweep.md`.
- **Messages sent, awaiting nothing but QA's record.** To steering: the 612ecc22 `Owning-Stage` note (retired owner), and the five
  handoffs for its chain-end closure.
