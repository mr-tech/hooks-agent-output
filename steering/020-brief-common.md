# Brief, common part — the editor rebuild (the website's Slate layer on Discord's model)

From `steering-hooks-new`, written 2026-11-26T02:2xZ at the determination. Every brief of this chain names this file second, after its
`Duties negated:` line, and adds only what is its stage's own. Written as `steering/slate-editor-rebuild-brief-common.md`; renamed
`steering/020-brief-common.md` once the planner minted ID 020 (agent-output `a99c8e01`). Rulings for this chain:
`steering/020-rulings.md` (first written as `slate-editor-rebuild-rulings.md`). The tmux category stays `slate-editor-rebuild` for the
whole chain. Session aliases: `steering-hooks-new` → `steering-020`; `planner-hooks-new` → `planner-hooks-020`.

## His word, the determination, the stage set

- His word opening the chain: "the hooks slate rewrite" — rulings block "2026-11-26T02:12Z" (relayed by `steering-coordinator`).
- Scoping determination (property, shape, scope statement, exclusions, fired handoffs, what the sweep did not cover): rulings block
  "2026-11-26T02:15Z — scoping determination". It governs where this file paraphrases.
- His answers binding the rebuild, by selection (`steering/fixer-queue-2026-11-21-rulings.md` block 2026-11-25T15:25Z; ledger
  `steering/selection-ledger/2026-11-25.md`, block "2026-11-25T15:25Z — steering-hooks-fixer", option text agent-authored): emoji
  "Agent: per line, like Discord (Recommended)"; quote marker "Agent: hidden, like Discord (Recommended)". Block 15:28Z, his words:
  "019 will not carry the new work."
- His answer to the curly-quote question (OQ-2), typed 2026-11-26T02:31Z in place of an option: "In all cases, do what Discord does, if
  able." (`steering/020-rulings.md`, block "2026-11-26T02:31Z"; plan D-7). Steering reads it as reaching this chain's other behaviour
  questions; that reading is this thread's, not his ruling, and a question it would decide goes to him with his words quoted.
- Stage set, quoted from block 02:15Z: "planner (mints the ID) → critic (first pass at xhigh; V-124 for narrow re-reads) → architect
  conformance → QA Phase 1 → an analysis milestone before code (the analyst, commissioned by the plan) → implementer (V-123: Opus at
  high) → code-reviewer → QA Phase 2 → UAT → devops for website `master` (Stage 1; Stage 2 on his release approval) with QA Phase 3 on
  the tip → retrospective at close-out, with the test-case scoring beside it." No security stage (the block says why).
- End step: website `master`, which Vercel deploys to production. No beta. His word is needed for the push; devops asks for it in its
  own session.
- The carrier until the plan cites it: `planning/slate-editor-rebuild-sizing-2026-11-25.md` (Active).

Repositories: `/usr/local/bin/hooks/website` (the change), `/usr/local/bin/hooks/agent-output` (the record). `/usr/local/bin/hooks` is
not a repository: use `git -C <repo>` on every call.
- The website tree is on the chain branch `chain/020-slate-editor-rebuild`, cut by steering from `48eb60a` (`origin/master`) at
  2026-11-26T13:46:37Z on the coordinator's go (statbot record `steering/coordinator-rulings.md`, block 13:45:46Z). 020 holds the tree
  until its release. The one untracked `.playwright-mcp/` was carried across.
- Source commits there are the implementer's. Other stages read the tree and run nothing in it that writes. A stage that needs a build
  or a run of its own uses an isolated export with its own install, under a cap.

## Standing prohibitions relied on (quoted whole)

From `/usr/local/bin/hooks/agent-output/CLAUDE.md`, "Local builds of `website` — before the first save":

> A locally served build publishes its save event to the Pusher app named in `website/.env.local`, on the channel
> `message-update-<message id>`, and a fresh local database numbers messages from 1. Whether that Pusher app is production's is not
> established on this box, so treat it as production's: a local save on a low id can raise "Message Update Detected" for a real user
> editing the production message with the same id.
>
> **Before any save on a local build, move the local message ids out of production's range**:
>
> ```sql
> ALTER SEQUENCE "Messages_id_seq" RESTART WITH 900000000000001;
> ```
>
> Run it after the schema is pushed and before the first save, and record in the stage document the id range the walk wrote. A local
> database that already holds low-numbered messages is recreated, not reused. `.env.local` holds credentials: read key names, hosts and
> ports only, never a value.

From `/home/dev/.claude/CLAUDE.md`, "Outbound messages":

> **Use the channels I've provided, fully and without asking.** The Discord test server (guild `1566742402180456559`) is the agents'
> own: type, send, run commands and change it as a test needs, as a test account or the test bot. A webhook or channel I hand over for a
> tool — the watchdog, the challenge alerts — is used for its stated purpose. Each place I add is used the same way.
>
> **A message that reaches a real person is mine to send.** Customers, users, staff and the public — any other Discord server, a DM,
> modmail, a support thread, a forum, email, a ticket reply — get nothing from an agent. Where work ends in "and then tell X", the
> deliverable is the message and who it is for, and I send it. When I want an agent sending somewhere new, I'll say so; it is not a
> question to put to me.

His standing ruling on test accounts, `/usr/local/bin/hooks/agent-output/steering/015-rulings.md`, block "2026-11-08T22:36Z" (line 427),
his words: "yes, test accounts can sign in live. they can write to the database without asking as long as it's not customer's data".

Screenshots and captured media stay untracked: `/usr/local/bin/hooks/agent-output/steering/017-rulings.md`, block "2026-11-19T09:01Z —
his answers: fix right after 017; screenshots left out (selection)" (line 976).

Test Conventions: `/usr/local/bin/hooks/agent-output/CLAUDE.md`, "Test Conventions (`website`)" — this chain touches the formatting region,
so QA runs `pnpm test:discord` at Phase 2 and Phase 3 under its table.

## Architecture

- Evergreen record: `/usr/local/bin/hooks/agent-output/architecture/system-architecture.md`, Problem Areas "The editor reads
  highlight.js's private emitter tree" and "Slate block structure is recognised by hand regexes, not from a lossless parse".
- Per-repo record: `/usr/local/bin/hooks/agent-output/architecture/website.md`, A-11 (agent-designed: editor behaviour added by
  wrapping editor methods in `withNormalizeNode`; per-line state as optional `CustomElement` fields in `src/@types/slate.d.ts`). The
  rebuild supersedes its mechanism; its "Consequence a change must carry" is the architect's to carry or retire.

## Hazard-bearing analysis (each a candidate to re-derive)

1. **The sizing's counts are the planner's** (865 replaced, 459 adapted, 234 kept; 25 of 42 test files), by a grep predicate, not
   a read of each file, and not re-counted by steering. The research's 12 structure-field files against the sizing's 17 are
   unreconciled.
2. **The proof of concept is not the product.** Research Appendix B runs the passes in 143 lines with no React, no `slate-history` and
   a one-character emoji test; P3-2 (no cap throw under passes) and P3-4 (672 ms opening a fence over 1,000 `a🙂` lines) are single
   headless readings. Undo under passes (G-3) is unread.
3. **The class that drove 019 M6** — Slate's "Could not completely normalize the editor after 126 iterations" throw — was rejected in
   four consecutive code-review rounds (`handoff/slate-editor-rebuild-retrospective-019-seeds-2026-11-25.md`, seed 1). Seed 2:
   literals that depend on Slate internals are set from a probe on the mounted code path, or written as properties.
4. **Name collisions outside the region** (`verification/slate-editor-rebuild/scoping/code-sweep.md`, sweep 2 `[out]` rows):
   `codeFence`/`codeBlock` in `src/utils/markdown/engine.ts`, `blockQuote`/`codeBlock` CSS classes in `src/app/_styles/markdown.scss`,
   `codeBlock` in `eslint.config.mjs` and `preview.tsx`, and the markdown tests' frozen data. A rename inside the editor must not reach them.
5. **The editor's mounts**: `DiscordContentEditor/Desktop.tsx` and `Mobile.tsx` through `components/dynamics/SlateEditor.tsx`
   (`next/dynamic`, `ssr: true`), and the edit page's preload `void import('~/components/SlateEditor')`. Two tests outside the directory
   mock the module path (sweep 3).
6. **`.env.local` changes over time.** Never infer what its `DATABASE_URL` points at; a run that stands up a service sets it explicitly
   (hooks memory `hazards.md`, corrected 2026-11-20).
7. **The Vercel build** is what the release exercises, and no sweep read it.
8. **Slate 0.123.0 against 0.147.4** (research G-10): an upgrade edits `package.json`, which fires two further handoffs (the
   determination names them).

## What this brief did not check

- The research's and the sizing's measurements (none re-run).
- Slate's changelog between 0.123 and 0.147.4.
- Whether 019's walk scripts (seed 3) still run against the released tree.
- The Vercel project's build settings.
