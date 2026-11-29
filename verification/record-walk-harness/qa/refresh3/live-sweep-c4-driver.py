#!/usr/bin/env python3
"""C4 follow-up of live-sweep-driver.py (copied, not edited in place): the W3 survivors under one more control.

Live mutation sweep of the signed-out editor step file: each mutant run against the shipped walk and fault controls.

Usage: python3 -I live-sweep-driver.py <export root> <mutants.json> <out dir> [timeout seconds]

<export root> is a git-archive export of the tree under test (tools/ with node_modules linked); the harness there is run
unmodified. The offline suite only loads the step file, so its predicates are judged live: signed out, reads only,
--base https://hooks.gg, headless. Instruments (each a transform of the step file at the export):
  S   shipped file;                                              control expectation: every step PASS
  C1  Cancel in place of Enter at W4 (QA's cancel-at-w4 form);    W4 fails
  C2  GOOD and GOOD_MARK back to the default avatar 0.png;       W2 fails
  C3  C2 plus W2's default-differs limb removed plus C1's Cancel; W4 fails on avatar !== startAvatar alone
An unmutated run of each instrument goes first; a control whose pass vector does not show its expected failing step stops
the driver. Each mutant (exact old -> new, old occurring once in the instrument's file, else NOT-APPLIED for that
instrument) runs under every instrument; it is KILLED when any instrument's per-step pass vector or walk status differs
from that instrument's control, SURVIVED when every applied instrument matches its control. Each run goes to files, in a
new session, its process group killed at the timeout (a kill counts as a difference, so KILLED). Writes <out>/table.json.
"""
import json, os, signal, subprocess, sys

root, mfile, out = sys.argv[1:4]
out = os.path.abspath(out)  # the walks run with cwd=<export root>, so a relative out would resolve there
timeout = int(sys.argv[4]) if len(sys.argv) > 4 else 150
step = os.path.join(root, 'tools', 'walk-harness', 'steps', 'editor-signed-out.js')
src = open(step).read()
os.makedirs(out, exist_ok=True)

ENTER = "        await page.keyboard.press('Enter');\n        await settle(page, `!(${findDialog})()`, null);"
CANCEL = "        await page.getByRole('button', { name: 'Cancel' }).click();\n        await settle(page, `!(${findDialog})()`, null);"
LIMB = " && !(d.avatar || '').includes(GOOD_MARK), observed: d };"


def once(text, old, new):
    if text.count(old) != 1:
        raise ValueError(f'{old!r} occurs {text.count(old)} times')
    return text.replace(old, new)


def c1(t):
    return once(t, ENTER, CANCEL)  # the first Enter is W4's


def c2(t):
    t = once(t, "avatars/1.png';\nconst GOOD_MARK = 'avatars/1.png';", "avatars/0.png';\nconst GOOD_MARK = 'avatars/0.png';")
    return t


def c3(t):
    return c1(once(c2(t), LIMB, ', observed: d };'))


def c4(t):
    return once(t, '        await page.locator(BOX).fill(GOOD);\n        await settle(page, `(() => { const dl = (${findDialog})(); return !!dl && [...dl.querySelectorAll(\'img\')].some((i) => i.src.includes(\'${GOOD_MARK}\')); })()`, null);\n        const d = await dialogState(page);\n        return { pass: d.open && d.previews.some((s) => s.includes(GOOD_MARK)) && d.saveDisabled === false',
               '        await page.locator(BOX).fill(BAD);\n        await settle(page, `(() => { const dl = (${findDialog})(); return !!dl && [...dl.querySelectorAll(\'img\')].some((i) => i.src.includes(\'${GOOD_MARK}\')); })()`, null);\n        const d = await dialogState(page);\n        return { pass: d.open && d.previews.some((s) => s.includes(GOOD_MARK)) && d.saveDisabled === false')


# C4: W3 types BAD in place of GOOD (no GOOD preview at W3); expectation: W3 fails
INSTR = {'C4': c4}
EXPECT_FAIL = {'C4': 'W3-good'}


def walk(name, text):
    d = os.path.join(out, name)
    f = os.path.join(out, f'{name}.steps.js')
    open(f, 'w').write(text)
    so, se = open(f'{d}.stdout', 'w'), open(f'{d}.stderr', 'w')
    p = subprocess.Popen(['node', 'tools/walk-harness/walk-harness.js', '--steps', f, '--base', 'https://hooks.gg', '--mode',
                          'signed-out', '--out', d, '--headless'], cwd=root, stdout=so, stderr=se, stdin=subprocess.DEVNULL,
                         start_new_session=True)
    killed = False
    try:
        code = p.wait(timeout=timeout)
    except subprocess.TimeoutExpired:
        os.killpg(p.pid, signal.SIGKILL); p.wait(); code = None; killed = True
    try:
        os.killpg(p.pid, signal.SIGKILL)
    except ProcessLookupError:
        pass
    so.close(); se.close()
    vec, status, writes = None, None, None
    try:
        r = json.load(open(os.path.join(d, 'result.json')))
        vec = {s['id']: s.get('result') == 'PASS' for s in r.get('steps', [])}
        status, writes = r.get('status'), (r.get('writes') or {}).get('count')
    except Exception as e:  # no result: recorded as such
        status = f'no-result:{type(e).__name__}'
    return {'exit': code, 'killed': killed, 'status': status, 'steps': vec, 'writes': writes}


mutants = json.load(open(mfile))
res = {'export': root, 'stepFile': step, 'controls': {}, 'rows': []}
for k, fn in INSTR.items():
    c = walk(f'control-{k}', fn(src))
    res['controls'][k] = c
    want = EXPECT_FAIL[k]
    ok = c['steps'] and (all(c['steps'].values()) if want is None else c['steps'].get(want) is False)
    if not ok or c['writes'] not in (0,):
        res['controlFailed'] = k
        json.dump(res, open(os.path.join(out, 'table.json'), 'w'), indent=1)
        sys.exit(f'control {k} did not show its expectation: {c}')
for i, m in enumerate(mutants):
    row = {'id': m['id'], 'old': m['old'], 'new': m['new'], 'per': {}}
    for k, fn in INSTR.items():
        try:
            t = once(fn(src), m['old'], m['new'])
        except ValueError as e:
            row['per'][k] = {'outcome': 'NOT-APPLIED', 'why': str(e)}
            continue
        r = walk(f'm{i:02d}-{k}', t)
        c = res['controls'][k]
        r['differs'] = r['killed'] or r['status'] != c['status'] or r['steps'] != c['steps']
        row['per'][k] = r
    applied = [v for v in row['per'].values() if 'differs' in v]
    row['outcome'] = 'NOT-APPLIED' if not applied else ('KILLED' if any(v['differs'] for v in applied) else 'SURVIVED')
    row['killedBy'] = [k for k, v in row['per'].items() if v.get('differs')]
    res['rows'].append(row)
    json.dump(res, open(os.path.join(out, 'table.json'), 'w'), indent=1)
tally = {}
for r in res['rows']:
    tally[r['outcome']] = tally.get(r['outcome'], 0) + 1
res['tally'] = tally
json.dump(res, open(os.path.join(out, 'table.json'), 'w'), indent=1)
print(json.dumps(tally))
