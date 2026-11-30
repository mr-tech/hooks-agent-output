---
UUID: 10aee5f1
Status: Open
Status-Detail: "Owed: three probes that fixer chain local-stack-extras ran by hand against uat-local-stack.sh, lifted into opt-in cases of tools/uatLocalStack.test.js, each with a red control. Blocks nothing."
Owning-Stage: planner
Review-Trigger: "when tools/uat-local-stack.sh or tools/uatLocalStack.test.js is next edited, or when a hooks steering thread next scopes record-tool work on tools/uat-local-stack.sh, whichever comes first"
---

# Handoff: lift the local-stack chain's hand-run probes into opt-in cases

## What is seeded

Fixer chain `local-stack-extras` checked three properties of `tools/uat-local-stack.sh` with scripts written for that chain. They sit under
`verification/local-stack-extras/`, and no standing case runs them. Each is to become an opt-in case in `tools/uatLocalStack.test.js`. Each
is skipped unless its switch is set (the form of the existing `ULS_REAL_DOCKER=1` switch, with `docker info` exiting 0 where docker is used).
Each is seen red under one restored local mutation of the behaviour it guards, and the control is recorded:

1. **A real `serve` of website, with its env read at the mechanism.** The case runs `up`, then `serve <website HEAD>`, and waits for the first
   page to answer 200. It reads `/proc/<pid>/environ` of the node process in the serve unit's cgroup and checks three things. The five passed
   keys (`NEXT_PUBLIC_DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET`, `NEXTAUTH_SECRET`, `DISCORD_URL`, `DISCORD_BOT_TOKEN`), and the four
   `REDIS*` keys where `REDISHOST` is loopback, equal `.env.local`'s values. Every other credential-shaped key holds the tool's dummy literal.
   `NEXTAUTH_URL` is the served URL and `DATABASE_URL` is the tool's container. It prints key names and booleans only, never a value. Then
   `down`, and the case asserts that no `uls-*` unit, container, export or listener is left. Sources:
   `verification/local-stack-extras/fixer/real-serve.sh` (run at `9c7c22b0` and `65a3a181`) and `verification/local-stack-extras/qa/real-serve/env-probe.py`
   (run at `65a3a181`). A run at a later website commit also answers section 2 of `handoff/uat-local-stack-serve-unread-2026-11-30.md`
   (the dummy set against a later `src/env.mjs`, the offline install, the 3 GB cap), so a run of this case is recorded there too.
2. **The free-port race handoff's falsity signature.** The case rewrites `free` so that a foreign listener holds every port it returns from
   the moment it is picked. The file must end before the runner's cap, with no unit left. Source: `verification/local-stack-extras/qa/free-foreign.py`
   (`free-foreign-65a3a181.txt`: tests 143, pass 70, fail 73, cancelled 0, 39 s). The property is from the closed
   `handoff/closed/uat-local-stack-test-free-port-race-2026-11-11.md`: a clash fails the case that meets it and never hangs the file.
3. **Two simultaneous `serve` calls on one `ULS_NAME`.** This is the race over an ended unit's leftover files (code review INFO-1), run
   widened and run natural, against stub docker, pnpm, systemctl, systemd-run and ss, under `unshare -rn`. It asserts the measured
   behaviour: in the natural form, one call is refused at the exclusive `mkdir` (exit 2) and no export is lost. Source:
   `verification/local-stack-extras/qa/info1/race-probe.sh` (`widened-65a3a181.txt`, `natural-65a3a181.txt`). If the widened form is to
   pass, the `leftover` race has to be fixed first. That fix is a scope question for the scoping, not for this handoff.

Each case removes everything it started on every exit path, signals included, under the existing real-Docker case's pattern (removal by
id; a stale `uls-realtest-<pid>-…` with a dead pid removed at start). A `serve` case runs under a memory cap.

## Evidence

- The scripts and captures named above, under `verification/local-stack-extras/`.
- `qa/closed/local-stack-extras-qa.md`: § Binding content, § Item 4, § INFO-1.
- `implementation/closed/local-stack-extras-implementation.md`: § Verification, the real `serve` bullet.

## Origin

`retrospectives/fixes-2026-11-30-steering-hooks-cleanup-retrospective.md`, § Testing by Hand and Recommendation 7.

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-30T03:05 | retrospective-local-stack-extras | Created from the fixer-batch retrospective of chain `local-stack-extras`. |
