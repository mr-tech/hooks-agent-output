---
UUID: 215003eb
Status: Addressed
Status-Detail: "Discharged by plan 017 M3-a (released 2026-11-19, website master 787bec5): a signed-out draft at route 0 is restored unchanged, its test red at 1ad625e; planning/closed/017-existing-items-backlog.md lines 655-661 and its fired-handoffs row at line 1349. Nothing is owed by this document."
Owning-Stage: >-
  Unassigned. Next step, if anyone picks this up: read `src/providers/MessageProvider/index.tsx`'s
  route-0 mount effect against the informal observation below and decide whether a fix is still
  needed, then write a real covering test under `~/providers/MessageProvider` that imports the
  production module (this deleted file never did).
Review-Trigger: >-
  Re-read this if a user reports cached local message edits disappearing after a refresh at
  `/message/m/0`, or if anyone proposes writing a new test for MessageProvider's route-0
  initialization.
---

# Handoff — a pinned "cached edits lost at route 0" bug, deleted by test-suite cleanup

**Raised:** 2026-08-27, by `implementer-hooks-014`, plan 014 M4b (row 43), on D2.

## What the deleted test claimed

The file's own header and its one `BROKEN`-titled case, quoted verbatim (case title and inline
comment):

> `it('BROKEN: unconditional copyIntroMessage() replaces cached edits', ...)`
> `// This is the current bug — cached edits are lost`

The file's header framed the claim as: refreshing `/message/m/0/send` while not logged in replaces
locally cached message edits with the default intro message, because (its words) "the mount effect
unconditionally calls `copyIntroMessage()` instead of checking localStorage first."

## Why this chain deletes it rather than fixes it

Plan 014 (Hooks test-suite cleanup) ruling D2: a test pinning a known-unfixed bug is deleted, and
the bug is logged here instead — no bug fixes happen inside a test-cleanup chain. Separately, the
file is disposed of under class H7 (zero-production-import transcription): it imported nothing from
`~/` or `bot/` at all. Its `copyIntroMessage` and `selectInitialMessage` were **local
re-implementations** of production names, not the production functions — so even where the file
passed, it was never exercising `src/providers/MessageProvider/index.tsx`. The seven other cases in
the file (a "FIXED" ternary branch, two `localStorage`-shaped round-trip cases, and others) tested
the same local transcription, not the module.

## What is established and what is not

**Not verified by this chain — out of scope by ruling, stated so a later reader does not read
silence as confirmation either way.** No test was run against production code to determine whether
the described defect is currently live.

**An informal observation, made in the course of dispositioning this file, offered as a lead and
not as a verification:** `src/providers/MessageProvider/index.tsx`, in the mount effect gated on
`paramMessageId === '0' && !messageCode`, currently reads:

```ts
const local = localMessageStore.current;
const tmp = local.id ? copyIntroMessage() : local;
```

That is the **ternary** form the deleted test's own "FIXED" cases described as correct — not the
unconditional `copyIntroMessage()` the "BROKEN" case named. Whoever picks this up should not take
that as proof the bug is fixed: reading one `useEffect` in isolation does not establish what
`local.id` and `local` actually hold at runtime, what `localMessageStore.current` resolves to before
this effect runs, or whether a different code path (e.g. the initial value from
`useLocalMessageStore` in `src/utils/hooks/useLocalStorage.ts`) reintroduces the same loss earlier
in the chain. It is a lead for the next investigation, not a closed question.

## Surface with no covering test

No surviving test in the suite imports `src/providers/MessageProvider/index.tsx` and exercises its
route-0 mount-effect initialization logic specifically (checked: `grep -rl 'MessageProvider'
src --include='*.test.ts*'` names six files, none of which cover this effect — they cover hash
parity, toast rendering, and a JSON editor repair path). This surface is recorded here per plan 014
AC3 rather than silently dropped.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-28T20:58 | steering-hooks-cleanup | Document closed (project cleanup 2026-11-28). Status: Addressed. Plan 017 fired this handoff's trigger (a new test for MessageProvider's route-0 initialisation) and recorded it discharged by M3-a (`planning/closed/017-existing-items-backlog.md` lines 655-661, 1349); 017 is Released. The former `Status-Detail` (the deleted pin, the defect's production state unverified by chain 014) is kept in the body above; the "Surface with no covering test" section is superseded by M3-a's test. The file had no changelog until this row. |
