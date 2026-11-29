'use strict';
const net = require('node:net');
const { chromium } = require('/usr/local/bin/hooks/agent-output/tools/walk-harness/node_modules/playwright-core');
const seen = [];
const proxy = net.createServer((s) => { s.once('data', (d) => { seen.push(String(d).split('\r\n')[0]); s.destroy(); }); });
(async () => {
  await new Promise((r) => proxy.listen(0, '127.0.0.1', r));
  const P = proxy.address().port;
  for (const noProxy of [false, true]) {
    seen.length = 0;
    const args = ['--host-resolver-rules=MAP discord.com ~NOTFOUND'];
    if (noProxy) args.push('--no-proxy-server');
    const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args, env: { ...process.env, https_proxy: `http://127.0.0.1:${P}`, HTTPS_PROXY: `http://127.0.0.1:${P}` } });
    const page = await (await browser.newContext()).newPage();
    const r = await page.goto('https://discord.com/x').then(() => 'loaded', (e) => e.message.split('\n')[0]);
    await browser.close();
    console.log(JSON.stringify({ noProxy, r, seen }));
  }
  proxy.close();
})().catch((e) => { console.log(e.stack); process.exit(1); });
