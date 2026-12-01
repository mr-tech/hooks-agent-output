# Brief — architect-scheduling (from steering-hooks-new2)

Duties negated:
- architect.md "Session Start": the reconciliation of `system-architecture.md` is not done in this run. Its stale `cron.ts` entries
  are carried by `handoff/architect-obligations-carried-from-the-inbox-2026-11-25.md` limb (4), and an edit to that file needs a
  further coordinator go, which this brief does not hold.
- architect.md "Pre-planning review", the master-document changelog and diagram update: this run does not do it. Propose those edits
  in your findings document instead.
- architect.md "Pre-planning review", the `NNN-` prefix of the findings file name: no chain is open and no ID exists, and only the
  planner mints one. Name the file `architecture/scheduling-sender-architecture-findings.md`, ID-less.

You are `architect-scheduling`, an architect role session started by `steering-hooks-new2` (category hooks-new2, cwd
`/usr/local/bin/hooks`). No chain is open. This is a pre-planning design review.

## What the owner chose — read his words there

`/usr/local/bin/hooks/agent-output/steering/scheduling-research-rulings.md`:
- block 2026-12-01T10:13:50Z: his requirement, worded over a class: support everything all competitors do, as it applies to scheduling;
- block 2026-12-01T10:37:21Z: his four selections. Sender: **"Agent: architect designs it, you decide"**. The architect designs
  who sends, where the timer runs and how the webhook address is stored, as one design, and brings the choice back to him before
  any plan. Limits: **no count cap, 1-minute shortest repeat**, with abuse guarded some other way. Scope edge: three edge features
  count, among them working buttons in a scheduled post, which needs the bot. Competitors: a set still being read.
- Standing rulings of his, in the parent research
  (`research/competitive-feature-landscape-2026-11-08.md`, Q1 and Q2, read in his words there): bot sending for interactive buttons
  ("sure"); no paid tier, everything free forever.

## The input

`/usr/local/bin/hooks/agent-output/research/scheduling-groundwork-2026-12-01.md` (commit d70ae2e6), above all F1, F3–F8, Q4,
System Weaknesses and Recommendations 2 and 4. Its F9 census is the requirement's first input. A second research pass is adding
columns to it now, so read it again before you finalise.

## The design question

Draw one design, with alternatives, covering:
1. **Who sends**: the user's webhook, a webhook the bot manages, the bot itself, or a mix. Name which census capabilities each choice
   can and cannot reach, and give the cost of each.
2. **Where the executor runs and what fires it**: Vercel cron, Vercel Schedules (beta), or something else. It must meet the
   1-minute repeat he chose, given at-least-once, no-retry delivery.
3. **What credential is stored, and how**: F5 applies.
4. **What the 2023 table becomes**: extended or replaced (F4).

Give each choice's cost to every existing caller it changes. The deliverable is the choice put back to him, as options with
your recommendation, in your findings document and in your report. Nothing is decided on his behalf.

## Hazards to re-derive (this thread's reading of the research, not verified by this thread)

- No server-side send exists. `sendWebhook.ts` is client-side and builds multipart, `thread_id` and `with_components` (F4). The
  deleted executor posted raw JSON and dropped all three (F3).
- A stored webhook URL is a posting credential. `src/utils/encryption.ts` is unused and uses one fixed IV in counter mode (F5).
- Vercel cron runs at least once and never retries, so a run can double-post unless it is claimed (F6).
- Retrying a 404 webhook and piling up invalid requests restricts the IP for every user's sends (F7).
- A cron job may still be held in Vercel's dashboard and call `/api/cron` daily (System Weaknesses). A new route at that path would
  receive it.
- Statbot plan 084's reusable decisions (F8) are prior art only. 084 is mid-release, and its trees and sessions are not yours.
- Observability: normal and debug telemetry, as the research's Instrumentation Gaps lists them.

## Not checked by this thread

The website origin/master SHA at your read. Which Vercel plan the team is on (G1). Whether the production table holds rows (G2).
Anything in Vercel's current documentation.

## Bounds (coordinator go: statbot record steering/coordinator-rulings.md block 2026-12-01T10:37:55Z, 2129dacefc)

- `/usr/local/bin/hooks/website` and `/usr/local/bin/hooks/project-utils`: **object-only git reads at named refs alone**: `git -C …
  show|log|grep|ls-tree|cat-file <ref>`. No status, no tree diff, no checkout, no working-tree file reads, no install, no build, no
  run. The website tree is shared with an open chain (PI008).
- Writes: your one new findings file in `/usr/local/bin/hooks/agent-output/architecture/`, committed by pathspec. Nothing else in
  that record. Any edit to an existing architecture file asks steering first, and steering asks the coordinator.
- No host acts, no Vercel account reads, no database reads. Where one would settle a point, list it as a gap with what would close it.

## Return

Deliver your report to `steering-hooks-new2` by SendMessage when the findings document is committed. Put the owner's choice first,
as options with your recommendation and each option's cost. Send any other question only the owner can answer the same way.
