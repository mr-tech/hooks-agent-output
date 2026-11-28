---
UUID: 84088472
Status: Open
Status-Detail: "uat-local-stack.sh cmd_down checks the tool's label on the container named hooks-postgres-local, then removes by that name in a second docker call; a container swapped in between is removed with its anonymous data volume. Owed: bind the removal to the id the check read. Blocks nothing."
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
