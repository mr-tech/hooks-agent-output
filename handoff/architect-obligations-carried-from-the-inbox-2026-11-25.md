---
UUID: d065ca61
Status: Open
Status-Detail: "Nineteen architecture-record obligations that chains lodged in INBOX.md and no architect pass has landed (counts in Evidence): Problem Areas, dependency and release reconciliations for website releases 1ad625e to 48eb60a, and the 019 evergreen updates. Nothing here blocks a chain. 2026-11-26: devops-019's entry and architect-019 limb (3) discharged; limb (1) moved to plan 020's closing pass; the rest open (Changelog)."
Owning-Stage: architect
Review-Trigger: The architect's next commission in this record.
---

# Handoff: architecture obligations carried from the inbox

## What is seeded

Nineteen entries were lodged in this record's `INBOX.md` for the architect, between 2026-11-18 and
2026-11-25. No open handoff of this record has `Owning-Stage: architect`, `architecture/` holds no
document that records any of them, and no architect pass has run since the plan 019 delta pass. They
are carried below verbatim, each heading demoted one level, so that the inbox entries can be deleted.
Each concerns `architecture/system-architecture.md` or `architecture/website.md` unless it says otherwise.

Reading guide, not a substitute for the entries:

- The entry of `devops-fix-trpc-batch-limit` (2026-11-21) supersedes the entry of `fixer-fix-trpc-batch-limit`
  (2026-11-21) above it, written while that chain was unreleased.
- The second `steering-hooks-fixer` entry of 2026-11-22 follows up the `steering-hooks` entry of 2026-11-22
  (L121, L166, L172, L236-237); the first `steering-hooks-fixer` entry of 2026-11-23 says those are still unapplied
  and adds L238.
- `devops-019` and `architect-019` (2026-11-25) both concern plan 019's release (website `48eb60a`); the
  architect-019 entry names the findings document's open items.
- `steering-roadmap`'s entry (2026-11-18) ended with a second subject, the link of the analyst brief, which resolves
  (`analysis/closed/017-existing-items-backlog-analysis.md` exists); only its architecture half is owed.
- Nothing is edited under `architecture/` by this handoff's author; the edits are the architect's.

### 2026-11-18 — steering-roadmap — FYI

Architecture obligation left by chain `fix-dialog-closes-on-first-portal-load` (released website
`1ad625e`, 2026-11-18T22:41Z), for the architect: `architecture/website.md` and
`architecture/system-architecture.md` (Components, website) do not yet say that
`src/components/AnchoredPopover/Child.tsx` imports the floating-ui portal statically (no lazy
portal), or that `.eslintrc.json` refuses a `next/dynamic` call carrying neither `loading` nor
`ssr: false`, which only fires where ESLint is run (code review CR-3,
`code-review/closed/fix-dialog-closes-on-first-portal-load-code-review.md` line 145). Also: three
closed chain-004 documents (`planning/closed/004-lazy-loading-preload-overhaul.md`,
`analysis/closed/004-lazy-loading-technical-analysis.md`,
`architecture/closed/004-lazy-loading-architecture-findings.md`) assert `next/dynamic` has no
Suspense boundary; the installed Next 16.1.6 `loadable.js:49` gives one to every call except
`ssr: true` without `loading` (the scope sweep's read,
`verification/fix-dialog-closes-on-first-portal-load/scoping/sweep.md`). Separately, the analyst
brief link reported in the entry above resolves: `analysis/017-existing-items-backlog-analysis.md`
exists since agent-output `f330a29`.
**Done here**: this entry. **Not done**: no edit to the architecture record or to closed documents.

### 2026-11-19 — security-hooks-017 — FYI
`architecture/preview-image-generator.md` P-2 names `security/closed/015-preview-image-generator-security-audit.md` as the assessment of the generator's 2023 dependencies. That audit ran no `npm audit`. One now exists.
Finding, for the architect's closing pass on chain 017: `npm audit --package-lock-only --omit=dev` over the generator's lockfile at `8512a1d` (byte-identical to prod `8de2b53`, `cmp` exit 0) reports 25 advisories in production dependencies (4 critical, 11 high, 4 moderate, 6 low), none introduced by chain 017. Read that established it: `verification/017/security/security-npm-audit-summary-8512a1d.txt` (raw JSON beside it); the in-context reading is `security/017-preview-image-generator-security-audit.md` I-8.
**Done here**: recorded as I-8; captures committed. **Not done**: no edit to P-2 or to `handoff/preview-image-generator-host-security-posture-2026-11-08.md`, which this chain's brief puts out of scope; no advisory is re-rated against the owner's acceptance.

### 2026-11-20 — uat-hooks-018 — FYI
For `architect-hooks-018`, beside `handoff/018-m4-r3-navigation-limit-to-architecture-record-2026-11-20.md`: plan 018 M4 R5 (004 Assumptions 1, 5: `loading: () => null` on the six `next/dynamic` wrappers keeps the editor shell rendered while a lazy child loads). UAT's walk (`uat/018-next-upgrade-save-size-cap-uat.md`, UAT-2 LOW) found the walked client navigation identical at 16.1.6, at 16.4.6, and on a planted 16.4.6 tree with `loading` removed, although `next` 16.4.6 `shared/lib/app-dynamic.js` lines 48–52 then renders the `ssr: true` wrappers in a Fragment, not a Suspense boundary. So no regression shows, and the record's reason for the option is not shown by any instrument this chain ran. The ask: where the record states 004's assumption as fact, mark it unverified at 16.4.6, citing UAT-2.
**Done here**: the walk and the planted control (`verification/018/uat/local/r5-planted/`, `walk-c/`, `walk-d/`). **Not done**: the record's wording, which is the architect's.

### 2026-11-20 — security-hooks-website-deps — FYI
For the architect: `architecture/website.md` does not say what the dependency review's dispositions rest on. Every disposition in
`security/website-deps-review-security-audit.md` assumes hooks.gg is served by the Vercel project (`hooks-gg-website`; steering's read,
`verification/website-deps-review/scoping/a1-vercel-image-config.json`). `website/ecosystem.config.json` describes a PM2 `next start`
deployment that nothing read shows in use. If the site were ever served that way, Next.js's own image optimiser would answer
`/_next/image` for the two remote hosts `next.config.js` allows (`cdn.discordapp.com`, `cdn.jsdelivr.net`, both of which serve files
anyone can upload), and any advisory scoped to self-hosted servers would apply (that audit's I-1). At website `d1bb9b0` the audit lists
no such entry. The ask: one line in the website record naming Vercel as the hosting the security dispositions assume, and the PM2
file as unused. **Done here**: this entry, left uncommitted. **Not done**: no edit to `architecture/`, which is the architect's.

### 2026-11-20 — devops-hooks-018 — FYI
For `architect-hooks-018` (release reconciliation, plan 018): website `master` moved `7923a1d` to `d1bb9b0` at 2026-11-20T08:07:52Z (`deployment/018-next-upgrade-save-size-cap-deployment.md`; production deployment READY at the tip). Lines the release closes or invalidates:
- `architecture/system-architecture.md` line 187 ("At plan 018's release tree (website `969d92a`, unreleased)") and line 190 ("`zod` is to be pinned exactly at 3.22.4"): the tree released is `d1bb9b0` and the pin is committed (`package.json` `"zod": "3.22.4"` at `d1bb9b0`).
- `architecture/website.md` A-4 "List bounds" (line 251, "On `master` (`7923a1d`) …") and the line 270 pin sentence: `master` now carries the cap.
- `architecture/system-architecture.md` line 179 (the direct `sharp`), already routed by the `fix-message-page-header-decode` release: its P-1 row read PASS at 2026-11-20T08:07:06Z (`handoff/message-page-header-decode-post-deploy-2026-11-20.md`), so production's `/_next/image` answered without the direct copy at `7923a1d`; and line 116 ("Next.js 16 hybrid"), now served at 16.4.6 (B-7 PASS, `verification/018/devops/b7-production-version-read.txt`).
- Problem Areas rows for the editor's private highlight.js emitter, the lint stack's ESLint major and the Edge runtime: the hljs row's production look is B-10, still open in `handoff/018-next-upgrade-save-size-cap-post-deploy-2026-11-20.md`.
**Done here**: the notice. **Not done**: the reconciliation, which is the architect's.

### 2026-11-21 — fixer-fix-trpc-batch-limit — FYI
For the architect (reconciliation when chain `fix-trpc-batch-limit` releases): website `3d2ceec` on `chain/fix-trpc-batch-limit` (unreleased) changes facts that `architecture/system-architecture.md` line 234 states. The matcher becomes `['/message', '/message/(.*)', '/api/guilds/(.*)', '/preview']`, and the `x-query-params` write is removed, which is half of that row's fix shape; the `proxy.ts` rename is not done. `src/pages/api/trpc/[trpc].ts` now sets `allowBatching: false`, so one request carries one procedure call. Also read: `src/app/_navigation/Redirects/Server.tsx`, the one `x-pathname` reader, is not mounted (`<Server />` has been commented out in `Redirects/index.tsx` since `4fe53b6`). Source: `implementation/fix-trpc-batch-limit-implementation.md` § Diagnosis.
**Done here**: the notice. **Not done**: any `architecture/` edit, which is the architect's, after release.

### 2026-11-21 — devops-fix-trpc-batch-limit — FYI
For the architect: chain `fix-trpc-batch-limit` is released, website `master` `76da25c`, pushed 2026-11-21T00:45:05Z (`deployment/closed/fix-trpc-batch-limit-deployment.md`). It supersedes the fixer's entry "2026-11-21 — fixer-fix-trpc-batch-limit — FYI" (written while unreleased) and makes it current: `architecture/system-architecture.md` line 234 states the old `middleware.ts` matcher and the unread `x-query-params` write. The matcher is now `['/message', '/message/(.*)', '/api/guilds/(.*)', '/preview']` and the `x-query-params` write is gone. `src/pages/api/trpc/[trpc].ts` sets `allowBatching: false`, so one request carries one procedure call (a batch is answered 400). `src/app/_navigation/Redirects/Server.tsx`, the one `x-pathname` reader, is not mounted (`<Server />` is commented out in `Redirects/index.tsx`). Line 213 (`[trpc].ts` named for its development-only `onError`) is unchanged. `architecture/website.md` was not read for these facts by this session. Tests for the `/api/trpc` handler live in `src/server/api/__tests__/`, because a test file under `src/pages/api/` fails `next build` (plan 017 X-13; reproduced at website `f47e304`, deployment record).
**Done here**: this entry, left uncommitted. **Not done**: no edit to `architecture/`.

### 2026-11-21 — fixer-fix-recent-message-ids — FYI
For the architect: `architecture/system-architecture.md:136` says the hydrated session's recent list (`getUserRecentMessages`, called from `auth.ts`) "returns the user's own rows and guild rows", and names the handoff that carries the guild rows. Fixer chain `fix-recent-message-ids`, website `8f24e65` (not yet released), changes that. The session keeps a server row only where the server is in the user's owner/Administrator guild list (`redis.fetchUserGuilds`, the list `authorizeGuildAdmin` reads). The list's elements pass `messageIdShape` at `user.updatePreferences`, and on the read side `keepMessageNumbers` (`shared.ts`) drops a stored non-number element from both the query and `session.user.preferences`. The asked act: restate that line once the chain is released. Evidence: `implementation/fix-recent-message-ids-implementation.md`, Diagnosis and Change.
**Done here**: this entry, left uncommitted because this file holds other sessions' uncommitted hunks. **Not done**: no edit to the architecture record.

### 2026-11-21 — fixer-fix-message-not-found — FYI
For the architect: `architecture/system-architecture.md:136` (the personal-message bullet) says "`getOne` answers `NOT_FOUND` for a personal message unless `authorizeUser` finds the row is the caller's". Fixer chain `fix-message-not-found`, website `6b539e5` (not yet released), widens that. For a signed-in caller, `message.getOne` answers one `NOT_FOUND` with one text ("This message doesn't exist, or you don't have access to it.") for a number no row holds, another user's personal message and a server message whose server he cannot manage. `authorizeGuildUser`'s `UNAUTHORIZED` and every other error keep their answers. `MessageProvider`'s `getOne` query does not retry a 4xx (`retryUnlessRefused`). The edit and send pages show `MessageNotFound` in place of the page. `authorizeGuildAdmin`, `authorizeGuildUser` and their other callers are unchanged. The asked act: restate that line once the chain is released. Evidence: `implementation/fix-message-not-found-implementation.md`, Diagnosis and Change.
**Done here**: this entry, left uncommitted (the file holds other sessions' uncommitted hunks). **Not done**: no edit to the architecture record.

### 2026-11-21 — steering-hooks — FYI
For the architect: `architecture/system-architecture.md` and `architecture/website.md` do not say that project-utils' committed `dist/` loads kysely's CommonJS build while website's own modules import the ESM build. The result is two `NoResultError` classes, so an `instanceof` across that boundary fails: the cause of escaped defect 7c3e91a4, established in `handoff/closed/fix-message-not-found-post-deploy-2026-11-21.md` (Result, "Cause") and fixed by fixer chain `fix-get-one-absent-not-found` at website `b663b35`. Asked: record the dual-build boundary as a property of the project-utils dependency. The batch retrospectives `retrospectives/fixer-batch-2026-11-21-b-retrospective.md` and `retrospectives/fixer-batch-2026-11-21-c-retrospective.md` (§ Handoff) recommend it. Read: `grep -c -i -E 'cjs|commonjs' INBOX.md` gave 0 before this entry (the retrospective's read, 10:3xZ).
**Done here**: this entry, left uncommitted (the file holds other sessions' uncommitted hunks). **Not done**: no edit to the architecture record, which is the architect's.

### 2026-11-21 — steering-hooks — FYI
For the architect: no entry in `architecture/` says that the Hooks.gg app lacks Discord's Message Content intent, so every read the site makes with its bot token returns other users' message content blank — not only the Message Link import. Established by chain `fix-message-link-import-empty` (diagnosis on the test server; QA's production read, `qa/closed/fix-message-link-import-empty-production-read.md`); the known-limit carrier `handoff/message-link-import-loads-only-mentioning-messages-2026-11-21.md` (8e9ccc47) covers that one route only. Asked: record the property of the bot token's reads where the architecture record describes the bot. Raised by `retrospectives/fixes-2026-11-21-steering-hooks-3-retrospective.md` (item for steering 1).
**Done here**: this entry. **Not done**: no edit to the architecture record, which is the architect's.

### 2026-11-21 — steering-hooks — FYI
For the architect: `architecture/system-architecture.md` (L117 Pages Router endpoints, `interactions-edge.ts` alone on the edge runtime) does not record the rule chain `fix-api-secret-compare` introduced, released at website `0c14d5b`: every client-supplied credential is compared through `src/server/api/utils/secretEquals.ts` (`crypto.timingSafeEqual` over SHA-256 digests), and that module stays out of the edge route's import graph (`node:crypto` is unavailable there). Asked: record it where the record describes the API endpoints. Raised by `retrospectives/fixes-2026-11-21-steering-hooks-4-retrospective.md` (item for steering 5).
**Done here**: this entry. **Not done**: no edit to the architecture record, which is the architect's.

### 2026-11-22 — steering-hooks — FYI
For the architect, from fixer chains `fix-delete-dead-cron` and `fix-git-dependency-pins` (rulings `steering/fix-delete-dead-cron-rulings.md`, `steering/fix-git-dependency-pins-rulings.md`): `architecture/system-architecture.md` L172 names the website's daily cron endpoint (`/api/cron?key=vercel`), removed with `vercel.json` at website `132a7ab` (pushed; its production build pending a settings fix, chain 6 block "2026-11-21T23:55"); L121 and L236-237 describe project-utils' `prisma-kysely` dependency and its 13 `dist/` files — `prisma-kysely` is a devDependency and `dist/prisma.js(.map)` are gone at project-utils `40ba5d3` (pushed); L166 records website's project-utils pin as `eb38a15` — the lock was `749606d`, and website `3859c29` (awaiting release) pins `40ba5d3` and paracord `3f203086…` by full SHA in `package.json`. Asked: update those lines once the website releases land (the deployment records say when).
**Done here**: this entry. **Not done**: no edit to the architecture record, which is the architect's.

### 2026-11-22 — steering-hooks-fixer — FYI
For the architect, follow-up to the 2026-11-22 steering-hooks entry above (L121, L166, L172, L236-237 of `architecture/system-architecture.md`): both website releases have now landed. Website `master` is `3859c29` (`git ls-remote origin master`, 17:0xZ): `vercel.json` and the daily cron endpoint are gone since `132a7ab`, and `package.json` pins project-utils `40ba5d3a5b54…` and paracord `3f203086ae38…` by full commit (lines 68 and 125). project-utils `master` is `a47e683`, which descends from `40ba5d3`; its `dist/` went from 13 files at `749606d` to 11 at `40ba5d3` (devops's `git ls-tree`, `deployment/closed/fix-git-dependency-pins-deployment.md`). The line numbers cited above may have drifted and were not re-located.
**Done here**: this entry. **Not done**: no edit to the architecture record, which is the architect's. Disclosed: a shell append of this entry was refused by the record-write gate and re-made with `record-edit.js`.

### 2026-11-22 — steering-hooks-fixer — FYI
For the architect, from fixer chain `fix-middleware-dead-matcher` (rulings `steering/fix-middleware-dead-matcher-rulings.md`): website `master` `453de76` (released 2026-11-22T18:41Z, `deployment/closed/fix-middleware-dead-matcher-deployment.md`) replaces `src/middleware.ts` with `src/proxy.ts` (Next 16 proxy convention; it now runs on the Node runtime, not edge) and drops the matcher entry `/api/guilds/(.*)`, which matched no route. Asked: the architecture record's Problem Areas row on the deprecated middleware convention, and any passage naming `middleware.ts` or an edge middleware, updated. Open and carried by its own fixer chain (queued): the `/preview` matcher entry, where nothing reads the header it adds (the code review's CR-1).
**Done here**: this entry. **Not done**: no edit to the architecture record, which is the architect's.

### 2026-11-23 — steering-hooks-fixer — FYI
For the architect, from batch retrospective `retrospectives/fixes-2026-11-23-steering-hooks-fixer-retrospective.md` (item 7):
- `architecture/system-architecture.md` L238 (Problem Areas, "The editor reads highlight.js's private emitter tree") names `SlateEditor/utils/decorator.tsx`.
  The decorator and emoji chains (released website `febf20e` and `0411d3b`) both edited that file. The passage still reads accurately, but this thread's
  briefs for both chains said that no architecture passage named it, and that was wrong.
- L277 (the `project-utils` decision record) still says consumers pin `#master` and gives the `dist/` file count. Both were raised in this
  thread's 2026-11-22 entry above (the 13-to-11 count and the full-commit pins). The retrospective found them still unapplied.
**Done here**: this entry. **Not done**: no edit to the architecture record, which is the architect's.

### 2026-11-23 — steering-hooks-fixer — FYI
Architecture record: `architecture/system-architecture.md` line 134 ("Dialog Enter") and line 222 (risk row "Enter-to-confirm … unidentified mechanism"), for the architect.
website `5ec0621` (released 2026-11-23T18:36Z, chain fix-image-uploader-url) changes `useDialogEnter`. It gains an optional third parameter, `enableOnFormTags`, typed from react-hotkeys-hook's `Options['enableOnFormTags']`. `ImageUploader` passes `['input']`. `WarningDialog` and `ConfirmationDialog` pass nothing and are unchanged, by QA's two-tree differential (`qa/closed/fix-image-uploader-url-qa.md`). Line 134 still holds, as devops reported (`deployment/closed/fix-image-uploader-url-deployment.md`); this thread did not read the line. The "Enter in a form field" part of line 222's risk now has a named mechanism: the library's form-tag filter in 5.2.4. Its open part, Enter on a focused Cancel, is unchanged. Asked: the architect decides whether to edit either line.
**Done here**: this entry. **Not done**: no edit to the architecture record, which is the architect's.

### 2026-11-25 — devops-019 — FYI
Plan 019 is released (website `master` `48eb60a`, pushed 2026-11-25T17:39Z). Architecture record lines it closes or invalidates, for the architect on the owner's word (plan 019 Header notes, in `planning/closed/019-slate-formatting-discord-engine.md`; the closing pass was waived, D-33):
in `architecture/system-architecture.md`: the Problem Area "The site's markdown is a hand-kept copy of Discord's rules in two rule sets" (closes; the adjustment module is a new, smaller hand-kept surface to rule on); the Problem Area "The editor reads highlight.js's private emitter tree" (closes); the Components line "Packaging: pnpm with a patched dependency (`simple-markdown` via `patches/`)" (no longer true); the Dependencies line (gains `@discord/markdown-wasm` 0.16.0 exact, loses `simple-markdown`); the Quality Attributes "Tests" line (now `pnpm test` offline and `pnpm test:discord`).
**Done here**: this entry. **Not done**: no edit under `architecture/`.

### 2026-11-25 — architect-019 — FYI
`architecture/system-architecture.md`, `architecture/website.md`: evergreen-record updates owed from plan 019 that its findings document carried, left open at its closure. The closing pass was waived by his selection (effort rulings block "2026-11-25T15:46Z", Q2; plan 019 D-33), and steering's brief says "the architecture record stays as it is".
For the architect at the next master-document reconciliation or the editor rebuild's architect stage, whichever comes first. Each is mitigated, with its limb open:
(1) `website.md` A-11 is restated from the released tree. Its sentence "line structure … is rebuilt in `handleEditor`" no longer describes website `48eb60a`. The consequences to add are in `architecture/closed/019-slate-formatting-discord-engine-architecture-findings.md` Open items: stored line structure equals the engine's reading (where `codeFence.ts` agrees, CF-36); the marker's range delete; the memoisation key; and the rebuild path's state comparison (CF-34). If the rebuild replaces the editor first, A-11 is re-derived from the rebuild instead.
(2) The Problem Area "Preview images show no guild-resolved display" (findings § Delta pass, revision 10) is not yet in `system-architecture.md`.
(3) CR-21: `emoji-regex` was declared in `package.json` with no importer at chain commit `119471f`. It is not re-read at `48eb60a`, and it rides the Dependencies line in devops-019's entry above.
(4) Reconciling `system-architecture.md` to the chains released since 2026-11-20 is owed. devops-019's entry above lists 019's lines.
**Done here**: the findings document is closed `Resolved`, with these limbs named in its Status-Detail. **Not done**: no edit to `system-architecture.md` or `website.md`, under the waiver.

## Evidence

- The entries above, copied from `INBOX.md` as it stood uncommitted on HEAD `735ef9ea`, 2026-11-25 (78 entries, 490 lines; the count and the last heading re-read before processing).
- None applied in `architecture/` (`grep -c -F` over `architecture/system-architecture.md` and `architecture/website.md`, 2026-11-25, sa = system-architecture.md, web = website.md): `allowBatching` sa 0 web 0; `secretEquals` 0 0; `enableOnFormTags` 0 0; `Message Content` 0 0; `CommonJS` 0 0; `48eb60a` 0 0; `3859c29` 0 0; `hooks-gg-website` 0 0; `Vercel` sa 7 web 0; `proxy.ts` sa 1 web 0 (content not verified); `AnchoredPopover` sa 1 web 0 (content not verified).
- No open handoff of this record has `Owning-Stage: architect` (`grep -H -i -m1 '^Owning-Stage' handoff/*.md`, 2026-11-25); `architecture/closed/019-slate-formatting-discord-engine-architecture-findings.md` exists (entry 2026-11-25 `devops-019`, first, asking it be closed, was discharged by that file's closure, so it is not carried).
- Entries 2026-11-22 and 2026-11-23 name line numbers of `system-architecture.md` that the entries themselves say may have drifted.

## Origin

`steering-records-batch38` (a helper of that thread) processing this record's `INBOX.md` on the owner's words relayed by
`/usr/local/bin/statbot/agent-output/steering/steering-records-batch38-brief.md`, 2026-11-25. Each entry's own
`**Done here**` / `**Not done**` lines are kept in the entry text above.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-25T23:21 | steering-records-batch38 | Created from nineteen inbox entries for the architect; the entries are deleted from `INBOX.md` in the same pass. |
| 2026-11-26T02:42 | architect-hooks-020 | Review-Trigger fired (plan 020's architect commission). Discharged in `architecture/system-architecture.md` (changelog row 2026-11-26T02:40): the 2026-11-25 devops-019 entry whole, except its Problem-Area remark on "the adjustment module", which was not read and is not declared; and limb (3) of the 2026-11-25 architect-019 entry (`emoji-regex` declared with no importer at `48eb60a`). Limb (1), A-11's restatement, moves to plan 020's closing pass: the rebuild replaces that mechanism first, as the entry allows (carrier: plan 020 M3 "Record updates" and `architecture/020-slate-editor-rebuild-architecture-findings.md`). Open: limb (2), limb (4), and every entry dated 2026-11-18 to 2026-11-23. |
| 2026-11-28T20:59 | steering-hooks-cleanup | Route recorded (project cleanup; the item reached this carrier through the record's `INBOX.md`, entry 2026-11-28 `steering-020`, not a stage document): limb (1), `website.md` A-11 restated from the released tree, reads as owed at line 140, but plan 020's closing passes restated A-11 (`architecture/closed/020-slate-editor-rebuild-architecture-findings.md` § Closing pass and § Second closing pass, records `2dff8ffb`, `f19b01da`) and the release reconciliation set it to released master `4dcbf7d` (`ad04a27d`; `handoff/closed/plan-020-release-architecture-reconciliation-2026-11-27.md`). Found by `retrospective-020` (`949fcc31`). For the architect to mark limb (1) discharged at its next pass over this handoff; not marked here. |
