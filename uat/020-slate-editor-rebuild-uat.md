---
ID: 020
Origin: 020
UUID: 4b7e19c2
Status: UAT Failed
Status-Detail: "NOT APPROVED at website e97cc3b (plan revision 10). Register B-14 fails: a keystroke after clicking an emoji picture is dropped, the lost keystroke the value statement rules out. B-13 fails on its emoji drags, and B-3 misses its frame prediction. Both B-14 and B-13 read the same on production (48eb60a). Routed to the implementer through steering; the walk re-runs at the fix's SHA."
Verified-At: "e97cc3b — repos=website; production byte-identical to code review's approved e75fb7c (git diff --quiet e75fb7c e97cc3b outside __tests__, exit 0), the tree QA Phase 2's verdict names; plan revision 10 (record cba39e48)"
Release-Decision: NOT APPROVED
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
