---
UUID: 02ccb159
Status: Open
Status-Detail: "The walk harness's relay of a Discord webhook write was verified only against a loopback stand-in. Owed: the first live write walk reads its result.json relay fields and the site's own result for each write it sends. Blocks nothing released."
Owning-Stage: steering (the hooks record's steering thread, which scopes the first live write walk)
Review-Trigger: when a step file under tools/walk-harness/steps/ first makes a write on production hooks.gg or sends to a test-server webhook, or when a hooks steering thread scopes such a walk, whichever comes first
---

# Handoff — the first live write walk checks the harness's Discord relay

## What is seeded

Since the record's `master` at `f4dbd512`, `tools/walk-harness/walk-harness.js` sends every request the browser makes to a Discord host
itself. It sends a webhook execute, edit or delete only when a GET of that webhook, made just before, shows the agents' test server's
guild. It then hands the answer back to the page through `Fetch.fulfillRequest`, dropping `Set-Cookie` and framing headers. Every run
before the release answered these sends from a loopback stand-in, never from Discord.

Owed at the trigger, by the stage that runs the first live write walk (a step that saves, deletes or sends on production hooks.gg
as a test account, under his standing ruling):
1. For each write the walk sends to a test-server webhook, read `result.json`'s `relay` field and the status the harness recorded.
   The falsity signature is a `relay: "failed: …"` entry, an unexpected status, or the site reporting a failed Send while the harness
   counted the write as sent.
2. Read the same walk's `writes.unseen` (expected empty) and its stop reason, which bear on code review's assumption that Chrome's own
   traffic on a real profile is not counted unseen.
3. If the relay misbehaves, carry it as a defect of `walk-harness.js`'s `relay` inside `runWalk`. If it does not, close this handoff
   Addressed, citing the walk's `result.json`.

## Evidence

- `qa/closed/walk-harness-production-writes-qa.md`, "Assumption Not Checked" (Phase 2 at `07781013`): the relay was not exercised
  against a real Discord webhook; the line that writes the field is `entry.relay = …` in `relay` inside `runWalk`.
- `steering/walk-harness-production-writes-rulings.md`, block 2026-11-29T08:35:07Z, Exclusions: making `access-two-account.js` create
  and delete its own message on production is a new walk, its own scoping.

## Origin

Fixer chain `walk-harness-production-writes`: QA Phase 2's Assumption Not Checked, carried here at the chain's closure by
`steering-hooks-cleanup`.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-29T16:12 | steering-hooks-cleanup | Opened at the chain's closure from QA Phase 2's Assumption Not Checked; Owning-Stage steering. |
