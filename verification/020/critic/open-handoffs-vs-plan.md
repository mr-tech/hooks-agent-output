# Open handoffs versus planning/020-slate-editor-rebuild.md

Read-only check, run 2026-11-26. Plan under review: `/usr/local/bin/hooks/agent-output/planning/020-slate-editor-rebuild.md`.

## Task 1 — open handoffs versus the plan

**Total files read: 42.** Produced by:

```
find /usr/local/bin/hooks/agent-output/handoff -maxdepth 1 -type f -name '*.md' > <scratch>/handoff-list.txt
wc -l < <scratch>/handoff-list.txt        # -> 42
grep -c '^=== FILE' <scratch>/frontmatter-all.txt   # -> 42 (frontmatter extracted per file by awk between the first two '---' lines)
```

Scratch area: `/tmp/claude-1000/-usr-local-bin-hooks-website/fda0a97e-4fd1-42fb-b750-b9356e633476/scratchpad/`.

Every file in `handoff/` (not `handoff/closed/`) has `Status: Open`. Plan-mention counts were produced per file by:

```
grep -c -F "<filename without .md>" /usr/local/bin/hooks/agent-output/planning/020-slate-editor-rebuild.md
grep -c -F "<UUID>" /usr/local/bin/hooks/agent-output/planning/020-slate-editor-rebuild.md
```

Counts were taken with `grep -c` on the raw plan file, not from filtered output. The counts were recorded in `<scratch>/plan-counts.txt` (42 lines, `grep -c '' <scratch>/plan-counts.txt` -> 42).

Handoffs with BOTH plan-mention counts zero (`grep -c 'name=0 | uuid=0' <scratch>/plan-counts.txt` -> 19): listed in the table below with the `0 | 0` values.

| filename | UUID | Status | Owning-Stage | Review-Trigger (whole) | plan mentions by name (count) | plan mentions by UUID (count) |
|---|---|---|---|---|---|---|
| preview-fenced-code-block-test-hand-rolled-renderer-2026-11-24.md | c4ab4b44 | Open | implementer | when `website/src/utils/markdown/__tests__/preview.fenced-code-block-draw.test.ts` is next edited, or when a chain next changes the preview's fenced-code-block drawing after plan 019 closes | 1 | 0 |
| fix-desktop-draft-as-typed-residue-2026-11-21.md | 9e2b7c14 | Open | planner | when the draft store (src/utils/messageDrafts.ts) or its 1 MiB bound is next changed, or when a report of typing lag in the message editor on desktop, or of a jumping caret in the embed author name or footer in Firefox or Safari, reaches the owner or a stage | 1 | 0 |
| one-hooks-user-several-discord-accounts-2026-11-08.md | aad5cae1 | Open | planner | when a Hooks user holding more than one Discord Accounts row is found (a database read) or reported | 0 | 0 |
| website-leftovers-outside-the-formatting-region-2026-11-25.md | 33d5b2dc | Open | steering thread for the website fixer queue (steering-hooks-fixer) | when the website fixer queue next opens a chain, or preview-image-generator is next changed | 1 | 0 |
| slate-editor-rebuild-retrospective-019-seeds-2026-11-25.md | e11d87d1 | Open | planner | when the editor rebuild effort opens: its scoping determination, before the planner writes the plan's acceptance criteria | 2 | 0 |
| website-trpc-batch-size-and-deps-review-leftovers-2026-11-20.md | ea29cade | Open | Unassigned for items 4, 5 and 7. Implementation (fixer or implementer) once the owner routes each; steering carries the routing. Items 1 to 3 and 6 were routed on his word (steering/website-deps-review-rulings.md, block 2026-11-20T23:44Z). Item 4 is in project-utils. | After chain 018's release, when website's src/pages/api/trpc/[trpc].ts, src/middleware.ts, src/app/_navigation/Redirects/Server.tsx or a dependency entry of package.json is next edited, when a tRPC procedure with a list in its input is added, when @trpc/server or zod next changes version, or when website's hosting changes (ecosystem.config.json or vercel.json is next edited, or a deployment that runs next start is proposed), whichever comes first. | 1 | 0 |
| website-trpc-batching-refusal-outside-caller-read-2026-11-21.md | 81699538 | Open | steering | when a caller of /api/trpc outside the site's own client is reported or identified as failing (a script, an integration or a third-party tool whose batched request now gets a 400), or when a production request-level read of /api/trpc status codes is next made for any reason | 0 | 0 |
| qa-014-bc7-closing-observation-and-test-inventory-2026-11-10.md | 8eba7253 | Open | analyst (item 2, the inventory's closing judgement); steering (item 3, record vocabulary) | when `analysis/test-inventory-2026-08-26.md` is next edited, or when the next website test effort commissioning an analyst or a planner is scoped | 1 | 0 |
| preview-image-generator-api-key-in-workflow-files-2026-11-08.md | 42fff30d | Open | Unassigned — the owner routes it (fixer or implementer for the workflow change; the owner for rotation, which no agent can perform) | When either preview-image-generator workflow file is next edited, when the generator's API key is rotated, or when the repository's visibility is changed or reviewed — whichever comes first. | 0 | 0 |
| fix-emoji-pretransform-widths-picker-guild-emoji-ime-2026-11-23.md | 5b19c3e4 | Open | steering (steering-hooks-fixer routes; the read is a signed-in walk or the owner's phone) | When the website message editor's emoji insert path (the picker's insert handler or SlateEditor setOnInsert) is next edited, or when a signed-in guild session walk of the editor is next run. | 1 | 4 |
| bug-evaluation-fixes-unclosed-assumptions-2026-11-08.md | bf5186e5 | Open | qa (it reads each item's closing instrument; the per-item owner each source document named is kept below) | when the next website or preview-image-generator effort is scoped, or when a user report names one of the surfaces below (getFromUrl, the /generate endpoint, a stored message's preview image, the Upload Message / sign-out paths) | 2 | 0 |
| preview-image-generator-host-security-posture-2026-11-08.md | 26883e7c | Open | Unassigned — the owner routes it when the trigger fires: a planner (a security follow-up effort) or a fixer for the code-side items (puppeteer bump, `pipe: true`, `deploy.sh` file modes, action pins); the owner for the host-side items (non-root user and PM2 daemon, firewall, Node interpreter), which no agent can perform | When puppeteer or generic-pool is next bumped in preview-image-generator; when the generator host is next rebuilt, re-provisioned or its Node interpreter changed; when `.github/deploy.sh` or either generator workflow file is next edited; when a vulnerability in Chrome 116.0.5845.96 or Node 18.17.1 is reported as exploited against the product; or when the premise of the acceptance moves — the audience or data Hooks handles changes (architecture `preview-image-generator.md` P-4's scope clause) — whichever comes first | 0 | 0 |
| project-utils-consumers-outside-workspace-lose-prisma-kysely-2026-11-22.md | b47e8a79 | Open | owner | when /usr/local/bin/hooks-deprecated/cdn, or any other tree outside /usr/local/bin/hooks/website that names project-utils, is next re-pinned or re-installed against project-utils master | 1 | 0 |
| 017-existing-items-backlog-post-deploy-2026-11-19.md | 26c40e4f | Open | devops | the scheduled readers' completion rows (B7R, B10R: last cell run-B7R-complete or run-B10R-complete in this record's changelog) and his look report on B-6, B-8 and B-9 after both releases are live; for F-7, the next UAT walk that opens a delete warning or the image dialog in a real browser, or the next change to ImageUploader.tsx or WarningDialog.tsx | 0 | 0 |
| website-018-standing-risks-save-toast-and-lint-stack-2026-11-20.md | 1a8baa02 | Open | steering | for RK-3: a user report, or an observation by a stage, of the editor's 'Error. Failed to save message. Please try again.' toast on a message the user did not just paste, or the next edit to the editor's Save error handling; for RK-5: when a lint dependency (eslint, eslint-config-airbnb, eslint-plugin-react, typescript-eslint, eslint-config-next) next fails to install or load, or is next bumped | 1 | 0 |
| statbot-api-key-env-schema-2026-11-21.md | c07b0565 | Open | Implementation (fixer or implementer) whose scope next includes website src/env.mjs | When website src/env.mjs next enters a chain's scope. | 1 | 0 |
| anchored-popover-first-load-test-is-order-dependent-2026-11-18.md | 3415e799 | Open | implementer (the session next editing website's AnchoredPopover tests) | when src/components/AnchoredPopover/__tests__/Child.portal-inside-open-dialog.test.tsx is next edited, or a case is added to it | 0 | 0 |
| mutant-equivalence-by-argument-unverified-2026-11-19.md | fbd149ad | Open | qa | when the next chain's diff touches website src/**/leaveWithoutAlert.ts, messageDrafts.ts, withLocalStorage.ts or StyledLink.tsx, or preview-image-generator src/generateImage.ts | 1 | 0 |
| source-defects-carried-from-the-inbox-2026-11-25.md | 33d351d0 | Open | steering | A steering thread's next scoping of fixer work in the named repositories, or the owner's word opening one. | 0 | 0 |
| newmessagemodal-preexisting-react-hooks-lint-errors-2026-11-21.md | 7ca5ab96 | Open | steering (scopes a chain for it) | when NewMessageModal.tsx's guild-selection effects or its page Transition refs are next edited, or when a chain touching NewMessageModal.tsx meets these FAILs in convention-check | 0 | 0 |
| typed-back-edit-leaves-saved-message-draft-2026-11-21.md | ffab0db5 | Open | planner | when the next website editing or data-loss effort is scoped, when EmbedAuthor.tsx's setName or the MessageProvider draft effect is next edited, or when a user report of a leave-page prompt or a restored draft on a message they did not change reaches the owner or a stage | 1 | 6 |
| preview-image-generator-drain-under-load-unobserved-2026-11-08.md | a1ef1314 | Open | devops (the stage that reads the generator host at a production deploy) | for item 2 only, the next production stop of hooks-image-preview-generator-prod that ends in SIGKILL while the stopped process's span shows Created instance above 0 (any later prod.yml deploy or restart that reads that way); and before any PM2 upgrade on the generator host past 5.x | 0 | 0 |
| slate-formatting-engine-and-oracle-follow-ups-2026-11-25.md | 260045f1 | Open | planner | when the @discord/markdown-wasm pin is next changed, or the next chain touching the formatting region opens | 2 | 2 |
| preview-image-generator-generic-pool-private-field-2026-11-08.md | 942c237b | Open | devops | when a preview-image-generator commit changes the generic-pool version its package-lock.json resolves (3.9.0 at 8de2b53); the same event triggers handoff/preview-image-generator-host-security-posture-2026-11-08.md | 0 | 0 |
| architect-obligations-carried-from-the-inbox-2026-11-25.md | d065ca61 | Open | architect | The architect's next commission in this record. | 0 | 0 |
| pusher-message-update-channels-are-public-2026-11-19.md | 1db173d3 | Open | steering thread for the website access surfaces (to route it to a stage) | when website src/server/api/routers/shared.ts or src/providers/MessageProvider/usePusher.ts is next edited, or when the next chain touching website access control opens | 1 | 0 |
| bug-evaluation-research-pm2-show-lines-2026-11-10.md | 4e799d3e | Open | researcher | when a researcher is next commissioned in this record, and before research/codebase-bug-evaluation-2026-11-08.md is closed or its Recommendation 3 or gap G-4 is cited as an instruction for a host read | 0 | 0 |
| message-edit-header-preexisting-lint-findings-2026-11-21.md | b88e8be8 | Open | steering (scopes a chain for it) | when Navigation.tsx's avatar fallback, its unauthenticated name line or its File menu items are next edited, or when a chain touching Navigation.tsx meets these FAILs in convention-check | 0 | 0 |
| fix-import-save-conflict-unchecked-hazards-2026-11-21.md | 5b0c7a42 | Open | steering (scopes a chain or an analysis for any of these if the trigger fires) | when a chain next edits NewMessageModal.tsx's submit path, PresetDialog or Form submit handling, the server message.upsert, EditMessageMenu or the oldMessage flow; or when BC-17 (does Discord return a message with both V2 components and content) is answered | 0 | 0 |
| slate-smart-quote-repair-untested-2026-11-24.md | c9255485 | Open | implementer | when `website/src/components/SlateEditor/withNormalizeNode.ts` `handleElement`'s smart-quote repair is next edited, or when a chain next opens that file's normaliser for change after plan 019 closes | 1 | 2 |
| send-check-validity-excluded-toast-and-file-upload-2026-11-11.md | 54673438 | Open | planner (the next website effort scoped after the owner's rulings below); the owner rules whether each item is planned | when the owner rules on plan 016's Exclusions X-1 or X-2; when src/utils/sendWebhook.ts's toast or the File component's editor or add-menu entry is next edited; when a user reports a send failing with only the generic toast; or when the existing-items queue of his prompt-2 ruling is done (steering/queue-hooks-rulings.md, selections 1 to 4) and new feature work is next planned | 1 | 0 |
| slate-formatting-rollback-stored-emoji-read-2026-11-25.md | 64366e77 | Open | devops | a revert of website master past 48eb60a (plan 019's release) is decided | 1 | 0 |
| slate-code-line-emoji-load-normaliser-disagree-2026-11-25.md | b8d8f875 | Open | implementer | when `src/components/SlateEditor/utils/codeFence.ts` `afterLine`, `getInitialValue.ts` `buildLines` or `withNormalizeNode.ts` `resolveLine` is next edited after plan 019's release | 1 | 3 |
| hydrated-recent-ids-not-canonicalised-2026-11-21.md | 09ed9be5 | Open | the fixer or implementer of the next chain that edits `keepMessageNumbers` or `hydratedAuthCallback` | when `keepMessageNumbers` (website `src/server/api/utils/shared.ts`) or `hydratedAuthCallback` (website `src/server/auth.ts`) is next edited | 1 | 0 |
| slateeditor-index-preexisting-react-hooks-lint-errors-2026-11-24.md | 67001740 | Open | steering thread for the Slate formatting effort (steering-hooks-fixer), to route the fix (a fixer round or the effort's next plan) | the editor rebuild's scoping determination; or, earlier, when src/components/SlateEditor/index.tsx is next edited outside that rebuild | 1 | 4 |
| record-decisions-carried-from-the-inbox-2026-11-25.md | 95e721cc | Open | steering | The owner's word on any of these, or the next project cleanup of this record. | 0 | 0 |
| message-link-import-loads-only-mentioning-messages-2026-11-21.md | 8e9ccc47 | Open | steering-hooks (to start a qa-role read when the trigger fires) | when the Hooks.gg app (1034527356381044828) is granted the Message Content intent, after the owner's application to Discord | 0 | 0 |
| backfill-valid-guard-has-no-db-backed-instrument-2026-08-26.md | d7f207a9 | Open | Unassigned. The next step is one decision - whether a DB-backed integration harness is worth building in this repo at all - and only then implementation. Deliberately NOT scoped or sized here: steering performed no investigation beyond verifying that both items exist as quoted and that no other record carries them. If the answer is that the harness is not worth building, the right outcome is to say so on this document and close it, not to leave it open indefinitely. | Re-read this if a DB-backed integration harness is proposed for any reason, if `backfillValid.ts` is modified, if a second backfill-style mass-mutation script is written for any table, or if anyone proposes running such a script against a host reached through a unix socket. | 0 | 0 |
| message-init-cached-edits-lost-2026-08-27.md | 215003eb | Open | Unassigned. Next step, if anyone picks this up: read `src/providers/MessageProvider/index.tsx`'s route-0 mount effect against the informal observation below and decide whether a fix is still needed, then write a real covering test under `~/providers/MessageProvider` that imports the production module (this deleted file never did). | Re-read this if a user reports cached local message edits disappearing after a refresh at `/message/m/0`, or if anyone proposes writing a new test for MessageProvider's route-0 initialization. | 0 | 0 |
| uat-local-stack-test-free-port-race-2026-11-11.md | 27ac53dc | Open | fixer or implementer (the next chain that edits tools/uatLocalStack.test.js), with qa judging adequacy | when tools/uatLocalStack.test.js is next edited, or when a run of it next ends in EADDRINUSE or at a runner timeout | 0 | 0 |
| slate-formatting-unwalked-browser-behaviour-2026-11-25.md | 612ecc22 | Open | steering thread for the Slate formatting effort (steering-hooks-fixer) | the first user report about the editor or the preview after plan 019's release, or the editor rebuild's scoping, whichever comes first | 2 | 3 |
| formatting-preview-and-oracle-019-batch-rows-2026-11-26.md | 5e5eed3b | Open | planner | when a chain whose scope includes website src/utils/markdown/** (the preview, engine.ts, the oracle helpers or their tests) opens, or when website pnpm-lock.yaml is next changed by a chain (row CR-21) | 1 | 0 |

Note on Review-Trigger text: the frontmatter was extracted by awk (lines between the first two `---`). Values that YAML folds over several lines are joined here with single spaces. Quoting marks around YAML scalars were dropped.

## Task 2 — do paths the plan cites exist?

All existence checks use `ls -d` on the working tree (exit 0 = EXISTS, exit 2 = MISSING). Command outputs were captured under the scratch area.

- **a.** `ls -d /usr/local/bin/hooks/agent-output/verification/019/qa/phase1-rev21/walk/` -> EXISTS (exit 0).
  Glob `run-K*.js` in that directory (`find .../phase1-rev21/walk -maxdepth 1 -name 'run-K*.js'`): **4 files match**, counted with `grep -c '/run-K[^/]*\.js$'` on the captured output:
  - `/usr/local/bin/hooks/agent-output/verification/019/qa/phase1-rev21/walk/run-K1.js`
  - `/usr/local/bin/hooks/agent-output/verification/019/qa/phase1-rev21/walk/run-K1b.js`
  - `/usr/local/bin/hooks/agent-output/verification/019/qa/phase1-rev21/walk/run-K2.js`
  - `/usr/local/bin/hooks/agent-output/verification/019/qa/phase1-rev21/walk/run-K3.js`
- **b.** `ls -d /usr/local/bin/hooks/agent-output/verification/019/qa/phase1-rev24/walk/` -> EXISTS (exit 0).
- **c.** `find /usr/local/bin/hooks/agent-output/verification/019 -name <name>` (each name, `grep -c ''` on the captured output):
  - `run-paste.js` -> 1 match: `/usr/local/bin/hooks/agent-output/verification/019/qa/m6/fr6/walk/run-paste.js`
  - `run-drag.js` -> 1 match: `/usr/local/bin/hooks/agent-output/verification/019/qa/m6/fr6/walk/run-drag.js`
  - `gt-caret-walk.js` -> 1 match: `/usr/local/bin/hooks/agent-output/verification/019/qa/m6/fix/browser/gt-caret-walk.js`
  - `b1-firefox.js` -> 1 match: `/usr/local/bin/hooks/agent-output/verification/019/uat/walk/b1-firefox.js`
- **d.** `ls -d /usr/local/bin/hooks/agent-output/tools/uat-local-stack.sh` -> EXISTS (exit 0).
- **e.** `ls -d /usr/local/bin/hooks/agent-output/handoff/formatting-preview-and-oracle-019-batch-rows-2026-11-26.md` -> EXISTS (exit 0).
  `git -C /usr/local/bin/hooks/agent-output ls-files --error-unmatch handoff/formatting-preview-and-oracle-019-batch-rows-2026-11-26.md` -> prints the path, **exit 0 (tracked)**.
- **f.** `ls -d /usr/local/bin/hooks/agent-output/qa/closed/website-48eb60a-release-tip-qa.md` -> EXISTS (exit 0).
- **g.** `ls -d /usr/local/bin/hooks/agent-output/handoff/slate-editor-rebuild-retrospective-019-seeds-2026-11-25.md` -> EXISTS (exit 0).
- **h.** `ls -d /usr/local/bin/hooks/agent-output/research/closed/slate-editor-design-2026-11-25.md` -> EXISTS (exit 0).
- **i.** `ls -d /usr/local/bin/hooks/agent-output/planning/closed/slate-editor-rebuild-sizing-2026-11-25.md` -> EXISTS (exit 0).
  `grep -n -i '^Status' <that file>` -> line 4: `Status: Superseded` (and line 5 `Status-Detail`, which names plan 020 as the superseding plan).
- **j.** `ls -d /usr/local/bin/hooks/agent-output/verification/020/steering/smart-quote-refutation.md` -> EXISTS (exit 0).
- **k.** `ls -d /usr/local/bin/hooks/agent-output/verification/020/planning/entry/handoff-matches.md` -> EXISTS (exit 0).
- **l.** Pinned browser runner. `find /usr/local/bin/hooks/agent-output/tools` gives 9 files (plus the directory itself). Names only:
  - websiteDependencyAudit.test.js
  - check-repo.js
  - build-index.js
  - check-repo-baseline.json
  - website-audit-dispositions.json
  - uatLocalStack.test.js
  - website-dependency-audit.js
  - uat-local-stack.sh
  - recordEntrypoints.test.js

  `grep -n -i 'pinned\|browser\|runner\|firefox\|playwright\|chrom'` over those names printed nothing. **MISSING: no file under `tools/` is named as a pinned browser runner.** The nearest existing file is `tools/uat-local-stack.sh` (item d).
- **m.** `/usr/local/bin/hooks/agent-output/qa/closed/website-48eb60a-release-tip-qa.md`, verbatim, from `grep -n -i 'eslint'` (count `grep -c -i 'eslint'` -> 1) and `grep -n -i 'pnpm test'` (count -> 4), plus `grep -n -i 'exit'` (count -> 12) for the exit-code lines.

  Lines that mention `eslint`:
  - 82: `| \`slateeditor-index-preexisting-react-hooks-lint-errors-2026-11-24.md\` | Yes, at the production deploy | The owner selected that these errors ship listed and are fixed after the release. Re-read at the tip: eslint on \`src/components/SlateEditor/index.tsx\` in the export gives **8** severity-2 errors (\`react-hooks/use-memo\` 6, \`react-hooks/immutability\` 1, \`@typescript-eslint/no-unused-vars\` 1), the handoff's eight. It ships listed; at the deploy, its owning stage (steering) routes the fix. It does not hold the release (\`lint-slateeditor-index.json\`) |`

  Lines that state a `pnpm test` exit code:
  - 53: `| \`pnpm test\` offline | \`vitest run --project node --project dom\`, JSON reporter, \`unshare -rn\` with \`lo\` up | **4,785 of 4,785, exit 0**, 238 files. The file set matches the M6 Phase 2 run's by path membership (238 = 238, same paths) | \`suite.*\` |`
  - 60: `**B-6, executed.** Both commands were run at the release tip and both exit 0 (\`pnpm test\` offline; \`pnpm test:discord\` live). The`
    (line 61 continues: `drift-alarm hashes are equal. **Outcome cause: none.** The live run is green and has no C2 drift, so the native-box limbs ran on`)
  - Also, for the `pnpm test:discord` command (not `pnpm test` itself), which the same grep matches: line 55 `exit 0` (live) and line 56 `exit 1` (offline).

  Note: the 12 `exit` lines in total are at lines 7, 37, 45, 52, 53, 55, 56, 57, 58, 60, 69, 104; the rest of them concern other commands.

## Task 1 full output notes

Plan-mention counts (name / UUID) recorded per file in the scratch file `plan-counts.txt`. Counting method: `grep -c -F` on the raw plan file.
