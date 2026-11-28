---
UUID: d7d4ca5c
Status: Addressed
Status-Detail: "Discharged: system-architecture.md and website.md A-11 reconciled to website master 4dcbf7d, plan 020's release (2026-11-28T04:16:44Z), which equals the release tree the closing passes read."
Owning-Stage: architect
Review-Trigger: when website master moves to plan 020's release tip (plan 020 reaches Released)
---

# Plan 020's release: reconcile the architecture record to the released tip

## What is seeded

Plan 020's closing passes wrote these record lines from website `4dcbf7d`, the release tree on `chain/020-slate-editor-rebuild`
after the UAT fix round, while production served `48eb60a`:

- `architecture/website.md` A-11 (rows 25 and 26), whose grade line reads "production serves `48eb60a` until plan 020's release";
- `architecture/system-architecture.md` Problem Areas "Slate block structure is recognised by hand regexes, not from a lossless
  parse" (its sentence "Production (`48eb60a`) recognises the same structure in `withNormalizeNode.ts` until plan 020's release"),
  "Editor undo and redo replay grows faster than the document", "Editor exceptions in production leave no signal" and "Production
  pages carry no build identity of their own" and "Controlled values are mirrored into local state by an effect", and the
  changelog rows of 2026-11-27 and 2026-11-28 for those passes.

Once `master` holds the release tip, an architect session:
1. reads the diff from `4dcbf7d` to the released tip over `src` (M3's housekeeping commit, any other tip commit) and restates any of
   those lines it changes;
2. replaces each "release tree `4dcbf7d`" and "until plan 020's release" phrase with the released `master` SHA, and drops the
   `48eb60a` production sentences;
3. adds a changelog row "Reconciled from Plan-020 implementation" to `system-architecture.md` and a row to `website.md`.

## Evidence

`architecture/closed/020-slate-editor-rebuild-architecture-findings.md` § Closing pass (read at `e97cc3b`) and § Second closing pass (read at `4dcbf7d`), through `git show`.

## Origin

Plan 020's architect closing pass (`architect-hooks-020`, brief `steering/020-brief-architect-closing.md`).

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-27T13:30 | architect-hooks-020 | Opened from plan 020's closing pass. Delivered to `steering-020` by SendMessage in the same round. |
| 2026-11-28T03:41 | architect-hooks-020 | Re-aimed at the release tree `4dcbf7d` after plan 020's second closing pass, with the new Problem Area added to the list. The trigger is unchanged. |
| 2026-11-28T04:24 | architect-hooks-020 | Fired: steering-020 read `git ls-remote origin master` = `4dcbf7da0e38` at 04:22Z (deployment record `3cb0a9e9`). Step 1: the diff from `4dcbf7d` to the released tip is empty (same commit). Step 2: the record lines now name `master` `4dcbf7d`, and the production `48eb60a` sentences are dropped. Step 3: `system-architecture.md` changelog row "Reconciled from Plan-020 implementation" and `website.md` row 27. Closed `Addressed`. |
