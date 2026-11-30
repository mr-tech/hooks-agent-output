---
UUID: c8d8dea5
Status: Open
Status-Detail: "Owed: a decision at the next walk-harness scoping on wiring the harness to uat-local-stack.sh serve. Deferred by the local-stack-extras determination. Blocks nothing."
Owning-Stage: steering (scopes it with the next walk-harness work)
Review-Trigger: "when tools/walk-harness/ is next scoped or edited"
---

# Handoff: wire the walk harness to `uat-local-stack.sh serve`

## What is seeded

The scoping determination of fixer chain `local-stack-extras` excluded this and left it for the next `tools/walk-harness/` scoping:
wire the walk harness (`tools/walk-harness/`) to `tools/uat-local-stack.sh serve <sha>`, so a walk can reach a locally served build.

- `serve <sha>` now exists. It prints `serve: <sha12> at <url> …` as its last stdout line, and `status` repeats it.
- Why it matters, as measured before `serve` existed: 94 of 182 tallied walks needed a locally served build, and 71 of those stated
  setup done by hand. The harness reached the shapes of the 72 production rows only
  (`handoff/closed/record-tool-builds-chosen-2026-11-28.md`, "Order against item 3").
- The first step file, once the wiring is built: QA's B-1, the Discord sign-in walk against a served build. Then a free profile needs
  only one re-run (`retrospectives/fixes-2026-11-30-steering-hooks-cleanup-retrospective.md`, Recommendation 6;
  `handoff/uat-local-stack-serve-unread-2026-11-30.md` carries B-1 itself).
- `serve`'s limits a wiring has to honour: update saves error after their database write; `down` stops `serve` and removes the
  database with it; sign-in on a served build is unread (`handoff/uat-local-stack-serve-unread-2026-11-30.md`).

## Evidence

- `steering/local-stack-extras-rulings.md`, block 2026-11-29T23:19:09Z, "Exclusions".
- `implementation/closed/local-stack-extras-implementation.md`, the choices table (how a walk learns a URL).

## Origin

Devops Stage 1 of fixer chain `local-stack-extras`, `deployment/local-stack-extras-deployment.md`. <!-- check-repo:ignore: written in this same round -->

## Changelog

| Date | Author | Change |
|---|---|---|
| 2026-11-30T02:47 | devops-local-stack-extras | Created at Stage 1: the carrier for the determination's deferred harness wiring. |
| 2026-11-30T03:07 | steering-hooks-cleanup | Added the retrospective's Recommendation 6: B-1's sign-in walk becomes the first step file. Pointed the carrier's path at its `closed/` location. Stays Open. |
