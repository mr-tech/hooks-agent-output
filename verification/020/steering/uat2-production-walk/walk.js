const { chromium } = require('/home/dev/.cache/qa-083-harness/node_modules/playwright');
const base = process.argv[2], run = process.argv[3];
(async () => {
  const b = await chromium.launch({ headless: true });
  const ctx = await b.newContext();
  const page = await ctx.newPage();
  const t0 = Date.now(); let step = 'init';
  const mark = (s) => { step = s; console.log(`[${Date.now()-t0}ms] ${s}`); };
  const errs = [];
  page.on('pageerror', (e) => { errs.push({ step, msg: e.message.slice(0,200), stack: (e.stack||'').split('\n').slice(0,6).join('\n') }); console.log(`[${Date.now()-t0}ms] PAGEERROR @${step}: ${e.message.slice(0,200)}`); });
  await page.goto(`${base}/message/m/new`, { waitUntil: 'domcontentloaded' });
  mark('goto done url=' + page.url());
  await page.locator('button.w-full', { hasText: 'Welcome to' }).first().click({ timeout: 20000 });
  const ed = page.locator('[data-slate-editor="true"][aria-label="message content"]');
  await ed.waitFor({ timeout: 15000 });
  await page.waitForTimeout(800);
  const caret = () => page.evaluate(() => { const s = getSelection(); const k = [...document.querySelector('[data-slate-editor="true"][aria-label="message content"]').children]; return [k.findIndex(x => x.contains(s.anchorNode)), s.anchorOffset]; });
  for (const n of [2,5,40,100,123]) for (let rep=0; rep<2; rep++) {
    mark(`n=${n} rep=${rep} clear`);
    await ed.focus(); await page.keyboard.press('Control+End'); await page.keyboard.press('Control+Shift+Home'); await page.keyboard.press('Delete');
    mark(`n=${n} rep=${rep} build`);
    await page.keyboard.type('>> a');
    for (let i=0;i<n-1;i++){ await page.keyboard.press('Enter'); await page.keyboard.type('a'); }
    await page.keyboard.press('Control+Home'); await page.waitForTimeout(300);
    const before = await caret(); const e0 = errs.length;
    mark(`n=${n} rep=${rep} type >`);
    await page.keyboard.type('>'); await page.waitForTimeout(1500);
    const after = await caret();
    mark(`n=${n} rep=${rep} type z`);
    await page.keyboard.type('z'); await page.waitForTimeout(400);
    const read = await ed.evaluate(e => { const k=[...e.children]; return { lines:k.length, quoteLines:k.filter(x=>x.className.toString().includes('blockQuote')).length, lineWithZ:k.findIndex(x=>x.innerText.includes('z')) }; });
    console.log('ROW', JSON.stringify({ run, n, rep, before, after, ...read, errsInRow: errs.length-e0 }));
  }
  mark('close');
  await page.close({ runBeforeUnload: false });
  console.log('SUMMARY', JSON.stringify({ run, base, errs }));
  await b.close();
})().catch(e => { console.log('FATAL', e.message.slice(0,300)); process.exit(1); });
