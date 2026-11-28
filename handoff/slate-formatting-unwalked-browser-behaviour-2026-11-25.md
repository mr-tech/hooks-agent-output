---
UUID: 612ecc22
Status: Open
Status-Detail: "Behaviour plan 019 shipped that no one read in a real browser, and where a user report about it is recorded. None holds the release."
Owning-Stage: "steering thread for the Slate formatting effort (steering-hooks-fixer)"
Review-Trigger: "the first user report about the editor or the preview after plan 019's or plan 020's release, or when the next chain touching src/components/SlateEditor/** or src/components/DiscordContentEditor/** opens"
---

# Editor and preview behaviour not read in a real browser (plan 019)

## What is seeded

Each item names what would show it is wrong.

1. **Timestamp locale.** No walk read an `s` timestamp in the preview under a non-`en-US` browser language. Wrong if every viewer sees
   `en-US` text for `s` and `S` whatever the browser's language.
2. **Shift+Enter in a quote line.** UAT walked Enter and paste after a `> ` line, not Shift+Enter. Wrong if Shift+Enter carries the quote
   marker where Enter does not, or the reverse.
3. **Colouring cost.** The editor's per-edit colouring cost was never profiled in Chrome. Wrong if a 4,096-character multi-line unit takes
   over 16 ms to decorate, or typing visibly lags.
4. **An unsettled emoji.** After a key that crosses an unclean code fence an emoji can show as text; that the next keystroke settles it was
   not read in Chrome. Wrong if it stays plain text after a further key in the same run of lines, or the editor throws.
5. **Discord's native text box.** The editor's expected colours come from Discord's box code run under jsdom. No account on the native
   path has been seen (plan X-13). Wrong if such an account's box colours a case differently.

**Where a user report goes.** Plan 019 routed user reports to rows of its Exclusions table (X-13 to X-26) and to its QA register's report
list (emoji lifted differently from Discord; a continued quote that cannot be ended; a pause on a long input; an editor error or misplaced
character after a code-fence or `>>>` keystroke, or near inline code in a long message). Those documents are closed. A report is
recorded here, dated, with its text and who read it.

## Plan 020 (the editor rebuild), reconciled 2026-11-28

Plan 020's entry disposition fired this handoff at its scoping and kept it as the report carrier (`planning/closed/020-slate-editor-rebuild.md` § Fired handoffs).

**Items above, as plan 020 left them.** Item 2 (Shift+Enter in a quote line) was walked by 020's UAT, PASS (register B-1, AC-2.9). Item 3 (colouring cost in Chrome) was walked, PASS (B-12, AC-2.14); the browser's per-key cost is X-21 below. Item 4 (an unsettled emoji after an unclean fence) is AC-2.2, met at QA Phase 2. Items 1 and 5 stand (plan 020 X-10).

**Plan 020's stated limits whose user reports are recorded here** (each in its words, plan revision 15):
- **X-16.** The caret after an undo or redo of an edit-class member outside AC-2.6's captured undo domain. A report of a misplaced caret after undo.
- **X-17.** Undo and redo cost of edit-class members other than AC-2.11's four fence members over `a🙂` lines (base undo up to 9.2 s on 4,097 empty lines). A report of a slow undo.
- **X-18.** The cost of a fence opened or closed over quote lines that hold emoji (unmeasured; 3.4 to 6.4 times `48eb60a` on the prototype). A report of a slow fence over quoted emoji lines.
- **X-21.** A keystroke that changes only its own line costs about 72 ms from key to screen at 2,000 lines, the same as the released editor (D-14). A report of typing lag.
- **X-22 (b).** A selected range holding an emoji, pressed on the picture, moves only the picture (`a🙂b c` saves `ab c🙂`), as `48eb60a` does. At `4dcbf7d` a picture on its own does drag and its emoji moves. A report of an emoji drag.
- **X-23.** The desktop editor's second effect hop through `usePassedProp` (`DiscordContentEditor/Desktop.tsx`) still drives update-depth messages in jsdom; not seen in the browser at the fix. A React error #185 report.
- **X-25.** Caret moves outside AC-2.6's click and arrow rows that no stage walked: Shift+Arrow and Ctrl+Arrow across an emoji, a key other than a character, Backspace or Delete after a click, and the undo of a click replacement. A report of a lost key or a misplaced caret beside an emoji.
- **The critique's stated limit, cycle 3 pass 2** (`critiques/closed/020-slate-editor-rebuild-critique.md`): a copy or a cut with a caret and no selection applies no operation, and AC-2.6 has no caret row for it. Wrong if the caret moves after such a copy or cut.
- **The implementer's unverified assumption** (`implementation/closed/020-slate-editor-rebuild-m2-implementation.md` § Outstanding Items): `withPasses`'s `known` set starts empty for the mounted editor, so the first edit after a load parses every line once; its cost is inside AC-2.10's bound on the smoke cells. Wrong if the first keystroke after opening a long message visibly pauses where later ones do not.

A report is recorded here, dated, with its text, who read it and the limit it meets.

## Evidence

`qa/closed/019-slate-formatting-discord-engine-qa.md` (§ the register's user-report paragraph, § Assumption Not Checked);
`code-review/closed/019-slate-formatting-discord-engine-code-review.md` § Assumption Not Checked (Rounds 5, 6 and its sub-entry);
`planning/closed/019-slate-formatting-discord-engine.md` § Exclusions.

## Origin

Plan 019's closure at devops Stage 1: items whose only carrier was a chain document.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-25T16:53 | devops-019 | Written at Stage 1 closure from the chain's forward-item sweep. |
| 2026-11-28T03:49 | devops-hooks-020 | Reconciled at plan 020's Stage 1 closure: items 2 to 4 walked or met by 020, items 1 and 5 stand; 020's stated limits that route user reports here written in (§ Plan 020); the fired trigger restated to the next report or the next chain touching the editor. |
