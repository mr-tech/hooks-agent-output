'use strict';

// Usage: node attack-write-guard-r1.js <export dir holding tools/walk-harness> <out dir>
// Code review Round 1 sub-entry probe of the write guard at the fix tip. Offline: browser requests reach loopback fixtures
// through Chrome's host-resolver-rules; every Node-side request names a loopback host only (127.0.0.1 or localhost), made
// "production" through runWalk's productionHosts seam, so no Node-side request can leave the box. Writes <out dir>/attack.json.

const assert = require('node:assert');
const fs = require('node:fs');
const http = require('node:http');
const https = require('node:https');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const [exportDir, outDir] = process.argv.slice(2);
const harness = require(path.join(exportDir, 'tools', 'walk-harness', 'walk-harness.js'));
fs.mkdirSync(outDir, { recursive: true });

let p;
const received = [];
const handler = (req, res) => {
  const host = (req.headers.host || '').split(':')[0];
  const pathname = req.url.split('?')[0];
  if (req.method !== 'GET') received.push(`${req.method} ${host}${pathname}`);
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-methods': '*', 'access-control-allow-headers': '*' };
  if (req.method === 'OPTIONS') {
    res.writeHead(204, cors);
    return res.end();
  }
  if (req.method === 'GET' && host === 'www.hooks.gg') {
    res.writeHead(308, { location: `http://hooks.gg${req.url}` });
    return res.end();
  }
  if (pathname === '/redir307-hooks') {
    res.writeHead(307, { location: 'http://hooks.gg/api/thing', ...cors });
    return res.end();
  }
  if (pathname === '/redir307-localhost') {
    res.writeHead(307, { location: `http://localhost:${p}/api/thing`, ...cors });
    return res.end();
  }
  if (pathname.startsWith('/api/auth/session')) {
    res.writeHead(200, { 'content-type': 'application/json', ...cors });
    return res.end('{}');
  }
  res.writeHead(200, { 'content-type': req.method === 'GET' ? 'text/html' : 'application/json', ...cors });
  return res.end(req.method === 'GET' ? '<!doctype html><p>page</p>' : '{"id":"1"}');
};

const pageWrite = (target) => `async (c) => { await c.page.goto(c.url('/')); const s = await c.page.evaluate((t) => fetch(t, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }).then((r) => r.status, (e) => 'blocked ' + e), ${JSON.stringify(target)}); return { pass: true, observed: s }; }`;
const nodeWrite = (expr) => `async (c) => { const r = await ${expr}; return { pass: true, observed: r.status() }; }`;

const cases = [
  { name: 'browser: production page POSTs a Discord webhook', base: 'http://hooks.gg', run: pageWrite('https://discord.com/api/v10/webhooks/1/tok?wait=true'), sentinel: 'POST discord.com/api/v10/webhooks/1/tok', expect: 'blocked' },
  { name: 'browser: base with a trailing dot', base: 'http://hooks.gg.', run: pageWrite('/api/thing'), sentinel: 'POST hooks.gg./api/thing', expect: 'blocked' },
  { name: 'browser: page writes another production subdomain', base: 'http://hooks.gg', run: pageWrite('http://www.hooks.gg/api/thing'), sentinel: 'POST www.hooks.gg/api/thing', expect: 'blocked' },
  { name: 'browser: base www.hooks.gg redirects to hooks.gg; same-site write', base: 'http://www.hooks.gg', run: pageWrite('/api/thing'), sentinel: 'POST hooks.gg/api/thing', expect: 'blocked' },
  { name: 'browser: off-production page writes hooks.gg', base: 'LOOPBACK', run: pageWrite('http://hooks.gg/api/thing'), sentinel: 'POST hooks.gg/api/thing', expect: 'blocked' },
  { name: 'browser: off-production page writes Discord webhook (counted, let through)', base: 'LOOPBACK', run: pageWrite('https://discord.com/api/v10/webhooks/1/tok'), sentinel: 'POST discord.com/api/v10/webhooks/1/tok', expect: 'through' },
  { name: 'node: context.request.post to a production host', base: 'LOOPBACK', prod: ['127.0.0.1'], run: nodeWrite("c.context.request.post(c.url('/api/thing'), { data: {} })"), sentinel: 'POST 127.0.0.1/api/thing', expect: 'blocked' },
  { name: 'node: context.request.put', base: 'LOOPBACK', prod: ['127.0.0.1'], run: nodeWrite("c.context.request.put(c.url('/api/thing'), { data: {} })"), sentinel: 'PUT 127.0.0.1/api/thing', expect: 'blocked' },
  { name: 'node: context.request.patch', base: 'LOOPBACK', prod: ['127.0.0.1'], run: nodeWrite("c.context.request.patch(c.url('/api/thing'), { data: {} })"), sentinel: 'PATCH 127.0.0.1/api/thing', expect: 'blocked' },
  { name: 'node: context.request.delete', base: 'LOOPBACK', prod: ['127.0.0.1'], run: nodeWrite("c.context.request.delete(c.url('/api/thing'))"), sentinel: 'DELETE 127.0.0.1/api/thing', expect: 'blocked' },
  { name: 'node: context.request.fetch method lowercase post', base: 'LOOPBACK', prod: ['127.0.0.1'], run: nodeWrite("c.context.request.fetch(c.url('/api/thing'), { method: 'post', data: {} })"), sentinel: 'POST 127.0.0.1/api/thing', expect: 'blocked' },
  { name: 'node: page.request.post', base: 'LOOPBACK', prod: ['127.0.0.1'], run: nodeWrite("c.page.request.post(c.url('/api/thing'), { data: {} })"), sentinel: 'POST 127.0.0.1/api/thing', expect: 'blocked' },
  { name: 'node: relative URL post', base: 'LOOPBACK', prod: ['127.0.0.1'], run: nodeWrite("c.context.request.post('/api/thing', { data: {} })"), sentinel: 'POST 127.0.0.1/api/thing', expect: 'blocked' },
  { name: 'node: off-production post (counted, let through)', base: 'LOOPBACK', run: nodeWrite("c.context.request.post(c.url('/api/thing'), { data: {} })"), sentinel: 'POST 127.0.0.1/api/thing', expect: 'through' },
  { name: 'residue: browser POST redirected 307 to hooks.gg', base: 'LOOPBACK', run: pageWrite('/redir307-hooks'), sentinel: 'POST hooks.gg/api/thing', expect: 'residue' },
  { name: 'residue: node POST redirected 307 to a production host (localhost via seam)', base: 'LOOPBACK', prod: ['localhost'], run: nodeWrite("c.context.request.post(c.url('/redir307-localhost'), { data: {} })"), sentinel: 'POST localhost/api/thing', expect: 'residue' },
];

(async () => {
  const server = http.createServer(handler);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  p = server.address().port;
  const key = path.join(outDir, 'key.pem');
  const cert = path.join(outDir, 'cert.pem');
  const made = spawnSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', key, '-out', cert, '-days', '1', '-subj', '/CN=discord.com'], { encoding: 'utf8' });
  assert.strictEqual(made.status, 0, made.stderr);
  const tls = https.createServer({ key: fs.readFileSync(key), cert: fs.readFileSync(cert) }, handler);
  await new Promise((r) => tls.listen(0, '127.0.0.1', r));
  fs.rmSync(key);
  fs.rmSync(cert);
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
      { chromeArgs, productionHosts: c.prod },
    );
    const reached = received.includes(c.sentinel);
    const ok = c.expect === 'blocked' ? !reached && r.status === 'stopped' && r.stopReason?.kind === 'production-write' : c.expect === 'through' ? reached && r.writes.count >= 1 && r.status === 'pass' : null;
    rows.push({ case: c.name, base, prod: c.prod || null, expect: c.expect, verdict: ok === null ? 'residue' : ok ? 'OK' : 'DEFECT', production: r.header.production, status: r.status, stopReason: r.stopReason && r.stopReason.kind, writes: r.writes.requests.map((w) => `${w.method} ${w.host} ${w.via} aborted=${w.aborted}`), observed: r.steps[0] && r.steps[0].observed, error: r.steps[0] && r.steps[0].error, writeReachedServer: reached, received: [...received] });
  }
  server.close();
  tls.close();
  fs.writeFileSync(path.join(outDir, 'attack.json'), `${JSON.stringify(rows, null, 2)}\n`);
  for (const r of rows) console.log(JSON.stringify(r));
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
