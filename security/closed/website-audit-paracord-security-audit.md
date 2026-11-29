---
ID: n/a
Origin: website-audit-paracord
UUID: 6527a90c
Status: Review Complete
Status-Detail: "Review delivered and applied. The verdict APPROVED binds to website 4dcbf7d: 74 advisory keys dispositioned, none reached, 8 conditional. The 74 and the 17 amended older keys are in tools/website-audit-dispositions.json unchanged (records adc15d0b and 093b8d14). M-001 MEDIUM stays open by design: it is deferred to the next website change on the owner's selection and carried by handoff/website-paracord-axios-override-2026-11-29.md. Nothing else is owed by this document."
Reviewed-At: "4dcbf7da0e389457e232ebdc2ab08841ccd9c2a8 — repos=website; paracord as the lockfile pins it, 3f203086ae38699f26dbee90dadbb395a96be227"
Kind: dependency-audit
---

# Security Assessment: website — the 74 audit advisories that arrive through paracord (reachability on hooks.gg)

**Mode**: Dependency-Only Review, with reachability read from the code (reason: the brief names a dependency-reachability audit of 74 advisories). **Scope**: `website` at `4dcbf7d`, the 74 advisory keys the audit tool reported with no disposition, all installed under the git dependency `paracord`.

## Changelog

| Date | Agent Handoff | Request | Summary |
|------|---------------|---------|---------|
| 2026-11-29T08:37 | steering-hooks-cleanup → security-website-audit-paracord (brief `steering/hooks-cleanup-briefs/security-website-audit-paracord.md`; determination `steering/hooks-cleanup-rulings.md`, block 2026-11-29T08:19:01Z) | Judge from the code whether each of the 74 advisories reaches hooks.gg, and give each one's disposition in the audit tool's schema. No remediation. | Initial assessment. 74 keys dispositioned: 0 reached, 8 conditional, 44 absent on the copy that loads, 22 never loaded. M-001 MEDIUM OPEN. Verdict APPROVED. |
| 2026-11-29T08:47 | steering-hooks-cleanup → security-website-audit-paracord (message 08:4xZ) | A section "Amended dispositions": the complete replacement value of each of the 14 older keys named in I-2, every installed version named and the two ws entries' 8.13.0 text corrected. | Section added, 14 keys, none of them reached. I-2 corrected: for 12 of the 14 the entry describes a Prisma generator chain that is not installed at `4dcbf7d`, which I-2 had not said. A sweep of the 62 older keys is recorded with it. Read after steering's message: the tools file at record `adc15d0b` carries the 74 values unchanged (74 identical, 0 differing). Verdict and M-001 unchanged. |
| 2026-11-29T08:52 | steering-hooks-cleanup → security-website-audit-paracord (two messages, 08:5xZ) | Add `ws|GHSA-58qx-3vcg-4xpx` to the amended block, judge js-cookie and source-map-js for the versions their entries leave unnamed and add them, 17 keys in all; cite the handoff in M-001's line. | Block now holds 17 keys, none reached. js-cookie: 2.2.1 in no chunk, 3.0.5 ABSENT and shipped to both. source-map-js: both copies build-time. M-001's line records the owner's deferral and its carrier, `handoff/website-paracord-axios-override-2026-11-29.md` (record `54d740c4`, read this turn). My "lockfile change alone" wording for the fix is reconciled against steering's run. Verdict unchanged. |
| 2026-11-29T08:54 | security (security-website-audit-paracord), on steering-hooks-cleanup's message that the 17 are applied | Document closed | Status: Review Complete. Read at the files before closing: `tools/website-audit-dispositions.json` at record `093b8d14` holds the 17 amended values and the 74 unchanged (0 differing in each set, 136 keys), and the I-2 entry is gone from `INBOX.md` (`grep -c`: 0). M-001 stays open and deferred, carried by `handoff/website-paracord-axios-override-2026-11-29.md`; I-1 and I-3 are observations that owe nothing; I-2 is discharged by the applied block. |

## Metadata

| Field | Value |
|-------|-------|
| Assessment Type | Dependency (Phase 3), with reachability read from the product source and from the installed packages |
| Mode Determination | User-specified: the brief names a targeted dependency-reachability audit |
| Scope | `website` at `4dcbf7d` (`git rev-parse origin/master` and `git ls-remote origin master` both answered `4dcbf7da…` in this session). `package.json`, `pnpm-lock.yaml`, the source read to decide reachability, and the installed `paracord` tree in a `git archive` export with its own install. |
| Not covered | The site's own code as a source of prototype pollution; the bundle Vercel deployed; the serving host's environment variables; dev dependencies; the 62 advisories already dispositioned; supply-chain review of `paracord` and its maintainers. A follow-up is recommended for the first item only (see M-001). |

## Executive Summary

None of the 74 advisories is reached on hooks.gg. For 66 of them the vulnerable code is either never loaded (22) or loaded and never given the feature or input the advisory needs (44). The other 8 are prototype-pollution gadgets in axios 1.6.2, the HTTP client `paracord` uses to call Discord with the bot token. Their code does run on the server, but each needs a separate flaw that pollutes `Object.prototype` in the same process first, and no advisory in this audit supplies one. I did not review the site's own code for such a flaw, so these 8 are CONDITIONAL, not ABSENT (M-001).

None of the 3 critical advisories is reached. One is in a basic-ftp copy and one in a protobufjs copy (7.2.4) that nothing loads. The third lists both protobufjs copies, and the one that loads (7.5.4) never reads a schema other than its own.

**Overall Risk Rating**: MEDIUM
**Verdict**: APPROVED

The verdict binds to website `4dcbf7d` with `paracord` at `3f203086`. That tree is already released, so the verdict stops nothing. A change to `package.json`, `pnpm-lock.yaml`, either `paracord` import site or a call through `getApi` expires it.

## What was counted

`pnpm audit --prod --json` over the export's `package.json` and `pnpm-lock.yaml`, run 2026-11-29T08:24:32Z, exit 1, raw output `verification/website-audit-paracord/security/out/pnpm-audit-prod-4dcbf7d.json`. It holds 164 advisory entries, of which 96 have no key in `tools/website-audit-dispositions.json` (`list-undispositioned.js`). Those 96 entries are 74 distinct `<module>|<GHSA id>` keys, because an advisory with two vulnerable ranges is two entries under one GHSA id (`merge-by-key.js`, output `out/pnpm-audit-prod-4dcbf7d-keys.tsv`). The 74 keys equal the keys named by the 74 inbox entries as a set: 0 missing either way. By key the severities are 3 critical, 35 high, 31 moderate and 5 low, which matches the determination. Every path of every one of the 74 starts `.>paracord>`.

The installed versions are the ones the advisories name. The audit's own `findings[].version` values and the export's `node_modules/.pnpm` directory names agree: axios 0.21.4 and 1.6.2, follow-redirects 1.15.2, protobufjs 7.2.4 and 7.5.4, `@protobufjs/utf8` 1.1.0, `@grpc/grpc-js` 1.14.3, pm2 5.3.0, semver 6.3.0, systeminformation 5.21.18, basic-ftp 5.0.3, ip 1.1.8 and 2.0.0.

## The facts the dispositions rest on

Each line names the read that established it. All reads are of an export of website `4dcbf7d` unless said otherwise. Probe outputs are under `verification/website-audit-paracord/security/out/`.

- **The site imports two names from `paracord`, both from the package root.** `Api` in `src/utils/discord.ts` and `isApiError` in `src/server/api/utils/guild.ts` (`git grep paracord 4dcbf7d -- src package.json next.config.js vercel.json`). The developer script `bot/scripts/publishAppCommands.ts` imports the same two; it runs by hand (`pnpm run push-commands`) and is not part of what hooks.gg serves.
- **The site constructs the client one way and calls it six times.** `getApi` does `new Api(env.DISCORD_BOT_TOKEN)` with no options. Its six callers are all `request('GET', …)`: `/guilds/<id>`, `/guilds/<id>/channels`, `/guilds/<id>/threads/active`, `/channels/<id>`, `/guilds/<id>/webhooks` (`src/utils/redis/index.ts`) and `/channels/<id>/messages/<id>` (`src/server/api/routers/message.ts`). The only option any of them passes is `validateStatus: null`.
- **What paracord hands axios.** `Api.createWrappedRequestMethod` creates one axios instance with `baseURL` `https://discord.com/api/v10` and the bot token in `Authorization`. Each request's config comes from the `ApiRequest` `config` getter: `method`, `url`, `data`, `headers`, `params` and `validateStatus: null`, where `data`, `headers` and `params` are undefined for the site's calls. Its one request interceptor returns the config it was given.
- **The root entry loads far more than the site calls.** `dist/index.js` requires `./clients` and `./rpc/server/RpcServer`. Requiring `paracord` and constructing `new Api(token)` loads 397 files and no more after 3 s (`load-and-construct.js`, output `load-and-construct-4dcbf7d.txt`, exit 0). By flagged package, files loaded: axios 1.6.2 1, follow-redirects 1.15.2 2, protobufjs 7.5.4 39, `@protobufjs/utf8` 1.1.0 1, `@grpc/grpc-js` 1.14.3 65, pm2 5.3.0 44. And 0 files each of axios 0.21.4, protobufjs 7.2.4, semver 6.3.0, systeminformation 5.21.18, basic-ftp 5.0.3, ip 1.1.8 and ip 2.0.0.
- **Why those seven copies stay unloaded.** Each is reached only through a file the site's use never requires: pm2's `lib/API/pm2-plus/PM2IO.js` (required only by pm2's command-line entry), `lib/API/Serve.js` and `lib/ProcessUtils.js` (run inside processes pm2 launches), `require.resolve('pm2-sysmonit')` in `lib/API/Extra.js`, and `@pm2/agent`'s `src/Utility.js` and `src/transporters/WebsocketTransport.js`. No file in paracord's `dist` names protobufjs, so its own 7.2.4 dependency is never required; the 7.5.4 copy comes through `@grpc/proto-loader`.
- **No gRPC channel or server exists.** A channel is opened only by `Api.addRequestService` or `Api.addRateLimitService`, and a server only by `RpcServer`. The site calls none of them, and after `new Api(token)` both `hasRequestService` and `hasRateLimitService` are false. paracord parses its two `.proto` files only inside those functions.
- **protobufjs generates code at load, but only constructors.** All 33 calls of its code generator while `paracord` loads come from `Type.generateConstructor`, reached from `@grpc/proto-loader` over protobufjs's own descriptor types (`codegen-callers.js`, output `codegen-callers-4dcbf7d.txt`). The encode and decode generators never run.
- **Where it ships.** A production build of the export (`next build`, Next.js 16.4.6, Turbopack, exit 0, `next-build-4dcbf7d.log`) wrote 21 file traces. Two of them name `paracord` and its packages: `pages/api/auth/[...nextauth]` and `pages/api/trpc/[trpc]`. No marker string of paracord, axios, protobufjs, gRPC, pm2, follow-redirects, systeminformation or basic-ftp is in any of the 95 browser chunks or the 245 server chunks, so `paracord` is left external and loaded by Node's `require` at run time, which is what the load probe measures (`build-evidence.js`, output `build-evidence-4dcbf7d.txt`). `src/utils/discord.ts` also throws if it is ever imported where `window` exists.
- **Hosting.** `architecture/system-architecture.md` records that the website deploys on Vercel (its Build/deploy line, owner ruling 2026-08-23). I did not read the deployed bundle. No disposition here depends on the host: each holds for any Node server that runs this build.

## Threat Model Summary

An attacker meets this dependency tree at one place: the signed-in tRPC procedures that make the server ask Discord about a guild, a channel or a message. What the attacker supplies there is an id, which lands in a path that starts with a literal segment under a fixed base URL. On the guild router and on "get message from URL" the id is matched as digits before use (`discordIdShape`, `DISCORD_MESSAGE_LINK_REGEX`); `src/server/auth.ts` also passes a stored guild preference to `fetchGuild`, and I did not read how that value is validated. No disposition rests on the digits: each rests on the literal start of the path. The attacker never chooses a host, a scheme, a header, a body or a request option. STRIDE over that: no spoofing, tampering, disclosure or denial of service follows from the 74 advisories as the site calls this code. The remaining exposure is elevation through a chained flaw (M-001), where a polluted prototype would let an attacker steer requests that carry the bot token.

## Findings

Finding IDs are this document's own. Severity is the finding's severity on hooks.gg, which can differ from an advisory's rating.

### Medium Findings

M-001 MEDIUM OPEN — axios 1.6.2 reads request options through the prototype chain on every Discord request the server makes with the bot token, so a prototype-pollution flaw anywhere in the same process could redirect or alter those requests (8 advisories, listed under "Conditional advisories" below; OWASP A06:2021, Vulnerable and Outdated Components). DEFERRED to the next website change by the owner's selection (`steering/hooks-cleanup-rulings.md`, block 2026-11-29T08:48:07Z), not fixed here; carrier `handoff/website-paracord-axios-override-2026-11-29.md`

- **Location**: `paracord` `dist/clients/Api/Api.js` `createWrappedRequestMethod`, calling axios 1.6.2 `mergeConfig` and its Node `httpAdapter`; reached from `src/utils/discord.ts` `getApi`.
- **Issue**: In the installed copy `mergeConfig` builds the config with `const config = {}` and reads each option of paracord's request object as `config2[prop]`. The Node adapter then reads `config.proxy`, `config.auth`, `config.socketPath`, `config.transport`, `config.beforeRedirect` and `config.insecureHTTPParser` off that object. None of these is set by paracord, so each falls through to `Object.prototype`.
- **Risk**: With `Object.prototype.proxy` set, the requests and the bot token in their `Authorization` header go to a proxy the attacker names. This needs a separate flaw first. The audit holds 25 advisories that name prototype pollution; none supplies a source on a loaded path (`out/pollution-sources-and-ws-paths.txt`: the sources are dispositioned ABSENT, BUILD or UNLOADED, or are the gadgets themselves). Whether the site's own code has such a flaw was not reviewed.
- **Fix**: Under "Conditional advisories".
- **CVSS**: The advisories' own scores run from 4.8 to 8.7 (audit JSON). I rate the finding MEDIUM because the impact is high and the precondition is a second, unknown flaw.

### Critical, High and Low Findings

None.

### Informational

I-1 INFO — `paracord`'s root entry loads pm2, gRPC and protobufjs in the two server functions, though the site uses only the REST client. That is why 40 of the 74 keys concern only packages the site never calls (74 less the 31 keys that list axios 1.6.2 and the 3 of follow-redirects). While loading, pm2 creates its home directories and tries a local Unix socket (seen in the load probe's scratch home; not observed on the serving host). Removing these packages from the audit would take a change in `paracord` itself, which is the owner's library: entry points that do not require the gateway, shard launcher and RPC modules, or pm2 and gRPC as optional dependencies. This is an observation, not a required control.

I-2 INFO — 14 keys already in `tools/website-audit-dispositions.json` cover advisories that also install under `paracord`, and their entries do not name those copies: brace-expansion 1.1.11 and minimatch 3.1.2 (under `pm2 > yamljs > glob`), ws 7.4.6 (under `pm2 > @pm2/agent`) and uuid 3.4.0 (under `pm2 > @pm2/io > @opencensus/core`). List: `out/existing-keys-with-paracord-paths.txt`. The load probe loaded 0 files of any of them, so each key's disposition still holds for the paracord copy. Separately, the two ws keys say the 8.13.0 copy is loaded only by a dynamic import in `@vercel/functions`; paracord's root entry also loads ws 8.13.0 (14 files in the load probe). No socket is opened, so ABSENT still holds. Carrier: one entry in the record's `INBOX.md`, appended in this round.

**Reconciled 2026-11-29T08:47.** I-2 said the 14 entries were right and only lacked the paracord copy's version. That was what a join of paths against entry text could show, and it understated the gap. Read in a fresh export of `4dcbf7d` (`out/older-keys-before-amendment-4dcbf7d.txt` holds the entries as they stood):

- For the 8 brace-expansion and 3 minimatch keys, the paracord copy is the only installed copy in the advisory's range. The entries describe `project-utils > prisma-kysely`, and neither `prisma-kysely` nor `@prisma/internals` is installed at `4dcbf7d`. UNLOADED still holds, for a different reason.
- The uuid entry's "second copy … in the unloaded Prisma generator chain" is no longer installed either. The second copy is now 3.4.0 under paracord. The 8.3.2 copy has a second user the entry did not name, next-auth's `jwt/index.js`, which also calls `v4()` with no argument. ABSENT still holds for 8.3.2.
- The two ws entries are as I-2 said.

The replacement values are under "Amended dispositions". The class "an older entry whose text no longer matches what is installed" was swept over the 62 older keys by `make-amended.js` (output `out/older-keys-sweep-4dcbf7d.txt`): 12 name the Prisma chain and match an advisory, all 12 amended here; 5 leave an installed version unnamed, of which 3 are amended here and 2 are not (`js-cookie|GHSA-qjx8-664m-686j`, installed 2.2.1 and 3.0.5, and `source-map-js|GHSA-68fv-2mgg-jv7q`, installed 1.0.2 and 1.2.1); 2 match no advisory any more (`tmp|GHSA-52f5-9888-hmc6`, `tmp|GHSA-ph9p-34f9-6g65`). The sweep reads version strings and the word "Prisma" only: it does not re-judge any older entry's reasoning. Those 4 keys have no paracord path and are the dispositions file's owner's to settle.

**Reconciled 2026-11-29T08:52.** On steering's ask the two keys with an unnamed version, js-cookie and source-map-js, are now judged and in "Amended dispositions", with `ws|GHSA-58qx-3vcg-4xpx`: 17 keys. The re-run sweep shows all 5 version gaps amended. The two tmp keys stay as they are: they match no advisory, and the tool ignores such keys.

**Discharged 2026-11-29T08:54.** Steering copied the 17 values into `tools/website-audit-dispositions.json` (record `093b8d14`) and deleted the inbox entry. I-2 owes nothing further.

I-3 INFO — The developer script `bot/scripts/publishAppCommands.ts` uses the same axios 1.6.2 through `new Api(DISCORD_BOT_TOKEN, { emitter })` and sends the repository's own command definitions. It runs on a developer's machine and takes no outside input. It is outside what hooks.gg serves and outside these dispositions.

## Conditional advisories

All 8 are in axios 1.6.2 at `.>paracord>axios`. They share one condition and one fix, stated once here and then per advisory.

**The condition.** `Object.prototype` must already carry attacker-chosen properties when the server makes a Discord request. That takes a prototype-pollution flaw in some other code in the same process. None is known. This review did not look for one in the site's own code.

**What a fix would take.** `paracord` declares `axios` as `^1.4.0`, and the website's lockfile holds the resolution at 1.6.2. So the fix is a lockfile change in `website` alone: re-resolve `paracord`'s axios to 1.18.0 or later, which is outside all 8 ranges. 1.20.0 or later is outside the range of every axios 1.x advisory in the 74. `paracord` itself need not change. The fixing chain would read whether the newer axios still behaves as paracord expects (its interceptors use `config.headers.get` and `config.headers.delete`, and it relies on `validateStatus: null`), and would exercise the six calls on a local build. follow-redirects is axios's dependency and re-resolves with it; whether the new range admits a patched follow-redirects (1.16.0 or later) is for that chain to read. The bump does not remove the condition's other consequences: a polluted prototype is harmful beyond axios.

**Reconciled 2026-11-29T08:52.** "A lockfile change in `website` alone" was wrong as worded. I had read that paracord's range admits the newer axios and inferred that a re-resolve would do it; I did not run one. Steering's check in an export of `4dcbf7d` did (`steering/hooks-cleanup-rulings.md`, block 2026-11-29T08:46:52Z, the authority for these figures): `pnpm update` moves nothing, and the change is a `pnpm.overrides` entry `"paracord>axios": "^1.18.0"` in `package.json` with a re-locked `pnpm-lock.yaml`. That resolves axios 1.21.1 and follow-redirects 1.16.3, which answers the follow-redirects question left open above, and `next build` exits 0 with it. It is still a change to `website` alone. The owner chose to carry it to the next website change; `handoff/website-paracord-axios-override-2026-11-29.md` holds the change in full.

### axios GHSA-35jp-ww65-95wh (high) — man-in-the-middle through `config.proxy`

The Node adapter passes `config.proxy` to `setProxy`. An inherited `proxy` would carry the bot-token requests through the attacker's proxy. Fixed in axios 1.16.0.

### axios GHSA-q8qp-cvcw-x6jj (high) — credential injection and request hijacking in the HTTP adapter

The Node adapter reads `config.auth`, `config.socketPath`, `config.beforeRedirect` and `config.insecureHTTPParser` off the merged config. Fixed in axios 1.15.2.

### axios GHSA-pf86-5x62-jrwf (high) — response tampering and request hijacking

The Node adapter reads `config.transport`, and `mergeConfig` reads each option of paracord's request object through the chain. Fixed in axios 1.15.1.

### axios GHSA-3g43-6gmg-66jw (high) — credential theft and response hijacking in the config merge

`mergeConfig` reads `config2.transformResponse` from paracord's plain request object, so an inherited value replaces the default response transform. Fixed in axios 1.15.2. The 0.21.4 copy under `@pm2/js-api` is never loaded.

### axios GHSA-6chq-wfr3-2hj9 (high) — header injection

The Node adapter treats a body as a form when `isFormData(data)` holds and `data.getHeaders` is a function, then merges `getHeaders()` into the request headers. The site sends no body, so this one also needs an inherited `data` and pollution with function values. Fixed in axios 1.15.1. The 0.21.4 copy is never loaded.

### axios GHSA-898c-q2cr-xwhg (moderate) — header injection through the merge functions

`merge()` collects merged headers into `const result = {}`, so `result[key]` can pick up an inherited bucket. Fixed in axios 1.16.0. The 0.21.4 copy is never loaded.

### axios GHSA-fvcv-3m26-pcqx (moderate) — header injection chain towards cloud metadata

Header values merged from inherited properties go into the outgoing request. Whether the chain's target, a cloud metadata address, can be reached from the serving host was not established. Fixed in axios 1.15.0. The 0.21.4 copy is never loaded.

### axios GHSA-mmx7-hfxf-jppx (moderate) — altered request construction

`dispatchRequest`'s `transformData` reads `config.data`, and the Node adapter reads `config.params` and `config.paramsSerializer`, off the merged config. Fixed in axios 1.18.0. The 0.21.4 copy is never loaded.

## Disposition summary

Counts are keys, from `out/disposition-summary-4dcbf7d.txt`, which `make-dispositions.js` writes with the block below. The script fails unless its judgements cover exactly the 74 keys of the audit and each installed version.

| Disposition | Critical | High | Moderate | Low | Keys |
|---|---|---|---|---|---|
| CONDITIONAL (axios 1.6.2 only) | 0 | 2 | 0 | 0 | 2 |
| UNLOADED 0.21.4; CONDITIONAL 1.6.2 | 0 | 3 | 3 | 0 | 6 |
| ABSENT | 0 | 5 | 11 | 2 | 18 |
| UNLOADED 0.21.4; ABSENT 1.6.2 | 0 | 6 | 8 | 1 | 15 |
| UNLOADED 7.2.4; ABSENT 7.5.4 | 1 | 5 | 5 | 0 | 11 |
| UNLOADED | 2 | 14 | 4 | 2 | 22 |
| All | 3 | 35 | 31 | 5 | 74 |

| Package (installed) | Keys | Ships to | Disposition | Why, in one line |
|---|---|---|---|---|
| axios 1.6.2, `paracord > axios` | 31 | Server | 8 CONDITIONAL, 23 ABSENT | The gadgets need a polluted prototype. The rest need an attacker-chosen URL, host, body, params, stream or proxy, and the site supplies only digits in a fixed path. |
| axios 0.21.4, `pm2 > @pm2/js-api` | 23 | Nowhere | UNLOADED | Required only by pm2's command-line entry. 21 of the 23 keys also list 1.6.2. |
| follow-redirects 1.15.2 | 3 | Server | ABSENT | The only origin is discord.com, and the token is in `Authorization`, which is stripped on a redirect to another host. |
| `@grpc/grpc-js` 1.14.3 | 4 | Server | ABSENT | Loaded, but no channel or server is ever created. |
| protobufjs 7.5.4, `@grpc/proto-loader` | 12 | Server | ABSENT | Loaded. It reads only its own descriptor and never decodes a message. |
| protobufjs 7.2.4, `paracord > protobufjs` | 12 | Nowhere | UNLOADED | paracord's build never requires it. 11 of the 12 keys also list 7.5.4. |
| `@protobufjs/utf8` 1.1.0 | 1 | Server | ABSENT | No protobuf binary is ever decoded. |
| pm2 5.3.0 | 1 | Server | ABSENT | Loaded, but nothing asks pm2 to start an app. |
| semver 6.3.0, `pm2 > @pm2/io` | 1 | Nowhere | UNLOADED | `@pm2/io` loads only inside processes pm2 launches. |
| systeminformation 5.21.18, `pm2 > pm2-sysmonit` | 9 | Nowhere | UNLOADED | Named only by `require.resolve`; in the function's files, never required. |
| basic-ftp 5.0.3, `pm2 > @pm2/agent > proxy-agent` | 7 | Nowhere | UNLOADED | `proxy-agent` loads only in the agent's daemon process. |
| ip 1.1.8 and 2.0.0, same chain | 2 | Nowhere | UNLOADED | As basic-ftp. |

## Dispositions

```json
{
  "@grpc/grpc-js|GHSA-5375-pq7m-f5r2": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "paracord's root entry requires its rpc modules, which load @grpc/grpc-js on the server. The advisory needs a gRPC server. Only paracord's RpcServer creates one, and the site never constructs it: it imports only Api and isApiError from paracord."
  },
  "@grpc/grpc-js|GHSA-99f4-grh7-6pcq": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "paracord's root entry requires its rpc modules, which load @grpc/grpc-js on the server. The advisory needs a gRPC client or server receiving a compressed message. A channel is opened only by Api.addRequestService or Api.addRateLimitService, which the site never calls (api.hasRequestService and api.hasRateLimitService both false after new Api(token))."
  },
  "@grpc/grpc-js|GHSA-f596-whhp-79r4": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "paracord's root entry requires its rpc modules, which load @grpc/grpc-js on the server. The advisory needs a gRPC server with method handlers. Only paracord's RpcServer creates one, and the site never constructs it: it imports only Api and isApiError from paracord."
  },
  "@grpc/grpc-js|GHSA-m9gg-hp2v-232j": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "paracord's root entry requires its rpc modules, which load @grpc/grpc-js on the server. The advisory needs a gRPC server with TLS credentials whose handlers call getAuthContext. The site constructs no gRPC server."
  },
  "@protobufjs/utf8|GHSA-q6x5-8v7m-xcrf": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "Loaded on the server by protobufjs 7.5.4 (paracord > @grpc/proto-loader). The advisory needs attacker-supplied protobuf binary decoded through this decoder. No protobuf message is ever decoded, encoded or converted: that happens only on a gRPC channel, and the site opens none (api.hasRequestService and api.hasRateLimitService both false after new Api(token))."
  },
  "axios|GHSA-35jp-ww65-95wh": {
    "disp": "CONDITIONAL",
    "ships": "server",
    "how": "Runs on the server each time the site asks Discord for a guild, a channel, a webhook list or a message with the bot token, through paracord's Api (src/utils/discord.ts getApi). axios 1.6.2 builds the request config as an ordinary object (mergeConfig: const config = {}) and reads options through the prototype chain. Here: the Node http adapter passes config.proxy to setProxy, so an inherited proxy would carry the bot-token requests through an attacker's proxy. Harm needs Object.prototype already polluted by a different flaw in the same server process: no advisory in this audit supplies one on a loaded path, and the site's own code was not reviewed for one."
  },
  "axios|GHSA-3g43-6gmg-66jw": {
    "disp": "UNLOADED 0.21.4; CONDITIONAL 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Runs on the server each time the site asks Discord for a guild, a channel, a webhook list or a message with the bot token, through paracord's Api (src/utils/discord.ts getApi). axios 1.6.2 builds the request config as an ordinary object (mergeConfig: const config = {}) and reads options through the prototype chain. Here: mergeConfig reads config2.transformResponse from paracord's plain request object, so an inherited value replaces the default response transform. Harm needs Object.prototype already polluted by a different flaw in the same server process: no advisory in this audit supplies one on a loaded path, and the site's own code was not reviewed for one."
  },
  "axios|GHSA-3p68-rc4w-qgx5": {
    "disp": "UNLOADED 0.21.4; ABSENT 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Needs a request to an attacker-chosen loopback alias that a NO_PROXY rule was meant to keep off a proxy. The only host this axios is asked for is the constant discord.com (paracord Api baseURL), and paracord configures no proxy."
  },
  "axios|GHSA-3w6x-2g7m-8v23": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "The installed 1.6.2 has no parseReviver read (grep -cF parseReviver dist/node/axios.cjs: 0); its default transformResponse calls JSON.parse(data) with one argument."
  },
  "axios|GHSA-42h9-826w-cgv3": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "Needs FormData with attacker-chosen field names sent through axios or passed to axios.formToJSON. The six calls the site makes through paracord's Api (src/utils/discord.ts getApi) are GETs with no body, and nothing calls formToJSON."
  },
  "axios|GHSA-43fc-jf86-j433": {
    "disp": "UNLOADED 0.21.4; ABSENT 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Needs a request config object whose keys an attacker supplies (an own __proto__ key from JSON.parse). The config is built by paracord's ApiRequest config getter with six fixed keys; site input reaches only id segments of the url."
  },
  "axios|GHSA-445q-vr5w-6q77": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "Needs a multipart body holding a Blob or File whose type an attacker sets. The six calls the site makes through paracord's Api (src/utils/discord.ts getApi) are GETs with no body."
  },
  "axios|GHSA-4hjh-wcwx-xvwj": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "Needs a data: URL. The scheme and host of every request are the constant https://discord.com/api/v10 (paracord Api baseURL); site input fills only id segments of a path that starts with the literal guilds/ or channels/."
  },
  "axios|GHSA-5c9x-8gcm-mpgx": {
    "disp": "UNLOADED 0.21.4; ABSENT 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Needs a streamed request body, maxRedirects: 0 and a caller relying on maxBodyLength. The six calls the site makes through paracord's Api (src/utils/discord.ts getApi) are GETs with no body, and paracord sets neither option."
  },
  "axios|GHSA-62hf-57xw-28j9": {
    "disp": "UNLOADED 0.21.4; ABSENT 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Needs deeply nested request data or params for axios to serialise. The six calls the site makes through paracord's Api (src/utils/discord.ts getApi) are GETs with no body and no params."
  },
  "axios|GHSA-6chq-wfr3-2hj9": {
    "disp": "UNLOADED 0.21.4; CONDITIONAL 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Runs on the server each time the site asks Discord for a guild, a channel, a webhook list or a message with the bot token, through paracord's Api (src/utils/discord.ts getApi). axios 1.6.2 builds the request config as an ordinary object (mergeConfig: const config = {}) and reads options through the prototype chain. Here: the Node http adapter treats a body as a form when isFormData(data) holds and data.getHeaders is a function, then merges getHeaders() into the request headers; the site sends no body, so this also needs an inherited data and function-valued pollution. Harm needs Object.prototype already polluted by a different flaw in the same server process: no advisory in this audit supplies one on a loaded path, and the site's own code was not reviewed for one."
  },
  "axios|GHSA-7q8q-rj6j-mhjq": {
    "disp": "UNLOADED 0.21.4; ABSENT 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Needs the caller to pass a nested option object such as auth: {} or paramsSerializer: {}. paracord passes neither (ApiRequest config getter: method, url, data, headers, params, validateStatus)."
  },
  "axios|GHSA-898c-q2cr-xwhg": {
    "disp": "UNLOADED 0.21.4; CONDITIONAL 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Runs on the server each time the site asks Discord for a guild, a channel, a webhook list or a message with the bot token, through paracord's Api (src/utils/discord.ts getApi). axios 1.6.2 builds the request config as an ordinary object (mergeConfig: const config = {}) and reads options through the prototype chain. Here: utils merge() collects merged headers into const result = {}, so result[key] can pick up an inherited bucket. Harm needs Object.prototype already polluted by a different flaw in the same server process: no advisory in this audit supplies one on a loaded path, and the site's own code was not reviewed for one."
  },
  "axios|GHSA-8hc4-vh64-cxmj": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "Needs a request url that starts with //, which this version reads as protocol-relative. Every url paracord's Api (src/utils/discord.ts getApi) hands axios is the baseURL https://discord.com/api/v10 plus a path the site starts with the literal guilds/ or channels/ (six GET call sites, src/utils/redis/index.ts and src/server/api/routers/message.ts)."
  },
  "axios|GHSA-9fr6-4gfg-395g": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "Needs a request on axios's default instance that has no method of its own. paracord uses its own axios.create instance and sets method on every request (ApiRequest config getter)."
  },
  "axios|GHSA-fvcv-3m26-pcqx": {
    "disp": "UNLOADED 0.21.4; CONDITIONAL 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Runs on the server each time the site asks Discord for a guild, a channel, a webhook list or a message with the bot token, through paracord's Api (src/utils/discord.ts getApi). axios 1.6.2 builds the request config as an ordinary object (mergeConfig: const config = {}) and reads options through the prototype chain. Here: header values merged from inherited properties (utils merge(), const result = {}) go into the outgoing request; whether the chain's target, a cloud metadata address, can be reached from the serving host was not established. Harm needs Object.prototype already polluted by a different flaw in the same server process: no advisory in this audit supplies one on a loaded path, and the site's own code was not reviewed for one."
  },
  "axios|GHSA-hfxv-24rg-xrqf": {
    "disp": "UNLOADED 0.21.4; ABSENT 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: The regular expression is built only where axios reads document.cookie, in a browser. This copy runs on the server through the Node http adapter, and paracord never sets an XSRF cookie name."
  },
  "axios|GHSA-j5f8-grm9-p9fc": {
    "disp": "UNLOADED 0.21.4; ABSENT 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Needs an authenticated proxy and an origin the attacker controls that redirects. paracord configures no proxy and the only origin is the constant discord.com (paracord Api baseURL). The serving host's proxy environment variables were not read."
  },
  "axios|GHSA-j8rh-479h-cp32": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "Needs a request interceptor that returns a new config object without headers. paracord's one request interceptor (Api.createWrappedRequestMethod) returns the config object it was given."
  },
  "axios|GHSA-jr5f-v2jv-69x6": {
    "disp": "UNLOADED 0.21.4; ABSENT 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Needs an absolute url, which overrides baseURL and would carry the bot token to another host. Every url paracord's Api (src/utils/discord.ts getApi) hands axios is a path the site starts with the literal guilds/ or channels/, so none is absolute and the token goes only to discord.com."
  },
  "axios|GHSA-m7pr-hjqh-92cm": {
    "disp": "UNLOADED 0.21.4; ABSENT 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Needs a request to an attacker-chosen loopback alias that a NO_PROXY rule was meant to keep off a proxy. The only host this axios is asked for is the constant discord.com (paracord Api baseURL), and paracord configures no proxy."
  },
  "axios|GHSA-mmx7-hfxf-jppx": {
    "disp": "UNLOADED 0.21.4; CONDITIONAL 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Runs on the server each time the site asks Discord for a guild, a channel, a webhook list or a message with the bot token, through paracord's Api (src/utils/discord.ts getApi). axios 1.6.2 builds the request config as an ordinary object (mergeConfig: const config = {}) and reads options through the prototype chain. Here: dispatchRequest's transformData reads config.data, and the Node http adapter reads config.params and config.paramsSerializer, off that object. Harm needs Object.prototype already polluted by a different flaw in the same server process: no advisory in this audit supplies one on a loaded path, and the site's own code was not reviewed for one."
  },
  "axios|GHSA-p92q-9vqr-4j8v": {
    "disp": "UNLOADED 0.21.4; ABSENT 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Needs an authenticated proxy and an origin the attacker controls that redirects. paracord configures no proxy and the only origin is the constant discord.com (paracord Api baseURL). The serving host's proxy environment variables were not read."
  },
  "axios|GHSA-pf86-5x62-jrwf": {
    "disp": "UNLOADED 0.21.4; CONDITIONAL 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Runs on the server each time the site asks Discord for a guild, a channel, a webhook list or a message with the bot token, through paracord's Api (src/utils/discord.ts getApi). axios 1.6.2 builds the request config as an ordinary object (mergeConfig: const config = {}) and reads options through the prototype chain. Here: the Node http adapter reads config.transport, and mergeConfig reads each option of paracord's request object (config2[prop]) through the chain, transformResponse among them. Harm needs Object.prototype already polluted by a different flaw in the same server process: no advisory in this audit supplies one on a loaded path, and the site's own code was not reviewed for one."
  },
  "axios|GHSA-pjwm-pj3p-43mv": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "axios 0.21.4 only. Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it."
  },
  "axios|GHSA-pmv8-rq9r-6j72": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "Needs FormData with attacker-chosen field names sent through axios or passed to axios.formToJSON. The six calls the site makes through paracord's Api (src/utils/discord.ts getApi) are GETs with no body, and nothing calls formToJSON."
  },
  "axios|GHSA-pmwg-cvhr-8vh7": {
    "disp": "UNLOADED 0.21.4; ABSENT 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Needs a request to an attacker-chosen loopback address that a NO_PROXY rule was meant to keep off a proxy. The only host this axios is asked for is the constant discord.com (paracord Api baseURL), and paracord configures no proxy."
  },
  "axios|GHSA-q8qp-cvcw-x6jj": {
    "disp": "CONDITIONAL",
    "ships": "server",
    "how": "Runs on the server each time the site asks Discord for a guild, a channel, a webhook list or a message with the bot token, through paracord's Api (src/utils/discord.ts getApi). axios 1.6.2 builds the request config as an ordinary object (mergeConfig: const config = {}) and reads options through the prototype chain. Here: the Node http adapter reads config.auth, config.socketPath, config.beforeRedirect and config.insecureHTTPParser. Harm needs Object.prototype already polluted by a different flaw in the same server process: no advisory in this audit supplies one on a loaded path, and the site's own code was not reviewed for one."
  },
  "axios|GHSA-vf2m-468p-8v99": {
    "disp": "UNLOADED 0.21.4; ABSENT 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Needs responseType: 'stream' and a caller relying on maxContentLength. paracord sets neither; the responses are buffered JSON from discord.com."
  },
  "axios|GHSA-w9j2-pvgh-6h63": {
    "disp": "UNLOADED 0.21.4; ABSENT 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: The gadget is mergeConfig's `prop in config2` test for validateStatus. paracord puts validateStatus: null on every request as an own key (ApiRequest config getter), so the own value is taken and the prototype is never consulted; paracord judges the status itself."
  },
  "axios|GHSA-wf5p-g6vw-rhxx": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "axios 0.21.4 only. Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it."
  },
  "axios|GHSA-xhjh-pmcv-23jw": {
    "disp": "UNLOADED 0.21.4; ABSENT 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: Needs query params with attacker-chosen values for axios to serialise. paracord passes params: undefined on the six calls the site makes through paracord's Api (src/utils/discord.ts getApi); ids go in the path."
  },
  "axios|GHSA-xx6v-rp6x-q39c": {
    "disp": "UNLOADED 0.21.4; ABSENT 1.6.2",
    "ships": "none 0.21.4; server 1.6.2",
    "how": "0.21.4: Never loaded. Installed under paracord > pm2 > @pm2/js-api, which only pm2's lib/API/pm2-plus/PM2IO.js requires, and only pm2's command-line entry lib/binaries/CLI.js requires that. Requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 1.6.2: The XSRF token logic runs only in axios's browser adapter. This copy runs on the server through the Node http adapter, which reads no cookie."
  },
  "basic-ftp|GHSA-5pm8-86m8-9m6r": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > @pm2/agent > proxy-agent, which @pm2/agent requires only in src/Utility.js and src/transporters/WebsocketTransport.js, parts of its InteractorDaemon process. Requiring paracord in an export of 4dcbf7d loads two @pm2/agent files, constants.js and src/InteractorClient.js, and 0 files of basic-ftp (reached through pac-proxy-agent > get-uri)."
  },
  "basic-ftp|GHSA-5rq4-664w-9x2c": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > @pm2/agent > proxy-agent, which @pm2/agent requires only in src/Utility.js and src/transporters/WebsocketTransport.js, parts of its InteractorDaemon process. Requiring paracord in an export of 4dcbf7d loads two @pm2/agent files, constants.js and src/InteractorClient.js, and 0 files of basic-ftp (reached through pac-proxy-agent > get-uri)."
  },
  "basic-ftp|GHSA-6v7q-wjvx-w8wg": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > @pm2/agent > proxy-agent, which @pm2/agent requires only in src/Utility.js and src/transporters/WebsocketTransport.js, parts of its InteractorDaemon process. Requiring paracord in an export of 4dcbf7d loads two @pm2/agent files, constants.js and src/InteractorClient.js, and 0 files of basic-ftp (reached through pac-proxy-agent > get-uri)."
  },
  "basic-ftp|GHSA-c475-qrg2-pj4r": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > @pm2/agent > proxy-agent, which @pm2/agent requires only in src/Utility.js and src/transporters/WebsocketTransport.js, parts of its InteractorDaemon process. Requiring paracord in an export of 4dcbf7d loads two @pm2/agent files, constants.js and src/InteractorClient.js, and 0 files of basic-ftp (reached through pac-proxy-agent > get-uri)."
  },
  "basic-ftp|GHSA-r4jh-29pc-gfqr": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > @pm2/agent > proxy-agent, which @pm2/agent requires only in src/Utility.js and src/transporters/WebsocketTransport.js, parts of its InteractorDaemon process. Requiring paracord in an export of 4dcbf7d loads two @pm2/agent files, constants.js and src/InteractorClient.js, and 0 files of basic-ftp (reached through pac-proxy-agent > get-uri)."
  },
  "basic-ftp|GHSA-rp42-5vxx-qpwr": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > @pm2/agent > proxy-agent, which @pm2/agent requires only in src/Utility.js and src/transporters/WebsocketTransport.js, parts of its InteractorDaemon process. Requiring paracord in an export of 4dcbf7d loads two @pm2/agent files, constants.js and src/InteractorClient.js, and 0 files of basic-ftp (reached through pac-proxy-agent > get-uri)."
  },
  "basic-ftp|GHSA-rpmf-866q-6p89": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > @pm2/agent > proxy-agent, which @pm2/agent requires only in src/Utility.js and src/transporters/WebsocketTransport.js, parts of its InteractorDaemon process. Requiring paracord in an export of 4dcbf7d loads two @pm2/agent files, constants.js and src/InteractorClient.js, and 0 files of basic-ftp (reached through pac-proxy-agent > get-uri)."
  },
  "follow-redirects|GHSA-cxjh-pqwp-8mfp": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "Loaded by axios 1.6.2 and used as the transport of the six calls the site makes through paracord's Api (src/utils/discord.ts getApi). Needs a Proxy-Authorization header on the request and a redirect to another host. paracord sets no such header and configures no proxy, and the only origin is the constant discord.com. The serving host's proxy environment variables were not read."
  },
  "follow-redirects|GHSA-jchw-25xp-jwwc": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "Loaded by axios 1.6.2 and used as the transport of the six calls the site makes through paracord's Api (src/utils/discord.ts getApi). Needs an attacker-chosen request URL or redirect Location that new URL() rejects. The request URL is https://discord.com/api/v10 plus a path that starts with the literal guilds/ or channels/, and a Location could only come from Discord."
  },
  "follow-redirects|GHSA-r4q5-vmmm-2653": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "Loaded by axios 1.6.2 and used as the transport of the six calls the site makes through paracord's Api (src/utils/discord.ts getApi). Needs a custom authentication header and a redirect to another domain. The bot token travels in Authorization, which this version strips on such a redirect; the other headers paracord sets are User-Agent, Content-Type, X-RateLimit-Precision and Accept-Encoding."
  },
  "ip|GHSA-2p57-rm9w-gvfp": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > @pm2/agent > proxy-agent, which @pm2/agent requires only in src/Utility.js and src/transporters/WebsocketTransport.js, parts of its InteractorDaemon process. Requiring paracord in an export of 4dcbf7d loads two @pm2/agent files, constants.js and src/InteractorClient.js, and 0 files of ip: neither 1.1.8 (through pac-proxy-agent > pac-resolver) nor 2.0.0 (through socks-proxy-agent > socks)."
  },
  "ip|GHSA-78xj-cgh5-2h22": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > @pm2/agent > proxy-agent, which @pm2/agent requires only in src/Utility.js and src/transporters/WebsocketTransport.js, parts of its InteractorDaemon process. Requiring paracord in an export of 4dcbf7d loads two @pm2/agent files, constants.js and src/InteractorClient.js, and 0 files of ip: neither 1.1.8 (through pac-proxy-agent > pac-resolver) nor 2.0.0 (through socks-proxy-agent > socks)."
  },
  "pm2|GHSA-x5gf-qvw8-r2rm": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "paracord's root entry requires pm2 (clients/Paracord/ShardLauncher.js), so pm2 5.3.0 and its lib/tools/Config.js load on the server. The slow expression is reached only when pm2 validates an app configuration it is asked to start, and only paracord's ShardLauncher asks; the site imports only Api and isApiError from paracord, and no file under src or bot names pm2."
  },
  "protobufjs|GHSA-2pr8-phx7-x9h3": {
    "disp": "UNLOADED 7.2.4; ABSENT 7.5.4",
    "ships": "none 7.2.4; server 7.5.4",
    "how": "7.2.4: Never loaded. It is paracord's own protobufjs dependency, and no file in paracord's dist names protobufjs (grep -rlF protobufjs dist: none); requiring paracord in an export of 4dcbf7d loads 0 files of it. | 7.5.4: Loaded on the server through paracord > @grpc/proto-loader. The advisory needs a schema or JSON descriptor an attacker influences. The only schema it ever reads is its own google/protobuf/descriptor.json, at load; paracord's two .proto files are parsed only when an RPC service is created (createRequestService, createRateLimitService, addService), which the site never does."
  },
  "protobufjs|GHSA-66ff-xgx4-vchm": {
    "disp": "UNLOADED 7.2.4; ABSENT 7.5.4",
    "ships": "none 7.2.4; server 7.5.4",
    "how": "7.2.4: Never loaded. It is paracord's own protobufjs dependency, and no file in paracord's dist names protobufjs (grep -rlF protobufjs dist: none); requiring paracord in an export of 4dcbf7d loads 0 files of it. | 7.5.4: Loaded on the server through paracord > @grpc/proto-loader. The advisory needs a descriptor an attacker influences and a toObject conversion. The only schema it ever reads is its own google/protobuf/descriptor.json, at load; paracord's two .proto files are parsed only when an RPC service is created (createRequestService, createRateLimitService, addService), which the site never does."
  },
  "protobufjs|GHSA-685m-2w69-288q": {
    "disp": "UNLOADED 7.2.4; ABSENT 7.5.4",
    "ships": "none 7.2.4; server 7.5.4",
    "how": "7.2.4: Never loaded. It is paracord's own protobufjs dependency, and no file in paracord's dist names protobufjs (grep -rlF protobufjs dist: none); requiring paracord in an export of 4dcbf7d loads 0 files of it. | 7.5.4: Loaded on the server through paracord > @grpc/proto-loader. The advisory needs attacker-supplied protobuf binary to decode. No protobuf message is ever decoded, encoded or converted: that happens only on a gRPC channel, and the site opens none (api.hasRequestService and api.hasRateLimitService both false after new Api(token))."
  },
  "protobufjs|GHSA-75px-5xx7-5xc7": {
    "disp": "UNLOADED 7.2.4; ABSENT 7.5.4",
    "ships": "none 7.2.4; server 7.5.4",
    "how": "7.2.4: Never loaded. It is paracord's own protobufjs dependency, and no file in paracord's dist names protobufjs (grep -rlF protobufjs dist: none); requiring paracord in an export of 4dcbf7d loads 0 files of it. | 7.5.4: Loaded on the server through paracord > @grpc/proto-loader. The advisory's gadget is in the generated encode and decode functions, built when a message type is first encoded or decoded. No protobuf message is ever decoded, encoded or converted: that happens only on a gRPC channel, and the site opens none (api.hasRequestService and api.hasRateLimitService both false after new Api(token)). The one generator that runs is Type.generateConstructor, 33 calls at load from proto-loader over protobufjs's own descriptor types."
  },
  "protobufjs|GHSA-f38q-mgvj-vph7": {
    "disp": "UNLOADED 7.2.4; ABSENT 7.5.4",
    "ships": "none 7.2.4; server 7.5.4",
    "how": "7.2.4: Never loaded. It is paracord's own protobufjs dependency, and no file in paracord's dist names protobufjs (grep -rlF protobufjs dist: none); requiring paracord in an export of 4dcbf7d loads 0 files of it. | 7.5.4: Loaded on the server through paracord > @grpc/proto-loader. The advisory needs a schema or JSON descriptor an attacker influences. The only schema it ever reads is its own google/protobuf/descriptor.json, at load; paracord's two .proto files are parsed only when an RPC service is created (createRequestService, createRateLimitService, addService), which the site never does."
  },
  "protobufjs|GHSA-fx83-v9x8-x52w": {
    "disp": "UNLOADED 7.2.4; ABSENT 7.5.4",
    "ships": "none 7.2.4; server 7.5.4",
    "how": "7.2.4: Never loaded. It is paracord's own protobufjs dependency, and no file in paracord's dist names protobufjs (grep -rlF protobufjs dist: none); requiring paracord in an export of 4dcbf7d loads 0 files of it. | 7.5.4: Loaded on the server through paracord > @grpc/proto-loader. The advisory needs a message constructed from an object an attacker controls. No protobuf message is ever decoded, encoded or converted: that happens only on a gRPC channel, and the site opens none (api.hasRequestService and api.hasRateLimitService both false after new Api(token))."
  },
  "protobufjs|GHSA-h755-8qp9-cq85": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "protobufjs 7.2.4 only; the 7.5.4 copy that does load is outside this advisory's range. Never loaded. It is paracord's own protobufjs dependency, and no file in paracord's dist names protobufjs (grep -rlF protobufjs dist: none); requiring paracord in an export of 4dcbf7d loads 0 files of it."
  },
  "protobufjs|GHSA-j3f2-48v5-ccww": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "protobufjs 7.5.4 only. Loaded on the server through paracord > @grpc/proto-loader. The advisory needs .proto text an attacker influences. The only schema it ever reads is its own google/protobuf/descriptor.json, at load; paracord's two .proto files are parsed only when an RPC service is created (createRequestService, createRateLimitService, addService), which the site never does."
  },
  "protobufjs|GHSA-jggg-4jg4-v7c6": {
    "disp": "UNLOADED 7.2.4; ABSENT 7.5.4",
    "ships": "none 7.2.4; server 7.5.4",
    "how": "7.2.4: Never loaded. It is paracord's own protobufjs dependency, and no file in paracord's dist names protobufjs (grep -rlF protobufjs dist: none); requiring paracord in an export of 4dcbf7d loads 0 files of it. | 7.5.4: Loaded on the server through paracord > @grpc/proto-loader. The advisory needs a JSON descriptor an attacker supplies. The only schema it ever reads is its own google/protobuf/descriptor.json, at load; paracord's two .proto files are parsed only when an RPC service is created (createRequestService, createRateLimitService, addService), which the site never does."
  },
  "protobufjs|GHSA-jvwf-75h9-cwgg": {
    "disp": "UNLOADED 7.2.4; ABSENT 7.5.4",
    "ships": "none 7.2.4; server 7.5.4",
    "how": "7.2.4: Never loaded. It is paracord's own protobufjs dependency, and no file in paracord's dist names protobufjs (grep -rlF protobufjs dist: none); requiring paracord in an export of 4dcbf7d loads 0 files of it. | 7.5.4: Loaded on the server through paracord > @grpc/proto-loader. The advisory needs a schema or JSON descriptor an attacker influences. The only schema it ever reads is its own google/protobuf/descriptor.json, at load; paracord's two .proto files are parsed only when an RPC service is created (createRequestService, createRateLimitService, addService), which the site never does."
  },
  "protobufjs|GHSA-q6x5-8v7m-xcrf": {
    "disp": "UNLOADED 7.2.4; ABSENT 7.5.4",
    "ships": "none 7.2.4; server 7.5.4",
    "how": "7.2.4: Never loaded. It is paracord's own protobufjs dependency, and no file in paracord's dist names protobufjs (grep -rlF protobufjs dist: none); requiring paracord in an export of 4dcbf7d loads 0 files of it. | 7.5.4: Loaded on the server through paracord > @grpc/proto-loader. The advisory needs attacker-supplied protobuf binary to decode. No protobuf message is ever decoded, encoded or converted: that happens only on a gRPC channel, and the site opens none (api.hasRequestService and api.hasRateLimitService both false after new Api(token))."
  },
  "protobufjs|GHSA-wcpc-wj8m-hjx6": {
    "disp": "UNLOADED 7.2.4; ABSENT 7.5.4",
    "ships": "none 7.2.4; server 7.5.4",
    "how": "7.2.4: Never loaded. It is paracord's own protobufjs dependency, and no file in paracord's dist names protobufjs (grep -rlF protobufjs dist: none); requiring paracord in an export of 4dcbf7d loads 0 files of it. | 7.5.4: Loaded on the server through paracord > @grpc/proto-loader. The advisory needs attacker-supplied protobuf binary decoded and converted to JSON. No protobuf message is ever decoded, encoded or converted: that happens only on a gRPC channel, and the site opens none (api.hasRequestService and api.hasRateLimitService both false after new Api(token))."
  },
  "protobufjs|GHSA-xq3m-2v4x-88gg": {
    "disp": "UNLOADED 7.2.4; ABSENT 7.5.4",
    "ships": "none 7.2.4; server 7.5.4",
    "how": "7.2.4: Never loaded. It is paracord's own protobufjs dependency, and no file in paracord's dist names protobufjs (grep -rlF protobufjs dist: none); requiring paracord in an export of 4dcbf7d loads 0 files of it. | 7.5.4: Loaded on the server through paracord > @grpc/proto-loader. The advisory needs a protobuf definition or JSON descriptor an attacker controls. The only schema it ever reads is its own google/protobuf/descriptor.json, at load; paracord's two .proto files are parsed only when an RPC service is created (createRequestService, createRateLimitService, addService), which the site never does."
  },
  "semver|GHSA-c2qf-rxjj-qqgw": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. The 6.3.0 copy is installed under paracord > pm2 > @pm2/io, which pm2 requires only in lib/API/Serve.js and lib/ProcessUtils.js, files that run inside processes pm2 launches. Requiring paracord in an export of 4dcbf7d loads semver 7.5.4 for pm2 itself and 0 files of 6.3.0."
  },
  "systeminformation|GHSA-3f7j-7jwc-fxfj": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > pm2-sysmonit, which pm2 names only in lib/API/Extra.js launchSysMonitoring (require.resolve, to start it as a pm2-managed process). The site starts no pm2 daemon and calls no pm2 method; requiring paracord in an export of 4dcbf7d loads 0 files of systeminformation. Its files are in the two server functions' file traces, so they ship, but nothing requires them."
  },
  "systeminformation|GHSA-4vjg-vx72-qq4g": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > pm2-sysmonit, which pm2 names only in lib/API/Extra.js launchSysMonitoring (require.resolve, to start it as a pm2-managed process). The site starts no pm2 daemon and calls no pm2 method; requiring paracord in an export of 4dcbf7d loads 0 files of systeminformation. Its files are in the two server functions' file traces, so they ship, but nothing requires them."
  },
  "systeminformation|GHSA-5vv4-hvf7-2h46": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > pm2-sysmonit, which pm2 names only in lib/API/Extra.js launchSysMonitoring (require.resolve, to start it as a pm2-managed process). The site starts no pm2 daemon and calls no pm2 method; requiring paracord in an export of 4dcbf7d loads 0 files of systeminformation. Its files are in the two server functions' file traces, so they ship, but nothing requires them."
  },
  "systeminformation|GHSA-5xpp-75jx-m839": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > pm2-sysmonit, which pm2 names only in lib/API/Extra.js launchSysMonitoring (require.resolve, to start it as a pm2-managed process). The site starts no pm2 daemon and calls no pm2 method; requiring paracord in an export of 4dcbf7d loads 0 files of systeminformation. Its files are in the two server functions' file traces, so they ship, but nothing requires them."
  },
  "systeminformation|GHSA-7648-jmwf-vw7j": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > pm2-sysmonit, which pm2 names only in lib/API/Extra.js launchSysMonitoring (require.resolve, to start it as a pm2-managed process). The site starts no pm2 daemon and calls no pm2 method; requiring paracord in an export of 4dcbf7d loads 0 files of systeminformation. Its files are in the two server functions' file traces, so they ship, but nothing requires them."
  },
  "systeminformation|GHSA-9c88-49p5-5ggf": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > pm2-sysmonit, which pm2 names only in lib/API/Extra.js launchSysMonitoring (require.resolve, to start it as a pm2-managed process). The site starts no pm2 daemon and calls no pm2 method; requiring paracord in an export of 4dcbf7d loads 0 files of systeminformation. Its files are in the two server functions' file traces, so they ship, but nothing requires them."
  },
  "systeminformation|GHSA-cvv5-9h9w-qp2m": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > pm2-sysmonit, which pm2 names only in lib/API/Extra.js launchSysMonitoring (require.resolve, to start it as a pm2-managed process). The site starts no pm2 daemon and calls no pm2 method; requiring paracord in an export of 4dcbf7d loads 0 files of systeminformation. Its files are in the two server functions' file traces, so they ship, but nothing requires them."
  },
  "systeminformation|GHSA-hvx9-hwr7-wjj9": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > pm2-sysmonit, which pm2 names only in lib/API/Extra.js launchSysMonitoring (require.resolve, to start it as a pm2-managed process). The site starts no pm2 daemon and calls no pm2 method; requiring paracord in an export of 4dcbf7d loads 0 files of systeminformation. Its files are in the two server functions' file traces, so they ship, but nothing requires them."
  },
  "systeminformation|GHSA-wphj-fx3q-84ch": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. Installed under paracord > pm2 > pm2-sysmonit, which pm2 names only in lib/API/Extra.js launchSysMonitoring (require.resolve, to start it as a pm2-managed process). The site starts no pm2 daemon and calls no pm2 method; requiring paracord in an export of 4dcbf7d loads 0 files of systeminformation. Its files are in the two server functions' file traces, so they ship, but nothing requires them."
  }
}
```

## Amended dispositions

These are complete replacement values for 17 keys that were in `tools/website-audit-dispositions.json` before this review. Each names every version the audit at `4dcbf7d` lists for its advisory. None is reached. The block is `out/amended-dispositions-4dcbf7d.json`, written by `make-amended.js`, which fails unless each value names exactly the audit's installed versions.

14 of the 17 are the keys of I-2, whose advisories also install under `paracord`. The other 3 have no paracord path and were added on steering's ask: `ws|GHSA-58qx-3vcg-4xpx`, which carried the same 8.13.0 sentence as the two ws keys, and `js-cookie|GHSA-qjx8-664m-686j` and `source-map-js|GHSA-68fv-2mgg-jv7q`, whose entries left an installed version unnamed. Their entries as they stood are in `out/three-more-keys-before-amendment-4dcbf7d.txt`.

What I read myself for these values: the installed copies and their dependents in a fresh export; pm2's `Common.parseConfig` and yamljs's two command-line scripts; `@pm2/agent`'s one `require('ws')`; paracord's two files that require ws; `@vercel/functions`' dynamic import in its websocket helper and the site's one import from it (`waitUntil`, `src/server/api/utils/shared.ts`); `next.config.js` and the `@next/bundle-analyzer` wrapper; the `uuid` calls in `@smithy/middleware-retry` and next-auth; every `js-cookie` and `react-use` import and every `Cookies.` call under `src`; which postcss copy holds which source-map-js, and which of Next's files require postcss; and a second production build of the export for what its chunks and file traces carry (`build-markers.js`, output `out/build-markers-4dcbf7d.txt`). The ws 7.5.9 sentence is carried word for word from the current entries.

Two judgements differ from the entries they replace. For js-cookie the old entry gave one disposition, ABSENT in the browser, for both copies: the 2.2.1 copy is in no chunk at all, and the 3.0.5 copy is in a server-rendering chunk as well as a browser chunk, so its `ships` is `both`. For source-map-js the old entry named only the copy under tailwindcss; the 1.2.1 copy under `next > postcss` is build-time too.

```json
{
  "brace-expansion|GHSA-3jxr-9vmj-r5cp": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. The one installed copy in the advisory's range, 1.1.11, is under paracord > pm2 > yamljs > glob > minimatch. pm2 requires yamljs only inside Common.parseConfig (lib/Common.js), its config-file parser, and yamljs requires glob only in its two command-line scripts (cli/json2yaml.js, cli/yaml2json.js). The site calls no pm2 method; requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of yamljs, glob, minimatch or brace-expansion."
  },
  "brace-expansion|GHSA-6j4f-fj2g-mc7p": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. The one installed copy in the advisory's range, 1.1.11, is under paracord > pm2 > yamljs > glob > minimatch. pm2 requires yamljs only inside Common.parseConfig (lib/Common.js), its config-file parser, and yamljs requires glob only in its two command-line scripts (cli/json2yaml.js, cli/yaml2json.js). The site calls no pm2 method; requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of yamljs, glob, minimatch or brace-expansion."
  },
  "brace-expansion|GHSA-f886-m6hf-6m8v": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. The one installed copy in the advisory's range, 1.1.11, is under paracord > pm2 > yamljs > glob > minimatch. pm2 requires yamljs only inside Common.parseConfig (lib/Common.js), its config-file parser, and yamljs requires glob only in its two command-line scripts (cli/json2yaml.js, cli/yaml2json.js). The site calls no pm2 method; requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of yamljs, glob, minimatch or brace-expansion."
  },
  "brace-expansion|GHSA-mh99-v99m-4gvg": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. The one installed copy in the advisory's range, 1.1.11, is under paracord > pm2 > yamljs > glob > minimatch. pm2 requires yamljs only inside Common.parseConfig (lib/Common.js), its config-file parser, and yamljs requires glob only in its two command-line scripts (cli/json2yaml.js, cli/yaml2json.js). The site calls no pm2 method; requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of yamljs, glob, minimatch or brace-expansion."
  },
  "brace-expansion|GHSA-q2hr-2g5m-vwhr": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. The one installed copy in the advisory's range, 1.1.11, is under paracord > pm2 > yamljs > glob > minimatch. pm2 requires yamljs only inside Common.parseConfig (lib/Common.js), its config-file parser, and yamljs requires glob only in its two command-line scripts (cli/json2yaml.js, cli/yaml2json.js). The site calls no pm2 method; requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of yamljs, glob, minimatch or brace-expansion."
  },
  "brace-expansion|GHSA-qhr7-859c-m2p7": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. The one installed copy in the advisory's range, 1.1.11, is under paracord > pm2 > yamljs > glob > minimatch. pm2 requires yamljs only inside Common.parseConfig (lib/Common.js), its config-file parser, and yamljs requires glob only in its two command-line scripts (cli/json2yaml.js, cli/yaml2json.js). The site calls no pm2 method; requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of yamljs, glob, minimatch or brace-expansion."
  },
  "brace-expansion|GHSA-rgw5-rvv9-x895": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. The one installed copy in the advisory's range, 1.1.11, is under paracord > pm2 > yamljs > glob > minimatch. pm2 requires yamljs only inside Common.parseConfig (lib/Common.js), its config-file parser, and yamljs requires glob only in its two command-line scripts (cli/json2yaml.js, cli/yaml2json.js). The site calls no pm2 method; requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of yamljs, glob, minimatch or brace-expansion."
  },
  "brace-expansion|GHSA-v6h2-p8h4-qcjw": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. The one installed copy in the advisory's range, 1.1.11, is under paracord > pm2 > yamljs > glob > minimatch. pm2 requires yamljs only inside Common.parseConfig (lib/Common.js), its config-file parser, and yamljs requires glob only in its two command-line scripts (cli/json2yaml.js, cli/yaml2json.js). The site calls no pm2 method; requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of yamljs, glob, minimatch or brace-expansion."
  },
  "js-cookie|GHSA-qjx8-664m-686j": {
    "disp": "UNLOADED 2.2.1; ABSENT 3.0.5",
    "ships": "none 2.2.1; both 3.0.5",
    "how": "2.2.1: Not bundled. The 2.2.1 copy belongs to react-use's useCookie hook (lib/useCookie.js, esm/useCookie.js). No file under src names useCookie, and in a production build of 4dcbf7d the copy's own strings (noConflict, .getJSON=) are in 0 browser chunks and 0 server chunks. | 3.0.5: The website calls only Cookies.get (CookieConsent.tsx, getClientSessionCookie.ts). The advisory needs a JSON-derived attributes object passed to set, remove, withAttributes or withConverter, and the site calls none of them. The copy is in one browser chunk and one server-rendering chunk of that build."
  },
  "minimatch|GHSA-23c5-xmqv-rm74": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. The one installed copy in the advisory's range, 3.1.2, is under paracord > pm2 > yamljs > glob. pm2 requires yamljs only inside Common.parseConfig (lib/Common.js), its config-file parser, and yamljs requires glob only in its two command-line scripts (cli/json2yaml.js, cli/yaml2json.js). The site calls no pm2 method; requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of yamljs, glob, minimatch or brace-expansion."
  },
  "minimatch|GHSA-3ppc-4f35-3m26": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. The one installed copy in the advisory's range, 3.1.2, is under paracord > pm2 > yamljs > glob. pm2 requires yamljs only inside Common.parseConfig (lib/Common.js), its config-file parser, and yamljs requires glob only in its two command-line scripts (cli/json2yaml.js, cli/yaml2json.js). The site calls no pm2 method; requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of yamljs, glob, minimatch or brace-expansion."
  },
  "minimatch|GHSA-7r86-cg39-jmmj": {
    "disp": "UNLOADED",
    "ships": "none",
    "how": "Never loaded. The one installed copy in the advisory's range, 3.1.2, is under paracord > pm2 > yamljs > glob. pm2 requires yamljs only inside Common.parseConfig (lib/Common.js), its config-file parser, and yamljs requires glob only in its two command-line scripts (cli/json2yaml.js, cli/yaml2json.js). The site calls no pm2 method; requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of yamljs, glob, minimatch or brace-expansion."
  },
  "source-map-js|GHSA-68fv-2mgg-jv7q": {
    "disp": "BUILD 1.0.2; BUILD 1.2.1",
    "ships": "build 1.0.2; build 1.2.1",
    "how": "1.0.2: Under tailwindcss 3.2.4 > postcss 8.4.31, which runs from postcss.config.js while the stylesheets are built. | 1.2.1: Under next > postcss 8.5.23, which next requires only in its build-time webpack CSS loaders and plugins (dist/build/webpack). Both: the advisory needs an indexed source map an attacker supplies; postcss reads only the repository's own stylesheets and its dependencies', at build time. In a production build of 4dcbf7d no file trace of a server function names postcss or source-map-js (0 of 21), and no browser or server chunk carries SourceMapConsumer or SourceMapGenerator."
  },
  "uuid|GHSA-w5hq-g745-h8pq": {
    "disp": "UNLOADED 3.4.0; ABSENT 8.3.2",
    "ships": "none 3.4.0; server 8.3.2",
    "how": "3.4.0: Never loaded. Installed under paracord > pm2 > @pm2/io > @opencensus/core, and pm2 requires @pm2/io only in lib/API/Serve.js and lib/ProcessUtils.js, files that run inside processes pm2 launches; requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of @pm2/io, @opencensus or uuid. | 8.3.2: The advisory needs v3, v5 or v6 called with a caller-supplied buffer. The two users of this copy call v4() with no argument: the AWS retry middleware (@smithy/middleware-retry retryMiddleware.js and StandardRetryStrategy.js) and next-auth's jwt/index.js."
  },
  "ws|GHSA-3h5v-q93c-6h6q": {
    "disp": "UNLOADED 7.4.6; BUILD 7.5.9; ABSENT 8.13.0",
    "ships": "none 7.4.6; build 7.5.9; server 8.13.0",
    "how": "7.4.6: Never loaded. Installed under paracord > pm2 > @pm2/agent, which requires ws only in src/transporters/WebsocketTransport.js, part of its InteractorDaemon process; requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 7.5.9: The 7.5.9 copy belongs to webpack-bundle-analyzer, which @next/bundle-analyzer requires only when ANALYZE=true on a webpack build. | 8.13.0: Loaded on the server: paracord's root entry requires its Gateway modules (clients/Gateway/structures/Websocket.js and Session.js), which require ws. @vercel/functions also imports it, dynamically, inside its websocket helper, which the website never calls (it imports only waitUntil). The advisory needs a ws server receiving a request. No WebSocket server or client is ever created: the site imports only Api and isApiError from paracord, so paracord's Gateway, its only user of ws, is never constructed."
  },
  "ws|GHSA-58qx-3vcg-4xpx": {
    "disp": "ABSENT",
    "ships": "server",
    "how": "Loaded on the server: paracord's root entry requires its Gateway modules (clients/Gateway/structures/Websocket.js and Session.js), which require ws. @vercel/functions also imports it, dynamically, inside its websocket helper, which the website never calls (it imports only waitUntil). The advisory needs websocket.close() called with a TypedArray reason. No WebSocket server or client is ever created: the site imports only Api and isApiError from paracord, so paracord's Gateway, its only user of ws, is never constructed."
  },
  "ws|GHSA-96hv-2xvq-fx4p": {
    "disp": "UNLOADED 7.4.6; BUILD 7.5.9; ABSENT 8.13.0",
    "ships": "none 7.4.6; build 7.5.9; server 8.13.0",
    "how": "7.4.6: Never loaded. Installed under paracord > pm2 > @pm2/agent, which requires ws only in src/transporters/WebsocketTransport.js, part of its InteractorDaemon process; requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of it. | 7.5.9: The 7.5.9 copy belongs to webpack-bundle-analyzer, which @next/bundle-analyzer requires only when ANALYZE=true on a webpack build. | 8.13.0: Loaded on the server: paracord's root entry requires its Gateway modules (clients/Gateway/structures/Websocket.js and Session.js), which require ws. @vercel/functions also imports it, dynamically, inside its websocket helper, which the website never calls (it imports only waitUntil). The advisory needs an open WebSocket connection whose peer sends the fragments. No WebSocket server or client is ever created: the site imports only Api and isApiError from paracord, so paracord's Gateway, its only user of ws, is never constructed."
  }
}
```

## Required Controls

None for this verdict. M-001 is a recommendation with a fix described; whether and when to take it is the owner's scoping.

## Testing Recommendations

- If the axios resolution is raised, exercise the six Discord calls on a local build (a guild page, its channels and webhooks, and "get message from URL") and read `pnpm audit --prod` again for the axios and follow-redirects keys.
- A review of the site's own server code for a prototype-pollution source would settle M-001's condition either way. It is a code review (Phase 2), outside this dependency review.

## Compliance Mapping

| Requirement | Standard | Status | Notes |
|-------------|----------|--------|-------|
| A06:2021 Vulnerable and Outdated Components | OWASP Top 10 | Partly met | 74 advisories open in the lockfile through one git dependency; none reached, 8 conditional. |
| V14.2.1 Components are up to date | OWASP ASVS 4.0 | Not met | axios 1.6.2, protobufjs 7.5.4, `@grpc/grpc-js` 1.14.3 and pm2 5.3.0 are behind their patched versions. |
| 16.5 Use up-to-date and trusted third-party software components | CIS Controls v8 | Partly met | The dependency is pinned by full commit SHA; its own dependencies resolve to old versions in the lockfile. |

## Assumptions and limits

- **The deployed bundle was not read.** The evidence is a local production build of the same commit. Vercel builds from the same lockfile; a different bundler result there would change what ships, not what loads when `paracord` is required.
- **The serving host's environment was not read.** Three ABSENT dispositions about proxies (axios GHSA-p92q-9vqr-4j8v and GHSA-j5f8-grm9-p9fc, follow-redirects GHSA-cxjh-pqwp-8mfp) rest on the fixed origin discord.com and say so in their `how`.
- **Advisory text was read from the audit's own JSON** (title, ranges and the first 800 characters of each overview), not from each advisory page.
- **No request left this box for a production name.** The load probes ran with only loopback up (`unshare -rn`) and sent nothing. `pnpm audit` asked the npm registry, as the audit tool itself does.

## Process record

- **Evidence placement.** The probes and their outputs are under `verification/website-audit-paracord/security/`, following the lifecycle skill's rule for cited captures and the precedent `verification/website-deps-review/security/`. The brief names `security/` as this stage's only write target, so this placement is flagged here for steering.
- **Re-issued commands.** Two Bash calls were refused by a control this session did not install, and were re-issued in a form that names their true target, as `~/.claude/CLAUDE.md` allows: a `git grep` over website `4dcbf7d`, re-issued as `git -C /usr/local/bin/hooks/website grep -n paracord 4dcbf7d -- src package.json next.config.js vercel.json`; and a recursive `grep` over the scratchpad export, re-issued with the export's literal absolute path in place of a `cd` and a relative path.
- **A probe that exited 1.** The first load trace (`require-trace.js`, output `out/require-trace-paracord-4dcbf7d.txt`) wrote its output and then exited 1: pm2 tried a Unix socket under the scratch home, whose path is longer than a socket path allows. Its file list is still used above for which pm2 and `@pm2/agent` files load. It counted 404 files where the later probe counts 397; the 7 extra are mkdirp's, loaded because that first run had to create pm2's home directories. The later probes ran with the scratch home bind-mounted on a short path inside their own namespace and exited 0.
- **Set up and removed.** A `git archive` export of website `4dcbf7d` with its own offline install (`out/isolated-install-4dcbf7d.log`, exit 0) and one production build, all in this session's scratchpad. No server, database or container was started. The scratchpad entries are removed at run end.
- **Second export, 08:4xZ.** The first export was removed at the first hand-back, so the reads for "Amended dispositions" used a second `git archive` export of `4dcbf7d` with its own offline install (exit 0), also in the scratchpad and also removed. Nothing was built or run from it.
- **Third export, 08:5xZ.** For the three added keys: another `git archive` export of `4dcbf7d` with its own offline install (exit 0) and one production build (`out/next-build-2-4dcbf7d.log`, exit 0), in the scratchpad and removed afterwards. A first marker for the js-cookie 2.2.1 copy, the string getJSON, matched `guildWidgetJSON` in discord-api-types; the recorded run uses `.getJSON=` and `noConflict`.
- **Record check at session start.** `node tools/check-repo.js` reported one new failure, the brief's link to this document before it existed.
