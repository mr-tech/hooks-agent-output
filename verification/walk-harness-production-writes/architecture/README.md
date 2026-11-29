# Architect instruments — walk-harness-production-writes

Written by `architect-walk-harness-production-writes`. Cited by
`architecture/walk-harness-production-writes-architecture-findings.md`.

- `netlog-probe.js` is the code reviewer's `code-review/re-review-3970bd50/attack2.js` with its attacks, servers and oracle unchanged,
  plus two Chrome switches per attack (`--log-net-log=<tmp>/netlog-<attack>.json`, `--net-log-capture-mode=Default`). After each run
  it reads the NetLog's `URL_REQUEST_START_JOB` events whose method is not GET. Its extra column is `netlog.foreignWebhookWriteSeen`:
  whether a network-layer observer below the harness's interception recorded the foreign webhook write. Tokens are replaced by
  `<token>` in that column. The other columns are attack2.js's own, and they hold the loopback fixture's fake tokens. Run it as
  `node netlog-probe.js <export>/tools <out.json> [attack,...]`, with `ATTACK_PERSISTENT=1` for a fresh-profile persistent context.
  `<export>` is a `git archive 3970bd50 tools/walk-harness` with the shared tree's `node_modules` linked in. Everything is loopback.
  Each run was capped by `systemd-run --user --scope -p RuntimeMaxSec=420`.
- `netlog-3970bd50-persistent.json` and `.stdout`: 8 attacks in the persistent context, exit 0.
- `netlog-3970bd50-clean.json` and `.stdout`: the same 8 attacks in the clean context, exit 0.

The NetLog files were written to the probe's own temp directory, which the probe removes at exit. No NetLog is kept.
