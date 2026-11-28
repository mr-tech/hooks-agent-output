---
ID: n/a
Origin: "release chain/020-slate-editor-rebuild -> website master 48eb60a02f4af4f27f1a5426bbe7e58301b1d148 -> 4dcbf7da0e389457e232ebdc2ab08841ccd9c2a8 (fast-forward)"
UUID: 246f890c
Verified-At: "4dcbf7da0e389457e232ebdc2ab08841ccd9c2a8 — repos=website; the tip's tree f4ccb541 is the Phase 2 Verified-At tree of the UAT fix round (qa/closed/020-slate-editor-rebuild-qa.md, record 54050732); git-archive export, 704 of 704 blobs"
Status: Released
Status-Detail: "Released: website master 48eb60a -> 4dcbf7d at origin 2026-11-28T04:16:44Z, the tip this record verified; Vercel production built from 4dcbf7d, Ready on hooks.gg (deployment/020-slate-editor-rebuild-deployment.md). Release Verified at 4dcbf7d: offline 5,609 of 5,609 and test:discord 41 of 41, both exit 0."
Phase: 3
---

# QA Release-Tip Verification: chain/020-slate-editor-rebuild → website 4dcbf7d

**Release identifier**: website `master` `48eb60a` → `4dcbf7da0e389457e232ebdc2ab08841ccd9c2a8`. This is a fast-forward of 21 commits
from `chain/020-slate-editor-rebuild`. No tag.

**Requested by**: `devops-hooks-020`, by message after Stage 1 (record `e338a5ee`), runbook row R-1 of
`deployment/020-slate-editor-rebuild-deployment.md`. Steering-020 sent the same cue.
**Plan**: `planning/closed/020-slate-editor-rebuild.md` (Committed, R-46).
**Blocking-condition register**: the chain's register, in `qa/closed/020-slate-editor-rebuild-qa.md`. This pass appends no row. The
UAT document and the deployment record are authoritative on the rows' execution. B-8 is post-deploy, and
`handoff/020-slate-editor-rebuild-post-deploy-b8-2026-11-28.md` carries it.

## Changelog

| Date | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-28T04:12 | `devops-hooks-020` (message after Stage 1); `steering-020` (cue) | Phase 3 at the release tip `4dcbf7d`, runbook R-1 | Phase 3. The tip is the Phase 2 tree. R-1's commands were run anyway, as was step 1b and the gated time-based set. **Release Verified.** Also: one runner path in `qa/closed/020-slate-editor-rebuild-qa.md` § Mutation sweep is corrected to its record path. `check-repo.js` reported it, and UAT's inbox entry of 2026-11-28 asks for it. |
| 2026-11-28T04:21 | `devops-hooks-020` (Phase 2D step 2b) | Close at release | Status: Released; moved to `qa/closed/`. The release moved website `master` to `4dcbf7d`, this record's `Verified-At`. Its Assumption Not Checked was read at R-8: the build log names `Commit: 4dcbf7d` under pnpm 10.28.2, and the wasm `hooks.gg` serves is 1,230,190 bytes, sha256 `da7b9e5e…57fb0`, equal to the tip's build (`verification/020/devops/r8-served-wasm.txt`). |

## Scope (qa-phase-3.md, first line)

The tip, re-derived at 03:5xZ:
- `git -C website rev-parse chain/020-slate-editor-rebuild HEAD` gives `4dcbf7da…` for both.
- `git ls-remote origin refs/heads/master` gives `48eb60a0…`. `merge-base --is-ancestor 48eb60a 4dcbf7d` exits 0, so the move is
  a fast-forward. The deployment record counts 21 commits and no merge commit.
- `4dcbf7d^{tree}` is `f4ccb54173c060a13ad9ab008733f6b1679b6fff`. The tip is the commit that QA Phase 2 on the UAT fix round verified
  (`Verified-At: 4dcbf7d`, record `54050732`), so it is that verdict's tree.

One plan is bundled, so steps 3 and 5 have nothing to compare. Step 1 holds: no plan-level QA document is reopened.

The runs below used a `git archive` export of `4dcbf7d` in this session's scratchpad. Blob identity: 704 of 704 tracked blobs equal
(`blob-identity.txt`). Install: `pnpm install --frozen-lockfile --prefer-offline`, exit 0. Node v24.14.0, pnpm 10.28.2. The driver is
`verification/020/qa/phase3/run-phase3.sh`, run once, one step at a time, with each step's output written to files. The evidence is
under `verification/020/qa/phase3/tip-4dcbf7d/`, and the box load at each step is in `box.txt`. Nothing ran in the shared tree, which
this session did not move. The export was removed after the runs, and `ps` showed no process left in it.

## Step 2 and runbook R-1 — the suites at the tip

| Item | Instrument | Result | Evidence |
|---|---|---|---|
| `pnpm test` offline | `vitest run --project node --project dom`, JSON reporter, `unshare -rn` with `lo` up (`netns.txt` lists only `lo`), capped scope | **5,609 of 5,609, exit 0**: 0 failed, 0 pending, 0 todo; 251 files (`testResults`); 139 s | `offline.*` |
| Pass set against Phase 2 at `4dcbf7d` | `phase2/fix-uat2/suites/pass-set-compare.py` (its self-comparison control moves 0) | 251 = 251 files, compared by path membership: none only on one side and no file's pass set moved. 5,609 = 5,609 passed | `pass-set-phase2-vs-phase3.txt` |
| `pnpm test:discord` live | `vitest run --project discord-node --project discord-dom`, network on, read-only fetches | **41 of 41, exit 0**, 6 files. Drift alarm: served wasm sha256 `da7b9e5e…57fb0` equals the pinned one, so the native-box limbs ran on the served wasm. The unexamined-coverage line is the same as 019's release (GAME_MENTION ×4, CODE_BLOCK / embedTitle) | `discord.*` |
| Typecheck | `pnpm run typecheck` (both programs), after `next typegen` writes the gitignored `next-env.d.ts` | exit **0** | `typegen.*`, `typecheck.*` |
| The gated time-based set (testing-patterns, "Time-Based Tests"): keystroke | `withPasses.keystroke-time.bench.ts`, one worker, offline, capped scope | **exit 0**. 15 readings, 0 over AC-2.10's 16 ms. The worst median of rounds is 7.79 ms, on 4,097 empty lines | `bench-keystroke-time.*`, `bench-summary.txt` |
| The gated set: fence and quote | `withPasses.fence-and-quote-time.bench.ts` against the frozen base `verification/020/implementation/bench-base.json`, one worker, offline | **exit 0**, so the bench's own assertion held. Ceiling: 36 of 36 cells within 1.25 of the base, the worst 1.195 (third backtick at the end of line 2, 200 plain lines, load 5.7). Undo and redo: 8 of 8 within 1.25, the worst 1.127 | `bench-fence-and-quote-time.*`, `bench-summary.txt`, `bench-sha.txt` |

The fence bench file's sha256 (`dc411e82…`) is the one Phase 2's tip runs used. The keystroke bench and `withPasses.ts` changed
after those runs, in the UAT fix round, so this run is the gated set's reading on the shipped production code. The load ran from
3.1 to 6.7, above Phase 2's 1.6 to 5.3. Every cell held anyway.

**The workspace table on `pnpm test:discord`** (this chain touches the formatting region): the live run is green and the drift
hashes are equal. **Outcome cause: none**, so nothing holds the gate.

## Step 1b — open handoffs naming this verdict or a website production push

The record has no `tools/open-handoff-trigger-sweep.py`. The instrument is `verification/020/qa/phase3/handoff-trigger-sweep.py`,
adapted from 019's with the verdict pattern changed. Its output is `handoff-trigger-sweep.out.txt`.
- **Command:** `python3 -I verification/020/qa/phase3/handoff-trigger-sweep.py .`, from the record root, exit 0, at 03:53:35Z.
- **Population:** every `.md` file directly under `handoff/` with `Status: Open`. That is **44**, cross-checked by `grep -l
  '^Status: *Open' handoff/*.md` (44).
- **Field and predicate:** the whole `Review-Trigger` value, folded lines joined, case-insensitive. A file is a candidate when the
  value matches `\b020\b|slate|editor|rebuild|phase 3|release[- ]tip`, or matches `website` together with
  `push|releas|deploy|production|prod\b|master|vercel`. The pattern is wide on purpose: a miss is costlier than a disposition.
  **15 of 44 match.**
- **The diff tested against path triggers:** `git diff --name-only 48eb60a 4dcbf7d` gives 60 paths, all under
  `src/components/SlateEditor/` but `src/@types/slate.d.ts`. `grep -c -F` over that list gives 0 for each of these:
  `src/utils/messageDrafts.ts`, `src/utils/sendWebhook.ts`, `src/server/api/routers/shared.ts`,
  `src/providers/MessageProvider/usePusher.ts`, `src/pages/api/trpc`, `src/middleware.ts`, `src/app/_navigation`, `package.json`,
  `ecosystem`, `vercel`, `DiscordContentEditor`, `EmojiPicker`, `codeFence.ts`. It gives 1 for each of `getInitialValue.ts`,
  `withNormalizeNode.ts` (deleted) and `SlateEditor/index.tsx`.

| Handoff | Trigger fires at this verdict or push? | Disposition |
|---|---|---|
| `020-slate-editor-rebuild-post-deploy-b8-2026-11-28.md` | Yes, after the push | B-8's carrier. It is post-deploy by construction and never gates the push. Its reader is armed (deployment record, step 8) |
| `plan-020-release-architecture-reconciliation-2026-11-27.md` | Yes, when `master` reaches the tip | The architect's, after the push. It does not gate it |
| `slateeditor-index-preexisting-react-hooks-lint-errors-2026-11-24.md` | Fired inside the chain (the rebuild's scoping) | Answered at the tip. `eslint --max-warnings=0` on `src/components/SlateEditor/index.tsx` in the export exits **0** (`eslint-slateeditor-index.*`), where 019's release read 8 errors. AC-2.18. Closing it is steering's at the chain's closure (deployment record) |
| `slate-smart-quote-repair-untested-2026-11-24.md` | Fired inside the chain (`withNormalizeNode.ts` is deleted in the range) | The repair is removed (AC-2.15, D-7). Discharged at release, and closing it is steering's (deployment record) |
| `slate-editor-rebuild-retrospective-019-seeds-2026-11-25.md` | Fired at the effort's scoping | Its seeds are M2's Stops (plan § Fired handoffs). Closing it is steering's |
| `slate-code-line-emoji-load-normaliser-disagree-2026-11-25.md` | Fired inside the chain (`getInitialValue.ts` and `withNormalizeNode.ts` edited) | Stays open by the plan's X-14 and the fired-handoffs table: not discharged, and the residue is stated. The architect's inbox entry asks for its trigger to be re-aimed. It does not hold the release |
| `fix-emoji-pretransform-widths-picker-guild-emoji-ime-2026-11-23.md` | Fired inside the chain (the insert path was edited) | Item 1 walked PASS (B-5). Item 2 is X-11 (an optional owner phone walk). It does not hold the release |
| `slate-formatting-unwalked-browser-behaviour-2026-11-25.md` | No: it fires on a user report or the next chain touching the editor (restated at Stage 1) | Not triggered. It is the report carrier for X-16 to X-18, X-21 to X-23 and X-25 |
| `slate-formatting-rollback-stored-emoji-read-2026-11-25.md` | No: it fires when a revert past `48eb60a` is decided | Not triggered |
| `fix-desktop-draft-as-typed-residue-2026-11-21.md` | No: the draft store is not in the diff, and there is no user report | Not triggered |
| `send-check-validity-excluded-toast-and-file-upload-2026-11-11.md` | No: `sendWebhook.ts` and the File component are not in the diff | Not triggered |
| `website-018-standing-risks-save-toast-and-lint-stack-2026-11-20.md` | No: the range's diff has no line matching "failed to save" (`grep -c -i`, 0), and no lint dependency moves (`package.json` not in the diff) | Not triggered |
| `pusher-message-update-channels-are-public-2026-11-19.md` | No: neither of its two files is in the diff | Not triggered |
| `website-trpc-batch-size-and-deps-review-leftovers-2026-11-20.md` | No: none of its paths, dependency entries or hosting files is in the diff | Not triggered |
| `project-utils-consumers-outside-workspace-lose-prisma-kysely-2026-11-22.md` | No: it fires on trees outside `website` | Not triggered |

None holds the release.

## Assumption Not Checked

This pass assumes that the production build gives the same bundle this box built at the tip: that Vercel's online install of the
unchanged lockfile, under pnpm 10.28.2, resolves the dependencies this export installed. It does not test that. If it is false, the
deployed editor would differ from the tested tree, for example a different `@discord/markdown-wasm` asset. That would show in the
platform read as a build error, or a served wasm sha256 other than `da7b9e5e…57fb0`. The owning stage is devops, at runbook R-8
(`vercel inspect` of the deployment the push creates). B-8's reader then reads the deployed editor's behaviour, limb 2: U+2019 against
production's U+0027, as carried by the B-8 handoff above. Its kit read both editors apart at Stage 1 (deployment record, step 8).

## Verdict

**Release Verified** at website `4dcbf7d`, for the fast-forward `48eb60a → 4dcbf7d`. Any other tip voids it.
