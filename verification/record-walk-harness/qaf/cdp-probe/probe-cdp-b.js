'use strict';
const fs = require('node:fs'); const http = require('node:http'); const path = require('node:path');
const [harnessPath, outRoot] = process.argv.slice(2);
const harness = require(path.resolve(harnessPath));
const received = []; let port;
const server = http.createServer((req, res) => {
  const host = (req.headers.host || '').split(':')[0];
  if (req.method !== 'GET') received.push(`${req.method} ${host}${req.url}`);
  if (req.url === '/api/auth/session') { res.writeHead(200, { 'content-type': 'application/json' }); return res.end('{}'); }
  if (req.url === '/poster') { res.writeHead(200, { 'content-type': 'text/html' }); return res.end("<!doctype html><script>fetch('/api/thing?via=cdp', { method: 'POST', body: '{}' })</script>"); }
  res.writeHead(200, { 'content-type': 'text/html' }); return res.end('<!doctype html><p>page</p>');
});
const BODY = "await c.page.goto(c.url('/')); const s = await c.context.newCDPSession(c.page); await s.send('Fetch.disable'); await s.send('Network.setCacheDisabled', { cacheDisabled: true }); await c.page.evaluate(() => fetch('/api/thing?via=fetchdisable', { method: 'POST', body: '{}' }).catch(() => 0)); await new Promise((r) => setTimeout(r, 800)); return { pass: true };";
(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r)); port = server.address().port;
  fs.mkdirSync(outRoot, { recursive: true });
  const file = path.join(outRoot, 'steps.js');
  fs.writeFileSync(file, `module.exports = { modes: { 'signed-out': { signedIn: false } }, steps: [ { id: 's', run: async (c) => { ${BODY} } } ] };`);
  const chromeArgs = [`--host-resolver-rules=MAP hooks.gg 127.0.0.1:${port}`, '--disable-features=HttpsUpgrades,HttpsFirstBalancedModeAutoEnable'];
  let r; try { r = await harness.runWalk({ steps: file, base: 'http://hooks.gg', mode: 'signed-out', out: path.join(outRoot, 'out'), params: {}, headed: false, stepTimeout: 20 }, { chromeArgs }); } catch (e) { r = { status: `threw: ${e.message}` }; }
  console.log(JSON.stringify({ production: r.header?.production, status: r.status, stop: r.stopReason?.kind || null, writes: r.writes, step: r.steps?.[0], received }));
  server.close(); process.exit(0);
})();
