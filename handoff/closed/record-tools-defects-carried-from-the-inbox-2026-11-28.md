---
UUID: 7f7a22f1
Status: Addressed
Status-Detail: "Both defects fixed by fixer chain fix-record-tool-defects (fix b77bea8, review markers 0c740df; code review APPROVED_WITH_COMMENTS carried to 0c740df), pushed with the record's master aa3e255e. The audit's next scheduled run reads the export without pnpm-workspace.yaml and patches/; a failure there appends its own INBOX.md entry. Nothing is owed by this document."
Owning-Stage: fixer (steering scopes the chain on the owner's word)
Review-Trigger: "the owner's word opening a fixer chain on either item, or the next edit of tools/website-dependency-audit.js or tools/uat-local-stack.sh, whichever comes first"
---

# Handoff: two record-tool defects carried from the inbox

## What is seeded

1. **The daily dependency audit of website fails at every run (since 2026-11-26T06:43Z).** `tools/website-dependency-audit.js`
   exports a fixed list of paths from website `origin/master` (`EXPORTED`, line 42: `package.json`, `pnpm-lock.yaml`,
   `pnpm-workspace.yaml`, `patches`) with `git archive`, and `git archive` refuses a pathspec that matches nothing. Website commit
   `4897f1c` (2026-11-24, plan 019: "simple-markdown leaves the product, with its rules, its patch and …") deleted
   `pnpm-workspace.yaml` and `patches/simple-markdown@0.7.3.patch`; both are absent at `origin/master` `4dcbf7d`. Every run since
   that reached master logs `git archive: exit 128 fatal: pathspec 'pnpm-workspace.yaml' did not match any files`. Consequence: the
   scheduled reading of `pnpm audit --prod` over the released lockfile, which the owner asked for (`steering/website-deps-review-rulings.md`,
   block "2026-11-20T23:44Z — his answers on the dependency-review leftovers: … build a scheduled audit"), has read nothing for three days; a new advisory would go unread. Owed: the
   export takes only the listed paths that exist at the ref (an absent optional path is not an error), with the test
   (`tools/websiteDependencyAudit.test.js`, which today builds a repo carrying all four) gaining a case for a ref without
   `pnpm-workspace.yaml` and `patches/`. The tool's own note says the first run to succeed reports every advisory it finds
   undispositioned.
2. **`tools/uat-local-stack.sh` leaves an anonymous volume per container.** It starts `postgres:16` with `docker run -d` (line 199) and
   removes the container with `"$DOCKER" rm -f` (line 152 in the `up` cleanup, line 297 in `cmd_down`). The `postgres:16` image declares
   `/var/lib/postgresql/data` as a volume, and `rm -f` leaves it; `rm -fv` leaves none (pi-batch's probe, 2026-11-25). Owed: both
   removals become `rm -fv`, with the stub in `tools/uatLocalStack.test.js` expecting the flag. Asked by pi-batch on his selection of
   2026-11-25 ("Agent: draft both rules (Recommended)", whose option text said "The hooks local test stack's own fix is lodged with
   that record.").

## Evidence

- `/home/dev/.local/state/website-dependency-audit/cron.log`: runs 2026-11-21 to 2026-11-25 read advisories (81, 81, 57, 57, 57; 0
  undispositioned); runs 2026-11-26, 11-27 and 11-28 each `website-dependency-audit failed: git archive: exit 128 fatal: pathspec
  'pnpm-workspace.yaml' did not match any files` (read 2026-11-28T20:50Z).
- `git -C /usr/local/bin/hooks/website cat-file -e origin/master:pnpm-workspace.yaml`: exit 128; `ls-tree --name-only origin/master`
  lists no `pnpm-workspace.yaml` or `patches`; `git show --name-status 4897f1c` shows both deleted (2026-11-28T21:01Z).
- `tools/uat-local-stack.sh` lines 152, 199, 297 read 2026-11-28T21:02Z. The volume behaviour: statbot record
  `process-improvement/uncleared-files-trace-2026-11-25.txt` § C4, as the inbox entry cites it (not re-run here).

## Origin

`INBOX.md` entries "2026-11-26 — website-dependency-audit (crontab, `tools/website-dependency-audit.js`) — FYI" and "2026-11-25 —
pi-batch — FYI" (the `rm -fv` ask), processed by `steering-hooks-cleanup` in the project cleanup of 2026-11-28
(`steering/cleanup-2026-11-28.md` § Pass 3); the entries are deleted from `INBOX.md` in the same pass.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-28T21:02 | steering-hooks-cleanup | Created from two inbox entries; whether to open a fixer chain now is put to the owner in the cleanup's closing prompt. |
| 2026-11-28T22:13 | steering-hooks-cleanup | Document closed. Status: Addressed. Discharged by `implementation/closed/fix-record-tool-defects-implementation.md` and `code-review/closed/fix-record-tool-defects-code-review.md`; the review's Assumption Not Checked (a real `pnpm audit` over the reduced export returns advisories) surfaces, if false, as the tool's own failure entry in `INBOX.md` at the 06:43Z run. |
