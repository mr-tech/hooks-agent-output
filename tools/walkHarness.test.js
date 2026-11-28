'use strict';

const assert = require('node:assert');
const fs = require('node:fs');
const http = require('node:http');
const https = require('node:https');
const os = require('node:os');
const path = require('node:path');
const { describe, it, before, after } = require('node:test');
const { spawn, spawnSync } = require('node:child_process');

const HARNESS_DIR = path.join(__dirname, 'walk-harness');
const HARNESS = path.join(HARNESS_DIR, 'walk-harness.js');
const harness = require(HARNESS);

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'walk-harness-test-'));
const state = { session: {}, hits: [], posts: [] };
let server;
let tlsServer;
let port;
let tlsPort;
let n = 0;

const html = (body) => `<!doctype html><html><head><title>fixture</title></head><body>${body}</body></html>`;

function handler(req, res) {
  const host = (req.headers.host || '').split(':')[0];
  const url = new URL(req.url, `http://${req.headers.host}`);
  state.hits.push(`${req.method} ${host}${url.pathname}`);
  if (req.method !== 'GET') {
    state.posts.push(`${req.method} ${host}${url.pathname}`);
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end('{"ok":true}');
  }
  if (host !== '127.0.0.1' && host !== 'hooks.gg') {
    res.writeHead(200, { 'content-type': 'text/html' });
    return res.end(html('outside page'));
  }
  if (url.pathname === '/api/auth/session') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify(state.session));
  }
  if (url.pathname === '/challenge') {
    res.writeHead(200, { 'content-type': 'text/html' });
    return res.end(html('<button id="act">act</button><iframe src="http://newassets.hcaptcha.com/captcha"></iframe>'));
  }
  if (url.pathname === '/to-login') {
    res.writeHead(302, { location: 'https://discord.com/login?redirect_to=x' });
    return res.end();
  }
  res.writeHead(200, { 'content-type': 'text/html' });
  return res.end(html('<button id="act">act</button>'));
}

const chromeArgs = () => [
  `--host-resolver-rules=MAP hooks.gg 127.0.0.1:${port}, MAP discord.com 127.0.0.1:${tlsPort}, MAP *.hcaptcha.com 127.0.0.1:${port}`,
  '--ignore-certificate-errors',
  '--disable-features=HttpsUpgrades,HttpsFirstBalancedModeAutoEnable',
];

function stepFile(src) {
  const file = path.join(tmp, `steps-${++n}.js`);
  fs.writeFileSync(file, src);
  return file;
}

function freshOut() {
  return path.join(tmp, `out-${++n}`);
}

function opts(steps, extra = {}) {
  return { steps, base: `http://127.0.0.1:${port}`, mode: 'signed-out', out: freshOut(), params: {}, headed: false, stepTimeout: 20, runTimeout: 60, ...extra };
}

const internal = (extra = {}) => ({ chromeArgs: chromeArgs(), ...extra });

const ONE_STEP = `module.exports = { modes: { 'signed-out': { signedIn: false }, kept: { signedIn: true } }, steps: [
  { id: 'open', does: 'open the root', run: async (c) => { await c.page.goto(c.url('/')); return { pass: true, observed: c.page.url() }; } },
] };`;

before(async () => {
  server = http.createServer(handler);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  port = server.address().port;
  const key = path.join(tmp, 'key.pem');
  const cert = path.join(tmp, 'cert.pem');
  const made = spawnSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', key, '-out', cert, '-days', '1', '-subj', '/CN=discord.com'], { encoding: 'utf8' });
  assert.strictEqual(made.status, 0, made.stderr);
  tlsServer = https.createServer({ key: fs.readFileSync(key), cert: fs.readFileSync(cert) }, handler);
  await new Promise((r) => tlsServer.listen(0, '127.0.0.1', r));
  tlsPort = tlsServer.address().port;
});

after(() => {
  server.close();
  tlsServer.close();
  fs.rmSync(tmp, { recursive: true, force: true });
});

describe('walk-harness pin check', () => {
  const fakeHarness = (pin, installed) => {
    const dir = path.join(tmp, `pin-${++n}`);
    fs.mkdirSync(path.join(dir, 'node_modules', 'playwright-core'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ dependencies: { 'playwright-core': pin } }));
    if (installed) fs.writeFileSync(path.join(dir, 'node_modules', 'playwright-core', 'package.json'), JSON.stringify({ version: installed }));
    return dir;
  };

  it('accepts an installed version equal to the exact pin', () => {
    assert.strictEqual(harness.checkPin(fakeHarness('1.65.1', '1.65.1')), '1.65.1');
  });

  it('refuses an installed version that differs from the pin', () => {
    assert.throws(() => harness.checkPin(fakeHarness('1.65.1', '1.65.0')), /installed playwright-core 1\.65\.0 differs from the pin 1\.65\.1/);
  });

  it('refuses a pin that is a range', () => {
    assert.throws(() => harness.checkPin(fakeHarness('^1.65.1', '1.65.1')), /exact version/);
  });

  it('refuses when playwright-core is not installed', () => {
    assert.throws(() => harness.checkPin(fakeHarness('1.65.1', null)), /not installed/);
  });

  it('holds its own pin in the lockfile, installed', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(HARNESS_DIR, 'package.json'), 'utf8'));
    const lock = JSON.parse(fs.readFileSync(path.join(HARNESS_DIR, 'package-lock.json'), 'utf8'));
    assert.strictEqual(lock.packages['node_modules/playwright-core'].version, pkg.dependencies['playwright-core']);
    assert.strictEqual(harness.checkPin(), pkg.dependencies['playwright-core']);
  });

  it('refuses a run before any browser starts when the pin check fails', async () => {
    await assert.rejects(harness.runWalk(opts(stepFile(ONE_STEP)), internal({ harnessDir: fakeHarness('1.65.1', '1.64.0') })), harness.Refusal);
  });
});

describe('walk-harness arguments and step files', () => {
  it('prints its usage with the review state and exits 0 on --help', () => {
    const r = spawnSync(process.execPath, [HARNESS, '--help'], { encoding: 'utf8' });
    assert.strictEqual(r.status, 0);
    assert.match(r.stdout, /^Review state: /);
    assert.match(r.stdout, /second-account/);
  });

  it('exits 2 on a missing argument and on an unknown mode', () => {
    assert.strictEqual(spawnSync(process.execPath, [HARNESS, '--mode', 'kept'], { encoding: 'utf8' }).status, 2);
    const r = spawnSync(process.execPath, [HARNESS, '--steps', 'x', '--base', 'https://hooks.gg', '--mode', 'other', '--out', 'y'], { encoding: 'utf8' });
    assert.strictEqual(r.status, 2);
    assert.match(r.stderr, /--mode must be one of/);
  });

  it('defaults profile modes to headed and the clean mode to headless', () => {
    const base = ['--steps', 's', '--base', 'https://hooks.gg/x', '--out', 'o'];
    assert.strictEqual(harness.parseArgs([...base, '--mode', 'kept']).headed, true);
    assert.strictEqual(harness.parseArgs([...base, '--mode', 'signed-out']).headed, false);
    assert.strictEqual(harness.parseArgs([...base, '--mode', 'signed-out']).base, 'https://hooks.gg');
  });

  it('refuses a step file that declares no sign-in state for the mode', () => {
    assert.throws(() => harness.loadStepFile(stepFile(ONE_STEP), 'second-account', {}), /declares no signedIn state for mode second-account/);
  });

  it('refuses a step file whose params are not given', () => {
    const f = stepFile(`module.exports = { modes: { kept: { signedIn: true } }, params: ['message'], steps: [{ id: 'a', run: async () => ({ pass: true }) }] };`);
    assert.throws(() => harness.loadStepFile(f, 'kept', {}), /needs --param message=<value>/);
    assert.strictEqual(harness.loadStepFile(f, 'kept', { message: '1' }).steps.length, 1);
  });

  it('keeps only the steps of the run mode and hashes the file', () => {
    const src = `module.exports = { modes: { kept: { signedIn: true }, 'second-account': { signedIn: true } }, steps: [
      { id: 'a', mode: 'kept', run: async () => ({ pass: true }) }, { id: 'b', mode: 'second-account', run: async () => ({ pass: true }) }, { id: 'c', run: async () => ({ pass: true }) }] };`;
    const s = harness.loadStepFile(stepFile(src), 'kept', {});
    assert.deepStrictEqual(s.steps.map((x) => x.id), ['a', 'c']);
    assert.strictEqual(s.sha256, require('node:crypto').createHash('sha256').update(src).digest('hex'));
  });

  it('refuses an out directory that is not empty', async () => {
    const out = freshOut();
    fs.mkdirSync(out);
    fs.writeFileSync(path.join(out, 'old.json'), '{}');
    await assert.rejects(harness.runWalk(opts(stepFile(ONE_STEP), { out }), internal()), /is not empty/);
  });

  it('treats hooks.gg and its subdomains as production, and nothing else', () => {
    assert.strictEqual(harness.isProduction('https://hooks.gg'), true);
    assert.strictEqual(harness.isProduction('https://www.hooks.gg'), true);
    assert.strictEqual(harness.isProduction('http://127.0.0.1:3000'), false);
    assert.strictEqual(harness.isProduction('https://nothooks.gg'), false);
  });

  it('classifies Discord sign-in pages and human checks, and nothing else', () => {
    assert.strictEqual(harness.classifyFrameUrl('https://discord.com/login?redirect_to=%2F'), 'signin');
    assert.strictEqual(harness.classifyFrameUrl('https://discord.com/oauth2/authorize?client_id=1'), 'signin');
    assert.strictEqual(harness.classifyFrameUrl('https://discord.com/api/oauth2/authorize?client_id=1'), 'signin');
    assert.strictEqual(harness.classifyFrameUrl('https://newassets.hcaptcha.com/captcha/v1/x'), 'challenge');
    assert.strictEqual(harness.classifyFrameUrl('https://challenges.cloudflare.com/cdn-cgi/x'), 'challenge');
    assert.strictEqual(harness.classifyFrameUrl('https://discord.com/channels/1/2'), null);
    assert.strictEqual(harness.classifyFrameUrl('https://hooks.gg/login'), null);
    assert.strictEqual(harness.classifyFrameUrl('about:blank'), null);
  });
});

describe('walk-harness launch modes', () => {
  const estate = (accounts) => {
    const f = path.join(tmp, `estate-${++n}.json`);
    fs.writeFileSync(f, JSON.stringify({ accounts }));
    return f;
  };

  it('reports the second-account mode unavailable when no named profile exists on disk', async () => {
    const f = estate([{ name: 'test account 1', chrome_profile: tmp }, { name: 'test account 2', chrome_profile: path.join(tmp, 'absent-profile') }]);
    assert.match(harness.resolveProfile('second-account', f).unavailable, /no second-account profile exists on disk/);
    assert.match(harness.resolveProfile('second-account', estate([{ name: 'test account 1', chrome_profile: tmp }])).unavailable, /names no second-account profile/);
  });

  it('picks the second account whose profile exists, never test account 1', () => {
    const p2 = fs.mkdtempSync(path.join(tmp, 'p2-'));
    const f = estate([{ name: 'test account 1', chrome_profile: tmp }, { name: 'test account 3', chrome_profile: path.join(tmp, 'gone') }, { name: 'test account 2', chrome_profile: p2 }]);
    assert.deepStrictEqual(harness.resolveProfile('second-account', f), { profile: p2, account: 'test account 2' });
    assert.deepStrictEqual(harness.resolveProfile('kept', f), { profile: tmp, account: 'test account 1' });
  });

  it('writes status unavailable and exits 3 from the command line', () => {
    const f = stepFile(`module.exports = { modes: { 'second-account': { signedIn: true } }, steps: [{ id: 'a', run: async () => ({ pass: true }) }] };`);
    const out = freshOut();
    const home = fs.mkdtempSync(path.join(tmp, 'home-'));
    fs.mkdirSync(path.join(home, '.claude', 'skills', 'discord-test-browser'), { recursive: true });
    fs.writeFileSync(path.join(home, '.claude', 'skills', 'discord-test-browser', 'test-estate.json'), JSON.stringify({ accounts: [{ name: 'test account 1', chrome_profile: tmp }] }));
    const r = spawnSync(process.execPath, [HARNESS, '--steps', f, '--base', `http://127.0.0.1:${port}`, '--mode', 'second-account', '--out', out], { encoding: 'utf8', env: { ...process.env, HOME: home } });
    assert.strictEqual(r.status, 3, r.stderr);
    const result = JSON.parse(fs.readFileSync(path.join(out, 'result.json'), 'utf8'));
    assert.strictEqual(result.status, 'unavailable');
    assert.strictEqual(result.steps.length, 0);
  });

  it('runs a clean context signed out and records the header', async () => {
    state.session = {};
    const f = stepFile(ONE_STEP);
    const o = opts(f, { servedCommit: 'abc1234' });
    const r = await harness.runWalk(o, internal());
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.strictEqual(r.header.signIn.state, 'signed-out');
    assert.strictEqual(r.header.served.status, 200);
    assert.strictEqual(r.header.served.url, `http://127.0.0.1:${port}/`);
    assert.strictEqual(r.header.served.commit, 'abc1234');
    assert.strictEqual(r.header.stepFileSha256, harness.loadStepFile(f, 'signed-out', {}).sha256);
    assert.match(r.header.browser, /^Chrome\//);
    assert.strictEqual(r.steps[0].result, 'PASS');
    assert.ok(fs.statSync(path.join(o.out, r.steps[0].evidence)).size > 0);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(path.join(o.out, 'result.json'), 'utf8')).steps[0].result, 'PASS');
  });

  it('stops before any step when the session is signed in and the file declares signed out', async () => {
    state.session = { user: { id: '42' }, expires: 'x' };
    const r = await harness.runWalk(opts(stepFile(ONE_STEP)), internal());
    state.session = {};
    assert.strictEqual(r.status, 'stopped');
    assert.strictEqual(r.stopReason.kind, 'sign-in-state');
    assert.strictEqual(r.header.signIn.state, 'signed-in');
    assert.strictEqual(r.header.signIn.userId, '42');
    assert.deepStrictEqual(r.steps.map((s) => s.result), ['NOT RUN']);
  });

  it('runs a profile mode on its profile, closes it and empties its cache files', async () => {
    state.session = { user: { id: '7' } };
    const profile = fs.mkdtempSync(path.join(tmp, 'profile-'));
    const r = await harness.runWalk(opts(stepFile(ONE_STEP), { mode: 'kept' }), internal({ profile }));
    state.session = {};
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.strictEqual(r.header.signIn.userId, '7');
    assert.ok(fs.existsSync(path.join(profile, 'Default')), 'the run used the profile directory');
    assert.strictEqual(r.cleanup.caches, 'emptied');
    const cache = path.join(profile, 'Default', 'Cache');
    const files = fs.existsSync(cache) ? fs.readdirSync(cache, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()) : [];
    assert.deepStrictEqual(files, []);
    assert.strictEqual(harness.profileHolder(profile), null);
  });

  it('refuses a profile a running Chrome holds, and ignores a stale lock', async () => {
    const profile = fs.mkdtempSync(path.join(tmp, 'held-'));
    const holder = spawn(process.execPath, ['-e', 'setTimeout(() => {}, 60000)', `--user-data-dir=${profile}`], { argv0: 'chrome', stdio: 'ignore' });
    try {
      fs.symlinkSync(`box-${holder.pid}`, path.join(profile, 'SingletonLock'));
      assert.strictEqual(harness.profileHolder(profile), holder.pid);
      await assert.rejects(harness.runWalk(opts(stepFile(ONE_STEP), { mode: 'kept' }), internal({ profile })), /is held by a running Chrome/);
    } finally {
      holder.kill();
    }
    await new Promise((r) => holder.once('exit', r));
    assert.strictEqual(harness.profileHolder(profile), null);
  });
});

describe('walk-harness stops', () => {
  it('stops on a human check without acting again or taking a screenshot', async () => {
    const f = stepFile(`module.exports = { modes: { 'signed-out': { signedIn: false } }, steps: [
      { id: 'open', run: async (c) => { await c.page.goto(c.url('/challenge')); await c.page.waitForTimeout(1500); await c.page.click('#act'); await c.page.evaluate(() => fetch('/acted')); return { pass: true }; } },
      { id: 'after', run: async (c) => { await c.page.goto(c.url('/acted-after')); return { pass: true }; } },
    ] };`);
    state.hits = [];
    const o = opts(f);
    const r = await harness.runWalk(o, internal());
    assert.strictEqual(r.status, 'stopped');
    assert.strictEqual(r.stopReason.kind, 'challenge');
    assert.deepStrictEqual(r.steps.map((s) => s.result), ['STOPPED', 'NOT RUN']);
    assert.strictEqual(r.steps[0].evidence, null);
    assert.deepStrictEqual(fs.readdirSync(o.out), ['result.json']);
    assert.ok(!state.hits.some((h) => h.includes('/acted')), state.hits.join('\n'));
  });

  it('stops on a Discord sign-in page it did not expect', async () => {
    const f = stepFile(`module.exports = { modes: { 'signed-out': { signedIn: false } }, steps: [
      { id: 'open', run: async (c) => { await c.page.goto(c.url('/to-login')); await c.page.waitForTimeout(1500); return { pass: true }; } },
    ] };`);
    const r = await harness.runWalk(opts(f), internal());
    assert.strictEqual(r.status, 'stopped');
    assert.strictEqual(r.stopReason.kind, 'signin');
    assert.match(r.stopReason.detail, /discord\.com\/login/);
    assert.strictEqual(r.steps[0].result, 'STOPPED');
  });

  it('stops the run at a step that outlives its timeout', async () => {
    const f = stepFile(`module.exports = { modes: { 'signed-out': { signedIn: false } }, steps: [
      { id: 'hang', run: () => new Promise(() => {}) }, { id: 'next', run: async () => ({ pass: true }) },
    ] };`);
    const r = await harness.runWalk(opts(f, { stepTimeout: 1 }), internal());
    assert.strictEqual(r.status, 'stopped');
    assert.strictEqual(r.stopReason.kind, 'step-timeout');
    assert.deepStrictEqual(r.steps.map((s) => s.result), ['FAIL', 'NOT RUN']);
  });

  it('fails a step that returns no pass', async () => {
    const f = stepFile(`module.exports = { modes: { 'signed-out': { signedIn: false } }, steps: [
      { id: 'no', run: async () => ({ pass: false, observed: 'seen' }) }, { id: 'yes', run: async () => ({ pass: true }) },
    ] };`);
    const r = await harness.runWalk(opts(f), internal());
    assert.strictEqual(r.status, 'fail');
    assert.deepStrictEqual(r.steps.map((s) => [s.result, s.observed]), [['FAIL', 'seen'], ['PASS', null]]);
  });
});

describe('walk-harness write counter', () => {
  const WRITER = `module.exports = { modes: { 'signed-out': { signedIn: false } }, steps: [
    { id: 'write', run: async (c) => { await c.page.goto(c.url('/')); const s = await c.page.evaluate(() => fetch('/api/thing', { method: 'POST', body: '{}' }).then((r) => r.status, () => 'blocked')); return { pass: true, observed: s }; } },
    { id: 'after', run: async (c) => { await c.page.goto(c.url('/after-write')); return { pass: true }; } },
  ] };`;

  it('counts and lists each non-GET to the site and lets it through off production', async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(stepFile(WRITER)), internal());
    assert.strictEqual(r.header.production, false);
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.strictEqual(r.writes.count, 1);
    assert.strictEqual(r.writes.requests[0].method, 'POST');
    assert.match(r.writes.requests[0].url, /\/api\/thing$/);
    assert.deepStrictEqual(state.posts, ['POST 127.0.0.1/api/thing']);
  });

  it('aborts the first write to production before it leaves the browser and fails the run', async () => {
    state.posts = [];
    state.hits = [];
    const r = await harness.runWalk(opts(stepFile(WRITER), { base: 'http://hooks.gg' }), internal());
    assert.strictEqual(r.header.production, true);
    assert.strictEqual(r.header.served.status, 200);
    assert.strictEqual(r.status, 'stopped');
    assert.strictEqual(r.stopReason.kind, 'production-write');
    assert.strictEqual(r.writes.count, 1);
    assert.strictEqual(r.writes.requests[0].aborted, true);
    assert.deepStrictEqual(state.posts, []);
    assert.ok(!state.hits.some((h) => h.includes('/after-write')), state.hits.join('\n'));
    assert.deepStrictEqual(r.steps.map((s) => s.result), ['STOPPED', 'NOT RUN']);
  });
});
