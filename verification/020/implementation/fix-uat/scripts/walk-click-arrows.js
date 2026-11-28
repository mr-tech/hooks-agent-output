const { chromium } = require('/home/dev/.cache/qa-083-harness/node_modules/playwright');
const fs = require('fs');

const [base, run, out] = process.argv.slice(2);

const CASES = [
  { name: '(i) click, v, z', text: 'a🙂b', steps: [['click', 0], ['type', 'v'], ['read'], ['type', 'z'], ['read']], expected: ['avb', 'avzb'] },
  { name: '(ii) click, Backspace, z', text: 'a🙂b', steps: [['click', 0], ['press', 'Backspace'], ['read'], ['type', 'z'], ['read']], expected: ['ab', 'azb'] },
  { name: '(iii) click, Delete, z', text: 'a🙂b', steps: [['click', 0], ['press', 'Delete'], ['read'], ['type', 'z'], ['read']], expected: ['ab', 'azb'] },
  { name: '(iv) End, Left, Left, y', text: 'a🙂b', steps: [['press', 'End'], ['press', 'ArrowLeft'], ['press', 'ArrowLeft'], ['type', 'y'], ['read']], expected: ['ay🙂b'] },
  { name: '(v) Home, Right, Right, w', text: 'a🙂b', steps: [['press', 'Home'], ['press', 'ArrowRight'], ['press', 'ArrowRight'], ['type', 'w'], ['read']], expected: ['a🙂wb'] },
  { name: 'End, Left, z', text: 'a🙂b', steps: [['press', 'End'], ['press', 'ArrowLeft'], ['type', 'z'], ['read']], expected: ['a🙂zb'] },
  { name: 'Home, Right, x', text: 'a🙂b', steps: [['press', 'Home'], ['press', 'ArrowRight'], ['type', 'x'], ['read']], expected: ['ax🙂b'] },
  { name: 'click second of two, v', text: 'a🙂🙂b', steps: [['click', 1], ['type', 'v'], ['read']], expected: ['a🙂vb'] },
  { name: 'End, three Lefts over two, y', text: 'a🙂🙂b', steps: [['press', 'End'], ['press', 'ArrowLeft'], ['press', 'ArrowLeft'], ['press', 'ArrowLeft'], ['type', 'y'], ['read']], expected: ['ay🙂🙂b'] },
  { name: 'no click: End, Left, v keeps the emoji', text: 'a🙂b', steps: [['press', 'End'], ['press', 'ArrowLeft'], ['type', 'v'], ['read']], expected: ['a🙂vb'] },
];

(async () => {
  const b = await chromium.launch({ headless: true });
  const page = await (await b.newContext()).newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message.slice(0, 300)));
  page.on('console', (m) => { if (/Maximum update depth|185/.test(m.text())) errs.push(m.text().slice(0, 300)); });
  await page.goto(`${base}/message/m/new`, { waitUntil: 'domcontentloaded' });
  await page.locator('button.w-full', { hasText: 'Welcome to' }).first().click({ timeout: 60000 });
  const ed = page.locator('[data-slate-editor="true"][aria-label="message content"]');
  await ed.waitFor({ timeout: 60000 });
  await page.waitForTimeout(1500);
  const read = () => ed.evaluate((e) => [...e.children].map((line) => {
    let s = '';
    const walk = (n) => {
      if (n.nodeType === 3) { if (!n.parentElement.closest('[data-slate-void]')) s += n.data; return; }
      if (n.tagName === 'IMG' && n.closest('[data-slate-void]')) { s += n.alt; return; }
      n.childNodes.forEach(walk);
    };
    walk(line);
    return s.replace(/[﻿​]/g, '');
  }).join('\n'));
  const rows = [];
  for (const c of CASES) {
    for (let rep = 0; rep < 3; rep += 1) {
      let clears = 0;
      do {
        await ed.focus();
        await page.keyboard.press('Control+End');
        await page.keyboard.press('Control+Shift+Home');
        await page.keyboard.press('Delete');
        await page.waitForTimeout(300);
        clears += 1;
      } while ((await read()) !== '' && clears < 5);
      await page.keyboard.type(c.text);
      await page.waitForTimeout(600);
      const start = await read();
      const reads = [];
      for (const [kind, arg] of c.steps) {
        if (kind === 'click') await ed.locator('[data-slate-void="true"] img').nth(arg).click();
        else if (kind === 'type') await page.keyboard.type(arg);
        else if (kind === 'press') await page.keyboard.press(arg);
        else reads.push(await read());
        await page.waitForTimeout(250);
      }
      rows.push({
        case: c.name, rep, clears, start, reads, expected: c.expected,
        pass: start === c.text && JSON.stringify(reads) === JSON.stringify(c.expected),
      });
    }
  }
  await page.close({ runBeforeUnload: false });
  fs.writeFileSync(out, JSON.stringify({ run, base, rows, errs }, null, 1));
  await b.close();
})().catch((e) => { fs.writeFileSync(`${out}.fatal`, e.stack || e.message); process.exit(1); });
