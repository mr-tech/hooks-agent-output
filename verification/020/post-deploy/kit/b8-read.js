// Plan 020, QA register B-8: M3's two post-deploy limbs on production hooks.gg.
// usage: node verification/020/post-deploy/kit/b8-read.js <out.json>
// Read-only: a fresh signed-out headless context types into the route-0 editor, which keeps a local draft only.
// Nothing is saved or sent; the context is discarded on exit. One page load per run, no retry.
//   Limb 1 (backtick, health check): an embed description of 200 `a🙂` lines whose last line ends in a backtick
//     (pasted, as 019's walk K4), then a backtick typed at the end of line 1. Read: page and console errors after
//     the key, with a planted console.error shown captured first; the JSON view's description begins `a🙂\``.
//   Limb 2 (curly quote, AC-2.15, D-8): the description cleared, `it’s` typed (U+2019); the JSON view's description
//     read by code point (QA's function, verification/020/qa/phase2/b8-curly-quote-base/README.md). Positive control:
//     U+2019 typed into the JSON CodeMirror reads U+2019.
// Exit 0 = both limbs read (the values decide); exit 2 = unread.
'use strict';
const fs = require('fs');

// B8_URL overrides the target for a dry run against another build; the scheduled read never sets it.
const URL_UNDER_TEST = process.env.B8_URL || 'https://hooks.gg/message/m/0/edit';
const ORIGIN = new URL(URL_UNDER_TEST).origin;
const LIBRARIES = [
  '/home/dev/.cache/qa-083-harness/node_modules/playwright-core',
  '/home/dev/.npm/_npx/314abffa6aaf2cd1/node_modules/playwright-core',
  '/home/dev/.npm/_npx/9833c18b2d85bc59/node_modules/playwright-core',
];
const EMOJI = '\u{1F642}';
const CURLY = 'it’s';

const out = process.argv[2];
if (!out) { console.error('usage: b8-read.js <out.json>'); process.exit(2); }
const record = { at: new Date().toISOString(), url: URL_UNDER_TEST };
const finish = (code) => { fs.writeFileSync(out, `${JSON.stringify(record, null, 1)}\n`); console.log(JSON.stringify(record, null, 1)); process.exit(code); };
const cps = (s) => (s == null ? null : [...s].map((c) => `U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`));

(async () => {
  let chromium = null;
  for (const dir of LIBRARIES) {
    try { ({ chromium } = require(dir)); record.library = dir; break; } catch { /* next location */ }
  }
  if (!chromium) { record.unread = 'no playwright-core at any listed location'; finish(2); }
  const browser = await chromium.launch({ headless: true });
  try {
    record.browser = browser.version();
    const context = await browser.newContext({ locale: 'en-US', viewport: { width: 1400, height: 900 } });
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: ORIGIN });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(`pageerror: ${String(e.message).slice(0, 300)}`));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text().slice(0, 300)}`); });
    const response = await page.goto(URL_UNDER_TEST, { waitUntil: 'load', timeout: 60000 });
    record.status = response && response.status();
    await page.waitForTimeout(5000);
    const later = page.getByText("I'll do it later");
    if (await later.count()) await later.first().click();
    record.errorsOnLoad = errors.slice(0);

    const editor = () => page.locator('[data-slate-editor="true"]').first();
    // The description is the embed's button with the longest text (019's walk K4).
    const openDescription = async () => {
      if (await page.locator('[data-slate-editor="true"]').count()) return;
      const art = page.locator('article.discord-visualizer__embed-wrapper').first();
      await art.waitFor({ state: 'visible', timeout: 60000 });
      const lengths = await art.locator('button').evaluateAll((bs) => bs.map((b) => b.innerText.length));
      await art.locator('button').nth(lengths.indexOf(Math.max(...lengths))).click();
      await editor().waitFor({ state: 'visible', timeout: 60000 });
      await page.waitForTimeout(1500);
    };
    const closeEditor = async () => { await editor().evaluate((n) => n.blur()); await page.keyboard.press('Escape'); await page.waitForTimeout(1500); };
    const readJson = async () => {
      await page.getByRole('button', { name: 'Edit', exact: true }).first().click();
      await page.getByText('JSON', { exact: true }).first().click();
      await page.locator('.cm-content').first().waitFor({ state: 'visible', timeout: 30000 });
      await page.waitForTimeout(1500);
      return page.evaluate(() => {
        const cm = [...document.querySelectorAll('.cm-content')].map((n) => [...n.querySelectorAll('.cm-line')].map((l) => l.textContent).join('\n'));
        const s = cm.join('\n');
        const i = s.indexOf('"description"');
        const m = s.slice(i).match(/"description":\s*"((?:[^"\\]|\\.)*)"/);
        return { editors: cm.length, value: m ? m[1] : null, utc: new Date().toISOString() };
      });
    };

    // Limb 1.
    await openDescription();
    record.editorsOnPage = await page.locator('[data-slate-editor="true"]').count();
    await editor().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Delete');
    await page.waitForTimeout(800);
    const text = [...Array(199).fill(`a${EMOJI}`), `a${EMOJI}\``].join('\n');
    await page.evaluate((t) => navigator.clipboard.writeText(t), text);
    await page.keyboard.press('Control+V');
    await page.waitForTimeout(4000);
    record.limb1 = { lineCount: await editor().evaluate((e) => e.children.length), caretAttempts: [] };
    // The caret: its line, and whether only zero-width text lies between it and its line's end (019's walk K4).
    const caret = () => editor().evaluate((e) => {
      const s = window.getSelection(); if (!s.anchorNode) return null;
      let n = s.anchorNode; while (n && n.parentElement !== e) n = n.parentElement;
      const line = n ? [...e.children].indexOf(n) : -1; let atEnd = null;
      if (n) { const r = document.createRange(); r.setStart(s.anchorNode, s.anchorOffset); r.setEnd(n, n.childNodes.length); const f = r.cloneContents(); atEnd = f.textContent.replace(/[﻿​]/g, '').length === 0 && !f.querySelector('img,[data-slate-void]'); }
      return { line, atEnd };
    });
    for (let a = 1; a <= 3; a += 1) {
      await editor().click();
      await page.waitForTimeout(300);
      await page.keyboard.press('Control+Home');
      await page.keyboard.press('End');
      await page.waitForTimeout(800);
      const c = await caret();
      record.limb1.caretAttempts.push(c);
      if (c && c.line === 0 && c.atEnd) break;
    }
    const last = record.limb1.caretAttempts[record.limb1.caretAttempts.length - 1];
    record.limb1.caretAtEndOfLine1 = Boolean(last && last.line === 0 && last.atEnd);
    // Liveness for the absence: a planted console.error must be captured before any zero is read.
    const before = errors.length;
    await page.evaluate(() => console.error('b8-planted-control'));
    await page.waitForTimeout(500);
    record.limb1.controlCaptured = errors.slice(before).some((e) => e.includes('b8-planted-control'));
    const mark = errors.length;
    await page.keyboard.type('`');
    await page.waitForTimeout(2000);
    record.limb1.errorsAfterKey = errors.slice(mark);
    record.limb1.firstLines = await editor().evaluate((e) => [...e.children].slice(0, 2).map((x) => x.innerText));
    await closeEditor();
    const j1 = await readJson();
    record.limb1.jsonEditors = j1.editors;
    record.limb1.descriptionHead = j1.value == null ? null : j1.value.slice(0, 24);
    record.limb1.descriptionHeadCodePoints = cps(record.limb1.descriptionHead);
    record.limb1.backtickOnLine1 = j1.value != null && j1.value.startsWith(`a${EMOJI}\`\\n`);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(1500);

    // Limb 2.
    await openDescription();
    await editor().click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Delete');
    await page.waitForTimeout(800);
    await editor().pressSequentially(CURLY, { delay: 30 });
    await page.waitForTimeout(800);
    record.limb2 = { typed: cps(CURLY), editorText: cps((await editor().innerText()).replace(/[﻿​\n]/g, '')) };
    await closeEditor();
    const j2 = await readJson();
    record.limb2.jsonEditors = j2.editors;
    record.limb2.description = j2.value;
    record.limb2.descriptionCodePoints = cps(j2.value);
    record.limb2.utc = j2.utc;
    // Positive control: the JSON CodeMirror applies no quote rewrite, so a typed U+2019 must read back as U+2019.
    await page.locator('.cm-content').first().click();
    await page.keyboard.press('Control+End');
    await page.keyboard.type('’');
    await page.waitForTimeout(800);
    record.limb2.control = await page.evaluate(() => {
      const s = [...document.querySelectorAll('.cm-content')].map((n) => [...n.querySelectorAll('.cm-line')].map((l) => l.textContent).join('\n')).join('\n');
      return [...s].slice(-2).map((c) => `U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`);
    });
    record.limb2.controlDelivered = record.limb2.control[record.limb2.control.length - 1] === 'U+2019';
    record.errorsAll = errors;
  } catch (e) {
    record.unread = String(e.message).slice(0, 400);
  } finally {
    await browser.close();
  }
  const read1 = record.limb1 && record.limb1.controlCaptured && record.limb1.lineCount === 200 && record.limb1.caretAtEndOfLine1 && record.limb1.descriptionHead != null;
  const read2 = record.limb2 && record.limb2.controlDelivered && record.limb2.description != null;
  if (!record.unread && !(read1 && read2)) record.unread = `limb1 read=${Boolean(read1)}, limb2 read=${Boolean(read2)}`;
  finish(record.unread ? 2 : 0);
})();
