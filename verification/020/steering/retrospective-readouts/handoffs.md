# Handoffs, retrospectives and INBOX read for plan 020 (read-only extraction)

Record root: /usr/local/bin/hooks/agent-output (a git repository; every git author is `lando`, so the creator is taken from the commit subject and the changelog author, not the author field).
Read as of 2026-11-28T04:28:42Z (`date -u`).

## Part 1. Handoffs that mention plan 020

Fields are from each file's front matter. "Created" is the creating commit's author date (`git log --follow --diff-filter=A --format='%h %aI %s' -- <file>`), cross-checked against the changelog's first row where there is one. 020 line numbers come from `grep -n 020 <file>`.

### 1a. Created by the 020 chain (3 files, plus 1 found by the date search)

- **handoff/020-slate-editor-rebuild-post-deploy-b8-2026-11-28.md**
  - Status: Open. Owning-Stage: the headless QA reader B8R (crontab kit `verification/020/post-deploy/kit/`); a failed read goes to steering.
  - Review-Trigger: first fire of B8R at least 15 min after the production push of the 020 release tip, with the Vercel read recorded.
  - Created 2026-11-28T03:44:16Z by `020 devops Stage 1: B-8 carrier handoff...` (commit 9326b109). Changelog row 94: devops-hooks-020, 03:44.
  - 020 lines: 4, 5, 6, 9, 13, 15, 55 (E-WEBSITE-PUSH 2026-11-28T04:16:44Z), 56 (E-PLATFORM-READ 04:19:10Z), 94.
  - Classification: created by 020. **Open, with work owed by 020**: the B-8 production read is the one post-deploy row 020 left.
  - Live state: `gate.log` (`/home/dev/.local/state/020-b8/gate.log`, `tail -3`) last line `2026-11-28T04:20:11Z skipped: 207s since the push, under 900`. `verification/020/post-deploy/kit/out/fires.log` does not exist (`cat`, "No such file", 04:28:42Z). The gate therefore opens about 04:31:44Z (04:16:44 + 900 s). B8R had not fired at the read.

- **handoff/formatting-preview-and-oracle-019-batch-rows-2026-11-26.md**
  - Status: Open. Owning-Stage: planner. Review-Trigger: a chain whose scope includes `website src/utils/markdown/**` opens, or `website pnpm-lock.yaml` is next changed (row CR-21).
  - Created 2026-11-26T02:28:07Z, commit b0490668 (`Plan 020 revision 0: ...`). Changelog row 75: planner-hooks-new, 2026-11-26T02:26, "Created from plan 019's batch rows, at plan 020 revision 0".
  - 020 lines: 4, 14, 15, 65, 69, 75. The file has one commit, so 020 never touched it again.
  - Classification: created by 020 (planner at 020 revision 0). **Open; no work owed by 020.** 020 excluded the 19 rows by scope (X-5). They are owed by the next chain that edits those files.

- **handoff/closed/plan-020-release-architecture-reconciliation-2026-11-27.md**
  - Status: Addressed. Owning-Stage: architect. Review-Trigger: website master moves to plan 020's release tip.
  - Created 2026-11-27T13:31:33Z, commit 2dff8ffb (`020 architect: closing pass on revisions 9 and 10...`). Changelog rows 42 (13:30 opened), 43 (2026-11-28T03:41 re-aimed), 44 (04:24 fired).
  - 020 lines: 4, 6, 9, 13, 16, 18, 26, 28, 32, 36, 42, 43, 44.
  - Classification: created by 020 (architect closing pass). Closed Addressed 2026-11-28T04:24 (commit ad04a27d). **Nothing owed.**

- Found by the date search, not in the `ls` output: none beyond the three above. The `git log --name-status` check (`git log --since=2026-11-25T12:00:00Z --name-status -- handoff/`, filtered for `A`/`R` lines) shows only b0490668, 2dff8ffb, 9326b109 added in 2026-11-26 to 28. Its R-lines also show a 019 file moved to closed/ on 2026-11-26 (62a446f1, `slate-formatting-link-targets-post-deploy-2026-11-25.md`). It was created on 11-25 by the 019 chain, not 020, so it is outside this list.

### 1b. Pre-existing, touched by 020, still Open

- **handoff/fix-emoji-pretransform-widths-picker-guild-emoji-ime-2026-11-23.md**
  - Status: Open. Owning-Stage: steering (steering-hooks-fixer routes; read is a signed-in walk or the owner's phone). Review-Trigger: the emoji insert path next edited, or a signed-in guild walk next run.
  - Created 2026-11-23 by `devops(fix-emoji-pretransform-widths): Stage 1` (commit ab4454d8, 08:27:59Z). Changelog row 41: devops, 2026-11-23T08:26.
  - 020 lines: 42 (steering-020, 2026-11-28T04:24, commit 6a4c96cf). Item 1 (guild emoji from picker) discharged by the signed-in walk, B-5, AC-2.13. Item 2 (IME) excluded as X-11. Released at 4dcbf7d. Stays Open for item 2.
  - Classification: pre-existing, touched by 020. **Open. Owed by 020: no.** Item 2 is owed by a phone or signed-in walk.

- **handoff/bug-evaluation-fixes-unclosed-assumptions-2026-11-08.md**
  - Status: Open. Owning-Stage: qa. Review-Trigger: next website or preview-image-generator effort scoped, or a user report naming one of the surfaces.
  - Created 2026-11-08T22:10 by devops-hooks-015 (changelog row 39; commit 2e114278, 22:12:12Z). Touched by qa-hooks-018 (2026-11-20, changelog row 40) and by 020 (row 41).
  - 020 lines: 41 (steering-020, 2026-11-28T04:24, commit 6a4c96cf). Excluded by scope as X-6; the surfaces lie outside 020's files. Stays Open.
  - Classification: pre-existing, touched. **Open. Owed by 020: no.**

- **handoff/typed-back-edit-leaves-saved-message-draft-2026-11-21.md**
  - Status: Open. Owning-Stage: planner. Review-Trigger: next website editing or data-loss effort scoped, or EmbedAuthor.tsx setName or the MessageProvider draft effect edited.
  - Created 2026-11-21T11:39 by qa-fix-desktop-draft-as-typed (commit dacab1ed, 11:39:41Z, subject `handoff: a typed-back edit leaves...`). Changelog row 67.
  - 020 lines: 68 (steering-020, 2026-11-28T04:24, commit 6a4c96cf). Case 2 excluded as X-7 (AN-6 point 5), with AC-2.16 kept as a property the rebuild keeps. Case 1 excluded as X-6. Stays Open.
  - Classification: pre-existing, touched. **Open. Owed by 020: no.**

- **handoff/slate-formatting-engine-and-oracle-follow-ups-2026-11-25.md**
  - Status: Open. Owning-Stage: planner. Review-Trigger: the `@discord/markdown-wasm` pin next changed, or the next chain touching the formatting region.
  - Created 2026-11-25T16:53 by devops-019 (changelog row 47; commit 4fe3c793, 17:09:29Z).
  - 020 lines: 48 (steering-020, 2026-11-28T04:24, commit 6a4c96cf). Excluded by scope as X-4. Trigger stands.
  - Classification: pre-existing, touched. **Open. Owed by 020: no.**

- **handoff/slate-code-line-emoji-load-normaliser-disagree-2026-11-25.md**
  - Status: Open. Owning-Stage: implementer. Review-Trigger: `codeFence.ts` `afterLine`, `getInitialValue.ts` `buildLines` or `withNormalizeNode.ts` `resolveLine` next edited after 019's release.
  - Created 2026-11-25T05:22 by planner-019 (changelog row 58; commit 1c718c16, 05:23:47Z). Changelog rows 59 and 60 are planner-019 re-aims.
  - 020 lines: 61 (steering-020, 2026-11-28T04:24, commit 6a4c96cf). AC-2.1 and AC-2.2 are in scope, and the 12 members load as they type. Not discharged: the fence count (AN-3, AN-7) is kept, so the residue is AC-2.8's, carried as X-14. Released at 4dcbf7d. The trigger's file names are stale, since `withNormalizeNode.ts` is absent from that tree.
  - The architect's INBOX entry of 2026-11-27 (INBOX.md line 68) reads the same handoff and asks for the trigger to be re-aimed at `codeFence.ts` `afterLine`.
  - Classification: pre-existing, touched. **Open. Partly owed by 020:** the fence-count residue is 020's stated limit X-14, not discharged. 020 owes no further act in this document.

- **handoff/slate-formatting-unwalked-browser-behaviour-2026-11-25.md**
  - Status: Open. Owning-Stage: steering thread for the Slate formatting effort. Review-Trigger: the first user report about the editor or preview after 019's or 020's release, or the next chain touching `src/components/SlateEditor/**` or `DiscordContentEditor/**`.
  - Created 2026-11-25T16:53 by devops-019 (changelog row 64; commit 4fe3c793).
  - 020 lines: 6, 31 (section "Plan 020 (the editor rebuild), reconciled 2026-11-28"), 33, 35, 37, 45, 46, 65 (changelog row, devops-hooks-020, 2026-11-28T03:49; commit 944f2e99).
  - 020 did: items 2 (B-1), 3 (B-12) and 4 (AC-2.2) walked or met; items 1 and 5 stand (X-10). It routed its stated limits X-16 to X-18, X-21, X-22(b), X-23, X-25, the critique's cycle-3 limit, and the implementer's `withPasses` assumption into this file as report carriers.
  - Classification: pre-existing, touched by 020. **Open. Owed by 020: no.** The routed items are carriers for user reports.

- **handoff/architect-obligations-carried-from-the-inbox-2026-11-25.md**
  - Status: Open. Owning-Stage: architect. Review-Trigger: the architect's next commission in this record.
  - Created 2026-11-25T23:21 by steering-records-batch38 (changelog row 163; commit 5b1da6d1, 23:23:26Z).
  - 020 lines: 4 (Status-Detail: "limb (1) moved to plan 020's closing pass"), 164 (changelog row 2026-11-26T02:42, architect-hooks-020). Commit 8c9ab12f (2026-11-26, the 020 architect conformance pass) touched the file.
  - 020's row discharged devops-019's entry and architect-019 limb (3), and moved limb (1) to 020's closing pass. That closing pass landed: `architecture/system-architecture.md` changelog rows 2026-11-27T13:29 and 2026-11-28T04:24, and `architecture/website.md` A-11 rows 25 to 27 (`grep -n '^| 2026-11-2[6-8]'` on both files). The handoff's own changelog has no row recording this, so its Status-Detail still reads as pending.
  - Still open for the architect, not 020: limb (2), limb (4), and every entry dated 2026-11-18 to 2026-11-23.
  - Classification: pre-existing, touched by 020. **Open. Owed by 020: no** (limb (1) was 020's, now done; the handoff was not updated).

### 1c. Pre-existing, touched by 020, now closed (Addressed, under `handoff/closed/`)

- **handoff/closed/slate-editor-rebuild-retrospective-019-seeds-2026-11-25.md**: Addressed. Created 2026-11-25T18:23:21Z by retrospective(019), commit d451993e. 020 lines 4, 44 (steering-020 row, 2026-11-28T04:24, commit c81ab7d6): the three seeds discharged as M2's Stops (`planning/closed/020-slate-editor-rebuild.md` line 1063).
- **handoff/closed/slate-smart-quote-repair-untested-2026-11-24.md**: Addressed. Created 2026-11-24T07:59:55Z by planning(019), commit 14309101. 020 lines 4, 39 (steering-020 row, commit 4591f5b7): smart-quote repair removed under D-7 and AN-8. `git ls-tree 4dcbf7d -- src/components/SlateEditor/withNormalizeNode.ts` is empty.
- **handoff/closed/slateeditor-index-preexisting-react-hooks-lint-errors-2026-11-24.md**: Addressed. Created 2026-11-24T03:48:16Z by steering, commit 6866cd75. 020 lines 4, 60 (steering-020 row, commit 485186bf): AC-2.18, eslint with `--max-warnings=0` over 73 files at 0 errors and 0 warnings, against 8 errors at the base.

### 1d. Summary of Part 1

| File | Location | Status | Created by | Class | Open, owed by 020? |
|---|---|---|---|---|---|
| 020-slate-editor-rebuild-post-deploy-b8-2026-11-28.md | handoff/ | Open | 020 devops Stage 1 | created by 020 | **Yes**: B-8 read pending |
| formatting-preview-and-oracle-019-batch-rows-2026-11-26.md | handoff/ | Open | 020 revision 0 (planner) | created by 020 | No |
| plan-020-release-architecture-reconciliation-2026-11-27.md | handoff/closed/ | Addressed | 020 architect | created by 020 | No (done) |
| fix-emoji-pretransform-widths-picker-guild-emoji-ime-2026-11-23.md | handoff/ | Open | devops fix-emoji-pretransform-widths | pre-existing, touched | No |
| bug-evaluation-fixes-unclosed-assumptions-2026-11-08.md | handoff/ | Open | devops-hooks-015 | pre-existing, touched | No |
| typed-back-edit-leaves-saved-message-draft-2026-11-21.md | handoff/ | Open | qa-fix-desktop-draft-as-typed | pre-existing, touched | No |
| slate-formatting-engine-and-oracle-follow-ups-2026-11-25.md | handoff/ | Open | devops-019 | pre-existing, touched | No |
| slate-code-line-emoji-load-normaliser-disagree-2026-11-25.md | handoff/ | Open | planner-019 | pre-existing, touched | Partly: residue is 020's limit X-14 |
| slate-formatting-unwalked-browser-behaviour-2026-11-25.md | handoff/ | Open | devops-019 | pre-existing, touched | No (routed carrier) |
| architect-obligations-carried-from-the-inbox-2026-11-25.md | handoff/ | Open | steering-records-batch38 | pre-existing, touched | No (limb 1 done; handoff not updated) |
| slate-editor-rebuild-retrospective-019-seeds-2026-11-25.md | handoff/closed/ | Addressed | retrospective(019) | pre-existing, touched | No |
| slate-smart-quote-repair-untested-2026-11-24.md | handoff/closed/ | Addressed | planning(019) | pre-existing, touched | No |
| slateeditor-index-preexisting-react-hooks-lint-errors-2026-11-24.md | handoff/closed/ | Addressed | steering | pre-existing, touched | No |

Commands behind Part 1: `ls handoff/ handoff/closed/ | grep -E '2026-11-2[678]'`; `awk` front-matter extraction (first `---` block) per file; `git log --follow --diff-filter=A --format='%h %aI %s' -- <file>`; `grep -n 020 <file>`; `sed -n '<n>p' <file>` for the changelog rows.

## Part 2. Recommendations sections

### 2a. retrospectives/closed/019-slate-formatting-discord-engine-retrospective.md (Recommendations, lines 200 to 216)

1. Change `~/.claude/agents/steering.md` (Standing check) and `~/.claude/agents/architect.md` (conformance): an architect design read before a third fix round when the second consecutive round is rejected on the same defect class.
2. Change `~/.claude/agents/planner.md` (acceptance criteria): a library-dependent literal is set from a recorded probe before the gates read it.
3. Change `~/.claude/agents/steering.md` (Prompting the owner): an option sentence whose premise the block marks unread is not put.
4. Change `~/.claude/agents/steering.md` (Implementer hand-off read) and `~/.claude/agents/implementer.md`: a standing-rule breach is corrected at the hand-off read, not deferred.
5. Change `~/.claude/agents/planner.md` and `~/.claude/agents/steering.md`: a record-update text a milestone owes is an exit criterion, checked by path.
6. Change `~/.claude/tools/wait-pid.py` (or a sibling) and `~/.claude/agents/implementer.md`: add a wait keyed on a run's systemd scope or pids.
7. Change `~/.claude/tools/mutation-run.py` (defaults and docstring): one worker per mutant run, refuse outside a MemoryMax scope, reject `--bail`.
8. Change `~/.claude/agents/steering.md` (Standing check): read each session's `waitingFor` at each check and send the owner-wait notice at first sight.
9. Change `~/.claude/agents/devops.md` (release closure): document that `Committed` closes are re-stated `Released` after the push.
10. Change `~/.claude/agents/steering.md` (Standing check, scope): offer a "release essentials" freeze in the same turn when the owner replaces a design.
11. Create `agent-output/tools/` (a pinned browser runner), and change `~/.claude/agents/qa.md` and `~/.claude/agents/uat.md`: lift the walk scripts into one runner.
12. For the editor rebuild only: `handoff/slate-editor-rebuild-retrospective-019-seeds-2026-11-25.md` (named as the carrier, not a file to change). That handoff is now closed Addressed (see 1c).

### 2b. retrospectives/closed/018-next-upgrade-save-size-cap-retrospective.md (Recommendations, lines 121 to 133)

1. Change `~/.claude/agents/devops.md` (Phase 2C): run the serving read, version read and ledger fill before any housekeeping step; the Phase 2B ask names every runbook prompt.
2. Change `~/.claude/agents/steering.md` (Prompting the owner): a mechanism premise cites a read of the mechanism or its artifact's provenance.
3. Change `/usr/local/bin/hooks/agent-output/CLAUDE.md` ("Local builds of `website`"): a local walk signed in as the test account does not press Log out; also `~/.claude/agents/browser-walker.md`.
4. Change `~/.claude/tools/convention-check.js` (line 91, `HOOKS_CLASS_LINE`): re-pin to the workspace CLAUDE.md class line, which adds `qaf`, and add a test that reads the live line.
5. Change `~/.claude/tools/mutant-gen.js` (operator table, line 12) and `~/.claude/tools/tdd-check.py` (`NOT_PYTHON`, line 39).
6. Change `~/.claude/agents/steering.md` (common-brief template): name the record-write forms (Edit or `record-edit.js` with `{now}`).
7. Change `~/.claude/CLAUDE.md` ("A blocked action is reported, never retried in different words"): lodge the owner's ruling that an rtk filter's usage refusal is a gate satisfied by its remedy.

## Part 3. INBOX.md entries mentioning 020 or the slate rebuild

`grep -n -i '020\|rebuild\|slate' INBOX.md` (78 lines in the file). Four entries, all dated in the 020 window:

- L57 to 58, 2026-11-26, qa-hooks-020: `tools/check-repo.js` reports a LINKS failure in steering's AN-7 refutation re-run, `steering/020-rulings.md:319`.
- L62 to 64, 2026-11-27, qa-hooks-020: LINKS failure at `code-review/020-slate-editor-rebuild-code-review.md:525`; asks the code reviewer to correct the path.
- L67 to 70, 2026-11-27, architect-hooks-020: read `handoff/slate-code-line-emoji-load-normaliser-disagree-2026-11-25.md` at `e97cc3b`; the load and normaliser no longer disagree; residue is the fence count (X-14); restated a Problem Area in `architecture/system-architecture.md`; did not edit the handoff.
- L72 to 77, 2026-11-28, uat-hooks-020: three check-repo failures in 020 documents (LINKS at `qa/020-slate-editor-rebuild-qa.md:1195`; CHANGELOG-ROW-ORDER and CHANGELOG-ROW-VS-COMMIT at `code-review/020-slate-editor-rebuild-code-review.md:32` and `:33`); asks qa-hooks-020 and code-reviewer-hooks-020 to correct.

No other INBOX entry matches `020`, `rebuild` or `slate` (case-insensitive grep).

## Limits

- "Who created" is inferred from commit subjects and changelog authors, since every git author here is `lando`.
- Each "Open" status is the front matter's value at this read. The B-8 gate and reader state is a snapshot at 04:28:42Z.
- Handoffs were not edited. Only this report was written.
