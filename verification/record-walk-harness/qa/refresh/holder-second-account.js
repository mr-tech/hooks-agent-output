'use strict';
// Holds the second-account profile with a Chrome launched the way a Playwright session does (launchPersistentContext,
// headless, about:blank only), then runs the walk harness CLI in second-account mode and records its exit code and
// stderr. argv[3] 'headed' launches the holder headed (on $DISPLAY or :0), else headless. Run inside a loopback-only namespace: unshare -rn sh -c 'ip link set lo up; node holder-second-account.js <export root>'.
const path = require('node:path');
const fs = require('node:fs');
const { spawnSync } = require('node:child_process');

const root = process.argv[2];
const headless = process.argv[3] !== 'headed';
const { chromium } = require(path.join(root, 'tools/walk-harness/node_modules/playwright-core'));
const PROFILE = '/home/dev/.cache/ms-playwright-mcp/chrome-test-account-2';

(async () => {
  const ctx = await chromium.launchPersistentContext(PROFILE, { executablePath: '/usr/bin/google-chrome', headless, env: { ...process.env, DISPLAY: process.env.DISPLAY || ':0' } });
  try {
    const lock = fs.readlinkSync(path.join(PROFILE, 'SingletonLock'));
    const pid = lock.slice(lock.lastIndexOf('-') + 1);
    const argv = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').split('\0');
    console.log(`lock ${lock}; argv[0] ${argv[0]}; exact --user-data-dir entry: ${argv.includes(`--user-data-dir=${PROFILE}`)}`);
    const out = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'qa-holder-'));
    fs.rmdirSync(out);
    const r = spawnSync(process.execPath, [path.join(root, 'tools/walk-harness/walk-harness.js'), '--steps', path.join(root, 'tools/walk-harness/steps/access-two-account.js'), '--base', 'http://127.0.0.1:9', '--mode', 'second-account', '--out', out, '--param', 'message=1', '--param', 'marker=x'], { encoding: 'utf8', timeout: 60000 });
    console.log(`harness exit ${r.status}${r.signal ? ` signal ${r.signal}` : ''}`);
    console.log(`stderr: ${(r.stderr || '').trim()}`);
    console.log(`stdout: ${(r.stdout || '').trim()}`);
    fs.rmSync(out, { recursive: true, force: true });
  } finally {
    await ctx.close();
  }
  let present = true;
  try {
    fs.lstatSync(path.join(PROFILE, 'SingletonLock'));
  } catch {
    present = false;
  }
  console.log(`after close, lock present: ${present}`);
})();
