const { chromium } = require('/home/dev/.cache/qa-083-harness/node_modules/playwright');
const fs = require('fs');

const [base, run, out] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch({ headless: true });
  const ctx = await b.newContext();
  const page = await ctx.newPage();
  const t0 = Date.now();
  let step = 'init';
  const log = [];
  const mark = async (s) => { step = s; log.push(`[${Date.now() - t0}ms] ${s}`); };
  const markP = async (s) => { await mark(s); const n = await page.evaluate(() => (window.__fx || []).length).catch(() => -1); log.push(`  fx=${n}`); };
  const errs = [];
  const consoleErrs = [];
  page.on('pageerror', (e) => {
    errs.push({ step, msg: e.message.slice(0, 400), stack: (e.stack || '').split('\n').slice(0, 40).join('\n') });
    log.push(`[${Date.now() - t0}ms] PAGEERROR @${step}: ${e.message.slice(0, 200)}`);
  });
  page.on('console', (m) => {
    if (m.type() !== 'error' && m.type() !== 'warning') return;
    const text = m.text();
    if (/Maximum update depth|185/.test(text)) consoleErrs.push({ step, type: m.type(), text: text.slice(0, 6000) });
  });
  await page.addInitScript(() => {
    window.__depth = [];
    Error.stackTraceLimit = 120;
    const orig = console.error;
    console.error = (...args) => {
      const text = args.map((a) => (typeof a === 'string' ? a : (a && a.stack) || String(a))).join(' | ');
      if (/Maximum update depth/.test(text)) window.__depth.push({ text: text.slice(0, 8000), stack: new Error().stack });
      return orig.apply(console, args);
    };
  });
  await page.goto(`${base}/message/m/new`, { waitUntil: 'domcontentloaded' });
  mark(`goto done url=${page.url()}`);
  await page.locator('button.w-full', { hasText: 'Welcome to' }).first().click({ timeout: 60000 });
  const ed = page.locator('[data-slate-editor="true"][aria-label="message content"]');
  await ed.waitFor({ timeout: 60000 });
  await page.waitForTimeout(1500);
  const caret = () => page.evaluate(() => {
    const s = getSelection();
    const k = [...document.querySelector('[data-slate-editor="true"][aria-label="message content"]').children];
    return [k.findIndex((x) => x.contains(s.anchorNode)), s.anchorOffset];
  });
  const rows = [];
  for (const n of [2, 5, 40, 100, 123]) {
    for (let rep = 0; rep < 2; rep += 1) {
      mark(`n=${n} rep=${rep} clear`);
      await ed.focus();
      await page.keyboard.press('Control+End');
      await page.keyboard.press('Control+Shift+Home');
      await page.keyboard.press('Delete');
      mark(`n=${n} rep=${rep} build type >> a`);
      await page.keyboard.type('>> a');
      for (let i = 0; i < n - 1; i += 1) {
        await markP(`n=${n} rep=${rep} build Enter ${i}`);
        await page.keyboard.press('Enter');
        mark(`n=${n} rep=${rep} build a ${i}`);
        await page.keyboard.type('a');
      }
      mark(`n=${n} rep=${rep} Control+Home`);
      await page.keyboard.press('Control+Home');
      await page.waitForTimeout(300);
      const before = await caret();
      const e0 = errs.length;
      mark(`n=${n} rep=${rep} type >`);
      await page.keyboard.type('>');
      await page.waitForTimeout(1500);
      const after = await caret();
      mark(`n=${n} rep=${rep} type z`);
      await page.keyboard.type('z');
      await page.waitForTimeout(400);
      const read = await ed.evaluate((e) => {
        const k = [...e.children];
        return {
          lines: k.length,
          quoteLines: k.filter((x) => x.className.toString().includes('blockQuote')).length,
          lineWithZ: k.findIndex((x) => x.innerText.includes('z')),
        };
      });
      rows.push({ run, n, rep, before, after, ...read, errsInRow: errs.length - e0 });
    }
  }
  const depth = await page.evaluate(() => window.__depth);
  const fx = await page.evaluate(() => window.__fx || []);
  mark('close');
  await page.close({ runBeforeUnload: false });
  fs.writeFileSync(out, JSON.stringify({ run, base, rows, errs, consoleErrs, depth, fx, log }, null, 1));
  await b.close();
})().catch((e) => { fs.writeFileSync(`${out}.fatal`, e.stack || e.message); process.exit(1); });
