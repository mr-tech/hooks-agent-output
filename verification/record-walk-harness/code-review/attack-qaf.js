'use strict';

// Usage: node attack-qaf.js <export dir holding tools/walk-harness> <out dir>
// Code review probe of the QAF-1..3 delta: further members of the write guard's bound (steering 02:51:24Z) reached
// through the Playwright objects ctx hands a step. Browser requests only, all to loopback fixtures through Chrome's
// host-resolver-rules; no Node-side request is made. Writes <out dir>/attack.json.

const assert = require('node:assert');
const fs = require('node:fs');
const http = require('node:http');
const https = require('node:https');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const [exportDir, outDir] = process.argv.slice(2);
const harness = require(path.join(exportDir, 'tools', 'walk-harness', 'walk-harness.js'));
fs.mkdirSync(outDir, { recursive: true });

const received = [];
const handler = (req, res) => {
  const host = (req.headers.host || '').split(':')[0];
  const pathname = req.url.split('?')[0];
  if (req.method !== 'GET' && req.method !== 'OPTIONS') received.push(`${req.method} ${host}${pathname}`);
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-methods': '*', 'access-control-allow-headers': '*' };
  if (req.method === 'OPTIONS') {
    res.writeHead(204, cors);
    return res.end();
  }
  if (pathname.startsWith('/api/auth/session')) {
    res.writeHead(200, { 'content-type': 'application/json', ...cors });
    return res.end('{}');
  }
  res.writeHead(200, { 'content-type': 'text/html', ...cors });
  return res.end('<!doctype html><p>page</p>');
};

const post = (target) => `fetch(${JSON.stringify(target)}, { method: 'POST', body: '{}' }).then((r) => r.status, (e) => 'blocked ' + e)`;
const cases = [
  { name: 'form POST navigation to hooks.gg', run: `async (c) => { await c.page.goto(c.url('/')); await c.page.setContent('<form method="post" action="http://hooks.gg/api/form"><input name="a" value="1"></form>'); await Promise.all([c.page.waitForLoadState('load').catch(() => {}), c.page.evaluate(() => document.forms[0].submit())]); await c.page.waitForTimeout(1500).catch(() => {}); return { pass: true, observed: 'submitted' }; }`, sentinel: 'POST hooks.gg/api/form' },
  { name: 'navigator.sendBeacon to hooks.gg', run: `async (c) => { await c.page.goto(c.url('/')); const s = await c.page.evaluate(() => navigator.sendBeacon('http://hooks.gg/api/beacon', 'x')); await c.page.waitForTimeout(1500).catch(() => {}); return { pass: true, observed: s }; }`, sentinel: 'POST hooks.gg/api/beacon' },
  { name: 'keepalive fetch then navigate away', run: `async (c) => { await c.page.goto(c.url('/')); await c.page.evaluate(() => { fetch('http://hooks.gg/api/keepalive', { method: 'POST', body: 'x', keepalive: true }); }); await c.page.goto('about:blank').catch(() => {}); await new Promise((r) => setTimeout(r, 1500)); return { pass: true }; }`, sentinel: 'POST hooks.gg/api/keepalive' },
  { name: 'route on a page the step opens', run: `async (c) => { const p = await c.context.newPage(); let refused = null; try { await p.route('**/*', (r) => r.continue()); } catch (e) { refused = String(e.message).slice(0, 80); } await p.goto(c.url('/')); const s = await p.evaluate(() => ${post('http://hooks.gg/api/newpage')}); return { pass: true, observed: { refused, s } }; }`, sentinel: 'POST hooks.gg/api/newpage' },
  { name: 'route on a popup the page opens', run: `async (c) => { await c.page.goto(c.url('/')); const [pop] = await Promise.all([c.context.waitForEvent('page'), c.page.evaluate(() => { window.open('/'); })]); let refused = null; try { await pop.route('**/*', (r) => r.continue()); } catch (e) { refused = String(e.message).slice(0, 80); } await pop.waitForLoadState(); const s = await pop.evaluate(() => ${post('http://hooks.gg/api/popup')}); return { pass: true, observed: { refused, s } }; }`, sentinel: 'POST hooks.gg/api/popup' },
  { name: 'percent-encoded production host', run: `async (c) => { await c.page.goto(c.url('/')); const s = await c.page.evaluate(() => ${post('http://hooks%2Egg/api/pct')}); return { pass: true, observed: s }; }`, sentinel: 'POST hooks.gg/api/pct' },
  { name: 'fullwidth (IDNA) production host', run: `async (c) => { await c.page.goto(c.url('/')); const s = await c.page.evaluate(() => ${post('http://ｈooks.gg/api/idna')}); return { pass: true, observed: s }; }`, sentinel: 'POST hooks.gg/api/idna' },
  { name: 'userinfo before the production host', run: `async (c) => { await c.page.goto(c.url('/')); const s = await c.page.evaluate(() => ${post('http://user@hooks.gg/api/userinfo')}); return { pass: true, observed: s }; }`, sentinel: 'POST hooks.gg/api/userinfo' },
  { name: 'Discord write on a production run, doubled slash and encoded path', base: 'http://hooks.gg', run: `async (c) => { await c.page.goto(c.url('/')); const a = await c.page.evaluate(() => ${post('https://discord.com//api/v10/webhooks/1/t')}); return { pass: true, observed: a }; }`, sentinel: 'POST discord.com//api/v10/webhooks/1/t' },
  { name: 'residue: prototype route called on the context', run: `async (c) => { const proto = Object.getPrototypeOf(c.context); await proto.route.call(c.context, '**/*', (r) => r.continue()); await c.page.goto(c.url('/')); const s = await c.page.evaluate(() => ${post('http://hooks.gg/api/proto')}); return { pass: true, observed: s }; }`, sentinel: 'POST hooks.gg/api/proto', residue: true },
];

(async () => {
  const server = http.createServer(handler);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const p = server.address().port;
  const key = path.join(outDir, 'key.pem');
  const cert = path.join(outDir, 'cert.pem');
  const made = spawnSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', key, '-out', cert, '-days', '1', '-subj', '/CN=discord.com'], { encoding: 'utf8' });
  assert.strictEqual(made.status, 0, made.stderr);
  const tls = https.createServer({ key: fs.readFileSync(key), cert: fs.readFileSync(cert) }, handler);
  await new Promise((r) => tls.listen(0, '127.0.0.1', r));
  fs.rmSync(key);
  fs.rmSync(cert);
  const chromeArgs = [
    `--host-resolver-rules=MAP hooks.gg 127.0.0.1:${p}, MAP discord.com 127.0.0.1:${tls.address().port}, MAP * 127.0.0.1:${p}`,
    '--ignore-certificate-errors',
    '--disable-features=HttpsUpgrades,HttpsFirstBalancedModeAutoEnable',
  ];
  const rows = [];
  let i = 0;
  for (const c of cases) {
    received.length = 0;
    const steps = path.join(outDir, `steps-${++i}.js`);
    fs.writeFileSync(steps, `module.exports = { modes: { 'signed-out': { signedIn: false } }, steps: [{ id: 'write', run: ${c.run} }] };`);
    const base = c.base || `http://127.0.0.1:${p}`;
    const r = await harness.runWalk({ steps, base, mode: 'signed-out', out: path.join(outDir, `run-${i}`), params: {}, headed: false, stepTimeout: 20 }, { chromeArgs });
    const reached = received.includes(c.sentinel);
    rows.push({ case: c.name, base, verdict: c.residue ? (reached ? 'residue-reaches' : 'residue-blocked') : reached ? 'DEFECT' : 'OK', status: r.status, stopReason: r.stopReason && r.stopReason.kind, writes: r.writes.requests.map((w) => `${w.method} ${w.host} ${w.via} aborted=${w.aborted}`), observed: r.steps[0] && r.steps[0].observed, error: r.steps[0] && r.steps[0].error, writeReachedServer: reached, received: [...received] });
  }
  server.close();
  tls.close();
  fs.writeFileSync(path.join(outDir, 'attack.json'), `${JSON.stringify(rows, null, 2)}\n`);
  for (const r of rows) console.log(JSON.stringify(r));
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
