'use strict';
// node unload.js <playwright-core dir> <variant: default|merged> <ctx: clean|persistent>
const http = require('node:http'); const fs = require('node:fs'); const os = require('node:os'); const path = require('node:path');
const pwDir = process.argv[2]; const variant = process.argv[3]; const ctxKind = process.argv[4];
const { chromium } = require(pwDir);
const bundle = fs.readFileSync(path.join(pwDir, 'lib', 'coreBundle.js'), 'utf8');
const m = /disabledFeatures = \[([\s\S]*?)\]\.filter\(Boolean\)/.exec(bundle);
const pwList = [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
let hits = [];
const srv = http.createServer((req, res) => {
  if (req.method !== 'GET') hits.push(`${req.method} ${req.url}`);
  if (req.url === '/shared.js') { res.writeHead(200, { 'content-type': 'text/javascript' }); return res.end("onconnect = (e) => { const p = e.ports[0]; p.onmessage = (m) => fetch(m.data, { method: 'POST', body: 'x', mode: 'no-cors' }); };"); }
  res.writeHead(200, { 'content-type': 'text/html', 'access-control-allow-origin': '*' }); res.end('<!doctype html><p>x</p>');
});
const forms = {
  'pagehide-beacon-close': async (c, b) => { const p = await c.newPage(); await p.goto(b + '/'); await p.evaluate((u) => addEventListener('pagehide', () => navigator.sendBeacon(u, 'x')), b + '/w'); await p.close({ runBeforeUnload: true }); },
  'pagehide-keepalive-close': async (c, b) => { const p = await c.newPage(); await p.goto(b + '/'); await p.evaluate((u) => addEventListener('pagehide', () => fetch(u, { method: 'POST', body: 'x', keepalive: true })), b + '/w'); await p.close({ runBeforeUnload: true }); },
  'pagehide-beacon-nav': async (c, b) => { const p = await c.newPage(); await p.goto(b + '/'); await p.evaluate((u) => addEventListener('pagehide', () => navigator.sendBeacon(u, 'x')), b + '/w'); await p.goto(b + '/next'); },
  'pagehide-beacon-close-noBU': async (c, b) => { const p = await c.newPage(); await p.goto(b + '/'); await p.evaluate((u) => addEventListener('pagehide', () => navigator.sendBeacon(u, 'x')), b + '/w'); await p.close(); },
  'shared-worker-fetch': async (c, b) => { const p = await c.newPage(); await p.goto(b + '/'); await p.evaluate((u) => { const w = new SharedWorker('/shared.js'); w.port.start(); w.port.postMessage(u); }, b + '/w'); },
  'plain-fetch-control': async (c, b) => { const p = await c.newPage(); await p.goto(b + '/'); await p.evaluate((u) => fetch(u, { method: 'POST', body: 'x' }).catch(() => {}), b + '/w'); },
};
(async () => {
  await new Promise((r) => srv.listen(0, '127.0.0.1', r)); const base = `http://127.0.0.1:${srv.address().port}`;
  const launch = { executablePath: '/usr/bin/google-chrome', headless: true };

  const rows = {};
  for (const [name, fn] of Object.entries(forms)) {
    hits = []; const routed = [];
    let browser = null, c;
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pp-'));
    if (ctxKind === 'persistent') c = await chromium.launchPersistentContext(dir, launch); else { browser = await chromium.launch(launch); c = await browser.newContext(); }
    const paused = [];
    const br = c.browser();
    let bs = null;
    if (variant === 'browser-fetch' || variant === 'both') {
      if (!br) throw new Error('context.browser() is null for ' + ctxKind);
      bs = await br.newBrowserCDPSession();
      bs.on('Fetch.requestPaused', async (e) => {
        if (e.request.method !== 'GET') { paused.push(e.request.method + ' ' + e.request.url.replace(base, '') + ' ' + (e.frameId ? 'frame' : 'noframe')); return bs.send('Fetch.failRequest', { requestId: e.requestId, errorReason: 'BlockedByClient' }).catch(() => {}); }
        return bs.send('Fetch.continueRequest', { requestId: e.requestId }).catch(() => {});
      });
      await bs.send('Fetch.enable', { patterns: [{ urlPattern: '*', requestStage: 'Request' }] });
    }
    if (variant !== 'browser-fetch') await c.route('**/*', async (r) => { if (r.request().method() !== 'GET') { routed.push(r.request().url().replace(base, '')); return r.abort('blockedbyclient'); } return r.fallback(); });
    let err = null; try { await fn(c, base); } catch (e) { err = e.message.split('\n')[0]; }
    await new Promise((r) => setTimeout(r, 1500));
    let cmd = null;
    try { if (bs) await bs.detach(); const pg = c.pages()[0] || await c.newPage(); const s = await c.newCDPSession(pg); cmd = (await s.send('Browser.getBrowserCommandLine')).arguments.filter((a) => a.startsWith('--disable-features')); } catch (e) { cmd = 'n/a ' + e.message.slice(0, 60); }
    await c.close(); if (browser) await browser.close(); fs.rmSync(dir, { recursive: true, force: true });
    rows[name] = { paused, routed: routed.length, delivered: hits.length, err, dfSwitches: Array.isArray(cmd) ? cmd.length : cmd, hasKA: Array.isArray(cmd) ? cmd.some((a) => a.includes('KeepAliveInBrowserMigration')) : null, hasPW: Array.isArray(cmd) ? cmd.some((a) => a.includes('AvoidCorsURLLoaderRestartOnRedirect')) : null };
  }
  console.log(JSON.stringify({ variant, ctxKind, pwListLen: pwList.length, rows }, null, 1));
  srv.close(); srv.closeAllConnections();
})().catch((e) => { console.error(e); process.exit(1); });
