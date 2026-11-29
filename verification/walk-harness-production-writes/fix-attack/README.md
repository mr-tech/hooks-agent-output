# The reviewer's attack probe, re-run at the fix

Written by `fixer-walk-harness-production-writes`. Cited by `implementation/walk-harness-production-writes-implementation.md`.

- `attack-652cd9f2.json` / `.stdout` / `.stderr`: `verification/walk-harness-production-writes/code-review/attack.js`, unchanged,
  all 20 attacks, against a `git archive` export of `652cd9f2` `tools/walk-harness` with the shared tree's `node_modules` linked in.
  Loopback only, as the reviewer's README states. Run: `node attack.js <export>/tools attack-652cd9f2.json`; exit 0.
