'use strict';
// QA Phase 2 (qa-walk-harness-production-writes): a kept-mode walk on the REAL kept profile (test account 1's, from the real
// test-estate.json) against a loopback base, with no step write. Settles the code review's Round 2 Assumption Not Checked: does
// Chrome on a real profile send non-GETs of its own that the reconciliation counts unseen (a false `unseen-write` stop)?
// The step loads two loopback pages and idles HOLD_S seconds. Nothing signs out; nothing is typed; no Discord page is opened.
// Output: method, host and path (no query) of each unseen entry, the run's status and stop kind; the harness's own out dir is
// written to a private temp dir and removed. usage: node kept-profile-probe.js <export tools dir> <out json> [hold seconds]
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');

const harness = require(path.join(process.argv[2], 'walk-harness', 'walk-harness.js'));
const OUT = process.argv[3];
const HOLD_S = Number(process.argv[4] || 45);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'qa-kept-'));
const hits = [];

function handler(req, res) {
  if (req.method !== 'GET') hits.push(`${req.method} ${req.url.split('?')[0]}`);
  if (req.url.startsWith('/api/auth/session')) {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end('{}');
  }
  res.writeHead(200, { 'content-type': 'text/html' });
  return res.end('<!doctype html><title>qa idle</title><p>idle page</p>');
}

// Positive control (argv[5] === 'nel-control'): the same run, whose step first loads an https loopback page on the fake host
// nelsite.example carrying a Network Error Logging policy (max_age 60 s, so the policy the real profile stores expires within a
// minute), fetches a missing path, and waits; Chrome's report upload to /report is a write the interception never sees, so the
// reconciliation must list it in writes.unseen and stop the run `unseen-write`. It shows the log is produced, read and matched on
// the real profile, so the idle run's zero is not an inert check.
const CONTROL = process.argv[5] === 'nel-control';
const MODE = process.env.QA_MODE || 'kept'; // kept | second-account
const tlsHits = [];
function tlsHandler(req, res) {
  const url = new URL(req.url, 'https://x');
  if (req.method !== 'GET') tlsHits.push(`${req.method} ${url.pathname}`);
  if (url.pathname === '/nel-page') {
    const ep = url.searchParams.get('ep');
    res.writeHead(200, { 'content-type': 'text/html', 'report-to': JSON.stringify({ group: 'default', max_age: 60, endpoints: [{ url: ep }] }), nel: JSON.stringify({ report_to: 'default', max_age: 60, success_fraction: 1.0, failure_fraction: 1.0 }) });
    return res.end('<!doctype html><p>nel</p>');
  }
  if (url.pathname === '/missing') { res.writeHead(404); return res.end('no'); }
  res.writeHead(200, { 'content-type': 'text/plain' });
  return res.end('ok');
}

async function main() {
  const srv = http.createServer(handler);
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port;
  const internal = {};
  let pre = '';
  let tls = null;
  if (CONTROL) {
    const https = require('node:https');
    const { spawnSync } = require('node:child_process');
    const key = path.join(tmp, 'k.pem');
    const cert = path.join(tmp, 'c.pem');
    const made = spawnSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', key, '-out', cert, '-days', '1', '-subj', '/CN=nelsite.example', '-addext', 'subjectAltName=DNS:nelsite.example'], { encoding: 'utf8' });
    if (made.status !== 0) throw new Error(made.stderr);
    const spki = spawnSync('sh', ['-c', `openssl x509 -in '${cert}' -pubkey -noout | openssl pkey -pubin -outform der | openssl dgst -sha256 -binary | base64`], { encoding: 'utf8' }).stdout.trim();
    tls = https.createServer({ key: fs.readFileSync(key), cert: fs.readFileSync(cert), ALPNProtocols: ['http/1.1'] }, tlsHandler);
    await new Promise((r) => tls.listen(0, '127.0.0.1', r));
    const tp = tls.address().port;
    internal.chromeArgs = ['--host-resolver-rules=MAP nelsite.example 127.0.0.1', `--ignore-certificate-errors-spki-list=${spki}`];
    pre = `await c.page.goto('https://nelsite.example:${tp}/nel-page?ep=' + encodeURIComponent('https://nelsite.example:${tp}/report'));
    await c.page.evaluate(() => fetch('/missing').catch(() => {})); await new Promise((r) => setTimeout(r, 4000));`;
  }
  // 'refuse-halt' (held-profile read, fixer's found-on-the-way item 4): the step's page POSTs to a Discord webhook URL with a
  // made-up token; run only network-isolated, so the guild read fails, the write is refused and the run halts mid-step.
  if (process.argv[5] === 'refuse-halt') {
    pre = `await c.page.goto(c.base + '/'); await c.page.evaluate(() => fetch('https://discord.com/api/webhooks/2/qa-made-up', { method: 'POST', body: 'x', mode: 'no-cors' }).catch(() => {})); await new Promise((r) => setTimeout(r, 3000));`;
  }
  const stepPath = path.join(tmp, 'idle.js');
  fs.writeFileSync(stepPath, `module.exports = { modes: { ${MODE === 'kept' ? 'kept' : "'second-account'"}: { signedIn: false } }, steps: [ { id: 'idle', run: async (c) => { ${pre}
    await c.page.goto(c.base + '/'); await new Promise((r) => setTimeout(r, ${HOLD_S * 500}));
    await c.page.goto(c.base + '/next'); await new Promise((r) => setTimeout(r, ${HOLD_S * 500}));
    return { pass: true, observed: null }; } } ] };`);
  const out = path.join(tmp, 'out');
  const t0 = Date.now();
  let result;
  try {
    result = await harness.runWalk({ steps: stepPath, base: `http://127.0.0.1:${port}`, mode: MODE, out, headed: true, stepTimeout: HOLD_S + 60 }, internal);
  } catch (e) {
    result = { error: e.message };
  }
  const strip = (u) => { try { const x = new URL(u); return `${x.host}${x.pathname}`; } catch { return '(unparsed)'; } };
  const row = {
    status: result.status || result.error,
    stopReason: result.stopReason ? result.stopReason.kind : null,
    stopDetailHead: result.stopReason ? String(result.stopReason.detail).slice(0, 200).replace(/\?[^ ]*/g, '?…') : null,
    writesCounted: result.writes ? result.writes.count : null,
    unseen: result.writes && result.writes.unseen ? result.writes.unseen.map((u) => `${u.method} ${strip(u.url)}`) : null,
    baseServerWrites: hits,
    controlTlsWrites: tlsHits,
    profileAccount: result.header ? result.header.account || null : null,
    signIn: result.header && result.header.signIn ? result.header.signIn.state : null,
    seconds: Math.round((Date.now() - t0) / 1000),
  };
  fs.writeFileSync(OUT, `${JSON.stringify(row, null, 2)}\n`);
  process.stdout.write(`${JSON.stringify(row)}\n`);
  srv.close();
  srv.closeAllConnections();
  if (tls) { tls.close(); tls.closeAllConnections(); }
  fs.rmSync(tmp, { recursive: true, force: true });
}

main().then(() => process.exit(0), (e) => { process.stderr.write(`${e.stack}\n`); process.exit(1); });
