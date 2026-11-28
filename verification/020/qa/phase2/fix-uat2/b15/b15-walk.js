// QA Phase 2, plan 020, register row B-15 (AC-2.4's update-depth member, UAT-2; D-11).
// One run of 019's caret walk, read from the pinned file (never an editable copy):
//   agent-output/verification/020/uat/walk/b/scripts/gt-caret-walk.js, sha256 51f7a110b3eb40a84d3e0c5b2489e13433273279d50cffa5448100835e965f77
// The only substitution is the walk's one `[port, tree]` list. Headless Chromium, a fresh context (1280x720, desktop UA),
// so the content editor mounts its Desktop layout (IsMobileProvider: width < 768 AND a mobile device).
// Limbs per run: (1) page errors matching #185 / Maximum update depth; (2) console errors matching the same;
// (3) the ErrorBoundary fallback ("Something went wrong") never shown; (4) every walk row self-consistent.
// Liveness first, on the same context: a planted page error, a planted console.error and a planted fallback node
// must each be captured before any zero is read.
// usage: node b15-walk.js <port> <tree-label> <run> <out.json>
const fs = require('fs');
const crypto = require('crypto');
const { chromium } = require('/home/dev/.cache/qa-083-harness/node_modules/playwright');
const [port, tree, run, out] = process.argv.slice(2);
const WALK = '/usr/local/bin/hooks/agent-output/verification/020/uat/walk/b/scripts/gt-caret-walk.js';
const PIN = '51f7a110b3eb40a84d3e0c5b2489e13433273279d50cffa5448100835e965f77';
const RX = /#185|Maximum update depth/;
(async () => {
  const src = fs.readFileSync(WALK, 'utf8');
  const sha = crypto.createHash('sha256').update(src).digest('hex');
  if (sha !== PIN) throw new Error(`walk blob ${sha} is not the pinned ${PIN}`);
  const target = "[[3000, 'e97cc3b']]";
  if (src.split(target).length !== 2) throw new Error('port line not found exactly once');
  const body = src.replace(target, `[[${Number(port)}, ${JSON.stringify(tree)}]]`);
  const walk = eval(body.slice(body.indexOf('async (first)'))); // eslint-disable-line no-eval
  const b = await chromium.launch({ headless: true });
  const ctx = await b.newContext();
  await ctx.addInitScript(() => {
    const seen = () => { if ([...document.querySelectorAll('[role=alert]')].some((n) => (n.textContent || '').includes('Something went wrong'))) console.log('QA-FALLBACK-SEEN'); };
    new MutationObserver(seen).observe(document, { childList: true, subtree: true });
  });
  const pageErrors = []; const consoleErrors = []; let fallback = 0; const plants = { pageerror: 0, console: 0, fallback: 0 };
  const watch = (p, label) => {
    p.on('pageerror', (e) => { const m = String(e.message); if (m.includes('QA-PLANT-PAGEERROR')) plants.pageerror += 1; else pageErrors.push({ page: label, message: m.slice(0, 300), stack: String(e.stack || '').split('\n').slice(0, 8).join('\n') }); });
    p.on('console', (msg) => {
      const t = msg.text();
      if (t === 'QA-FALLBACK-SEEN') { if (label === 'control') plants.fallback += 1; else fallback += 1; return; }
      if (msg.type() !== 'error') return;
      if (t.includes('QA-PLANT-CONSOLE')) plants.console += 1; else consoleErrors.push({ page: label, text: t.slice(0, 300) });
    });
  };
  let n = 0; ctx.on('page', (p) => { n += 1; if (n > 1) watch(p, `walk-${n}`); });
  const control = await ctx.newPage(); watch(control, 'control');
  await control.goto(`http://127.0.0.1:${port}/message/m/new`);
  const env = await control.evaluate(() => ({ innerWidth, innerHeight, ua: navigator.userAgent }));
  await control.evaluate(() => {
    setTimeout(() => { throw new Error('QA-PLANT-PAGEERROR'); }, 0);
    console.error('QA-PLANT-CONSOLE');
    const d = document.createElement('div'); d.setAttribute('role', 'alert'); d.textContent = 'Something went wrong: QA-PLANT'; document.body.appendChild(d);
  });
  await control.waitForTimeout(800);
  const live = plants.pageerror > 0 && plants.console > 0 && plants.fallback > 0;
  const t0 = Date.now();
  const rows = live ? await walk(control) : null;
  const ms = Date.now() - t0;
  await b.close();
  const walkRows = (rows || []).filter((r) => r.n !== undefined);
  const consistent = (r) => r.lines === r.n && r.lineWithZ === r.caretAfterGt[0]
    && (r.caretBefore[0] === 0 && r.caretBefore[1] === 0 ? r.quoteLines === r.n : r.quoteLines === 0);
  const res = {
    run: Number(run), tree, port: Number(port), walkSha256: sha, env, plants, live, walkMs: ms,
    limb1_pageErrors185: pageErrors.filter((e) => RX.test(e.message)).length,
    limb2_consoleErrors185: consoleErrors.filter((e) => RX.test(e.text)).length,
    limb3_fallbackSeen: fallback,
    limb4_rowsConsistent: walkRows.filter(consistent).length, rowsTotal: walkRows.length,
    rowsCtrlHomeReachedLine0: walkRows.filter((r) => r.caretBefore[0] === 0).length,
    pageErrors, consoleErrors, rows,
  };
  res.clean = live && res.limb1_pageErrors185 === 0 && res.limb2_consoleErrors185 === 0 && res.limb3_fallbackSeen === 0 && res.limb4_rowsConsistent === 10 && res.rowsTotal === 10;
  fs.writeFileSync(out, JSON.stringify(res, null, 1));
  console.log('RESULT', JSON.stringify({ run: res.run, tree, live, clean: res.clean, l1: res.limb1_pageErrors185, l2: res.limb2_consoleErrors185, l3: res.limb3_fallbackSeen, l4: `${res.limb4_rowsConsistent}/${res.rowsTotal}`, home0: res.rowsCtrlHomeReachedLine0, width: env.innerWidth }));
})().catch((e) => { console.log('FATAL', String(e.message).slice(0, 400)); process.exit(1); });
