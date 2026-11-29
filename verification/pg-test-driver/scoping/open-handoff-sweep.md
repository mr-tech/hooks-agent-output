# Open handoff sweep (pg-test-driver scoping)

Read-only sweep of `/usr/local/bin/hooks/agent-output/handoff/` (files directly in `handoff/`, not `handoff/closed/`). Taken on 2026-11-29.

## Script run

The parsing script is `/tmp/claude-1000/-usr-local-bin-hooks/a22a210b-9766-4913-ac5a-db98f8defef9/scratchpad/open_handoff_sweep.py`, run as:

```
python3 -I /tmp/claude-1000/-usr-local-bin-hooks/a22a210b-9766-4913-ac5a-db98f8defef9/scratchpad/open_handoff_sweep.py
```

The script reads the frontmatter block (between the first two `---` lines), joins folded or continued lines into their key, treats a status as terminal when its first word is Closed, Resolved, Superseded, Withdrawn or Done, and matches the six patterns case-insensitively against Review-Trigger plus Status-Detail.

## Counts

- Files directly in `handoff/`: 44 (`.md`); 0 non-`.md` files; 0 without a parseable frontmatter `Status:`.
- Status values: `Open` for all 44.
- **Open total: 44.**
- **Matched: 34.** Unmatched: 10.

Cross-check with grep instruments, run in `handoff/`:

```
ls -1 *.md | wc -l                      -> 44
grep -L '^Status: Open' *.md            -> (no output, exit 1: every file has the line)
grep -c '^Status: Open' *.md | awk ...  -> 44
```

## Matched (34)

Pattern key: DB, STACK, TOOLS, TESTS, WEB, SCOPING as defined in the brief. The field in brackets is where the pattern hit (RT = Review-Trigger, SD = Status-Detail).

| Path | Owning-Stage | Patterns matched | Review-Trigger (verbatim) |
|---|---|---|---|
| /usr/local/bin/hooks/agent-output/handoff/017-existing-items-backlog-post-deploy-2026-11-19.md | devops | WEB [SD] | the scheduled readers' completion rows (B7R, B10R: last cell run-B7R-complete or run-B10R-complete in this record's changelog) and his look report on B-6, B-8 and B-9 after both releases are live; for F-7, the next UAT walk that opens a delete warning or the image dialog in a real browser, or the next change to ImageUploader.tsx or WarningDialog.tsx |
| /usr/local/bin/hooks/agent-output/handoff/anchored-popover-first-load-test-is-order-dependent-2026-11-18.md | implementer (the session next editing website's AnchoredPopover tests) | TESTS [RT] | when src/components/AnchoredPopover/__tests__/Child.portal-inside-open-dialog.test.tsx is next edited, or a case is added to it |
| /usr/local/bin/hooks/agent-output/handoff/architect-obligations-carried-from-the-inbox-2026-11-25.md | architect | WEB [SD] | The architect's next commission in this record. |
| /usr/local/bin/hooks/agent-output/handoff/backfill-valid-guard-has-no-db-backed-instrument-2026-08-26.md | >- Unassigned. The next step is one decision - whether a DB-backed integration harness is worth building in this repo at all - and only then implementation. Deliberately NOT scoped or sized here: steering performed no investigation beyond verifying that both items exist as quoted and that no other record carries them. If the answer is that the harness is not worth building, the right outcome is to say so on this document and close it, not to leave it open indefinitely. | WEB [SD] | >- Re-read this if a DB-backed integration harness is proposed for any reason, if `backfillValid.ts` is modified, if a second backfill-style mass-mutation script is written for any table, or if anyone proposes running such a script against a host reached through a unix socket. |
| /usr/local/bin/hooks/agent-output/handoff/bug-evaluation-fixes-unclosed-assumptions-2026-11-08.md | qa (it reads each item's closing instrument; the per-item owner each source document named is kept below) | WEB [RT] | when the next website or preview-image-generator effort is scoped, or when a user report names one of the surfaces below (getFromUrl, the /generate endpoint, a stored message's preview image, the Upload Message / sign-out paths) |
| /usr/local/bin/hooks/agent-output/handoff/fix-emoji-pretransform-widths-picker-guild-emoji-ime-2026-11-23.md | steering (steering-hooks-fixer routes; the read is a signed-in walk or the owner's phone) | WEB [RT] | When the website message editor's emoji insert path (the picker's insert handler or SlateEditor setOnInsert) is next edited, or when a signed-in guild session walk of the editor is next run. |
| /usr/local/bin/hooks/agent-output/handoff/fix-import-save-conflict-unchecked-hazards-2026-11-21.md | steering (scopes a chain or an analysis for any of these if the trigger fires) | WEB [SD] | when a chain next edits NewMessageModal.tsx's submit path, PresetDialog or Form submit handling, the server message.upsert, EditMessageMenu or the oldMessage flow; or when BC-17 (does Discord return a message with both V2 components and content) is answered |
| /usr/local/bin/hooks/agent-output/handoff/formatting-preview-and-oracle-019-batch-rows-2026-11-26.md | planner | WEB [RT] | when a chain whose scope includes website src/utils/markdown/** (the preview, engine.ts, the oracle helpers or their tests) opens, or when website pnpm-lock.yaml is next changed by a chain (row CR-21) |
| /usr/local/bin/hooks/agent-output/handoff/hydrated-recent-ids-not-canonicalised-2026-11-21.md | the fixer or implementer of the next chain that edits `keepMessageNumbers` or `hydratedAuthCallback` | WEB [RT] | when `keepMessageNumbers` (website `src/server/api/utils/shared.ts`) or `hydratedAuthCallback` (website `src/server/auth.ts`) is next edited |
| /usr/local/bin/hooks/agent-output/handoff/message-edit-header-preexisting-lint-findings-2026-11-21.md | steering (scopes a chain for it) | WEB [SD] | when Navigation.tsx's avatar fallback, its unauthenticated name line or its File menu items are next edited, or when a chain touching Navigation.tsx meets these FAILs in convention-check |
| /usr/local/bin/hooks/agent-output/handoff/mutant-equivalence-by-argument-unverified-2026-11-19.md | qa | WEB [RT] | when the next chain's diff touches website src/**/leaveWithoutAlert.ts, messageDrafts.ts, withLocalStorage.ts or StyledLink.tsx, or preview-image-generator src/generateImage.ts |
| /usr/local/bin/hooks/agent-output/handoff/newmessagemodal-preexisting-react-hooks-lint-errors-2026-11-21.md | steering (scopes a chain for it) | WEB [SD] | when NewMessageModal.tsx's guild-selection effects or its page Transition refs are next edited, or when a chain touching NewMessageModal.tsx meets these FAILs in convention-check |
| /usr/local/bin/hooks/agent-output/handoff/one-hooks-user-several-discord-accounts-2026-11-08.md | planner | DB [RT] | when a Hooks user holding more than one Discord Accounts row is found (a database read) or reported |
| /usr/local/bin/hooks/agent-output/handoff/preview-fenced-code-block-test-hand-rolled-renderer-2026-11-24.md | implementer | TESTS [RT], WEB [RT] | when `website/src/utils/markdown/__tests__/preview.fenced-code-block-draw.test.ts` is next edited, or when a chain next changes the preview's fenced-code-block drawing after plan 019 closes |
| /usr/local/bin/hooks/agent-output/handoff/project-utils-consumers-outside-workspace-lose-prisma-kysely-2026-11-22.md | owner | DB [SD], WEB [RT] | when /usr/local/bin/hooks-deprecated/cdn, or any other tree outside /usr/local/bin/hooks/website that names project-utils, is next re-pinned or re-installed against project-utils master |
| /usr/local/bin/hooks/agent-output/handoff/pusher-message-update-channels-are-public-2026-11-19.md | steering thread for the website access surfaces (to route it to a stage) | WEB [RT] | when website src/server/api/utils/shared.ts (its Pusher trigger in the save path) or src/providers/MessageProvider/usePusher.ts is next edited, or when the next chain touching website access control opens |
| /usr/local/bin/hooks/agent-output/handoff/qa-014-bc7-closing-observation-and-test-inventory-2026-11-10.md | analyst (item 2, the inventory's closing judgement); steering (item 3, record vocabulary) | WEB [RT] | when `analysis/test-inventory-2026-08-26.md` is next edited, or when the next website test effort commissioning an analyst or a planner is scoped |
| /usr/local/bin/hooks/agent-output/handoff/record-tool-builds-chosen-2026-11-28.md | steering (scopes each build in turn; the stage set follows from its scoping) | STACK [SD], TOOLS [RT+SD], TESTS [SD], SCOPING [RT] | the owner's word starting the first build, or a hooks steering thread's next scoping of record-tool work, whichever comes first; thereafter the close of each build's chain starts the next |
| /usr/local/bin/hooks/agent-output/handoff/slate-code-line-emoji-load-normaliser-disagree-2026-11-25.md | implementer | WEB [RT] | when website `src/components/SlateEditor/utils/codeFence.ts` `afterLine`, or `src/components/SlateEditor/utils/withPasses.ts` `codePass` or `carriesMarker`, is next edited after plan 020's release (website master `4dcbf7d`) |
| /usr/local/bin/hooks/agent-output/handoff/slate-formatting-rollback-stored-emoji-read-2026-11-25.md | devops | WEB [RT] | a revert of website master past 48eb60a (plan 019's release) is decided |
| /usr/local/bin/hooks/agent-output/handoff/source-defects-carried-from-the-inbox-2026-11-25.md | steering | WEB [SD], SCOPING [RT] | A steering thread's next scoping of fixer work in the named repositories, or the owner's word opening one. |
| /usr/local/bin/hooks/agent-output/handoff/statbot-api-key-env-schema-2026-11-21.md | Implementation (fixer or implementer) whose scope next includes website src/env.mjs | WEB [RT] | When website src/env.mjs next enters a chain's scope. |
| /usr/local/bin/hooks/agent-output/handoff/typed-back-edit-leaves-saved-message-draft-2026-11-21.md | planner | WEB [RT] | when the next website editing or data-loss effort is scoped, when EmbedAuthor.tsx's setName or the MessageProvider draft effect is next edited, or when a user report of a leave-page prompt or a restored draft on a message they did not change reaches the owner or a stage |
| /usr/local/bin/hooks/agent-output/handoff/uat-local-stack-down-removes-by-name-2026-11-28.md | fixer | STACK [RT+SD], TOOLS [RT] | when tools/uat-local-stack.sh is next edited after fixer chain fix-record-tool-defects closes |
| /usr/local/bin/hooks/agent-output/handoff/uat-local-stack-test-free-port-race-2026-11-11.md | fixer or implementer (the next chain that edits tools/uatLocalStack.test.js), with qa judging adequacy | STACK [RT+SD], TOOLS [RT+SD] | when tools/uatLocalStack.test.js is next edited after fixer chain fix-record-tool-defects (its last edit 0c740df's parent b77bea8), or when a run of it next ends in EADDRINUSE or at a runner timeout |
| /usr/local/bin/hooks/agent-output/handoff/walk-harness-first-live-write-walk-relay-2026-11-29.md | steering (the hooks record's steering thread, which scopes the first live write walk) | TOOLS [RT] | when a step file under tools/walk-harness/steps/ first makes a write on production hooks.gg or sends to a test-server webhook, or when a hooks steering thread scopes such a walk, whichever comes first |
| /usr/local/bin/hooks/agent-output/handoff/walk-harness-guard-attack-opt-in-case-2026-11-29.md | planner (the stage that writes the next walk-harness chain's work; where steering routes that chain to a fixer, the fixer) | TOOLS [RT] | when tools/walk-harness/walk-harness.js's browser guard (decide, browserArgs, relay, readNetLog, unseenOf) is next edited, or when a hooks steering thread next scopes record-tool work in tools/walk-harness/, whichever comes first |
| /usr/local/bin/hooks/agent-output/handoff/walk-harness-killed-run-browser-temp-dirs-2026-11-29.md | steering (the hooks record's steering thread, to scope as record-tool work) | TOOLS [RT] | when tools/walk-harness/walk-harness.js's sweepNetLogs or its browser launch options are next edited, or when a hooks steering thread next scopes record-tool work in tools/walk-harness/, whichever comes first |
| /usr/local/bin/hooks/agent-output/handoff/walk-harness-signalled-run-ends-pass-2026-11-29.md | steering (the hooks record's steering thread, to scope as record-tool work) | TOOLS [RT] | when tools/walk-harness/walk-harness.js's runWalk stop handling or its browser launch options are next edited, or when a hooks steering thread next scopes record-tool work in tools/walk-harness/, whichever comes first |
| /usr/local/bin/hooks/agent-output/handoff/walk-harness-suite-chrome-disable-features-2026-11-29.md | steering (the hooks record's steering thread, to scope as record-tool work) | TOOLS [RT] | when tools/walkHarness.test.js's browser launch arguments (its --disable-features line) are next edited, or when a hooks steering thread next scopes record-tool work in tools/walk-harness/, whichever comes first |
| /usr/local/bin/hooks/agent-output/handoff/website-leftovers-outside-the-formatting-region-2026-11-25.md | steering thread for the website fixer queue (steering-hooks-fixer) | WEB [RT] | when the website fixer queue next opens a chain, or preview-image-generator is next changed |
| /usr/local/bin/hooks/agent-output/handoff/website-paracord-axios-override-2026-11-29.md | the implementer or fixer of the next website chain (its scoping by steering names this handoff) | WEB [RT], WEB [SD] | when website's package.json or pnpm-lock.yaml is next edited, or the next website chain is scoped, whichever comes first; or when a prototype-pollution flaw is found in the website's server process |
| /usr/local/bin/hooks/agent-output/handoff/website-trpc-batch-size-and-deps-review-leftovers-2026-11-20.md | Unassigned for items 5 and 7. Implementation (fixer or implementer) once the owner routes each; steering carries the routing. Items 1 to 3 and 6 were routed on his word (steering/website-deps-review-rulings.md, block 2026-11-20T23:44Z). Item 4 is in project-utils. | TOOLS [SD], WEB [RT+SD] | After website master 4dcbf7d, when a tRPC procedure with a list in its input is added (item 5), when @trpc/server or zod next changes version (item 5), or when website's hosting changes (ecosystem.config.json is next edited, a vercel.json or another hosting configuration is added, or a deployment that runs next start is proposed; item 7), whichever comes first. |
| /usr/local/bin/hooks/agent-output/handoff/website-trpc-batching-refusal-outside-caller-read-2026-11-21.md | steering | WEB [SD] | when a caller of /api/trpc outside the site's own client is reported or identified as failing (a script, an integration or a third-party tool whose batched request now gets a 400), or when a production request-level read of /api/trpc status codes is next made for any reason |

Note on the table: the Owning-Stage and Review-Trigger values are the frontmatter values as read, including the `>-` folded-scalar marker where the record carries one (backfill-valid-guard and website-trpc-batch-size files). Matches on Status-Detail alone are marked [SD]; the brief's rule takes Status-Detail into account, so these count as matches.

## Unmatched (10)

- /usr/local/bin/hooks/agent-output/handoff/fix-desktop-draft-as-typed-residue-2026-11-21.md
- /usr/local/bin/hooks/agent-output/handoff/message-link-import-loads-only-mentioning-messages-2026-11-21.md
- /usr/local/bin/hooks/agent-output/handoff/preview-image-generator-api-key-in-workflow-files-2026-11-08.md
- /usr/local/bin/hooks/agent-output/handoff/preview-image-generator-drain-under-load-unobserved-2026-11-08.md
- /usr/local/bin/hooks/agent-output/handoff/preview-image-generator-generic-pool-private-field-2026-11-08.md
- /usr/local/bin/hooks/agent-output/handoff/preview-image-generator-host-security-posture-2026-11-08.md
- /usr/local/bin/hooks/agent-output/handoff/send-check-validity-excluded-toast-and-file-upload-2026-11-11.md
- /usr/local/bin/hooks/agent-output/handoff/slate-formatting-engine-and-oracle-follow-ups-2026-11-25.md
- /usr/local/bin/hooks/agent-output/handoff/slate-formatting-unwalked-browser-behaviour-2026-11-25.md
- /usr/local/bin/hooks/agent-output/handoff/website-018-standing-risks-save-toast-and-lint-stack-2026-11-20.md

## Not committed

This file is an output of a read-only sweep and is not committed.
