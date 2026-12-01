# Brief — researcher-scheduling (from steering-hooks-new2)

Duties negated: none.

You are `researcher-scheduling`, a researcher role session started by `steering-hooks-new2` (category hooks-new2, cwd
`/usr/local/bin/hooks`). No chain is open and no ID exists; your document is ID-less (researcher.md).

## The question — the owner's words, verbatim (2026-12-01, about 10:08Z, in steering-hooks-new2's pane)

> I want to add scheduling to the product. Run a researcher to do some initial groundwork on what that entails, and who else may
> have such a thing. I know of at least one service that does https://message.style/app/editor/new

"The product" is Hooks.gg, the `website` repository in this workspace (this thread's reading, from the workspace CLAUDE.md; state
it as such in your Question section). Two limbs, both in scope: (1) what adding scheduling to Hooks.gg entails; (2) who else offers
scheduling, and how. Nothing he said narrows "scheduling" to one-off or recurring sends, so treat both as in scope, and put any
narrowing to him as an Open Question instead of deciding it.

## Start from what is already on record — read, re-verify, do not repeat

- `/usr/local/bin/hooks/agent-output/research/competitive-feature-landscape-2026-11-08.md` (Active). It already scores scheduling:
  rows S1 (one-off), S2 (recurring) and S26 (auto-publish), the `ScheduledMessages` / `src/pages/api/cron.ts` / `vercel.json` row
  (executor exists, no writer, daily cron), the competitor table and the Embed Generator changelog rows (timezone 2026-09-25,
  scheduling overhaul 2026-10-08, auto-publish 2026-10-26). Embed Generator **is** message.style. That document is read only, never
  edited; it is the likely `Parent` of yours. Its claims are three weeks old, made at website `7ce866b`. Re-derive each one you rely
  on at the current ref and say which still hold.
- Prior art in the estate: Statbot's chain 084, scheduled posting (`/usr/local/bin/statbot/agent-output/planning/closed/084-scheduled-posting.md`,
  about 1 MB; the coordinator reports 084 mid-release at 10:09Z, so its trees, refs and sessions are 084's and untouched by you; read the value statement, architecture and the decisions that bear on a scheduler, not the whole file). Whether
  anything there (a scheduler service, a pattern, a lesson) is reusable for Hooks.gg is a finding for you to make or rule out. That
  record is read only.

## Read

- Roadmap and architecture, per your definition: `/usr/local/bin/hooks/agent-output/architecture/system-architecture.md`,
  `architecture/website.md`; `roadmap/` holds no roadmap (only `.gitkeep`, read by ls). Record that absence in one line only, and
  raise nothing about it.
- **The `website` tree: object-only git reads at `origin/master` alone** — `git -C /usr/local/bin/hooks/website show|ls-tree|grep|log
  origin/master …`. No `git status`, no tree diff, no checkout, no reads of working-tree files, no install, no build, no runs. That
  tree is shared with an open chain (PI008), and this read form is what the coordinator's go allows. Name the SHA you read at.
  `.env*` files are never read; read key names only where a config read is unavoidable.
- The web: competitors' public pages, docs, changelogs and source (clones go in your scratchpad, not in any workspace tree), plus
  hosting-platform docs that bound a scheduler (e.g. Vercel's cron limits per plan, which `vercel.json` depends on).
- message.style itself: the editor link he gave. Where looking behind its Discord login settles a point, use the
  `discord-test-browser` skill (the test account, never the owner's). Any schedule you create there targets only a channel on the
  agents' Discord test server (guild `1566742402180456559`), and you delete it before you finish, recording both acts.

## What "what that entails" should cover (this thread's guidance, not a checklist to fill)

What exists in `website` today, and what is missing for a user to create, see, edit and cancel a schedule; the executor's cadence,
and what hosting, plan tier or external scheduler a finer cadence would need; storage and secrecy of the webhook URL on a stored
row; timezones; one-off against recurring, and how competitors express recurrence; failure, retry and notification when a send fails
or a webhook is deleted; Discord rate limits at the scale a scheduler would reach; abuse limits; the owner's standing rulings in the
parent document (Q1 bot sending: "sure"; Q2 no paid tier, ever). For competitors: who offers scheduling, its shape, its limits, and
what users ask for (the parent's demand census may already answer this; re-use it with its scope stated).

## Not checked by this thread

The current `website` HEAD or origin/master SHA; whether `ScheduledMessages`, `cron.ts` or `vercel.json` still exist as described;
which Vercel plan Hooks.gg is on; whether message.style still offers scheduling, or offers it free; anything in the 084 plan.

## Output and return

One document in `/usr/local/bin/hooks/agent-output/research/` (researcher.md form), committed by pathspec under `~/.claude/CLAUDE.md`
§ Git. The hooks record is shared: commit only your own path. Your report is delivered to `steering-hooks-new2` by SendMessage at
run end; questions that only the owner can answer go there too, also by SendMessage, one message when you have them. Every other
question is yours to settle. You hold no gate and start no stage.
