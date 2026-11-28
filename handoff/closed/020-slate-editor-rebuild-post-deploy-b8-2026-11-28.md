---
UUID: 2c3854bf
Status: Addressed
Status-Detail: "Plan 020's one post-deploy row, QA register B-8, read PASS on production hooks.gg by the scheduled reader B8R at 2026-11-28T04:37Z, 20 minutes after the push of website master 4dcbf7d (Result line; run-B8R-complete row; output verification/020/post-deploy/kit/out/B8R.20261128T0437Z.json). Its two crontab lines are removed. Nothing is owed by this document."
Owning-Stage: "the headless QA reader B8R, scheduled by crontab (kit verification/020/post-deploy/kit/); a failed read goes to steering as a block"
Review-Trigger: "the first fire of reader B8R at least 15 minutes after the production push of website master carrying plan 020's release tip, with the Vercel platform read recorded"
---

# Plan 020 post-deploy row: the rebuilt editor on production (B-8)

## What is seeded

One row of plan 020's blocking-condition register (`qa/020-slate-editor-rebuild-qa.md` § Blocking-condition register, row B-8;
closed at devops Stage 1 and then under `qa/closed/`). It gates nothing of the release act. It is decided on the first production
read after the deploy. Plan 020 M3, "Post-deploy observable" and "Post-deploy observable, the deploy moved" (D-8; AC-2.15).

**B-8, post-deploy-observable.** Carried in full from QA's cell and the later blocks that name it.
- **Condition, limb 1 (M3's observable, a health check).** On production hooks.gg, compose without saving an embed description of
  200 `a🙂` lines whose last line ends in a backtick, and type a backtick at the end of line 1. Read the console and the JSON view.
- **Condition, limb 2 (curly quotes; amended 2026-11-27T14:10, revision 10, record `7942a664`, D-8; critic approval `195b6aa4`).** In the
  same session, compose without saving an embed description, type `it’s` (U+2019), and read the JSON view's description by code point.
- **Instrument as the register states it.** Test-account browser on hooks.gg; `browser_console_messages` level `error`; the JSON
  view's description read by code point (QA's function, `verification/020/qa/phase2/b8-curly-quote-base/README.md`). Fallback: a
  `browser-walker` run of the same steps. Revision 2 names the page-error event as the instrument; `browser_console_messages` returns
  uncaught page errors (QA's control at 2026-11-26T03:08Z).
- **Instrument as scheduled.** `node verification/020/post-deploy/kit/b8-read.js <out.json>`: the same steps in a fresh signed-out
  headless Chromium, as QA's base reading was signed out. It dismisses the log-in prompt and opens the first embed's description.
  Limb 1's 200 lines are pasted (019's walk K4), the caret is checked at the end of line 1 before the key, and page errors and
  `console.error` are captured. Limb 2 types `it’s` key by key and reads the JSON view with QA's function. Nothing is saved or sent.
- **Liveness for the absences.** A planted `console.error` is captured before limb 1's zero is read (QA: "the release read repeats
  the control first"). Limb 2's positive control: U+2019 typed into the JSON CodeMirror reads U+2019, so the keystroke path delivers it.
- **Earliest-decidable condition.** Vercel serves the release tip: the production push of website `master` carrying the tip
  (event E-WEBSITE-PUSH below) and devops's platform read (`vercel ls --prod`, `vercel inspect`) showing the deployment built from the
  tip serving the production alias (event E-PLATFORM-READ). The release act changes the code this row reads, so it cannot be read before.
- **Predicted.** Limb 1: 0 console errors after the key; the JSON view's description holds the typed backtick. Predicted the same under
  `48eb60a` (019 released the D-28 fix), so limb 1 is a regression health check, not a discriminator. Limb 2: **U+2019** under the
  rebuild; **U+0027** under `48eb60a`. The limb discriminates, and one read decides it.
- **Failure mode.** Limb 1: the editor throws on a backtick in a long description in production. Limb 2: the user types `it’s` and
  production still saves `it's`, so the rebuild is not what production serves, or it rewrites quotes in a real browser where the
  mounted-editor tests said it keeps them. A `'` read after the platform read is a disagreement between the two instruments, or a
  defect of the rebuild in a real browser: the reader reports it to steering as a block, naming both readings. It does not reopen the
  release. M3's "Base reading shows U+2019" branch does not apply (the base reads U+0027).
- **Deadline.** The first fire at least 15 minutes after the push with E-PLATFORM-READ filled. An unread result (no browser, no page,
  no editor, a control that did not fire) is not a verdict; the next fire reads again.

**Result:** **PASS** (2026-11-28T04:37Z): limb 1 no error after the key, backtick on line 1; limb 2 U+0069 U+0074 U+2019 U+0073; output `verification/020/post-deploy/kit/out/B8R.20261128T0437Z.json`; read 20 min after the push

## Event ledger

Devops fills `When` in the round that pushes (E-WEBSITE-PUSH) and in the round its Vercel read shows the tip serving (E-PLATFORM-READ).
The reader's gate opens 15 minutes after the push, once both are filled.

| Event | When (UTC) | Ref, SHA or deployment | Recorded by |
|---|---|---|---|
| E-WEBSITE-PUSH | 2026-11-28T04:16:44Z | website `master` `48eb60a` -> `4dcbf7da0e389457e232ebdc2ab08841ccd9c2a8` at origin (`release-move.js`, `verification/020/devops/r6-release-move.txt`; `ls-remote` after, `r7-ls-remote-after.txt`) | devops-hooks-020 |
| E-PLATFORM-READ | 2026-11-28T04:19:10Z | `dpl_6apsTMzW9jeLP5WbSkCC1ac16i1d` (`hooks-gg-website-599fhsdff-hooks-gg.vercel.app`): Ready, created 04:16:47Z; the build log reads `Branch: master, Commit: 4dcbf7d`; aliases `hooks.gg`, `www.hooks.gg`, `hooks-gg-website-git-master-hooks-gg.vercel.app`; the served wasm is 1,230,190 bytes, sha256 `da7b9e5e…57fb0`, as built at the tip (`verification/020/devops/r8-*.txt`) | devops-hooks-020 |

## Schedule

- Crontab line, installed 2026-11-28 at Stage 1: hourly at minute 37, 28 to 30 November and all of December 2026. It runs
  `verification/020/post-deploy/kit/gate.sh`, and only when the gate opens,
  `node ~/.claude/tools/post-deploy-launcher.js verification/020/post-deploy/kit/briefs/B8R.md`.
- Gate skips are logged outside the record, at `/home/dev/.local/state/020-b8/gate.log`; launcher fires at
  `verification/020/post-deploy/kit/out/fires.log`.
- Browser library: `playwright-core` from a cache directory on this box (the script lists three locations). If all are gone, the read
  reports UNREAD.
- Remove the crontab lines when this carrier is closed.

## Evidence

- QA's base reading on production, 2026-11-27T14:08:39Z, origin `master` `48eb60a`: limb 2 U+0027, control U+2019
  (`verification/020/qa/phase2/b8-curly-quote-base/README.md`).
- This reader on production, 2026-11-28T03:38Z, origin `master` `48eb60a` (read at the remote just before):
  `verification/020/post-deploy/kit/out/base-48eb60a.20261128T0338Z.json`. Limb 1: 200 lines, caret at the end of line 1, control
  captured, 0 errors after the key, description begins `a🙂` + backtick. Limb 2: U+0069 U+0074 U+0027 U+0073; control U+007D U+2019.
  It equals QA's base. The run before it (`base-48eb60a.20261128T0337Z.json`) typed limb 1's backtick at the start of line 1; the
  script then gained 019 K4's caret check, and an off-end caret now reads UNREAD.
- The same script against a local build of website `4dcbf7d` (a `git archive` export with no `.env` file; `SKIP_ENV_VALIDATION` set in
  the export's `next.config.js` only, so the client renders), 2026-11-28T03:41Z:
  `verification/020/post-deploy/kit/out/dryrun-local-4dcbf7d.20261128T0341Z.json`. Limb 1 as above, 0 errors after the key. Limb 2:
  U+0069 U+0074 **U+2019** U+0073; control U+2019. One console 404 on load, the Vercel Speed Insights script on a local server (as UAT
  recorded). So the scheduled instrument tells the two editors apart.
- UAT's E7 at `4dcbf7d`, `it’s` in an embed keeps U+2019 (`uat/020-slate-editor-rebuild-uat.md` § Fix round pass, row B-6).

## Origin

Plan 020 M3 (post-deploy observables) and QA register B-8; the carrier is devops's Stage 1 act (devops.md Stage 1 step 8; the row's
Discharging-document cell, "`handoff/<name>.md`, created by devops at Stage 1").

## Changelog

| Date | Author | Change | Token |
|---|---|---|---|
| 2026-11-28T03:44 | devops-hooks-020 | Created at Stage 1 with B-8 carried in full, the production base read and the local dry run by the scheduled script, the gate, the kit and the schedule. Disclosed: the record's stamp gate refused this row's first, typed stamp; it is replaced by the `date -u` minute. | created |
| 2026-11-28T04:37 | B8R | Read B-8 once on production hooks.gg (status 200, signed out, nothing saved): limb 1, 200 lines, caret at the end of line 1, planted control captured, 0 errors after the key, backtick on line 1; limb 2, description U+0069 U+0074 U+2019 U+0073, control U+2019 delivered. PASS, recorded on the Result line; output `verification/020/post-deploy/kit/out/B8R.20261128T0437Z.json`. | run-B8R-complete |
| 2026-11-28T20:52 | steering-hooks-cleanup | Document closed. Status: Addressed, on the PASS above (the B-8 row is decided; the gate passes nothing further to read). Both B8R crontab lines (28-30 November, December) removed by the project cleanup, as the Schedule section directs; the removed lines are recorded verbatim in `steering/cleanup-2026-11-28.md` § Pass 6. | closed |
