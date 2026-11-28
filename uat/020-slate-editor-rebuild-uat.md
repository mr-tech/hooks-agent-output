---
ID: 020
Origin: 020
UUID: 4b7e19c2
Status: UAT Complete
Status-Detail: "APPROVED FOR RELEASE at website 4dcbf7d (plan revision 13), § Fix round pass. Every pre-release register row is terminal; B-14 passes, with the Discord-box oracle. UAT-6 (the value statement's speed figure; parity with production) goes to the planner and does not gate the release. Next: devops Stage 1."
Verified-At: "4dcbf7d — repos=website; code review APPROVED Round 3 and QA Phase 2 QA Complete both at 4dcbf7d (record 54050732); plan revision 13 (record 46df734c). The pass at e97cc3b (NOT APPROVED, record 105686e2) is kept below as written"
Release-Decision: APPROVED FOR RELEASE
---

# UAT Report: 020 — The editor rebuild (the website's Slate layer on Discord's model)

**Plan Reference**: `agent-output/planning/020-slate-editor-rebuild.md`, revision 10 (record `cba39e48`), read at revision 8 (`2db817c6`) and then as diffs to revision 9 (`3fcc40bc`) and revision 10. Neither moves an M2 criterion or a register row this pass walks. They re-argue M3 and add its post-deploy curly-quote limb (D-8), which is QA's register amendment.
**Date**: 2026-11-27
**UAT Agent**: Product Owner (UAT), session `uat-hooks-020`
**Brief**: `steering/020-brief-uat.md` and `steering/020-brief-common.md`, both read whole.
**Evidence**: `verification/020/uat/` (`walk/a`, `walk/b`, `walk/c`, `look/`; build, stack and server logs). The screenshots stay untracked (rulings, 017 block 2026-11-19T09:01Z).

## Changelog

| Date | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-27T14:06 | steering-020 (brief `steering/020-brief-uat.md`) | UAT on M2: walk the register's blocking release conditions B-1 to B-7 and B-10 to B-14, and the Assumption Not Checked lines routed here | Walked at website `e97cc3b` on a local production build: three browser-walker runs and one look of my own. B-14 FAILs: a keystroke after clicking an emoji picture is dropped. B-13 FAILs on its emoji drags, and B-3 misses its 16 ms prediction. B-14 and B-13 read the same on production. Every other row PASSes. **UAT Failed, NOT APPROVED**; routed to the implementer through steering. Disclosed: the record's stamp gate refused this row's first, typed stamp; it was replaced by the `date -u` minute. |
| 2026-11-27T16:33 | steering-020 (his rulings, block 2026-11-27T16:32Z, record `d94f1956`) | Record his answers to this document's routes | UAT-5 is retired to its disposition line: not a workaround. UAT-1 goes to an implementer fix round on Opus, which waits on his launch; B-14 is re-walked at the fix's SHA once code review and QA re-verdict it. UAT-3 takes the planner's wording at its next pass. The release decision is unmoved: NOT APPROVED at `e97cc3b`. |
| 2026-11-28T03:29 | qa-hooks-020 (QA Phase 2 PASS on the UAT fix round at `4dcbf7d`, record `54050732`) | Re-walk B-14 at the fix SHA, with its oracle limb and limbs (vi) to (viii); close QA's human-pace assumption | Fix round pass (§ Fix round pass at website `4dcbf7d`). The fix's production diff reaches every text write, so every saved-text row was re-walked, not B-14 alone. All pass; B-13's drop from outside is executed (by `Input.dispatchDragEvent`). **UAT Complete, APPROVED FOR RELEASE** at `4dcbf7d`. UAT-6 MEDIUM: typing parity with production (72.05 against 72.0 ms), so the plan's "faster" figure is wrong. UAT-7 INFO discloses a refused `grep` re-issued in a walker. |

## Fix round pass at website `4dcbf7d` (2026-11-28)

This section is the current verdict. The sections after it record the pass at `e97cc3b` as written (record `105686e2`).

### Stage start and the tree

- **Stage start.** QA's committed Phase 2 verdict on the UAT fix round, `qa/020-slate-editor-rebuild-qa.md` at record `54050732`:
  - `QA Complete`, `Verified-At: 4dcbf7d`, plan revision 13;
  - registered in the plan as R-43 (`46df734c`).

  Code review is `APPROVED`, Round 3, `Reviewed-At: 4dcbf7d`. QA's message naming this stage was the handoff, not the start.
- **Tree, re-derived.** The shared tree reads `4dcbf7d` on the chain branch. The production diff `e97cc3b..4dcbf7d` is 5 files under `src/components/SlateEditor/` (`git diff --stat`, `__tests__` excluded):
  - the text is now reported from the change handler (`1879fb1`);
  - a click on an emoji selects it and arrows cross it (`7345e2b`).

  The first change reaches every flow that writes text, so every row reading saved text was re-walked, not B-14 alone. Any change to production code after `4dcbf7d` expires the predecessor verdicts and this one.
- **Plan.** Read at revision 13 (`46df734c`): AC-2.6's click and arrow rows (D-12, D-13), D-9's value sentence, and the stated limits X-21 and X-22.
- **Build.**
  - **Install and build.** A `git archive` export of `4dcbf7d` with its own install, given a copy of `.env.local` whose values were not read. `pnpm build` ran capped at MemoryMax 6G and exited 0, BUILD_ID `N4d7bVzb610ZdX1wi-_Eh0` (`fix-round/build-4dcbf7d.log.txt`).
  - **Server.** `next start` on 127.0.0.1:3000 as the user unit `uat020-next`.
  - **Database.** `uat-local-stack.sh up`, the next id 900000000000001 (`fix-round/stack-up.txt`).
  - **Walks.** Three `browser-walker` runs, D, E and F, in a desktop layout of width 1280 or more, with page-error capture on every page. I added one look of my own.

### Flow Execution at `4dcbf7d`

Evidence is under `verification/020/uat/fix-round/`.

| Flow | Action | Expected | Observed | Result |
|------|--------|----------|----------|--------|
| B-14 (i) | click the picture in `a🙂b`, `v`, then `z` | `avb`, then `avzb` | `avb`, then `avzb` (`walk/d/B14-part1b-observed.json`) | PASS |
| B-14 (ii) | click, Backspace, then `z` | `ab`, then `azb` | `ab`, then `azb` | PASS |
| B-14 (iii) | click, Delete, then `z` | `ab`, then `azb` | `ab`, then `azb` | PASS |
| B-14 selection | after the click | the emoji selected | an expanded range over the void; the picture shows the browser's selection highlight (`walk/d/i-v-after-click.png`) | PASS |
| B-14 (iv) | End, Left, Left, `y` | `ay🙂b` | `ay🙂b` | PASS |
| B-14 (v) | Home, Right, Right, `w` | `a🙂wb` | `a🙂wb` | PASS |
| B-14 (vi) | Down from `x` onto `a🙂b`, `q`; Up likewise | the key lands | `x\naq🙂b`; `aq🙂b\nx` (`B14-part1-observed.json`) | PASS |
| B-14 (vii) | click 1.5 px right of the picture, then left of it; `k` | the key lands | `a🙂kb`; `ak🙂b` | PASS |
| B-14 (viii) | click on `b` in `a🙂b🙂c` (centre, left third, right third); `n` | lands at the click | `a🙂bn🙂c`, `a🙂nb🙂c`, `a🙂bn🙂c` | PASS |
| B-14 oracle (QAF-24) | Discord's box on the test server, unsent: click the image, then Backspace or Delete, then `z` | `ab`, then `azb` | `ab`, then `azb`, for both (`walk/d/oracle-ii-iii.json`) | PASS |
| B-1, B-2 | walk A's rows A1 to A3 and A5 | as at `e97cc3b` | the same (`walk/d/A1-A3`, `A5-observed.json`) | PASS |
| CR ANC | walk A's A6, Backspace and Enter defaults | as at `e97cc3b` | the same (`A6-observed.json`) | PASS |
| B-13 text drags | A7i, A7iv; E8b, a range grabbed by a letter | as at `e97cc3b` | the same (`A7i`, `A7iv`, `walk/e/E8-observed.json`) | PASS |
| B-13 outside drop | a native drop of `hello` between `x` and `y` (`Input.dispatchDragEvent`), then `z` | lands at the drop point; `z` after it | `xhelloy`, then `xhellozy`, 0 errors; production reads the same (`look/outside-drop-results.json`) | PASS |
| B-13 picture alone (X-22 (a)) | click the picture, drag it after `c` | recorded | a drag now starts, and `a🙂b c` becomes `ab c🙂`, then `ab c🙂z`: the emoji moves (`E8-observed.json`) | X-22 (a) no longer arises |
| B-13 range grabbed by its picture (X-22 (b)) | as walk B's B8 | recorded | `ab c🙂`, as before, and as production (`walk/c/C4`) | stated limit X-22 (b) |
| B-6 | A9, typed curly quotes; E7, `it’s` in an embed | U+2019 and the others kept | kept (`A9`, `E7-observed.json`) | PASS |
| B-10 | A10 | img per line `[0,1]`; code text in the preview | the same (`A10-observed.json`) | PASS |
| B-11 | A11, wasm aborted | as at `e97cc3b` | the same: one init-failure line, the network error, 0 page errors; the control shows a picture (`A11-observed.json`) | PASS |
| B-12 | comparators | planted: case 104 only; real: 0 of 786 | the same, on a rerun after one run's harness clear failed at case 37 (`A12-observed.json`) | PASS |
| B-4 | 019's K1a to K4, A and B runs, with the reload | as at `e97cc3b` | all 10 runs equal, 0 page errors (`E2-observed.json`) | PASS |
| B-4 undo and redo | 1,000 `a🙂` lines, a fence on line 2 | text kept, no error | kept, with each step's sha256 equal to walk B's. Settle: 69, 65 and 230 ms; undo 1,914 ms; redo 576 ms (`E3-observed.json`) | PASS |
| B-7 | `run-paste`, `run-drag`, `b1-firefox` | as walk B | equal (`E4-observed.json`) | PASS |
| B-7 caret walk | `gt-caret-walk.js`, three runs | rows consistent; no #185 | 30 rows: Ctrl+Home reaches line 0, `>` makes `>>> a`, and `z` lands on line 0 (at `e97cc3b` the walk's Ctrl+Home missed). No #185 | PASS |
| B-5 | sign-in, cookie fixture, test server, New Message; picker in content, code and quote lines | the text form at the caret | `ab<:slate_oracle:1574460051593240606>cd`; fence `x<…>y`; `> p<…>q`; 0 errors (`E9-observed.json`) | PASS |
| Flow: fresh load | E6: load against reload against paste | identical | identical (`E6-observed.json`) | PASS |
| Flow: escaped emoji | E5: `\🙂x`, Delete, then `z` | `🙂x`, then `z🙂x` | the same (`E5-observed.json`) | PASS |
| QA's ANC, human pace | E10, signed in: 458 keys at ~120 ms, then 586 keys at ~51 ms, mixed structure | no #185, no page error, no fallback | none of the three (`E10-observed.json`) | PASS |
| B-3 timing | E1; then F's alternating runs: local, production, local, production, at width 1400 | recorded (X-21) | E1: 60 to 146 ms. F, medians of 20 keys each: **local 72.05 ms, production 72.0 ms**, at a load of 2.0 to 2.3 (`walk/f/*-observed.json`) | X-21; finding UAT-6 |

Instrument notes:
- **B-14's follow-up `z`, my brief's error.** The brief said to reopen the editor after the JSON read. Reopening puts the caret at the end, giving `avbz`, `abz` and `abz`. Typed straight after, as the row means, `z` lands as predicted (`B14-part1b-observed.json`). This was the brief's error, not the build's.
- **Page errors.** None in any step of D, E or F. No #185, "Maximum update depth" or `[role=alert]` fallback was seen anywhere. The console held only the build's two Speed Insights 404s per load.

### Register at `4dcbf7d`

Authority: QA's register, re-read at this write (`qa/020-slate-editor-rebuild-qa.md`, record `54050732`).

| Row | Terminal state |
|---|---|
| B-1, B-2, B-4, B-5, B-6, B-7, B-10, B-11, B-12 | EXECUTED 2026-11-28 at `4dcbf7d`, PASS |
| B-14 | EXECUTED 2026-11-28, PASS: limbs (i) to (viii) and the oracle limb |
| B-13 | EXECUTED 2026-11-28. The text drags and the drop from outside PASS. The picture-alone limb now moves the emoji, which is the row's original prediction. A range grabbed by its picture stays stated limit X-22 (b) (QA, closed) |
| B-3 | Closed by QA as stated limit X-21. Re-read here at parity with production; the figure X-21 quotes is UAT-6 |
| B-15 | EXECUTED by QA, PASS (its register; steering block 22:14Z). Corroborated here: no #185 in any walk |
| B-8 | post-deploy-observable, QA's row with the D-8 limb. Approved conditionally; it gates nothing of the release act. Its carrier is the handoff devops writes at Stage 1 |
| B-9 | WITHDRAWN at minting |

The assumption QA routed here (human-paced typing on the desktop layout reaching #185) is closed **TRUE**, by E10.

### Findings at `4dcbf7d`

UAT-6 MEDIUM — `agent-output/planning/020-slate-editor-rebuild.md`, Value Statement (D-9) and X-21
- **What.** At the release tree, a keystroke in a 2,000-line description costs the same as production. On alternating runs, the medians were 72.05 ms local and 72.0 ms production (walk F). The plan states "about 46 to 63 ms from key to screen, faster than the released editor's 60 to 83 ms", and X-21 gives "the rebuild is faster" as its reason. Those were `e97cc3b`'s single readings, not taken in one session with production's; the cause of the difference is not established.
- **Effect.** No release criterion requires the browser figure: B-3 is a stated limit, and AC-2.10 is met in node. "Not a regression" still holds, because the two are at parity. The sentence is wrong, and the release notes must not claim faster typing.
- **Routed.** To the planner, through steering: restate D-9's figure and X-21's reason to the `4dcbf7d` reading. The wording was his selection (D-9), so whether the restatement needs him is steering's call.

UAT-7 INFO — disclosure of a refused command in walk E
- **What.** The walker's `grep` for 019's cookie fixture note was refused by `secret-file-gate-hook`. The refusal named `preview-image-generator/.github/workflows/prod.yml`, which the command never targeted. A first re-issue with `grep -l` on relative paths was refused too. A second, with `grep -l` on absolute paths, was allowed. The walker then read the permitted note (`019/uat/walk/B-4-observed.json`) with Read. No secret was read.
- **Routed.** This is a re-issue in the form that shows the control its true target (CLAUDE.md), disclosed here. It is reported to him through steering for his ruling, as UAT-5 was.

UAT-1 HIGH and UAT-2 MEDIUM RESOLVED at `4dcbf7d`: B-14 and B-15 PASS, and no #185 appears in any walk. UAT-3 and UAT-4 were dispositioned by the plan as X-21 and X-22 (revision 11). X-22 (a) no longer arises.

### Release Decision at `4dcbf7d`

**Final Status**: APPROVED FOR RELEASE

**Rationale.**
- **Predecessor verdicts.** Code review APPROVED at `4dcbf7d`, and QA Phase 2 is QA Complete at `4dcbf7d`, with B-15 executed.
- **Register.** Every pre-release row is now terminal: executed and passed, closed by QA as a stated limit, or withdrawn.
- **The value statement is delivered in a real browser:**
  - structure kept after every edit;
  - no error at script or human pace;
  - no lost keystroke on any route walked, including the emoji click that failed at `e97cc3b`;
  - loads equal to typing.

  Its remaining limits are the plan's own: X-21 and X-22 (b). The speed sentence's figure is wrong (UAT-6), but the claim it backs, no slower than today, holds.
- **Tree identity.** The verdict is reached at website `4dcbf7d`, plan revision 13. Any change to production code expires the code review and QA verdicts and this one.

**Recommended Version**: none to bump. The package has no `version` field. As a change it is minor.

**Key Changes for Changelog** (these replace the list at `e97cc3b`):
- The message editor keeps code blocks, quote lines and emoji right after every edit, with no "Could not completely normalize" error on long messages.
- Clicking an emoji selects it: typing replaces it, and Backspace or Delete removes it. Arrow keys cross an emoji in one press. Both work as in Discord's box.
- Select-all then Delete over a quote line now clears it, and a paste after it no longer doubles the marker.
- Curly quotes (‘ ’ “ ”) are kept as typed, pasted or loaded.
- Emoji are recognised per line, as in Discord's box.
- Delete before a `\` that escapes an emoji at a line's start leaves the caret where the `\` was.
- A drag inside the editor inserts what a copy of the range would write, and a single emoji can now be dragged.
- A rare "Maximum update depth" error while typing is fixed.
- No operator-visible signal changed.

### Next Actions at `4dcbf7d`

*Point-in-time list — later stage documents are authoritative on these items' current state.*
- **Devops** prepares the release: Stage 1, with QA Phase 3 on the tip. B-8's handoff is written at Stage 1.
- **Steering** routes UAT-6 to the planner and UAT-7 to him.
- **Set up and removed.**
  - The `uat020-next` unit was stopped, leaving no listener on port 3000.
  - `hooks-postgres-local` was removed (0 containers), and with it local message 900000000000001 and the sign-in rows.
  - The export was deleted, and the scratchpad is empty.
  - The stage Chrome was closed with no holder on the profile lock. The caches were emptied, and the page files of this pass were deleted.
  - The test account's local session cookies on 127.0.0.1 stay in the profile, dead with their database.
  - The `message` and `messageDrafts` keys were cleared on both origins.
  - Nothing was saved on production, and nothing was sent in Discord.

## Stage start and the tree

- **Stage start.** QA Phase 2's committed verdict, `qa/020-slate-editor-rebuild-qa.md` at record `95d3309e`:
  - Status `QA Complete`, Phase 2, `Verified-At: e97cc3b`;
  - the effort-final mutation sweep was run, with its kill table cited in § The effort-final mutation sweep.
- **Brief.** Steering's brief arrived (`steering/020-brief-uat.md`), so the plan's Decisions Register and the predecessors' Assumption Not Checked lines were read through it.
- **Tree, re-derived.** In the shared tree, `git -C website rev-parse --short HEAD` reads `e97cc3b` on `chain/020-slate-editor-rebuild`. `git status` shows only the foreign `?? .playwright-mcp/`.
  - `git diff --quiet e75fb7c e97cc3b -- . ':(exclude)**/__tests__/**'` exits 0, so production is code review's approved tree (Reviewed-At `e75fb7c`, then `e97cc3b` for the test-only commits).
  - Any change to production code after `e97cc3b` expires the code review and QA verdicts, and this one.

## Flow Execution

**Build**: website `e97cc3b`, exported with `git archive` to a scratch directory with its own install.
- `pnpm build` ran in a capped scope (MemoryMax 6G) and exited 0, BUILD_ID `vpOjb20wd8M1cFYXRTj8R` (`build-e97cc3b.log.txt`).
- It was served by `next start -H 127.0.0.1 -p 3000` as the user unit `uat020-next` (MemoryMax 3G).
- The database was `tools/uat-local-stack.sh up`: schema pushed, the next message id 900000000000001 (`stack-up.txt`).
- The walks ran in the stage Chrome on the kept profile, driven by three `browser-walker` runs (A, B, C). I took one look myself (`look/`).

The flows are the implementer's per-flow lines (`implementation/020-slate-editor-rebuild-m2-implementation.md` § User-visible flows) and the register's rows. One row per flow or cell:

| Flow | Action | Expected | Observed | Result |
|------|--------|----------|----------|--------|
| B-1 quote, Enter | `> a`, Enter, `b` | `> a\n> b`, `b` inside the quote | exactly so (`walk/a/A1-A3-observed.json`) | PASS |
| B-1 Shift+Enter | the same with Shift+Enter | the same | the same | PASS |
| B-1 paste | paste `> a⏎b` | `> a\nb`, `b` outside | exactly so | PASS |
| B-1 class contract | a quote line and a code line, local against production hooks.gg | className and computed styles equal | `blockQuoteContainer` and `codeBlock`; every compared field is equal (`A4a`, `A4b-observed.json`) | PASS |
| B-2 select-all, Delete | `> pq`, Ctrl+A, Delete, then `z` | empty and plain, then `z` | `""`, a plain line, then `"z"` (`A5-observed.json`) | PASS |
| B-2 then paste | …Delete, then paste `> pq` | `> pq` | `"> pq"`: the 019 defect is fixed | PASS |
| B-2 no Delete | `> pq`, Ctrl+A, paste `> pq` | `> > pq` | `"> > pq"` | PASS |
| CR ANC, select-all with an emoji | `> pq🙂`, Ctrl+A, Delete | empty, plain | `""`, plain, 0 img | PASS |
| CR ANC, Backspace and Enter | Backspace at the start of `b` in `>>> a⏎b`; in a fence; on a plain line; on `> a`; Enter mid-line | `>>> ab`; fence with `ab`; `ab`; `a`; `a\nb` | all five exactly (`A6-observed.json`) | PASS |
| B-13 text drag | double-click `abc` in `abc def`, drag after `f`, then `z` | ` defabc`, then ` defabcz` | exactly so; a native drag fired (`A7i-observed.json`) | PASS |
| B-13 quote-line range | drag `q⏎y` out of `x⏎> q⏎y` to the end of `x` | moved once, at most one marker, source removed | `"x> q\ny\n"`; then `z` after `y` (`A7-observed.json`) | PASS |
| B-13 emoji alone | click the picture in `a🙂b c`, drag it after `c` | `ab c🙂` | the selection is collapsed (the r7 assumption holds), but **no native drag starts** and the text is unchanged. The same on production (`look/look-results.json`) | FAIL |
| B-13 range grabbed by its picture | select `a🙂b`, press on the picture, drag after `c` | ` ca🙂b` | `ab c🙂`: only the picture moves. Production is the same (`walk/b/B8-observed.json`, `walk/c/C4-observed.json`) | FAIL |
| B-13 range grabbed by a letter | the same, pressing on `b` | ` ca🙂b`, then `z` | ` ca🙂b`, then ` ca🙂bz` (`B8b-observed.json`) | PASS |
| B-13 drop from outside | drop page text into the open editor | `x<words>y` | **not executed**: a press on any source outside the editor closes the editor (`A7-observed.json`, `C5-observed.json`) | unverified |
| B-14 caret on an emoji | `a🙂b`, click the picture, type `z` | `a🙂zb`, caret after the picture | `"a🙂b"`: **the `z` is dropped**. The selection sits collapsed in the void's zero-width text. Reproduced in my look with a locator click and a raw mouse click; production reads the same (`A8-observed.json`, `look/look-results.json`) | FAIL |
| B-6 curly quote | type `it’s`; then `‘a’ “b”` | the code points unchanged | `0069 0074 2019 0073`; `2018 … 2019 … 201C … 201D` (`A9-observed.json`) | PASS |
| B-6, M3 limb pre-release | type `it’s` in an embed description | the description holds U+2019 | `0069 0074 2019 0073` (`walk/b/B7-observed.json`) | PASS |
| B-10 per-line emoji | `` `a ``, Enter, `` 🙂` `` | a picture on editor line 2; code text in the preview | the editor's per-line img count is `[0,1]`; the preview shows `<code>a\n🙂</code>` with 0 img (`A10-observed.json`) | PASS |
| B-11 engine rejected | `*.wasm` aborted, type `a🙂` | no picture; `a🙂` saved; one init-failure line and a network error; nothing from the editor | exactly so: `markdown-engine-init-failure version=0.16.0 reason=TypeError`, `net::ERR_FAILED`, 0 page errors. The other console entries are the build's Speed Insights 404s, on every load. Control: a picture once unblocked (`A11-observed.json`) | PASS |
| B-12 colouring | 019's comparator, planted first, then 65 cases | planted: case 104 only; real: 0 characters differ | planted: case 104 only; real: 786 characters, 0 differ, 0 page errors (`A12-observed.json`) | PASS |
| B-3 typing, 2,000 lines | 10 keys at the end of line 999 of the description | no frame over 16 ms per key | `a0123456789`, no errors. Keydown to paint is 46 to 63 ms, and 8 of 10 keys have a long animation frame of 51 to 61 ms. Production reads 60 to 83 ms on the same probe (`walk/b/B1-*-observed.json`) | FAIL (prediction) |
| B-4 K1a | 019's script: `>` at the start of `>> a` over 2,000 lines | B `>>> a`; A `>>> za`, and kept after reload | exactly so; 0 errors (`B2-*-observed.json`) | PASS |
| B-4 K1b | the same on `>> abc` | `>>> abc`; `>>> zabc` | exactly so | PASS |
| B-4 K2 | a third backtick on line 2 | three backticks; then `z` | exactly so | PASS |
| B-4 K3 | Backspace on three backticks | two backticks; then `z` | exactly so | PASS |
| B-4 K4 | a backtick on 200 `a🙂` lines | a backtick, then `z`; 0 page errors | exactly so | PASS |
| B-4 undo and redo | 1,000 `a🙂` lines, open a fence on line 2, then undo and redo | the text kept at each step; no error | kept, with 1,000 lines at every step and 0 errors. Settle times: 46, 44 and 148 ms for the three backticks, undo 1,676 ms, redo 540 ms (`B3-observed.json`) | PASS |
| B-5 sign-in | Discord Authorise as the test account, the UAT-2 cookie fixture, the test server | signed in, guild calls 200 | signed in, 200s, local message 900000000000001 (`walk/c/C1-*.json`) | PASS |
| B-5 picker, content | `abcd`, caret after `ab`, pick `slate_oracle` | `ab<:slate_oracle:1574460051593240606>cd` | exactly so (`C2-observed.json`) | PASS |
| B-5 picker, code | caret between `x` and `y` in a fence | the text form at the caret | exactly so | PASS |
| B-5 picker, quote | `> pq`, caret after `p` | `> p<:slate_oracle:…606>q` | exactly so; 0 errors | PASS |
| B-7 019 paste | `run-paste.js` | 1,000 lines and 1,000 images, no error | equal to 019's in all three runs; paste-to-settled 1,056 to 1,129 ms against 019's 1,275 to 1,479 (`run-paste-3000-1.json`) | PASS |
| B-7 019 drag | `run-drag.js` | lines, images and errors as 019 | 104 lines, 100 images and 0 errors kept. The backtick now moves where 019's did nothing (`run-drag-3000-1.json`) | PASS |
| B-7 caret walk | `gt-caret-walk.js`, four runs | per-row lines and no page error | rows correct in all four runs. **React error #185 was raised in two of the four runs**, outside every row's window; its stack ends in an editor `onChange` (`B4 gt-caret-walk.result.json`, `C3-run2-observed.json`) | PASS on its rows; finding UAT-2 |
| B-7 Firefox | `b1-firefox.js` | as 019's | equal except the clock (`b1-firefox.json`) | PASS |
| Flow: a fresh load | Load against reload against paste of `> q⏎>>> r⏎s⏎` plus a fence, `🙂`, `a🙂` and `it’s` | identical lines and identical saved text | identical in all three, and the saved text equals the input (`B6-*-observed.json`) | PASS |
| Flow: Delete of `\` before an emoji | `\🙂x`, Delete at the line's start, then `z` | `🙂x` with a picture; `z🙂x` | exactly so (`B5-observed.json`) | PASS |

Instrument notes:
- **Ctrl+A then Delete with no pause.** Sent back to back by script, the two keys leave the text unchanged. Paced at 400 ms, every cell passes (`A5-run1-unpaced-observed.json`). That is the script outrunning the browser's selection event, not a user path, so it is no finding.
- **B-4's walk of 019's K scripts** reads no per-key settle time, because the scripts do not measure one.
- **Recorded files.** Walk B's `*-observed.json` were written by the walker from the tool's returned values, since run-code has no file access. B3's texts are digests.

## Blocking-condition register: execution state

Authority for the rows is QA's register, re-read at this write: `qa/020-slate-editor-rebuild-qa.md` § Blocking-condition register, record `95d3309e`. This UAT consumes that one register, and no second list travels.

| Row | Terminal state |
|---|---|
| B-1 | EXECUTED 2026-11-27, PASS |
| B-2 | EXECUTED 2026-11-27, PASS |
| B-3 | EXECUTED 2026-11-27, **FAIL** against its prediction (UAT-3) |
| B-4 | EXECUTED 2026-11-27, PASS |
| B-5 | EXECUTED 2026-11-27, PASS |
| B-6 | EXECUTED 2026-11-27, PASS |
| B-7 | EXECUTED 2026-11-27, PASS on every script's expectations (finding UAT-2) |
| B-10 | EXECUTED 2026-11-27, PASS |
| B-11 | EXECUTED 2026-11-27, PASS |
| B-12 | EXECUTED 2026-11-27, PASS |
| B-13 | EXECUTED 2026-11-27, **FAIL** (UAT-4). The drop from outside is NOT EXECUTED: no source keeps the editor open |
| B-14 | EXECUTED 2026-11-27, **FAIL** (UAT-1) |
| B-8 | post-deploy-observable, QA's row, amended with M3's curly-quote limb (D-8). It gates nothing of the release act. Its pre-release walk is B-6's embed row above |
| B-9 | WITHDRAWN at minting (QA's record) |

Assumption Not Checked lines routed here, each closed:
- **QA, B-7's scripts still drive the pages: TRUE.** They ran once re-pointed to the origin, port and output path.
- **QA, revision 6, a dispatched `dragstart` stands for the browser's: TRUE for text** (a move, not a copy). **FALSE for emoji**: the browser starts no drag on a picture alone, and a range grabbed by its picture moves only the picture (UAT-4).
- **QA, revision 7, a click on an emoji picture leaves a collapsed selection on the void: TRUE.** The keystroke that follows is lost (UAT-1).
- **QA, Phase 2, node timings bound what a user waits for: FALSE at 2,000 lines.** The browser adds about 50 ms per keystroke that the benches do not see (UAT-3). For fence keystrokes and undo the times are as the benches imply: no error, and undo of a fence over 1,000 `a🙂` lines takes 1.7 s, a "visible moment" (RK-2).
- **Code review, Round 1, Ctrl+A over a last line ending in an emoji: TRUE** (`> pq🙂` clears).
- **Code review, fix sub-entry, unhandled keys behave as in jsdom: TRUE** (A6, five cells).

## Findings

UAT-1 HIGH — `website/src/components/SlateEditor/**` (the emoji element, a void)
- **What.** In the content editor holding `a🙂b`, a click on the emoji picture puts the caret in the void's zero-width text. A `z` typed next is not inserted, and the saved text stays `a🙂b`. AC-2.6's row "a caret placed inside an emoji element" and B-14 predict `a🙂zb`, which is Discord's box behaviour (research P1-9).
- **Scope.** Reproduced three ways: the walker's locator click, then in my own look a locator click and a raw mouse click on the picture's right half. It is the same on production hooks.gg (`48eb60a`), so it is not introduced by the rebuild. The plan claims the behaviour, and the value statement names "a lost keystroke".
- **Routed.** To the implementer, through steering: a fix inside the region, with a browser-faithful red. QA's headless probe shows the keystroke dropping at both trees (`verification/020/qa/phase2/caret/probe-base-48eb60a.out.txt`), so the node drive covers a path the browser does not take. B-14 is then re-walked at the fix's SHA.

UAT-2 MEDIUM — `website/src/components/SlateEditor/**` (provisional: the stack ends in an editor `onChange`)
- **What.** During 019's `gt-caret-walk.js`, React error #185 ("Maximum update depth exceeded") was raised as a page error in two of four runs:
  - walk B run 1;
  - walk C run 2.

  Every row of those runs passed, and the error fell outside any row's window. The stack (minified) runs `rk`, `ry`, `ox`, `oE`, then `e.onChange` and `r.onChange` (`walk/c/C3-run2-observed.json`).
- **Not established.** Whether production raises it (not run there), which step raises it, and whether the page then loses state.
- **Routed.** To the implementer, through steering: reproduce it on a development build, which names the loop, and run the same script at `48eb60a` to tell a regression from an existing defect.

UAT-3 MEDIUM — the plan's Value Statement ("one display frame", AC-2.10's human form); register B-3
- **What.** In a 2,000-line embed description, a keystroke that changes only its own line takes 46 to 63 ms from keydown to paint, with long animation frames of 51 to 61 ms. Production reads 60 to 83 ms on the same probe.
- **Assessment.** The rebuild is faster than the released editor, and the bench limb is met in node (QA Phase 2). The value statement's "one display frame", and B-3's prediction of no frame over 16 ms, are not met in the browser. The mounted render is the missing cost, and QA's Phase 2 assumption has now been read false.
- **Routed.** To steering, for the planner: either the claim is restated to what the browser delivers, or the mounted cost becomes a criterion. That makes the value unconfirmable as written, which is a decision for him. It is not a regression.

UAT-4 MEDIUM — `website/src/components/SlateEditor/**` (emoji element drag); register B-13
- **What.**
  - (a) An emoji picture on its own starts no native drag, so it cannot be moved by dragging. The plan's drag member (X-19, QAF-19) says one picture dragged moves the emoji.
  - (b) A selected range holding a picture, when the press lands on the picture, moves only the picture: `a🙂b c` saves `ab c🙂`. Pressed on a letter, the whole range moves correctly.
- **Scope.** Both read the same on production (`look/`, `walk/c/C4-observed.json`), so neither is a regression. On production a `z` typed after (b)'s drop is also lost; on the tip it lands.
- **Routed.** To the implementer, through steering, with UAT-1, since both turn on how the void element meets the pointer.

UAT-5 INFO RESOLVED — not a workaround. His selection, "Agent: no, it followed the fix (Recommended)": rtk's own refusal names the remedy the walker took, the identical deletes by literal path through `/usr/bin/find` (rulings `steering/020-rulings.md` block "2026-11-27T16:32Z", record `d94f1956`). The disclosure as first written is at record `105686e2`.

## Value Delivery Assessment

The value statement (plan § Value Statement and Business Objective) asks for an editor that keeps code blocks, quote lines and emoji right after every edit, without an error, a lost keystroke or a long pause, and that shows a loaded message as it shows the same text typed.

**Mostly delivered.**
- The structure holds:
  - fence, `>`, `>>>` and backtick keystrokes on 2,000-line texts give the right text, and a reload keeps it;
  - undo and redo keep 1,000 emoji lines intact;
  - quote carries follow the table, and the select-all defect UAT-1 of 019 is fixed.
- A load, a reload and a paste of the same text build identical lines, which is the one-builder promise. Curly quotes are kept, which is his D-7 standard.
- The colouring matches what 019 shipped on all 65 cases. The picker inserts in content, code and quote lines.
- Every long-text time measured is at or below the released editor's.

**Not delivered.**
- "Without a lost keystroke" fails at one ordinary gesture: click an emoji, then type (UAT-1).
- Emoji drags fail (UAT-4).
- "Without an error" has one unexplained, intermittent React update-depth error (UAT-2).
- "One display frame" holds in node only (UAT-3).

None of these is a regression, but the plan claims each behaviour, so the core value is partly unconfirmed.

**Unverified.** A drop from outside the editor could not be driven, because the editor closes on any outside press.

## Objective Alignment Assessment

**Does code meet original plan objective?**: PARTIAL

**Evidence.** The rebuild's structural promises are met in a real browser at every size walked:
- passes after each change, with no 126-iteration throw (B-4 K1 to K4: 0 errors);
- one builder (the fresh-load row);
- per-line emoji (B-10, the accepted D-2 divergence, seen);
- the hidden quote marker (B-1, B-2).

The caret and drag rows of AC-2.6 do not hold in the browser for emoji (B-14, B-13).

**Drift detected.** None in scope: no surface changed outside the editor, and the class contract is identical to production (B-1's style row). The gaps are claimed behaviours that the node drive could not reach.

## Release Decision

*Reconciled 2026-11-28: superseded by § Release Decision at `4dcbf7d` above. This section is the decision at `e97cc3b` as written (record `105686e2`).*

**Final Status**: NOT APPROVED

**Rationale.**
- **QA's verdict stands at its tree.** It is QA Complete at `e97cc3b`: the suite reads 5,557 of 5,557 with exit 0, the sweep is dispositioned, and the benches are met.
- **The walk does not clear the register.** B-14 is a blocking release condition, executed and failed. The lost keystroke it shows is one the value statement names.
- **B-13 and B-3 also fail their predictions.**
- **The gaps already ship.** B-14 and B-13 behave the same in production today. Approving would ship every improvement walked here, but it would also mark claimed and failed criteria as met. Whether to ship with them stated as limits instead of fixing them is his decision, not this stage's (§ Next Actions).
- **The verdict names its tree.** It is reached at website `e97cc3b`, plan revision 10. A change to production code expires the predecessor verdicts and this one.

**Recommended Version**: none to bump. The package has no `version` field (plan § Version Management). As a change it is a minor one: behaviour changes and fixes in the editor, with no stored representation changed.

**Key Changes for Changelog** (for the eventual release, once approved):
- The message editor keeps code blocks, quote lines and emoji right after every edit, with no "Could not completely normalize" error on long messages.
- Select-all then Delete over a quote line now clears it. A paste after it no longer doubles the quote marker (`> > pq`).
- Curly quotes (‘ ’ “ ”) are kept as typed, pasted or loaded, as Discord keeps them.
- Emoji are recognised per line, as in Discord's box: across a line break inside inline code, the editor can show an emoji the preview shows as code text.
- Delete before a `\` that escapes an emoji at a line's start leaves the caret where the `\` was.
- A drag inside the editor inserts what a copy of the range would write.
- No operator-visible signal changed: no log line's level, label, channel or destination was routed here.

## Next Actions

*Point-in-time list — later stage documents are authoritative on these items' current state.*
- **Steering (`steering-020`), the consuming stage for a NOT APPROVED.**
  - Route UAT-1, UAT-2 and UAT-4 to the implementer.
  - Put UAT-3 to him: restate the value statement's "one display frame", or make the mounted cost a criterion.
  - Put UAT-5's refusal and re-issue to him for his ruling (answered 2026-11-27T16:31Z: not a workaround).
  - His alternative for UAT-1 and UAT-4, shipping them as stated limits because production already behaves this way, is also his to choose.
- **Then UAT.** It re-walks B-14 and B-13, plus B-3 and B-7's caret walk for UAT-2, at the fix's SHA, on a rebuilt local stack. The rows that passed are re-run only where the fix's diff reaches them.
- **Set up and removed this run.**
  - The `next start` unit was stopped: no listener on port 3000 and no process.
  - `hooks-postgres-local` was removed by `uat-local-stack.sh down` (0 containers), and with it local message 900000000000001 and the test account's user and session rows.
  - The export and its install were deleted. The stage Chrome was closed, with no holder on the profile lock and the caches emptied. The page files this run wrote were deleted.
  - The test account's local session cookies on `127.0.0.1`, the fixture copy included, stay in the kept profile. They are dead with their database.
  - The hooks.gg draft was cleared.
  - Nothing was saved on production. Any local save event went out on `message-update-900000000000001`, inside the moved range.

## Resumption State

Written 2026-11-28 at steering's /checkpoint (steering-020), at a seam after the release approval.

- **Done.** Two passes. The first, at website `e97cc3b`, was NOT APPROVED (record `105686e2`). His rulings were recorded at `278545df`. The fix round pass at `4dcbf7d` is APPROVED FOR RELEASE (record `e2f21989`; plan R-44 and Status UAT Approved at `1901cd1c`). Steering has the devops spawn cue and UAT-6 and UAT-7. Steering routed UAT-6 to the planner. UAT-7 is answered by his standing ruling (`steering/020-rulings.md` block 2026-11-27T11:48Z, cited in block 2026-11-28T03:32Z); a later pass records that line under UAT-7.
- **Next.** Nothing until the pipeline needs this stage. A change to production code after `4dcbf7d` expires this verdict, and a re-walk then runs at the new SHA on a rebuilt stack, with the rows its diff reaches. Any later plan revision is read as a diff from revision 13 (`46df734c`). Only a revision that changes a criterion, a milestone or a release condition this verdict verified expires it.
- **Approach for a re-walk.**
  - **Build.** `git archive <sha>` into the scratchpad, copy `website/.env.local` in without reading it, then `pnpm install --frozen-lockfile --prefer-offline` (scope MemoryMax 4G) and `pnpm build` (scope MemoryMax 6G).
  - **Serve.** `systemd-run --user --unit=uat020-next ... next start -H 127.0.0.1 -p 3000`.
  - **Database.** `tools/uat-local-stack.sh up`.
  - **Walks.** `browser-walker` helpers, with the scripts under `verification/020/uat/walk/*/scripts/` and `fix-round/walk/*/scripts/`. The outside drop is `fix-round/look/outside-drop-*.js`.
  - **Teardown.** `systemctl --user stop uat020-next`, then `uat-local-stack.sh down`, then delete the export.
- **Trees.** Website `chain/020-slate-editor-rebuild` at `4dcbf7d`; read only, never moved. Nothing of this stage's is uncommitted, apart from the `INBOX.md` entry (2026-11-28, uat-hooks-020), left uncommitted by the inbox rule.
- **Evidence.** All recorded under `verification/020/uat/`. Screenshots are untracked by ruling.
- **Box.** The server is stopped, the container removed, the browser closed with no holder, the caches emptied, and the scratchpad empty.
- **Questions out.** None open.
