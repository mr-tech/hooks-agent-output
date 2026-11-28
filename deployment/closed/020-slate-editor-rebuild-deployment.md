---
ID: 020
Origin: 020
UUID: 4b7e19c2
Status: Released
Status-Detail: "Released: website master 48eb60a -> 4dcbf7d at origin 2026-11-28T04:16:44Z on his release answer; Vercel production deployment dpl_6apsTMzW9jeLP5WbSkCC1ac16i1d Ready on hooks.gg, built from 4dcbf7d. B-8 is read by its armed reader from handoff/020-slate-editor-rebuild-post-deploy-b8-2026-11-28.md."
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
| 2026-11-28T04:22 | devops-hooks-020 (his release answer, this session) | R-3 to R-8; Phase 2D | He answered "release now". R-4 read `48eb60a`; R-5 dry run with the QA record passed; R-6 moved `master` to `4dcbf7d` at 04:16:44Z; R-7 read `4dcbf7d` at origin. R-8: Vercel `dpl_6apsTMzW9jeLP5WbSkCC1ac16i1d`, built from `4dcbf7d`, Ready on `hooks.gg`, and the served wasm is equal to the tip's build. B-8 ledger filled, smoke OK. Phase 2D: plan R-47 (`bce4463c`); chain documents Released (`323d705`); release-tip record closed (`bba59cfd`). The architecture line went to steering, since the inbox holds others' uncommitted entries. Status: Released; moved to `closed/`. |

## Plan Reference

`agent-output/planning/020-slate-editor-rebuild.md`, Revision 15 (record `bce6bf1e`), critic APPROVED on revisions 14 and 15 (cycle 8,
`1b1ae183`; plan R-45, `b10ac7cb`). One plan in this release. Brief: `steering/020-brief-devops.md` (record `5d7e5ad7`). It negates no
duty.

## Release Identifier

Website `master` at **`4dcbf7da0e389457e232ebdc2ab08841ccd9c2a8`**, once moved. No tag is created. The `website` package has no
`version` field, so no version or CHANGELOG entry is written (plan § Version Management).

## Release Date

2026-11-28T04:16:44Z (the push; `verification/020/devops/r6-release-move.txt`).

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
| R-3 | His release answer, asked in this session | yes | **yes**: "Agent: release now (Recommended)", by selection prompt in this session, put after 04:15:21Z (R-1's commit `d44e4a5`) and answered before 04:16:33Z (R-4) | Anything but yes: no push, record "Aborted" |
| R-4 | `git -C /usr/local/bin/hooks/website ls-remote origin refs/heads/master` | `48eb60a…` | `48eb60a02f4af4f27f1a5426bbe7e58301b1d148`, 04:16:33Z (`r4-ls-remote-before.txt`) | Another value: re-assemble the tip; the verdicts re-key |
| R-5 | `node ~/.claude/tools/release-move.js /usr/local/bin/hooks/website master 4dcbf7da0e389457e232ebdc2ab08841ccd9c2a8 --dry-run --qa-record <the release-tip record>` | every check passed | Rehearsed 2026-11-28T03:44:40Z without evidence. With `--qa-record qa/website-4dcbf7d-release-tip-qa.md`, 04:16:34Z: ff-from-remote ok, no sibling serving refs, 17 untracked paths left alone, no workflows; "DRY RUN: every check passed; nothing moved", exit 0 (`r5-release-move-dryrun-qa-record.txt`) | Any refusal: stop |
| R-6 | The same without `--dry-run` | `master` moves to `4dcbf7d` at origin and locally; the tree is switched to `master` | 04:16:40Z to 04:16:44Z: "OK moved master: 48eb60a… -> 4dcbf7da… on origin; tree on master", exit 0 (`r6-release-move.txt`). HEAD reflog 04:16:41Z: checkout from `chain/020-slate-editor-rebuild` to `master` | Any refusal: stop, report, do not retry in another form |
| R-7 | `git -C /usr/local/bin/hooks/website ls-remote origin refs/heads/master`; fill E-WEBSITE-PUSH in the B-8 carrier | `4dcbf7d…` | `4dcbf7da0e389457e232ebdc2ab08841ccd9c2a8`, 04:16:46Z; local `master` and HEAD the same; branch `master`; `status --porcelain` byte-identical before and after (`?? .playwright-mcp/`) (`r7-*.txt`). E-WEBSITE-PUSH filled, 2026-11-28T04:16:44Z | Another value: stop and report |
| R-8 | `vercel ls --prod`, then `vercel inspect <newest production url>`: built from `4dcbf7d`, Ready, serving the production alias; fill E-PLATFORM-READ; `post-deploy-launcher.js … --smoke` | Ready on the alias; SMOKE OK | **PASS.** `vercel ls --prod`: the first call hung at "Retrieving project…" and was killed at 120 s (`r8-vercel-ls-prod-1.txt`); the same read again at 04:19:05Z, exit 0: newest production deployment `hooks-gg-website-599fhsdff-hooks-gg.vercel.app`, 2m, Ready (`r8-vercel-ls-prod-2.txt`). `vercel inspect`, 04:19:10Z: `dpl_6apsTMzW9jeLP5WbSkCC1ac16i1d`, Ready, created 04:16:47Z, aliases `hooks.gg`, `www.hooks.gg`, `hooks-gg-website.vercel.app`, `hooks-gg-website-git-master-hooks-gg.vercel.app` (`r8-vercel-inspect.txt`). `vercel logs`: `Cloning github.com/hooks-gg/website (Branch: master, Commit: 4dcbf7d)`, pnpm 10.28.2, Build Completed (`r8-vercel-logs.txt`). Served wasm (QA Phase 3's Assumption Not Checked): `/message` names `discord_markdown_wasm_bg.0g4-dsbt98mfj.wasm`; from `hooks.gg` and the deployment URL, HTTP 200, 1,230,190 bytes, sha256 `da7b9e5e…57fb0`, equal to the tip's build (`r8-served-wasm.txt`; two earlier fetches under the local file name returned 404). E-PLATFORM-READ filled; `--smoke` SMOKE OK (`r8-launcher-smoke.txt`); the gate read 207 s since the push, under 900 | Errored or unserved: the record stays `Active`, steering told; still building: wait |

## Pre-Release Verification

| Check | State |
|---|---|
| UAT approval | APPROVED FOR RELEASE at `4dcbf7d` |
| QA approval | QA Complete at `4dcbf7d` (Phase 2) |
| Release-tip verdict | Release Verified at `4dcbf7d` (`qa/closed/website-4dcbf7d-release-tip-qa.md`, record `83505c41`; R-1); closed Released at Phase 2D |
| Release consistency | Done (above) |
| Packaging integrity | Install and build pass at the tip (above) |
| Workspace cleanliness | Done (above) |

## User Confirmation

Put by selection prompt in this session (the prompt gate on: `~/.claude/state/prompt-gate-off` absent), after 04:15:21Z, answered before 04:16:33Z. The summary
presented: the final test run green on the exact code that would ship; live for all users at once; code blocks, quotes and emoji as in
Discord's box, the crash loop gone, a click on an emoji selects it; typing speed the same as today's, so the release notes do not claim
faster typing; an undo is possible with his approval then, and messages saved meanwhile keep curly quotes until edited. Options:
"Agent: release now (Recommended)" and "Agent: don't release". **Answer: "Agent: release now (Recommended)".** The premise (origin
`master` at `48eb60a`, `4dcbf7d` a fast-forward of 21 commits and no merge, its tree `f4ccb541` the one QA verified, the QA record
committed at Phase 3 Release Verified) was put to a `general-purpose-sonnet` refutation helper first: no limb refuted.

## Release Execution

Mode A, runbook R-4 to R-8 above (commands and outputs under `verification/020/devops/r4-*` to `r8-*`). Ref moved: website `master`,
`48eb60a02f4af4f27f1a5426bbe7e58301b1d148` -> `4dcbf7da0e389457e232ebdc2ab08841ccd9c2a8`, at origin and locally; the tree switched back to
`master` by `release-move.js`. **Serving state, from the platform read:** Vercel deployment `dpl_6apsTMzW9jeLP5WbSkCC1ac16i1d`, built
from `master` `4dcbf7d`, Ready, serving `hooks.gg` and `www.hooks.gg`.

**Deployed against verified.** The deployed ref is `master`, and the commit at it is `4dcbf7d` (pushed, read at origin; the platform's
build log names `4dcbf7d`). The release-tip verdict's SHA is `4dcbf7d`: the same commit. No reconciliation diff is owed.

## Post-Release Status

**Deployment Complete**, 2026-11-28T04:19Z (the platform read). Authorizer: the owner, by selection in this session. Environment: Vercel
production. Included plans: 020.

- **Post-deploy row.** B-8, carried by `handoff/020-slate-editor-rebuild-post-deploy-b8-2026-11-28.md`: both ledger events filled, the
  reader's gate opens 15 minutes after the push, and the crontab reader fires hourly at minute 37. This record does not wait on it.
- **Known issues.** These are the plan's stated limits: X-11, X-14, X-16 to X-18, X-21 to X-23 and X-25. Typing in a long description
  is at parity with the released editor, not faster (D-14).
- **Rollback.** `git revert --no-edit 48eb60a..4dcbf7d` on `master`, re-run on a scratch clone at Stage 1. It is pushed only on his
  approval, it asks the coordinator again (block 03:52:56Z), and it is moved with `release-move.js --reason`. Its limit: messages saved by
  the rebuild keep their curly quotes.
- **Phase 2D.**
  - The plan is Released (R-47, `bce4463c`). Analysis, implementation, code review, QA and UAT are Released (`323d705`). The release-tip
    QA record is Released and moved to `qa/closed/` (`bba59cfd`).
  - **Chain documents by `ID` 020**, with their terminal tokens: analysis Released; architecture findings Resolved; code review
    Released; critique Resolved; implementation (M2) Released; plan Released; QA Released; UAT Released; this record Released. The
    release-tip record (`ID: n/a`) is Released.
  - **Fixer chains.** No open implementation document carries a `Handoff-At` the tip contains. The range is 020's 21 commits alone, so
    no fix branch is owed a merge or a deletion. The chain branch `chain/020-slate-editor-rebuild` is left at `4dcbf7d`, local only;
    deleting it is not this stage's step.
  - **Architecture (step 5).** `handoff/plan-020-release-architecture-reconciliation-2026-11-27.md` (Owning-Stage architect) has fired:
    its trigger is `master` reaching the tip. The architect's inbox entry of 2026-11-27 on
    `handoff/slate-code-line-emoji-load-normaliser-disagree-2026-11-25.md` (re-aim it at `codeFence.ts` `afterLine`) stays open.
    **The inbox line was not lodged.** `INBOX.md` holds five other sessions' entries uncommitted (33 lines), so a pathspec commit would
    sweep them in. The routing goes to steering by message this turn instead.
  - **Roadmap (step 6).** No entry is lodged, because the plan header names no roadmap epic.
  - **Forward items (step 5c).** These were swept at Stage 1 (`verification/020/devops/stage1-owed-items-sweep.md`), and each is
    carried. QA Phase 3's Assumption Not Checked, that Vercel's install gives the bundle this box built, was read at R-8 and held. The
    handoffs the chain answered stay `Open` for steering to close at the chain's closure (§ Stage 1, "Handoffs the chain answered").

## Next Actions

- B-8: the scheduled reader, from its carrier (no act of this stage).
- Architect: the release reconciliation handoff has fired (routed through steering; see Post-Release Status).
- Steering: closes the answered handoffs at the chain's closure, then the retrospective.

## Resumption State

Closed at release: this record is Released and in `deployment/closed/`. Last Resumption State at `1fff7ed2`.
