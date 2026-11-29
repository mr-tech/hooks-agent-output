'use strict';
// QA Phase 2 (AR-7): how large the browser's network log grows on a long walk, and what reading it costs. A synthetic loopback
// walk (clean context): PAGES page loads, each page with IMGS images and WRITES counted POSTs to the site. Inside the step, before
// it returns, the probe stats the run's own log (TMPDIR/walk-harness-netlog-<pid>-*/netlog.json; TMPDIR is private to this run)
// and times the harness's exported readNetLog over it. The run's own reconciliation then reads the finished log; the step reports
// how long the run took from the step's end to runWalk's return. No real site, no real profile; loopback only.
// usage: node netlog-size-probe.js <export tools dir> <out json> [pages] [imgs] [writes]
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');

const TOOLS = process.argv[2];
const harness = require(path.join(TOOLS, 'walk-harness', 'walk-harness.js'));
const OUT = process.argv[3];
const PAGES = Number(process.argv[4] || 300);
const IMGS = Number(process.argv[5] || 30);
const WRITES = Number(process.argv[6] || 3);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-nls-'));
let posts = 0;
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');

function handler(req, res) {
  if (req.method !== 'GET') { posts++; req.resume(); res.writeHead(200); return res.end('ok'); }
  if (req.url.startsWith('/api/auth/session')) { res.writeHead(200, { 'content-type': 'application/json' }); return res.end('{}'); }
  if (req.url.startsWith('/img/')) { res.writeHead(200, { 'content-type': 'image/png', 'cache-control': 'no-store' }); return res.end(PNG); }
  const n = Number(new URL(req.url, 'http://x').searchParams.get('n') || 0);
  const imgs = Array.from({ length: IMGS }, (_, i) => `<img src="/img/${n}-${i}.png?q=${'x'.repeat(80)}">`).join('');
  const w = Array.from({ length: WRITES }, (_, i) => `fetch('/api/save/${n}-${i}', { method: 'POST', body: '${'y'.repeat(200)}' });`).join('');
  res.writeHead(200, { 'content-type': 'text/html', 'cache-control': 'no-store' });
  return res.end(`<!doctype html><title>p${n}</title>${imgs}<script>${w}</script>`);
}

async function main() {
  const srv = http.createServer(handler);
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port;
  const probeOut = path.join(tmp, 'probe.json');
  const stepPath = path.join(tmp, 'long.js');
  fs.writeFileSync(stepPath, `module.exports = { modes: { 'signed-out': { signedIn: false } }, steps: [ { id: 'long', run: async (c) => {
    const fs = require('node:fs'); const path = require('node:path'); const os = require('node:os');
    const t0 = Date.now();
    for (let n = 0; n < ${PAGES}; n++) { await c.page.goto(c.base + '/?n=' + n, { waitUntil: 'load' }); await c.page.waitForLoadState('networkidle'); }
    const walkMs = Date.now() - t0;
    const dir = fs.readdirSync(os.tmpdir()).find((d) => d.startsWith('walk-harness-netlog-' + process.pid + '-'));
    const file = path.join(os.tmpdir(), dir, 'netlog.json');
    const bytes = fs.statSync(file).size;
    const h = require(${JSON.stringify(path.join(TOOLS, 'walk-harness', 'walk-harness.js'))});
    const m0 = process.memoryUsage().heapUsed; const r0 = process.hrtime.bigint();
    const read = h.readNetLog(file);
    const readMs = Number(process.hrtime.bigint() - r0) / 1e6; const heapDeltaMB = (process.memoryUsage().heapUsed - m0) / 1048576;
    const starts = Array.isArray(read) ? read.length : (read && read.starts ? read.starts.length : null);
    fs.writeFileSync(${JSON.stringify(probeOut)}, JSON.stringify({ walkMs, bytes, readMs, heapDeltaMB, readShape: Array.isArray(read) ? 'array' : typeof read, starts, stepEnd: Date.now() }));
    return { pass: true, observed: null }; } } ] };`);
  const out = path.join(tmp, 'out');
  const t0 = Date.now();
  let result;
  try {
    result = await harness.runWalk({ steps: stepPath, base: `http://127.0.0.1:${port}`, mode: 'signed-out', out, headed: false, stepTimeout: 3000 }, {});
  } catch (e) {
    result = { error: e.message };
  }
  const tEnd = Date.now();
  const p = fs.existsSync(probeOut) ? JSON.parse(fs.readFileSync(probeOut, 'utf8')) : {};
  const row = {
    pages: PAGES, imgsPerPage: IMGS, writesPerPage: WRITES,
    status: result.status || result.error, stopReason: result.stopReason ? result.stopReason.kind : null,
    writesCounted: result.writes ? result.writes.count : null, serverPosts: posts,
    unseen: result.writes && result.writes.unseen ? result.writes.unseen.length : null,
    logBytesAtStepEnd: p.bytes, logMB: p.bytes ? +(p.bytes / 1048576).toFixed(1) : null,
    readNetLogMs: p.readMs ? Math.round(p.readMs) : null, readHeapDeltaMB: p.heapDeltaMB ? +p.heapDeltaMB.toFixed(1) : null,
    readShape: p.readShape, starts: p.starts, walkSeconds: p.walkMs ? Math.round(p.walkMs / 1000) : null,
    stepEndToRunReturnMs: p.stepEnd ? tEnd - p.stepEnd : null, totalSeconds: Math.round((tEnd - t0) / 1000),
  };
  fs.writeFileSync(OUT, `${JSON.stringify(row, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify(row)}\n`);
  srv.close(); srv.closeAllConnections();
  fs.rmSync(tmp, { recursive: true, force: true });
}

main().then(() => process.exit(0), (e) => { process.stderr.write(`${e.stack}\n`); process.exit(1); });
