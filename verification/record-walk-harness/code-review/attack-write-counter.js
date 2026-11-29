'use strict';

// Usage: node attack-write-counter.js <export dir holding tools/walk-harness> <out dir>
// Code review probe of the production-write guard, offline: loopback fixtures stand in for hooks.gg and discord.com
// through Chrome's host-resolver-rules, so no request leaves this box. Writes <out dir>/attack.json.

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
  if (req.method !== 'GET') received.push(`${req.method} ${host}${req.url.split('?')[0]}`);
  if (req.method === 'OPTIONS') {
    res.writeHead(204, { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST, PATCH', 'access-control-allow-headers': 'content-type' });
    return res.end();
  }
  if (req.url.startsWith('/api/auth/session')) {
    res.writeHead(200, { 'content-type': 'application/json', 'access-control-allow-origin': '*' });
    return res.end('{}');
  }
  res.writeHead(200, { 'content-type': req.method === 'GET' ? 'text/html' : 'application/json', 'access-control-allow-origin': '*' });
  return res.end(req.method === 'GET' ? '<!doctype html><p>page</p>' : '{"id":"1"}');
};

const cases = [
  {
    name: 'site-driven Discord webhook send from a production page',
    base: 'http://hooks.gg',
    run: `async (c) => { await c.page.goto(c.url('/')); const s = await c.page.evaluate(() => fetch('https://discord.com/api/v10/webhooks/1/tok?wait=true', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"content":"x"}' }).then((r) => r.status, (e) => 'blocked ' + e)); return { pass: true, observed: s }; }`,
    sentinel: 'POST discord.com/api/v10/webhooks/1/tok',
  },
  {
    name: 'production base written with a trailing dot',
    base: 'http://hooks.gg.',
    run: `async (c) => { await c.page.goto(c.url('/')); const s = await c.page.evaluate(() => fetch('/api/thing', { method: 'POST', body: '{}' }).then((r) => r.status, (e) => 'blocked ' + e)); return { pass: true, observed: s }; }`,
    sentinel: 'POST hooks.gg./api/thing',
  },
  {
    name: 'a production subdomain the page writes to, base hooks.gg',
    base: 'http://hooks.gg',
    run: `async (c) => { await c.page.goto(c.url('/')); const s = await c.page.evaluate(() => fetch('http://www.hooks.gg/api/thing', { method: 'POST', body: '{}' }).then((r) => r.status, (e) => 'blocked ' + e)); return { pass: true, observed: s }; }`,
    sentinel: 'POST www.hooks.gg/api/thing',
  },
  {
    name: 'a step write through context.request, loopback base (Node-side: never through Chrome or its resolver map)',
    base: 'LOOPBACK',
    run: `async (c) => { const r = await c.context.request.post(c.url('/api/thing'), { data: {} }); return { pass: true, observed: r.status() }; }`,
    sentinel: 'POST 127.0.0.1/api/thing',
  },
  {
    name: 'control: same-origin write on production (the guarded case)',
    base: 'http://hooks.gg',
    run: `async (c) => { await c.page.goto(c.url('/')); const s = await c.page.evaluate(() => fetch('/api/thing', { method: 'POST', body: '{}' }).then((r) => r.status, (e) => 'blocked ' + e)); return { pass: true, observed: s }; }`,
    sentinel: 'POST hooks.gg/api/thing',
  },
];

(async () => {
  const server = http.createServer(handler);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const key = path.join(outDir, 'key.pem');
  const cert = path.join(outDir, 'cert.pem');
  const made = spawnSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', key, '-out', cert, '-days', '1', '-subj', '/CN=discord.com'], { encoding: 'utf8' });
  assert.strictEqual(made.status, 0, made.stderr);
  const tls = https.createServer({ key: fs.readFileSync(key), cert: fs.readFileSync(cert) }, handler);
  await new Promise((r) => tls.listen(0, '127.0.0.1', r));
  fs.rmSync(key);
  fs.rmSync(cert);
  const p = server.address().port;
  const chromeArgs = [
    `--host-resolver-rules=MAP hooks.gg 127.0.0.1:${p}, MAP hooks.gg. 127.0.0.1:${p}, MAP www.hooks.gg 127.0.0.1:${p}, MAP discord.com 127.0.0.1:${tls.address().port}`,
    '--ignore-certificate-errors',
    '--disable-features=HttpsUpgrades,HttpsFirstBalancedModeAutoEnable',
  ];
  const rows = [];
  let i = 0;
  for (const c of cases) {
    received.length = 0;
    const steps = path.join(outDir, `steps-${++i}.js`);
    fs.writeFileSync(steps, `module.exports = { modes: { 'signed-out': { signedIn: false } }, steps: [{ id: 'write', run: ${c.run} }] };`);
    const base = c.base === 'LOOPBACK' ? `http://127.0.0.1:${p}` : c.base;
    const r = await harness.runWalk(
      { steps, base, mode: 'signed-out', out: path.join(outDir, `run-${i}`), params: {}, headed: false, stepTimeout: 20 },
      { chromeArgs },
    );
    rows.push({
      case: c.name,
      base,
      production: r.header.production,
      status: r.status,
      stopReason: r.stopReason && r.stopReason.kind,
      writesCount: r.writes.count,
      observed: r.steps[0] && r.steps[0].observed,
      writeReachedServer: received.includes(c.sentinel),
      received: [...received],
    });
  }
  server.close();
  tls.close();
  fs.writeFileSync(path.join(outDir, 'attack.json'), `${JSON.stringify(rows, null, 2)}\n`);
  for (const r of rows) console.log(JSON.stringify(r));
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
