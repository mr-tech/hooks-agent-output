'use strict';

const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { describe, it, before, after } = require('node:test');
const { execFileSync, spawn, spawnSync } = require('node:child_process');

const TOOL = path.join(__dirname, 'pg-test-driver.js');
const SEQUENCE_SQL = 'ALTER SEQUENCE "Messages_id_seq" RESTART WITH 900000000000001;';
const FAKE_ID = 'c0ffee'.padEnd(64, '0');
const GIT_ENV = {
  ...process.env,
  GIT_AUTHOR_NAME: 'fixture',
  GIT_AUTHOR_EMAIL: 'fixture@example.invalid',
  GIT_COMMITTER_NAME: 'fixture',
  GIT_COMMITTER_EMAIL: 'fixture@example.invalid',
};
const EXPECTED_WORKERS = Math.max(1, Number(execFileSync('nproc').toString().trim()) - 4);

const dirs = [];
function scratch(prefix) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  dirs.push(d);
  return d;
}

function git(repo, ...args) {
  return execFileSync('git', ['-C', repo, ...args], { env: GIT_ENV }).toString().trim();
}

function commitAll(repo, message) {
  git(repo, 'add', '-A');
  git(repo, 'commit', '-q', '-m', message);
  return git(repo, 'rev-parse', 'HEAD');
}

function writeExecutable(file, body) {
  fs.writeFileSync(file, `#!/usr/bin/env node\n'use strict';\n${body}\n`);
  fs.chmodSync(file, 0o755);
}

function readLog(file) {
  if (!fs.existsSync(file)) return [];
  return fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
}

function buildWorld() {
  const root = scratch('pgtd-world-');
  const fake = path.join(root, 'fake');
  fs.mkdirSync(fake);

  const pu = path.join(root, 'project-utils');
  fs.mkdirSync(path.join(pu, 'prisma'), { recursive: true });
  git(pu, 'init', '-q');
  fs.writeFileSync(path.join(pu, 'prisma', 'schema.prisma'), 'model AtPin {}\n');
  const puPin = commitAll(pu, 'schema at the pin');
  fs.writeFileSync(path.join(pu, 'prisma', 'schema.prisma'), 'model AtHead {}\n');
  const puHead = commitAll(pu, 'schema after the pin');

  const website = path.join(root, 'website');
  fs.mkdirSync(path.join(website, 'src', 'server', '__tests__'), { recursive: true });
  git(website, 'init', '-q');
  const pkg = (spec) => JSON.stringify({ dependencies: { 'project-utils': `github:hooks-gg/project-utils#${spec}` } });
  const lock = (pin) => [
    "lockfileVersion: '9.0'", '', 'packages:', '',
    `  project-utils@git+https://git@github.com:hooks-gg/project-utils.git#${pin}:`,
    `    resolution: {commit: ${pin}, repo: git@github.com:hooks-gg/project-utils.git, type: git}`,
    '    version: 0.0.0', '', 'snapshots:', '',
    `  project-utils@git+https://git@github.com:hooks-gg/project-utils.git#${pin}:`,
    '    dependencies: {}', '',
  ].join('\n');
  fs.writeFileSync(path.join(website, 'package.json'), pkg('master'));
  fs.writeFileSync(path.join(website, 'pnpm-lock.yaml'), lock(puPin));
  fs.writeFileSync(path.join(website, 'marker.txt'), 'at-sha');
  fs.writeFileSync(path.join(website, 'src', 'server', '__tests__', 'tracked.test.ts'), 'tracked');
  const sha = commitAll(website, 'website at the sha');
  fs.writeFileSync(path.join(website, 'package.json'), pkg(puHead));
  fs.writeFileSync(path.join(website, 'pnpm-lock.yaml'), lock(puHead));
  fs.writeFileSync(path.join(website, 'marker.txt'), 'at-head');
  commitAll(website, 'website after the sha');
  fs.writeFileSync(path.join(website, '.env.local'), 'PUSHER_SECRET=env-local-marker-value\n');
  fs.writeFileSync(path.join(website, 'untracked.txt'), 'untracked');

  const docker = path.join(fake, 'docker');
  writeExecutable(docker, `
const fs = require('node:fs');
const FAKE = ${JSON.stringify(fake)};
const cfg = JSON.parse(fs.readFileSync(FAKE + '/docker.json', 'utf8'));
const argv = process.argv.slice(2);
const stdin = argv[0] === 'exec' && argv[1] === '-i' ? fs.readFileSync(0, 'utf8') : null;
fs.appendFileSync(FAKE + '/docker.log', JSON.stringify({ argv, stdin }) + '\\n');
const id = ${JSON.stringify(FAKE_ID)};
if (argv[0] === 'run') {
  const cid = argv[argv.indexOf('--cidfile') + 1];
  fs.writeFileSync(cid, id);
  process.stdout.write((cfg.runOutput || id) + '\\n');
  process.exit(cfg.runExit || 0);
}
if (argv[0] === 'port') { process.stdout.write(cfg.portLine + '\\n'); process.exit(0); }
if (argv[0] === 'exec' && argv.includes('pg_isready')) process.exit(0);
if (argv[0] === 'exec' && argv[1] === '-i') process.exit(cfg.applyExit || 0);
if (argv[0] === 'exec') { process.stdout.write(cfg.sequenceRead + '\\n'); process.exit(0); }
if (argv[0] === 'rm') { if (!cfg.rmLeaves) fs.writeFileSync(FAKE + '/removed', argv[argv.length - 1]); process.exit(0); }
if (argv[0] === 'inspect') process.exit(fs.existsSync(FAKE + '/removed') ? 1 : 0);
process.exit(0);
`);

  const pnpm = path.join(fake, 'pnpm');
  writeExecutable(pnpm, `
const fs = require('node:fs');
const path = require('node:path');
const FAKE = ${JSON.stringify(fake)};
fs.appendFileSync(FAKE + '/pnpm.log', JSON.stringify({ argv: process.argv.slice(2), cwd: process.cwd() }) + '\\n');
const bin = path.join(process.cwd(), 'node_modules', '.bin');
fs.mkdirSync(bin, { recursive: true });
for (const name of ['vitest', 'prisma']) fs.copyFileSync(FAKE + '/' + name + '.js', path.join(bin, name));
for (const name of ['vitest', 'prisma']) fs.chmodSync(path.join(bin, name), 0o755);
`);

  writeExecutable(path.join(fake, 'prisma.js'), `
const fs = require('node:fs');
const FAKE = ${JSON.stringify(fake)};
const argv = process.argv.slice(2);
const model = argv[argv.indexOf('--to-schema-datamodel') + 1];
fs.appendFileSync(FAKE + '/prisma.log', JSON.stringify({ argv, model: fs.readFileSync(model, 'utf8') }) + '\\n');
process.stdout.write('CREATE TABLE "FromPrisma" ();\\n');
`);

  writeExecutable(path.join(fake, 'vitest.js'), `
const fs = require('node:fs');
const path = require('node:path');
const FAKE = ${JSON.stringify(fake)};
const cfg = JSON.parse(fs.readFileSync(FAKE + '/vitest.json', 'utf8'));
const argv = process.argv.slice(2);
const files = argv.filter((a) => a.endsWith('.ts'));
fs.appendFileSync(FAKE + '/vitest.log', JSON.stringify({
  argv,
  env: process.env,
  cwd: process.cwd(),
  contents: Object.fromEntries(files.map((f) => [f, fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null])),
  marker: fs.readFileSync('marker.txt', 'utf8'),
  envLocal: fs.existsSync('.env.local'),
  untracked: fs.existsSync('untracked.txt'),
}) + '\\n');
if (cfg.hang) {
  fs.writeFileSync(FAKE + '/vitest.started', String(process.pid));
  setInterval(() => {}, 1000);
} else {
  process.exit(cfg.exit);
}
`);

  const caseFile = path.join(root, 'case.pg.test.ts');
  fs.writeFileSync(caseFile, 'case body');
  const callerSql = path.join(root, 'caller.sql');
  fs.writeFileSync(callerSql, 'CREATE TABLE "FromCaller" ();\n');

  const world = { root, fake, website, pu, sha, puPin, docker, pnpm, caseFile, callerSql };
  configure(world, {});
  return world;
}

function configure(world, { docker = {}, vitest = {} }) {
  for (const f of ['docker.log', 'pnpm.log', 'prisma.log', 'vitest.log', 'vitest.started', 'removed']) {
    fs.rmSync(path.join(world.fake, f), { force: true });
  }
  fs.writeFileSync(path.join(world.fake, 'docker.json'), JSON.stringify({
    portLine: '127.0.0.1:55432', sequenceRead: '900000000000001|f', ...docker,
  }));
  fs.writeFileSync(path.join(world.fake, 'vitest.json'), JSON.stringify({ exit: 0, ...vitest }));
}

function toolArgs(world, out, extra = []) {
  return [TOOL, '--sha', world.sha, '--test', world.caseFile, '--out', out,
    '--website', world.website, '--project-utils', world.pu,
    '--docker', world.docker, '--pnpm', world.pnpm, '--work', world.root, ...extra];
}

function runTool(world, extra = [], env = {}) {
  const out = scratch('pgtd-out-');
  const r = spawnSync(process.execPath, toolArgs(world, out, extra), {
    env: { ...process.env, PUSHER_KEY: 'parent-env-marker-value', ...env }, encoding: 'utf8', timeout: 60000,
  });
  return {
    status: r.status,
    stderr: r.stderr,
    out,
    docker: readLog(path.join(world.fake, 'docker.log')),
    pnpm: readLog(path.join(world.fake, 'pnpm.log')),
    prisma: readLog(path.join(world.fake, 'prisma.log')),
    vitest: readLog(path.join(world.fake, 'vitest.log')),
  };
}

const calls = (r, verb) => r.docker.filter((c) => c.argv[0] === verb);

after(() => { for (const d of dirs) fs.rmSync(d, { recursive: true, force: true }); });

describe('pg-test-driver staging', () => {
  let world;
  before(() => { world = buildWorld(); });

  it('exits with the code vitest exits with', () => {
    configure(world, { vitest: { exit: 7 } });
    assert.strictEqual(runTool(world).status, 7);
    configure(world, { vitest: { exit: 0 } });
    assert.strictEqual(runTool(world).status, 0);
  });

  it('publishes postgres:16 on a loopback port the daemon picks, under a name unique to the run', () => {
    configure(world, {});
    const first = calls(runTool(world), 'run')[0].argv;
    configure(world, {});
    const second = calls(runTool(world), 'run')[0].argv;
    assert.ok(first.includes('postgres:16'));
    assert.strictEqual(first[first.indexOf('-p') + 1], '127.0.0.1::5432');
    const name = (argv) => argv[argv.indexOf('--name') + 1];
    assert.match(name(first), new RegExp(`^pgtd-${world.sha.slice(0, 7)}-[0-9]+$`));
    assert.notStrictEqual(name(first), name(second));
  });

  it('removes the container by its id after a passing and a failing vitest run', () => {
    for (const exit of [0, 1]) {
      configure(world, { vitest: { exit } });
      const r = runTool(world);
      const removals = calls(r, 'rm');
      assert.deepStrictEqual(removals.map((c) => c.argv), [['rm', '-fv', FAKE_ID]]);
      const record = JSON.parse(fs.readFileSync(path.join(r.out, 'run.json'), 'utf8'));
      assert.deepStrictEqual(record.removed, { id: FAKE_ID, rmExit: 0, gone: true });
      assert.strictEqual(record.exit, exit);
      assert.strictEqual(r.stderr, '');
    }
  });

  it('removes the container by its id when the schema fails to apply, and runs no vitest', () => {
    configure(world, { docker: { applyExit: 3 } });
    const r = runTool(world);
    assert.strictEqual(r.status, 3);
    assert.match(r.stderr, /schema apply failed/);
    assert.strictEqual(r.vitest.length, 0);
    assert.deepStrictEqual(calls(r, 'rm').map((c) => c.argv), [['rm', '-fv', FAKE_ID]]);
  });

  it('removes the container by its id and stops vitest on SIGTERM, SIGINT and SIGHUP, exiting 128 plus the signal', async () => {
    for (const [signal, expected] of [['SIGTERM', 143], ['SIGINT', 130], ['SIGHUP', 129]]) {
      configure(world, { vitest: { hang: true } });
      const out = scratch('pgtd-out-');
      const child = spawn(process.execPath, toolArgs(world, out), { stdio: 'ignore' });
      const exited = new Promise((resolve) => child.on('exit', (code, signal) => resolve({ code, signal })));
      const started = path.join(world.fake, 'vitest.started');
      const deadline = Date.now() + 30000;
      while (!fs.existsSync(started) && Date.now() < deadline) {
        await new Promise((resolve) => setImmediate(resolve));
      }
      assert.ok(fs.existsSync(started), 'vitest did not start');
      const vitestPid = Number(fs.readFileSync(started, 'utf8'));
      child.kill(signal);
      const { code } = await exited;
      assert.strictEqual(code, expected, signal);
      const removals = readLog(path.join(world.fake, 'docker.log')).filter((c) => c.argv[0] === 'rm');
      assert.deepStrictEqual(removals.map((c) => c.argv), [['rm', '-fv', FAKE_ID]]);
      assert.throws(() => process.kill(vitestPid, 0), { code: 'ESRCH' });
    }
  });

  it('applies the schema of the project-utils commit the website commit pins, then moves the message ids', () => {
    configure(world, {});
    const r = runTool(world);
    assert.strictEqual(r.prisma.length, 1);
    assert.strictEqual(r.prisma[0].model, 'model AtPin {}\n');
    assert.deepStrictEqual(r.prisma[0].argv.slice(0, 3), ['migrate', 'diff', '--from-empty']);
    const applied = calls(r, 'exec').filter((c) => c.argv[1] === '-i').map((c) => c.stdin).join('');
    const schemaAt = applied.indexOf('CREATE TABLE "FromPrisma" ();');
    assert.ok(schemaAt >= 0);
    assert.ok(applied.indexOf(SEQUENCE_SQL) > schemaAt);
  });

  it('stops before the schema when the lockfile resolves project-utils to no commit or to two', () => {
    const lockLines = (pins) => ['packages:', '', ...pins.flatMap((pin) => [
      `  project-utils@git+https://git@github.com:hooks-gg/project-utils.git#${pin}:`,
      `    resolution: {commit: ${pin}, repo: git@github.com:hooks-gg/project-utils.git, type: git}`, '',
    ])].join('\n');
    const other = 'f'.repeat(40);
    for (const pins of [[], [world.puPin, other]]) {
      fs.writeFileSync(path.join(world.website, 'pnpm-lock.yaml'), lockLines(pins));
      const sha = commitAll(world.website, `lockfile with ${pins.length} project-utils commits`);
      configure(world, {});
      const r = runTool({ ...world, sha });
      assert.strictEqual(r.status, 3);
      assert.strictEqual(r.prisma.length, 0);
      assert.strictEqual(r.vitest.length, 0);
    }
  });

  it('takes a relative --out, --work and --pnpm against the caller\'s directory, not the export\'s', () => {
    configure(world, {});
    const parent = scratch('pgtd-cwd-');
    fs.mkdirSync(path.join(parent, 'work'));
    fs.copyFileSync(world.pnpm, path.join(parent, 'pnpm'));
    const args = toolArgs(world, 'relative-out');
    args[args.indexOf('--work') + 1] = 'work';
    args[args.indexOf('--pnpm') + 1] = './pnpm';
    args.push('--timeout', '60');
    const r = spawnSync(process.execPath, args, { cwd: parent, encoding: 'utf8', timeout: 60000 });
    assert.strictEqual(r.status, 0, r.stderr);
    const prisma = readLog(path.join(world.fake, 'prisma.log'));
    assert.strictEqual(prisma[0].model, 'model AtPin {}\n');
    const record = JSON.parse(fs.readFileSync(path.join(parent, 'relative-out', 'run.json'), 'utf8'));
    assert.strictEqual(record.exit, 0);
  });

  it('applies a caller-supplied SQL file in place of the pinned schema', () => {
    configure(world, {});
    const r = runTool(world, ['--schema-sql', world.callerSql]);
    assert.strictEqual(r.prisma.length, 0);
    const applied = calls(r, 'exec').filter((c) => c.argv[1] === '-i').map((c) => c.stdin).join('');
    assert.ok(applied.includes('CREATE TABLE "FromCaller" ();'));
    assert.ok(!applied.includes('FromPrisma'));
    assert.ok(applied.indexOf(SEQUENCE_SQL) > applied.indexOf('FromCaller'));
  });

  it('refuses a usage error with exit 2 and the usage text, before any docker call', () => {
    const cases = [
      ['--out', 'x', '--test', world.caseFile],
      ['--sha', world.sha, '--test', world.caseFile],
      ['--sha', world.sha, '--out', 'x'],
      ['--sha', world.sha, '--out', 'x', '--test', world.caseFile, '--bogus', 'y'],
      ['--sha', world.sha, '--out', 'x', '--test', world.caseFile, '--timeout', '0'],
      ['--sha', world.sha, '--out', 'x', '--test', world.caseFile, '--timeout', 'soon'],
      ['--sha', world.sha, '--out', 'x', '--test', world.caseFile, '--env', 'not-an-assignment'],
      ['--sha', world.sha, '--out', 'x', '--test'],
    ];
    for (const argv of cases) {
      configure(world, {});
      const r = spawnSync(process.execPath, [TOOL, '--docker', world.docker, ...argv], { cwd: scratch('pgtd-usage-'), encoding: 'utf8' });
      assert.strictEqual(r.status, 2, argv.join(' '));
      assert.match(r.stderr, /Usage: node tools\/pg-test-driver\.js/, argv.join(' '));
      assert.strictEqual(readLog(path.join(world.fake, 'docker.log')).length, 0, argv.join(' '));
    }
    const help = spawnSync(process.execPath, [TOOL, '--help'], { encoding: 'utf8' });
    assert.strictEqual(help.status, 0);
  });

  it('refuses with exit 2, before any docker call, a commit that does not exist, a test that does not, and a destination outside the export', () => {
    for (const extra of [
      ['--sha', 'f'.repeat(40)],
      ['--test', path.join(world.root, 'absent.pg.test.ts')],
      ['--test', `${world.caseFile}:../escaped.pg.test.ts`],
    ]) {
      configure(world, {});
      const args = toolArgs(world, scratch('pgtd-out-'));
      if (extra[0] === '--sha') args[args.indexOf('--sha') + 1] = extra[1];
      else args.push(...extra);
      const r = spawnSync(process.execPath, args, { encoding: 'utf8', timeout: 60000 });
      assert.strictEqual(r.status, 2, extra.join(' '));
      assert.strictEqual(readLog(path.join(world.fake, 'docker.log')).length, 0, extra.join(' '));
    }
  });

  it('says on stderr and in run.json when the container is still there after its removal', () => {
    configure(world, { docker: { rmLeaves: true } });
    const r = runTool(world);
    assert.match(r.stderr, new RegExp(`container ${FAKE_ID} was not removed`));
    const record = JSON.parse(fs.readFileSync(path.join(r.out, 'run.json'), 'utf8'));
    assert.deepStrictEqual(record.removed, { id: FAKE_ID, rmExit: 0, gone: false });
  });

  it('stops with exit 3 when docker run prints no container id, and still removes the container by the id in its cidfile', () => {
    configure(world, { docker: { runOutput: 'not-an-id' } });
    const r = runTool(world);
    assert.strictEqual(r.status, 3);
    assert.strictEqual(r.vitest.length, 0);
    assert.deepStrictEqual(calls(r, 'rm').map((c) => c.argv), [['rm', '-fv', FAKE_ID]]);
  });

  it('runs no vitest when the message-id sequence does not read back past production', () => {
    configure(world, { docker: { sequenceRead: '1|f' } });
    const r = runTool(world);
    assert.strictEqual(r.status, 3);
    assert.strictEqual(r.vitest.length, 0);
    assert.deepStrictEqual(calls(r, 'rm').map((c) => c.argv), [['rm', '-fv', FAKE_ID]]);
  });

  it('runs vitest in a git archive export of the commit, installed offline with scripts ignored', () => {
    configure(world, {});
    const r = runTool(world);
    assert.strictEqual(r.pnpm.length, 1);
    assert.deepStrictEqual(r.pnpm[0].argv, ['install', '--frozen-lockfile', '--offline', '--ignore-scripts']);
    const v = r.vitest[0];
    assert.strictEqual(v.cwd, r.pnpm[0].cwd);
    assert.ok(!path.resolve(v.cwd).startsWith(path.resolve(world.website)));
    assert.strictEqual(fs.existsSync(v.cwd), false);
    assert.strictEqual(v.marker, 'at-sha');
    assert.strictEqual(v.untracked, false);
  });

  it('runs the caller files under vitest with DATABASE_URL at the staged database and the worker cap', () => {
    configure(world, {});
    const r = runTool(world, ['--test', `${world.callerSql}:src/server/__tests__/second.pg.test.ts`]);
    const v = r.vitest[0];
    assert.deepStrictEqual(v.argv.slice(0, 3), ['run', '--project', 'node']);
    assert.ok(v.argv.includes(`--maxWorkers=${EXPECTED_WORKERS}`));
    assert.strictEqual(v.contents['src/server/__tests__/case.pg.test.ts'], 'case body');
    assert.strictEqual(v.contents['src/server/__tests__/second.pg.test.ts'], 'CREATE TABLE "FromCaller" ();\n');
    const url = new URL(v.env.DATABASE_URL);
    assert.strictEqual(url.hostname, '127.0.0.1');
    assert.strictEqual(url.port, '55432');
  });

  it('refuses a test destination that would replace a file the commit tracks', () => {
    configure(world, {});
    const r = runTool(world, ['--test', `${world.callerSql}:src/server/__tests__/tracked.test.ts`]);
    assert.strictEqual(r.status, 2);
    assert.strictEqual(r.vitest.length, 0);
  });

  it('refuses a DATABASE_URL whose host is not loopback, before vitest, and removes the container', () => {
    for (const portLine of ['10.1.2.3:55432', '0.0.0.0:55432']) {
      configure(world, { docker: { portLine } });
      const r = runTool(world);
      assert.strictEqual(r.status, 2);
      assert.strictEqual(r.vitest.length, 0);
      assert.deepStrictEqual(calls(r, 'rm').map((c) => c.argv), [['rm', '-fv', FAKE_ID]]);
    }
  });

  it('hands vitest no value from the website tree\'s .env.local nor the caller\'s environment', () => {
    configure(world, {});
    const r = runTool(world, ['--env', 'NEXTAUTH_SECRET=dummy']);
    const v = r.vitest[0];
    assert.strictEqual(v.envLocal, false);
    const values = Object.values(v.env).join('\n');
    assert.ok(!values.includes('env-local-marker-value'));
    assert.ok(!values.includes('parent-env-marker-value'));
    assert.strictEqual(v.env.PUSHER_KEY, undefined);
    assert.strictEqual(v.env.NEXTAUTH_SECRET, 'dummy');
  });
});

describe('pg-test-driver against a real docker daemon', { skip: process.env.PGTD_REAL_DOCKER !== '1' }, () => {
  it('stages a reachable postgres:16 with the sequence moved, and leaves no container behind', () => {
    const world = buildWorld();
    const report = path.join(world.fake, 'real.json');
    writeExecutable(path.join(world.fake, 'vitest.js'), `
const fs = require('node:fs');
const { execFileSync } = require('node:child_process');
const url = new URL(process.env.DATABASE_URL);
const id = execFileSync('docker', ['ps', '-q', '--no-trunc', '--filter', 'label=hooks.pg-test-driver=1',
  '--filter', 'publish=' + url.port]).toString().trim();
const seq = execFileSync('docker', ['exec', id, 'psql', '-U', 'postgres', '-h', '127.0.0.1', '-tAc',
  'select last_value, is_called from "Messages_id_seq"']).toString().trim();
fs.writeFileSync(${JSON.stringify(report)}, JSON.stringify({ id, seq, host: url.hostname }));
process.exit(5);
`);
    fs.writeFileSync(world.callerSql, 'CREATE SEQUENCE "Messages_id_seq";\n');
    const out = scratch('pgtd-out-');
    const args = toolArgs(world, out, ['--schema-sql', world.callerSql])
      .filter((a, i, all) => a !== '--docker' && all[i - 1] !== '--docker');
    const r = spawnSync(process.execPath, args, { encoding: 'utf8', timeout: 180000 });
    assert.strictEqual(r.status, 5, r.stderr);
    const seen = JSON.parse(fs.readFileSync(report, 'utf8'));
    assert.strictEqual(seen.host, '127.0.0.1');
    assert.strictEqual(seen.seq, '900000000000001|f');
    assert.match(seen.id, /^[0-9a-f]{64}$/);
    assert.notStrictEqual(spawnSync('docker', ['inspect', seen.id]).status, 0);
  });
});
