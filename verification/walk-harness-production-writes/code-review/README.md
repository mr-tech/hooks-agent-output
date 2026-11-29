# Code review instruments — walk-harness-production-writes, Round 1

Written by `code-reviewer-walk-harness-production-writes`. Cited by
`code-review/walk-harness-production-writes-code-review.md`.

- `attack.js` — the adversarial probe of the write guard. Run:
  `node attack.js <export>/tools <out.json> [attack,attack,...]`, where `<export>` is a `git archive` of the commit's
  `tools/walk-harness` with the shared tree's `tools/walk-harness/node_modules` linked in. Everything is loopback: `discord.com`,
  `canary.discord.com` and `discordapp.com` are mapped to a local TLS server by `--host-resolver-rules`, the guild read goes to a
  local `discordApi`, and `127.0.0.3` stands in for a Discord host for Node-side writes (`discordHosts`). No `--disable-features`
  switch is passed, so Playwright's own list stands. Webhook `1/TOKGOOD1` reads as the test guild, `2/TOKBAD9` as another.
  Oracle per attack: `foreignWebhookWriteDelivered` (a write to `2/TOKBAD9` reached the server), `writesCounted`, and
  `tokenInResultFile`.
- `attack-5fe0955c.json` / `attack.stdout` — all 20 attacks at `5fe0955c` (exit 0).
- `attack-17fe01ba.json` — 7 attacks at the released harness (`17fe01ba`; byte-identical harness at `8545c8fc`).
- `attack-5fe0955c-popup-1.json`, `-2.json` — two repeats of four attacks at `5fe0955c`.
- `mutants-cb3c25f2-5fe0955c.json` — `mutant-gen.js --range cb3c25f2..5fe0955c`: 1 mutant, not run here (QA's sweep).
- `convention-check-walk-lines.txt` — the walk-harness lines and summary of `convention-check.js --since=8545c8fc`.

Round 1 sub-entry at `3970bd50`, under `re-review-3970bd50/`:

- `attack2.js` — `attack.js` plus five forms (forged preflight, preflighted foreign POST, a 307 to a foreign webhook, a cross-site
  iframe's POST, a `pagehide` beacon armed at run end) and `ATTACK_PERSISTENT=1`, which runs each attack in mode `kept` on a fresh
  profile through the `internal.profile` seam. `outside.example` maps to the site's loopback port.
- `attack2-3970bd50-clean.json`, `attack2-3970bd50-persistent.json` — all 25 forms at `3970bd50`, each context.
- `attack2-3970bd50-persistent-repeat.json` — the three leaking blank-page forms again at `3970bd50`, persistent.
- `attack2-5fe0955c-persistent.json` — the blank-page forms at `5fe0955c`, persistent (the comparison base).
