'use strict';

const REVIEW = 'reviewed';

const fs = require('node:fs');
const http = require('node:http');
const https = require('node:https');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');

const HERE = __dirname;
const ESTATE = path.join(os.homedir(), '.claude', 'skills', 'discord-test-browser', 'test-estate.json');
const KEPT_ACCOUNT = 'test account 1';
const PRODUCTION_HOSTS = ['hooks.gg'];
const DISCORD_HOSTS = ['discord.com', 'discordapp.com'];
const DISCORD_API = 'https://discord.com/api/v10';
const WEBHOOK_PATH = /^\/api(?:\/v\d+)?\/webhooks\/(\d{1,20})\/([A-Za-z0-9_-]{1,200})(?:\/messages\/(\d{1,20}))?$/;
const GUILD_READ_TIMEOUT_MS = 15000;
const RELAY_TIMEOUT_MS = 30000;
const RELAY_REQUEST_DROPPED = new Set(['host', 'cookie', 'connection', 'keep-alive', 'content-length', 'transfer-encoding', 'proxy-connection', 'upgrade']);
const RELAY_RESPONSE_DROPPED = new Set(['set-cookie', 'content-length', 'transfer-encoding', 'connection', 'keep-alive']);
const RESOLVER_SWITCH = '--host-resolver-rules=';
const MODES = ['signed-out', 'kept', 'second-account'];
const CACHE_DIRS = ['Default/Cache', 'Default/Code Cache', 'Default/GPUCache', 'Default/DawnGraphiteCache', 'Default/DawnWebGPUCache', 'GPUPersistentCache'];
const CHROME = '/usr/bin/google-chrome';

const USAGE = `Review state: ${REVIEW}

Usage: node tools/walk-harness/walk-harness.js --steps <step file> --base <url> --mode <mode> --out <dir>
  [--param <name>=<value>]... [--served-commit <sha>] [--headed | --headless] [--step-timeout <s>]

Runs one step file against one base URL in one launch mode and writes <out>/result.json: one row per step
(pass or fail, what was observed, its evidence path) under a header that records the served URL read and
its status (and the commit, where --served-commit names it; no agent can read the commit a host serves),
the sign-in state read from <base>/api/auth/session before any step, the step file's sha256, and the
playwright-core and browser versions. <out> must not exist or be empty.

Modes:
  signed-out      a fresh, empty browser context; headless unless --headed.
  kept            test account 1's kept profile (its chrome_profile in test-estate.json); headed.
  second-account  the first other account in test-estate.json whose chrome_profile exists on disk; headed.
                  With none, the run writes status "unavailable" and exits 3.
Headed runs use $DISPLAY, or :0 when it is unset.

Before any step the run reads the session and stops when its state is not the one the step file declares
for the mode. It stops, touching nothing more and taking no screenshot, when any frame shows a Discord
login or authorize page or a human check (hCaptcha, Cloudflare): the owner answers those, by hand.

Writes: every non-GET the run makes is counted and listed in result.json with its host and whether that host
is production (${PRODUCTION_HOSTS.join(', ')} or a subdomain): from the browser to any origin, through one
interception on the browser itself, set up before the step's page exists, so a write from any page, frame or
worker is met, the step's first, blank page (a page opened after the interception; any page the browser
started with is closed first), its popups and frames, a shared worker and a page's beacon or keepalive
fetch as it unloads included; and from a step's
Node-side requests (context.request, page.request). A browser write's 307 or 308 hop is judged and counted as
a write of its own. A CORS preflight (an OPTIONS the browser sends with Access-Control-Request-Method) goes out
uncounted; the write it precedes is judged. A write a page makes as the run closes the browser (a pagehide
beacon at the end) is judged but may not leave; in a profile mode it neither leaves nor is counted. A host is read
lowercased with any trailing dot dropped. A write to production is let through and the run goes on: a test
step may save, delete or send on production as a test account. The header's production field says whether
the base, or where it lands after redirects, is production. A write to a Discord host (${DISCORD_HOSTS.join(', ')}
or a subdomain), on any run, leaves only when it is a webhook execute (POST /api[/v<n>]/webhooks/<id>/<token>),
message edit (PATCH .../<token>/messages/<message id>) or message delete (DELETE, the same path), spelled as
Discord spells it, and a GET of ${DISCORD_API}/webhooks/<id>/<token>, made just before the write, answers 200
with the guild_id of the agents' test server (servers[0].id in test-estate.json). Every other Discord write is
aborted before it leaves and fails the run. The read goes to discord.com alone. The browser cannot reach a
Discord host itself: a resolver rule (merged into the browser's switches, ahead of any others) makes each name
fail to resolve, and the run sets no proxy. The harness sends each request the browser makes to a Discord host
for it, after the judgement above for a write, without the browser's cookies and keeping none it is sent, and
hands the answer back to the page. So a Discord write the interception does not see fails in the browser and
is never sent. A body the browser does not hand over in full is refused. Every run checks its count against
the browser's own network log (a private temporary file outside <out>, holding URLs and so webhook tokens, read
when the browser has closed and deleted on every exit the process takes; a killed run's lasts until the next
run's start, which deletes every such log this user owns whose run's pid is not alive): a non-GET in the
log the interception did not let through stops the run ("unseen-write"), listed in result.json under
writes.unseen, and a log that cannot be read stops it too ("count-unverified"), as does one larger than Node's
string limit (about 512 MiB; 600 page loads made a 239 MB log). The browser's own report
uploads (Reporting API, Network Error Logging) are such writes. A webhook token is shown as
<token> wherever result.json or the stdout lines carry a webhooks/<id>/<token> path, its slashes raw,
backslash-escaped or percent-encoded at any depth; a token spelled any other way, and anything a screenshot
shows, is not hidden. A step's Node-side write does not follow redirects:
its 3xx comes back to the step, and a 3xx whose Location is a Discord write that would be refused fails the run
as a refused write. The guard
rests on the harness's own interception, so a step's route, routeFromHAR, routeWebSocket, unroute or unrouteAll,
on the context or any page, and its context.newCDPSession, throw "walk-harness refused"; context.browser() returns
null. Not seen: a WebSocket frame (Pusher), which the network log does not hold either; a WebRTC or
WebTransport send, which the run does not reconcile and whose presence in the network log is not measured;
code a step file runs outside the Playwright objects ctx hands it (its global fetch, any module it requires,
http, https, net and child_process among them, or any process it starts), and a step that goes around
those objects on purpose: their private, underscore-named members, or a method called through their prototype
(Object.getPrototypeOf(context).route.call(context, ...)), which the refusals above do not reach.

Refuses to start (exit 2) when the installed playwright-core differs from the exact pin in
tools/walk-harness/package.json (run "npm ci" there), when <out> is not empty, or when a running Chrome
holds the profile. A Chrome that rewrote its command line into one string (as one Playwright launches does) is
read as space-separated, so a profile path with a space in it is not matched there. A profile is closed after
the run, never signed out, and its cache files are emptied.

Exit: 0 every step passed; 1 a step failed or the run stopped; 2 usage or refusal; 3 mode unavailable.

Step file: a CommonJS module exporting
  { name, modes: { <mode>: { signedIn: true | false } }, params: [<name>...],
    steps: [ { id, mode, does, expect, run: async (ctx) => ({ pass, observed }) } ] }
A step that names a mode runs only in that mode; params are required. ctx holds page, context, base,
url(path), params, mode, session (the start read), getJson(path) (a GET through the browser's cookies,
returning { status, body }) and shot(name) (a screenshot into <out>, returning its path).`;

class Refusal extends Error {}

function parseArgs(argv) {
  const opts = { params: {}, headed: null, stepTimeout: 60 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const val = () => {
      if (i + 1 >= argv.length) throw new Refusal(`${a} needs a value`);
      return argv[++i];
    };
    if (a === '--help' || a === '-h') opts.help = true;
    else if (a === '--steps') opts.steps = val();
    else if (a === '--base') opts.base = val();
    else if (a === '--mode') opts.mode = val();
    else if (a === '--out') opts.out = val();
    else if (a === '--served-commit') opts.servedCommit = val();
    else if (a === '--headed') opts.headed = true;
    else if (a === '--headless') opts.headed = false;
    else if (a === '--step-timeout') opts.stepTimeout = Number(val());
    else if (a === '--param') {
      const p = val();
      const eq = p.indexOf('=');
      if (eq < 1) throw new Refusal(`--param takes <name>=<value>, got "${p}"`);
      opts.params[p.slice(0, eq)] = p.slice(eq + 1);
    } else throw new Refusal(`unknown argument "${a}"`);
  }
  if (opts.help) return opts;
  for (const k of ['steps', 'base', 'mode', 'out']) if (!opts[k]) throw new Refusal(`--${k} is required`);
  if (!MODES.includes(opts.mode)) throw new Refusal(`--mode must be one of ${MODES.join(', ')}`);
  let u;
  try {
    u = new URL(opts.base);
  } catch {
    throw new Refusal(`--base is not a URL: "${opts.base}"`);
  }
  if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new Refusal('--base must be http or https');
  opts.base = u.origin;
  if (!(opts.stepTimeout > 0)) throw new Refusal('--step-timeout must be a positive number of seconds');
  if (opts.headed === null) opts.headed = opts.mode !== 'signed-out';
  return opts;
}

function hostOf(raw) {
  try {
    return new URL(raw).hostname.replace(/\.+$/, '');
  } catch {
    return null;
  }
}

function isProduction(url, hosts = PRODUCTION_HOSTS) {
  const host = hostOf(url);
  return !!host && hosts.some((h) => host === h || host.endsWith(`.${h}`));
}

function isDiscordHost(url, hosts = DISCORD_HOSTS) {
  return isProduction(url, hosts);
}

function webhookWrite(method, url, hosts = DISCORD_HOSTS) {
  if (!isDiscordHost(url, hosts)) return null;
  const m = WEBHOOK_PATH.exec(new URL(url).pathname);
  if (!m) return null;
  const verb = String(method).toUpperCase();
  const act = m[3] ? { PATCH: 'edit', DELETE: 'delete' }[verb] : verb === 'POST' ? 'execute' : null;
  return act ? { id: m[1], token: m[2], act } : null;
}

function hideTokens(text) {
  return String(text).replace(/(webhooks(?:\\*\/|%(?:25)*2F)\d+(?:\\*\/|%(?:25)*2F))[A-Za-z0-9_-]+/gi, '$1<token>');
}

function testGuildOf(estatePath = ESTATE) {
  try {
    return JSON.parse(fs.readFileSync(estatePath, 'utf8')).servers[0].id;
  } catch {
    return null;
  }
}

async function readWebhookGuild(id, token, api = DISCORD_API) {
  try {
    const res = await fetch(`${api}/webhooks/${id}/${token}`, { redirect: 'manual', signal: AbortSignal.timeout(GUILD_READ_TIMEOUT_MS) });
    const body = res.status === 200 ? await res.json().catch(() => null) : null;
    return { status: res.status, guild: (body && body.guild_id) || null };
  } catch (e) {
    return { status: `unread: ${(e && e.name) || 'error'}`, guild: null };
  }
}

function browserArgs(args = [], hosts = DISCORD_HOSTS, netLog = null) {
  const blocked = hosts.flatMap((h) => [h, `*.${h}`, `${h}.`, `*.${h}.`]).map((h) => `MAP ${h} ~NOTFOUND`);
  const theirs = args.filter((a) => a.startsWith(RESOLVER_SWITCH)).map((a) => a.slice(RESOLVER_SWITCH.length));
  const rest = args.filter((a) => !a.startsWith(RESOLVER_SWITCH));
  const logArgs = netLog ? [`--log-net-log=${netLog}`, '--net-log-capture-mode=Default'] : [];
  return [...rest, `${RESOLVER_SWITCH}${[...blocked, ...theirs].join(', ')}`, '--no-proxy-server', ...logArgs];
}

function bodyOf(request) {
  if (!request.hasPostData) return null;
  const entries = request.postDataEntries;
  if (!Array.isArray(entries) || entries.some((e) => typeof e.bytes !== 'string')) return undefined;
  return Buffer.concat(entries.map((e) => Buffer.from(e.bytes, 'base64')));
}

function relayRequest(url, method, headers, body, net = {}) {
  const u = new URL(url);
  const kept = {};
  for (const [name, value] of Object.entries(headers || {})) if (!RELAY_REQUEST_DROPPED.has(name.toLowerCase())) kept[name] = value;
  if (body) kept['content-length'] = String(body.length);
  const options = { method, headers: kept, timeout: RELAY_TIMEOUT_MS };
  const port = u.port || (net.ports && net.ports[u.protocol]);
  if (port) options.port = port;
  if (net.lookup) options.lookup = net.lookup;
  if (net.ca) options.ca = net.ca;
  return new Promise((resolve, reject) => {
    const req = (u.protocol === 'http:' ? http : https).request(u, options, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('error', reject);
      res.on('end', () => {
        const responseHeaders = [];
        for (let i = 0; i < res.rawHeaders.length; i += 2) {
          if (!RELAY_RESPONSE_DROPPED.has(res.rawHeaders[i].toLowerCase())) responseHeaders.push({ name: res.rawHeaders[i], value: res.rawHeaders[i + 1] });
        }
        resolve({ status: res.statusCode, headers: responseHeaders, body: Buffer.concat(chunks) });
      });
    });
    req.on('timeout', () => req.destroy(new Error(`no answer in ${RELAY_TIMEOUT_MS / 1000} s`)));
    req.on('error', reject);
    req.end(body || undefined);
  });
}

const NET_LOG_PREFIX = 'walk-harness-netlog-';

function alive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (e) {
    return e.code === 'EPERM';
  }
}

function sweepNetLogs(dir, uid) {
  for (const name of fs.readdirSync(dir)) {
    const m = /^walk-harness-netlog-(\d+)-/.exec(name);
    if (!m) continue;
    const full = path.join(dir, name);
    try {
      if (fs.lstatSync(full).uid !== uid || alive(Number(m[1]))) continue;
      fs.rmSync(full, { recursive: true });
    } catch {
      continue;
    }
  }
}

function readNetLog(file) {
  const text = fs.readFileSync(file, 'utf8');
  let log;
  try {
    log = JSON.parse(text);
  } catch {
    log = JSON.parse(`${text.slice(0, text.lastIndexOf('\n')).replace(/[\s,]*$/, '')}]}`);
  }
  const start = log.constants.logEventTypes.URL_REQUEST_START_JOB;
  return log.events
    .filter((e) => e.type === start && e.params && typeof e.params.method === 'string' && typeof e.params.url === 'string')
    .map((e) => ({ method: e.params.method.toUpperCase(), url: e.params.url.split('#')[0], initiator: e.params.initiator || null }));
}

function unseenOf(jobs, continued) {
  const left = new Map();
  for (const k of continued) left.set(k, (left.get(k) || 0) + 1);
  const unseen = [];
  for (const job of jobs) {
    if (job.method === 'GET') continue;
    const k = `${job.method} ${job.url}`;
    if (left.get(k)) left.set(k, left.get(k) - 1);
    else unseen.push(job);
  }
  return unseen;
}

function checkPin(dir = HERE) {
  const pkg = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
  const pin = pkg.dependencies && pkg.dependencies['playwright-core'];
  if (!/^\d+\.\d+\.\d+$/.test(pin || '')) throw new Refusal(`package.json must pin playwright-core to an exact version, found "${pin}"`);
  let installed;
  try {
    installed = JSON.parse(fs.readFileSync(path.join(dir, 'node_modules', 'playwright-core', 'package.json'), 'utf8')).version;
  } catch {
    throw new Refusal(`playwright-core is not installed in ${dir}; run "npm ci" there`);
  }
  if (installed !== pin) throw new Refusal(`installed playwright-core ${installed} differs from the pin ${pin}; run "npm ci" in ${dir}`);
  return pin;
}

function checkOut(out) {
  if (fs.existsSync(out)) {
    if (!fs.statSync(out).isDirectory()) throw new Refusal(`--out ${out} is not a directory`);
    if (fs.readdirSync(out).length) throw new Refusal(`--out ${out} is not empty`);
  } else fs.mkdirSync(out, { recursive: true });
}

function resolveProfile(mode, estatePath = ESTATE) {
  if (mode === 'signed-out') return { profile: null };
  let estate;
  try {
    estate = JSON.parse(fs.readFileSync(estatePath, 'utf8'));
  } catch (e) {
    return { unavailable: `test-estate.json not readable at ${estatePath}: ${e.message}` };
  }
  const accounts = Array.isArray(estate.accounts) ? estate.accounts : [];
  if (mode === 'kept') {
    const a = accounts.find((x) => x.name === KEPT_ACCOUNT);
    if (!a || !a.chrome_profile) return { unavailable: `test-estate.json names no chrome_profile for ${KEPT_ACCOUNT}` };
    if (!fs.existsSync(a.chrome_profile)) return { unavailable: `the kept profile ${a.chrome_profile} does not exist` };
    return { profile: a.chrome_profile, account: a.name };
  }
  const others = accounts.filter((x) => x.name !== KEPT_ACCOUNT && x.chrome_profile);
  const a = others.find((x) => fs.existsSync(x.chrome_profile));
  if (!a) {
    const named = others.map((x) => x.chrome_profile).join(', ');
    return { unavailable: named ? `no second-account profile exists on disk (named: ${named})` : 'test-estate.json names no second-account profile' };
  }
  return { profile: a.chrome_profile, account: a.name };
}

function profileHolder(profile) {
  let target;
  try {
    target = fs.readlinkSync(path.join(profile, 'SingletonLock'));
  } catch {
    return null;
  }
  const pid = target.slice(target.lastIndexOf('-') + 1);
  let argv;
  try {
    argv = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').split('\0').filter(Boolean);
  } catch {
    return null;
  }
  if (argv.length === 1) argv = argv[0].split(' ');
  const isChrome = path.basename(argv[0] || '') === 'chrome';
  return isChrome && argv.includes(`--user-data-dir=${profile}`) ? Number(pid) : null;
}

function emptyCaches(profile) {
  if (profileHolder(profile) !== null) return 'held';
  for (const d of CACHE_DIRS) {
    const dir = path.join(profile, d);
    if (!fs.existsSync(dir)) continue;
    for (const ent of fs.readdirSync(dir, { recursive: true, withFileTypes: true })) {
      if (ent.isFile()) fs.rmSync(path.join(ent.parentPath, ent.name), { force: true });
    }
  }
  return 'emptied';
}

function classifyFrameUrl(raw) {
  const host = hostOf(raw);
  if (!host) return null;
  const u = new URL(raw);
  if (host === 'hcaptcha.com' || host.endsWith('.hcaptcha.com') || host === 'challenges.cloudflare.com') return 'challenge';
  if (host === 'discord.com' || host.endsWith('.discord.com')) {
    if (/^\/(login|register)(\/|$)/.test(u.pathname)) return 'signin';
    if (/^(\/api(\/v\d+)?)?\/oauth2\/authorize(\/|$)/.test(u.pathname)) return 'signin';
  }
  return null;
}

function loadStepFile(file, mode, params) {
  const abs = path.resolve(file);
  const text = fs.readFileSync(abs);
  const sha256 = crypto.createHash('sha256').update(text).digest('hex');
  const spec = require(abs);
  if (!spec || !Array.isArray(spec.steps) || !spec.modes) throw new Refusal(`${file} exports no { modes, steps }`);
  const decl = spec.modes[mode];
  if (!decl || typeof decl.signedIn !== 'boolean') throw new Refusal(`${file} declares no signedIn state for mode ${mode} (it declares: ${Object.keys(spec.modes).join(', ')})`);
  const missing = (spec.params || []).filter((p) => !(p in params));
  if (missing.length) throw new Refusal(`${file} needs --param ${missing.map((p) => `${p}=<value>`).join(' --param ')}`);
  const ids = new Set();
  for (const s of spec.steps) {
    if (!s || typeof s.id !== 'string' || typeof s.run !== 'function') throw new Refusal(`${file}: every step needs an id and a run function`);
    if (ids.has(s.id)) throw new Refusal(`${file}: step id ${s.id} is repeated`);
    ids.add(s.id);
  }
  const steps = spec.steps.filter((s) => !s.mode || s.mode === mode);
  if (!steps.length) throw new Refusal(`${file} has no step for mode ${mode}`);
  return { abs, sha256, name: spec.name || path.basename(file), signedIn: decl.signedIn, steps };
}

function withTimeout(promise, seconds, what) {
  let t;
  const timer = new Promise((_, rej) => {
    t = setTimeout(() => rej(new Error(`${what} timed out after ${seconds} s`)), seconds * 1000);
  });
  return Promise.race([promise, timer]).finally(() => clearTimeout(t));
}

function safeName(s) {
  return String(s).replace(/[^A-Za-z0-9._-]+/g, '-');
}

async function runWalk(opts, internal = {}) {
  const pin = checkPin(internal.harnessDir);
  const step = loadStepFile(opts.steps, opts.mode, opts.params);
  const resolved = internal.profile !== undefined ? { profile: internal.profile, account: 'test override' } : resolveProfile(opts.mode, internal.estatePath);
  checkOut(opts.out);
  const resultPath = path.join(opts.out, 'result.json');
  const prodHosts = [...PRODUCTION_HOSTS, ...(internal.productionHosts || [])];
  const discordHosts = [...DISCORD_HOSTS, ...(internal.discordHosts || [])];
  const discordApi = internal.discordApi || DISCORD_API;
  const testGuild = testGuildOf(internal.estatePath);
  let production = isProduction(opts.base, prodHosts);
  const result = {
    tool: 'walk-harness',
    review: REVIEW,
    header: {
      stepFile: path.relative(process.cwd(), step.abs),
      stepFileName: step.name,
      stepFileSha256: step.sha256,
      base: opts.base,
      production,
      testGuild,
      mode: opts.mode,
      account: resolved.account || null,
      profile: resolved.profile || null,
      params: opts.params,
      headed: opts.headed,
      playwrightCore: pin,
      browser: null,
      served: { commit: opts.servedCommit || null, url: null, status: null },
      signIn: { declared: step.signedIn, state: null, userId: null, status: null },
      startedAt: new Date().toISOString(),
      endedAt: null,
    },
    status: null,
    stopReason: null,
    writes: { count: 0, requests: [], unseen: null },
    steps: [],
    cleanup: null,
  };
  const write = () => fs.writeFileSync(resultPath, `${hideTokens(JSON.stringify(result, null, 2))}\n`);
  if (resolved.unavailable) {
    result.status = 'unavailable';
    result.stopReason = { kind: 'unavailable', detail: resolved.unavailable };
    result.header.endedAt = new Date().toISOString();
    write();
    return result;
  }
  if (resolved.profile && profileHolder(resolved.profile) !== null) {
    throw new Refusal(`profile ${resolved.profile} is held by a running Chrome (pid ${profileHolder(resolved.profile)}); see agent-browser.md "Browser already in use"`);
  }

  const { chromium } = require(path.join(internal.harnessDir || HERE, 'node_modules', 'playwright-core'));
  const env = { ...process.env };
  if (opts.headed && !env.DISPLAY) env.DISPLAY = ':0';
  const launch = {
    executablePath: internal.chrome || CHROME,
    headless: !opts.headed,
    args: internal.chromeArgs,
    env,
  };
  const ctxOpts = { viewport: { width: 1300, height: 900 } };
  let browser = null;
  let context;
  let stop = null;
  const setStop = (reason) => {
    if (!stop) stop = reason;
  };
  const halt = (reason) => {
    setStop(reason);
    context.close().catch(() => {});
  };
  const origin = opts.base;
  let siteOrigin = origin;
  let netLogDir = null;
  let closing = false;
  const continued = [];
  const dropNetLog = () => {
    if (netLogDir) fs.rmSync(netLogDir, { recursive: true, force: true });
  };

  try {
    const tmpRoot = internal.tmpDir || os.tmpdir();
    sweepNetLogs(tmpRoot, internal.uid === undefined ? process.getuid() : internal.uid);
    netLogDir = fs.mkdtempSync(path.join(tmpRoot, `${NET_LOG_PREFIX}${process.pid}-`));
    process.on('exit', dropNetLog);
    launch.args = browserArgs(internal.chromeArgs, discordHosts, path.join(netLogDir, 'netlog.json'));
    if (resolved.profile) {
      context = await chromium.launchPersistentContext(resolved.profile, { ...launch, ...ctxOpts });
    } else {
      browser = await chromium.launch(launch);
      context = await browser.newContext(ctxOpts);
    }

    const judge = async (method, url) => {
      if (!isDiscordHost(url, discordHosts)) return null;
      const hook = webhookWrite(method, url, discordHosts);
      if (!hook) return { reason: 'a write to a Discord host that is not a webhook execute, message edit or message delete' };
      const webhook = { id: hook.id, act: hook.act };
      if (!testGuild) return { webhook, reason: 'test-estate.json names no test server (servers[0].id)' };
      const read = await readWebhookGuild(hook.id, hook.token, discordApi);
      Object.assign(webhook, { guildRead: read.status, guild: read.guild });
      if (read.guild !== testGuild) return { webhook, reason: `the read of webhook ${hook.id} answered ${read.status} with guild ${read.guild}, not the test server ${testGuild}` };
      return { webhook };
    };
    const record = (method, url, via) => {
      const entry = { method, url: hideTokens(url), host: hostOf(url), via, at: new Date().toISOString(), production: isProduction(url, prodHosts), aborted: false };
      result.writes.count += 1;
      result.writes.requests.push(entry);
      return entry;
    };
    const refuse = (entry, method, url, verdict) => {
      if (verdict && verdict.webhook) entry.webhook = verdict.webhook;
      if (!verdict || !verdict.reason) return null;
      entry.aborted = true;
      return { kind: 'refused-write', detail: hideTokens(`${method} ${url} refused: ${verdict.reason}`) };
    };
    const guardWrite = async (method, url, via) => {
      const entry = record(method, url, via);
      return refuse(entry, method, url, await judge(method, url));
    };

    const browserTarget = await context.browser().newBrowserCDPSession();
    const isPreflight = (request) => request.method === 'OPTIONS' && Object.keys(request.headers).some((h) => h.toLowerCase() === 'access-control-request-method');
    const abort = async (requestId, refusal) => {
      try {
        await browserTarget.send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' });
      } finally {
        if (refusal) halt(refusal);
      }
    };
    const relay = async (requestId, request, entry) => {
      const body = bodyOf(request);
      if (body === undefined && entry) entry.aborted = true;
      if (body === undefined) return abort(requestId, { kind: 'refused-write', detail: hideTokens(`${request.method} ${request.url} refused: its body could not be read from the browser`) });
      if (stop || closing) {
        if (entry) entry.aborted = true;
        return abort(requestId, null);
      }
      let res;
      try {
        res = await relayRequest(request.url, request.method, request.headers, body, internal.discordNet);
      } catch (e) {
        if (entry) entry.relay = `failed: ${(e && (e.code || e.message)) || 'error'}`;
        return browserTarget.send('Fetch.failRequest', { requestId, errorReason: 'Failed' });
      }
      if (entry) entry.relay = res.status;
      return browserTarget.send('Fetch.fulfillRequest', { requestId, responseCode: res.status, responseHeaders: res.headers, body: res.body.toString('base64') });
    };
    const decide = async ({ requestId, request }) => {
      const { method, url } = request;
      const isWrite = method !== 'GET' && !isPreflight(request);
      const entry = isWrite ? record(method, url, 'browser') : null;
      const refusal = isWrite ? refuse(entry, method, url, await judge(method, url)) : null;
      if (refusal) return abort(requestId, refusal);
      if (isDiscordHost(url, discordHosts)) return relay(requestId, request, entry);
      if (method !== 'GET') continued.push(`${method} ${url}`);
      return browserTarget.send('Fetch.continueRequest', { requestId });
    };
    browserTarget.on('Fetch.requestPaused', (paused) => decide(paused).catch(() => {}));
    await browserTarget.send('Fetch.enable', { patterns: [{ urlPattern: '*', requestStage: 'Request' }] });

    const api = context.request;
    const send = api.fetch.bind(api);
    api.fetch = async (target, options = {}) => {
      const isUrl = typeof target === 'string';
      const method = (options.method || (isUrl ? 'GET' : target.method())).toUpperCase();
      const url = new URL(isUrl ? target : target.url(), siteOrigin).href;
      const refusal = method === 'GET' ? null : await guardWrite(method, url, 'node');
      if (refusal) {
        halt(refusal);
        throw new Error(`walk-harness refused: ${refusal.detail}`);
      }
      if (method === 'GET') return send(target, options);
      const res = await send(isUrl ? url : target, { ...options, maxRedirects: 0 });
      const location = res.status() >= 300 && res.status() < 400 && res.headers().location;
      const hop = location ? new URL(location, res.url()).href : null;
      const onwardVerdict = hop ? await judge(method, hop) : null;
      if (onwardVerdict && onwardVerdict.reason) {
        const onward = refuse(record(method, hop, 'node'), method, hop, onwardVerdict);
        halt(onward);
        throw new Error(`walk-harness refused: ${onward.detail}`);
      }
      return res;
    };

    const watch = (frame) => {
      const kind = classifyFrameUrl(frame.url());
      if (kind) halt({ kind, detail: `${kind === 'challenge' ? 'a human check' : 'a Discord sign-in page'} at ${frame.url().slice(0, 200)}` });
    };
    context.on('page', (p) => p.on('framenavigated', watch));
    const stale = context.pages();
    const page = await context.newPage();
    for (const p of stale) await p.close();
    let probe;
    const fetchIn = (p) =>
      probe.evaluate(async (u) => {
        const res = await fetch(u);
        return { status: res.status, url: res.url, text: await res.text() };
      }, new URL(p, siteOrigin).href);
    const getJson = async (p) => {
      const res = await fetchIn(p);
      let body;
      try {
        body = JSON.parse(res.text);
      } catch {
        body = res.text.slice(0, 2000);
      }
      return { status: res.status, body };
    };
    let session = null;
    const readHeader = async () => {
    const cdp = await context.newCDPSession(page);
    result.header.browser = (await cdp.send('Browser.getVersion')).product;
    await cdp.detach();

    probe = await context.newPage();
    const landed = await probe.goto(`${origin}/api/auth/session`).catch((e) => ({ error: e }));
    if (landed.error) {
      result.header.served.status = `unreachable: ${String(landed.error.message).split('\n')[0]}`;
      setStop({ kind: 'unreachable', detail: `${origin} did not answer` });
    } else {
      siteOrigin = new URL(probe.url()).origin;
      const root = await fetchIn('/');
      result.header.served.url = root.url;
      result.header.served.status = root.status;
      production = production || isProduction(probe.url(), prodHosts) || isProduction(root.url, prodHosts);
      result.header.production = production;
    }

    if (!stop) {
      const s = await getJson('/api/auth/session');
      result.header.signIn.status = s.status;
      const user = s.body?.user;
      const signedIn = s.status === 200 && !!user;
      result.header.signIn.state = s.status === 200 ? (signedIn ? 'signed-in' : 'signed-out') : 'unreadable';
      result.header.signIn.userId = signedIn && user.id != null ? String(user.id) : null;
      session = s.body;
      if (s.status !== 200) setStop({ kind: 'sign-in-unreadable', detail: `GET /api/auth/session answered ${s.status}` });
      else if (signedIn !== step.signedIn) {
        setStop({ kind: 'sign-in-state', detail: `the profile is ${result.header.signIn.state}; the step file declares ${step.signedIn ? 'signed-in' : 'signed-out'} for mode ${opts.mode}` });
      }
    }
    };
    await withTimeout(readHeader(), opts.stepTimeout, 'the header read');

    const ROUTING = ['route', 'routeFromHAR', 'routeWebSocket', 'unroute', 'unrouteAll'];
    const withhold = (target, names, owner) => {
      for (const name of names) {
        target[name] = async () => {
          throw new Error(`walk-harness refused: a step's ${owner}.${name}() would pass writes around the write guard`);
        };
      }
    };
    withhold(context, [...ROUTING, 'newCDPSession'], 'context');
    context.browser = () => null;
    context.on('page', (p) => withhold(p, ROUTING, 'page'));
    for (const p of context.pages()) withhold(p, ROUTING, 'page');

    const ctx = {
      page,
      context,
      base: origin,
      mode: opts.mode,
      params: opts.params,
      session,
      url: (p) => new URL(p, origin).href,
      getJson,
      shot: async (name) => {
        if (stop) throw new Error('the run has stopped; no screenshot');
        const file = path.join(opts.out, `${safeName(name)}.png`);
        await page.screenshot({ path: file });
        return file;
      },
    };

    for (let i = 0; i < step.steps.length; i++) {
      const s = step.steps[i];
      const row = { id: s.id, does: s.does || null, expect: s.expect || null, result: null, observed: null, evidence: null, error: null };
      if (stop) {
        row.result = 'NOT RUN';
        result.steps.push(row);
        continue;
      }
      try {
        const out = await withTimeout(s.run(ctx), opts.stepTimeout, `step ${s.id}`);
        row.observed = out && 'observed' in out ? out.observed : null;
        row.result = stop ? 'STOPPED' : out && out.pass === true ? 'PASS' : 'FAIL';
      } catch (e) {
        row.error = String((e && e.message) || e).split('\n')[0].slice(0, 300);
        row.result = stop ? 'STOPPED' : 'FAIL';
        if (/^step .* timed out after/.test(row.error)) halt({ kind: 'step-timeout', detail: row.error });
      }
      if (!stop) {
        const file = path.join(opts.out, `${String(i + 1).padStart(2, '0')}-${safeName(s.id)}.png`);
        try {
          await page.screenshot({ path: file });
          row.evidence = path.basename(file);
        } catch (e) {
          row.error = row.error || `screenshot failed: ${String(e.message).split('\n')[0]}`;
        }
      }
      result.steps.push(row);
      write();
    }
  } catch (e) {
    setStop({ kind: 'harness-error', detail: String((e && e.message) || e).split('\n')[0].slice(0, 300) });
  } finally {
    closing = true;
    if (context) await context.close();
    if (browser) await browser.close();
    if (context) {
      try {
        const unseen = unseenOf(readNetLog(path.join(netLogDir, 'netlog.json')), continued);
        result.writes.unseen = unseen.map((j) => ({ method: j.method, url: hideTokens(j.url), host: hostOf(j.url), initiator: j.initiator }));
        if (unseen.length) setStop({ kind: 'unseen-write', detail: hideTokens(`the browser's network log holds ${unseen.length} non-GET request(s) the interception did not see: ${unseen.map((j) => `${j.method} ${j.url}`).join(', ')}`).slice(0, 2000) });
      } catch (e) {
        setStop({ kind: 'count-unverified', detail: `the browser's network log could not be read: ${String((e && e.message) || e).split('\n')[0].slice(0, 200)}` });
      }
    }
    dropNetLog();
    process.removeListener('exit', dropNetLog);
    result.cleanup = resolved.profile ? { profileClosed: true, caches: emptyCaches(resolved.profile) } : { contextClosed: true };
    result.stopReason = stop;
    result.status = stop ? 'stopped' : result.steps.every((r) => r.result === 'PASS') ? 'pass' : 'fail';
    result.header.endedAt = new Date().toISOString();
    write();
  }
  return result;
}

async function main(argv) {
  let opts;
  try {
    opts = parseArgs(argv);
  } catch (e) {
    process.stderr.write(`walk-harness: ${e.message}\n\n${USAGE}\n`);
    return 2;
  }
  if (opts.help) {
    process.stdout.write(`${USAGE}\n`);
    return 0;
  }
  let result;
  try {
    result = await runWalk(opts);
  } catch (e) {
    if (e instanceof Refusal) {
      process.stderr.write(`walk-harness: refused: ${e.message}\n`);
      return 2;
    }
    throw e;
  }
  for (const r of result.steps) process.stdout.write(hideTokens(`${r.id} ${r.result}${r.error ? ` (${r.error})` : ''}\n`));
  process.stdout.write(hideTokens(`status ${result.status}${result.stopReason ? `: ${result.stopReason.kind}: ${result.stopReason.detail}` : ''}; writes ${result.writes.count}; result ${path.join(opts.out, 'result.json')}\n`));
  if (result.status === 'unavailable') return 3;
  return result.status === 'pass' ? 0 : 1;
}

module.exports = { REVIEW, USAGE, DISCORD_API, Refusal, parseArgs, hostOf, isProduction, isDiscordHost, webhookWrite, hideTokens, testGuildOf, browserArgs, readNetLog, unseenOf, checkPin, resolveProfile, profileHolder, emptyCaches, classifyFrameUrl, loadStepFile, runWalk, main };

if (require.main === module) {
  main(process.argv.slice(2)).then(
    (code) => {
      process.exitCode = code;
    },
    (e) => {
      process.stderr.write(`walk-harness: ${e.stack || e}\n`);
      process.exitCode = 1;
    },
  );
}
