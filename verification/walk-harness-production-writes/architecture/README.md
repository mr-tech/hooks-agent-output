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

Delta read at `9eff083f`:

- `attack3-probe.js` is attack2.js's 25 forms and oracle, adapted to the design at `9eff083f`. The harness's relay is given a
  loopback `discordNet` whose lookup refuses any name but the three Discord ones. The Discord stand-in tags each request
  `via=browser` (TLS ALPN offered) or `via=other` (the relay). It adds two Network Error Logging forms (`/nel-page`, the test
  certificate trusted by `--ignore-certificate-errors-spki-list`), and `ATTACK_MODE=clean|persistent|seeded`. Seeded means a
  loopback-made profile with a saved session, `restore_on_startup: 1` and a registered service worker, copied fresh for each attack.
  New columns: `unseen` (the harness's `writes.unseen`), `browserReachedDiscord`, and `restoredTabWrote`. Run it as
  `ATTACK_MODE=<m> node attack3-probe.js <export>/tools <out.json> [attack,...]`.
- `attack3-9eff083f-{clean,persistent,seeded}.json` and `.stdout`: 27 attacks each, at `9eff083f`, exit 0.
- `attack3-mutant-ar2-reverted-persistent.json` and `.stdout`: 6 attacks on an export of `9eff083f` whose
  `const stale = context.pages(); … p.close()` lines were replaced by the `3970bd50` form `context.pages()[0] || newPage()`. Exit 0.

The NetLog files were written to the probe's own temp directory, which the probe removes at exit. No NetLog is kept.
