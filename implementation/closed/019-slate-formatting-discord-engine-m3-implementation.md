---
ID: 019
Origin: 019
UUID: 286c730a
Status: Committed
Status-Detail: "Committed at website 48eb60a (devops Stage 1, 2026-11-25), awaiting release."
Handoff-At: 81c68b2 — repos=website — M3 fix round 8 (QAF-38) handed back to QA's refresh pass; round 7 was d6aab03; at this SHA's tree the whole offline suite ran 223 files, 3,272 of 3,272, exit 0 (`m3-suite-r8.{log.txt,exit}`), typecheck exit 0 (`m3-r8-typecheck.txt`)
---

# Implementation 019 — M3: the fuzzer and oracle, in the suite

## Plan Reference

`agent-output/planning/019-slate-formatting-discord-engine.md`, Revision 9 (record `47348a6d`), milestone M3. QA Phase 1:
`qa/019-slate-formatting-discord-engine-qa.md` (record `26f3a3c`). Chain branch `chain/019-slate-formatting-discord-engine`, base `5ec0621`.
M2 is in `implementation/019-slate-formatting-discord-engine-m2-implementation.md` (round 1 fix `78c5f74`, round 2 `7dcedc9`).

## Date

2026-11-23 (UTC). Session `implementer-019`.

## Changelog

| Date | Handoff | Request | Summary |
|------|---------|---------|---------|
| 2026-11-24T02:20 | qa-019 (message, refresh pass rounds 6 and 7, record `08b8193`) | Fix QAF-38 (MEDIUM, severity floor) | Fixed at `81c68b2` (Round 8 below). |
| 2026-11-24T02:03 | code-reviewer-019 (message, Round 3 sub-entry QAF-36, records `7b4c1ad3` and `6ee6d66b`) | Fix CR-15 (MEDIUM, severity floor); TDD rows for Round 6's two files; CR-16 a stated limit | Fixed at `d6aab03` (Round 7 below). |
| 2026-11-23T22:06 | code-reviewer-019 (message, Round 3 sub-entry, record `62c1ba99`) | Fix CR-10 (MEDIUM); three record corrections | CR-10 fixed at `2c1590f`; corrections below. Reconciled 2026-11-25T23:11: the first cell read 2026-11-23T22:12, later than the commit that introduced the row (2026-11-23T22:06Z); set to the commit minute. |
| 2026-11-23T21:42 | code-reviewer-019 (message, Round 3, record `dd5b093d`) | Fix CR-5 and CR-6 (MEDIUM); CR-4 remainder, CR-7 to CR-9 optional | CR-5 and CR-6 fixed in the commit named under Handoff-At's next move; CR-4 remainder, CR-7 to CR-9 not done this round (Outstanding 11). |
| 2026-11-23T21:13 | steering-hooks-fixer (message, session `2581957`) | Continue plan 019 M3 from the Resumption State | Items 5, 6, 7, 9, 10, 11 and the residue grouping, commits `ee6ecf9`, `418af30`, `68f3656`, `1f0b768`, `e7b4653`, `8d7b344`, `f4060c5`. M3 handed to code review. |
| 2026-11-23T20:06 | steering-hooks-fixer (message, session `2581957`) | Continue plan 019 with M3 | Outstanding items 3, 1, 2 (surface calls and measurement) and 4 (boxes, frozen native literals), commits `9ad0939`, `dff2f0d`, `00148c8`, `492b813`, `c113084`. Checkpoint at 231K tokens. Reconciled 2026-11-25T23:11: the first cell read 2026-11-23T20:08, later than the commit that introduced the row (2026-11-23T20:06Z); set to the commit minute. |
| 2026-11-23T19:08 | steering-hooks-fixer (message, record `1189b7e0`) | Continue with M3 | Parts 1 to 5 below, commits `805fff6`, `548b16b`, `78c5f74` (M2 fix), `1bcab7a`. Checkpoint at 293K tokens (`cc-usage.py sessions`). |
| 2026-11-25T17:10 | devops-019 | Document closed | Status: Committed at website `48eb60a`, awaiting release. |

## Implementation Summary

M3 makes the comparison against Discord a standing instrument, and puts the site's editor round trip under property tests over the same
inputs. It changes no product behaviour. Its product-tree change is one type declaration, `src/@types/jsdom.d.ts` (jsdom ships none; no
dependency was added), the two vitest projects, and the `package.json` scripts.

Delivered in M3, in the order the plan lists them:
1. **Form (D-12).** Projects `discord-node` and `discord-dom`; `pnpm test` runs `--project node --project dom` and excludes
   `__tests__/discord/`; `pnpm test:discord` runs the live comparison.
2. **Lifted inputs.** The 272-case corpus with categories, the 106 link inputs, the 85 typed cases, the 272 frozen legacy trees (probe state) and
   the 272 + 106 frozen legacy trees under the webhook state, the frozen native-box literals (272 corpus plus 7 extra typed inputs).
3. **Seeded generator** over the 31 `Syntax` bits, prefix-stable per index.
4. **Canonical-form normaliser** (port of the research's `norm.py`); positive control is Appendix A: the loose form reports the 37 Appendix A ids and
   no other, the strict form 13 more.
5. **Live oracle** (fetch of `discord.com/app` and its scripts into memory, jsdom load, seven content locators, the legacy facade, the drift alarm)
   and, since this round, the **lazy chunks** the embed renderer and the V2 text display live in.
6. **Visible form** (D-14) with a control for each invisible class and each counted dimension; **per-surface legacy calls**; **residue measurement**
   and its structural grouping; the **native and legacy text boxes** and the frozen native-box literals.
7. **AC-3.8 (i), (i′)** routing and legacy calls (this round); (iii) is a test in `discordSurfaces.oracle-controls.test.ts`; (ii) per adjustment is M4's.
8. **Coverage report and known-differences report**, generated by the live run to `discord-reports/` (gitignored).
9. **AC-3.3 round trip** over the generator, the corpus, the 1,662-line probe and the lifted block-layer seeds, in full and partial mode: load then
   save, typed, pasted, normalisation settles, forced re-normalise performs zero operations, the typed-edit differential (15,480 edits), reading the
   value `onChange` hands the message, with its positive control and the reason the earlier drive did not reach it.
10. **CR-4** (the import scan reads every non-literal `import()` and `require()` from the syntax tree) and **AC-3.5** as a test.

## Milestones Completed

M3 (all parts above). Not in M3: the site-DOM limbs of AC-3.1, AC-3.6, AC-3.7 (M4, where the renderers exist; AC-4.1 says so), AC-3.2's editor side (M5), AC-3.8 (ii) (M4's adjustments), the frozen residue list as test data (M4).

## Entry Conditions

| Condition | Where satisfied | Pinned by |
|---|---|---|
| Stage start | effort rulings block 18:48Z; QA Phase 1 `26f3a3c`; steering message `1189b7e0` and the 20:08 and 21:2x continuations | n/a |
| AN-4 locator and lifted corpus | `verification/019/analysis/an4/`, `verification/019/qa/{corpus-272,link-inputs}.json` | `discordInputs.lifted-data.test.ts`, `discordBuild.locators.test.ts`, `discord/discordLive.oracle-controls.test.ts` |
| EC-1 (the comparand exists on the live path; one agree member, one non-member) | `discord/discordLive.oracle-controls.test.ts` | the agree case (corpus 1) and the Appendix A case (corpus 83) |
| EC-3 (offline form) | `m3-offline-discord.txt`: `unshare -rn` with `lo` up, `test:discord` exit 1, naming `https://discord.com/app`, 5 skipped, no pass count | `discord/discordOffline.fetch-failure.test.ts` (AC-3.5 as a case; this round) |
| EC-4 (drive reaches `onChange`; timing against 60 s; the eight rows) | `SlateEditor.typed-text-reaches-the-message.test.tsx`; the cause is in Findings 1; figures under Test Execution Results | the positive control `typing a yields a write of a`, and the negative control for the synchronous drive; rows in `m3-base-red-named-1f0b768.json` |
| AC-3.8 limb (i) predicate run on a real member and a non-member | `discord/discordRouting.oracle-controls.test.ts`; the run is under Findings 3 | the case `shows the switch predicate holding for a real member ... and failing for a real non-member` |
| CR-4 (non-literal `import()` and `require()`) | `helpers/importersOf.ts` | `engine.import-confinement.test.ts`, planted `import(name)`, `import('@discord/' + n)`, `require(name)`, `require('@discord/' + n)` and four non-members |

## Files Modified

| Path | Changes |
|---|---|
| `vitest.config.ts` | two Discord projects; `node` and `dom` exclude `__tests__/discord/`; `configDefaults.exclude` kept in every project |
| `package.json` | `test` runs `--project node --project dom`; `test:discord` added |
| `.gitignore` | `/discord-reports/` |
| `src/components/SlateEditor/utils/__tests__/getInitialValue.stored-text-loads-unchanged.test.ts` | tightened with the load property over six input classes in both modes |
| `src/components/SlateEditor/utils/__tests__/withNormalizeNode.quote-and-fence-lines-settle.test.tsx` | tightened with the normalise-and-settle property and the typed-edit differential |
| `src/utils/markdown/__tests__/helpers/importersOf.ts`, `engine.import-confinement.test.ts` | CR-4 |

## Files Created

| Path | Purpose |
|---|---|
| `src/__tests__/vitest.config.discord-projects.test.ts` | the project form and the two scripts |
| `src/utils/markdown/__tests__/discordInputs.lifted-data.test.ts`, `helpers/discordInputs.ts`, `helpers/data/discord{Corpus,LinkInputs,TypedCases,LegacyTrees,LegacyTreesWebhook,NativeBox}.json` | lifted inputs and frozen literals |
| `.../markdownGenerator.seeded-inputs.test.ts`, `helpers/markdownGenerator.ts` | seeded generator and `mulberry32` |
| `.../canonicalForm.appendix-a.test.ts`, `helpers/canonicalForm.ts`, `helpers/discordOracle.ts`, `discordOracle.surface-masks.test.ts` | normaliser; the engine-naming oracle helper (AC-2.1's one allowed second member) |
| `.../discordBuild.locators.test.ts`, `helpers/discordBuild.ts` | fetch, load, locate, lazy chunks; failure kinds `fetch`, `startup`, `predicate`, `wasm` |
| `.../discord/discordLive.oracle-controls.test.ts`, `helpers/discordLive.ts` | the live oracle controls and the drift alarm |
| `.../visibleForm.controls.test.ts`, `helpers/visibleForm.ts` | the visible form |
| `.../discord/discordSurfaces.oracle-controls.test.ts`, `helpers/discordSurfaces.ts` | the five surfaces' own legacy calls |
| `.../discord/discordBoxes.oracle-controls.test.ts`, `helpers/discordBoxes.ts` | the two text boxes |
| `.../discord/discordRouting.oracle-controls.test.ts`, `discordRouting.predicates.test.ts`, `helpers/discordRouting.ts` | AC-3.8 (i), (i′) |
| `.../discord/discordReports.run.test.ts`, `discordReports.report-forms.test.ts`, `helpers/discordReports.ts`, `helpers/discordReportBuild.ts` | coverage report and known-differences report |
| `.../discord/discordOffline.fetch-failure.test.ts` | AC-3.5 as a case |
| `src/components/SlateEditor/__tests__/SlateEditor.typed-text-reaches-the-message.test.tsx`, `...typed-generated-text...`, `...typed-block-text...`, `SlateEditor.pasted-text-reaches-the-message.test.tsx`, `roundTripInputs.classes.test.ts` | AC-3.3 mounted limbs and the input classes |
| `src/components/SlateEditor/__tests__/helpers/{mountedEditor.tsx,roundTripInputs.ts,blockLayerEdits.ts}`, `helpers/data/{mountedBaseRed,blockLayerEditsBaseRed}.json` | the mounted drive, the input classes, the typed-edit enumeration, and the held-out base-red sets |
| `src/@types/jsdom.d.ts` | a minimal declaration for jsdom |

Record files (all under `verification/019/impl/`): `m3-red-1` to `m3-red-21`, `m3-mutants-*`, `m3-base-red-*`, `m3-residue-*`, `m3-suite-offline-*`, `m3-discord-live-8d7b344.log.txt`, `m3-typecheck-f4060c5.*`, `m3-convention-check-f4060c5.txt`.

## Patterns Extended

| Surface | Pattern extended |
|---|---|
| Project form | `vitest.config.ts:project()` (the factory is kept; it now also carries the default exclude) |
| Test helpers | `src/**/__tests__/helpers/` (the M2 `importersOf.ts` precedent); the single engine-naming helper `discordOracle.ts` (this round, `discordReports.ts` took `SYNTAX_ALL` from it, because the confinement test caught a second importer) |
| Config test | `src/__tests__/proxy.matcher-routes.test.ts`, a test of a root-level file placed in `src/__tests__/` |
| RNG | none exists in the repo; `mulberry32` is written once in `helpers/markdownGenerator.ts`; the block-layer seeds use the same `mulberry32`, the probe's LCG is kept as it was |
| Mounted editor drive | `SlateEditor.opening-writes-stored-text.test.tsx` (`mountDom`, fake timers, `onChange` writes); the typed and pasted tests extend it with the editor read from `slate-dom`'s `ELEMENT_TO_NODE` (QA's EC-4 probe) |
| Editor properties | tightened the existing `getInitialValue.stored-text-loads-unchanged.test.ts` and `withNormalizeNode.quote-and-fence-lines-settle.test.tsx`; the mounted limbs extend the existing `SlateEditor.*` test of the same surface rather than a new file per limb |

User-visible surfaces: M3 touches none. No flow is put to the owner.

## TDD Compliance

First reds are under `verification/019/impl/` (`m3-red-1.txt` to `m3-red-21.txt`). Rows 1 to 12 are the earlier parts (see the first two changelog rows); rows 13 onward are this round.

TDD Gate, this round: `discordBuild.locators` lazy-chunk cases fail as expected (`TypeError: loadLazyChunks is not a function`, `m3-red-13.txt`); a second assertion-level red when the fixture's table holds an exponent-spelled id (`3e3:"cc03"`: `predicate "lazy chunk name table" matched 0 tables`, the real build's five such ids). `discordRouting.predicates` fails with `Cannot find module './helpers/discordRouting'` (`m3-red-14.txt`). `discordReports.report-forms` fails with module absent (`m3-red-15.txt`), then `knownDifferencesMarkdown is not a function` (`m3-red-16.txt`), then five assertion failures when the box comparison is tightened to AN-6's per-character form (style set and marker flag; `m3-red-17.txt`). `SlateEditor.typed-text-reaches-the-message` fails with the helper module absent (`m3-red-18.txt`). `roundTripInputs.classes` fails with `holdsEmoji` undefined (`m3-red-19.txt`) and `blockLayerEdits is not a function` (`m3-red-20.txt`). `engine.import-confinement` fails on the planted non-literal loads (`m3-red-21.txt`). Proceeding to implementation, each.

| Function/Class | Test File | Test Written First? | Failure Verified? | Failure Reason | Pass After Impl? |
|---|---|---|---|---|---|
| `project()` + the two Discord projects and scripts | `vitest.config.discord-projects.test.ts` | Yes | Yes | AssertionError (`m3-red-1.txt`) | Yes |
| `CORPUS`, `LINK_INPUTS`, `TYPED_CASES` | `discordInputs.lifted-data.test.ts` | Yes | Yes | ModuleNotFoundError (first row of the module; `m3-red-2.txt`) | Yes |
| `mulberry32`, `generateInputs`, `SYNTAX_BITS` | `markdownGenerator.seeded-inputs.test.ts` | Yes | Yes | ModuleNotFoundError (`m3-red-3.txt`); assertion reds by mutants M3-r3a to M3-r3d (`m3-mutants-helpers-1f0b768.txt`, `m3-mutants-helpers-rerun-8d7b344.txt`): r3a killed; r3c killed; r3b and r3d survived the first run and are killed by the two cases added this round (`leads with the catalogue`, `draws %s both balanced and unbalanced`) | Yes |
| `canonFromNative`, `canonFromLegacy`, `nativeParse`, `storedLinkTarget` | `canonicalForm.appendix-a.test.ts` | Yes | Yes | ModuleNotFoundError (`m3-red-4.txt`); mutants M3-r4a killed; r4b survived, killed by the three `storedLinkTarget` cases added this round; r4c survives as equivalent (Outstanding 6) | Yes |
| `fetchBuild`, `loadBuild`, `locate`, `OracleError`, `lazyChunkNames`, `loadLazyChunks` | `discordBuild.locators.test.ts` | Yes | Yes | ModuleNotFoundError (`m3-red-5.txt`); this round `TypeError ... is not a function` and an exponent-id assertion (`m3-red-13.txt`); mutants M3-r5a to M3-r5d killed; lazy-chunk mutant (`evaluates no chunk`) killed (`m3-mutants-routing.txt`) | Yes |
| `openLive`, `legacyParse`, `driftReport` | `discord/discordLive.oracle-controls.test.ts` | Yes | Yes | ModuleNotFoundError (`m3-red-6.txt`); mutants M3-r6b killed; r6a (drift verdict inverted) survived, killed by `says the two are equal exactly when their hashes are` | Yes |
| `LEGACY_TREES_WEBHOOK` + the live webhook limbs | `discordInputs.lifted-data.test.ts`, `discord/discordLive.oracle-controls.test.ts` | Yes | Yes | TypeError reading `corpus` of undefined (`m3-red-7.txt`); mutant: webhook state with `allowEmojiLinks: false` fails both live cases (`m3-mutant-webhook-state.txt`) | Yes |
| `visibleFromNative`, `visibleFromLegacy`, `visibleDifferences` | `visibleForm.controls.test.ts` | Yes | Yes | ModuleNotFoundError (`m3-red-8.txt`); assertion reds by one mutant per behaviour, run in place and restored (listed in the earlier changelog row of this document's first checkpoint; console only) | Yes |
| `LEGACY_SURFACES`, `legacySurfaceParse`, `richRuleIds` | `discord/discordSurfaces.oracle-controls.test.ts` | Yes | Yes | ModuleNotFoundError (`m3-red-9.txt`); six mutants (`m3-mutants-surfaces.txt`) | Yes |
| `SURFACE_MASK_LITERALS`, `nativeSurfaceParse` | `discordOracle.surface-masks.test.ts` | Yes | Yes | AssertionError and TypeError (`m3-red-10.txt`) | Yes |
| `openBoxes`, `legacyBox`, `nativeBox` | `discord/discordBoxes.oracle-controls.test.ts` | Yes | Yes | ModuleNotFoundError (`m3-red-11.txt`); three mutants (`m3-mutants-boxes.txt`) | Yes |
| `NATIVE_BOX_FROZEN` | `discordInputs.lifted-data.test.ts` | Yes | Yes | TypeError reading `map` of undefined (`m3-red-12.txt`) | Yes |
| `referencesSwitch`, `callsFacade`, `routingReport`, `ROUTING_PREDICATES` | `discordRouting.predicates.test.ts`, `discord/discordRouting.oracle-controls.test.ts` | Yes | Yes | ModuleNotFoundError (first row of the module; `m3-red-14.txt`); assertion reds by mutants M1 (`referencesSwitch` always false), M2 (`callsFacade` always true), M3 (id boundary dropped), all killed (`m3-mutants-routing.txt`); the live cases pass at first run, so their red is the mutants only | Yes |
| `constructsOf`, `coverageMarkdown`, `knownDifferencesMarkdown`, `boxDifferences`, `buildReports` | `discordReports.report-forms.test.ts`, `discord/discordReports.run.test.ts` | Yes | Yes | ModuleNotFoundError (`m3-red-15.txt`); `knownDifferencesMarkdown is not a function` (`m3-red-16.txt`); five assertion reds for the style-set form (`m3-red-17.txt`); mutants M3-r16a to M3-r16d killed | Yes |
| `typeText`, `mountEditor`, `pasteText`, `typedMismatches`, `pastedMismatches` | `SlateEditor.typed-text-reaches-the-message.test.tsx`, `SlateEditor.pasted-text-reaches-the-message.test.tsx` | Yes | Yes | ModuleNotFoundError (`m3-red-18.txt`); the synchronous drive is shown red by its own control (writes stay `['']`); the property limbs are red at the base on the held-out inputs (`m3-base-red-mounted-418af30.json`); mutants M3-r20a and M3-r20b killed (r20b after the second-line check was added, `m3-mutants-helpers-rerun2.txt`) | Yes |
| `holdsEmoji`, `atomJoins`, `probeLines`, `blockLayerTexts`, `blockLayerEdits` | `roundTripInputs.classes.test.ts` | Yes | Yes | `holdsEmoji` undefined (`m3-red-19.txt`); `blockLayerEdits is not a function` (`m3-red-20.txt`); mutants M3-r18a, r18b, r19b killed; r19a survives as equivalent (Outstanding 6) | Yes |
| load property, normalise-and-settle property, typed-edit property | `getInitialValue.stored-text-loads-unchanged.test.ts`, `withNormalizeNode.quote-and-fence-lines-settle.test.tsx` | Yes (tightened existing) | Yes | Pass at the base on emoji-free inputs (Findings 2); red at the base on the held-out classes, on their named inputs (`m3-base-red-named-1f0b768.json`, `m3-base-red-edits-68f3656.json`); mutants of the functions each drives are owed to QA's sweep (Outstanding 5) | Yes |
| non-literal `import()` and `require()` scan | `engine.import-confinement.test.ts` | Yes | Yes | assertion (`m3-red-21.txt`); mutants M3-c1 to M3-c5 killed (c3 on its second run, after its anchor was corrected) | Yes |
| AC-3.5 as a case | `discord/discordOffline.fetch-failure.test.ts` | Yes | Yes | passes at first run (the behaviour was shown in an earlier part); mutant M3-o1 (the failure does not name the page) killed | Yes |
| `compareWasm` (Round 6) | `discordLive.drift-compare.test.ts` | Yes | Yes | TypeError `compareWasm is not a function`, both cases (`m3-red-drift-1.txt`); mutants `match = true` and `match = false` each fail one case (`m3-mutant-drift-match-true.txt`, `m3-mutant-drift-match-false.txt`) | Yes |
| `richRuleIds` shape and require checks (Round 6) | `discordSurfaces.rich-rule-ids.test.ts` | No: the function existed (its row above) and the file tightened its coverage at `b04c09f` | Yes, by stub tree | AssertionError on all four cases against a copy whose `richRuleIds` holds no body (`m3-r7-stub-rich-rule-ids.txt`); green at the real code (`m3-r7-stub-rich-rule-ids-green.txt`). The reviewer's mutants (comma form, shape check, `!rulesId` dropped) are KILLED; `!combineId` dropped survives (CR-16, a stated limit) | Yes |
| `driftReport` with an injected fetch (Round 7) | `discordLive.drift-compare.test.ts` | Yes | Yes | OracleError `fetching https://discord.com/assets/cafe01.wasm failed: fetch failed`: the stub was not used, the real fetch ran in `unshare -rn` (`m3-r7-red-1.txt`); mutants `compareWasm(readFileSync(PINNED_WASM), readFileSync(PINNED_WASM))` and `compareWasm(bytes, bytes)` each fail the `match` toBe(false) assertion (`m3-r7-a.txt`, `m3-r7-b.txt`); the fetch not injected fails as OracleError (`m3-r7-c.txt`) | Yes (`m3-r7-green-1.txt`) |
| `routingReport` with an injected fetcher (Round 8) | `discordRouting.predicates.test.ts` | Yes | Yes | OracleError `fetching https://discord.com/assets/abcd.js failed: fetch failed` in all four cases: the stub was not used, the real fetch ran in `unshare -rn` (`m3-r8-red-1.txt`); QA's six constant mutants and two operand swaps and the fetcher not passed on: all KILLED on `toEqual` (`m3-r8-q1.txt` to `m3-r8-s3.txt`) | Yes (`m3-r8-green-1.txt`) |

Premise corrections made while writing (each fixed in the test, recorded for the reviewer): the legacy box names its styles `strong`, `em` and `link` (not
`bold`, `italic`, `url`) and a bare url `url`; the legacy box writes a tab as one space and ends a line holding an inline object with a newline-only entry;
the native box has no entry for a body line inside a fence; a native label-less link carries the engine's normalised url; the typed cases include `x<n>`-keyed
extras; Appendix A is the **loose**-form disagreement set; `parse(text, 0)` falls back to the default mask, so a construct is detected by removing its bit
from `ALL`; the two boxes' `before_<style>` and `after_<style>` classes are not part of AN-6's score (style set and marker flag only), so the per-character
comparison follows AN-6's `an6-score.py`; the chunk table of the served runtime spells five ids in exponent form (`232e3`).

Self-check sweep. `node ~/.claude/tools/mutant-gen.js --repo . --range 22f3e58..1f0b768`: it writes 4 mutants, all on `src/utils/markdown/engine.ts` (M2's
fix rounds, whose mutants were run at `78c5f74` and `7dcedc9`); M3's own changes outside test directories (`vitest.config.ts`, `package.json`,
`src/@types/jsdom.d.ts`) give it no candidate, and every other changed file is a test file or a helper under `__tests__`, which the tool names and skips
(`m3-selfcheck-mutant-gen-1f0b768.txt`, `m3-selfcheck-mutants-1f0b768.json`). Because the helpers are themselves M3's code, I made hand mutants of the
helper guards in an isolated export of the tip (`git archive`, node_modules linked, driver `m3-mutants-helpers.js`, output to files, process group killed at 240 s):
first run 23 mutants, 16 killed, 7 survived (r3b, r3d, r4b, r4c, r6a, r19a, r20b); after the tightening, the 7 re-run with 6 new ones (rerun: 12 run, 9 killed;
second rerun: r20b and c3 killed). Final: 27 of 29 distinct helper mutants killed (this round's 23 first-run mutants plus the 6 CR-4 and offline mutants; the routing, surfaces, boxes and webhook mutants of the earlier parts are separate files), 2 survivors dispositioned in Outstanding 6. Each file is under
`verification/019/impl/m3-mutants-helpers*`.

## Class Sweep

Round 3 (fix round for CR-5 and CR-6). Red runs: `verification/019/impl/m4-red-4.txt` (CR-5), `m4-red-5.txt` (CR-6); mutants `m4-mutants-m3fix.txt`; live run `m4-discord-live-cr6.log.txt`.

| Finding | Enumeration command | Full output (hit count + lines) | Disposition of every hit |
|---------|---------------------|----------------------------------|--------------------------|
| CR-5 (a construct written from a withdrawn premise) | `git grep -n "<game:" -- src` (the reviewer's removal test over the generator's first 200 inputs is the instrument of record; mine is this text predicate for the one form) | 3 hits at `1698c80` (corrected from 4 at the reviewer's note: `mountedBaseRed.json:17` is not in the file): `markdownGenerator.ts:53` (the untagged near-miss), `discordReports.report-forms.test.ts:26` (asserts the form names no bit), `markdownGenerator.seeded-inputs.test.ts:156` (selects the near-miss) | All three are the near-miss by design. |
| CR-6 (a sandbox shim that closes one network API and leaves others live) | `git grep -c "XMLHttpRequest\|WebSocket\|EventSource\|sendBeacon" -- src/utils/markdown/__tests__` | 5 in `helpers/discordBuild.ts` (the four constructors replaced, plus the recorder), the new test file names them | `XMLHttpRequest`, `WebSocket`, `EventSource` and `navigator.sendBeacon` each refuse and record; `fetch` records; the live control asserts the attempt list is empty (it is: `m4-discord-live-cr6.log.txt`, 9 of 9) |

`m4-discord-live-cr6.log.txt` is stamped 21:37, before the 21:46 commit, and was run from the shared tree; "at the same code" is not verified here (the reviewer says QA owns that) and the Handoff-At line no longer claims it.

Residual after the fix: 0 live network constructors in the oracle window (the test drives each). Not done from CR-5's preferred form: the coverage run failing on a zero cell for a carried bit, and the residue measurement's re-run with the corrected game mention (Outstanding 11).

Earlier rounds: no reviewer finding in this milestone. Two gates fired in this round and were satisfied by changing the work, disclosed here:
- `engine.import-confinement.test.ts` (AC-2.1: the adapter and at most one oracle helper name an engine package) failed on the tree at `418af30`
  because my `helpers/discordReports.ts` imported `@discord/markdown-wasm` as a second oracle helper. Fixed by taking `SYNTAX_ALL` from `discordOracle.ts`.
  Why I had not seen it: I committed `418af30` after the markdown tests only, and ran the whole offline suite for the first time after it.
- `convention-check.js` now runs ESLint, and reported 75 FAILs on files committed earlier in M3 (`object-curly-newline`, `import/order`, `max-len`, `quotes`,
  `prefer-destructuring`, `no-unsafe-return`). Satisfied by `eslint --fix` over the M3 files and by wrapping the 26 over-long lines by hand; no rule was
  disabled and no config changed. Now 0 FAIL, 0 CANDIDATE (`m3-convention-check-f4060c5.txt`).

### Round 4 (CR-10: the attempt record has no failing assertion)

Red run `m3fix4-red-1.txt`: the new case in `discordBuild.locators.test.ts` fails on `XMLHttpRequest.addEventListener` missing from `oracle.attempts` (the fetch and WebSocket attempts were recorded). Fix at `2c1590f`: `RefusedXMLHttpRequest` is a Proxy, so any member touched, `open` or not, refuses and records (`open` by its address, any other by `XMLHttpRequest.<member>`); the case drives a synthetic module through `loadBuild` that touches an XHR before `open`, opens a WebSocket and calls `fetch`, and asserts the list reads empty before and the three entries after. Green `m3fix4-green-1.txt` (15 of 15). Mutants (`m3fix4-mutants-out/`, isolated export `scratchpad/export-m4b`): the reviewer's disconnect (`loadBuild` hands the shims `[]`), an XHR that records only `open`, a WebSocket that records nothing, a `fetch` that records nothing: 4 of 4 red.

| Finding | Enumeration command | Full output (hit count + lines) | Disposition of every hit |
|---------|---------------------|----------------------------------|--------------------------|
| CR-10 (an "attempted nothing" claim read from a record that can be empty while an attempt was made) | `git grep -n "attempts" -- src` | 22 lines in 4 files at `2c1590f`: the writer `helpers/discordBuild.ts` `refuse()` (called from fetch, XHR proxy, WebSocket, EventSource, sendBeacon); the carrier `loadBuild` → `Oracle.attempts`; readers: `discord/discordLive.oracle-controls.test.ts:48` (the live control), `discordBuild.locators.test.ts` (new case, reads it after a `loadBuild`), `discordBuild.network-refusal.test.ts` (own array, five reads) | The one production-path reader of a `loadBuild` window's record is the live control; the new offline case is the failing assertion for its wiring and for the XHR member gap. `EventSource` and `sendBeacon` record by address and have a case each in `network-refusal`. Residual: the live control still reads the record at Discord's evaluated code, which the offline case does not reproduce; whether that code attempts a request is unmeasured and stays so. Not in the class: the 7 paths jsdom never loads (the reviewer's blind spot). |

### Round 5 (QA Phase 2 at `2c1590f`: QAF-32 and QAF-33, MEDIUM severity floors)

Fixed at website `380e82d` on the chain branch (this round's commit); the records are `verification/019/impl/m4-m3fix-red-1.txt`,
`m4-m3fix-green-1.txt`, `m4-m3fix-red-2.txt` and the live run `m4-live-legacy-equality.log.txt` (the reports run, 6 of 6).

- **QAF-32 (AC-3.5).** `discordOffline.whole-command.test.ts` now sits in `pnpm test`, outside the discord directory, and spawns the
  whole `npx vitest run --project discord-node --project discord-dom` in a loopback-only namespace: non-zero exit, the page named, no
  `\d+ passed`. Seen red first with the old spawner still in the discord directory: `Tests 3 failed | 3 passed`, the case "reports no
  pass count" failing. The old `discord/discordOffline.fetch-failure.test.ts` is deleted (the new case holds its three assertions).
- **QAF-33 (C2 drift alarm).** `discord/discordReports.run.test.ts` writes the drift message to stderr in every run and at the head of
  `known-differences.md`; two cases read the report's head for both hashes and for the whole message. Seen red with the head write
  removed (2 failed, restored). The report holds one drift message for both the content comparison and the native-box section, which
  share the one pinned wasm; there is no separate "not comparable under drift" report to write.

| Finding | Enumeration command | Full output (hit count + lines) | Disposition of every hit |
|---------|---------------------|----------------------------------|--------------------------|
| QAF-32: a test that spawns a partial command and so cannot see the whole command's output | `grep -rlc "spawnSync\|execSync\|spawn(" src --include=*.test.ts --include=*.test.tsx` (derived; the finding carries none) | 1 hit before the fix (`discord/discordOffline.fetch-failure.test.ts`), 1 after (`discordOffline.whole-command.test.ts`) | the one hit is the whole-command case, residual 1 and it is the fix |
| QAF-33: a diagnostic the live run computes and nothing writes out | `grep -rn "process.stderr.write\|writeFileSync" src/utils/markdown/__tests__` over the tests, plus `grep -n "message:" helpers/*.ts` for returned diagnostics (derived) | 6 writer hits, 2 returned-message hits (`DriftReport.message`, `OracleError`'s constructor) | `coverage unexamined` already written to stderr; `DriftReport.message` now written; `OracleError` messages fail the run itself (a throw); the `engine.import-confinement` writes build a throwaway tree. Residual 0 unwritten |

### Round 6 (QA refresh at `e58f2ed`, record `908aeee0`: QAF-36, MEDIUM severity floor)

Fixed at website `9a5f4fe` and `b04c09f` on the chain branch. Records `verification/019/impl/m3-red-drift-1.txt`,
`m3-mutant-drift-match-true.txt`, `m3-mutant-drift-match-false.txt`; the mutants ran in an isolated export (scratchpad `export-m5`, a
copy of the working tree with `node_modules` linked), output to files.

- **QAF-36 (the drift alarm cannot say "different" offline).** `helpers/discordLive.ts` gains the pure `compareWasm(servedBytes,
  pinnedBytes)`; `driftReport` fetches, then calls it. `discordLive.drift-compare.test.ts` (offline, in `pnpm test`) holds two cases with
  literal hashes (`sha256sum` of `01 02 03` and `01 02 04`): different bytes give `match` false, both hashes and the text
  "DIFFERENT (drift, outcome C2)"; identical bytes give `match` true, "equal" and no "DIFFERENT". TDD Gate: `compareWasm is not a
  function` (red, both cases). Mutants: `match = true` fails the different case (1 assertion), `match = false` fails the equal case
  (1 assertion). Tree at `b04c09f`, run in an export (`git archive`, the ignored `next-env.d.ts` and `product_image.png` copied in for the
  typecheck): offline suite 212 files plus the 2 new, 3,460 of 3,460, exit 0 (`m3-suite-tip-b04c09f.{log.txt,exit}`); `pnpm run typecheck` exit 0
  (`m3-typecheck-b04c09f.txt`). The working tree itself carries uncommitted M5 work and was not the run.

| Finding | Enumeration command | Full output (hit count + lines) | Disposition of every hit |
|---------|---------------------|----------------------------------|--------------------------|
| QAF-36: a comparison whose "different" branch is reachable only through the live fetch | derived: the exported functions of the oracle helpers (`grep -n "^export \(async \)\?function" helpers/discord*.ts helpers/residueList.ts`), then for each `grep -lw <name>` over the offline tests and over `discord/` | 11 comparison or locating helpers: `compareWasm` (new, offline test), `referencesSwitch`, `callsFacade` (`discordRouting.predicates.test.ts`), `checkResidue`, `checkFamilies`, `signatureOf` (`residueList.check.test.ts`), `boxDifferences`, `constructsOf` (`discordReports.report-forms.test.ts`), `locate` (`discordBuild.locators.test.ts`), `richRuleIds` (live only, before this round), `routingReport` (live only) | `richRuleIds`: its two throw branches are reachable offline with a literal source; `discordSurfaces.rich-rule-ids.test.ts` added (4 cases), three mutants (shape check off, require check off, comma form dropped) each fail it. `routingReport`: assembles `locate`, `referencesSwitch` and `callsFacade` results and has no branch of its own; its parts are offline-tested; not changed. The rest were already offline-tested. Residual after the fix: 1 (`routingReport`, dispositioned) |

### Round 7 (code review's CR-15 at `b04c09f`, records `7b4c1ad3` and `6ee6d66b`: MEDIUM, a severity floor)

Fixed at website `d6aab03`. Records under `verification/019/impl/m3-r7-*`; the mutants ran in an isolated export (scratchpad `export-m5b`, a copy of
the tree with `node_modules` linked), the driver sending output to files and killing the process group at 300 s.

- **CR-15 (the served bytes are not shown to reach the comparison).** The structural fix: `driftReport(live, fetchImpl = fetch)` takes the fetch,
  and the three call sites (two in `discordLive.oracle-controls`, one in `discordReports.run`) pass `live` alone, so they are unchanged.
  `discordLive.drift-compare.test.ts` gains a case that runs `driftReport` offline over a minimal `Live` whose glue module names one wasm file
  (the two stub modules are built with `node:vm` so their source is kept verbatim for `sourceOf`), with a stubbed fetch returning a real
  `Response` of the bytes `09 09 09`. It asserts the requested address (`https://discord.com/assets/cafe01.wasm`), `match` false, and the served
  hash (`e740a6fa…`, from `sha256sum`). `match` is asserted first so that the reviewer's falsity signature is an assertion on `match`.
  TDD Gate: the new case fails as expected against the old `driftReport`, which ignored its second argument and ran the real fetch (network-isolated,
  `OracleError … fetch failed`, `m3-r7-red-1.txt`). Mutants: the reviewer's two (`compareWasm(readFileSync(PINNED_WASM), readFileSync(PINNED_WASM))`,
  `compareWasm(bytes, bytes)`) are KILLED on `expected true to be false` (the `match` assertion); `fetch` in place of `fetchImpl` is KILLED.
- **Disclosed:** my first run of mutant `m3-r7-c` was not network-isolated, so it issued one GET to `https://discord.com/assets/cafe01.wasm`
  (status 404, an address that holds nothing). I re-ran all three under `unshare -rn`; the table above is from the isolated run. The driver now wraps every run.
- **TDD rows for Round 6's two files** are added to the table above. `richRuleIds`'s test file was written against a function that existed, so
  its row is closed by a stub-tree red and green, not by a first red.
- **CR-16 (LOW, capped, a stated limit):** `!combineId` dropped survives `rich-rule-ids`; not owed this round. Left for the Planner batch as the reviewer wrote.

| Finding | Enumeration command | Full output (hit count + lines) | Disposition of every hit |
|---------|---------------------|----------------------------------|--------------------------|
| CR-15: an assembler of a served-versus-pinned comparison whose wiring can force its "equal" outcome with no assertion failing | derived: `grep -rn "export \(async \)\?function [A-Za-z]*Report" src/utils/markdown/__tests__` (`m3-r7-class-enum.txt`), then, for each hit, whether it pairs two operands | 3 hits: `buildReports` (`helpers/discordReportBuild.ts:39`), `driftReport` (`helpers/discordLive.ts:111`), `routingReport` (`helpers/discordRouting.ts:42`). A second query for a direct `fetch(` call in the helpers: 0 hits outside `driftReport`'s injected `fetchImpl` | `driftReport`: fixed above. `buildReports`: assembles the report text from the frozen and live readings and has an offline test of its forms (`discordReports.report-forms.test.ts`); it pairs no served operand with a pinned one: not in the class. `routingReport`: reads one live build and pairs no two operands, so no mis-wiring can force an "equal" outcome; its fields feed live assertions whose expected values are literals of today's served build, a separate property (a field forced to today's value) that the reviewer did not probe and I did not either: **not measured**, QA's population as the review names it. Residual after the fix: driftReport wiring mutants run 3, killed 3 |

### Round 8 (QA's QAF-38 at `d6aab03`, record `08b8193`: MEDIUM, a severity floor)

Fixed at website `81c68b2`. Records `verification/019/impl/m3-r8-*`; the mutants ran in an isolated export (`export-m5b`), every run under `unshare -rn`, output to files.

- **QAF-38 (`routingReport`'s fields are read by live cases only, so a field forced to today's value survives).** `routingReport(live, fetcher = fetch)`
  passes the fetcher on to `loadLazyChunks`; the live callers pass `live` alone. `discordRouting.predicates.test.ts` gains a case in four shapes, each over a stub
  `Live` (three modules built with `node:vm` so their source is kept verbatim; a build whose runtime names one lazy chunk, served by a stubbed fetcher returning a
  real `Response`): today's shape (no switch reference, the embed calls its three facade members, the V2 text calls `parse`); both surfaces behind the switch with no
  call; only the embed behind the switch with only its description call left; only the V2 text behind the switch with only `parseEmbedTitleWithoutLinks` left. Each asserts
  the whole report, `switchReferrers` included.
  TDD Gate: all four fail as expected against the old `routingReport` (the stubbed fetcher unused, the real fetch refused in `unshare -rn`, `m3-r8-red-1.txt`).
  Mutants: QA's six (`embedReferencesSwitch`, `v2ReferencesSwitch` constant false; the three `embedCalls` and `v2CallsParse` constant true) are KILLED, as are two operand
  swaps of mine (the embed reading the V2 module for the switch; the V2 call read from the embed module) and the fetcher not passed on (`m3-r8-driver-mut8.py`).
- Suite at `81c68b2`: 223 files, 3,272 of 3,272, exit 0 (`m3-suite-r8.{log.txt,exit}`); typecheck exit 0 (`m3-r8-typecheck.txt`). A first suite run had one 5,000 ms timeout in `preview.engine-not-ready` under load (the M5 sweep ran beside it), kept as `m3-suite-r8-first-run.log.txt`; the file alone passes and the rerun is green.

| Finding | Enumeration command | Full output (hit count + lines) | Disposition of every hit |
|---------|---------------------|----------------------------------|--------------------------|
| QAF-38: a report of the served build's shape whose fields are read only by live cases | derived: `grep -rln "live\.oracle\|live: Live" helpers` and `grep -rn "^export \(async \)\?function [A-Za-z]*(live: Live" helpers` (`m3-r8-class-enum.txt`) | 6 files, 7 exported functions taking `live`: `routingReport`; `driftReport` (Round 7); `legacySurfaceParse`, `openBoxes`, `legacyBox`, `nativeBox`; `domDifferences` and `domDiffersFromLegacy` in `previewDom.tsx` | `routingReport`: fixed above. `driftReport`: fixed in Round 7. The others return a parse or a comparison of one input through served code, checked against the expected value of each of 106 to 2,378 inputs: a field forced to a constant cannot match them all, so they are not the class by effect; QA's sweep of the rest of the class found nothing open (the message). Residual after the fix: report assemblers with live-only reads, 0 |

## Test Execution Results

| Command | Result | Capture |
|---|---|---|
| `unshare -rn` (lo up) `npx vitest run --project node --project dom`, tree at `f4060c5` (the handoff tip) | **exit 0**; 195 test files, 3183 of 3183 passed; wall 63.5 s (vitest "Duration" 62.5 s) | `m3-suite-offline-f4060c5.{log.txt,exit}` |
| the same, tree at `8d7b344` | exit 0; 195 files, 3183 of 3183 passed; wall 61.9 s | `m3-suite-offline-8d7b344.{log.txt,exit}` |
| the same, tree at `68f3656` (AC-3.3 limbs just landed, typed limb in three files) | exit 0; 195 files, 3171 passed; wall 70.3 s | `m3-suite-offline-ac33.{log.txt,exit}` |
| the same, tree at `7dcedc9` (M2's last suite, before M3's AC-3.3) | exit 0; 3041 tests, 186 files; wall 36.1 s (from the JSON's per-file end times) | `m2fix2-suite-7dcedc9-offline.json` |
| `npx vitest run --project discord-node` (network), tree at `f4060c5` | exit 0; 6 files, 37 of 37 passed, 13.6 s | `m3-discord-live-f4060c5.log.txt` (and `m3-discord-live-8d7b344.log.txt`, same result) |
| the same inside `unshare -rn` (lo up), the controls file | exit 1, `OracleError: ... fetching https://discord.com/app failed: fetch failed`, 5 skipped, no pass count | `m3-offline-discord.txt`; now also the case `discordOffline.fetch-failure.test.ts` |
| `pnpm run typecheck` (both tsc programs), tree at `f4060c5` | exit 0 | `m3-typecheck-f4060c5.{log,exit}` |
| `node ~/.claude/tools/convention-check.js website --since=5ec0621` at `f4060c5` | 0 FAIL, 0 CANDIDATE, 29 SKIP (`.json`, `.png`, `.yaml`, `.gitignore`, and the foreign `.playwright-mcp/` listing). The tool reports the id-token basename check as SKIPPED ("states an ID-token class this checker does not implement verbatim"): unchecked by tool. By hand: no basename, title or comment of an M3 file holds an ID token (grep with the workspace class over the 40 changed `.ts`, `.tsx`, `.json` files, 0 hits) | `m3-convention-check-f4060c5.txt` |

**AC-3.3 timing (EC-4; the cap is 60 s of added `pnpm test` wall time).** Whole offline suite 63.5 s at `f4060c5` (61.9 s at `8d7b344`) against 36.1 s at `7dcedc9`: M3 adds **27.4 s**, the AC-3.3 limbs
being most of it, under the cap. The box has 18 cores, so this is wall time with the files in parallel. The per-limb costs, from the collecting run at the base (sequential, one
mounted editor per input, `m3-base-red-mounted-418af30.json`): typed full + line over the corpus 12.8 s (268 and 221 emoji-free inputs, 28.7 ms and 23 ms per input), over 1,000
generator inputs 32.7 s (355 and 220 inputs, 63 and 47 ms per input), over the atom pairs 11.5 s, over 300 block texts 14.7 s; pasted limbs about 20 s in all. The mounted mean per input is
**2.2 to 2.6 times EC-4's 13.9 ms** (the `onChange` drive awaits an asynchronous act per keystroke). I therefore split the typed limb into three files so they run in parallel; the
generator count stays at the plan's 1,000 (the plan's rule is to drop the count when the cap is exceeded, and it is not exceeded).

**Which frozen Discord-derived families the live command re-derives, and which it does not (the plan asks for this list; QA's re-key reads it).**
Re-derived live, in `pnpm test:discord`: the 272 + 106 legacy trees under the webhook state (`discordLive.oracle-controls`), the probe-state trees' one differing input class
(emoji in a link label), the legacy visible forms of the five surfaces' calls (their legacy trees equal content's over the corpus: `discordSurfaces.oracle-controls`), the 279 native-box
literals on the pinned wasm (`discordBoxes.oracle-controls`), the routing and legacy calls (`discordRouting.oracle-controls`), the served-versus-pinned wasm hash. Not re-derived (frozen
from a read of served code): AN-3's six literal masks (`SURFACE_MASK_LITERALS`, held in `discordOracle.surface-masks.test.ts`), the 85 typed cases' text (they are inputs), and the
frozen probe-state legacy trees (`discordLegacyTrees.json`, kept for the one-input difference check only).

## Findings (what I read, for the reviewer and QA)

1. **Why EC-4's drive reached no `onChange` write (QAF-16).** `SlateEditor` writes to the message from a `useEffect` on the flattened text of its `descendants` state, which is set by
   Slate's `onValueChange` handler. Slate reports a change from a microtask queued after the operation applies. A synchronous `act(() => editor.insertText(ch))` returns before that
   microtask runs, so the write arrives after the act, outside it, and the editor gets no further render inside the drive. The drive that reaches it is `await act(async () => { editor.insertText(ch) })`
   per keystroke, then one async act running the pending timers. Controls (`SlateEditor.typed-text-reaches-the-message.test.tsx`): typing `a` into an empty editor yields the write
   `a`, in both modes; typing `ab` yields exactly `['', 'a', 'ab']`; the synchronous drive yields `['']` and the write `a` arrives only after an awaited microtask. The drive reads
   `writes.at(-1)`, never `editor.children` (the one `editor.children` read is the line-break control, which checks the model has two lines, as a sanity check of the drive and not of the property).
2. **Which limbs pass at the base, from a run at the base, not from a list (AC-3.4, critique SL-4).** The editor is unchanged by M3, so the tip is the base for it. Over six input
   classes in both modes (`m3-base-red-named-1f0b768.json`): (a) every emoji-free input of the corpus (268), links (99), the first 1,000 generator inputs (355), the probe (893), the
   atom joins (7,239) and 3,000 seeded block texts loads and saves unchanged, normalises with its text unchanged, and a second forced normalise performs zero operations, with 0 throws;
   (b) **every input holding an emoji is base-red on load and save** (corpus 2 of 4 emoji inputs: `😀` loads and saves as `:grinning:`, `👍🏽` as `:thumbsup:🏽`; links 3 of 7; generator 490 of
   645; probe 549 of 769; atom joins 899 of 1,181), which is AC-6.2's lift, so the emoji class is held out of the properties by an independent predicate (`holdsEmoji`, a regular expression, with controls);
   (c) **typed and pasted are base-red on quote and fence structure**: the six emoji-free corpus rows of EC-4 (143, 144, 153, 159, 258, 262: `> a\n> b` is saved `> a\n> > b`,
   `> a\nb` as `> a\n> b`, `> a\n>>> b` as `> a\n> >>> b`, `> ||sp||\n> **b**` as `> ||sp||\n> > **b**`), 10 of 355 generator inputs, 114 of 380 atom pairs (typed 95), 63 of 300 block texts (typed 60).
   The pasted limb fails on the same inputs as the typed limb, plus 19 atom pairs and 3 block texts it alone fails. Single-line mode holds on every input, typed and pasted. (d) The typed-edit differential
   enumerates **15,480 edits** over the first 800 block-layer texts, the count the plan states, and **346 of them are wrong at the base**, the count QAF-4 states: the lift is faithful.
3. **AC-3.8 (i), (i′) on the served build (679109, stable, 2026-11-23).** The embed renderer and the V2 text display are in lazy chunks, not the entry scripts, so `loadLazyChunks` reads the runtime's
   name table (6,711 chunks including the exponent-spelled ids), fetches them in batches of 64 (166 MB, about 11 s on this box, kept only when a chunk holds every needle of a predicate) and
   evaluates the matching ones into the oracle window. Predicates (each located by exactly one module, else C3): the native switch `native-markdown"` + `enable_native_markdown`
   (module 146849); the embed renderer `renderEmbedTitle=` + `renderEmbedDescription=` + `parseRichEmbedText` (module 190854); the V2 text display
   `allowList:!0,allowHeading:!0,allowLinks:!0,allowGameMentions:!0,previewLinkTarget:!0` + `TEXT_DISPLAY` (module 736157). The switch predicate was run on a **real member**: five modules require
   module 146849 (68059, 84046, 88484, 538355, 925065), 538355 being AN-3's content path (it also requires 997141); and on **real non-members**: the embed renderer and the V2 text display both
   reference neither the switch's id nor `enable_native_markdown`. The embed renderer calls the facade's `parseEmbedTitle`, `parseEmbedTitleWithoutLinks` and `parseRichEmbedText`, and the V2 text display
   calls its `parse`, each seen as a property call on the alias the module bound to the facade's module id. AN-3's chunk file names (`2420b0c09d1ff9a5.js`, `e940c8e032f54075.js`) are gone from this build: the chunk
   hashes moved, which is why the locator is by content.
4. **Residue grouping (item 2's remainder; M4's start reads it).** The 232, 234, 210, 169 and 232 minimal differing inputs per surface (`m3-residue-measurement-492b813.json`) are grouped by a text family each (a
   regular expression over the minimal input, in order, first match wins: `m3-residue-grouping-driver.py.txt`, output `m3-residue-grouping-492b813.{txt,json}`). **This is a report grouping over text, not the
   structural predicates M4 needs**: the tree predicates (D-14 (b)) are M4's. Description (and V2, which is identical) counts, minimal inputs and members: host-only or dotless http(s) url 38 and 351; emoji in a masked link
   9 and 272; empty masked link or destination holding markup 7 and 46; empty quote marker 6 and 68; `<id:...>` chip 2 and 36; emoji, zwj, keycap or flag sequence 22 and 40; list item after a newline with an unusual content
   character 39 and 83; code span built of backtick runs 22 and 31; empty or odd heading 9 and 34; spoiler runs 6 and 15; strikethrough runs 2 and 12; unbalanced or empty emphasis run 51 and 157; timestamp, mention and
   special-token chips 14 and 30; whitespace-only 2 and 2; ungrouped 3 and 4 (`<(:/x>`, ``` ``~` ```, `` `|`` ``). Field value is the same except no heading family and three more strikethrough members; title lacks masked links, lists
   and headings (its mask excludes them) and holds the host-only family at 59 minimal inputs and 876 members; title-with-url lacks the host-only family. A family is not a class with a predicate: for example the 171-member host
   `http://x` is a dotless host the engine links and legacy does not, and the 148-member emoji-in-label class is G-14's.
5. **Coverage report and known-differences report** (`discord/discordReports.run.test.ts`, over the corpus, the link inputs and 2,000 generator inputs at seed 20261123: 2,378 inputs; the editor adds the 85 typed cases).
   A construct is detected by removing its bit from `ALL` and comparing parses. Seven cells have no agree member and are named in the run output (stderr) and the report: `GAME_MENTION` on all six surfaces (the generator's
   `<game:id>` is plain text in both parsers, AN-8: no input holds the bit by the removal test) and `CODE_BLOCK` on `embedTitle` (the title mask excludes it). Known differences: content disagree class 1,116 of 2,378 in the loose form
   (37 of the 272 corpus, the Appendix A set) and 195 more in the strict form only; residue 1,181, 1,191, 1,380, 642, 1,181 of 2,378 for the description, field value, title, title with url and V2 text display (the measurement's
   counts, reproduced); editor, legacy box against native box per character (style set and marker flag): 1,545 of 2,463 differ, of which 28 of the 85 typed cases (AN-6 had 26 of 65 comparable, with 20 set aside for elements the
   typed text cases do not have) and 46 of 272 corpus. The report files are written to `website/discord-reports/`, git-ignored; the stage that runs the command copies them into `verification/019/`.
6. **jsdom lacks `HTMLElement.isContentEditable`**, which slate-dom's `hasEditableTarget` reads, so a dispatched `paste` is ignored unless the helper defines `isContentEditable` on the editable's element
   (one `Object.defineProperty` in `mountEditor`). The API is absent, not inert, in jsdom (the environment-fidelity convention's worse case does not apply); it does mean the pasted limb exercises slate-react's
   `onPaste` branch, the one used where `beforeinput` is unsupported, and not the `beforeinput` `insertFromPaste` branch a real browser takes (Outstanding 7).

## Outstanding Items

1. **Site-DOM limbs** of AC-3.1, AC-3.6, AC-3.7 are M4's (the renderers are M4's); AC-3.2's editor side is M5's; AC-3.8 (ii) per adjustment and the frozen residue list as data are M4's. The residue grouping in Findings 4 is the input to M4's choice of which classes get an adjustment under (a), (b), (c).
2. **Decision for the reviewer and QA, plan reading (Outstanding 7 of the earlier document):** limbs that fail at the chain base cannot land red in a green suite, and a known-wrong expected value is not admitted (axiom D). I landed each property over the inputs that hold at the base and **held out the inputs that fail**: the emoji class (by `holdsEmoji`, an independent predicate), the 6 + 10 + 114 + 63 base-red typed and pasted texts (data `helpers/data/mountedBaseRed.json`, a set of texts) and the 346 wrong edits (data `helpers/data/blockLayerEditsBaseRed.json`, a set of enumeration indices). Each held-out member was shown red at the base in a captured run on its named input (Findings 2, `m3-base-red-*`). No test asserts a held-out member stays wrong (that would be a pin, axiom D). M6 (AC-6.1, AC-6.2) deletes the hold-outs and lands the members. This is a reading, not a plan deviation; it goes to the planner if QA disagrees. A residual risk I name: a held-out set is a list that can hide a regression on one of its members; the captured runs, and M6's deletion, are the bound.
3. **Count of the generator in the mounted limb** is the plan's 1,000 (emoji-free: 355 full-mode, 220 single-line); the emoji-bearing 645 are base-red and held out. QA Phase 2 reads the timing at the tip against Test Execution Results.
4. **`pnpm test:discord` fetches 166 MB of lazy chunks** (about 11 s on this box) to find two modules. It is a standing cost of every run of the live command; the alternative, locating the lazy chunk by its dependent in the entry scripts, needs a predicate the entry scripts do not carry (the entry has no reference to the renderer's chunk id by a stable name). A reviewer may prefer a bounded fetch; it needs a stable pointer I did not find.
5. **Mutant sweeps of the property tests' target functions** (`getInitialValue`, `flattenNodeText`, `withNormalizeNode`, the paste handler) as AC-3.4 asks ("each criterion is shown failing under a restored mutation of the code it exercises") are **owed to QA's Phase 2 sweep**: they are mutations of product source, which this milestone does not change, and the sweep that decides a verdict is QA's. The properties' red at the base on the held-out members is the evidence I have for the typed and pasted limbs; the load and normalise limbs, which pass at the base, have no mutation shown by me. I named this as owed rather than running a product-source mutation without an isolated export for the editor's whole suite.
6. **Two surviving helper mutants, both equivalent over the committed input classes:** M3-r4c (the strict form also applies `storedUrl` to a link target): the native tree already carries the stored spelling, and so do the frozen legacy trees, so the strict and loose forms agree on every url in the corpus, the link inputs and the generator; the function itself is covered by its own three cases. M3-r19a (`blockLayerEdits` skips no line): every line of the first 800 seeded texts is one the loader keeps, so the skip never fires over the committed class; the count control (15,480) would catch a change in the class.
7. **What the jsdom paste drive does not show:** Findings 6. A browser walk (QA Phase 2 or UAT) would be the instrument for the `beforeinput` branch; M3 has none.
8. **The one site-source reading of the oracle's lazy-chunk fetch is network-bound:** `pnpm test:discord` needs the network; in a loopback-only namespace it fails loudly (`discordOffline.fetch-failure.test.ts`), and `pnpm test` runs offline and exits 0 (above).
9. Self-diagnosis, method level (two defects of mine reached a gate): (a) I committed `418af30` after running only the markdown tests, so the engine-confinement test (a whole-suite guard on a rule I knew, AC-2.1's second oracle helper) first ran after the commit; I ran the property rather than the suite that holds the guard. Whole offline suite before each commit that adds an importer. (b) I began the residue measurement (earlier part) by comparing visible forms on the generator and read the 50% difference as signal before reading ten minimal examples; shrink and print first, count after. (c) The first edit comparison of the boxes counted `before_<style>` classes the plan's score does not use (1,991 of 2,463 differing); I read AN-6's scoring script before trusting the figure (1,545 after).
10. The `.next` stale validator hazard did not arise (`pnpm run typecheck` exit 0, no build in this part).

11. **Fix round 3, not done:** CR-5's preferred form (the coverage run fails on a zero cell for a bit the surface's mask carries, naming masked-off cells) and the residue measurement re-run with the corrected game mention (`m3-residue-measurement-492b813.json` is built on the old generator); CR-4's remainder; CR-7's split and re-keying; CR-8, CR-9. The generator's mention list changed length, so its seeded draw shifted: 11 generator texts now fail at the editor base on quote and fence structure, the same class as before (held out; collected on the unchanged editor in both modes, typed and pasted agree and single-line mode holds on every input; `m4-base-red-generator-m3fix.json`). The generator class was replaced rather than shifted (reviewer's count: 8 members removed, 9 added, 2 kept), so the earlier members are not comparable one to one. The re-run is M4's own input (its adjustment choice), so it is taken at M4's measurement step.

## Next Steps

Code review of M3 at `f4060c5`, in this order of risk: the held-out sets (Outstanding 2), the lazy-chunk fetch (Outstanding 4), the `isContentEditable` shim (Findings 6). Then QA Phase 2 on the chain, the mutation sweeps owed (Outstanding 5), and the effort's M4 flows: M4 and M6 each owe the owner a flow ask before code (the brief); M4 begins by choosing, from Findings 4, which residue classes get an adjustment.

## Resumption State

Closed at devops Stage 1 (2026-11-25, website `48eb60a`); the section as it stood is at record `4fe3c793`.
