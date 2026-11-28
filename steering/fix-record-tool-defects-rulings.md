# Rulings — fixer chain fix-record-tool-defects (hooks record tools)

Steering: `steering-hooks-cleanup` (coordinator `steering-coordinator`). Carrier: `handoff/record-tools-defects-carried-from-the-inbox-2026-11-28.md`.
Origin: the project cleanup of 2026-11-28 (`steering/cleanup-2026-11-28.md`; `steering/hooks-cleanup-rulings.md`).

## 2026-11-28T21:35:27Z — HIS SELECTION opening the chain, and the scoping determination

**His word.** "Agent: fix both now (Recommended)" — answered by selection, `steering/hooks-cleanup-rulings.md` block 2026-11-28T21:32:06Z,
question "Tool fixes"; option text (this thread's): "Agent opens one small fixer chain: a fixer and a code reviewer, each change under 20
lines with its own test. The record's push deploys nothing. Once the fix lands, the next 06:43 run reads advisories again."

**Shape.** Two defects in the record's own tools, hygiene-sized; no dated outside event. Causes proven: (1) read at the code and run by a
refutation helper (`general-purpose-sonnet`, 21:03Z: the tool with its writes sent to scratch exits 1 with the same `git archive` error);
(2) read from code, not run (the volume behaviour is pi-batch's probe, cited by the carrier). Blast radius: two tools and their tests in the
shared record repository; nothing deploys. No specification uncertainty.

**Properties and the sweep** (helper `general-purpose-sonnet`, report kept in this thread's scratch as `scope-sweep.md`; read whole here).
- P1: "a tool that exports a fixed list of paths from a git ref fails its whole run, reading nothing, when one listed path is absent at that
  ref." Predicate `git … (archive|show|checkout|cat-file|ls-tree)` over the record's `tools/` (9 files) and website, project-utils at
  `origin/master` (whole repo), preview-image-generator at `origin/master` (`src`, `.github`, root config files; the secret-file gate bars
  the rest). Hits: 1 site, `tools/website-dependency-audit.js:42` (`EXPORTED`) and `:64` (`git archive`). Product repos 0. Under
  `verification/` (chain-local evidence, no tool calls it): 5 lines with a fixed path list. Cannot see a path list built through a variable
  with no literal verb.
- P2: "a tool that removes a Docker container it started leaves that container's anonymous volumes on the box." Predicate `docker|volume`
  and `rm -f|rm -fv` over the same region. Hits: 2 sites, `tools/uat-local-stack.sh:152` (`undo()`) and `:297` (`cmd_down`); the container
  is started by `docker run -d` near line 199 from `postgres:16`, without `--rm`. Its test asserts `rm -f stubcontainerid` at
  `tools/uatLocalStack.test.js` lines 877, 899, 943, 962. Product repos 0. Under `verification/`: 6 scripts start a container without `--rm`
  and remove it with `rm -f` (four `fix-personal-message-access`, `fix-get-one-absent-not-found`, `fix-recent-message-ids`) — closed chains'
  evidence. Cannot see the Docker API, or `-v` on a continuation line.
- Identifiers: `EXPORTED|pnpm-workspace|rm -f|rm -fv` over `tools`, `CLAUDE.md`, `README.md`: `tools/` alone.
- Open handoffs (39 `Review-Trigger` values read): fired by this change — the carrier itself, and
  `handoff/uat-local-stack-test-free-port-race-2026-11-11.md` ("when tools/uatLocalStack.test.js is next edited …").
- Record on the mechanism: `architecture/` and `research/` (open and closed) name neither tool; `planning/closed/017-existing-items-backlog.md`
  line 658 and `planning/closed/020-slate-editor-rebuild.md` line 1073 name `uat-local-stack.sh` as the UAT stack, with no consequence for
  either defect.

**Stage set:** `fixer-fix-record-tool-defects` → `code-reviewer-fix-record-tool-defects` (which also runs both tools' test files and the red
tests, the fix being under 20 production lines; a QA Phase 2 session `qa-fix-record-tool-defects` joins only if the fixer's count reaches 20).
No plan, critic, Phase 1, UAT, devops or security (nothing deploys; nothing root executes; the audit reads public advisory data). End step:
the commits on the record's `master` pushed by this thread once the review approves at a SHA (the record has no workflow directory, so the
push deploys nothing); then the audit's next scheduled run (06:43Z) reads advisories. Its result reaches the record without a reader: a
run that succeeds appends one `INBOX.md` entry per undispositioned advisory, and a failing run appends a failure entry, as the tool does
today. Retrospective: joins this thread's next fixer batch.

**Bounded scope statement.**
1. `tools/website-dependency-audit.js` exports only those of its listed paths that exist at the ref, so a path absent at the ref is not an
   error; a required path (`package.json`, `pnpm-lock.yaml`) absent stays one. `tools/websiteDependencyAudit.test.js` gains a red-first case
   for a ref without `pnpm-workspace.yaml` and `patches/`.
2. `tools/uat-local-stack.sh` removes its container with its anonymous volumes at both sites (`undo()`, `cmd_down`); its test's stub
   expectations follow, red first.
**The chain's paths** (shared record repository, on `master`; whole paths), each production path with its colocated test:
`tools/website-dependency-audit.js` with `tools/websiteDependencyAudit.test.js`; `tools/uat-local-stack.sh` with `tools/uatLocalStack.test.js`;
the chain's stage documents (`implementation/fix-record-tool-defects-implementation.md`, `code-review/fix-record-tool-defects-code-review.md`) <!-- check-repo:ignore: names the chain's documents before their stages write them -->
and `verification/fix-record-tool-defects/`. Standing tests naming these paths or basenames: none beyond the two colocated ones
(`git grep -l -E 'website-dependency-audit|websiteDependencyAudit|uat-local-stack|uatLocalStack' -- tools`, at record `087e3d09`: the four
paths above and `tools/website-audit-dispositions.json`, a data file, a named exclusion).
**Exclusions.** `tools/website-audit-dispositions.json` (no disposition changes); the free-port race in `tools/uatLocalStack.test.js`
(`handoff/uat-local-stack-test-free-port-race-2026-11-11.md`, fired by this chain's edit of that file: not in his words, so excluded; its
trigger is restated to the next edit after this chain, by this thread, in the round the chain closes); the `verification/` scripts of closed
chains; running the audit for real (its next scheduled run does); `rm -fv` anywhere outside `tools/`.
**Not covered by the sweep:** whether `pnpm audit` itself succeeds over today's lockfile once the export works (the first good run may
surface advisories published since 2026-11-25, which is the tool's purpose, not a defect); a Docker API caller.

## 2026-11-28T22:13:26Z — chain closed out

- Fix `b77bea8` (16 production lines, fixer's count; no QA Phase 2), code review Round 1 APPROVED_WITH_COMMENTS at `b77bea8`, carried to the
  marker-only `0c740df` by sub-entry 1.1, both suites re-run green there (27/27, 111/111, exit 0). Pushed: the record's `origin` `master`
  `ab511ac5..aa3e255e` at 22:10:50Z (`git ls-remote` equals `HEAD`; no workflow directory, so nothing deploys).
- Closed: `implementation/closed/fix-record-tool-defects-implementation.md` and `code-review/closed/fix-record-tool-defects-code-review.md`
  (Released); `handoff/closed/record-tools-defects-carried-from-the-inbox-2026-11-28.md` (Addressed).
- Routed handoff the chain created: `handoff/uat-local-stack-down-removes-by-name-2026-11-28.md` (CR-1 LOW, Owning-Stage fixer, open).
  Fired handoff: `handoff/uat-local-stack-test-free-port-race-2026-11-11.md`, dispositioned (excluded, stands) and its trigger restated.
- The review's Assumption Not Checked (a real `pnpm audit` over the reduced export returns advisories) has no reader of its own: if false,
  the 06:43Z run appends the tool's own failure entry to `INBOX.md`.
- Sessions `fixer-fix-record-tool-defects` and `code-reviewer-fix-record-tool-defects` stopped. No REJECTED round, QA Failed, re-scope or
  owner block, so no batch-of-one retrospective: the chain joins this thread's next fixer batch (steering.md, Fixer).
