---
UUID: 84088472
Status: Addressed
Status-Detail: "Discharged by fixer chain local-stack-extras (item 5) at 65a3a181. QA Phase 2 (qa/local-stack-extras-qa.md, § Item 5) re-derived the three docker rm/stop sites as by id, and its mutants R1, R2 and R3 (by name restored) were each killed."
Owning-Stage: fixer
Review-Trigger: "when tools/uat-local-stack.sh is next edited after fixer chain fix-record-tool-defects closes"
---

# Handoff — `uat-local-stack.sh down` removes by name what it checked by name

## What is seeded

`cmd_down` in `tools/uat-local-stack.sh` (at agent-output `b77bea8`) resolves its target twice: `inspect` reads
`{{.State.Status}}` and the `hooks.uat-local-stack` label of the container *named* `hooks-postgres-local`, and then
`"$DOCKER" rm -fv "$NAME"` removes whatever container carries that name at the second call. A container removed and re-created under
the same name, without the tool's label, between the two calls is removed, and since `b77bea8` its anonymous data volume
(`/var/lib/postgresql/data` of `postgres:16`) with it; before `b77bea8` the volume survived as a dangling volume. The undo path does
not have this shape: it removes by the ids `docker ps -aq --filter label=hooks.uat-local-stack.call=<call value>` returns.

Owed, the class eliminated: every removal or stop of a container the tool decides on by a check is addressed by the container id the
check read, never by the name. Preferred: `inspect` also reads `{{.Id}}`, and `cmd_down` passes that id to `rm -fv`. Its parse `${line#* }` currently takes the
whole remainder as the label value, so the id is parsed as its own field and `STATE` and `LABELLED` keep their values at every caller. The same shape
exists for `docker stop "$NAME"` in `undo()`'s `STARTED=1` branch (reversible, so lower stakes). A test asserts the stub's `rm` argv
carries the id, and is seen red with the name restored.

Magnitude: an unmeasured hypothesis. The window is the gap between two docker CLI calls, and needs another session to remove and
re-create an unlabelled container with that name inside it.

## Evidence

- `git show b77bea8:tools/uat-local-stack.sh`, functions `inspect` and `cmd_down`; the undo's id-bound form in `undo()`.
- Code review `code-review/fix-record-tool-defects-code-review.md`, CR-1. The real-docker probe of `down` over the label and mount
  classes is `verification/fix-record-tool-defects/review/probe-down-real-docker.sh`, with output in `probe-down-b77bea8.txt`. It does
  not exercise the race.

## Origin

Code review of fixer chain `fix-record-tool-defects`, Round 1, CR-1 LOW (code-reviewer-fix-record-tool-defects).

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-28T21:50 | code-reviewer-fix-record-tool-defects | Created from CR-1 of the chain's code review, Round 1 |
| 2026-11-30T00:36 | fixer-local-stack-extras | Trigger fired (the tool edited at 9c7c22b0); picked up as item 5 of `steering/local-stack-extras-rulings.md` 2026-11-29T23:19:09Z. Removal in `cmd_down` and the stop in `undo()` go by the id `inspect` read; controls `down-by-name` and `undo-stop-by-name` in `verification/local-stack-extras/fixer/mutation-stub/` killed. Record: `implementation/local-stack-extras-implementation.md`. |
| 2026-11-30T02:41 | fixer-local-stack-extras | Document closed. Status: Addressed. QA Phase 2 QA Complete at `65a3a181` found item 5 discharged (§ Item 5: three docker removals by id, mutants R1 to R3 killed); QA routed the `Addressed` write to the discharging stage. Moved to `closed/`. |
