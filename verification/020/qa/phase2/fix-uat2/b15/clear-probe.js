// QA Phase 2, plan 020: does Control+End, Control+Shift+Home, Delete clear a 100-line content editor, at each tree,
// with the three keys sent back to back (delay 0, the walk's form) and 50 ms apart (a fast human)?
// usage: node clear-probe.js <port> <tree> <reps> <out.json>
const fs = require('fs');
const { chromium } = require('/home/dev/.cache/qa-083-harness/node_modules/playwright');
const [port, tree, reps, out] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const page = await (await b.newContext()).newPage(); const errs = [];
  page.on('pageerror', (e) => errs.push(String(e.message).slice(0, 120)));
  await page.goto(`http://127.0.0.1:${port}/message/m/new`);
  await page.locator('button.w-full', { hasText: 'Welcome to' }).first().click();
  const ed = page.locator('[data-slate-editor="true"][aria-label="message content"]'); await ed.waitFor(); await page.waitForTimeout(800);
  const lines = () => ed.evaluate((e) => e.children.length);
  const clear = async (gap) => { await ed.focus(); await page.keyboard.press('Control+End'); if (gap) await page.waitForTimeout(gap); await page.keyboard.press('Control+Shift+Home'); if (gap) await page.waitForTimeout(gap); await page.keyboard.press('Delete'); await page.waitForTimeout(300); };
  const rows = [];
  for (let i = 0; i < Number(reps); i += 1) for (const gap of [0, 50]) {
    await clear(50); await clear(50);
    await page.keyboard.type('a'); for (let k = 0; k < 99; k += 1) { await page.keyboard.press('Enter'); await page.keyboard.type('a'); }
    await page.waitForTimeout(300); const built = await lines();
    await clear(gap); rows.push({ rep: i, gap, built, after: await lines() });
  }
  await b.close();
  const res = { tree, rows, cleared: { 0: rows.filter((r) => r.gap === 0 && r.after === 1).length, 50: rows.filter((r) => r.gap === 50 && r.after === 1).length }, perGap: Number(reps), pageErrors: errs };
  fs.writeFileSync(out, JSON.stringify(res, null, 1)); console.log('RESULT', JSON.stringify({ tree, cleared: res.cleared, of: Number(reps), built: [...new Set(rows.map((r) => r.built))], errs: errs.length }));
})().catch((e) => { console.log('FATAL', String(e.message).slice(0, 300)); process.exit(1); });
