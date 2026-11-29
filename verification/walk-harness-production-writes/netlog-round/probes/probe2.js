'use strict';
const https = require('node:https'); const fs = require('node:fs'); const os = require('node:os'); const path = require('node:path');
const { chromium } = require('/usr/local/bin/hooks/agent-output/tools/walk-harness/node_modules/playwright-core');
const got = [];
const srv = https.createServer({ key: fs.readFileSync('k.pem'), cert: fs.readFileSync('c.pem') }, (req, res) => {
  got.push(`${req.method} ${req.url} @${Date.now() - t0}`);
  const h = { 'content-type': 'text/html', 'report-to': JSON.stringify({ group: 'default', max_age: 3600, endpoints: [{ url: 'https://nel.test/report' }] }), nel: JSON.stringify({ report_to: 'default', max_age: 3600, success_fraction: 1.0, failure_fraction: 1.0 }) };
  res.writeHead(req.url === '/missing' ? 404 : 200, h); res.end('<p>x</p>');
});
let t0;
(async () => {
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port;
  for (const mode of process.argv.slice(2)) {
    got.length = 0; t0 = Date.now();
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'probe2-'));
    const args = [`--host-resolver-rules=MAP nel.test 127.0.0.1:${port}`, `--log-net-log=${dir}/n.json`, '--net-log-capture-mode=Default'];
    if (mode === 'spki') args.push(`--ignore-certificate-errors-spki-list=${process.env.SPKI}`); else args.push('--ignore-certificate-errors');
    const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args });
    const ctx = await browser.newContext(); const bt = await browser.newBrowserCDPSession();
    const paused = [];
    bt.on('Fetch.requestPaused', ({ requestId, request }) => { paused.push(`${request.method} ${request.url}`); bt.send('Fetch.continueRequest', { requestId }).catch(() => {}); });
    await bt.send('Fetch.enable', { patterns: [{ urlPattern: '*', requestStage: 'Request' }] });
    const page = await ctx.newPage();
    await page.goto('https://nel.test/');
    await page.evaluate(() => fetch('/missing').catch(() => {}));
    for (let i = 0; i < 100 && !got.some((g) => g.startsWith('POST /report')); i++) await new Promise((r) => setTimeout(r, 100));
    await ctx.close(); await browser.close();
    const text = fs.readFileSync(`${dir}/n.json`, 'utf8'); let j; try { j = JSON.parse(text); } catch { j = JSON.parse(text.replace(/,?\s*$/, '') + ']}'); }
    const T = j.constants.logEventTypes;
    const jobs = j.events.filter((e) => e.type === T.URL_REQUEST_START_JOB && e.params && e.params.method !== 'GET').map((e) => `${e.params.method} ${e.params.url}`);
    console.log(mode, JSON.stringify({ got, paused: paused.filter((p) => !p.startsWith('GET')), jobs }));
    fs.rmSync(dir, { recursive: true, force: true });
  }
  srv.close();
})().catch((e) => { console.log(e.stack); process.exit(1); });
