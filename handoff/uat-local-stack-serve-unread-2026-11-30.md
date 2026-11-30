---
UUID: 85a7c987
Status: Open
Status-Detail: "Owed: B-1, the Discord sign-in walk against a serve'd build (post-deploy-observable, non-gating), and a read of serve on a website commit later than 4dcbf7d. Blocks nothing."
Owning-Stage: qa
Review-Trigger: "when tools/uat-local-stack.sh serve is next run for a stage walk, or when website src/env.mjs is next edited"
---

# Handoff: what `uat-local-stack.sh serve` has not been read doing

## What is seeded

`tools/uat-local-stack.sh serve <sha>` is released with the record's `master` (fixer chain `local-stack-extras`). Two things about it were
never read, and two limits are stated.

### 1. B-1: Discord sign-in against a `serve`d build

The chain's one blocking-condition register row, carried in full from `qa/closed/local-stack-extras-qa.md`.

| Field | Content |
|---|---|
| ID | B-1 |
| Class | post-deploy-observable. The record push changes nothing this reads. |
| Condition | Discord sign-in completes against a `serve`d build at `http://127.0.0.1:3000` with the five passed keys (`NEXT_PUBLIC_DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET`, `NEXTAUTH_SECRET`, `DISCORD_URL`, `DISCORD_BOT_TOKEN`). It settles the code review's Assumption Not Checked. It has no acceptance criterion: the owner's selection left sign-in "may work; that isn't checked" (`steering/local-stack-extras-rulings.md`, block 2026-11-29T23:26:31Z). |
| Instrument | One browser sign-in after `tools/uat-local-stack.sh up` and `serve <website HEAD>`: `/api/auth/signin` → Discord consent → Authorize → `/api/auth/session`. QA drives it through the stage browser, on the kept profile signed in to Discord as the test account (`~/.claude/agent-skills/stage-procedures/agent-browser.md`, "An OAuth return" included). The OAuth consent is the test account's own, so the instrument can reach the branch. No fallback beyond the stage browser. |
| Earliest-decidable condition | The kept profile has no `SingletonLock` holder (the holder read in `agent-browser.md`), and the stack is up and served on `127.0.0.1:3000`. Any day or time. |
| Predicted value | `/api/auth/session` returns a `user` object. |
| What refutes it | A `redirect_uri` error on Discord's page, or a landing on `/api/auth/error`. One observation is enough. |
| Failure means | A walk that needs a signed-in user on a served build still sets up sign-in by hand, and `serve` gives it only the database and the build. |
| Deadline | None. No crontab line: this is a walk a stage drives when its event comes, not a timed read. |
| Never | Press Log out on a local build (workspace `CLAUDE.md`, "Local builds of `website`"). |

State at this write:
- Walk not done at 01:38-02:13Z and 02:28-02:34Z on 2026-11-30, cause "browser held by another session".
- NextAuth's half is shown: `verification/local-stack-extras/qa/real-serve/signin/signin-redirect.txt` has
  `redirect_uri=http://127.0.0.1:3000/api/auth/callback/discord`. An anonymous request to Discord does not discriminate
  (`discord-authorize-anon.txt` in the same folder).
- The holder read run by devops shortly before 2026-11-30T02:47Z printed `holder` (Chrome pid 3860410, started 02:28:22Z), so the
  walk could not run at this write. The stack half of the instrument ran at QA Phase 2 (`real-serve/up.txt`, `serve.txt`).

QA's blocks on this row after the register: `qa/closed/local-stack-extras-qa.md`, "Sign-in (the review's Assumption Not Checked)". A
Phase 3 record of this chain may add a later block; the reader reads it too (`grep -rl 'B-1' qa/ | xargs grep -l local-stack-extras`).

### 2. `serve` on a website commit later than `4dcbf7d`

QA Phase 2's Assumption Not Checked: `serve`'s dummy set covers every key website's env schema requires at later website commits. The
schema was read at `4dcbf7d` (26 keys), and only that commit was served.

- **Falsity signature:** `serve <later sha>` ends with "the serve unit ended before it listened", and `serve.log` names an env
  validation error for a key outside `DUMMY` and `PASSED` in `tools/uat-local-stack.sh`.
- The scoping's two other unread points hold at `4dcbf7d` alone in the same way: the offline frozen install succeeds from this box's
  pnpm store, and `next dev` fits the 3 GB cap (first page 200 at 1.21 GB). A later commit can fail either.
- No production instrument is known.

### Stated limits, for the same reader

- `serve` is stopped only by `down`, which also removes the database. A walk comparing a base and a tip loses its database between the
  two commits (`code-review/closed/local-stack-extras-code-review.md`, "Next Steps").
- An update save errors after its database write (the selection's accepted limit).
- Two `serve` calls on one `ULS_NAME` at once can race over an ended unit's leftover files
  (`qa/closed/local-stack-extras-qa.md`, "INFO-1").

## Evidence

- `qa/closed/local-stack-extras-qa.md`: "Blocking-condition register", "Sign-in", "Assumption Not Checked".
- `code-review/closed/local-stack-extras-code-review.md`: "Assumption Not Checked".
- `implementation/closed/local-stack-extras-implementation.md`: "Verification", the real `serve` bullet.

## Origin

Devops Stage 1 of fixer chain `local-stack-extras`, `deployment/local-stack-extras-deployment.md`. <!-- check-repo:ignore: written in this same round -->

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-30T02:47 | devops-local-stack-extras | Created at Stage 1 as B-1's carrier, with QA's and the review's unread assumptions and three stated limits. |
