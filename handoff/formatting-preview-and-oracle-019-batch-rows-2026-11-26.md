---
UUID: 5e5eed3b
Status: Open
Status-Detail: "Nineteen of plan 019's Planner batch rows, on the preview, the engine adapter, the Discord oracle and their tests, left open when 019 released. Plan 020 (the editor rebuild) excludes them by scope. Owed: each row's change, or its stated limit, by the next chain that edits those files. Blocks nothing."
Owning-Stage: planner
Review-Trigger: "when a chain whose scope includes website src/utils/markdown/** (the preview, engine.ts, the oracle helpers or their tests) opens, or when website pnpm-lock.yaml is next changed by a chain (row CR-21)"
---

# Plan 019's open batch rows on the preview, the engine and the oracle

## What is seeded

Plan 019 (`planning/closed/019-slate-formatting-discord-engine.md` § Planner batch, revision 26) released with these rows open: its
D-33 handed them to the editor rebuild "as they stand". The rebuild, plan 020, edits only `src/components/SlateEditor/**` and
`src/@types/slate.d.ts`, so it excludes them (plan 020 Exclusions X-5). Each row's owed change, in full, at website `48eb60a`:

1. **QAF-27.** AC-4.3's timestamp-edit class gains `<t:1700000000:s> <t:1700000000:f>`, editing the `f`: the preview's timestamp edit
   changes the `f`, not the `s`. A test asserts it, seen red under a mutation of the edit target.
2. **CF-16.** The `vi-VN` timestamp locale case resets dayjs to `en` first, or runs in its own test module, because dayjs's locale is
   process-global and an earlier case can leave another loaded.
3. **CF-17.** The channel list for mention names reaches the preview renderer through the parser state and `preview.tsx`'s `Ctx`,
   supplied from a non-throwing guild-context read; `/preview` supplies nothing. If built otherwise, code review weighs the deviation.
4. **F-34 SL-11.** AC-4.4's residue sentence reads: "category ids, archived thread ids, and ids of channel types outside `[0, 5, 15, 2,
   13]`". Forum ids are on the channel list and render their name.
5. **Custom emoji `alt`.** M4's "Their output is unchanged" sentence carries the exception: a custom emoji's `alt` is `:name:`, as
   AC-4.4 states and Discord's DOM shows.
6. **Large emoji.** CF-10's "Today both come from `simple-markdown`'s emoji rule" is wrong: at `5ec0621`, `jumboify` had no caller,
   so no large emoji was drawn before 019. The preview now draws a message of only emoji and whitespace large. Correct the record's
   sentence; the behaviour stands (steering's answer, 019 effort rulings block 2026-11-23T22:20Z).
7. **CF-20 and F-38 SL-12.** AC-3.7's atom unit agrees when its kind agrees at the same place in the unit sequence, and its identifying
   fields agree where the legacy node carries them (a mention's kind and id; an emoji's custom id, name and animated flag, or its
   Unicode value; a timestamp's seconds and style). The DOM reader takes an atom's kind and id from the element, never its text.
8. **M4 Outstanding 0a (e).** AC-3.1's DOM limb names its exclusion: inputs holding a `command`, `game` or `static` mention (402
   inputs at `e58f2ed`), drawn as source text by 019's D-17.
9. **M4 Outstanding 0a (g).** An exclusion row: timestamps whose seconds exceed `Number.MAX_SAFE_INTEGER` render a rounded time (one
   input, corpus:191); reason, a date past year 275,760 is not a real message's.
10. **M4 Outstanding 0a (h).** AC-4.5 names its check as built: the `staticParserFor` export is absent (a test), plus a hand-read grep.
11. **QAF-37.** In `preview.dom-equals-engine-tree.test.tsx`, the exclusion case re-asserts its own filter's patterns and cannot fail;
    a wider exclusion passes it. The next change to that test or the exclusion makes the case discriminate, with an expectation
    independent of the filter, seen red under a widening mutant.
12. **CR-17.** `visibleForm.ts` `walk` tests `STYLE_NAMES` before `n.name === 'c'`, so its inline-code arm is dead. Put the `c` arm
    first, then delete `decorator.preview-equals`' `codeWithKids` work-around.
13. **CR-16.** In `discordSurfaces.rich-rule-ids.test.ts`, add a case whose omitted require is the combine module, so
    `richRuleIds`' `!combineId` guard is exercised.
14. **CR-15's Risks line.** The drift alarm can be wired to report only "equal". Its falsifier is CR-15's offline case, red under the
    reviewer's two operand mutants; a later plan's Risks names the class and the falsifier.
15. **CR-12.** `preview.tsx` `createHeading` draws `h${level}` from an unbounded number. A pin change's re-run includes a heading level
    beyond 3.
16. **CR-14.** `discordOffline.whole-command.test.ts` spawns a transcribed copy of the `test:discord` command. The next change to that
    test or the script spawns the script by name.
17. **Critique cycle 3 assumption.** `dayjs.locale()` read at render is the locale `LoadLocale` set for that viewer; AC-4.7's `vi-VN`
    and `en-GB` fixtures, supplying the tag through react-aria's locale, exercise it. Confirm they do.
18. **AN-8 limb 5.** 019's RK-2 text takes the slow-CPU reading: at 4× CPU, 150 of 150 formatted in both modes; warm margin min
    562.0 ms, cold min 638.0 ms (`verification/019/analysis/an8/rows-cpu4-{warm,cold}.json`).
19. **CR-21.** `emoji-regex` is in website `package.json` with no importer. It is removed by the next change that owns the lockfile,
    with that change's lockfile disposition.

QAF-47 (the preview's fenced-code-block test renders by hand) is not here: its carrier is
`handoff/preview-fenced-code-block-test-hand-rolled-renderer-2026-11-24.md`.

## Evidence

- Each row's source, as 019's Planner batch cites it (record documents and SHAs there); read row by row at 019 revision 26 by
  planner-hooks-new on 2026-11-26.
- Out of plan 020's scope: `steering/020-rulings.md` block "2026-11-26T02:15Z — scoping determination", scope statement.

## Origin

Plan 020 (`planning/020-slate-editor-rebuild.md`), revision 0, Exclusions X-5 and § Carried from the sizing and plan 019, group P.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-26T02:26 | planner-hooks-new | Created from plan 019's batch rows, at plan 020 revision 0. |
