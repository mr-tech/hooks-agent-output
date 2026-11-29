'use strict';

// Usage: node holder-probe.js <old export> <new export> <out file>
// Launches a real Playwright persistent Chrome on a temporary profile (headless, no network use) and asks each tree's
// profileHolder whether that Chrome holds it; also records the holder's /proc cmdline shape. Writes <out file>.

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const [oldDir, newDir, outFile] = process.argv.slice(2);
const load = (d) => require(path.join(d, 'tools', 'walk-harness', 'walk-harness.js'));
const { chromium } = require(path.join(newDir, 'tools', 'walk-harness', 'node_modules', 'playwright-core'));

(async () => {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'holder-probe-'));
  const ctx = await chromium.launchPersistentContext(profile, { executablePath: '/usr/bin/google-chrome', headless: true, args: ['--host-resolver-rules=MAP * 0.0.0.0'] });
  try {
    const target = fs.readlinkSync(path.join(profile, 'SingletonLock'));
    const pid = target.slice(target.lastIndexOf('-') + 1);
    const raw = fs.readFileSync(`/proc/${pid}/cmdline`, 'utf8').split('\0');
    const out = {
      cmdlineEntries: raw.length,
      nonEmptyEntries: raw.filter(Boolean).length,
      firstEntryHead: raw[0].slice(0, 40),
      oldTree: load(oldDir).profileHolder(profile),
      newTree: load(newDir).profileHolder(profile),
      pid: Number(pid),
    };
    fs.writeFileSync(outFile, `${JSON.stringify(out, null, 2)}\n`);
    console.log(JSON.stringify(out));
  } finally {
    await ctx.close();
    console.log(JSON.stringify({ afterClose: load(newDir).profileHolder(profile) }));
    fs.rmSync(profile, { recursive: true, force: true });
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
