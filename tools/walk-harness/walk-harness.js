'use strict';

const REVIEW = 'pending review at cca9ef4b';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');

const HERE = __dirname;
const ESTATE = path.join(os.homedir(), '.claude', 'skills', 'discord-test-browser', 'test-estate.json');
const KEPT_ACCOUNT = 'test account 1';
const PRODUCTION_HOSTS = ['hooks.gg'];
const MODES = ['signed-out', 'kept', 'second-account'];
const CACHE_DIRS = ['Default/Cache', 'Default/Code Cache', 'Default/GPUCache', 'Default/DawnGraphiteCache', 'Default/DawnWebGPUCache', 'GPUPersistentCache'];
const CHROME = '/usr/bin/google-chrome';

const USAGE = `Review state: ${REVIEW}

Usage: node tools/walk-harness/walk-harness.js --steps <step file> --base <url> --mode <mode> --out <dir>
  [--param <name>=<value>]... [--served-commit <sha>] [--headed | --headless] [--step-timeout <s>] [--run-timeout <s>]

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
login or authorize page or a human check (hCaptcha, Cloudflare): the owner answers those, by hand. Every
non-GET request to the base URL's origin is counted and listed in the result; against production
(${PRODUCTION_HOSTS.join(', ')}) the first one is aborted before it leaves the browser and fails the run.

Refuses to start (exit 2) when the installed playwright-core differs from the exact pin in
tools/walk-harness/package.json (run "npm ci" there), when <out> is not empty, or when a running Chrome
holds the profile. A profile is closed after the run, never signed out, and its cache files are emptied.

Exit: 0 every step passed; 1 a step failed or the run stopped; 2 usage or refusal; 3 mode unavailable.

Step file: a CommonJS module exporting
  { name, modes: { <mode>: { signedIn: true | false } }, params: [<name>...],
    steps: [ { id, mode, does, expect, run: async (ctx) => ({ pass, observed }) } ] }
A step that names a mode runs only in that mode; params are required. ctx holds page, context, base,
url(path), params, mode, session (the start read), getJson(path) (a GET through the browser's cookies,
returning { status, body }) and shot(name) (a screenshot into <out>, returning its path).`;

class Refusal extends Error {}

function parseArgs(argv) {
  const opts = { params: {}, headed: null, stepTimeout: 60, runTimeout: 600 };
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
    else if (a === '--run-timeout') opts.runTimeout = Number(val());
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
  for (const k of ['stepTimeout', 'runTimeout']) {
    if (!(opts[k] > 0)) throw new Refusal(`--${k === 'stepTimeout' ? 'step-timeout' : 'run-timeout'} must be a positive number of seconds`);
  }
  if (opts.headed === null) opts.headed = opts.mode !== 'signed-out';
  return opts;
}

function isProduction(base) {
  const host = new URL(base).hostname;
  return PRODUCTION_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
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
    argv = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').split('\0');
  } catch {
    return null;
  }
  const isChrome = path.basename(argv[0] || '') === 'chrome';
  return isChrome && argv.includes(`--user-data-dir=${profile}`) ? Number(pid) : null;
}

function emptyCaches(profile) {
  if (profileHolder(profile) !== null) return 'held';
  for (const d of CACHE_DIRS) {
    const dir = path.join(profile, d);
    if (!fs.existsSync(dir)) continue;
    for (const ent of fs.readdirSync(dir, { recursive: true, withFileTypes: true })) {
      if (ent.isFile()) fs.rmSync(path.join(ent.parentPath || ent.path, ent.name), { force: true });
    }
  }
  return 'emptied';
}

function classifyFrameUrl(raw) {
  let u;
  try {
    u = new URL(raw);
  } catch {
    return null;
  }
  const host = u.hostname;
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
  if (!spec || typeof spec !== 'object' || !Array.isArray(spec.steps) || !spec.modes) throw new Refusal(`${file} exports no { modes, steps }`);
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
  return String(s).replace(/[^A-Za-z0-9._-]+/g, '-').slice(0, 80);
}

async function runWalk(opts, internal = {}) {
  const pin = checkPin(internal.harnessDir);
  const step = loadStepFile(opts.steps, opts.mode, opts.params);
  const resolved = internal.profile !== undefined ? { profile: internal.profile, account: 'test override' } : resolveProfile(opts.mode, internal.estatePath);
  checkOut(opts.out);
  const resultPath = path.join(opts.out, 'result.json');
  const production = isProduction(opts.base);
  const result = {
    tool: 'walk-harness',
    review: REVIEW,
    header: {
      stepFile: path.relative(process.cwd(), step.abs) || step.abs,
      stepFileName: step.name,
      stepFileSha256: step.sha256,
      base: opts.base,
      production,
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
    writes: { count: 0, requests: [] },
    steps: [],
    cleanup: null,
  };
  const write = () => fs.writeFileSync(resultPath, `${JSON.stringify(result, null, 2)}\n`);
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
    args: internal.chromeArgs || [],
    env,
  };
  const ctxOpts = { viewport: { width: 1300, height: 900 }, serviceWorkers: 'block' };
  let browser = null;
  let context;
  let stop = null;
  const setStop = (reason) => {
    if (!stop) stop = reason;
  };
  const halt = (reason) => {
    setStop(reason);
    if (context) context.close().catch(() => {});
  };
  const origin = opts.base;

  try {
    if (resolved.profile) {
      context = await chromium.launchPersistentContext(resolved.profile, { ...launch, ...ctxOpts });
    } else {
      browser = await chromium.launch(launch);
      context = await browser.newContext(ctxOpts);
    }

    await context.route(
      (u) => u.origin === origin,
      async (route) => {
        const req = route.request();
        if (req.method() === 'GET') return route.fallback();
        const entry = { method: req.method(), url: req.url().slice(0, 300), at: new Date().toISOString(), aborted: production };
        result.writes.count += 1;
        result.writes.requests.push(entry);
        if (production) {
          await route.abort('blockedbyclient');
          return halt({ kind: 'production-write', detail: `${entry.method} ${entry.url} aborted: a write to production (OQ-4: no standing word on scripted production writes)` });
        }
        return route.fallback();
      },
    );

    const watch = (frame) => {
      const kind = classifyFrameUrl(frame.url());
      if (kind) halt({ kind, detail: `${kind === 'challenge' ? 'a human check' : 'a Discord sign-in page'} at ${frame.url().slice(0, 200)}` });
    };
    const page = context.pages()[0] || (await context.newPage());
    context.on('page', (p) => p.on('framenavigated', watch));
    for (const p of context.pages()) p.on('framenavigated', watch);
    const cdp = await context.newCDPSession(page);
    result.header.browser = (await cdp.send('Browser.getVersion')).product;
    await cdp.detach();

    const probe = await context.newPage();
    const fetchIn = (p, redirect) =>
      probe.evaluate(
        async ([u, r]) => {
          const res = await fetch(u, { credentials: 'include', redirect: r });
          return { status: res.status, url: res.url, text: await res.text() };
        },
        [new URL(p, origin).href, redirect],
      );
    const getJson = async (p) => {
      const res = await fetchIn(p, 'manual');
      let body;
      try {
        body = JSON.parse(res.text);
      } catch {
        body = res.text.slice(0, 2000);
      }
      return { status: res.status, body };
    };

    const landed = await probe.goto(`${origin}/api/auth/session`, { waitUntil: 'domcontentloaded' }).catch((e) => ({ error: e }));
    if (!landed || landed.error) {
      result.header.served.status = `unreachable: ${String(landed ? landed.error.message : 'no response').split('\n')[0]}`;
      setStop({ kind: 'unreachable', detail: `${origin} did not answer` });
    } else {
      const root = await fetchIn('/', 'follow').catch((e) => ({ status: `unreadable: ${String(e.message).split('\n')[0]}`, url: null }));
      result.header.served.url = root.url;
      result.header.served.status = root.status;
    }

    let session = null;
    if (!stop) {
      const s = await getJson('/api/auth/session');
      result.header.signIn.status = s.status;
      const user = s.body && typeof s.body === 'object' ? s.body.user : null;
      const signedIn = s.status === 200 && !!user;
      result.header.signIn.state = s.status === 200 ? (signedIn ? 'signed-in' : 'signed-out') : 'unreadable';
      result.header.signIn.userId = signedIn && user.id != null ? String(user.id) : null;
      session = s.body;
      if (s.status !== 200) setStop({ kind: 'sign-in-unreadable', detail: `GET /api/auth/session answered ${s.status}` });
      else if (signedIn !== step.signedIn) {
        setStop({ kind: 'sign-in-state', detail: `the profile is ${result.header.signIn.state}; the step file declares ${step.signedIn ? 'signed-in' : 'signed-out'} for mode ${opts.mode}` });
      }
    }

    if (!stop) await page.bringToFront();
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

    const deadline = Date.now() + opts.runTimeout * 1000;
    for (let i = 0; i < step.steps.length; i++) {
      const s = step.steps[i];
      const row = { id: s.id, does: s.does || null, expect: s.expect || null, result: null, observed: null, evidence: null, error: null };
      if (stop) {
        row.result = 'NOT RUN';
        result.steps.push(row);
        continue;
      }
      const left = (deadline - Date.now()) / 1000;
      if (left <= 0) {
        setStop({ kind: 'run-timeout', detail: `the run passed ${opts.runTimeout} s` });
        row.result = 'NOT RUN';
        result.steps.push(row);
        continue;
      }
      try {
        const out = await withTimeout(Promise.resolve().then(() => s.run(ctx)), Math.min(opts.stepTimeout, left), `step ${s.id}`);
        row.observed = out && 'observed' in out ? out.observed : null;
        row.result = stop ? 'STOPPED' : out && out.pass === true ? 'PASS' : 'FAIL';
      } catch (e) {
        row.error = String((e && e.message) || e).split('\n')[0].slice(0, 300);
        row.result = stop ? 'STOPPED' : 'FAIL';
        if (!stop && /^step .* timed out after/.test(row.error)) halt({ kind: 'step-timeout', detail: row.error });
      }
      if (!stop) {
        const file = path.join(opts.out, `${String(i + 1).padStart(2, '0')}-${safeName(s.id)}.png`);
        try {
          await page.screenshot({ path: file });
          row.evidence = path.basename(file);
        } catch (e) {
          row.evidence = null;
          row.error = row.error || `screenshot failed: ${String(e.message).split('\n')[0]}`;
        }
      }
      result.steps.push(row);
      write();
    }
  } catch (e) {
    setStop({ kind: 'harness-error', detail: String((e && e.message) || e).split('\n')[0].slice(0, 300) });
  } finally {
    try {
      if (context) await context.close();
      if (browser) await browser.close();
    } catch (e) {
      setStop({ kind: 'close-failed', detail: String(e.message).split('\n')[0] });
    }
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
  for (const r of result.steps) process.stdout.write(`${r.id} ${r.result}${r.error ? ` (${r.error})` : ''}\n`);
  process.stdout.write(`status ${result.status}${result.stopReason ? `: ${result.stopReason.kind ? `${result.stopReason.kind}: ${result.stopReason.detail}` : result.stopReason}` : ''}; writes ${result.writes.count}; result ${path.join(opts.out, 'result.json')}\n`);
  if (result.status === 'unavailable') return 3;
  return result.status === 'pass' ? 0 : 1;
}

module.exports = { REVIEW, USAGE, Refusal, parseArgs, isProduction, checkPin, resolveProfile, profileHolder, classifyFrameUrl, loadStepFile, runWalk, main };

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
