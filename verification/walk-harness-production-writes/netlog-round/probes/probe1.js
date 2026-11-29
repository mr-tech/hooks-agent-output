'use strict';
const http = require('node:http');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { chromium } = require('/usr/local/bin/hooks/agent-output/tools/walk-harness/node_modules/playwright-core');
const got = [];
const srv = http.createServer((req, res) => {
  let n = 0; req.on('data', (d) => (n += d.length)); req.on('end', () => {
    got.push(`${req.method} ${req.headers.host}${req.url} ${n}`);
    if (req.url.startsWith('/r307')) { res.writeHead(307, { location: '/landed' }); return res.end(); }
    res.writeHead(200, { 'content-type': 'text/html', 'access-control-allow-origin': '*', 'access-control-allow-methods': '*', 'access-control-allow-headers': '*' }); res.end('<p>x</p>');
  });
});
(async () => {
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'probe1-'));
  const log = path.join(dir, 'net.json');
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: [
    `--host-resolver-rules=MAP discord.com ~NOTFOUND, MAP *.discord.com ~NOTFOUND, MAP discord.com. ~NOTFOUND, MAP *.discord.com. ~NOTFOUND, EXCLUDE cdn.discordapp.com, MAP site.test 127.0.0.1:${port}, MAP cdn.discordapp.com 127.0.0.1:${port}`,
    `--log-net-log=${log}`, '--net-log-capture-mode=Default'] });
  const ctx = await browser.newContext();
  const bt = await browser.newBrowserCDPSession();
  const paused = [];
  bt.on('Fetch.requestPaused', async ({ requestId, request }) => {
    const entries = request.postDataEntries || null;
    paused.push({ m: request.method, u: request.url, has: request.hasPostData, pd: request.postData ? request.postData.length : null, entries: entries && entries.map((e) => (e.bytes ? Buffer.from(e.bytes, 'base64').length : 'nobytes')) });
    if (request.url.includes('/fulfil')) return bt.send('Fetch.fulfillRequest', { requestId, responseCode: 200, responseHeaders: [{ name: 'access-control-allow-origin', value: '*' }], body: Buffer.from('ok').toString('base64') });
    bt.send('Fetch.continueRequest', { requestId }).catch(() => {});
  });
  await bt.send('Fetch.enable', { patterns: [{ urlPattern: '*', requestStage: 'Request' }] });
  const page = await ctx.newPage();
  await page.goto(`http://site.test/`);
  const out = await page.evaluate(async (port) => {
    const r = {};
    const t = async (k, f) => { try { r[k] = await f(); } catch (e) { r[k] = 'ERR ' + e.message; } };
    await t('json', () => fetch('/json', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"a":1}' }).then((x) => x.status));
    await t('big', () => fetch('/big', { method: 'POST', body: 'a'.repeat(3 * 1024 * 1024) }).then((x) => x.status));
    await t('multipart', () => { const d = new FormData(); d.append('file[0]', new File([new Uint8Array(70000).fill(7)], 'a.png')); d.append('payload_json', '{"content":"x"}'); return fetch('/multi', { method: 'POST', body: d }).then((x) => x.status); });
    await t('blob', () => fetch('/blob', { method: 'POST', body: new Blob(['hello blob']) }).then((x) => x.status));
    await t('beaconblob', () => navigator.sendBeacon('/beacon', new Blob(['bb'])));
    await t('preflight', () => fetch(`http://127.0.0.1:${port}/cors`, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: '{}' }).then((x) => x.status));
    await t('hop', () => fetch('/r307', { method: 'POST', body: 'h' }).then((x) => x.status));
    await t('fulfil', () => fetch('/fulfil', { method: 'POST', body: 'f' }).then((x) => x.status));
    await t('frag', () => fetch('/frag#hash', { method: 'POST', body: 'f' }).then((x) => x.status));
    await t('discordDNS', () => fetch('https://discord.com/api/x', { method: 'POST', body: 'x', mode: 'no-cors' }).then((x) => x.type));
    await t('discordDot', () => fetch('https://canary.discord.com./api/x', { method: 'POST', body: 'x', mode: 'no-cors' }).then((x) => x.type));
    await t('cdn', () => fetch('http://cdn.discordapp.com/c', { method: 'GET' }).then((x) => x.status));
    return r;
  }, port);
  await new Promise((r) => setTimeout(r, 500));
  await ctx.close(); await browser.close();
  const text = fs.readFileSync(log, 'utf8');
  let j; try { j = JSON.parse(text); } catch { j = JSON.parse(text.replace(/,?\s*$/, '') + ']}'); }
  const T = j.constants.logEventTypes; const ST = j.constants.logSourceType;
  const name = (id, m) => Object.keys(m).find((k) => m[k] === id);
  const jobs = j.events.filter((e) => e.type === T.URL_REQUEST_START_JOB).map((e) => ({ src: name(e.source.type, ST), phase: e.phase, p: e.params }));
  const cors = j.events.filter((e) => /CORS/.test(name(e.type, T))).map((e) => [name(e.type, T), e.source.id, e.params]).slice(0, 20);
  fs.writeFileSync(path.join(__dirname, 'probe1.out.json'), JSON.stringify({ out, paused, got, jobs: jobs.filter((x) => x.p && x.p.method !== 'GET'), allJobKeys: jobs[0] && Object.keys(jobs[0].p || {}), cors, tail: text.slice(-40), sizes: text.length }, null, 1));
  fs.rmSync(dir, { recursive: true, force: true });
  srv.close();
})().catch((e) => { fs.writeFileSync(path.join(__dirname, 'probe1.err'), String(e.stack)); process.exit(1); });
