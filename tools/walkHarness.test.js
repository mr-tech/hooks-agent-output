'use strict';

const assert = require('node:assert');
const crypto = require('node:crypto');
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

const TIMED = process.env.WALK_HARNESS_TIMED === '1';
const HAS_DISPLAY_0 = fs.existsSync('/tmp/.X11-unix/X0');

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'walk-harness-test-'));
const state = { redirects: {}, hangRoot: false, session: {}, sessionStatus: 200, hits: [], posts: [], getOne: { status: 404, body: {} }, editorText: '', pageGetOnes: [404] };
let server;
let server2;
let tlsServer;
let port;
let tlsPort;
let n = 0;

const html = (body) => `<!doctype html><html><head><title>fixture</title></head><body>${body}</body></html>`;

function handler(req, res) {
  const host = (req.headers.host || '').split(':')[0];
  const url = new URL(req.url, `http://${req.headers.host}`);
  state.hits.push(`${req.method} ${host}${url.pathname}`);
  if (url.pathname === '/redirect') {
    res.writeHead(Number(url.searchParams.get('status')), { location: url.searchParams.get('to') });
    return res.end();
  }
  if (req.method !== 'GET') {
    state.posts.push(`${req.method} ${host}${url.pathname}`);
    res.writeHead(200, { 'content-type': 'application/json', 'access-control-allow-origin': '*' });
    return res.end('{"ok":true}');
  }
  if (state.redirects[`${host}${url.pathname}`]) {
    res.writeHead(302, { location: state.redirects[`${host}${url.pathname}`] });
    return res.end();
  }
  if (host === 'www.hooks.gg' || host === 'alias.example') {
    res.writeHead(308, { location: `http://hooks.gg${url.pathname}${url.search}` });
    return res.end();
  }
  if (url.pathname === '/' && state.hangRoot) return undefined;
  if (!['127.0.0.1', '127.0.0.2', 'hooks.gg', 'hooks.gg.'].includes(host)) {
    res.writeHead(200, { 'content-type': 'text/html' });
    return res.end(html('outside page'));
  }
  if (url.pathname === '/api/auth/session') {
    res.writeHead(state.sessionStatus, { 'content-type': 'application/json' });
    return res.end(JSON.stringify(state.session));
  }
  if (url.pathname === '/api/trpc/other.query') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end('{}');
  }
  if (url.pathname === '/api/trpc/message.getOne' && url.searchParams.has('page')) {
    res.writeHead(state.pageGetOnes[Number(url.searchParams.get('page'))], { 'content-type': 'application/json' });
    return res.end('{}');
  }
  if (url.pathname === '/api/trpc/message.getOne') {
    res.writeHead(state.getOne.status, { 'content-type': 'application/json' });
    return res.end(JSON.stringify(state.getOne.body));
  }
  if (/^\/message\/m\/\d+\/edit$/.test(url.pathname)) {
    res.writeHead(200, { 'content-type': 'text/html' });
    const input = encodeURIComponent(JSON.stringify({ json: url.pathname.split('/')[3] }));
    const reads = state.pageGetOnes.map((_, i) => `await fetch('/api/trpc/message.getOne?input=${input}&page=${i}');`).join(' ');
    return res.end(html(`<p>${state.editorText}</p><script>(async () => { await fetch('/api/trpc/other.query'); ${reads} })()</script>`));
  }
  if (url.pathname === '/long') {
    res.writeHead(200, { 'content-type': 'text/plain' });
    return res.end('a'.repeat(3000));
  }
  if (url.pathname === '/poster') {
    res.writeHead(200, { 'content-type': 'text/html' });
    return res.end(html("<script>fetch('/api/thing?via=poster', { method: 'POST', body: '{}' })</script>"));
  }
  if (url.pathname === '/posts-seen') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify(state.posts.length));
  }
  if (url.pathname === '/text') {
    res.writeHead(200, { 'content-type': 'text/plain' });
    return res.end('plain words');
  }
  if (url.pathname === '/sw.js') {
    res.writeHead(200, { 'content-type': 'text/javascript' });
    return res.end("self.addEventListener('install', () => self.skipWaiting()); self.addEventListener('activate', (e) => e.waitUntil(clients.claim())); self.addEventListener('fetch', (e) => { if (e.request.method !== 'GET') e.respondWith(fetch(e.request.url + '?via=sw', { method: e.request.method, body: 'x' })); });");
  }
  if (url.pathname === '/challenge') {
    res.writeHead(200, { 'content-type': 'text/html' });
    return res.end(html('<iframe src="http://newassets.hcaptcha.com/captcha"></iframe>'));
  }
  if (url.pathname === '/to-login') {
    res.writeHead(302, { location: 'https://discord.com/login?redirect_to=x' });
    return res.end();
  }
  res.writeHead(200, { 'content-type': 'text/html', 'access-control-allow-origin': '*' });
  return res.end(html('<p>page</p>'));
}

const chromeArgs = () => [
  `--host-resolver-rules=MAP alias.example 127.0.0.1:${port}, MAP www.hooks.gg 127.0.0.1:${port}, MAP hooks.gg. 127.0.0.1:${port}, MAP hooks.gg 127.0.0.1:${port}, MAP discord.com 127.0.0.1:${tlsPort}, MAP *.hcaptcha.com 127.0.0.1:${port}`,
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
  return { steps, base: `http://127.0.0.1:${port}`, mode: 'signed-out', out: freshOut(), params: {}, headed: false, stepTimeout: 20, ...extra };
}

const internal = (extra = {}) => ({ chromeArgs: chromeArgs(), ...extra });

const signedOutSteps = (steps) => stepFile(`module.exports = { modes: { 'signed-out': { signedIn: false } }, steps: [${steps}] };`);

const ONE_STEP = `module.exports = { modes: { 'signed-out': { signedIn: false }, kept: { signedIn: true } }, steps: [
  { id: 'open', does: 'open the root', run: async (c) => { await c.page.goto(c.url('/')); return { pass: true, observed: c.page.url() }; } },
] };`;

function fakeChrome(argv0, profile) {
  const child = spawn(process.execPath, ['-e', 'setTimeout(() => {}, 60000)', '--', `--user-data-dir=${profile}`], { argv0, stdio: 'ignore' });
  child.ready = (async () => {
    const deadline = Date.now() + 5000;
    while (Date.now() < deadline) {
      let seen = [];
      try {
        seen = fs.readFileSync(`/proc/${child.pid}/cmdline`, 'utf8').split('\0');
      } catch {
        seen = [];
      }
      if (seen[0] === argv0 && seen.includes(`--user-data-dir=${profile}`)) return;
      await new Promise((r) => setImmediate(r));
    }
    throw new Error(`fake holder ${child.pid} never showed argv0 ${argv0}`);
  })();
  return child;
}

async function withLock(profile, holder, fn) {
  await holder.ready;
  fs.symlinkSync(`box-${holder.pid}`, path.join(profile, 'SingletonLock'));
  try {
    return await fn();
  } finally {
    holder.kill();
    await new Promise((r) => holder.once('exit', r));
    fs.rmSync(path.join(profile, 'SingletonLock'), { force: true });
  }
}

before(async () => {
  server = http.createServer(handler);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  port = server.address().port;
  server2 = http.createServer(handler);
  await new Promise((r) => server2.listen(port, '127.0.0.2', r));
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
  server2.close();
  server.closeAllConnections();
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
    const out = freshOut();
    await assert.rejects(harness.runWalk(opts(stepFile(ONE_STEP), { out }), internal({ harnessDir: fakeHarness('1.65.1', '1.64.0') })), harness.Refusal);
    assert.strictEqual(fs.existsSync(out), false);
  });
});

describe('walk-harness arguments', () => {
  const base = ['--steps', 's', '--base', 'https://hooks.gg/x', '--out', 'o'];

  it('prints its usage with the review state and exits 0 on --help', () => {
    const r = spawnSync(process.execPath, [HARNESS, '--help'], { encoding: 'utf8' });
    assert.strictEqual(r.status, 0);
    assert.match(r.stdout, /^Review state: /);
    assert.match(r.stdout, /second-account/);
    assert.match(r.stdout, /Not seen:[\s\S]*a browser write's redirect hop/);
    assert.match(r.stdout, /Not seen:[\s\S]*a method called through their prototype/);
  });

  it('exits 2 on a missing argument and on an unknown mode', () => {
    assert.strictEqual(spawnSync(process.execPath, [HARNESS, '--mode', 'kept'], { encoding: 'utf8' }).status, 2);
    const r = spawnSync(process.execPath, [HARNESS, ...base, '--mode', 'other'], { encoding: 'utf8' });
    assert.strictEqual(r.status, 2);
    assert.match(r.stderr, /--mode must be one of/);
  });

  it('refuses an unknown argument, a malformed param, a bad base and a bad timeout', () => {
    assert.throws(() => harness.parseArgs([...base, '--mode', 'kept', '--fast']), /unknown argument "--fast"/);
    assert.throws(() => harness.parseArgs([...base, '--mode', 'kept', '--param', 'novalue']), /--param takes <name>=<value>/);
    assert.throws(() => harness.parseArgs(['--steps', 's', '--out', 'o', '--mode', 'kept', '--base', 'ftp://hooks.gg']), /must be http or https/);
    assert.throws(() => harness.parseArgs(['--steps', 's', '--out', 'o', '--mode', 'kept', '--base', 'hooks']), /is not a URL/);
    assert.throws(() => harness.parseArgs([...base, '--mode', 'kept', '--step-timeout', '0']), /--step-timeout must be a positive number/);
  });

  it('defaults the step timeout to 60 s, admits a one-letter param and a part-second timeout, and names a missing argument', () => {
    assert.strictEqual(harness.parseArgs([...base, '--mode', 'kept']).stepTimeout, 60);
    assert.deepStrictEqual(harness.parseArgs([...base, '--mode', 'kept', '--param', 'a=1']).params, { a: '1' });
    assert.strictEqual(harness.parseArgs([...base, '--mode', 'kept', '--step-timeout', '0.5']).stepTimeout, 0.5);
    assert.throws(() => harness.parseArgs(['--base', 'https://hooks.gg', '--out', 'o', '--mode', 'kept']), /--steps is required/);
  });

  it('reads the value flags and refuses a flag with no value', () => {
    const o = harness.parseArgs([...base, '--mode', 'kept', '--headless', '--served-commit', 'abc1234', '--step-timeout', '5']);
    assert.deepStrictEqual([o.headed, o.servedCommit, o.stepTimeout], [false, 'abc1234', 5]);
    assert.strictEqual(harness.parseArgs(['-h']).help, true);
    assert.throws(() => harness.parseArgs([...base, '--mode']), /--mode needs a value/);
  });

  it('reads params, defaults profile modes to headed and the clean mode to headless, and keeps the origin', () => {
    const k = harness.parseArgs([...base, '--mode', 'kept', '--param', 'message=12', '--param', 'marker=a=b']);
    assert.deepStrictEqual(k.params, { message: '12', marker: 'a=b' });
    assert.strictEqual(k.headed, true);
    assert.strictEqual(harness.parseArgs([...base, '--mode', 'signed-out']).headed, false);
    assert.strictEqual(harness.parseArgs([...base, '--mode', 'signed-out', '--headed']).headed, true);
    assert.strictEqual(harness.parseArgs([...base, '--mode', 'signed-out']).base, 'https://hooks.gg');
  });

  it('treats hooks.gg and its subdomains as production, and nothing else', () => {
    assert.strictEqual(harness.isProduction('https://hooks.gg'), true);
    assert.strictEqual(harness.isProduction('https://www.hooks.gg'), true);
    assert.strictEqual(harness.isProduction('http://127.0.0.1:3000'), false);
    assert.strictEqual(harness.isProduction('https://nothooks.gg'), false);
    assert.strictEqual(harness.isProduction('https://hooks.gg.'), true);
    assert.strictEqual(harness.isProduction('https://WWW.Hooks.GG./x'), true);
    assert.strictEqual(harness.isProduction('not a url'), false);
    assert.strictEqual(harness.isProduction('http://127.0.0.2:1/', ['127.0.0.2']), true);
    assert.strictEqual(harness.isDiscordHost('https://discord.com/api/v10/webhooks/1/t'), true);
    assert.strictEqual(harness.isDiscordHost('https://canary.discord.com./api/x'), true);
    assert.strictEqual(harness.isDiscordHost('https://discordapp.com/api'), true);
    assert.strictEqual(harness.isDiscordHost('https://discord.com//api/v10/webhooks/1/t'), true);
    assert.strictEqual(harness.isDiscordHost('https://discord.com/%61pi/v10/webhooks/1/t'), true);
    assert.strictEqual(harness.isDiscordHost('https://discord.com/channels/1'), true);
    assert.strictEqual(harness.isDiscordHost('https://notdiscord.com/api/x'), false);
    assert.strictEqual(harness.isDiscordHost('https://discord.com.example/api/x'), false);
    assert.strictEqual(harness.isDiscordHost('https://cdn.example.com/api/x'), false);
  });

  it('classifies Discord sign-in pages and human checks, and nothing else', () => {
    assert.strictEqual(harness.classifyFrameUrl('https://discord.com/login?redirect_to=%2F'), 'signin');
    assert.strictEqual(harness.classifyFrameUrl('https://discord.com/register'), 'signin');
    assert.strictEqual(harness.classifyFrameUrl('https://canary.discord.com/login'), 'signin');
    assert.strictEqual(harness.classifyFrameUrl('https://discord.com/oauth2/authorize?client_id=1'), 'signin');
    assert.strictEqual(harness.classifyFrameUrl('https://discord.com/api/oauth2/authorize?client_id=1'), 'signin');
    assert.strictEqual(harness.classifyFrameUrl('https://discord.com/api/v9/oauth2/authorize?client_id=1'), 'signin');
    assert.strictEqual(harness.classifyFrameUrl('https://hcaptcha.com/1/api.js'), 'challenge');
    assert.strictEqual(harness.classifyFrameUrl('https://newassets.hcaptcha.com/captcha/v1/x'), 'challenge');
    assert.strictEqual(harness.classifyFrameUrl('https://challenges.cloudflare.com/cdn-cgi/x'), 'challenge');
    assert.strictEqual(harness.classifyFrameUrl('https://discord.com/channels/1/2'), null);
    assert.strictEqual(harness.classifyFrameUrl('https://discord.com/loginx'), null);
    assert.strictEqual(harness.classifyFrameUrl('https://hooks.gg/login'), null);
    assert.strictEqual(harness.classifyFrameUrl('https://nothcaptcha.com/'), null);
    assert.strictEqual(harness.classifyFrameUrl('about:blank'), null);
    assert.strictEqual(harness.classifyFrameUrl('https://discord.com./login'), 'signin');
    assert.strictEqual(harness.classifyFrameUrl('https://hcaptcha.com./x'), 'challenge');
    assert.strictEqual(harness.classifyFrameUrl(''), null);
  });
});

describe('walk-harness step files', () => {
  it('refuses a module with no modes and steps', () => {
    assert.throws(() => harness.loadStepFile(stepFile('module.exports = { steps: [] };'), 'kept', {}), /exports no \{ modes, steps \}/);
    assert.throws(() => harness.loadStepFile(stepFile('module.exports = null;'), 'kept', {}), /exports no \{ modes, steps \}/);
    assert.throws(() => harness.loadStepFile(stepFile("module.exports = { modes: { kept: { signedIn: true } }, steps: 'a' };"), 'kept', {}), /exports no \{ modes, steps \}/);
  });

  it('refuses a sign-in declaration that is not true or false', () => {
    const f = stepFile(`module.exports = { modes: { kept: { signedIn: 'yes' } }, steps: [{ id: 'a', run: async () => ({ pass: true }) }] };`);
    assert.throws(() => harness.loadStepFile(f, 'kept', {}), /declares no signedIn state for mode kept \(it declares: kept\)/);
  });

  it('refuses a step file that declares no sign-in state for the mode', () => {
    assert.throws(() => harness.loadStepFile(stepFile(ONE_STEP), 'second-account', {}), /declares no signedIn state for mode second-account/);
  });

  it('refuses a step file whose params are not given', () => {
    const f = stepFile(`module.exports = { modes: { kept: { signedIn: true } }, params: ['message'], steps: [{ id: 'a', run: async () => ({ pass: true }) }] };`);
    assert.throws(() => harness.loadStepFile(f, 'kept', {}), /needs --param message=<value>/);
    const two = stepFile(`module.exports = { modes: { kept: { signedIn: true } }, params: ['message', 'marker'], steps: [{ id: 'a', run: async () => ({ pass: true }) }] };`);
    assert.throws(() => harness.loadStepFile(two, 'kept', {}), /needs --param message=<value> --param marker=<value>/);
    assert.strictEqual(harness.loadStepFile(f, 'kept', { message: '1' }).steps.length, 1);
  });

  it('refuses a step with no id or no run function, and a repeated id', () => {
    assert.throws(() => harness.loadStepFile(stepFile(`module.exports = { modes: { kept: { signedIn: true } }, steps: [{ id: 'a' }] };`), 'kept', {}), /every step needs an id and a run function/);
    assert.throws(() => harness.loadStepFile(stepFile(`module.exports = { modes: { kept: { signedIn: true } }, steps: [{ run: async () => ({}) }] };`), 'kept', {}), /every step needs an id and a run function/);
    assert.throws(() => harness.loadStepFile(stepFile(`module.exports = { modes: { kept: { signedIn: true } }, steps: [null] };`), 'kept', {}), /every step needs an id and a run function/);
    const dup = `module.exports = { modes: { kept: { signedIn: true } }, steps: [{ id: 'a', run: async () => ({}) }, { id: 'a', mode: 'second-account', run: async () => ({}) }] };`;
    assert.throws(() => harness.loadStepFile(stepFile(dup), 'kept', {}), /step id a is repeated/);
  });

  it('keeps only the steps of the run mode, refuses a mode with none, and hashes the file', () => {
    const src = `module.exports = { modes: { kept: { signedIn: true }, 'second-account': { signedIn: true }, 'signed-out': { signedIn: false } }, steps: [
      { id: 'a', mode: 'kept', run: async () => ({ pass: true }) }, { id: 'b', mode: 'second-account', run: async () => ({ pass: true }) }, { id: 'c', mode: 'kept', run: async () => ({ pass: true }) }] };`;
    const f = stepFile(src);
    const s = harness.loadStepFile(f, 'kept', {});
    assert.deepStrictEqual(s.steps.map((x) => x.id), ['a', 'c']);
    assert.strictEqual(s.signedIn, true);
    assert.strictEqual(s.sha256, crypto.createHash('sha256').update(src).digest('hex'));
    assert.throws(() => harness.loadStepFile(f, 'signed-out', {}), /has no step for mode signed-out/);
  });

  it('runs a step with no mode in every mode', () => {
    assert.deepStrictEqual(harness.loadStepFile(stepFile(ONE_STEP), 'kept', {}).steps.map((x) => x.id), ['open']);
  });

  it('loads both first step files in each mode they declare', () => {
    const access = path.join(HARNESS_DIR, 'steps', 'access-two-account.js');
    const editor = path.join(HARNESS_DIR, 'steps', 'editor-signed-out.js');
    const p = { message: '1', marker: 'm' };
    assert.deepStrictEqual(harness.loadStepFile(access, 'second-account', p).steps.map((x) => x.id), ['owner-getOne', 'owner-editor']);
    assert.deepStrictEqual(harness.loadStepFile(access, 'kept', p).steps.map((x) => x.id), ['other-getOne', 'other-editor']);
    assert.throws(() => harness.loadStepFile(access, 'signed-out', p), /declares no signedIn state/);
    assert.strictEqual(harness.loadStepFile(editor, 'signed-out', {}).steps.length, 8);
    assert.throws(() => harness.loadStepFile(editor, 'kept', {}), /declares no signedIn state/);
  });

  it('makes an out directory whose parents do not exist yet', async () => {
    const out = path.join(freshOut(), 'a', 'b');
    const r = await harness.runWalk(opts(stepFile(ONE_STEP), { out }), internal());
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.ok(fs.existsSync(path.join(out, 'result.json')));
  });

  it('refuses an out directory that is not empty, and an out path that is a file', async () => {
    const out = freshOut();
    fs.mkdirSync(out);
    fs.writeFileSync(path.join(out, 'old.json'), '{}');
    await assert.rejects(harness.runWalk(opts(stepFile(ONE_STEP), { out }), internal()), /is not empty/);
    const file = freshOut();
    fs.writeFileSync(file, '');
    await assert.rejects(harness.runWalk(opts(stepFile(ONE_STEP), { out: file }), internal()), /is not a directory/);
  });
});

describe('walk-harness launch modes', () => {
  const estate = (accounts) => {
    const f = path.join(tmp, `estate-${++n}.json`);
    fs.writeFileSync(f, JSON.stringify({ accounts }));
    return f;
  };

  it('reports a profile mode unavailable when test-estate.json gives no usable profile', () => {
    assert.match(harness.resolveProfile('kept', path.join(tmp, 'no-estate.json')).unavailable, /test-estate\.json not readable/);
    assert.match(harness.resolveProfile('kept', estate([{ name: 'test account 2', chrome_profile: tmp }])).unavailable, /names no chrome_profile for test account 1/);
    assert.match(harness.resolveProfile('kept', estate([{ name: 'test account 1' }])).unavailable, /names no chrome_profile for test account 1/);
    const noAccounts = path.join(tmp, `estate-${++n}.json`);
    fs.writeFileSync(noAccounts, '{}');
    assert.match(harness.resolveProfile('kept', noAccounts).unavailable, /names no chrome_profile for test account 1/);
    assert.match(harness.resolveProfile('second-account', estate([{ name: 'test account 1', chrome_profile: tmp }, { name: 'test account 2' }])).unavailable, /names no second-account profile/);
    assert.match(harness.resolveProfile('kept', estate([{ name: 'test account 1', chrome_profile: path.join(tmp, 'gone') }])).unavailable, /the kept profile .* does not exist/);
    const f = estate([{ name: 'test account 1', chrome_profile: tmp }, { name: 'test account 2', chrome_profile: path.join(tmp, 'absent-profile') }]);
    assert.match(harness.resolveProfile('second-account', f).unavailable, /no second-account profile exists on disk/);
    assert.match(harness.resolveProfile('second-account', estate([{ name: 'test account 1', chrome_profile: tmp }])).unavailable, /names no second-account profile/);
    assert.deepStrictEqual(harness.resolveProfile('signed-out', path.join(tmp, 'no-estate.json')), { profile: null });
  });

  it('finds test account 1 wherever it is listed, takes the first existing other account, and names every missing one', () => {
    const p2 = fs.mkdtempSync(path.join(tmp, 'p2-'));
    const p3 = fs.mkdtempSync(path.join(tmp, 'p3-'));
    assert.deepStrictEqual(harness.resolveProfile('kept', estate([{ name: 'test account 2', chrome_profile: p2 }, { name: 'test account 1', chrome_profile: tmp }])), { profile: tmp, account: 'test account 1' });
    assert.deepStrictEqual(harness.resolveProfile('second-account', estate([{ name: 'test account 2', chrome_profile: p2 }, { name: 'test account 3', chrome_profile: p3 }])), { profile: p2, account: 'test account 2' });
    const gone = estate([{ name: 'test account 2', chrome_profile: path.join(tmp, 'gone-2') }, { name: 'test account 3', chrome_profile: path.join(tmp, 'gone-3') }]);
    assert.match(harness.resolveProfile('second-account', gone).unavailable, /named: .*gone-2, .*gone-3\)$/);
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
    assert.match(r.stdout, /^status unavailable: unavailable: test-estate\.json names no second-account profile; writes 0; result /);
    const result = JSON.parse(fs.readFileSync(path.join(out, 'result.json'), 'utf8'));
    assert.strictEqual(result.status, 'unavailable');
    assert.strictEqual(result.stopReason.kind, 'unavailable');
    assert.strictEqual(result.steps.length, 0);
  });

  it('runs a clean context signed out and records the header', async () => {
    state.session = {};
    const f = stepFile(ONE_STEP);
    const o = opts(f, { servedCommit: 'abc1234' });
    const r = await harness.runWalk(o, internal());
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.strictEqual(r.header.signIn.state, 'signed-out');
    assert.strictEqual(r.header.signIn.userId, null);
    assert.strictEqual(r.header.served.status, 200);
    assert.strictEqual(r.header.served.url, `http://127.0.0.1:${port}/`);
    assert.strictEqual(r.header.served.commit, 'abc1234');
    assert.strictEqual(r.header.stepFileSha256, crypto.createHash('sha256').update(ONE_STEP).digest('hex'));
    assert.match(r.header.browser, /^Chrome\//);
    assert.strictEqual(r.header.playwrightCore, JSON.parse(fs.readFileSync(path.join(HARNESS_DIR, 'package.json'), 'utf8')).dependencies['playwright-core']);
    assert.deepStrictEqual(r.cleanup, { contextClosed: true });
    assert.strictEqual(r.header.stepFile, path.relative(process.cwd(), f));
    assert.strictEqual(r.header.stepFileName, path.basename(f));
    assert.deepStrictEqual([r.header.account, r.header.profile, r.header.production], [null, null, false]);
    assert.strictEqual(r.steps[0].result, 'PASS');
    assert.strictEqual(r.steps[0].observed, `http://127.0.0.1:${port}/`);
    assert.ok(fs.statSync(path.join(o.out, r.steps[0].evidence)).size > 0);
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(path.join(o.out, 'result.json'), 'utf8')), JSON.parse(JSON.stringify(r)));
  });

  it('stops before any step when the session is signed in and the file declares signed out', async () => {
    state.session = { user: { id: '42' }, expires: 'x' };
    const r = await harness.runWalk(opts(stepFile(ONE_STEP)), internal());
    state.session = {};
    assert.strictEqual(r.status, 'stopped');
    assert.strictEqual(r.stopReason.kind, 'sign-in-state');
    assert.strictEqual(r.header.signIn.state, 'signed-in');
    assert.strictEqual(r.header.signIn.userId, '42');
    assert.strictEqual(r.header.served.commit, null);
    assert.deepStrictEqual(r.steps.map((s) => s.result), ['NOT RUN']);
  });

  it('reads a signed-in session that carries no user id as signed in, with no id', async () => {
    state.session = { user: { name: 'n' } };
    const r = await harness.runWalk(opts(stepFile(ONE_STEP), { mode: 'kept' }), internal({ profile: fs.mkdtempSync(path.join(tmp, 'profile-')) }));
    state.session = {};
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.deepStrictEqual([r.header.signIn.state, r.header.signIn.userId], ['signed-in', null]);
  });

  it('reports a browser that will not launch as a stopped run', async () => {
    const r = await harness.runWalk(opts(stepFile(ONE_STEP)), internal({ chrome: path.join(tmp, 'no-such-chrome') }));
    assert.strictEqual(r.status, 'stopped');
    assert.strictEqual(r.stopReason.kind, 'harness-error');
    assert.match(r.stopReason.detail, /^browserType\.launch/);
    assert.deepStrictEqual(r.steps, []);
  });

  it('opens a headless page at 1300 by 900 unless headed', async () => {
    const f = signedOutSteps(`{ id: 'look', run: async (c) => ({ pass: true, observed: await c.page.evaluate(() => [navigator.userAgent.includes('HeadlessChrome'), innerWidth, innerHeight]) }) }`);
    const r = await harness.runWalk(opts(f), internal());
    assert.deepStrictEqual(r.steps[0].observed, [true, 1300, 900]);
  });

  it('stops before any step when the session cannot be read', async () => {
    state.sessionStatus = 500;
    const r = await harness.runWalk(opts(stepFile(ONE_STEP)), internal());
    state.sessionStatus = 200;
    assert.strictEqual(r.status, 'stopped');
    assert.strictEqual(r.stopReason.kind, 'sign-in-unreadable');
    assert.strictEqual(r.header.signIn.state, 'unreadable');
    assert.deepStrictEqual(r.steps.map((s) => s.result), ['NOT RUN']);
  });

  it('stops before any step when the base does not answer', async () => {
    const closed = http.createServer();
    await new Promise((r) => closed.listen(0, '127.0.0.1', r));
    const dead = closed.address().port;
    await new Promise((r) => closed.close(r));
    const r = await harness.runWalk(opts(stepFile(ONE_STEP), { base: `http://127.0.0.1:${dead}` }), internal());
    assert.strictEqual(r.status, 'stopped');
    assert.strictEqual(r.stopReason.kind, 'unreachable');
    assert.match(String(r.header.served.status), /^unreachable: /);
    assert.deepStrictEqual(r.steps.map((s) => s.result), ['NOT RUN']);
  });

  it('runs a profile mode on its profile, closes it and empties its cache files', async () => {
    state.session = { user: { id: '7' } };
    const profile = fs.mkdtempSync(path.join(tmp, 'profile-'));
    fs.mkdirSync(path.join(profile, 'Default', 'Cache', 'Cache_Data'), { recursive: true });
    fs.writeFileSync(path.join(profile, 'Default', 'Cache', 'Cache_Data', 'seeded'), 'x');
    fs.mkdirSync(path.join(profile, 'GPUPersistentCache'), { recursive: true });
    fs.writeFileSync(path.join(profile, 'GPUPersistentCache', 'seeded'), 'x');
    const f = stepFile(`module.exports = { modes: { kept: { signedIn: true } }, steps: [{ id: 'tabs', run: async (c) => { await c.page.goto(c.url('/')); return { pass: true, observed: c.context.pages().length }; } }] };`);
    const r = await harness.runWalk(opts(f, { mode: 'kept' }), internal({ profile }));
    state.session = {};
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.strictEqual(r.header.signIn.userId, '7');
    assert.deepStrictEqual([r.header.profile, r.header.account], [profile, 'test override']);
    assert.strictEqual(r.steps[0].observed, 2);
    assert.ok(fs.existsSync(path.join(profile, 'Default', 'Preferences')), 'the run used the profile directory');
    assert.deepStrictEqual(r.cleanup, { profileClosed: true, caches: 'emptied' });
    assert.strictEqual(fs.existsSync(path.join(profile, 'Default', 'Cache', 'Cache_Data', 'seeded')), false);
    assert.strictEqual(fs.existsSync(path.join(profile, 'GPUPersistentCache', 'seeded')), false);
    assert.strictEqual(harness.profileHolder(profile), null);
  });

  it('empties nested cache files of a profile that has only some cache directories', () => {
    const profile = fs.mkdtempSync(path.join(tmp, 'bare-'));
    fs.mkdirSync(path.join(profile, 'Default', 'Code Cache', 'js', 'deep'), { recursive: true });
    fs.writeFileSync(path.join(profile, 'Default', 'Code Cache', 'js', 'deep', 'f'), 'x');
    fs.writeFileSync(path.join(profile, 'Default', 'Preferences'), '{}');
    assert.strictEqual(harness.emptyCaches(profile), 'emptied');
    assert.strictEqual(fs.existsSync(path.join(profile, 'Default', 'Code Cache', 'js', 'deep', 'f')), false);
    assert.strictEqual(fs.existsSync(path.join(profile, 'Default', 'Code Cache', 'js', 'deep')), true);
    assert.strictEqual(fs.existsSync(path.join(profile, 'Default', 'Preferences')), true);
  });

  it('names a holder only for a live chrome on that profile', async () => {
    const profile = fs.mkdtempSync(path.join(tmp, 'held-'));
    await withLock(profile, fakeChrome('chrome', profile), async () => {
      assert.strictEqual(typeof harness.profileHolder(profile), 'number');
    });
    await withLock(profile, fakeChrome('node', profile), async () => {
      assert.strictEqual(harness.profileHolder(profile), null);
    });
    await withLock(profile, fakeChrome('chrome', path.join(tmp, 'another-profile')), async () => {
      assert.strictEqual(harness.profileHolder(profile), null);
    });
    const dead = fakeChrome('chrome', profile);
    await withLock(profile, dead, async () => {});
    fs.symlinkSync(`box-${dead.pid}`, path.join(profile, 'SingletonLock'));
    assert.strictEqual(harness.profileHolder(profile), null);
  });

  it('refuses a profile a running Chrome holds, and leaves its caches alone', async () => {
    const profile = fs.mkdtempSync(path.join(tmp, 'held-'));
    fs.mkdirSync(path.join(profile, 'Default', 'Cache'), { recursive: true });
    fs.writeFileSync(path.join(profile, 'Default', 'Cache', 'seeded'), 'x');
    await withLock(profile, fakeChrome('chrome', profile), async () => {
      await assert.rejects(harness.runWalk(opts(stepFile(ONE_STEP), { mode: 'kept' }), internal({ profile })), /is held by a running Chrome/);
      assert.strictEqual(harness.emptyCaches(profile), 'held');
    });
    assert.strictEqual(fs.existsSync(path.join(profile, 'Default', 'Cache', 'seeded')), true);
  });

  it('refuses a profile held by a Chrome that Playwright launched, and leaves its caches alone', async () => {
    const { chromium } = require(path.join(HARNESS_DIR, 'node_modules', 'playwright-core'));
    const profile = fs.mkdtempSync(path.join(tmp, 'pw-held-'));
    const holder = await chromium.launchPersistentContext(profile, { executablePath: '/usr/bin/google-chrome', headless: true });
    try {
      fs.mkdirSync(path.join(profile, 'Default', 'Cache'), { recursive: true });
      fs.writeFileSync(path.join(profile, 'Default', 'Cache', 'seeded'), 'x');
      await assert.rejects(harness.runWalk(opts(stepFile(ONE_STEP), { mode: 'kept' }), internal({ profile })), /is held by a running Chrome/);
      assert.strictEqual(harness.emptyCaches(profile), 'held');
      assert.strictEqual(fs.existsSync(path.join(profile, 'Default', 'Cache', 'seeded')), true);
    } finally {
      await holder.close();
    }
  });

  it('launches headed on display :0 when DISPLAY is unset', { skip: !HAS_DISPLAY_0 && 'no X display :0 on this box' }, async () => {
    const saved = process.env.DISPLAY;
    delete process.env.DISPLAY;
    try {
      const f = signedOutSteps(`{ id: 'look', run: async (c) => ({ pass: true, observed: await c.page.evaluate(() => navigator.userAgent.includes('HeadlessChrome')) }) }`);
      const r = await harness.runWalk(opts(f, { headed: true }), internal());
      assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
      assert.strictEqual(r.header.headed, true);
      assert.strictEqual(r.steps[0].observed, false);
    } finally {
      if (saved !== undefined) process.env.DISPLAY = saved;
    }
  });

  it('counts a write a service worker makes for the page', async () => {
    state.posts = [];
    const f = signedOutSteps(`{ id: 'sw', run: async (c) => {
      await c.page.goto(c.url('/'));
      await c.page.evaluate(async () => { await navigator.serviceWorker.register('/sw.js'); await navigator.serviceWorker.ready; });
      await c.page.reload();
      const controlled = await c.page.evaluate(() => !!navigator.serviceWorker.controller);
      const status = await c.page.evaluate(() => fetch('/api/w', { method: 'POST', body: '{}' }).then((r) => r.status, () => 'blocked'));
      return { pass: true, observed: { controlled, status } }; } }`);
    const r = await harness.runWalk(opts(f), internal());
    assert.deepStrictEqual(r.steps[0].observed, { controlled: true, status: 200 });
    assert.deepStrictEqual(state.posts, ['POST 127.0.0.1/api/w']);
    assert.strictEqual(r.writes.count, 1);
    assert.match(r.writes.requests[0].url, /\/api\/w\?via=sw$/);
  });
});

describe('walk-harness steps and stops', () => {
  it('gives a step getJson through the browser, parsed or as text', async () => {
    state.session = {};
    const f = signedOutSteps(`{ id: 'reads', run: async (c) => ({ pass: true, observed: [await c.getJson('/api/auth/session'), await c.getJson('/text'), (await c.getJson('/long')).body.length] }) }`);
    const r = await harness.runWalk(opts(f), internal());
    assert.deepStrictEqual(r.steps[0].observed, [{ status: 200, body: {} }, { status: 200, body: 'plain words' }, 2000]);
  });

  it('keeps evidence inside the out directory whatever the step id', async () => {
    const f = signedOutSteps(`{ id: '../../escape', run: async (c) => { await c.page.goto(c.url('/')); return { pass: true, observed: await c.shot('../up') }; } }`);
    const o = opts(f);
    const r = await harness.runWalk(o, internal());
    assert.strictEqual(path.dirname(path.join(o.out, r.steps[0].evidence)), o.out);
    assert.strictEqual(path.dirname(r.steps[0].observed), o.out);
    assert.ok(fs.existsSync(r.steps[0].observed));
  });

  it('stops on a human check: no screenshot, the browser closed, no later step', async () => {
    const f = signedOutSteps(`
      { id: 'open', run: async (c) => { await c.page.goto(c.url('/challenge')).catch(() => {}); const shot = await c.shot('during').then(() => 'taken', (e) => e.message); const closed = c.page.isClosed() ? 'closed' : await c.page.waitForEvent('close', { timeout: 10000 }).then(() => 'closed', () => 'open'); return { pass: true, observed: { shot, closed } }; } },
      { id: 'after', run: async (c) => { await c.page.goto(c.url('/acted-after')); return { pass: true }; } }`);
    state.hits = [];
    const o = opts(f);
    const r = await harness.runWalk(o, internal());
    assert.strictEqual(r.status, 'stopped');
    assert.strictEqual(r.stopReason.kind, 'challenge');
    assert.match(r.stopReason.detail, /hcaptcha\.com/);
    assert.deepStrictEqual(r.steps.map((s) => s.result), ['STOPPED', 'NOT RUN']);
    assert.deepStrictEqual(r.steps[0].observed, { shot: 'the run has stopped; no screenshot', closed: 'closed' });
    assert.strictEqual(r.steps[0].evidence, null);
    assert.strictEqual(r.steps[0].error, null);
    assert.deepStrictEqual(fs.readdirSync(o.out), ['result.json']);
    assert.ok(!state.hits.some((h) => h.includes('/acted-after')), state.hits.join('\n'));
  });

  it('stops on a human check in a page the walk opens', async () => {
    const f = signedOutSteps(`{ id: 'popup', run: async (c) => { await c.page.goto(c.url('/')); const [p] = await Promise.all([c.context.waitForEvent('page'), c.page.evaluate(() => window.open('/challenge'))]); if (!c.page.isClosed()) await c.page.waitForEvent('close', { timeout: 10000 }).catch(() => {}); return { pass: true, observed: p.url() }; } }`);
    const r = await harness.runWalk(opts(f), internal());
    assert.strictEqual(r.status, 'stopped');
    assert.strictEqual(r.stopReason.kind, 'challenge');
  });

  it('writes the result after each step, so a later step can read the earlier rows', async () => {
    const f = signedOutSteps(`{ id: 'first', run: async () => ({ pass: true }) }, { id: 'second', run: async (c) => ({ pass: true, observed: JSON.parse(require('fs').readFileSync(require('path').join(c.params.out, 'result.json'), 'utf8')).steps.map((s) => s.result) }) }`);
    const o = opts(f);
    o.params = { out: o.out };
    const r = await harness.runWalk(o, internal());
    assert.deepStrictEqual(r.steps[1].observed, ['PASS']);
  });

  it('stops on a Discord sign-in page it did not expect', async () => {
    const f = signedOutSteps(`{ id: 'open', run: async (c) => { await c.page.goto(c.url('/to-login')).catch(() => {}); if (!c.page.isClosed()) await c.page.waitForEvent('close', { timeout: 10000 }).catch(() => {}); await c.page.title(); return { pass: true }; } }`);
    const o = opts(f);
    const r = await harness.runWalk(o, internal());
    assert.strictEqual(r.status, 'stopped');
    assert.strictEqual(r.stopReason.kind, 'signin');
    assert.match(r.stopReason.detail, /discord\.com\/login/);
    assert.strictEqual(r.steps[0].result, 'STOPPED');
    assert.match(r.steps[0].error, /closed/);
    assert.deepStrictEqual(fs.readdirSync(o.out), ['result.json']);
  });

  it('stops the run at a step that outlives its timeout', { skip: !TIMED && 'time-based: set WALK_HARNESS_TIMED=1' }, async () => {
    const f = signedOutSteps(`{ id: 'hang', run: () => new Promise(() => {}) }, { id: 'next', run: async () => ({ pass: true }) }`);
    const r = await harness.runWalk(opts(f, { stepTimeout: 1 }), internal());
    assert.strictEqual(r.status, 'stopped');
    assert.strictEqual(r.stopReason.kind, 'step-timeout');
    assert.deepStrictEqual(r.steps.map((s) => s.result), ['FAIL', 'NOT RUN']);
  });

  it('fails a step that does not return pass true, and one that throws, and runs on', async () => {
    const f = signedOutSteps(`{ id: 'no', run: async () => ({ pass: false, observed: 'seen' }) }, { id: 'truthy', run: async () => ({ pass: 1 }) }, { id: 'nothing', run: async () => {} }, { id: 'throws', run: async () => { throw new Error('boom'); } }, { id: 'plain', run: () => { throw 'words'; } }, { id: 'yes', run: async () => ({ pass: true }) }`);
    const o = opts(f);
    const r = await harness.runWalk(o, internal());
    assert.strictEqual(r.status, 'fail');
    assert.strictEqual(r.stopReason, null);
    assert.deepStrictEqual(r.steps.map((s) => [s.result, s.observed, s.error]), [['FAIL', 'seen', null], ['FAIL', null, null], ['FAIL', null, null], ['FAIL', null, 'boom'], ['FAIL', null, 'words'], ['PASS', null, null]]);
    assert.deepStrictEqual(r.steps.map((s) => [s.does, s.expect]), Array(6).fill([null, null]));
    assert.deepStrictEqual(JSON.parse(fs.readFileSync(path.join(o.out, 'result.json'), 'utf8')), JSON.parse(JSON.stringify(r)));
    assert.deepStrictEqual(r.steps.map((s) => s.evidence), ['01-no.png', '02-truthy.png', '03-nothing.png', '04-throws.png', '05-plain.png', '06-yes.png']);
  });

  it('keeps the first 300 characters of the first line of a step error', async () => {
    const f = signedOutSteps(`{ id: 'long', run: async () => { throw new Error('b' + 'x'.repeat(400) + '\\nsecond line'); } }`);
    const r = await harness.runWalk(opts(f), internal());
    assert.strictEqual(r.steps[0].error, 'b' + 'x'.repeat(299));
  });

  it('records a capture that fails on a run that has not stopped', async () => {
    const f = signedOutSteps(`{ id: 'closes', run: async (c) => { await c.page.close(); return { pass: true }; } }`);
    const r = await harness.runWalk(opts(f), internal());
    assert.strictEqual(r.steps[0].result, 'PASS');
    assert.strictEqual(r.steps[0].evidence, null);
    assert.match(r.steps[0].error, /^screenshot failed: /);
  });

  it('fails the run when only a later step fails', async () => {
    const r = await harness.runWalk(opts(signedOutSteps(`{ id: 'yes', run: async () => ({ pass: true }) }, { id: 'no', run: async () => ({ pass: false }) }`)), internal());
    assert.strictEqual(r.status, 'fail');
  });

  it('exits 0 on a pass, 1 on a fail and 2 on a refusal from the command line', async () => {
    state.session = {};
    const run = (f, out) =>
      new Promise((resolve) => {
        const child = spawn(process.execPath, [HARNESS, '--steps', f, '--base', `http://127.0.0.1:${port}`, '--mode', 'signed-out', '--out', out], { stdio: ['ignore', 'pipe', 'pipe'], timeout: 30000 });
        let stdout = '';
        let stderr = '';
        child.stdout.on('data', (d) => (stdout += d));
        child.stderr.on('data', (d) => (stderr += d));
        child.on('close', (status) => resolve({ status, stdout, stderr }));
      });
    const pass = await run(stepFile(ONE_STEP), freshOut());
    assert.strictEqual(pass.status, 0, pass.stderr);
    assert.match(pass.stdout, /^open PASS\nstatus pass; writes 0; result /);
    const fail = await run(signedOutSteps(`{ id: 'no', run: async () => { throw new Error('boom'); } }`), freshOut());
    assert.strictEqual(fail.status, 1, fail.stderr);
    assert.match(fail.stdout, /^no FAIL \(boom\)\nstatus fail; writes 0; /);
    const broken = await run(stepFile('module.exports = {'), freshOut());
    assert.strictEqual(broken.status, 1);
    assert.match(broken.stderr, /SyntaxError/);
    const out = freshOut();
    fs.mkdirSync(out);
    fs.writeFileSync(path.join(out, 'x'), '');
    const refused = await run(stepFile(ONE_STEP), out);
    assert.strictEqual(refused.status, 2);
    assert.match(refused.stderr, /refused: --out .* is not empty/);
  });
});

describe('walk-harness header reads', () => {
  it('stops a run whose base never answers the header read, within the step timeout', { skip: !TIMED && 'time-based: waits out a 2 s header read; set WALK_HARNESS_TIMED=1' }, async () => {
    state.hangRoot = true;
    try {
      const r = await harness.runWalk(opts(stepFile(ONE_STEP), { stepTimeout: 2 }), internal());
      assert.strictEqual(r.status, 'stopped');
      assert.match(r.stopReason.detail, /the header read timed out after 2 s/);
      assert.deepStrictEqual(r.steps, []);
    } finally {
      state.hangRoot = false;
    }
  });
});

describe('the two-account access step file', () => {
  const ACCESS = path.join(HARNESS_DIR, 'steps', 'access-two-account.js');
  const MARK = 'access-marker-text';
  const found = { status: 200, body: { result: { data: { json: { content: MARK } } } } };
  const missing = { status: 404, body: { error: { json: { message: 'One of the provided messages does not exist.', data: { code: 'NOT_FOUND', httpStatus: 404 } } } } };
  const runAs = async (mode, getOne, editorText, pageGetOnes = [404], stepTimeout = 20) => {
    state.session = { user: { id: mode === 'kept' ? '1' : '2' } };
    state.getOne = getOne;
    state.editorText = editorText;
    state.pageGetOnes = pageGetOnes;
    const r = await harness.runWalk(opts(ACCESS, { mode, params: { message: '5', marker: MARK }, stepTimeout }), internal({ profile: fs.mkdtempSync(path.join(tmp, 'profile-')) }));
    state.session = {};
    return r.steps.map((s) => [s.id, s.result]);
  };

  it('passes the owner who reads its message and its marker', async () => {
    assert.deepStrictEqual(await runAs('second-account', found, MARK), [['owner-getOne', 'PASS'], ['owner-editor', 'PASS']]);
  });

  it('fails the owner run when the message read carries no marker', async () => {
    const r = await runAs('second-account', { status: 200, body: { result: { data: { json: { content: 'other' } } } } }, MARK);
    assert.deepStrictEqual(r[0], ['owner-getOne', 'FAIL']);
  });

  it('passes test account 1 refused the message, and fails it where the message or its page leaks', { skip: !TIMED && 'time-based: the editor step reads the page for 8 s; set WALK_HARNESS_TIMED=1' }, async () => {
    assert.deepStrictEqual(await runAs('kept', missing, ''), [['other-getOne', 'PASS'], ['other-editor', 'PASS']]);
    assert.deepStrictEqual(await runAs('kept', found, '', [200]), [['other-getOne', 'FAIL'], ['other-editor', 'FAIL']]);
    assert.deepStrictEqual(await runAs('kept', missing, MARK), [['other-getOne', 'PASS'], ['other-editor', 'FAIL']]);
    const other = { status: 200, body: { result: { data: { json: { content: 'other' } } } } };
    assert.deepStrictEqual((await runAs('kept', other, ''))[0], ['other-getOne', 'FAIL']);
    assert.deepStrictEqual((await runAs('kept', missing, '', []))[1], ['other-editor', 'FAIL']);
    assert.deepStrictEqual((await runAs('kept', missing, '', [404, 200]))[1], ['other-editor', 'FAIL']);
    assert.deepStrictEqual((await runAs('kept', missing, '', [200, 404]))[1], ['other-editor', 'FAIL']);
    assert.deepStrictEqual((await runAs('kept', missing, '', [404, 404]))[1], ['other-editor', 'PASS']);
  });

  it('fails the owner run when its editor never shows the marker', { skip: !TIMED && 'time-based: the owner editor step waits 20 s for the marker; set WALK_HARNESS_TIMED=1' }, async () => {
    const r = await runAs('second-account', found, '', [404], 40);
    assert.deepStrictEqual(r, [['owner-getOne', 'PASS'], ['owner-editor', 'FAIL']]);
  });
});

describe('walk-harness write counter', () => {
  const WRITER = `{ id: 'write', run: async (c) => { await c.page.goto(c.url('/')); const s = await c.page.evaluate(() => fetch('/api/thing', { method: 'POST', body: '{}' }).then((r) => r.status, () => 'blocked')); return { pass: true, observed: s }; } },
    { id: 'after', run: async (c) => { await c.page.goto(c.url('/after-write')); return { pass: true }; } }`;

  it('counts and lists each non-GET to the site and lets it through off production', async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(signedOutSteps(WRITER)), internal());
    assert.strictEqual(r.header.production, false);
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.strictEqual(r.steps[0].observed, 200);
    assert.strictEqual(r.writes.count, 1);
    assert.strictEqual(r.writes.requests[0].method, 'POST');
    assert.strictEqual(r.writes.requests[0].aborted, false);
    assert.match(r.writes.requests[0].url, /\/api\/thing$/);
    assert.deepStrictEqual(state.posts, ['POST 127.0.0.1/api/thing']);
  });

  const pageWrite = (target) => signedOutSteps(`{ id: 'write', run: async (c) => { await c.page.goto(c.url('/')); const s = await c.page.evaluate((u) => fetch(u, { method: 'POST', body: 'x' }).then((r) => r.status, () => 'blocked'), ${JSON.stringify(target)}); return { pass: true, observed: s }; } }, { id: 'after', run: async (c) => { await c.page.goto(c.url('/after-write')); return { pass: true }; } }`);
  const WEBHOOK = 'https://discord.com/api/v10/webhooks/1/tok';

  it('counts a write to another origin with its host, and lets it through', async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(pageWrite(`http://localhost:${port}/api/other`)), internal());
    assert.strictEqual(r.steps[0].observed, 200);
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.host, w.via, w.aborted]), [['localhost', 'browser', false]]);
    assert.deepStrictEqual(state.posts, ['POST localhost/api/other']);
  });

  it('reads a production base written with a trailing dot as production and aborts its write', async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(signedOutSteps(WRITER), { base: 'http://hooks.gg.' }), internal());
    assert.strictEqual(r.header.production, true);
    assert.strictEqual(r.stopReason && r.stopReason.kind, 'production-write');
    assert.deepStrictEqual(state.posts, []);
  });

  it('aborts a write to a second production host on a production run', async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(pageWrite('http://www.hooks.gg/api/thing'), { base: 'http://hooks.gg' }), internal());
    assert.strictEqual(r.stopReason && r.stopReason.kind, 'production-write');
    assert.deepStrictEqual(state.posts, []);
    assert.deepStrictEqual(r.steps.map((s) => s.result), ['STOPPED', 'NOT RUN']);
  });

  it('aborts a write on the production host a base redirects to', async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(signedOutSteps(WRITER), { base: 'http://www.hooks.gg' }), internal());
    assert.strictEqual(r.header.served.url, 'http://hooks.gg/');
    assert.strictEqual(r.header.production, true);
    assert.strictEqual(r.stopReason && r.stopReason.kind, 'production-write');
    assert.deepStrictEqual(state.posts, []);
  });

  it('aborts a write to a production host from a run on a local base', async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(pageWrite('http://HOOKS.gg/api/thing')), internal());
    assert.strictEqual(r.header.production, false);
    assert.strictEqual(r.stopReason && r.stopReason.kind, 'production-write');
    assert.deepStrictEqual(state.posts, []);
  });

  it("aborts the site's write to Discord's API on a production run", async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(pageWrite(WEBHOOK), { base: 'http://hooks.gg' }), internal());
    assert.strictEqual(r.stopReason && r.stopReason.kind, 'production-write');
    assert.match(r.stopReason.detail, /a Discord host on a production run/);
    assert.deepStrictEqual(state.posts, []);
  });

  it('reads a run whose base redirects to production as a production run', async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(pageWrite(WEBHOOK), { base: 'http://alias.example' }), internal());
    assert.strictEqual(r.header.served.url, 'http://hooks.gg/');
    assert.strictEqual(r.header.production, true);
    assert.strictEqual(r.stopReason && r.stopReason.kind, 'production-write');
    assert.deepStrictEqual(state.posts, []);
  });

  it("counts a write to Discord's API off production and lets it through", async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(pageWrite(WEBHOOK)), internal());
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.host, w.via, w.aborted]), [['discord.com', 'browser', false]]);
    assert.deepStrictEqual(state.posts, ['POST discord.com/api/v10/webhooks/1/tok']);
  });

  const nodeWrites = (target) => signedOutSteps(`{ id: 'node', run: async (c) => {
      const out = [];
      for (const call of [() => c.context.request.post(${JSON.stringify(target)}, { data: 'x' }), () => c.page.request.put(${JSON.stringify(target)}, { data: 'x' }), () => c.context.request.fetch(${JSON.stringify(target)}, { method: 'delete' })]) out.push(await call().then((r) => r.status(), (e) => e.message.slice(0, 60)));
      return { pass: true, observed: out }; } }, { id: 'reads', run: async (c) => ({ pass: true, observed: (await c.context.request.get(${JSON.stringify(target)})).status() }) }`);

  it("counts a step's Node-side writes off production and lets them through", async () => {
    state.posts = [];
    const target = `http://127.0.0.1:${port}/api/node`;
    const r = await harness.runWalk(opts(nodeWrites(target)), internal());
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.deepStrictEqual(r.steps[0].observed, [200, 200, 200]);
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.method, w.via, w.aborted]), [['POST', 'node', false], ['PUT', 'node', false], ['DELETE', 'node', false]]);
    assert.deepStrictEqual(state.posts, ['POST 127.0.0.1/api/node', 'PUT 127.0.0.1/api/node', 'DELETE 127.0.0.1/api/node']);
  });

  it("refuses a step's Node-side write to a production host before it is sent", async () => {
    state.posts = [];
    const base = `http://127.0.0.2:${port}`;
    const r = await harness.runWalk(opts(nodeWrites(`${base}/api/node`), { base }), internal({ productionHosts: ['127.0.0.2'] }));
    assert.strictEqual(r.header.production, true);
    assert.strictEqual(r.stopReason && r.stopReason.kind, 'production-write');
    assert.deepStrictEqual(state.posts, []);
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.method, w.via, w.aborted]), [['POST', 'node', true], ['PUT', 'node', true], ['DELETE', 'node', true]]);
  });

  const redirector = (to, status = 307) => `http://127.0.0.1:${port}/redirect?status=${status}&to=${encodeURIComponent(to)}`;

  it("refuses a step's Node-side write that a redirect carries to a production host", async () => {
    state.posts = [];
    const steps = signedOutSteps(`{ id: 'post', run: async (c) => ({ pass: true, observed: await c.context.request.post(${JSON.stringify(redirector(`http://127.0.0.2:${port}/api/node`))}, { data: 'x' }).then((r) => r.status(), (e) => e.message.slice(0, 60)) }) }`);
    const r = await harness.runWalk(opts(steps), internal({ productionHosts: ['127.0.0.2'] }));
    assert.strictEqual(r.header.production, false);
    assert.strictEqual(r.stopReason && r.stopReason.kind, 'production-write');
    assert.deepStrictEqual(state.posts, []);
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.method, w.host, w.via, w.aborted]), [['POST', '127.0.0.1', 'node', false], ['POST', '127.0.0.2', 'node', true]]);
  });

  it("returns a step's Node-side write redirected off production to the step unfollowed", async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(nodeWrites(redirector('/api/node'))), internal({ productionHosts: ['127.0.0.2'] }));
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.deepStrictEqual(r.steps.map((s) => s.observed), [[307, 307, 307], 200]);
    assert.deepStrictEqual(state.posts, []);
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.method, w.host, w.aborted]), [['POST', '127.0.0.1', false], ['PUT', '127.0.0.1', false], ['DELETE', '127.0.0.1', false]]);
  });

  it("lets a step's Node-side write through whose non-redirect answer names a production Location", async () => {
    state.posts = [];
    const prod = `http://127.0.0.2:${port}/api/node`;
    const steps = signedOutSteps(`{ id: 'post', run: async (c) => {
      const out = [];
      for (const u of ${JSON.stringify([201, 404].map((st) => redirector(prod, st)))}) out.push(await c.context.request.post(u, { data: 'x' }).then((r) => r.status(), (e) => e.message.slice(0, 60)));
      return { pass: true, observed: out }; } }`);
    const r = await harness.runWalk(opts(steps), internal({ productionHosts: ['127.0.0.2'] }));
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.deepStrictEqual(r.steps[0].observed, [201, 404]);
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.method, w.host, w.aborted]), [['POST', '127.0.0.1', false], ['POST', '127.0.0.1', false]]);
  });

  it("aborts a production run's write to a Discord host whatever its API path is spelled", async () => {
    const seen = [];
    for (const spelling of ['https://discord.com//api/v10/webhooks/1/tok', 'https://discord.com/%61pi/v10/webhooks/1/tok']) {
      state.posts = [];
      const r = await harness.runWalk(opts(pageWrite(spelling), { base: 'http://hooks.gg' }), internal());
      seen.push([spelling, r.stopReason && r.stopReason.kind, state.posts.length, r.writes.requests.map((w) => [w.host, w.aborted])]);
    }
    assert.deepStrictEqual(seen, [
      ['https://discord.com//api/v10/webhooks/1/tok', 'production-write', 0, [['discord.com', true]]],
      ['https://discord.com/%61pi/v10/webhooks/1/tok', 'production-write', 0, [['discord.com', true]]],
    ]);
  });

  it("refuses a step's route installs and removals, so a production write still meets the guard", async () => {
    state.posts = [];
    const har = path.join(tmp, `routes-${++n}.har`);
    const steps = signedOutSteps(`{ id: 'routes', run: async (c) => {
      const refused = [];
      const open = c.context.pages().map((p, i) => ['open' + i, p]);
      const later = await c.context.newPage();
      const calls = [];
      for (const [owner, o] of [...open, ['later', later], ['context', c.context]]) {
        calls.push([owner + '.route', () => o.route('**/*', (r) => r.continue())]);
        calls.push([owner + '.routeFromHAR', () => o.routeFromHAR(${JSON.stringify(har)}, { update: true })]);
        calls.push([owner + '.routeWebSocket', () => o.routeWebSocket('**/*', (ws) => ws.connectToServer())]);
        calls.push([owner + '.unroute', () => o.unroute('**/*')]);
        calls.push([owner + '.unrouteAll', () => o.unrouteAll()]);
      }
      calls.push(['context.newCDPSession', () => c.context.newCDPSession(c.page)]);
      for (const [name, call] of calls) await call().then(() => {}, (e) => { if (/^walk-harness refused/.test(e.message)) refused.push(name); });
      await later.close();
      return { pass: true, observed: refused }; } }, ${WRITER}`);
    const r = await harness.runWalk(opts(steps, { base: 'http://hooks.gg' }), internal());
    assert.deepStrictEqual(state.posts, []);
    const names = ['route', 'routeFromHAR', 'routeWebSocket', 'unroute', 'unrouteAll'];
    assert.deepStrictEqual(r.steps[0].observed, [...['open0', 'open1', 'later', 'context'].flatMap((o) => names.map((m) => `${o}.${m}`)), 'context.newCDPSession']);
    assert.strictEqual(r.stopReason && r.stopReason.kind, 'production-write');
  });

  it("gives a step no second context: context.browser() is null, so its writes cannot leave unguarded", async () => {
    state.posts = [];
    const steps = signedOutSteps(`{ id: 'second', run: async (c) => {
      const seen = [c.context.browser() === null, c.page.context().browser() === null];
      const b = c.context.browser();
      if (b) { const c2 = await b.newContext(); await c2.request.post('http://127.0.0.2:' + new URL(c.base).port + '/api/second', { data: 'x' }); await c2.close(); }
      return { pass: true, observed: seen }; } }`);
    const r = await harness.runWalk(opts(steps), internal({ productionHosts: ['127.0.0.2'] }));
    assert.deepStrictEqual(state.posts, []);
    assert.deepStrictEqual(r.steps[0].observed, [true, true]);
  });

  it("gives a step no CDP session to open a page around the guard", async () => {
    state.posts = [];
    const steps = signedOutSteps(`{ id: 'cdp', run: async (c) => {
      let s;
      try { s = await c.context.newCDPSession(c.page); } catch (e) { return { pass: true, observed: e.message.slice(0, 20) }; }
      await s.send('Target.createTarget', { url: c.url('/poster') });
      for (let i = 0; i < 50 && (await c.getJson('/posts-seen')).body === 0; i++) await new Promise((r) => setTimeout(r, 100));
      return { pass: true, observed: 'opened' }; } }`);
    const r = await harness.runWalk(opts(steps, { base: 'http://hooks.gg' }), internal());
    assert.deepStrictEqual(state.posts, []);
    assert.strictEqual(r.steps[0].observed, 'walk-harness refused');
  });

  it('aborts a browser PUT, PATCH and DELETE to production as it does a POST', async () => {
    const seen = [];
    for (const method of ['PUT', 'PATCH', 'DELETE']) {
      state.posts = [];
      const steps = signedOutSteps(`{ id: 'write', run: async (c) => { await c.page.goto(c.url('/')); return { pass: true, observed: await c.page.evaluate(() => fetch('/api/thing', { method: '${method}', body: '{}' }).then((r) => r.status, () => 'blocked')) }; } }`);
      const r = await harness.runWalk(opts(steps, { base: 'http://hooks.gg' }), internal());
      seen.push([method, r.stopReason && r.stopReason.kind, state.posts.length, r.writes.requests.map((w) => [w.method, w.via, w.aborted])]);
    }
    assert.deepStrictEqual(seen, [
      ['PUT', 'production-write', 0, [['PUT', 'browser', true]]],
      ['PATCH', 'production-write', 0, [['PATCH', 'browser', true]]],
      ['DELETE', 'production-write', 0, [['DELETE', 'browser', true]]],
    ]);
  });

  it("counts a step's re-send of a browser POST Request by that Request's own method", async () => {
    state.posts = [];
    const steps = signedOutSteps(`{ id: 'resend', run: async (c) => {
      await c.page.goto(c.url('/'));
      const [req] = await Promise.all([c.page.waitForRequest((q) => q.method() === 'POST'), c.page.evaluate(() => fetch('/api/thing', { method: 'POST', body: '{}' }))]);
      return { pass: true, observed: (await c.context.request.fetch(req)).status() }; } }`);
    const r = await harness.runWalk(opts(steps), internal());
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.method, w.host, w.via]), [['POST', '127.0.0.1', 'browser'], ['POST', '127.0.0.1', 'node']]);
    assert.deepStrictEqual(state.posts, ['POST 127.0.0.1/api/thing', 'POST 127.0.0.1/api/thing']);
  });

  it('makes a production run of a base, a landed URL or a root URL that alone is production', async () => {
    const p1 = `http://127.0.0.1:${port}`;
    const p2 = `http://127.0.0.2:${port}`;
    const fixtures = [
      ['base', p2, { '127.0.0.2/api/auth/session': `${p1}/api/auth/session` }],
      ['landed', p1, { '127.0.0.1/api/auth/session': `${p2}/api/auth/session`, '127.0.0.2/': `${p1}/` }],
      ['root', p1, { '127.0.0.1/': `${p2}/` }],
    ];
    const seen = [];
    try {
      for (const [name, base, redirects] of fixtures) {
        state.redirects = redirects;
        const r = await harness.runWalk(opts(signedOutSteps(`{ id: 'look', run: async () => ({ pass: true }) }`), { base }), internal({ productionHosts: ['127.0.0.2'] }));
        seen.push([name, r.header.production, r.status]);
      }
    } finally {
      state.redirects = {};
    }
    assert.deepStrictEqual(seen, [['base', true, 'pass'], ['landed', true, 'pass'], ['root', true, 'pass']]);
  });

  it("refuses a step's Node-side write answered 300 or 399 toward production, and returns a 400 to the step", async () => {
    const prod = `http://127.0.0.2:${port}/api/node`;
    const seen = [];
    for (const status of [300, 399, 400]) {
      state.posts = [];
      const steps = signedOutSteps(`{ id: 'post', run: async (c) => ({ pass: true, observed: await c.context.request.post(${JSON.stringify(redirector(prod, status))}, { data: 'x' }).then((r) => r.status(), (e) => e.message.slice(0, 20)) }) }`);
      const r = await harness.runWalk(opts(steps), internal({ productionHosts: ['127.0.0.2'] }));
      seen.push([status, r.stopReason && r.stopReason.kind, state.posts.length, r.writes.requests.map((w) => [w.host, w.aborted])]);
    }
    assert.deepStrictEqual(seen, [
      [300, 'production-write', 0, [['127.0.0.1', false], ['127.0.0.2', true]]],
      [399, 'production-write', 0, [['127.0.0.1', false], ['127.0.0.2', true]]],
      [400, null, 0, [['127.0.0.1', false]]],
    ]);
  });

  it("judges a step's relative Node-side write against where the base landed", async () => {
    state.posts = [];
    state.redirects = { '127.0.0.1/api/auth/session': `http://127.0.0.2:${port}/api/auth/session` };
    let r;
    try {
      const steps = signedOutSteps(`{ id: 'rel', run: async (c) => ({ pass: true, observed: await c.context.request.post('/api/rel', { data: 'x' }).then((x) => x.status(), (e) => e.message.slice(0, 20)) }) }`);
      r = await harness.runWalk(opts(steps), internal({ productionHosts: ['127.0.0.2'] }));
    } finally {
      state.redirects = {};
    }
    assert.strictEqual(r.stopReason && r.stopReason.kind, 'production-write');
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.method, w.host, w.via, w.aborted]), [['POST', '127.0.0.2', 'node', true]]);
    assert.deepStrictEqual(state.posts, []);
  });

  it('aborts the first write to production before it leaves the browser and fails the run', async () => {
    state.posts = [];
    state.hits = [];
    const r = await harness.runWalk(opts(signedOutSteps(WRITER), { base: 'http://hooks.gg' }), internal());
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
