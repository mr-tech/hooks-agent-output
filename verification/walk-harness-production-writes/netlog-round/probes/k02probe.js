'use strict';
const http = require('node:http'); const fs = require('node:fs'); const os = require('node:os'); const path = require('node:path');
const harness = require(path.join(process.argv[2], 'tools/walk-harness/walk-harness.js'));
const posts = [];
const srv = http.createServer((q, r) => { q.resume(); q.on('end', () => { if (q.method !== 'GET') posts.push(q.url); r.writeHead(200, { 'content-type': q.url.startsWith('/api/auth') ? 'application/json' : 'text/html' }); r.end(q.url.startsWith('/api/auth') ? '{"user":{"id":"7"}}' : '<p>x</p>'); }); });
srv.listen(0, '127.0.0.1', async () => {
  const port = srv.address().port; const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'k02-'));
  fs.writeFileSync(path.join(tmp, 'e.json'), JSON.stringify({ accounts: [], servers: [{ id: '1' }] }));
  const steps = path.join(tmp, 's.js');
  fs.writeFileSync(steps, `module.exports = { modes: { kept: { signedIn: true } }, steps: [{ id: 'p', run: async (c) => { const pages = c.context.pages(); const urls = pages.map((p) => p.url()); for (let i = 0; i < pages.length; i++) await pages[i].evaluate((u) => navigator.sendBeacon(u, 'x'), 'http://127.0.0.1:${port}/api/p' + i); await new Promise((r) => setTimeout(r, 1500)); return { pass: true, observed: urls }; } }] };`);
  const out = [];
  for (let run = 0; run < 3; run++) {
    posts.length = 0;
    const r = await harness.runWalk({ steps, base: `http://127.0.0.1:${port}`, mode: 'kept', out: path.join(tmp, 'o' + run), params: {}, headed: false, stepTimeout: 30 }, { estatePath: path.join(tmp, 'e.json'), profile: fs.mkdtempSync(path.join(tmp, 'prof-')) });
    out.push({ urls: r.steps[0].observed, counted: r.writes.requests.map((w) => new URL(w.url).pathname).sort(), delivered: [...posts].sort(), status: r.status, stop: r.stopReason && r.stopReason.kind, unseen: r.writes.unseen && r.writes.unseen.map((u) => new URL(u.url).pathname) });
  }
  console.log(JSON.stringify(out, null, 1)); srv.close(); fs.rmSync(tmp, { recursive: true, force: true });
});
