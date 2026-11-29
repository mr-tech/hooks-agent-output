'use strict';
// Usage: node probe.js <tool.js>   Runs four probes against the tool with fake docker/pnpm/prisma/vitest; prints JSON per probe.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync, spawn, spawnSync } = require('node:child_process');

const TOOL = path.resolve(process.argv[2]);
const ID = 'c0ffee'.padEnd(64, '0');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pgtd-crprobe-'));
const fake = path.join(root, 'fake');
fs.mkdirSync(fake);
const genv = { ...process.env, GIT_AUTHOR_NAME: 'f', GIT_AUTHOR_EMAIL: 'f@e.invalid', GIT_COMMITTER_NAME: 'f', GIT_COMMITTER_EMAIL: 'f@e.invalid' };
const git = (repo, ...a) => execFileSync('git', ['-C', repo, ...a], { env: genv }).toString().trim();
const exe = (f, body) => { fs.writeFileSync(f, `#!/usr/bin/env node\n'use strict';\n${body}\n`); fs.chmodSync(f, 0o755); };

const pu = path.join(root, 'pu');
fs.mkdirSync(path.join(pu, 'prisma'), { recursive: true });
git(pu, 'init', '-q');
fs.writeFileSync(path.join(pu, 'prisma', 'schema.prisma'), 'model A {}\n');
git(pu, 'add', '-A'); git(pu, 'commit', '-qm', 'pin');
const pin = git(pu, 'rev-parse', 'HEAD');
const website = path.join(root, 'website');
fs.mkdirSync(website);
git(website, 'init', '-q');
fs.writeFileSync(path.join(website, 'pnpm-lock.yaml'), `packages:\n\n  project-utils@git+https://x#${pin}:\n    resolution: {commit: ${pin}, repo: x, type: git}\n`);
git(website, 'add', '-A'); git(website, 'commit', '-qm', 'w');
const sha = git(website, 'rev-parse', 'HEAD');
git(website, 'branch', 'feat/slash');

exe(path.join(fake, 'docker'), `
const fs = require('node:fs');
const FAKE = ${JSON.stringify(fake)};
const cfg = JSON.parse(fs.readFileSync(FAKE + '/docker.json', 'utf8'));
const argv = process.argv.slice(2);
if (argv[0] === 'exec' && argv[1] === '-i') fs.readFileSync(0);
fs.appendFileSync(FAKE + '/docker.log', JSON.stringify({ argv: argv.slice(0, 2), t: Date.now() }) + '\\n');
if (argv[0] === 'run') {
  const cid = argv[argv.indexOf('--cidfile') + 1];
  const go = () => { fs.writeFileSync(cid, ${JSON.stringify(ID)}); fs.writeFileSync(FAKE + '/created', String(Date.now())); process.stdout.write(${JSON.stringify(ID)} + '\\n'); process.exit(0); };
  if (cfg.runDelayMs) { fs.writeFileSync(FAKE + '/run.started', ''); setTimeout(go, cfg.runDelayMs); } else go();
  return;
}
if (argv[0] === 'port') { process.stdout.write('127.0.0.1:55432\\n'); process.exit(0); }
if (argv[0] === 'exec' && argv.includes('pg_isready')) process.exit(0);
if (argv[0] === 'exec' && argv[1] === '-i') process.exit(0);
if (argv[0] === 'exec') { process.stdout.write('900000000000001|f\\n'); process.exit(0); }
if (argv[0] === 'rm') { fs.writeFileSync(FAKE + '/removed', argv[argv.length - 1]); process.exit(0); }
if (argv[0] === 'inspect') process.exit(fs.existsSync(FAKE + '/removed') ? 1 : 0);
process.exit(0);
`);
exe(path.join(fake, 'pnpm'), `
const fs = require('node:fs'); const path = require('node:path');
const bin = path.join(process.cwd(), 'node_modules', '.bin'); fs.mkdirSync(bin, { recursive: true });
for (const n of ['vitest', 'prisma']) { fs.copyFileSync(${JSON.stringify(fake)} + '/' + n + '.js', path.join(bin, n)); fs.chmodSync(path.join(bin, n), 0o755); }
`);
exe(path.join(fake, 'prisma.js'), `process.stdout.write('CREATE TABLE "P" ();\\n');`);
exe(path.join(fake, 'vitest.js'), `require('node:fs').writeFileSync(${JSON.stringify(fake)} + '/vitest.env', JSON.stringify({ DATABASE_URL: process.env.DATABASE_URL })); process.exit(0);`);
const caseFile = path.join(root, 'case.pg.test.ts');
fs.writeFileSync(caseFile, 'x');

const reset = (cfg = {}) => {
  for (const f of ['docker.log', 'created', 'removed', 'run.started', 'vitest.env']) fs.rmSync(path.join(fake, f), { force: true });
  fs.writeFileSync(path.join(fake, 'docker.json'), JSON.stringify(cfg));
};
const args = (s, extra = []) => [TOOL, '--sha', s, '--test', caseFile, '--out', fs.mkdtempSync(path.join(root, 'out-')),
  '--website', website, '--project-utils', pu, '--docker', path.join(fake, 'docker'), '--pnpm', path.join(fake, 'pnpm'), '--work', root, ...extra];
const dockerVerbs = () => (fs.existsSync(path.join(fake, 'docker.log')) ? fs.readFileSync(path.join(fake, 'docker.log'), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l).argv[0]) : []);
const results = {};

(async () => {
  reset();
  let r = spawnSync(process.execPath, args(sha, ['--env', 'DATABASE_URL=postgresql://u:p@10.1.2.3:5432/prod']), { encoding: 'utf8', timeout: 30000 });
  results.envOverride = { exit: r.status, vitestSaw: fs.existsSync(path.join(fake, 'vitest.env')) ? JSON.parse(fs.readFileSync(path.join(fake, 'vitest.env'), 'utf8')).DATABASE_URL : null };

  reset();
  r = spawnSync(process.execPath, args(sha, ['--schema-sql', path.join(root, 'absent.sql')]), { encoding: 'utf8', timeout: 30000 });
  results.schemaSqlAbsent = { exit: r.status, stderr: r.stderr.trim(), dockerVerbs: dockerVerbs() };

  reset();
  r = spawnSync(process.execPath, args('feat/slash'), { encoding: 'utf8', timeout: 30000 });
  results.slashRef = { exit: r.status, stderr: r.stderr.trim(), dockerVerbs: dockerVerbs() };

  reset({ runDelayMs: 1500 });
  const child = spawn(process.execPath, args(sha), { stdio: ['ignore', 'ignore', 'pipe'] });
  let err = '';
  child.stderr.on('data', (d) => { err += d; });
  const exited = new Promise((res) => child.on('exit', (code) => res(code)));
  const dl = Date.now() + 20000;
  while (!fs.existsSync(path.join(fake, 'run.started')) && Date.now() < dl) await new Promise((res) => setTimeout(res, 20));
  child.kill('SIGTERM');
  const code = await exited;
  const exitedAt = Date.now();
  await new Promise((res) => setTimeout(res, 2500));
  results.signalDuringDockerRun = {
    toolExit: code,
    createdAt: fs.existsSync(path.join(fake, "created")) ? Number(fs.readFileSync(path.join(fake, "created"), "utf8")) - exitedAt : null,
    removedById: fs.existsSync(path.join(fake, 'removed')),
    dockerVerbs: dockerVerbs(),
    stderr: err.trim(),
  };
  console.log(JSON.stringify(results, null, 2));
  fs.rmSync(root, { recursive: true, force: true });
})();
