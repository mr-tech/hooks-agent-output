---
ID: 020
Origin: 020
UUID: 4b7e19c2
Status: Active
Status-Detail: "Revision 1, for critique (the critic's first pass starts here). No owner item open: OQ-1 and OQ-2 are answered (D-6, D-7). M1, the analysis, is REQUIRED before implementation approval."
Revision: 1
Target-Release: "website master → Vercel production, from 48eb60a to the chain tip; one release"
Epic-Alignment: "The editor rebuild, opened on his word (steering/020-rulings.md block 2026-11-26T02:12Z); follows plan 019 (Released); no roadmap epic (roadmap/ holds no document)"
Lane: full
---

# 020 — The editor rebuild: the website's Slate layer on Discord's model

## Changelog

| Date | Rev | Author | Change |
|---|---|---|---|
| 2026-11-26T02:26 | 0 | planner-hooks-new | Written on steering's commission (`steering/020-brief-planner.md`; rulings `steering/020-rulings.md` blocks 02:12Z and 02:15Z). ID minted 20 → 21 (record `a99c8e01`). Cites and closes the sizing document as the decision's carrier (§ Carried from the sizing and plan 019). Scope delta: none; this is the first revision. Size against the ask: the sizing's estimate (about 865 production lines replaced, 459 adapted, 25 of 42 test files rewritten or retired) stands, plus one analysis milestone. |
| 2026-11-26T02:33 | 1 | planner-hooks-020 | Folds his answers in `steering/020-rulings.md` block 02:31Z (record `31a2b21c`): OQ-1 confirmed becomes D-6; OQ-2, "In all cases, do what Discord does, if able", becomes D-7, with AN-8 (Discord's curly-quote behaviour per route) added to M1 and AC-2.15 rewritten to follow it; P-6 takes steering's refutation run and its `rebuildLines` caveat. Correction: revision 0's OQ-2 option (c) called keeping every character "how Discord's box behaves by the research's read"; the research only lists no rewrite pass, which is not a test, and steering's prompt to him said "untested". Reading Order added (body over 500 lines). Scope delta: M1 gains AN-8, one read on the test server; AC-2.15's member set now comes from that read instead of a route he picks. Size against the ask: unchanged, as revision 0. |

## Resumption State

Checkpointed 2026-11-26 by `planner-hooks-020` at steering-020's ask, at a seam: revision 1 committed (record `37b92171`), the critic
reading it. Nothing uncommitted; no scratchpad entry kept; no process running. Website untouched (read only, at `48eb60a`).

- **Waiting on:** the critic's verdict on revision 1. When it lands, fold every gate's findings into one revision, revision 2.
- **Held for that fold:**
  - Architect conformance on revision 1, APPROVED_WITH_CHANGES:
    `architecture/020-slate-editor-rebuild-architecture-findings.md` (record `8c9ab12f`).
    - AF-1 MEDIUM: name where the passes run. They run before the inner `onChange`, or the write lags (AC-2.5). A pass after undo or
      redo runs `withoutSaving`. AN-1 gains undo→redo and undo→type→undo members. The architect recommends a snapshot history.
    - AF-2 MEDIUM: M2 states that the rendered class names (`codeBlock`, `blockQuoteContainer`, `blockQuoteDivider`,
      `inline-element*`) are kept, because `markdown.scss` and `eslint.config.mjs` read them. A walk looks at a code line and a quote
      line.
    - AF-3 MEDIUM: empty lines up to 4,097 join the sized class and the top size of AC-2.10 and AC-2.11. AN-7 reads the base there.
    - AF-4 INFO, my choice: code state as a line attribute, or derived per document object. If D-1's "Discord's model" binds that
      detail, the choice is his.
    - AF-5 LOW: the carry stays in the `insertBreak`/`insertSoftBreak` wrappers. One line in M2.
    - AF-6 LOW: name the engine-ready trigger for AC-2.19. One line in M2.
    - Answered to the architect (message sent): OQ-4's "scope delta for him" means the undo behaviour (how much one undo takes back),
      not the file scope. Revision 2 rewords OQ-4 to say so.
  - QA Phase 1 on revision 1: `qa/020-slate-editor-rebuild-qa.md` (record `e49f2bf1`), § Findings; captures
    `verification/020/qa/phase1/`. Its baselines at `48eb60a`: offline suite 4,785 of 4,785, exit 0; eslint 8 errors; test:discord 41 of 41.
    - QAF-1 MEDIUM: AC-2.2's 246 becomes 81 at `48eb60a` (`paste-diff/freshfail-keys-48eb60a.json`).
    - QAF-2 MEDIUM: 019's paste probe pastes before the hidden marker, and its text and caret limbs fail falsely. State where a paste
      into a quote line lands.
    - QAF-3 MEDIUM: add curly-quote texts to the corpus class. AC-2.15 gains a load-alone member: no draft written on open (SE-1).
    - QAF-4 LOW: name the six Surface values; partial mode runs under `embedTitle` and `embedTitleWithUrl`.
    - QAF-5 LOW: `gen:469`, B1's 12 texts and the paste keys become suite literals.
    - QAF-6 LOW: AC-2.21 runs `next build` before the typecheck.
    - QAF-7 LOW: the `max-len` warning in `onChange.ts`. Planner's intent: in scope, since AC-2.18 should read `--max-warnings=0`.
    - QAF-8 MEDIUM: AC-2.9 needs a positive fixture: a `> ` line inside a fence opened on a `> ` line carries.
    - QA's registers for the implementer, cited through the plan: SE-1 to SE-6, NM-1 to NM-16, B-1 to B-9 (B-9 withdrawn).
- **On fold:**
  - Revision 2's changelog row names all three gates.
  - Run the count and OQ sweeps, then check-repo.
  - Cue steering (critic re-read; architect and QA re-read of the delta).
  - Update the Reading Order's owed re-verdicts table.

## Reading Order

Each role reads these sections, in order; everything else is reference, reached when a named section cites it.

| Role | Sections |
|---|---|
| implementer | Decisions Register; Assumptions and open questions; M2 — The Slate layer on Discord's model; Testing Strategy; Exclusions |
| code-reviewer | Decisions Register; M2 — The Slate layer on Discord's model; Exclusions; Carried from the sizing and plan 019 |
| qa | M1 — Analysis before code (REQUIRES ANALYSIS; REQUIRED before implementation approval); M2 — The Slate layer on Discord's model; Testing Strategy; Validation; Risks |
| uat | Value Statement and Business Objective; Decisions Register; M2 — The Slate layer on Discord's model (each criterion's human-observable form); Testing Strategy |
| devops | Header notes; M3 — Release; Validation; Exclusions |

### Owed re-verdicts

| Limb | Decidable since | Owning gate | State |
|---|---|---|---|
| (none: no gate round has opened) | | | |

## Header notes

- **Plan ID** 020, minted from `.next-id` (20 → 21, record `a99c8e01`). Session `planner-hooks-new`, renamed `planner-hooks-020` by
  steering.
- **Target Release.** The website's one serving ref is `master` on origin, and Vercel deploys it to production. There is no beta.
  Read 2026-11-26 in this pass (`verification/020/planning/entry/`, README there):
  - `git -C website ls-remote origin`: `master` at `48eb60a`, plus `backup`, `external-message-api`, `redesign` and
    `regex-refactor`, none serving;
  - `website/.github/workflows` is absent;
  - `node ~/.claude/tools/release-move.js /usr/local/bin/hooks/website master 48eb60a --dry-run` exits 0, "every check passed;
    nothing moved". `release-move.js /usr/local/bin/hooks/website --report` exits 0, "one serving ref at origin (master); no pair".
    A dry run to the current SHA shows no split, so devops re-runs both at the release tip.
  - No other chain shares the website branch. The push is devops's act and needs his approval (production).
  - The package has no `version` field, so no version or CHANGELOG milestone is written (§ Version Management).
- **Base.** Website `48eb60a`, plan 019's released tree, equal to `origin/master` (read this pass). The chain branch is not cut yet;
  steering cuts it before implementation, on the coordinator's go. If `master` has moved by then, the implementer runs `git -C website
  diff --stat 48eb60a <base> -- src` and records, before M2's first commit, every criterion citing a file the diff touches.
- **Lane: full.** The change reaches every surface that mounts the editor (content, embed description, title, field name, field
  value, the V2 text display) and the text the site saves. That is a shared surface, so it is not small.
- **Architectural surface: rewrites a core path.** The editor's structure upkeep moves out of Slate's normalisation into passes after
  each change. So the architect's conformance pass is a named step. Read before this line: `architecture/website.md` W-3 and A-11,
  and `architecture/system-architecture.md` Problem Areas. Lines the chain closes or invalidates, for the deployment record to route:
  - A-11 ("Editor behaviour is added by wrapping Slate's editor methods in one plugin"; agent-designed) is superseded in its
    mechanism. Its "Consequence a change must carry" is the architect's to carry or retire.
  - The Problem Area "Slate block structure is recognised by hand regexes, not from a lossless parse" (Low) closes if M1's AN-3
    takes code state from the engine's parse (AC-2.8). Otherwise its fence-count limb stays.
  - The Problem Area "The editor reads highlight.js's private emitter tree" was closed by plan 019 in code (CF-7). The architecture
    record still lists it, because 019's closing pass was waived (D-33 of 019). This chain changes nothing there; the architect
    decides whether its closing pass retires the row.
  - W-3 (one component tree for editing and preview; his ratified inference) holds: the editor stays the edit-mode leaf of that tree.
- **QA sequencing.** QA Phase 1 runs before implementation, as the stage set requires (block 02:15Z).
- **Stage set**, quoted from block 02:15Z: "planner (mints the ID) → critic (first pass at xhigh; V-124 for narrow re-reads) →
  architect conformance → QA Phase 1 → an analysis milestone before code (the analyst, commissioned by the plan) → implementer
  (V-123: Opus at high) → code-reviewer → QA Phase 2 → UAT → devops for website `master` (Stage 1; Stage 2 on his release approval)
  with QA Phase 3 on the tip → retrospective at close-out, with the test-case scoring beside it." No security stage (the block says
  why).
- **Entry work, per repository** (`verification/020/planning/entry/README.md`):
  - `website`: `core.hooksPath` unset (exit 1); no non-sample hook; no `.husky`. `.claude/` holds only `scheduled_tasks.lock`, with no
    `Stop` guard. No build output is tracked (`git ls-files .next dist build out`: 0). Consequence: a committing milestone meets no
    hook, so the gates are the suite, typecheck and lint the plan names.
  - `agent-output`: `core.hooksPath` unset; no hook; `.claude/` empty. The record's own write gate (record documents through the
    file-editing tools or `record-edit.js`) applies to every stage.
  - The chain spans two repositories; the spanning stages launch in `/usr/local/bin/hooks/website` and reach the record by absolute
    path, as plan 019's did.
- **Disclosure.** The open-handoff sweep tool is not in this record (`agent-output/tools/open-handoff-trigger-sweep.py` absent). The
  entry helper ran the statbot record's copy, read-only, over this record. One `release-move.js --report` form failed (exit 2, usage)
  and was re-run in the usage form.

## Value Statement and Business Objective

As a Hooks user editing a Discord message, I want the message editor to keep its code blocks, quote lines and emoji right after every
edit, without an error, a lost keystroke or a long pause, and to show a loaded message exactly as it shows the same text typed, so
that a long message is as safe to edit as a short one and the editor shows what I wrote whichever way it arrived.

This serves his selection "Agent: rebuild after 019 (Recommended)" (D-1), whose option text says the rebuild "removes the designs
behind the crash and fresh-load bugs". The plan delivers that itself: the passes after each change and the one builder are M2. No
part is deferred. The value statement carries no measured target. The two timed figures in M2 (AC-2.10) are criteria, each with its
basis.

## Decisions Register

Rows are decisions he has settled for this effort. The rulings file is `steering/020-rulings.md`; the selection ledger day file is
`steering/selection-ledger/2026-11-25.md`. Plan 019's rows (D-1 to D-34 of 019) are history under the GLOSSARY's "Ruling scope": they
bind 019's effort. This plan carries 019's released behaviour as its specification under D-1 below, whose question text says so; it
does not re-raise any 019 ruling.

| ID | Decision (every operative clause) | Date | His words, verbatim, and route | Reopened by |
|---|---|---|---|---|
| D-1 | The editor's Slate layer is rebuilt on Discord's model, as its own effort after plan 019's release, with emoji per line and the quote marker hidden. It runs its own full set of checks, with an investigation first. Most of 019's editor checks and its user-test walks run again on the new code. | 2026-11-25 | By selection: "Agent: rebuild after 019 (Recommended)". Option text, agent-authored (`steering-hooks-fixer`): "Once 019 ships, a new effort rebuilds the editor on Discord's model, using your answers on emoji (per line) and quote marks (hidden). It removes the designs behind the crash and fresh-load bugs. The cost is the size above, with its own review, QA and user testing." The question he answered, agent-authored, says: "It runs its own full set of checks, with a short investigation first (undo, the Slate version, two design points). Most of 019's editor checks and its user-test walks run again on the new code." Ledger day file, block "2026-11-25T15:36Z — steering-hooks-fixer". | Owner withdrawal only. Consequence: the stage set; M1; every carried criterion in M2 is 019's released behaviour re-run. |
| D-2 | For a rebuild, an emoji in the editor becomes an emoji element by looking at its own line only. In inline code wrapped across lines, the editor may show an emoji picture where the preview shows code text. | 2026-11-25 | By selection: "Agent: per line, like Discord (Recommended)". Option text, agent-authored (`steering-hooks-fixer`): "Matches Discord's box and removes that crash family. In the rare case of inline code wrapped across lines, the editor shows an emoji picture where the preview shows code text. Discord's box is expected to do the same, but nobody has seen it yet." The other option was "Agent: keep whole message". Ledger day file, block "2026-11-25T15:25Z — steering-hooks-fixer", question 2. | Owner withdrawal. Or the option's stated unseen premise proving false: an account on Discord's native path shows its box deciding an emoji across lines (research G-1, the optional owner step in M1). That goes back to him. Consequence: AC-2.7's controls; D-6 states the rule in the plan's words. |
| D-3 | For a rebuild, a quote line's marker is hidden in the editor, as Discord's box hides it, and the site still stores it beside the text so nothing is lost. | 2026-11-25 | By selection: "Agent: hidden, like Discord (Recommended)". Option text, agent-authored (`steering-hooks-fixer`): "Looks like Discord's box. The site still stores the marker beside the text so nothing is lost, so some of that bug family can come back." The other option was "Agent: visible, styled". Same ledger block, question 3. | Owner withdrawal only. Consequence: AC-2.9 (the quote table, with the stored marker); RK-3. |
| D-4 | Plan 019 does not carry the rebuild. | 2026-11-25 | His words, witnessed by `steering-hooks-fixer`: "019 will not carry the new work." Rulings `steering/fixer-queue-2026-11-21-rulings.md`, block "2026-11-25T15:28Z". | Owner withdrawal only. Consequence: the base is 019's released tree, `48eb60a`. |
| D-5 | The rebuild opens now. | 2026-11-26 | His words, relayed by `steering-coordinator` (typed in its session; statbot record `steering/coordinator-rulings.md`, block `2026-11-26T02:08:32Z`): "continue 082, and checks that are due, and the hooks slate rewrite". The limb for this effort is "the hooks slate rewrite". `steering/020-rulings.md`, block 02:12Z. It lifts his "Agent: not yet" of 2026-11-25 (ledger day file, block "2026-11-25T18:09Z — steering-hooks-fixer"). | Owner withdrawal only. Consequence: the scoping determination (block 02:15Z) and this plan. |
| D-6 | In the editor, Discord's formatter still decides which characters are emoji, but it reads one line at a time, with that line's code state, as Discord's own box does; where inline code wraps across a line break, the editor shows an emoji the preview shows as code text. This narrows 019's D-13 from a run of lines to one line. | 2026-11-26 | By selection: "Agent: confirm the wording". The question quoted the plan's text, which is this row's title; the option text, agent-authored (`steering-hooks-new`): "It becomes the plan's decision row, and the emoji check stays as written." The other option was "Agent: re-plan the emoji rule". Ledger `steering/selection-ledger/2026-11-26.md`, block "2026-11-26T02:31Z — steering-hooks-new", question 1; rulings `steering/020-rulings.md` block 02:31Z (record `31a2b21c`). | As D-2: owner withdrawal, or a native-path read showing Discord's box deciding across lines. Consequence: AC-2.7. |
| D-7 | On curly quotes, in all cases the editor does what Discord's box does, where that can be read; where it cannot, the question returns to him. | 2026-11-26 | His words, typed in place of an option: "In all cases, do what Discord does, if able." The options he was shown, agent-authored (`steering-hooks-new`): "Agent: typed and pasted only", "Agent: everywhere, load included", "Agent: nowhere, keep every character". Ledger `steering/selection-ledger/2026-11-26.md`, block "2026-11-26T02:31Z — steering-hooks-new", question 2; rulings `steering/020-rulings.md` block 02:31Z (record `31a2b21c`). Steering reads "In all cases" as his standard for every behaviour question of this chain (block 02:31Z, agent-authored); this row registers the question he was asked, and the wider reading is not his words. | Owner withdrawal. Or "if able" failing: AN-8 cannot read Discord's box on a route, and that route goes back to him through steering. Consequence: AN-8; AC-2.15. |

Constraints that narrow what may be reconsidered:
- **The scope statement** (block 02:15Z, steering's determination; he vetoes from the record). Dated 2026-11-26. Reason: one layer is
  rebuilt; the preview, the engine, the adapter and the oracle are untouched (sizing OQ-4). Voided by his veto, or by a finding that
  the rebuild cannot meet a criterion without editing an out-of-scope file, which is a re-scope through steering. Reading the
  out-of-scope files is in scope at every milestone; only editing them is barred.

## Objective

Rebuild the website editor's Slate layer (`src/components/SlateEditor/**` and `src/@types/slate.d.ts`) on Discord's model, as the
research describes it (`research/closed/slate-editor-design-2026-11-25.md` P1-2 to P1-9; D-1):
- the document is a flat list of lines; a code line is a line with a code-state attribute; a quote line is a line of quote type
  whose marker is hidden and stored beside its text (D-3); emoji are inline elements decided per line (D-2);
- the structure is kept up by passes that run after each change, never inside Slate's `normalizeNode`;
- one builder: a loaded message is split into lines and the same passes build the rest.

Behaviour is kept as 019 released it (D-1), except where D-2 and D-3 change it, and except the defects this plan names as fixed
(the fired handoffs and UAT-1, § Fired handoffs).

The scope statement, verbatim (block 02:15Z): "In: website `src/components/SlateEditor/**` (production and its `__tests__`) and
`src/@types/slate.d.ts`; the mounting files above only as far as the editor's props contract changes (the sizing reads that contract
as string in, string out, so none is expected). `package.json`/`pnpm-lock.yaml` only if the plan takes the Slate upgrade, then marked
a scope delta for him." Its exclusions are rows X-1 to X-6.

The comparison base for every carried criterion is website `48eb60a`. Plan 019 measured against `af3d95a`; every figure below is
re-taken at `48eb60a` (M1).

## Assumptions and open questions

Where the estate was searched for a ready-made editor: research P2-1 to P2-4 (23 candidates, six read; none adoptable). For the
model: Discord's served client at build 679963, read by the research (P1-1 to P1-9). For the website: `git show 48eb60a:<path>` over
`src/components/SlateEditor/**`, `src/@types/slate.d.ts`, the mounts and the two tests outside the directory that reach it
(`verification/020/planning/entry/website-48eb60a-slateeditor-refs-outside-dir.txt`); and the installed Slate packages under
`website/node_modules` (read only).

Premises read this pass, each at website `48eb60a`:
- **P-1 (read).** Slate packages: `slate` ^0.123.0, `slate-dom` ^0.123.0, `slate-react` ^0.123.0, `slate-history` ^0.113.1 in
  `package.json`, resolved to 0.123.0, 0.123.0, 0.123.0 and 0.113.1 (`entry/website-48eb60a-lockfile-slate-lines.txt`). npm's
  latest: `slate` 0.147.4, `slate-react` 0.147.6, `slate-dom` 0.147.3, `slate-history` 0.144.0 (`entry/npm-view-*.txt`).
- **P-2 (read).** Outside the directory, one source file imports Slate: `src/@types/slate.d.ts` (`git grep -l "from 'slate"`, 40
  files, 39 under `src/components/SlateEditor/`, counted by `grep -c -v`). Its `CustomElement` carries `type` (`div`, `codeBlock` or
  `blockQuote`), `lang`, `startCodeBlock`, `empty`, `quotePrefix?` and `carried?`; the emoji element carries `source`, `src`, `alt`,
  `title` and `custom`.
- **P-3 (read).** The editor is mounted by `DiscordContentEditor/Desktop.tsx` and `Mobile.tsx` through `components/dynamics/SlateEditor.tsx`
  (`next/dynamic`, `ssr: true`), and preloaded by `app/message/m/[id]/edit/page.tsx` (`void import('~/components/SlateEditor')`).
  Two tests outside the directory mock `~/components/SlateEditor`, and two mock `~/components/dynamics/SlateEditor`. Its props are
  `initialValue`, `isEmbed`, `onChange`, `surface`, `partialMarkdown`, plus `react-aria` text-field props and `Editable` props
  (`index.tsx` `Props`).
- **P-4 (read).** An out-of-scope test, `src/utils/markdown/__tests__/discordEmojiSpans.frozen-literals.test.ts`, imports
  `SlateEditor/__tests__/helpers/emojiInputs.ts` (`EMOJI_SURFACES`, `emojiInputs`) and
  `SlateEditor/__tests__/helpers/data/emojiSpans.json`. It checks the oracle helper's whole-text spans against those frozen literals,
  so D-2 does not change what it asserts. The sizing lists `emojiInputs.ts` among the files rewritten or retired; it is not. Both
  files stay at their paths, with the exports and data that test reads (AC-2.17).
- **P-5 (read).** Shift+Enter: `onKeyDown.ts` handles Backspace, and refuses `Enter` in partial mode by `event.key === 'Enter'`, which
  Shift+Enter also matches. In full mode slate-react 0.123.0 sends Shift+Enter to `Editor.insertSoftBreak`, and slate 0.123.0's
  default is `Transforms.splitNodes(editor, { always: true })` (`node_modules/slate/dist/index.js` `insertSoftBreak`). So Shift+Enter
  reaches the same `split_node` as Enter and carries a quote marker as Enter does. A home for the carry at `insertBreak` alone (A-11's
  consequence, CF-22 of 019) would split the two (AC-2.9).
- **P-6 (read).** The smart-quote repair: `withNormalizeNode.ts` `handleElement` rewrites U+2018 and U+2019 to `'`, and U+201C and
  U+201D to `"`, on any element Slate normalises; `rebuildLines` applies the same rewrite (`straightened`) to lines it rebuilds and
  did not edit. The loader `getInitialValue.ts` `buildLines` does not. So a loaded smart quote stays in the text until its line is next
  normalised by an edit, and a typed or pasted one is rewritten at once. Run by steering's refutation helper on the mounted
  `SlateEditor` at `48eb60a` (`verification/020/steering/smart-quote-refutation.md`; vitest `--project dom`, exit 0, 7 passed): not
  refuted. A load keeps `it’s “quoted”`; one character typed on that line writes `it's "quoted"x`; on a two-line load `a’⏎b’`, an edit
  on line 2 straightens line 2 only. Its caveat, read from code and not run: `rebuildLines` also straightens lines other than the
  edited one when an edit changes structure, so "until its line is edited" is not the only trigger. The repair dates from `fae733f`
  (2023-02-28, "src dir refactor"), so its origin is older than the history. One builder cannot keep both routes (D-7).
- **P-7 (read).** Paste: `index.tsx` `onPaste` reads `text/plain` and refuses a multi-line paste in partial mode and a paste over
  `MAX_PASTE_LENGTH` (6,000); otherwise slate-dom's default inserts it.
- **P-8 (read).** `index.tsx` holds `useEffect(() => { if (!partialMarkdown) editor.children = descendants; },
  [string.split('`').length])`, one of handoff 67001740's eight lint errors (`react-hooks/immutability`). What it is for is unread.

OPEN QUESTIONS for him (put through steering):

OPEN QUESTION [RESOLVED] OQ-1 (D-2's register text): he confirmed the wording by selection; D-6.

OPEN QUESTION [RESOLVED] OQ-2 (the smart-quote repair): he answered in his own words, "In all cases, do what Discord does, if able";
D-7. Why the repair exists stays unrecorded: he gave no reason.

OPEN QUESTIONS resolved inside the chain (the analyst's, M1):
- **OPEN QUESTION OQ-3 (unit, scope assumption of the design).** Which run of lines the colouring parses (sizing OQ-4; research P1-5).
  Plan 019 stopped a run at a code-block element, which the new model has none of. M1 AN-4 decides.
- **OPEN QUESTION OQ-4 (layer, scope assumption of the design).** Undo. Discord keeps whole-document snapshots (P1-8); the site uses
  `slate-history`, which reverses operations. The design's premise that passes after a change are undone correctly under
  `slate-history` is unread beyond three undos (research G-3). M1 AN-1 decides, and a change of undo library is a scope delta for him.
- **OPEN QUESTION OQ-5 (reach, scope assumption of the design).** The Slate version. The research's model was read on Discord's
  bundled Slate; the site runs 0.123.0 against npm's 0.147.4 (P-1). The plan does not take the upgrade. M1 AN-2 reads the changelog;
  if it finds a change in that range the rebuild needs, the upgrade comes back to him as a scope delta (it edits `package.json` and
  fires two handoffs, X-9).
- **OPEN QUESTION OQ-6 (UAT-1's cell).** What Discord's box leaves after Ctrl+A then Delete over a quote line (UAT-1, § Carried). M1
  AN-6 reads it on the test server. If Discord's box leaves an empty message, AC-2.9's cell says so. If it keeps an empty quote line,
  the choice goes to him through steering.
- **OPEN QUESTION OQ-7 (handoff ffab0db5, case 2).** The content-only type-back that leaves a draft (§ Fired handoffs). M1 AN-6 reads
  its leftover. If the leftover is in the content the editor writes, AC-2.16 binds it. If not, it is X-7.

## Plan

### M1 — Analysis before code (REQUIRES ANALYSIS; REQUIRED before implementation approval)

The analyst, commissioned by this plan. The analysis document is named 020-slate-editor-rebuild-analysis.md, under the record's analysis directory, inheriting
this plan's ID. It works only on the questions below. Every run is in an export of website `48eb60a` with its own install, under a
`systemd-run --user --scope` cap, never in the shared tree. Captures go under `verification/020/analysis/`.

- **AN-1, undo under passes (OQ-4; research G-3).** Under `slate-history` 0.113.1 with passes after each change, for every edit in
  AC-2.2's class at N of 5 and 200 lines (plain and `a🙂`): does undo restore the text before the edit, with the lines a fresh load of
  that text gives, and does redo restore the text after it? Read Discord's history wrapper's rule (research P1-3: code state kept out
  of undo; quote and inline objects folded into the edit's entry) and say which form the site needs. Recommend: keep `slate-history`,
  or a snapshot history, with the reason.
- **AN-2, Slate 0.123.0 to 0.147.4 (OQ-5; research G-10).** Read the changelog over that range for changes to `normalize`,
  `shouldNormalize`, `withoutNormalizing`, `onChange`, decorations, `insertSoftBreak`, `insertData` and `getDirtyPaths`. State whether
  any bears on the rebuild, and whether the rebuild needs the upgrade.
- **AN-3, which reading of "this line is code" (handoff b8d8f875; CF-36 of 019).** Measure the cost per keystroke of taking code
  state from the engine's `code_block` spans, at N of 200, 1,000 and 2,048 lines, plain and `a🙂`, against the fence count. Confirm
  the engine reading on AN-9 B1's 12 texts of 019 (escaped triple backticks; triple backticks inside line-crossing inline code), and
  on an unclosed fence, where Discord's native path appends a closing fence before it parses (research P1-5). Recommend one reading.
  AC-2.8's property holds under either.
- **AN-4, the colouring's run (OQ-3).** Which run of lines the colouring parses under the new model: Discord's native rule (every
  consecutive `line` and `blockQuote` block, code lines included, research P1-5), or 019's (a run stops at code lines). State what each
  does to AC-3.2's expected values over AN-6's 85 cases of 019 and the 272 corpus, and the parse cost at 4,096 characters.
- **AN-5, the per-line emoji set (D-2; research P3-6).** Over 019's corpus, generator and 1,662-line probe, count the inputs where the
  emoji set per line differs from the set over the run, by the oracle helper both ways, and list them by class. This sizes D-2's
  stated divergence.
- **AN-6, released behaviour the criteria rest on, read at `48eb60a` or on Discord's box:**
  - while the engine's wasm is still loading, what the editor builds on load and on edit, on each mount (Desktop, Mobile, the edit
    page's preload), and what settles once it is ready;
  - what `index.tsx`'s backtick-count effect (P-8) is for, read by removing it in the export and driving the mounted editor;
  - Ctrl+A then Delete over `> pq` in Discord's box on the test server, as the test account, and the draft text after it (OQ-6);
  - handoff ffab0db5 case 2: the leftover after " QA ctl" is typed and deleted with seven Backspaces on a saved message, on a local
    build (OQ-7). The build follows the workspace `CLAUDE.md` "Local builds of `website`" steps before any save;
  - partial mode's load and edit behaviour (no quote or fence recognition; Enter and Shift+Enter refused; multi-line paste refused).
- **AN-7, the base readings for the timed criteria** (Process step 6: a criterion bounding a cost carries its measurement before
  implementation approval). At `48eb60a`, on the probe AC-2.10 names, with the box load beside each median:
  - one keystroke's cost, median of 50, in each of 5 rounds, for AC-2.10's keystroke class on its texts;
  - the fence and `>>>` keystrokes of AC-2.4's class on line 2, at N of 200 and 2,048 (plain) and 200 and 1,000 (`a🙂`), and the
    paste members at 200 and 1,000;
  - the research's worst case under the passes model, opening a fence over 1,000 `a🙂` lines (research P3-4: 4,000 operations and
    672 ms in its proof of concept, headless), on a mounted pass prototype in the export. If it is several times `48eb60a`'s figure,
    the figures go to steering before code (RK-2).
- **AN-8, what Discord's box does with curly quotes (D-7).** For each of U+2018, U+2019, U+201C and U+201D, on three routes:
  - typed into Discord's box, and pasted into it, as the test account on the test server (guild `1566742402180456559`), reading the
    draft and, after sending, the stored content as the test bot reads it over the API;
  - loaded: a message holding them, sent by the test bot, opened in Discord's edit box, one character typed, saved, and its stored
    content read the same way.
  Also read the served client's editor modules (the research's method: public assets, read as text, nothing executed or kept) for a
  rewrite of those code points, and say whether what it finds depends on the formatter path. The test account is on Discord's older
  path (X-8). A route whose answer cannot be read, or that can differ on the native path by the code read, is named, and goes back to
  him through steering (D-7's "if able").
- **Optional owner step (research G-1; D-2's reopening class).** Reading Discord's box on the native path needs an account in
  Discord's native experiment, which the test account is not. If he has one, he types `` `a ``, Enter, `` 🙂` `` in a channel of the
  test server and says whether the second line shows an emoji picture; his quoted words are complete evidence. If he has none, it is
  a stated limit (X-8).

Acceptance: the analysis document answers AN-1 to AN-8, each with its capture, and is read by the planner. The revision that folds it
states, per answer, which criterion it sets or changes, and every changed criterion re-enters critique (§ Revisions).

Rollback: none; the milestone writes only the record.

### M2 — The Slate layer on Discord's model

One milestone: the model, the one builder, the passes, the input paths, the colouring's glue and the retirement of the replaced
modules land together. Splitting them would ship two structure designs at once, which is the defect class the rebuild removes; the
critic is asked to approve the size explicitly (§ Plan scope).

**Mirrors.**
- Discord's message box, read as prose in the research (P1-2 to P1-9); never copied (019's D-4 boundary, carried here as his standing
  practice under D-1: Discord's code is a model and a test oracle only).
- The website's own pieces it keeps (research P4-4): `unitStyles.ts` `styleUnit`, `unitParse.ts` `parseUnit`, `highlightScan.ts`
  `scanHighlight`, `RenderLeaf.tsx`, `onChange.ts` (`website@48eb60a src/components/SlateEditor/utils/`), and the props contract of
  `src/components/SlateEditor/index.tsx` `Props`.
- Test placement and helpers: plan 019's (`website@48eb60a src/components/SlateEditor/__tests__/helpers/`, the nine
  `SlateEditor.*.test.tsx` files); the timed bench under `__tests__/` beside the code it times (019's F-47 deviation, kept).
- Deviation from 019: the editor's expected emoji spans are computed live from the oracle helper in `pnpm test`, not frozen. 019 froze
  them by its D-21, which bound 019 only; the suite's pattern for an offline helper on the pinned wasm is a live call (019's CF-21).
  The hand-written controls stay.
- New test helpers go under `src/components/SlateEditor/__tests__/helpers/`. Nothing under `src/utils/markdown/**` is edited
  (X-1); the editor's tests import the oracle helper (`src/utils/markdown/__tests__/helpers/discordOracle.ts`) as 019's did.

**The text classes** used below, carried from 019 and re-derived at `48eb60a` by QA Phase 1:
- **corpus**: the 272 corpus, the generator at its committed seed (400 inputs in `pnpm test`, 1,000 through
  `MOUNTED_GENERATOR_COUNT=1000`), the 1,662-line probe, the lifted block-layer seeds, AN-9 B1's 12 texts of 019, and AC-6.9's
  texts of 019;
- **sized**: N lines of `a`, of `a🙂`, of `> a`, under a `>>> ` line, the fenced quote (`> ```⏎> x⏎> ```⏎> y` repeated), the
  many-unit text (`a⏎```⏎x⏎```⏎` repeated, 019's CF-28), and the typographic fill (`a’`, `a‘`, `a“`, `a”`, each with and without
  `🙂`), at N of 5, 40, 100, 122, 123, 200, 1,000 and 2,048. On `content`, N stops where the text passes 2,000 characters; on
  `embedDescription`, at 4,096. A size past a field's limit runs as a growth probe built on the editor value directly, and its case
  says so (019's SL-27, SL-24);
- **surfaces**: full mode on `content`, `embedDescription`, `fieldValue` and `v2Text`; partial mode on `title` and `fieldName`.

**The edit class** (every edit, named by its effect, as 019's F-62 asked): any change to the document a user or the site can make.
Its members, each with a driven case:
- typing a character, at a line's start, middle and end, before and after an emoji element, and at each of the characters that pair
  across lines (`` ` ``, `>`, `|`, `*`, `_`, `~`) and `\`, on line 0, a middle line and the last line;
- Backspace and Delete at the same places, the start of a quote line's text included;
- Enter and Shift+Enter, mid-line and at the end, on each line type;
- a paste through `insertData` of text with and without line breaks, into an empty and a non-empty editor, at 200 and 1,000 lines;
- select-all then Delete, select-all then a paste, and cut;
- an edit away from the selection (selection null, or in another part of the document), and a top-level move of a line (019's
  CR-28, CR-31);
- drag and drop, driven as slate-react's drop handler emits it;
- an emoji inserted by the picker (`setOnInsert`);
- undo and redo of each member above;
- a change of the editor's value from outside (P-8's effect), if AN-6 finds one.
Members not drivable in node (IME composition, the browser's native input path) are residue, walked only (RK-4).

Acceptance criteria. Each carried criterion names its 019 source; "re-run" means its 019 text holds as written at the new code, read
against `48eb60a` (D-1).

- **AC-2.1 One builder.** For every text T in the corpus class, on every surface, the document after loading T equals the document
  after typing T into an empty mounted editor, line for line, in every stored line attribute (type, code state, stored quote marker,
  every other attribute the line shape carries, and emoji elements with their source). No module outside the passes sets a structure
  attribute. Instrument: a mounted typed drive that reads `editor.children` after its last keystroke, and the loader's output. A
  typed drive that never reaches the editor fails its positive control (`a` typed into an empty editor gives a line `a`).
  - Seen red against a mutant whose loader types a fence line itself.
- **AC-2.2 A fresh load after every edit (carried from 019's AC-6.5 typed-edit property and AC-6.9's fresh-load limb).** After every
  member of the edit class, on the corpus and sized classes, each line equals what loading the resulting text builds, in every stored
  line attribute (as AC-2.1). This includes the attribute 019 left out (its `empty`, Fix Round 4 Outstanding 5): every attribute the
  line shape keeps is compared, or the shape drops it.
  - The class is named by effect, so a keystroke the plan did not list is still a member wherever it is typed.
  - Named members carried from 019's residue: AN-9 B1's 12 texts; the unclean-fence class (`gen:469`, and `q⏎```ts⏎``a 🙂⏎```⏎🙂`
    with a backtick typed on line `q`; 019's QAF-48 and Fix Round 3 Outstanding 1); code review's 15,966-paste differential of 019,
    whose 246 shared fresh-load failures become members (019's CR-26 row); the off-selection, move and drag members.
  - Expected value: the loader's output for the resulting text, which AC-2.1 ties to the typed route. The resulting text is built by
    the test from its own literals and the edit, never from the editor's save (axiom E).
- **AC-2.3 Round trip (019's AC-3.3, re-run under D-1).** Load then save returns the input character for character, emoji included; typing it
  yields the same text through `onChange`; pasting it whole yields the same text for every input the mode's paste handler accepts;
  P-7's refusals are kept, and after a refused paste the text is unchanged. Over the corpus class, in full and partial mode. Count: 400
  generator inputs in `pnpm test`; 1,000 at QA Phase 2 and Phase 3 through `MOUNTED_GENERATOR_COUNT=1000`, with the exit code
  recorded (019's batch rows on the 60 s cap and the knob). The drive follows AC-2.9's table computed over the input's text, never the
  editor's state (019's QAF-41).
- **AC-2.4 No error (019's AC-6.9 no-throw limb, re-based).** For every member of the edit class, over the sized class on the
  `content` and `embedDescription` surfaces and over the corpus class, the edit and everything it runs raise no exception, and no timer
  it leaves pending raises one when run (read on the mounted editor). In particular Slate's "Could not completely normalize the editor
  after 126 iterations" is raised by none.
  - Not met by hiding the error: catching Slate's error, an unbounded `shouldNormalize`, or any change that stops `Editor.normalize`
    reporting a drain that does not settle fails this limb (019's CF-30, kept).
  - Settled means a fixed point, read two ways after every member: the passes run again apply no operation, and a forced
    `Editor.normalize` over the whole document applies no operation (counted through a pass-through spy on `editor.apply`). The second
    replaces 019's "a suppressed line is a fixed point" (R-111, CF-35), whose suppression is gone.
  - Seen red: 019's members threw at `af3d95a`, not at `48eb60a`. So this limb is shown red by mutation only: a pass moved inside
    `normalizeNode`'s root visit throws on the fence keystroke at 200 lines (research P3-2's shape, on the mounted editor).
- **AC-2.5 The write (019's AC-6.9 write limb, extended to the edit class).** After every member of the edit class, the last text
  `SlateEditor`'s `onChange` hands the message equals the expected text, built by the test from its own literals, never by the save
  function. A write that arrives only with the next keystroke fails.
- **AC-2.6 The caret (019's AC-6.9 caret limb, extended).** After every member of the edit class the selection is collapsed (a
  select-all member excepted until its next key), and a `z` typed next lands where a user expects. Expected texts are written by hand:
  - a fence, backtick or `\` keystroke: after the typed character, or where the deleted one was;
  - making a `>>> ` or `> ` quote: the start of the line's text, so `>> a` gives `>>> za` on line 0 (019's D-25 behaviour and F-56);
  - unmaking one: the start of the line's text, now plain;
  - an emoji element made by the passes from the characters just typed: after the element (Discord's caret rule, research P1-4);
  - Delete removing a `\` that escapes an emoji at a line's start (019's corpus inputs 237 and 238): where the `\` was. The released
    tree leaves the caret after the emoji (019's batch row on Fix Round 5's caret change), so this member is a behaviour change this
    plan makes, toward the caret rule the other members follow.
  - A caret inside an emoji element is moved out of it (research P1-9).
- **AC-2.7 Emoji per line (D-2, D-6; 019's AC-6.5 rewritten in its unit).** On every surface, the character ranges turned into emoji
  elements on each line equal the oracle helper's emoji spans over that line's text alone, under the surface's mask, and a code line
  holds none. An existing emoji element counts as its source text when its line is read.
  - Expected value: `discordOracle.ts` `nativeSurfaceParse` (the helper's emoji spans), called per line, live, in `pnpm test`. It
    imports nothing from the editor (axiom E).
  - Controls, hand-written literals under content's mask, carried from 019's AC-6.5: every emoji form of AC-2.12 on its own; each form
    in bold, inline code, a code block and a link label; the side-by-side and escape members (`😄:smile:`, `:smile:😄`, `😄😄`,
    `\*a😄`, `a\_b😄`), each with a mutant it reddens (019's F-43); each form in a link URL; each after a backslash; the newer emoji
    `🫩` (019's QAF-46); the url-variant mask members (019's QAF-24); and the 22 link members whose literals took the helper's values
    (019's batch row on AC-6.5's 22 members).
  - The divergence D-2 accepts, as a control: the two-line text whose line 1 is `` `a `` and whose line 2 is `` 🙂` `` gives an emoji
    element on line 2, where the preview draws code text (research P3-6). AN-5 states how many corpus inputs differ this way.
  - No other line changes (research P3-3; 019's D-28 inline-code members as controls). A backtick, or `\` before a leading backtick,
    typed or deleted on line 0, a middle line or the partner line of N `a🙂` lines whose last line ends in a backtick, changes no line
    but its own, at N of 5, 100, 200 and 1,000. Under D-2 these six members of 019 and its SL-30 positions leave the class "changes
    other lines" (D-28 of 019 is history; D-2 removes them from that class).
- **AC-2.8 One reading of "inside code".** For every line in the corpus and sized classes after every edit: the line holds code
  state exactly when the colouring styles it as code-block text, and a line with code state holds no emoji element. Which reading
  decides code state is AN-3's (the engine's `code_block` spans, or the fence count). If the engine's, the line's code state also
  equals the engine's code-block reading of the document text, which discharges handoff b8d8f875 on its 12 members.
  - Seen red against a mutant that takes code state from a second reader.
- **AC-2.9 Quote lines (D-3; 019's AC-6.7 re-run, with its F-42 cells and Shift+Enter).** In full mode, a line split, a paste and
  typing `> ` onto a carried marker save what this table says. The marker is hidden in the editor and stored beside the line's text, and
  the save writes it back (D-3). A **`> ` quote line** is a line whose saved text begins with `> ` and that is neither inside a `>>>`
  block nor inside a code fence opened on a line that is not itself a `> ` line.

  | The line split or pasted into is | Enter, or Shift+Enter (P-5), mid-line or at the end | A paste holding line breaks | Typing `> ` at the start of a line holding only a carried `> ` | Backspace at the start of the line's text |
  |---|---|---|---|---|
  | a `> ` quote line | the new line starts with a carried `> ` | saved exactly as pasted, no marker added | the typed `> ` replaces the carried marker, one `> ` saved | the line becomes plain, the whole marker dropped |
  | the opening line of a `>>>` block, or a line inside one | no marker carried | exactly as pasted | does not arise | on the opening line, the line becomes plain and the block ends; inside, a character is deleted |
  | a line inside a code fence opened on an unquoted line | no marker carried | exactly as pasted | does not arise | a character is deleted |
  | any other line | no marker carried | exactly as pasted | does not arise | a character is deleted |

  - A marker is carried from the split until the line's text next changes. A loaded or hand-typed `> ` is not carried. A second `> `
    typed after the replacing one is content, so `> > b` saves `> > b` (019's SL-16).
  - Ending a continued quote: Backspace at the start of the carried line's text removes the carried marker (`onKeyDown.ts`
    `normalizeBackspace`'s carried branch, read at `48eb60a`).
  - Select-all then Delete over a quote line: AN-6 sets this cell (OQ-6). UAT-1's form, `> pq`, then a paste of `> pq`, must not
    save `> > pq`.
  - Seen red by 019's five mutants (a carry that never fires; a carry applied to a paste; no typed `> ` taken in; NM-68, a carry that
    ignores `>>>`; NM-69, a carry that ignores the unquoted fence), on fixtures with a following line (`>>> a⏎> b⏎c`, `` ```⏎> x⏎y ``;
    019's QAF-42), and by a sixth: a carry on Enter only, which fails the Shift+Enter column.
  - Partial mode is outside the table: no quote or fence recognition, Enter and Shift+Enter refused.
  - Human-observable form: in the editor, `> a`, Enter, `b` draws `b` inside the quote in the preview, and a paste of `> a⏎b` draws `b`
    outside it. Walked on UAT's local build (019's B-9), and checkable in production after deploy.
- **AC-2.10 One keystroke's cost (019's AC-6.8, its count limb restated over the passes; D-1).**
  - **Count, in `pnpm test`.** The keystroke class: a character that completes no emoji and no fence, Backspace, Delete and Enter, at a
    line's start, middle and end (start and end on a one-character line), and Enter in the middle of a code line in a fence (019's
    NM-72 fixture). The text class: the sized texts plain, `> `, `>>>` (the keystroke on a line other than the first), the fenced quote,
    the many-unit text and `a🙂`. For each text, kind and position, the number of lines the passes re-decide, and the number of engine
    parses they run, are equal at 200 lines and at the top size (2,048; 1,000 for `a🙂`; 1,364 for the many-unit text), and each is at
    least 1.
  - Observed through pass-through `vi.mock`s at the module boundaries that re-decide a line and call the engine, never through a
    counter added to `src`. A positive control in the same run counts at least 1 on each boundary. The implementer names the boundaries.
  - Outside the count: a keystroke after which a line it did not edit has a different type, code state, stored marker or set of emoji
    elements (019's SL-22 and SL-23 property). Those are AC-2.11's.
  - Seen red against a mutant whose passes re-decide every line on every change (Discord's own passes walk every line, research P1-4;
    that is the mutant, not the target).
  - **Time, a timed case outside the standing suite.** A `*.bench.ts` under `__tests__/`, run by `vitest bench`. The median wall time
    of one keystroke over 50 keystrokes of the class is at most 16 ms on the `embedDescription` surface under node, at 200, 400, 1,000
    and 2,048 lines and on the 1,000-line `a🙂` text. Basis: one display frame at 60 Hz (16.7 ms). A reading is five rounds; the limb
    holds when the median of the five round medians is within 16 ms, and each round's load (one-minute load average) is recorded beside
    it (019's QAF-56, answered here). A miss fails by assertion with a non-zero exit, never by a run that idles to its timeout (019's
    CR-22). AN-7 records `48eb60a`'s readings beside it.
  - Human-observable form: typing in a 2,000-line embed description on UAT's local build shows no lag a person can see (019's B-10).
- **AC-2.11 Edits that change other lines settle in time (019's AC-6.9 cost limbs and work-per-line limb, re-based on `48eb60a`).**
  The class: the edits that change a line other than their own (opening or closing a fence on line 2 and on the closing delimiter of a
  fence that closes mid-text; making or unmaking `>>> ` on line 0; a paste of N lines into an empty editor; and, by effect, any member
  of the edit class after which another line changes).
  - **Work per line, in `pnpm test`.** For each listed member on the `a🙂` `embedDescription` texts and each paste member, the line
    re-decisions and engine parses at 1,000 lines are at most 10 times those at 200 (basis: work linear in the changed lines gives 5;
    work repeated per operation gives about 25, 019's CR-25). A floor: at 200 lines, at least N − 3 line re-decisions for a line-2
    fence keystroke and at least N for a paste, so a counter that misses lines fails (019's QAF-54).
  - **Growth, timed, outside the suite.** For each member other than the paste, the median at 2,048 lines is at most 20 times the
    median at 200 (019's CR-23 class).
  - **Ceiling, timed, outside the suite.** Each member's median at 200 and at the top size is at most `48eb60a`'s median on the same
    probe plus a quarter (019's SL-29 yardstick, now against a base that settles). The figures are AN-7's; they are written into this
    criterion by the revision that folds M1. A miss goes to steering with its figures and load before hand-off, and is not a fix-round
    failure on its own.
  - The paste clause of 019's headline is restated here: a paste is bound by the work-per-line count and the ceiling against
    `48eb60a` (019's QAF-53 (b)).
  - Human-observable form: on UAT's local build, opening and closing a code block near the top of a 2,000-line embed description, and
    typing `>` to make `>>> abc` at its top, show no console error, the next character lands at the caret, and a reload of the saved
    draft shows the keystroke (019's B-11).
- **AC-2.12 Emoji forms round trip (019's AC-6.1, AC-6.1b, AC-6.2, re-run under D-1).** Over every emoji form (a Unicode character, ZWJ,
  skin-tone, keycap, flag and tag sequences; VS-16 against text presentation; an emoji newer than the site's table; a typed `:name:`,
  `:🙂:`; custom `<:n:id>` and `<a:n:id>`; emoji in link labels and targets), the saved and copied text equals what was typed or pasted,
  and stored text loads and saves unchanged. Opening a box without saving writes nothing to the server (AC-6.1b's read, re-read at the
  tip over the `message.upsert` writers).
- **AC-2.13 The picker (019's AC-6.3; handoff 5b19c3e4 item 1).** A guild emoji picked from the picker into a content line, a code line
  and a quote line keeps every character around the cursor and inserts the emoji's text form. Walked by UAT (019's B-4) on a local build
  signed in as a test account that can use the test guild's emoji, provisioned as 019's AC-6.3 states (local Postgres, schema pushed,
  `Messages_id_seq` moved out of production's range before any save, `127.0.0.1:3000`, the test-account browser). Where sign-in cannot
  be completed, the limit quotes the attempt and handoff 5b19c3e4 item 1 stays its carrier.
- **AC-2.14 Colouring (019's AC-3.2 and AC-5.1 to AC-5.8, re-run under D-1; X-1).** The colouring's pure functions are unchanged; its glue reads the
  new line shape. AC-5.2 (split invariance) and AC-5.7 (one parse per run) are re-derived over the run AN-4 fixes (OQ-3). The expected
  values of AC-3.2 come from Discord's native box as 019 froze them, re-derived live by `pnpm test:discord`; if AN-4 changes the run,
  the revision that folds M1 names which frozen cases change and why.
- **AC-2.15 Curly quotes follow Discord's box (D-7; handoff c9255485).** The class: the four code points U+2018, U+2019, U+201C and
  U+201D, each typed, pasted, and loaded then edited on another character of its line and on another line, in full and partial mode.
  For every member, the saved text equals what AN-8 read Discord's box saving for that code point on that route, written as literals
  from AN-8's captures, never from the editor's output (axiom E). Each code point is its own member, so `‘`, `“` and `”` are exercised
  (019's CR-30).
  - Load and edit agree by AC-2.1, so a loaded line and the same text typed hold the same characters; a line the user did not edit is
    never rewritten by an edit elsewhere (P-6's `rebuildLines` caveat is not carried).
  - Seen red: if Discord's box straightens, against the swap mutant (019's QA W9: ‘ and “ swapped) and against a mutant that skips
    the load route; if it keeps every character, against the released tree's repair, which rewrites a typed `’`.
  - A route AN-8 could not read has no member here until he rules on it (D-7's "if able"); M2 does not close AC-2.15 while one is open.
  - Human-observable form: typing `it’s` on UAT's local build saves what Discord's box saved in AN-8, read in the JSON view.
- **AC-2.16 No leftover after a type-back (handoff ffab0db5 case 2, if AN-6 places it in the editor; OQ-7).** After any sequence of
  edits that returns the content to its loaded text, the value `onChange` last hands the message equals the loaded text, and the
  message data equals the saved data under `typedDeepEqual`.
- **AC-2.17 Confinement (X-1, X-2, X-3).** Over the tree, against `48eb60a`: every changed path is under `src/components/SlateEditor/**` or is
  `src/@types/slate.d.ts`. Read by `git -C website diff --name-only 48eb60a <tip>` over the whole tree, not over a list; any other path
  is a re-scope through steering. The two helpers P-4 names keep their paths, their exports `EMOJI_SURFACES` and `emojiInputs`, and their
  data, by blob identity (`git rev-parse 48eb60a:<path>` against `git rev-parse <tip>:<path>`), and
  `discordEmojiSpans.frozen-literals.test.ts` passes. The props type of `index.tsx`'s default export is unchanged, so the mounts and the
  four mocks need no edit.
- **AC-2.18 Lint (handoff 67001740).** `eslint`, with the repo's config, reports no severity-2 message on any production file under
  `src/components/SlateEditor/` at the tip. The behaviour each of the eight errors' sites carried is kept, shown by the tests above.
- **AC-2.19 The engine not yet loaded.** Lines built while the engine's wasm is loading equal, once it is ready, what a fresh load
  builds, without a user keystroke. AN-6 reads the released behaviour per mount; this criterion's member set follows from it.
- **AC-2.20 Retired tests.** Every test file M2 deletes is in the Test Conventions' "Superseded implementation" class, with the test
  that covers the current implementation named and seen red under a mutation (Axiom A). No base-red hold-out list (`BASE_RED`,
  `holdsEmoji`) is in `src` at the tip (019's CR-7). The swallowed error in
  `SlateEditor.fence-and-quote-keystrokes-reach-the-message.test.tsx` (`await settle().catch(() => undefined)`, 019's CR-24) is
  removed.
- **AC-2.21 The build.** `next build` exits 0 in an export of the tip with its own install, with the editor rendered on the server
  (`ssr: true`), and the typecheck (`pnpm run typecheck`, both programs) exits 0.
- **AC-2.22 `simple-markdown` stays out (019's AC-6.6, one read).** At the tip no module outside `node_modules` and `.next` imports it,
  read by 019's module-graph instrument.

**Stops for this milestone** (the retrospective's seeds, handoff `slate-editor-rebuild-retrospective-019-seeds-2026-11-25.md`):
- **Class-recurrence stop.** If a fix round is rejected on a member of the same defect class as the round before it (for example
  Slate's iteration error on a different keystroke), the next round does not start until the architect has given a design read on
  whether the design generates the class, and steering has put "extend or redesign" to him.
- **Probe-first literals.** A criterion literal that depends on Slate's internal behaviour (operations per keystroke, dirty paths,
  iterations) is set from a probe on the mounted code path, recorded under `verification/020/planning/`, or the limb is written as a
  property. Every count limb above is a cross-size equality, a ratio with a stated basis, or a floor tied to N; none is a per-kind
  literal.
- **Walk scripts reused.** QA Phase 1 and UAT start from 019's scripts (`verification/019/qa/phase1-rev21/walk/run-K*.js`,
  `verification/019/qa/phase1-rev24/walk/`, M6's `walk/run-paste.js`, `run-drag.js` and `fix/browser/gt-caret-walk.js`, UAT's
  `walk/b1-firefox.js`), through the record's pinned browser runner if one exists by then, with `tools/uat-local-stack.sh`.

**Re-derivation gate.** M2 changes product behaviour (D-2's emoji, AC-2.6's escape caret, AC-2.15 under D-7). When it ships on the
chain branch, M3 is marked `PREMISE-STALE` until re-argued.

**Rollback.** Before release: revert M2's commits on the chain branch (`git -C /usr/local/bin/hooks/website revert --no-edit
<first>^..<last>`), by the implementer. After release: M3's rollback.

### M3 — Release

- Name what the deploy moves: website `master` from `48eb60a` to the chain tip; Vercel deploys it to production.
- The tip-moving housekeeping (any record or comment sweep) lands in one commit before QA Phase 3.
- QA runs `pnpm test:discord` at Phase 2 and Phase 3, under the workspace `CLAUDE.md` table for a chain touching the region.
- Record updates, proposed in this chain and landed by their owners: A-11's restatement or retirement (the architect); the Problem
  Area rows named in Header notes (the architect's closing pass).
- **Post-deploy observable.** On production hooks.gg, as the test account in the test-account browser, compose without saving an
  embed description of 200 `a🙂` lines whose last line ends in a backtick and type a backtick at the end of the first line: no console
  error, and the JSON view holds the backtick. QA registers it; its instrument is the test-account browser, read once before
  registration on any page that already logs to the console. It distinguishes the rebuild from a regression of 019's D-28 class.
- **Rollback.** Revert the release push: `git -C /usr/local/bin/hooks/website revert --no-edit 48eb60a..<tip>` on `master`, then a
  push, by devops on his approval (a production push). The rebuild changes no stored representation (emoji stay saved as typed, the
  quote marker as stored), so a revert returns 019's editor and leaves every saved message readable by it, with one possible
  exception: if AN-8 finds Discord's box straightens curly quotes on load (D-7), messages the rebuild re-saved hold straight quotes
  where they held curly ones, and a revert does not restore them.

## Testing Strategy

The standard is the workspace `CLAUDE.md` "Test Conventions (`website`)", canonical in `agent-output/CLAUDE.md`. Test work binds
to it: placement under `__tests__/` with the positive name form and no ID token; helpers under
`src/components/SlateEditor/__tests__/helpers/`; DOM tests mount with `createRoot` and `act`; Axioms A to E; the class table for
every retired file.

- **Expected test types.** Pure-logic tests of the passes and the builder (`node`); mounted-editor tests through `onChange` for the
  write, caret, round-trip and edit-class properties (`dom`); the timed bench outside `pnpm test`; the Discord comparisons in
  `discord-dom` under `pnpm test:discord`.
- **Critical scenarios.** The edit class over the sized texts at 200 and the top size; the fence, `>>>` and inline-code members of
  019's class; the unclean-fence and B1 texts; undo and redo of each; the quote table; per-line emoji with its divergence control;
  engine-not-ready loads.
- **Commands.** `pnpm test` (offline, projects `node` and `dom`), green under `unshare -rn` with loopback up, with its exit code
  recorded beside the counters; `pnpm test:discord` at QA Phase 2 and Phase 3; `pnpm run typecheck`; eslint over the directory;
  `next build` in an export. Every run in an export, never in the shared tree, until the chain branch is cut.
- **Hosts.** One host, this box. The browser walks use the test-account browser (`discord-test-browser` skill), which QA and UAT
  have. UAT's local build follows the workspace `CLAUDE.md` "Local builds of `website`" steps before any save, and records the id
  range the walk wrote.
- **Probe against post-landing gate.** AN-7's base readings and the analysis questions need no landed tree, so they run in M1. The
  timed limbs (AC-2.10, AC-2.11) need the tip, so they run at the fix round and QA Phase 2.
- **Walks.** UAT re-walks 019's B-4, B-9, B-10 and B-11, and 019's SL-15 walk list, from 019's scripts (the seeds), plus the
  Shift+Enter column and UAT-1's cell.

## Validation

- `release-move.js` dry run and report at `48eb60a` (Header notes; run this pass).
- `pnpm test` exit 0 at `48eb60a` is carried from QA's release-tip record `qa/closed/website-48eb60a-release-tip-qa.md` (2026-11-25);
  this pass ran nothing in the website tree (the common brief bars it). QA Phase 1 re-runs it in an export.
- eslint at `48eb60a` over `src/components/SlateEditor/index.tsx`: 8 errors, carried from the same record (handoff 67001740's
  2026-11-25T17:43 row). Red before the chain opens, and in scope (AC-2.18).

## Risks

- **RK-1. The passes design meets a crash class 019 did not.** The proof of concept has no React, no history and a one-character
  emoji test (research Appendix B). Falsifier: any member of the edit class raising an error on the mounted editor (AC-2.4).
  Class-recurrence stop applies.
- **RK-2. The worst keystroke stays expensive.** While emoji are elements, a keystroke that changes a thousand lines costs thousands
  of operations in any Slate design (research P3-4: 672 ms headless at 1,000 `a🙂` lines). Falsifier: AN-7's reading against
  `48eb60a`'s; AC-2.11's ceiling. A miss goes to him through steering before code.
- **RK-3. The stored quote marker keeps part of 019's C4 bug family** (D-3's option text says so). Falsifier: AC-2.9's table and the
  round trip.
- **RK-4. What node cannot drive.** IME composition, the browser's native input path and real-browser cost are walked only. Falsifier:
  UAT's walks; a user report, recorded on handoff `slate-formatting-unwalked-browser-behaviour-2026-11-25.md` (612ecc22), which stays the
  report carrier.
- **RK-5. Undo under passes.** `slate-history` may undo a pass's operations as separate entries, or leave lines unlike a fresh load
  (OQ-4). Falsifier: AN-1, then AC-2.2's undo members.
- **RK-6. The counts are the planner's.** The sizing's file counts come from a grep predicate, not a read of each file (common brief
  hazard 1), and P-4 shows one file it misplaced. Falsifier: AC-2.17 and AC-2.20, which read every changed and deleted path.

## Exclusions

| ID | Exclusion | Reason | Carrier |
|---|---|---|---|
| X-1 | The preview, the engine, the adapter and the oracle under `src/utils/markdown/**`; `src/@types/jsdom.d.ts` | Scope statement (block 02:15Z); sizing OQ-4: untouched by the rebuild | Stated limit; an edit there is a re-scope |
| X-2 | project-utils and preview-image-generator | Scope statement: 0 hits on every predicate of the code sweep | Stated limit |
| X-3 | The other contenteditable surfaces (`components/ContentEditable.tsx`, `JsonModalBody.tsx`, `Mobile.tsx`'s focus-fix element) | Scope statement: none keeps a structure in normalisation | Stated limit |
| X-4 | Handoff 260045f1 (engine and oracle follow-ups), items 1 to 6 | Every item is on `src/utils/markdown/**` or `src/@types/jsdom.d.ts` (X-1) | `handoff/slate-formatting-engine-and-oracle-follow-ups-2026-11-25.md`, which stays open |
| X-5 | Plan 019's Planner batch rows on the preview, the engine, the oracle and their tests (§ Carried, group P) | Out of scope by X-1 | `handoff/formatting-preview-and-oracle-019-batch-rows-2026-11-26.md` (written this pass) |
| X-6 | Handoff ffab0db5 case 1 (an emptied embed author name), and handoff `bug-evaluation-fixes-unclosed-assumptions-2026-11-08` | Outside the editor (`EmbedAuthor.tsx`; `getFromUrl`, `/generate`, preview images, upload, sign-out) | Those handoffs, which stay open |
| X-7 | Handoff ffab0db5 case 2, if AN-6 finds its leftover outside the content the editor writes | Outside the editor | That handoff |
| X-8 | Discord's native path seen running (research G-1; 019's X-13) | The test account is on the older path | The optional owner step in M1; a stated limit if no account |
| X-9 | A Slate upgrade, and the two handoffs it would fire (`website-trpc-batch-size-and-deps-review-leftovers-2026-11-20`; `website-018-standing-risks-save-toast-and-lint-stack-2026-11-20` RK-5) | Not taken (OQ-5); `package.json` is out of scope unless taken | Those handoffs, unfired |
| X-10 | Handoff 612ecc22 items 1 (timestamp locale in the preview) and 5 (the native box) | Item 1 is the preview (X-1); item 5 is X-8 | That handoff, which stays the report carrier |
| X-11 | Handoff 5b19c3e4 item 2 (mobile IME) | Not drivable on this box | That handoff (an optional owner phone walk) |
| X-12 | Handoffs that matched the entry sweep and did not fire: `preview-fenced-code-block-test-hand-rolled-renderer-2026-11-24`, `slate-formatting-rollback-stored-emoji-read-2026-11-25`, `fix-desktop-draft-as-typed-residue-2026-11-21`, `hydrated-recent-ids-not-canonicalised-2026-11-21`, `mutant-equivalence-by-argument-unverified-2026-11-19`, `project-utils-consumers-outside-workspace-lose-prisma-kysely-2026-11-22`, `pusher-message-update-channels-are-public-2026-11-19`, `qa-014-bc7-closing-observation-and-test-inventory-2026-11-10`, `send-check-validity-excluded-toast-and-file-upload-2026-11-11`, `statbot-api-key-env-schema-2026-11-21`, `website-leftovers-outside-the-formatting-region-2026-11-25` | Each trigger names a file, event or effort this chain does not reach (`verification/020/planning/entry/handoff-matches.md`). `qa-014-bc7` fires on "the next website test effort"; this is an editor effort | Those handoffs |

## Fired handoffs (entry disposition)

| Handoff | Disposition |
|---|---|
| `slate-code-line-emoji-load-normaliser-disagree-2026-11-25` (b8d8f875) | In scope: AC-2.1, AC-2.2 (its 12 members) and AC-2.8. Discharged at release if AN-3 takes the engine's reading; otherwise its fence-count limb stays open on it. |
| `slate-smart-quote-repair-untested-2026-11-24` (c9255485) | In scope: AC-2.15, under D-7 after AN-8. |
| `slateeditor-index-preexisting-react-hooks-lint-errors-2026-11-24` (67001740) | In scope: AC-2.18. |
| `fix-emoji-pretransform-widths-picker-guild-emoji-ime-2026-11-23` (5b19c3e4) | Item 1 in scope (AC-2.13, a signed-in walk). Item 2: X-11. |
| `slate-editor-rebuild-retrospective-019-seeds-2026-11-25` | In scope: the three seeds are M2's Stops. Discharged by this revision. |
| `slate-formatting-unwalked-browser-behaviour-2026-11-25` (612ecc22) | Item 2 (Shift+Enter) in scope: AC-2.9. Item 3 (colouring cost in Chrome) in scope: AC-2.10's walk. Item 4 (an unsettled emoji after an unclean fence) in scope: AC-2.2. Items 1 and 5: X-10. It stays the report carrier. |
| `slate-formatting-engine-and-oracle-follow-ups-2026-11-25` (260045f1) | X-4. |
| `typed-back-edit-leaves-saved-message-draft-2026-11-21` (ffab0db5) | Case 2: AN-6, then AC-2.16 or X-7. Case 1: X-6. |
| `bug-evaluation-fixes-unclosed-assumptions-2026-11-08` | X-6. |

## Carried from the sizing and plan 019

This plan cites `planning/closed/slate-editor-rebuild-sizing-2026-11-25.md`, whose Status-Detail said the plan that cites it closes
it; this pass closed it Superseded (its row R-6).

- **F-63.** The register quotes the ledger blocks' words (D-1 to D-3), not the rulings' paraphrase.
- **F-64.** The rollback sentence for stored emoji holds for the rebuild too: it does not change how emoji are saved (M3).
- **F-65.** Plan 019's Planner batch was read row by row at revision 26's text, not counted. Every row whose disposition records no
  discharge, or a partial one, is dispositioned below by group.
- **UAT-1 (LOW, pre_existing).** "In the content editor, Ctrl+A then Delete over `> pq` leaves an empty quote line. The message's
  content saves as `> `, not empty. Pasting `> pq` into that line then saves `> > pq`. A Backspace removes the quote." (UAT document's
  words, quoted from the sizing.) In scope: AC-2.9's select-all cell (OQ-6) and AC-2.2's select-all members.

Plan 019's batch, by group (row names as 019 gives them):
- **Group E, editor rows folded into this plan's criteria:** AC-6.5's 22 members (AC-2.7); QAF-42 (AC-2.9); F-43 SL-17 (AC-2.7);
  CF-22 and CF-23 (design guidance to the implementer and the architect; AC-2.9 decides, P-5 adds Shift+Enter); F-42 SL-16 (AC-2.9's
  cells); CF-21 (M2 Mirrors: live, not frozen); F-49 and QAF-45 SL-22, F-50 SL-23 and the SL-23 observation (AC-2.10's outside-the-count
  property); CF-28 (AC-2.10's many-unit text); F-46 (2) (AC-2.11 by effect); F-47 SL-20 (the bench's home); CF-29, F-51 SL-24 and F-54
  SL-27 (growth probes); QAF-46 (AC-2.7); QAF-48 and Fix Round 3 Outstanding 1 (AC-2.2's members); AC-3.3's count and the knob
  (AC-2.3); CR-22 (AC-2.10's red mode); CR-24 (AC-2.20); F-53 SL-26 (the edit class by effect); QAF-53 (b) (AC-2.11); F-57 SL-29 and
  the 20:58Z yardstick (AC-2.11's ceiling against `48eb60a`); QAF-54 (AC-2.11's floor); F-58 (`>>>` over `a🙂` lines in AC-2.11's
  class); CR-26's 246 shared failures (AC-2.2); Fix Round 4 Outstanding 5, `empty` (AC-2.2); Fix Round 5's caret change and inputs 237
  and 238 (AC-2.6); CR-28's off-selection and drag routes and CR-31 (the edit class); CR-30 (AC-2.15); Fix Round 5 Outstanding 5's
  engine-not-ready conjuncts (AC-2.19) and code-line skip (AC-2.8); QAF-56 (AC-2.10's five rounds); F-62 (the class by effect); CR-7
  (AC-2.20); CF-32 (design guidance: key settled state on line objects; one drain for a paste).
- **Group R, retired with the mechanism they describe** (no carrier owed): AC-6.5 "Which text it hands the engine" (per-line lift);
  CF-24 (the oracle helper is out of scope, X-1); CF-25, CF-27, CF-30, CF-31, CF-33's admitted reading, CF-34, CF-35, R-111's
  sub-limb (no `normalizeNode` upkeep and no suppression); D-28's six members and SL-30 as members of "changes other lines" (controls
  in AC-2.7 under D-2).
- **Group P, preview, engine and oracle rows, out of scope (X-5):** QAF-27; CF-16; CF-17; F-34 SL-11; the custom emoji `alt` row; the
  large emoji row; CF-20 and F-38 SL-12; M4 Outstanding 0a (e), (g) and (h); QAF-37; CR-17; CR-16; CR-15's Risks line; CR-12; CR-14;
  the critique cycle 3 assumption on `dayjs.locale()`; AN-8 limb 5's RK-2 text; QAF-47 (its own handoff); CR-21 (`emoji-regex`, the
  next change that owns the lockfile). Their text is copied into the X-5 handoff.
- **Discharged in 019** (no clause open): every other row, by its own disposition cell.

## Planner batch

| Item | Source row | Disposition |
|---|---|---|
| (none yet) | | |

## Version Management

The website `package.json` carries no `version` field, so no version or CHANGELOG milestone is written. Devops names what the deploy
moves.
