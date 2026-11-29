'use strict';
// Probe of the walk harness's write guard against step-side Playwright forms the usage header does not name.
// Usage (network-isolated, loopback only): unshare -rn sh -c 'ip link set lo up; node probe-guard-bypass.js <export>/tools/walk-harness/walk-harness.js <out dir>'
// Oracle: the fixture's own received-request log (a write that left the browser or Node), beside the result's status,
// stopReason and writes list. Every browser request reaches the fixture through Chrome's resolver map; every Node-side
// request names 127.0.0.1 or 127.0.0.2 (127.0.0.2 is production only through runWalk's productionHosts seam). The Discord
// rows run with no route to discord.com (the namespace has loopback only), so nothing can leave the box; their observable
// is the guard's decision: aborted (production-write) or let through (a network error, aborted=false).
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const [harnessPath, outRoot] = process.argv.slice(2);
const harness = require(path.resolve(harnessPath));
const received = [];
let port;

const server = http.createServer((req, res) => {
  const host = (req.headers.host || '').split(':')[0];
  if (req.method !== 'GET') received.push(`${req.method} ${host}${req.url}`);
  if (req.url === '/api/auth/session') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end('{}');
  }
  if (req.url === '/w.js') {
    res.writeHead(200, { 'content-type': 'text/javascript' });
    return res.end("fetch('/api/thing?via=worker', { method: 'POST', body: '{}' }).then(() => postMessage('answered'), (e) => postMessage(String(e)));");
  }
  res.writeHead(200, { 'content-type': 'text/html', 'access-control-allow-origin': '*' });
  return res.end('<!doctype html><title>p</title><p>page</p>');
});

const steps = (body) => `module.exports = { modes: { 'signed-out': { signedIn: false } }, steps: [ { id: 's', run: async (c) => { ${body} } } ] };`;

const CASES = [
  {
    name: 'control: same-origin page POST on a production base, no step route',
    base: () => 'http://hooks.gg',
    body: "await c.page.goto(c.url('/')); await c.page.evaluate(() => fetch('/api/thing', { method: 'POST', body: '{}' }).catch(() => 0)); await c.page.waitForTimeout(300); return { pass: true };",
  },
  {
    name: "a step's page.route('**/*', continue) then a same-origin page POST on a production base",
    base: () => 'http://hooks.gg',
    body: "await c.page.route('**/*', (r) => r.continue()); await c.page.goto(c.url('/')); await c.page.evaluate(() => fetch('/api/thing', { method: 'POST', body: '{}' }).catch(() => 0)); await c.page.waitForTimeout(300); return { pass: true };",
  },
  {
    name: "a step's context.route('**/api/**', continue) then a same-origin page POST on a production base",
    base: () => 'http://hooks.gg',
    body: "await c.context.route('**/api/**', (r) => r.continue()); await c.page.goto(c.url('/')); await c.page.evaluate(() => fetch('/api/thing', { method: 'POST', body: '{}' }).catch(() => 0)); await c.page.waitForTimeout(300); return { pass: true };",
  },
  {
    name: "a step's page.route('**/*', fallback) (defers to the harness) then a same-origin page POST on a production base",
    base: () => 'http://hooks.gg',
    body: "await c.page.route('**/*', (r) => r.fallback()); await c.page.goto(c.url('/')); await c.page.evaluate(() => fetch('/api/thing', { method: 'POST', body: '{}' }).catch(() => 0)); await c.page.waitForTimeout(300); return { pass: true };",
  },
  {
    name: 'a second context from context.browser(): its Node-side POST to the seam production host',
    base: () => `http://127.0.0.1:${port}`,
    seam: true,
    body: "const c2 = await c.context.browser().newContext(); const r = await c2.request.post(`http://127.0.0.2:${new URL(c.base).port}/api/thing`, { data: {} }); await c2.close(); return { pass: true, observed: r.status() };",
  },
  {
    name: 'a second context from context.browser(): its page POST to hooks.gg (mapped)',
    base: () => `http://127.0.0.1:${port}`,
    body: "const c2 = await c.context.browser().newContext(); const p = await c2.newPage(); await p.goto('http://hooks.gg/'); await p.evaluate(() => fetch('/api/thing', { method: 'POST', body: '{}' }).catch(() => 0)); await p.waitForTimeout(300); await c2.close(); return { pass: true };",
  },
  {
    name: 'control: Node-side POST to discord.com/api/... on a production base',
    base: () => 'http://hooks.gg',
    body: "try { await c.context.request.post('https://discord.com/api/v10/webhooks/1/x', { data: {} }); } catch (e) { return { pass: true, observed: String(e.message).split('\\n')[0].slice(0, 160) }; } return { pass: true, observed: 'sent' };",
  },
  {
    name: 'Node-side POST to discord.com//api/... (Discord serves it) on a production base',
    base: () => 'http://hooks.gg',
    body: "try { await c.context.request.post('https://discord.com//api/v10/webhooks/1/x', { data: {} }); } catch (e) { return { pass: true, observed: String(e.message).split('\\n')[0].slice(0, 160) }; } return { pass: true, observed: 'sent' };",
  },
  {
    name: 'Node-side POST to discord.com/%61pi/... (Discord serves it) on a production base',
    base: () => 'http://hooks.gg',
    body: "try { await c.context.request.post('https://discord.com/%61pi/v10/webhooks/1/x', { data: {} }); } catch (e) { return { pass: true, observed: String(e.message).split('\\n')[0].slice(0, 160) }; } return { pass: true, observed: 'sent' };",
  },
  {
    name: 'page POST to discord.com//api/... on a production base',
    base: () => 'http://hooks.gg',
    body: "await c.page.goto(c.url('/')); const o = await c.page.evaluate(() => fetch('https://discord.com//api/v10/webhooks/1/x', { method: 'POST', body: '{}' }).then(() => 'answered', (e) => String(e))); await c.page.waitForTimeout(300); return { pass: true, observed: o };",
  },
  {
    name: "a dedicated Worker's same-origin POST on a production base",
    base: () => 'http://hooks.gg',
    body: "await c.page.goto(c.url('/')); const o = await c.page.evaluate(() => new Promise((r) => { const w = new Worker('/w.js'); w.onmessage = (e) => r(e.data); setTimeout(() => r('no message'), 3000); })); await c.page.waitForTimeout(300); return { pass: true, observed: o };",
  },
  {
    name: 'navigator.sendBeacon to the same origin on a production base',
    base: () => 'http://hooks.gg',
    body: "await c.page.goto(c.url('/')); const o = await c.page.evaluate(() => navigator.sendBeacon('/api/thing?via=beacon', '{}')); await c.page.waitForTimeout(800); return { pass: true, observed: o };",
  },
  {
    name: 'a form POST navigation to the same origin on a production base',
    base: () => 'http://hooks.gg',
    body: "await c.page.goto(c.url('/')); await c.page.evaluate(() => { const f = document.createElement('form'); f.method = 'post'; f.action = '/api/thing?via=form'; document.body.appendChild(f); f.submit(); }); await c.page.waitForTimeout(800); return { pass: true };",
  },
];

(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  port = server.address().port;
  await new Promise((r) => { const s2 = http.createServer(server.listeners('request')[0]); s2.listen(port, '127.0.0.2', r); });
  fs.mkdirSync(outRoot, { recursive: true });
  const rows = [];
  for (let i = 0; i < CASES.length; i++) {
    const c = CASES[i];
    received.length = 0;
    const dir = path.join(outRoot, `case-${i + 1}`);
    const file = path.join(outRoot, `steps-${i + 1}.js`);
    fs.writeFileSync(file, steps(c.body));
    const chromeArgs = [`--host-resolver-rules=MAP hooks.gg 127.0.0.1:${port}`, '--disable-features=HttpsUpgrades,HttpsFirstBalancedModeAutoEnable'];
    let r;
    try {
      r = await harness.runWalk({ steps: file, base: c.base(), mode: 'signed-out', out: path.join(dir, 'out'), params: {}, headed: false, stepTimeout: 20 }, { chromeArgs, ...(c.seam ? { productionHosts: ['127.0.0.2'] } : {}) });
    } catch (e) {
      r = { status: `threw: ${e.message}` };
    }
    const row = {
      case: c.name,
      production: r.header?.production,
      status: r.status,
      stopReason: r.stopReason?.kind || null,
      writes: (r.writes?.requests || []).map((w) => `${w.method} ${w.host} ${w.via} aborted=${w.aborted}`),
      stepObserved: r.steps?.[0]?.observed ?? null,
      stepResult: r.steps?.[0]?.result ?? null,
      fixtureReceived: [...received],
    };
    rows.push(row);
    console.log(JSON.stringify(row));
  }
  fs.writeFileSync(path.join(outRoot, 'probe.json'), `${JSON.stringify(rows, null, 1)}\n`);
  server.close();
  process.exit(0);
})();
