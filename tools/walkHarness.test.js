'use strict';

const assert = require('node:assert');
const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const https = require('node:https');
const net = require('node:net');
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
const TEST_GUILD = '900000000000000001';
const OTHER_GUILD = '900000000000000002';
const TOKEN = 'tok-SECRET-1';
const ESTATE_FIXTURE = path.join(tmp, 'estate-fixture.json');
fs.writeFileSync(ESTATE_FIXTURE, JSON.stringify({ accounts: [], servers: [{ id: TEST_GUILD, name: 'fixture test server' }, { id: OTHER_GUILD, name: 'not the first server' }] }));
const state = { redirects: {}, hangRoot: false, session: {}, sessionStatus: 200, hits: [], posts: [], getOne: { status: 404, body: {} }, bodies: [], cookies: [], editorText: '', pageGetOnes: [404], webhooks: {}, guildReads: [], preflights: [], holdReads: false, held: [] };
let server;
let server2;
let server3;
let tlsServer;
let port;
let tlsPort;
let tlsCert;
let tlsSpki;
let n = 0;

const REPORTING = { 'nel.test': `https://discord.com/api/v10/webhooks/2/${TOKEN}`, 'nel2.test': 'https://nel2.test/report' };
const html = (body) => `<!doctype html><html><head><title>fixture</title></head><body>${body}</body></html>`;

function handler(req, res) {
  if (state.holdReads && req.url.startsWith('/discord-api/') && !req.released) {
    state.held.push(() => {
      req.released = true;
      handler(req, res);
    });
    return undefined;
  }
  const host = (req.headers.host || '').split(':')[0];
  const url = new URL(req.url, `http://${req.headers.host}`);
  state.hits.push(`${req.method} ${host}${url.pathname}`);
  if (url.pathname === '/redirect') {
    res.writeHead(Number(url.searchParams.get('status')), { location: url.searchParams.get('to') });
    return res.end();
  }
  if (req.method === 'OPTIONS' && req.headers['access-control-request-method']) {
    state.preflights.push(`${req.headers['access-control-request-method']} ${host}${url.pathname}`);
    res.writeHead(204, { 'access-control-allow-origin': '*', 'access-control-allow-methods': '*', 'access-control-allow-headers': '*' });
    return res.end();
  }
  if (req.method !== 'GET') {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      state.posts.push(`${req.method} ${host}${url.pathname}`);
      state.bodies.push(Buffer.concat(chunks).toString('latin1'));
      res.writeHead(200, { 'content-type': 'application/json', 'access-control-allow-origin': '*' });
      res.end('{"ok":true}');
    });
    return undefined;
  }
  if (REPORTING[host]) {
    res.writeHead(200, { 'content-type': 'text/html', 'report-to': JSON.stringify({ group: 'default', max_age: 3600, endpoints: [{ url: REPORTING[host] }] }), nel: JSON.stringify({ report_to: 'default', max_age: 3600, success_fraction: 1.0, failure_fraction: 1.0 }) });
    return res.end(html('reporting origin'));
  }
  if (url.pathname === '/set-cookie') {
    state.cookies.push(req.headers.cookie || null);
    res.writeHead(200, { 'content-type': 'text/html', 'set-cookie': 'kept=1; Path=/; Secure' });
    return res.end(html('cookie page'));
  }
  const hook = /^\/discord-api\/v10\/webhooks\/(\d+)\/([^/]+)$/.exec(url.pathname);
  if (hook) {
    state.guildReads.push(`${hook[1]}/${hook[2]}`);
    const known = state.webhooks[`${hook[1]}/${hook[2]}`];
    if (known && known.redirect) {
      res.writeHead(302, { location: known.redirect });
      return res.end();
    }
    if (known && known.status) {
      res.writeHead(known.status, { 'content-type': 'application/json' });
      return res.end(JSON.stringify({ code: 50027, message: 'Invalid Webhook Token', ...(known.guild ? { guild_id: known.guild } : {}) }));
    }
    res.writeHead(known ? 200 : 404, { 'content-type': 'application/json' });
    const body = known ? { application_id: null, avatar: null, channel_id: '5', guild_id: known.guild, id: hook[1], name: 'w', token: hook[2], type: 1, url: 'x' } : { code: 10015, message: 'Unknown Webhook' };
    return res.end(JSON.stringify(body));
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
  if (url.pathname === '/release-reads') {
    state.holdReads = false;
    for (const release of state.held.splice(0)) release();
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end('true');
  }
  if (url.pathname === '/reads-held') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify(state.held.length));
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
  if (url.pathname === '/shared.js') {
    res.writeHead(200, { 'content-type': 'text/javascript' });
    return res.end("onconnect = (e) => { const p = e.ports[0]; p.onmessage = (m) => fetch(m.data, { method: 'POST', body: 'x', mode: 'no-cors' }); };");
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
  `--host-resolver-rules=MAP alias.example 127.0.0.1:${port}, MAP www.hooks.gg 127.0.0.1:${port}, MAP hooks.gg. 127.0.0.1:${port}, MAP hooks.gg 127.0.0.1:${port}, MAP discord.com 127.0.0.1:${tlsPort}, MAP nel.test 127.0.0.1:${tlsPort}, MAP nel2.test 127.0.0.1:${tlsPort}, MAP *.hcaptcha.com 127.0.0.1:${port}`,
  '--ignore-certificate-errors',
  `--ignore-certificate-errors-spki-list=${tlsSpki}`,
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

function ownNetLog() {
  const fs = require('node:fs');
  const parent = {};
  for (const p of fs.readdirSync('/proc')) {
    if (!/^\d+$/.test(p)) continue;
    try {
      const stat = fs.readFileSync(`/proc/${p}/stat`, 'utf8');
      parent[p] = stat.slice(stat.lastIndexOf(')') + 2).split(' ')[1];
    } catch {
      continue;
    }
  }
  const under = (p) => {
    for (let q = parent[p]; q && q !== '0'; q = parent[q]) if (q === String(process.pid)) return true;
    return false;
  };
  for (const p of Object.keys(parent).filter(under)) {
    let argv = '';
    try {
      argv = fs.readFileSync(`/proc/${p}/cmdline`, 'utf8').split('\0').join(' ');
    } catch {
      continue;
    }
    const m = /--log-net-log=(\S+)/.exec(argv);
    if (m) return m[1];
  }
  return null;
}
const OWN_NET_LOG = path.join(tmp, 'own-net-log.js');
fs.writeFileSync(OWN_NET_LOG, `module.exports = ${ownNetLog.toString()};\n`);

const loopbackLookup = (host, options, cb) => (options && options.all ? cb(null, [{ address: '127.0.0.1', family: 4 }]) : cb(null, '127.0.0.1', 4));
const internal = (extra = {}) => ({ chromeArgs: chromeArgs(), estatePath: ESTATE_FIXTURE, discordApi: `http://127.0.0.1:${port}/discord-api/v10`, discordNet: { lookup: loopbackLookup, ports: { 'https:': tlsPort }, ca: tlsCert }, ...extra });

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
  server3 = http.createServer(handler);
  await new Promise((r) => server3.listen(port, '127.0.0.3', r));
  const key = path.join(tmp, 'key.pem');
  const cert = path.join(tmp, 'cert.pem');
  const made = spawnSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', key, '-out', cert, '-days', '1', '-subj', '/CN=discord.com', '-addext', 'subjectAltName=DNS:discord.com,DNS:nel.test,DNS:nel2.test'], { encoding: 'utf8' });
  assert.strictEqual(made.status, 0, made.stderr);
  tlsCert = fs.readFileSync(cert);
  const spki = spawnSync('sh', ['-c', `openssl x509 -in '${cert}' -pubkey -noout | openssl pkey -pubin -outform der | openssl dgst -sha256 -binary | base64`], { encoding: 'utf8' });
  assert.strictEqual(spki.status, 0, spki.stderr);
  tlsSpki = spki.stdout.trim();
  tlsServer = https.createServer({ key: fs.readFileSync(key), cert: fs.readFileSync(cert) }, handler);
  await new Promise((r) => tlsServer.listen(0, '127.0.0.1', r));
  tlsPort = tlsServer.address().port;
});

after(() => {
  server.close();
  server2.close();
  server3.close();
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
    assert.match(r.stdout, /A browser write's 307 or 308 hop is judged and counted/);
    assert.doesNotMatch(r.stdout, /Not seen:[\s\S]*redirect hop/);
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

  it('reads a Discord webhook execute, message edit or message delete as a webhook write, and no other Discord write', () => {
    const w = (method, url) => harness.webhookWrite(method, url);
    assert.deepStrictEqual(w('POST', 'https://discord.com/api/v10/webhooks/12/tok_A-b?wait=true'), { id: '12', token: 'tok_A-b', act: 'execute' });
    assert.deepStrictEqual(w('POST', 'https://discord.com/api/webhooks/12/tok'), { id: '12', token: 'tok', act: 'execute' });
    assert.deepStrictEqual(w('patch', 'https://canary.discord.com./api/v9/webhooks/12/tok/messages/34'), { id: '12', token: 'tok', act: 'edit' });
    assert.deepStrictEqual(w('DELETE', 'https://discordapp.com/api/v10/webhooks/12/tok/messages/34?thread_id=5'), { id: '12', token: 'tok', act: 'delete' });
    for (const [method, url] of [
      ['PATCH', 'https://discord.com/api/v10/webhooks/12/tok'],
      ['DELETE', 'https://discord.com/api/v10/webhooks/12/tok'],
      ['POST', 'https://discord.com/api/v10/webhooks/12/tok/messages/34'],
      ['PUT', 'https://discord.com/api/v10/webhooks/12/tok/messages/34'],
      ['DELETE', 'https://discord.com/api/v10/webhooks/12/tok/messages/@original'],
      ['POST', 'https://discord.com/api/v10/webhooks/12/tok/slack'],
      ['POST', 'https://discord.com/api/v10/webhooks/12'],
      ['POST', 'https://discord.com//api/v10/webhooks/12/tok'],
      ['POST', 'https://discord.com/%61pi/v10/webhooks/12/tok'],
      ['POST', 'https://discord.com/api/v10/webhooks/1x/tok'],
      ['POST', 'https://discord.com/api/v10/webhooks/12/to%2Fk'],
      ['POST', 'https://discord.com/api/v10/channels/12/messages'],
      ['POST', 'https://discord.com.example/api/v10/webhooks/12/tok'],
      ['POST', 'https://hooks.gg/api/v10/webhooks/12/tok'],
      ['POST', 'not a url'],
    ]) assert.strictEqual(w(method, url), null, `${method} ${url}`);
    assert.deepStrictEqual(harness.webhookWrite('POST', 'http://127.0.0.3:9/api/v10/webhooks/12/tok', ['127.0.0.3']), { id: '12', token: 'tok', act: 'execute' });
    assert.strictEqual(harness.DISCORD_API, 'https://discord.com/api/v10');
  });

  it('hides a webhook token wherever a URL or a message carries one', () => {
    assert.strictEqual(harness.hideTokens('POST https://discord.com/api/v10/webhooks/12/tok_A-b/messages/3?wait=true refused'), 'POST https://discord.com/api/v10/webhooks/12/<token>/messages/3?wait=true refused');
    assert.strictEqual(harness.hideTokens('https://discord.com/%61pi/v10/Webhooks/12/tok'), 'https://discord.com/%61pi/v10/Webhooks/12/<token>');
    assert.strictEqual(harness.hideTokens('webhooks/1/aa and webhooks/2/bb'), 'webhooks/1/<token> and webhooks/2/<token>');
    assert.strictEqual(harness.hideTokens('https://hooks.gg/api/thing'), 'https://hooks.gg/api/thing');
    assert.strictEqual(harness.hideTokens('/save?w=https%3A%2F%2Fdiscord.com%2Fapi%2Fwebhooks%2F2%2Ftok_A-b'), '/save?w=https%3A%2F%2Fdiscord.com%2Fapi%2Fwebhooks%2F2%2F<token>');
    assert.strictEqual(harness.hideTokens('/save?w=https%253A%252F%252Fdiscord.com%252Fapi%252Fwebhooks%252F2%252Ftok_A-b&x=1'), '/save?w=https%253A%252F%252Fdiscord.com%252Fapi%252Fwebhooks%252F2%252F<token>&x=1');
    assert.strictEqual(harness.hideTokens('webhooks%2f2%2ftok and WEBHOOKS%2F3/tok'), 'webhooks%2f2%2f<token> and WEBHOOKS%2F3/<token>');
    assert.strictEqual(harness.hideTokens(JSON.stringify('a "webhooks\\/2\\/tok" b')), JSON.stringify('a "webhooks\\/2\\/<token>" b'));
    assert.strictEqual(harness.hideTokens('webhooks%2F2'), 'webhooks%2F2');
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

describe('walk-harness browser switches and network log', () => {
  it("puts the Discord block ahead of a caller's resolver rules in one switch, keeps the caller's other switches, sets no proxy and names the log", () => {
    assert.deepStrictEqual(harness.browserArgs(['--a', '--host-resolver-rules=MAP x 127.0.0.1:1', '--b', '--host-resolver-rules=MAP y 127.0.0.1:2'], ['discord.com', 'discordapp.com'], '/private/netlog.json'), [
      '--a',
      '--b',
      '--host-resolver-rules=MAP discord.com ~NOTFOUND, MAP *.discord.com ~NOTFOUND, MAP discord.com. ~NOTFOUND, MAP *.discord.com. ~NOTFOUND, MAP discordapp.com ~NOTFOUND, MAP *.discordapp.com ~NOTFOUND, MAP discordapp.com. ~NOTFOUND, MAP *.discordapp.com. ~NOTFOUND, MAP x 127.0.0.1:1, MAP y 127.0.0.1:2',
      '--no-proxy-server',
      '--log-net-log=/private/netlog.json',
      '--net-log-capture-mode=Default',
    ]);
  });

  it('reads the request starts from a log the browser did not finish writing, method uppercased and fragment dropped', () => {
    const file = path.join(tmp, `netlog-${++n}.json`);
    fs.writeFileSync(file, '{"constants":{"logEventTypes":{"URL_REQUEST_START_JOB":7,"OTHER":8}},\n"events": [\n{"phase":1,"source":{"id":1,"type":1},"type":7,"params":{"method":"post","url":"https://a.test/x#f","initiator":"https://b.test"}},\n{"phase":2,"source":{"id":1,"type":1},"type":7},\n{"phase":1,"source":{"id":2,"type":1},"type":8,"params":{"method":"PUT","url":"https://a.test/y"}},\n{"phase":1,"source":{"id":3,"type":1},"type":7,"params":{"met');
    assert.deepStrictEqual(harness.readNetLog(file), [{ method: 'POST', url: 'https://a.test/x', initiator: 'https://b.test' }]);
  });

  it('finds each non-GET start the interception did not let through, one let-through matching one start', () => {
    const jobs = [{ method: 'POST', url: 'https://a.test/x' }, { method: 'POST', url: 'https://a.test/x' }, { method: 'GET', url: 'https://a.test/g' }, { method: 'OPTIONS', url: 'https://a.test/x' }];
    assert.deepStrictEqual(harness.unseenOf(jobs, ['POST https://a.test/x']), [{ method: 'POST', url: 'https://a.test/x' }, { method: 'OPTIONS', url: 'https://a.test/x' }]);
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

  it('counts a write to another origin with its host, and lets it through', async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(pageWrite(`http://localhost:${port}/api/other`)), internal());
    assert.strictEqual(r.steps[0].observed, 200);
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.host, w.via, w.aborted]), [['localhost', 'browser', false]]);
    assert.deepStrictEqual(state.posts, ['POST localhost/api/other']);
  });

  it('reads a production base written with a trailing dot as production, and counts its write and lets it through', async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(signedOutSteps(WRITER), { base: 'http://hooks.gg.' }), internal());
    assert.strictEqual(r.header.production, true);
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.method, w.host, w.production, w.aborted]), [['POST', 'hooks.gg', true, false]]);
    assert.deepStrictEqual(state.posts, ['POST hooks.gg./api/thing']);
  });

  it('counts a write to a second production host on a production run and runs on', async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(pageWrite('http://www.hooks.gg/api/thing'), { base: 'http://hooks.gg' }), internal());
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.deepStrictEqual(state.posts, ['POST www.hooks.gg/api/thing']);
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.host, w.production, w.aborted]), [['www.hooks.gg', true, false]]);
    assert.deepStrictEqual(r.steps.map((s) => s.result), ['PASS', 'PASS']);
  });

  it('counts a write on the production host a base redirects to, and lets it through', async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(signedOutSteps(WRITER), { base: 'http://www.hooks.gg' }), internal());
    assert.strictEqual(r.header.served.url, 'http://hooks.gg/');
    assert.strictEqual(r.header.production, true);
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.deepStrictEqual(state.posts, ['POST hooks.gg/api/thing']);
  });

  it('counts a write to a production host from a run on a local base, as production, and lets it through', async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(pageWrite('http://HOOKS.gg/api/thing')), internal());
    assert.strictEqual(r.header.production, false);
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.host, w.production, w.aborted]), [['hooks.gg', true, false]]);
    assert.deepStrictEqual(state.posts, ['POST hooks.gg/api/thing']);
  });

  it("lets a production run's webhook execute through to a test-server webhook, read first, and records no token", async () => {
    state.posts = [];
    state.hits = [];
    state.guildReads = [];
    state.webhooks = { [`1/${TOKEN}`]: { guild: TEST_GUILD } };
    const o = opts(pageWrite(`https://discord.com/api/v10/webhooks/1/${TOKEN}?wait=true`), { base: 'http://hooks.gg' });
    const r = await harness.runWalk(o, internal());
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.strictEqual(r.steps[0].observed, 200);
    assert.deepStrictEqual(state.posts, [`POST discord.com/api/v10/webhooks/1/${TOKEN}`]);
    assert.deepStrictEqual(state.guildReads, [`1/${TOKEN}`]);
    const read = state.hits.indexOf(`GET 127.0.0.1/discord-api/v10/webhooks/1/${TOKEN}`);
    assert.ok(read >= 0 && read < state.hits.indexOf(`POST discord.com/api/v10/webhooks/1/${TOKEN}`), state.hits.join('\n'));
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.method, w.host, w.url, w.production, w.aborted, w.webhook]), [['POST', 'discord.com', 'https://discord.com/api/v10/webhooks/1/<token>?wait=true', false, false, { id: '1', act: 'execute', guildRead: 200, guild: TEST_GUILD }]]);
    assert.strictEqual(r.header.testGuild, TEST_GUILD);
    assert.ok(!fs.readFileSync(path.join(o.out, 'result.json'), 'utf8').includes('SECRET'));
  });

  it('lets a message edit and a message delete through a test-server webhook, its preflight sent and not counted, and refuses changing or deleting the webhook itself', async () => {
    const seen = [];
    state.webhooks = { [`1/${TOKEN}`]: { guild: TEST_GUILD } };
    for (const [method, tail] of [['PATCH', '/messages/7'], ['DELETE', '/messages/7'], ['PATCH', ''], ['DELETE', '']]) {
      state.posts = [];
      state.guildReads = [];
      state.preflights = [];
      const steps = signedOutSteps(`{ id: 'w', run: async (c) => { await c.page.goto(c.url('/')); return { pass: true, observed: await c.page.evaluate((u) => fetch(u, { method: '${method}', body: '{}' }).then((r) => r.status, () => 'blocked'), ${JSON.stringify(`https://discord.com/api/v10/webhooks/1/${TOKEN}`)} + '${tail}') }; } }`);
      const r = await harness.runWalk(opts(steps), internal());
      seen.push([method, tail, r.stopReason ? r.steps[0].result : r.steps[0].observed, state.posts.length, state.guildReads.length, r.stopReason && r.stopReason.kind, state.preflights.length, r.writes.requests.map((w) => w.method)]);
    }
    assert.deepStrictEqual(seen, [
      ['PATCH', '/messages/7', 200, 1, 1, null, 1, ['PATCH']],
      ['DELETE', '/messages/7', 200, 1, 1, null, 1, ['DELETE']],
      ['PATCH', '', 'STOPPED', 0, 0, 'refused-write', 1, ['PATCH']],
      ['DELETE', '', 'STOPPED', 0, 0, 'refused-write', 1, ['DELETE']],
    ]);
  });

  it('reads a run whose base redirects to production as a production run', async () => {
    state.posts = [];
    const r = await harness.runWalk(opts(signedOutSteps(WRITER), { base: 'http://alias.example' }), internal());
    assert.strictEqual(r.header.served.url, 'http://hooks.gg/');
    assert.strictEqual(r.header.production, true);
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.host, w.production, w.aborted]), [['hooks.gg', true, false]]);
  });

  it('refuses, on any run, a webhook write whose webhook a read does not place in the test server, and records no token', async () => {
    const seen = [];
    state.webhooks = { [`1/${TOKEN}`]: { guild: TEST_GUILD }, [`2/${TOKEN}`]: { guild: OTHER_GUILD }, [`3/${TOKEN}`]: { status: 401 }, [`5/${TOKEN}`]: { redirect: `/discord-api/v10/webhooks/1/${TOKEN}` }, [`6/${TOKEN}`]: { status: 403, guild: TEST_GUILD } };
    for (const [id, base, api] of [['2'], ['2', 'http://hooks.gg'], ['3'], ['4'], ['5'], ['6'], ['1', undefined, 'http://127.0.0.1:9/discord-api/v10']]) {
      state.posts = [];
      state.guildReads = [];
      const o = opts(pageWrite(`https://discord.com/api/v10/webhooks/${id}/${TOKEN}`), base ? { base } : {});
      const r = await harness.runWalk(o, internal(api ? { discordApi: api } : {}));
      const w = r.writes.requests[0];
      seen.push([id, !!base, r.status, r.stopReason && r.stopReason.kind, state.posts.length, state.guildReads, w.aborted, w.webhook && w.webhook.guildRead, r.steps.map((s) => s.result)]);
      assert.match(r.stopReason.detail, new RegExp(`^POST https://discord\\.com/api/v10/webhooks/${id}/<token> refused: `));
      assert.ok(!fs.readFileSync(path.join(o.out, 'result.json'), 'utf8').includes('SECRET'));
    }
    assert.deepStrictEqual(seen, [
      ['2', false, 'stopped', 'refused-write', 0, [`2/${TOKEN}`], true, 200, ['STOPPED', 'NOT RUN']],
      ['2', true, 'stopped', 'refused-write', 0, [`2/${TOKEN}`], true, 200, ['STOPPED', 'NOT RUN']],
      ['3', false, 'stopped', 'refused-write', 0, [`3/${TOKEN}`], true, 401, ['STOPPED', 'NOT RUN']],
      ['4', false, 'stopped', 'refused-write', 0, [`4/${TOKEN}`], true, 404, ['STOPPED', 'NOT RUN']],
      ['5', false, 'stopped', 'refused-write', 0, [`5/${TOKEN}`], true, 302, ['STOPPED', 'NOT RUN']],
      ['6', false, 'stopped', 'refused-write', 0, [`6/${TOKEN}`], true, 403, ['STOPPED', 'NOT RUN']],
      ['1', false, 'stopped', 'refused-write', 0, [], true, 'unread: TypeError', ['STOPPED', 'NOT RUN']],
    ]);
  });

  it("hides a webhook token a step's own error carries, in result.json and on stdout", async () => {
    const f = signedOutSteps(`{ id: 'leaks', run: async () => { throw new Error('POST https://discord.com/api/v10/webhooks/1/${TOKEN} failed'); } }`);
    const out = freshOut();
    const r = await new Promise((resolve) => {
      const child = spawn(process.execPath, [HARNESS, '--steps', f, '--base', `http://127.0.0.1:${port}`, '--mode', 'signed-out', '--out', out], { stdio: ['ignore', 'pipe', 'pipe'], timeout: 60000 });
      let stdout = '';
      let stderr = '';
      child.stdout.on('data', (d) => (stdout += d));
      child.stderr.on('data', (d) => (stderr += d));
      child.on('close', (status) => resolve({ status, stdout, stderr }));
    });
    assert.strictEqual(r.status, 1, r.stderr);
    assert.match(r.stdout, /^leaks FAIL \(POST https:\/\/discord\.com\/api\/v10\/webhooks\/1\/<token> failed\)$/m);
    assert.ok(!r.stdout.includes('SECRET'), r.stdout);
    const text = fs.readFileSync(path.join(out, 'result.json'), 'utf8');
    assert.ok(!text.includes('SECRET'));
    assert.strictEqual(JSON.parse(text).steps[0].error, 'POST https://discord.com/api/v10/webhooks/1/<token> failed');
  });

  it('aborts a refused browser write in the browser before it leaves, and stops the run', async () => {
    state.posts = [];
    const o = opts(signedOutSteps(`{ id: 'w', run: async (c) => {
      await c.page.goto(c.url('/'));
      return { pass: true, observed: await c.page.evaluate(() => fetch('https://discord.com/api/v10/channels/5/messages', { method: 'POST', body: '{}' }).then((r) => r.status, () => 'blocked')) }; } }`));
    const r = await harness.runWalk(o, internal());
    assert.strictEqual(r.stopReason && r.stopReason.kind, 'refused-write');
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.method, w.via, w.aborted]), [['POST', 'browser', true]]);
    assert.deepStrictEqual(state.posts, []);
  });

  it('refuses a Discord write that is not a webhook write without reading anything, and every webhook write when the estate names no test server', async () => {
    state.posts = [];
    state.guildReads = [];
    const r = await harness.runWalk(opts(pageWrite('https://discord.com/api/v10/channels/5/messages')), internal());
    assert.deepStrictEqual([r.stopReason && r.stopReason.kind, state.posts.length, state.guildReads.length], ['refused-write', 0, 0]);
    assert.match(r.stopReason.detail, /not a webhook execute, message edit or message delete/);
    const bare = path.join(tmp, `estate-${++n}.json`);
    fs.writeFileSync(bare, JSON.stringify({ accounts: [] }));
    state.webhooks = { [`1/${TOKEN}`]: { guild: TEST_GUILD } };
    const r2 = await harness.runWalk(opts(pageWrite(`https://discord.com/api/v10/webhooks/1/${TOKEN}`)), internal({ estatePath: bare }));
    assert.deepStrictEqual([r2.header.testGuild, r2.stopReason && r2.stopReason.kind, state.posts.length, state.guildReads.length], [null, 'refused-write', 0, 0]);
    assert.match(r2.stopReason.detail, /names no test server/);
  });

  it("counts a beacon and a keepalive fetch from the step's initial blank page, and refuses one to Discord", async () => {
    state.posts = [];
    const steps = signedOutSteps(`{ id: 'blank', run: async (c) => {
      const observed = [c.page.url(), await c.page.evaluate((u) => { const sent = navigator.sendBeacon(u + '/api/beacon', 'x'); fetch(u + '/api/keepalive', { method: 'POST', body: 'x', keepalive: true }).catch(() => {}); return sent; }, c.base)];
      for (let i = 0; i < 50 && (await c.getJson('/posts-seen')).body < 2; i++) await new Promise((r) => setTimeout(r, 100));
      return { pass: true, observed }; } }`);
    const r = await harness.runWalk(opts(steps), internal());
    assert.deepStrictEqual(r.steps[0].observed, ['about:blank', true]);
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.method, new URL(w.url).pathname, w.via, w.aborted]).sort(), [['POST', '/api/beacon', 'browser', false], ['POST', '/api/keepalive', 'browser', false]]);
    assert.deepStrictEqual(state.posts.sort(), ['POST 127.0.0.1/api/beacon', 'POST 127.0.0.1/api/keepalive']);
    state.posts = [];
    state.webhooks = { [`2/${TOKEN}`]: { guild: OTHER_GUILD } };
    const toDiscord = signedOutSteps(`{ id: 'blank', run: async (c) => {
      const failed = c.page.waitForEvent('requestfailed', { timeout: 5000 }).catch(() => null);
      const sent = await c.page.evaluate((u) => navigator.sendBeacon(u, 'x'), ${JSON.stringify(`https://discord.com/api/v10/webhooks/2/${TOKEN}`)});
      await failed;
      for (let i = 0; i < 50 && (await c.getJson('/posts-seen').catch(() => ({ body: 1 }))).body < 1; i++) await new Promise((r) => setTimeout(r, 100));
      return { pass: true, observed: sent }; } }`);
    const r2 = await harness.runWalk(opts(toDiscord), internal());
    assert.strictEqual(r2.stopReason && r2.stopReason.kind, 'refused-write');
    assert.deepStrictEqual(state.posts, []);
  });

  const UNSEEN_FORMS = {
    'beacon-on-close': `const p = await c.context.newPage(); await p.goto(c.url('/')); await p.evaluate((u) => addEventListener('pagehide', () => navigator.sendBeacon(u, 'x')), U); await p.close({ runBeforeUnload: true });`,
    'keepalive-on-close': `const p = await c.context.newPage(); await p.goto(c.url('/')); await p.evaluate((u) => addEventListener('pagehide', () => fetch(u, { method: 'POST', body: 'x', keepalive: true, mode: 'no-cors' })), U); await p.close({ runBeforeUnload: true });`,
    'beacon-on-navigation': `const p = await c.context.newPage(); await p.goto(c.url('/')); await p.evaluate((u) => addEventListener('pagehide', () => navigator.sendBeacon(u, 'x')), U); await p.goto(c.url('/next'));`,
    'shared-worker': `const p = await c.context.newPage(); await p.goto(c.url('/')); await p.evaluate((u) => { const w = new SharedWorker('/shared.js'); w.port.start(); w.port.postMessage(u); }, U);`,
  };
  const BLANK_FORMS = {
    'first-page-beacon': `await c.page.evaluate((u) => navigator.sendBeacon(u, 'x'), U);`,
    'popup-beacon': `await c.page.evaluate((u) => { const w = window.open(''); w.navigator.sendBeacon(u, 'x'); }, U);`,
    'popup-own-script': `const [pop] = await Promise.all([c.context.waitForEvent('page'), c.page.evaluate(() => { window.open(''); })]); await pop.evaluate((u) => navigator.sendBeacon(u, 'x'), U);`,
    'iframe-beacon': `await c.page.evaluate((u) => { const f = document.createElement('iframe'); document.body.appendChild(f); f.contentWindow.navigator.sendBeacon(u, 'x'); }, U);`,
  };
  const unseenWrites = (mode, forms, urlOf, settle, table = UNSEEN_FORMS) => stepFile(`module.exports = { modes: { '${mode}': { signedIn: ${mode !== 'signed-out'} } }, steps: [{ id: 'unseen', run: async (c) => {
      ${forms.map((f) => `{ const U = ${JSON.stringify(urlOf(f))}; ${table[f]} }`).join('\n      ')}
      for (let i = 0; i < 50; i++) { const seen = await c.getJson('/posts-seen').then((x) => x.body, () => null); if (seen === null || seen >= ${settle}) break; await new Promise((r) => setTimeout(r, 100)); }
      return { pass: true, observed: null }; } }] };`);
  const inEachContext = async (fn) => {
    for (const mode of ['signed-out', 'kept']) {
      state.session = mode === 'kept' ? { user: { id: '7' } } : {};
      try {
        await fn(mode, () => (mode === 'kept' ? internal({ profile: fs.mkdtempSync(path.join(tmp, 'profile-')) }) : internal()));
      } finally {
        state.session = {};
      }
    }
  };

  it("counts the writes of the step's first, blank page, a popup it opens and an iframe in it, and refuses each to a webhook outside the test server, in a clean and a persistent context", async () => {
    const forms = Object.keys(BLANK_FORMS);
    const counted = [];
    const refused = [];
    state.webhooks = { [`2/${TOKEN}`]: { guild: OTHER_GUILD } };
    await inEachContext(async (mode, inner) => {
      state.posts = [];
      const r = await harness.runWalk(opts(unseenWrites(mode, forms, (f) => `http://127.0.0.1:${port}/api/${f}`, forms.length, BLANK_FORMS), { mode }), inner());
      counted.push([mode, r.status, r.writes.requests.map((w) => [w.method, new URL(w.url).pathname, w.aborted]).sort(), state.posts.sort()]);
      for (const f of forms) {
        state.posts = [];
        const r2 = await harness.runWalk(opts(unseenWrites(mode, [f], () => `https://discord.com/api/v10/webhooks/2/${TOKEN}`, 1, BLANK_FORMS), { mode }), inner());
        refused.push([mode, f, r2.stopReason && r2.stopReason.kind, r2.writes.count, r2.writes.requests.map((w) => w.aborted), state.posts]);
      }
    });
    const each = (mode) => [mode, 'pass', forms.map((f) => ['POST', `/api/${f}`, false]).sort(), forms.map((f) => `POST 127.0.0.1/api/${f}`).sort()];
    const no = (mode) => forms.map((f) => [mode, f, 'refused-write', 1, [true], []]);
    assert.deepStrictEqual({ counted, refused }, { counted: [each('signed-out'), each('kept')], refused: [...no('signed-out'), ...no('kept')] });
  });

  it('counts and refuses a beacon to a webhook outside the test server from every page the step finds open at its start, in a clean and a persistent context', async () => {
    state.webhooks = { [`2/${TOKEN}`]: { guild: OTHER_GUILD } };
    const seen = [];
    await inEachContext(async (mode, inner) => {
      state.posts = [];
      const f = stepFile(`module.exports = { modes: { '${mode}': { signedIn: ${mode !== 'signed-out'} } }, steps: [{ id: 'open-pages', run: async (c) => {
        const pages = c.context.pages();
        for (const p of pages) await p.evaluate((u) => navigator.sendBeacon(u, 'x'), ${JSON.stringify(`https://discord.com/api/v10/webhooks/2/${TOKEN}`)}).catch(() => {});
        for (let i = 0; i < 20; i++) { const s = await c.getJson('/posts-seen').then((x) => x.body, () => null); if (s === null || s >= 1) break; await new Promise((r) => setTimeout(r, 100)); }
        return { pass: true, observed: pages.length }; } }] };`);
      const r = await harness.runWalk(opts(f, { mode }), inner());
      seen.push([mode, r.stopReason && r.stopReason.kind, r.writes.count >= 1, r.writes.requests.every((w) => w.aborted), state.posts, r.writes.unseen]);
    });
    assert.deepStrictEqual(seen, [['signed-out', 'refused-write', true, true, [], []], ['kept', 'refused-write', true, true, [], []]]);
  });

  it('lets a preflight to another origin through uncounted, and does not stop the run on it', async () => {
    state.posts = [];
    state.preflights = [];
    const f = signedOutSteps(`{ id: 'put', run: async (c) => { await c.page.goto(c.url('/')); return { pass: true, observed: await c.page.evaluate((u) => fetch(u, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: '{}' }).then((x) => x.status, () => 'blocked'), ${JSON.stringify(`http://localhost:${port}/api/other`)}) }; } }`);
    const r = await harness.runWalk(opts(f), internal());
    assert.deepStrictEqual([r.status, r.steps[0].observed, r.writes.requests.map((w) => w.method), state.preflights, state.posts, r.writes.unseen], ['pass', 200, ['PUT'], ['PUT localhost/api/other'], ['PUT localhost/api/other'], []]);
  });

  it("stops the run on the browser's own report uploads, which the interception never sees, and the one bound for Discord fails to resolve, in a clean and a persistent context", async () => {
    const seen = [];
    await inEachContext(async (mode, inner) => {
      for (const origin of ['nel2.test', 'nel.test']) {
        state.posts = [];
        const f = stepFile(`module.exports = { modes: { '${mode}': { signedIn: ${mode !== 'signed-out'} } }, steps: [{ id: 'reports', run: async (c) => {
          await c.page.goto('https://${origin}/');
          for (let i = 0; i < 50 && ${origin === 'nel2.test'} && (await c.getJson('/posts-seen')).body < 1; i++) await new Promise((r) => setTimeout(r, 100));
          return { pass: true }; } }] };`);
        const o = opts(f, { mode });
        const r = await harness.runWalk(o, inner());
        seen.push([mode, origin, r.status, r.stopReason && r.stopReason.kind, r.writes.count, [...new Set((r.writes.unseen || []).map((w) => w.host))], state.posts.filter((p) => /\/report$|\/webhooks\//.test(p)), fs.readFileSync(path.join(o.out, 'result.json'), 'utf8').includes('SECRET'), r.writes.unseen && r.writes.unseen.length === Number((/holds (\d+) /.exec(r.stopReason.detail) || [])[1])]);
      }
    });
    const each = (mode) => [[mode, 'nel2.test', 'stopped', 'unseen-write', 0, ['nel2.test'], ['POST nel2.test/report'], false, true], [mode, 'nel.test', 'stopped', 'unseen-write', 0, ['discord.com'], [], false, true]];
    assert.deepStrictEqual(seen, [...each('signed-out'), ...each('kept')]);
  });

  it('sends nothing through a proxy the environment names, so a proxy cannot carry the browser past the Discord block', async () => {
    const tunnels = [];
    const proxy = net.createServer((s) => s.once('data', (d) => { tunnels.push(String(d).split('\r\n')[0]); s.destroy(); }));
    await new Promise((r) => proxy.listen(0, '127.0.0.1', r));
    const saved = { http_proxy: process.env.http_proxy, https_proxy: process.env.https_proxy };
    process.env.http_proxy = `http://127.0.0.1:${proxy.address().port}`;
    process.env.https_proxy = process.env.http_proxy;
    try {
      state.posts = [];
      const f = signedOutSteps(`{ id: 'reports', run: async (c) => { await c.page.goto('https://nel.test/'); return { pass: true }; } }`);
      const r = await harness.runWalk(opts(f), internal());
      assert.deepStrictEqual([tunnels, r.stopReason && r.stopReason.kind, [...new Set((r.writes.unseen || []).map((w) => w.host))], state.posts], [[], 'unseen-write', ['discord.com'], []]);
    } finally {
      for (const [k, v] of Object.entries(saved)) if (v === undefined) delete process.env[k]; else process.env[k] = v;
      proxy.close();
    }
  });

  it('sends an allowed Discord write for the browser with its multipart body whole, and hands its answer back to the page', async () => {
    state.posts = [];
    state.bodies = [];
    state.webhooks = { [`1/${TOKEN}`]: { guild: TEST_GUILD } };
    const f = signedOutSteps(`{ id: 'w', run: async (c) => { await c.page.goto(c.url('/')); return { pass: true, observed: await c.page.evaluate(async (u) => {
      const d = new FormData(); d.append('file[0]', new File([new Uint8Array(70000).fill(7)], 'image.png')); d.append('payload_json', '{"content":"x"}');
      const res = await fetch(u, { method: 'POST', body: d }); return [res.status, await res.text()]; }, ${JSON.stringify(`https://discord.com/api/v10/webhooks/1/${TOKEN}?wait=true`)}) }; } }`);
    const r = await harness.runWalk(opts(f), internal());
    const body = state.bodies[0] || '';
    assert.deepStrictEqual([r.status, r.steps[0].observed, state.posts, body.includes('\x07'.repeat(70000)), body.includes('name="payload_json"\r\n\r\n{"content":"x"}'), r.writes.requests.map((w) => [w.relay, w.aborted])],
      ['pass', [200, '{"ok":true}'], [`POST discord.com/api/v10/webhooks/1/${TOKEN}`], true, true, [[200, false]]]);
  });

  it('refuses a Discord write whose body the browser does not hand over in full, and sends nothing', async () => {
    state.posts = [];
    state.webhooks = { [`1/${TOKEN}`]: { guild: TEST_GUILD } };
    const upload = path.join(tmp, `upload-${++n}.bin`);
    fs.writeFileSync(upload, Buffer.alloc(5000, 9));
    const f = signedOutSteps(`{ id: 'w', run: async (c) => { await c.page.goto(c.url('/')); await c.page.setContent('<input type=file id=f>'); await c.page.setInputFiles('#f', ${JSON.stringify(upload)});
      return { pass: true, observed: await c.page.evaluate((u) => { const d = new FormData(); d.append('file[0]', document.getElementById('f').files[0]); return fetch(u, { method: 'POST', body: d }).then((x) => x.status, () => 'blocked'); }, ${JSON.stringify(`https://discord.com/api/v10/webhooks/1/${TOKEN}`)}) }; } }`);
    const r = await harness.runWalk(opts(f), internal());
    assert.deepStrictEqual([r.stopReason && r.stopReason.kind, state.posts, r.writes.requests.map((w) => w.aborted)], ['refused-write', [], [true]]);
    assert.match(r.stopReason.detail, /its body could not be read from the browser$/);
  });

  it("sends a browser read of a Discord page for it without the browser's cookies, and keeps none the answer sets", async () => {
    state.cookies = [];
    const f = signedOutSteps(`{ id: 'r', run: async (c) => {
      await c.context.addCookies([{ name: 'held', value: '1', url: 'https://discord.com' }]);
      await c.page.goto('https://discord.com/set-cookie');
      return { pass: true, observed: [await c.page.textContent('body'), (await c.context.cookies('https://discord.com')).map((k) => k.name)] }; } }`);
    const r = await harness.runWalk(opts(f), internal());
    assert.deepStrictEqual([r.status, r.steps[0].observed, state.cookies], ['pass', ['cookie page', ['held']], [null]]);
  });

  it("goes on when the harness cannot reach Discord to send an allowed write: the page's request fails and the write is listed with the failure", async () => {
    state.posts = [];
    state.webhooks = { [`1/${TOKEN}`]: { guild: TEST_GUILD } };
    const r = await harness.runWalk(opts(pageWrite(`https://discord.com/api/v10/webhooks/1/${TOKEN}`)), internal({ discordNet: { lookup: loopbackLookup, ports: { 'https:': 9 }, ca: tlsCert } }));
    assert.deepStrictEqual([r.status, r.steps[0].observed, state.posts, r.writes.requests.map((w) => [w.relay, w.aborted])], ['pass', 'blocked', [], [['failed: ECONNREFUSED', false]]]);
  });

  it('keeps the network log in a private directory outside <out> while the run goes on, and deletes it when the run passes and when it stops', async () => {
    const seen = [];
    for (const target of ['/api/thing', `https://discord.com/api/v10/channels/5/messages`]) {
      const f = signedOutSteps(`{ id: 'look', run: async (c) => {
        const fs = require('node:fs'); const path = require('node:path');
        const log = require(${JSON.stringify(OWN_NET_LOG)})();
        const dir = log && path.dirname(log);
        await c.page.goto(c.url('/')); await c.page.evaluate((u) => fetch(u, { method: 'POST', body: 'x' }).catch(() => {}), ${JSON.stringify(target)}).catch(() => {});
        return { pass: true, observed: dir && [dir, (fs.statSync(dir).mode & 0o777).toString(8), fs.readdirSync(dir)] }; } }`);
      const o = opts(f);
      const r = await harness.runWalk(o, internal());
      const [dir, mode, files] = r.steps[0].observed || [];
      const header = JSON.stringify({ ...JSON.parse(fs.readFileSync(path.join(o.out, 'result.json'), 'utf8')), steps: null });
      seen.push([r.status, !!dir && path.dirname(dir) === os.tmpdir() && !dir.startsWith(o.out), mode, files, !!dir && fs.existsSync(dir), fs.readdirSync(o.out).filter((x) => !x.endsWith('.png')), !!dir && header.includes(dir)]);
    }
    assert.deepStrictEqual(seen, [['pass', true, '700', ['netlog.json'], false, ['result.json'], false], ['stopped', true, '700', ['netlog.json'], false, ['result.json'], false]]);
  });

  it("removes at its start the network log a killed run left, and keeps a live run's and another user's", async () => {
    const descendants = (root) => {
      const parent = {};
      for (const p of fs.readdirSync('/proc')) {
        if (!/^\d+$/.test(p)) continue;
        try {
          const stat = fs.readFileSync(`/proc/${p}/stat`, 'utf8');
          parent[p] = stat.slice(stat.lastIndexOf(')') + 2).split(' ')[1];
        } catch {
          continue;
        }
      }
      return Object.keys(parent).filter((p) => {
        for (let q = parent[p]; q && q !== '0'; q = parent[q]) if (q === String(root)) return true;
        return false;
      });
    };
    const logOf = (root) => {
      for (const p of descendants(root)) {
        try {
          const m = /--log-net-log=(\S+)/.exec(fs.readFileSync(`/proc/${p}/cmdline`, 'utf8').split('\0').join(' '));
          if (m && fs.existsSync(m[1])) return m[1];
        } catch {
          continue;
        }
      }
      return null;
    };
    const wait = stepFile(`module.exports = { modes: { 'signed-out': { signedIn: false } }, steps: [{ id: 'wait', run: async (c) => { await c.page.goto(c.url('/')); await new Promise((r) => setTimeout(r, 60000)); return { pass: true }; } }] };`);
    const own = fs.mkdtempSync(path.join(tmp, 'own-tmp-'));
    const killed = spawn(process.execPath, [HARNESS, '--steps', wait, '--base', `http://127.0.0.1:${port}`, '--mode', 'signed-out', '--out', freshOut(), '--step-timeout', '90'], { detached: true, stdio: 'ignore', env: { ...process.env, TMPDIR: own } });
    const gone = new Promise((r) => killed.once('exit', r));
    let log = null;
    for (const deadline = Date.now() + 60000; !log && Date.now() < deadline; ) {
      log = logOf(killed.pid);
      if (!log) await new Promise((r) => setTimeout(r, 50));
    }
    const tree = descendants(killed.pid);
    process.kill(-killed.pid, 'SIGKILL');
    for (const p of tree) {
      try {
        process.kill(Number(p), 'SIGKILL');
      } catch {
        continue;
      }
    }
    await gone;
    const killedDir = log && path.dirname(log);
    const sleeper = spawn(process.execPath, ['-e', 'setTimeout(() => {}, 60000)'], { stdio: 'ignore' });
    const liveDir = fs.mkdtempSync(path.join(own, `walk-harness-netlog-${sleeper.pid}-`));
    const rootDir = fs.mkdtempSync(path.join(own, 'walk-harness-netlog-1-'));
    const pidless = fs.mkdtempSync(path.join(own, 'walk-harness-netlog-'));
    const stuck = path.join(own, `walk-harness-netlog-${killed.pid}-stuck`);
    fs.mkdirSync(path.join(stuck, 'held'), { recursive: true });
    fs.writeFileSync(path.join(stuck, 'held', 'netlog.json'), '{}');
    fs.chmodSync(path.join(stuck, 'held'), 0o500);
    try {
      const left = !!killedDir && path.dirname(killedDir) === own && fs.existsSync(killedDir);
      const look = () => signedOutSteps(`{ id: 'look', run: async () => { const log = require(${JSON.stringify(OWN_NET_LOG)})(); return { pass: true, observed: log && require('node:path').basename(require('node:path').dirname(log)) }; } }`);
      const other = await harness.runWalk(opts(look()), internal({ tmpDir: own, uid: process.getuid() + 1 }));
      const keptForOther = !!killedDir && fs.existsSync(killedDir);
      const r = await harness.runWalk(opts(look()), internal({ tmpDir: own }));
      const running = (pid) => {
        try {
          const stat = fs.readFileSync(`/proc/${pid}/stat`, 'utf8');
          return stat.slice(stat.lastIndexOf(')') + 2).split(' ')[0] !== 'Z';
        } catch {
          return false;
        }
      };
      const named = new RegExp(`^walk-harness-netlog-${process.pid}-[A-Za-z0-9]{6}$`);
      assert.deepStrictEqual(
        [left, other.status, keptForOther, r.status, !!killedDir && fs.existsSync(killedDir), fs.existsSync(liveDir), fs.existsSync(rootDir), named.test(r.steps[0] && r.steps[0].observed), fs.existsSync(stuck), fs.existsSync(pidless), running(sleeper.pid)],
        [true, 'pass', true, 'pass', false, true, true, true, true, true, true],
      );
    } finally {
      sleeper.kill();
      fs.chmodSync(path.join(stuck, 'held'), 0o700);
      fs.rmSync(own, { recursive: true, force: true });
    }
  });

  it("stops the run as unverified when the browser's network log cannot be read", async () => {
    const f = signedOutSteps(`{ id: 'gone', run: async (c) => {
      const log = require(${JSON.stringify(OWN_NET_LOG)})();
      if (log) require('node:fs').rmSync(log, { force: true });
      return { pass: true, observed: !!log }; } }`);
    const r = await harness.runWalk(opts(f), internal());
    assert.deepStrictEqual([r.steps[0].observed, r.status, r.stopReason && r.stopReason.kind, r.writes.unseen], [true, 'stopped', 'count-unverified', null]);
    assert.match(r.stopReason.detail, /ENOENT/);
  });

  it("counts the writes a page's route never sees, a page's beacon or keepalive fetch as it unloads and a shared worker's fetch, in a clean and a persistent context", async () => {
    const forms = Object.keys(UNSEEN_FORMS);
    const seen = [];
    await inEachContext(async (mode, inner) => {
      state.posts = [];
      const r = await harness.runWalk(opts(unseenWrites(mode, forms, (f) => `http://127.0.0.1:${port}/api/${f}`, forms.length), { mode }), inner());
      seen.push([mode, r.status, r.writes.requests.map((w) => [w.method, new URL(w.url).pathname, w.via, w.aborted]).sort(), state.posts.sort()]);
    });
    const each = (mode) => [mode, 'pass', forms.map((f) => ['POST', `/api/${f}`, 'browser', false]).sort(), forms.map((f) => `POST 127.0.0.1/api/${f}`).sort()];
    assert.deepStrictEqual(seen, [each('signed-out'), each('kept')]);
  });

  it("refuses a write a page's route never sees to a webhook outside the test server, and it does not leave, in a clean and a persistent context", async () => {
    state.webhooks = { [`2/${TOKEN}`]: { guild: OTHER_GUILD } };
    const seen = [];
    await inEachContext(async (mode, inner) => {
      for (const f of Object.keys(UNSEEN_FORMS)) {
        state.posts = [];
        state.guildReads = [];
        const r = await harness.runWalk(opts(unseenWrites(mode, [f], () => `https://discord.com/api/v10/webhooks/2/${TOKEN}`, 1), { mode }), inner());
        seen.push([mode, f, r.stopReason && r.stopReason.kind, r.writes.count, r.writes.requests.map((w) => w.aborted), state.guildReads, state.posts]);
      }
    });
    const each = (mode) => Object.keys(UNSEEN_FORMS).map((f) => [mode, f, 'refused-write', 1, [true], [`2/${TOKEN}`], []]);
    assert.deepStrictEqual(seen, [...each('signed-out'), ...each('kept')]);
  });

  it("counts a browser write's 307 or 308 hop as its own write, and refuses a hop to a webhook outside the test server", async () => {
    state.webhooks = { [`2/${TOKEN}`]: { guild: OTHER_GUILD } };
    const seen = [];
    for (const status of [307, 308]) {
      for (const to of [`http://127.0.0.1:${port}/api/landed`, `https://discord.com/api/v10/webhooks/2/${TOKEN}`]) {
        state.posts = [];
        const f = signedOutSteps(`{ id: 'hop', run: async (c) => { await c.page.goto(c.url('/')); await c.page.evaluate((u) => fetch(u, { method: 'POST', body: 'x', mode: 'no-cors' }).catch(() => {}), ${JSON.stringify(`/redirect?status=${status}&to=${encodeURIComponent(to)}`)}); return { pass: true }; } }`);
        const r = await harness.runWalk(opts(f), internal());
        seen.push([status, new URL(to).host === 'discord.com', r.stopReason && r.stopReason.kind, r.writes.requests.map((w) => [new URL(w.url).pathname, w.aborted]), state.posts]);
      }
    }
    const each = (status) => [
      [status, false, null, [['/redirect', false], ['/api/landed', false]], ['POST 127.0.0.1/api/landed']],
      [status, true, 'refused-write', [['/redirect', false], ['/api/v10/webhooks/2/%3Ctoken%3E', true]], []],
    ];
    assert.deepStrictEqual(seen, [...each(307), ...each(308)]);
  });

  it('does not send an allowed Discord write judged after a refusal has stopped the run', { skip: !TIMED && 'time-based: waits 2 s for a write that must not arrive; set WALK_HARNESS_TIMED=1' }, async () => {
    state.webhooks = { [`1/${TOKEN}`]: { guild: TEST_GUILD } };
    state.held = [];
    state.posts = [];
    state.holdReads = true;
    try {
      const site = `http://127.0.0.1:${port}`;
      const f = signedOutSteps(`{ id: 'late', run: async (c) => {
        await c.page.goto(c.url('/'));
        await c.page.evaluate((u) => { fetch(u, { method: 'POST', body: 'x', mode: 'no-cors' }).catch(() => {}); }, ${JSON.stringify(`https://discord.com/api/v10/webhooks/1/${TOKEN}`)});
        for (let i = 0; i < 50 && (await (await fetch('${site}/reads-held')).json()) < 1; i++) await new Promise((r) => setTimeout(r, 100));
        await c.page.evaluate(() => fetch('https://discord.com/api/v10/channels/5/messages', { method: 'POST', body: '{}' }).catch(() => {})).catch(() => {});
        await fetch('${site}/release-reads');
        for (let i = 0; i < 20 && (await (await fetch('${site}/posts-seen')).json()) < 1; i++) await new Promise((r) => setTimeout(r, 100));
        return { pass: true }; } }`);
      const r = await harness.runWalk(opts(f), internal());
      const hook = r.writes.requests.find((w) => w.webhook && w.webhook.id === '1');
      assert.deepStrictEqual([r.stopReason && r.stopReason.kind, hook && hook.webhook.guildRead, hook && hook.aborted, state.posts], ['refused-write', 200, true, []]);
    } finally {
      state.holdReads = false;
    }
  });

  it('runs on and rejects nothing when a browser write it lets through is judged only after the browser has gone', async () => {
    state.webhooks = { [`1/${TOKEN}`]: { guild: TEST_GUILD } };
    state.held = [];
    state.posts = [];
    state.holdReads = true;
    const rejections = [];
    const onRejection = (e) => rejections.push(String((e && e.message) || e));
    process.on('unhandledRejection', onRejection);
    try {
      const f = signedOutSteps(`{ id: 'late', run: async (c) => {
        await c.page.goto(c.url('/'));
        await c.page.evaluate((u) => { fetch(u, { method: 'POST', body: 'x', mode: 'no-cors' }).catch(() => {}); }, ${JSON.stringify(`https://discord.com/api/v10/webhooks/1/${TOKEN}`)});
        for (let i = 0; i < 50 && (await c.getJson('/reads-held')).body < 1; i++) await new Promise((r) => setTimeout(r, 100));
        return { pass: true, observed: (await c.getJson('/reads-held')).body }; } }`);
      const r = await harness.runWalk(opts(f), internal());
      state.holdReads = false;
      for (const release of state.held.splice(0)) release();
      const entry = () => r.writes.requests[0];
      for (let i = 0; i < 50 && !(entry() && entry().webhook); i++) await new Promise((x) => setTimeout(x, 100));
      await new Promise((x) => setImmediate(x));
      await new Promise((x) => setImmediate(x));
      for (let i = 0; i < 20 && !entry().aborted; i++) await new Promise((x) => setTimeout(x, 50));
      assert.deepStrictEqual([r.status, r.steps[0].observed, entry().webhook.guildRead, entry().aborted, state.posts.filter((p) => p.includes('discord.com')), rejections], ['pass', 1, 200, true, [], []]);
    } finally {
      state.holdReads = false;
      process.removeListener('unhandledRejection', onRejection);
    }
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

  it("counts a step's Node-side writes to a production host, as production, and sends them", async () => {
    state.posts = [];
    const base = `http://127.0.0.2:${port}`;
    const r = await harness.runWalk(opts(nodeWrites(`${base}/api/node`), { base }), internal({ productionHosts: ['127.0.0.2'] }));
    assert.strictEqual(r.header.production, true);
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.deepStrictEqual(r.steps[0].observed, [200, 200, 200]);
    assert.deepStrictEqual(state.posts, ['POST 127.0.0.2/api/node', 'PUT 127.0.0.2/api/node', 'DELETE 127.0.0.2/api/node']);
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.method, w.via, w.production, w.aborted]), [['POST', 'node', true, false], ['PUT', 'node', true, false], ['DELETE', 'node', true, false]]);
  });

  const LOOP_DISCORD = { discordHosts: ['127.0.0.3'] };
  const loopHook = (id, tail = '') => `http://127.0.0.3:${port}/api/v10/webhooks/${id}/${TOKEN}${tail}`;

  it("sends a step's Node-side webhook write to a test-server webhook after the read, and refuses one to another server's before it is sent", async () => {
    state.webhooks = { [`1/${TOKEN}`]: { guild: TEST_GUILD }, [`2/${TOKEN}`]: { guild: OTHER_GUILD } };
    const seen = [];
    for (const id of ['1', '2']) {
      state.posts = [];
      state.guildReads = [];
      const steps = signedOutSteps(`{ id: 'post', run: async (c) => ({ pass: true, observed: await c.context.request.post(${JSON.stringify(loopHook(id))}, { data: 'x' }).then((r) => r.status(), (e) => e.message.slice(0, 200)) }) }`);
      const o = opts(steps);
      const r = await harness.runWalk(o, internal(LOOP_DISCORD));
      seen.push([id, r.stopReason && r.stopReason.kind, state.posts, state.guildReads.length, r.writes.requests.map((w) => [w.via, w.aborted])]);
      if (id === '2') assert.match(r.steps[0].error || r.steps[0].observed, /walk-harness refused: POST http:\/\/127\.0\.0\.3:\d+\/api\/v10\/webhooks\/2\/<token> refused/);
      assert.ok(!fs.readFileSync(path.join(o.out, 'result.json'), 'utf8').includes('SECRET'));
    }
    assert.deepStrictEqual(seen, [
      ['1', null, [`POST 127.0.0.3/api/v10/webhooks/1/${TOKEN}`], 1, [['node', false]]],
      ['2', 'refused-write', [], 1, [['node', true]]],
    ]);
  });

  const redirector = (to, status = 307) => `http://127.0.0.1:${port}/redirect?status=${status}&to=${encodeURIComponent(to)}`;

  it("returns a step's Node-side write redirected to a production host to the step unfollowed, and refuses one redirected to a webhook outside the test server", async () => {
    state.posts = [];
    const steps = signedOutSteps(`{ id: 'post', run: async (c) => ({ pass: true, observed: await c.context.request.post(${JSON.stringify(redirector(`http://127.0.0.2:${port}/api/node`))}, { data: 'x' }).then((r) => r.status(), (e) => e.message.slice(0, 60)) }) }`);
    const r = await harness.runWalk(opts(steps), internal({ productionHosts: ['127.0.0.2'] }));
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.strictEqual(r.steps[0].observed, 307);
    assert.deepStrictEqual(state.posts, []);
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.method, w.host, w.via, w.aborted]), [['POST', '127.0.0.1', 'node', false]]);
    state.webhooks = { [`2/${TOKEN}`]: { guild: OTHER_GUILD } };
    const toHook = signedOutSteps(`{ id: 'post', run: async (c) => ({ pass: true, observed: await c.context.request.post(${JSON.stringify(redirector(loopHook('2')))}, { data: 'x' }).then((r) => r.status(), (e) => e.message.slice(0, 60)) }) }`);
    const r2 = await harness.runWalk(opts(toHook), internal(LOOP_DISCORD));
    assert.strictEqual(r2.stopReason && r2.stopReason.kind, 'refused-write');
    assert.deepStrictEqual(state.posts, []);
    assert.deepStrictEqual(r2.writes.requests.map((w) => [w.method, w.host, w.via, w.aborted]), [['POST', '127.0.0.1', 'node', false], ['POST', '127.0.0.3', 'node', true]]);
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

  it('refuses, on any run, a write to a test-server webhook whose API path is spelled other than Discord spells it', async () => {
    const seen = [];
    state.webhooks = { [`1/${TOKEN}`]: { guild: TEST_GUILD } };
    for (const spelling of [`https://discord.com//api/v10/webhooks/1/${TOKEN}`, `https://discord.com/%61pi/v10/webhooks/1/${TOKEN}`]) {
      state.posts = [];
      const r = await harness.runWalk(opts(pageWrite(spelling)), internal());
      seen.push([r.stopReason && r.stopReason.kind, state.posts.length, r.writes.requests.map((w) => [w.host, w.aborted])]);
    }
    assert.deepStrictEqual(seen, [
      ['refused-write', 0, [['discord.com', true]]],
      ['refused-write', 0, [['discord.com', true]]],
    ]);
  });

  it("refuses a step's route installs and removals, so a production write still meets the counter", async () => {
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
    assert.deepStrictEqual(state.posts, ['POST hooks.gg/api/thing']);
    const names = ['route', 'routeFromHAR', 'routeWebSocket', 'unroute', 'unrouteAll'];
    assert.deepStrictEqual(r.steps[0].observed, [...['open0', 'open1', 'later', 'context'].flatMap((o) => names.map((m) => `${o}.${m}`)), 'context.newCDPSession']);
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.host, w.production, w.aborted]), [['hooks.gg', true, false]]);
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

  it('counts a browser PUT, PATCH, DELETE and a page\'s own OPTIONS to production as it does a POST, and lets each through', async () => {
    const seen = [];
    for (const method of ['PUT', 'PATCH', 'DELETE', 'OPTIONS']) {
      state.posts = [];
      const steps = signedOutSteps(`{ id: 'write', run: async (c) => { await c.page.goto(c.url('/')); return { pass: true, observed: await c.page.evaluate(() => fetch('/api/thing', { method: '${method}', body: '{}' }).then((r) => r.status, () => 'blocked')) }; } }`);
      const r = await harness.runWalk(opts(steps, { base: 'http://hooks.gg' }), internal());
      seen.push([method, r.stopReason && r.stopReason.kind, state.posts.length, r.writes.requests.map((w) => [w.method, w.via, w.production, w.aborted])]);
    }
    assert.deepStrictEqual(seen, [
      ['PUT', null, 1, [['PUT', 'browser', true, false]]],
      ['PATCH', null, 1, [['PATCH', 'browser', true, false]]],
      ['DELETE', null, 1, [['DELETE', 'browser', true, false]]],
      ['OPTIONS', null, 1, [['OPTIONS', 'browser', true, false]]],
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

  it("refuses a step's Node-side write answered 300 or 399 toward a webhook outside the test server, and returns a 400 to the step", async () => {
    state.webhooks = { [`2/${TOKEN}`]: { guild: OTHER_GUILD } };
    const seen = [];
    for (const status of [300, 399, 400]) {
      state.posts = [];
      const steps = signedOutSteps(`{ id: 'post', run: async (c) => ({ pass: true, observed: await c.context.request.post(${JSON.stringify(redirector(loopHook('2'), status))}, { data: 'x' }).then((r) => r.status(), (e) => e.message.slice(0, 20)) }) }`);
      const r = await harness.runWalk(opts(steps), internal(LOOP_DISCORD));
      seen.push([status, r.stopReason && r.stopReason.kind, state.posts.length, r.writes.requests.map((w) => [w.host, w.aborted])]);
    }
    assert.deepStrictEqual(seen, [
      [300, 'refused-write', 0, [['127.0.0.1', false], ['127.0.0.3', true]]],
      [399, 'refused-write', 0, [['127.0.0.1', false], ['127.0.0.3', true]]],
      [400, null, 0, [['127.0.0.1', false]]],
    ]);
  });

  it("judges a step's relative Node-side write against where the base landed, and sends it there", async () => {
    state.posts = [];
    state.redirects = { '127.0.0.1/api/auth/session': `http://127.0.0.2:${port}/api/auth/session` };
    let r;
    try {
      const steps = signedOutSteps(`{ id: 'rel', run: async (c) => ({ pass: true, observed: await c.context.request.post('/api/rel', { data: 'x' }).then((x) => x.status(), (e) => e.message.slice(0, 20)) }) }`);
      r = await harness.runWalk(opts(steps), internal({ productionHosts: ['127.0.0.2'] }));
    } finally {
      state.redirects = {};
    }
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.method, w.host, w.via, w.production, w.aborted]), [['POST', '127.0.0.2', 'node', true, false]]);
    assert.strictEqual(r.steps[0].observed, 200);
    assert.deepStrictEqual(state.posts, ['POST 127.0.0.2/api/rel']);
  });

  it('counts a write to production, lets it leave the browser, and runs on to the next step', async () => {
    state.posts = [];
    state.hits = [];
    const r = await harness.runWalk(opts(signedOutSteps(WRITER), { base: 'http://hooks.gg' }), internal());
    assert.strictEqual(r.header.production, true);
    assert.strictEqual(r.header.served.status, 200);
    assert.strictEqual(r.status, 'pass', JSON.stringify(r.stopReason));
    assert.strictEqual(r.stopReason, null);
    assert.strictEqual(r.steps[0].observed, 200);
    assert.strictEqual(r.writes.count, 1);
    assert.deepStrictEqual(r.writes.requests.map((w) => [w.method, w.host, w.production, w.aborted]), [['POST', 'hooks.gg', true, false]]);
    assert.deepStrictEqual(state.posts, ['POST hooks.gg/api/thing']);
    assert.ok(state.hits.some((h) => h.includes('/after-write')), state.hits.join('\n'));
    assert.deepStrictEqual(r.steps.map((s) => s.result), ['PASS', 'PASS']);
  });
});
