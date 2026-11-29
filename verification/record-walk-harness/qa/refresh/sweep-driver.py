#!/usr/bin/env python3
"""Run hand-made negative controls against the walk-harness suite, each in a fresh git-archive export.

Usage: python3 -I controls-driver.py <repo> <sha> <mutants.json> <work dir> <out dir> [timeout seconds]

mutation-run.py refuses this record (it tracks bytecode), so this driver exports only tools/ at <sha> with
`git archive`, links the harness's installed node_modules into the export, applies one mutant's exact
old -> new replacement (old must occur exactly once), runs `node --test tools/walkHarness.test.js` with
WALK_HARNESS_TIMED=1 in a new session with stdout and stderr to files, and kills the whole process group
at the timeout (a kill counts as KILLED). A control run of the unmutated export goes first; a control
that fails stops the driver. Writes <out>/table.json: one row per mutant with outcome KILLED, SURVIVED or
NOT-APPLIED, the exit code, the tests/pass/fail counts read from the spec reporter, and the failing case
titles.
"""
import json
import os
import re
import shutil
import signal
import subprocess
import sys
import tarfile
import io


def export(repo, sha, dest):
    if os.path.exists(dest):
        shutil.rmtree(dest)
    os.makedirs(dest)
    data = subprocess.run(['git', '-C', repo, 'archive', sha, '--', 'tools'], check=True, capture_output=True).stdout
    with tarfile.open(fileobj=io.BytesIO(data)) as t:
        t.extractall(dest, filter='data')
    os.symlink(os.path.join(repo, 'tools', 'walk-harness', 'node_modules'), os.path.join(dest, 'tools', 'walk-harness', 'node_modules'))


def run(dest, name, out, timeout):
    so = os.path.join(out, f'{name}.stdout')
    se = os.path.join(out, f'{name}.stderr')
    # QA copy (verification/record-walk-harness/qa/refresh/): the suite runs in a loopback-only network namespace,
    # and QA_TIMED=1 selects the timed set; unset, the standing set (the guard cases are all in it).
    env = dict(os.environ)
    if os.environ.get('QA_TIMED') == '1':
        env['WALK_HARNESS_TIMED'] = '1'
    else:
        env.pop('WALK_HARNESS_TIMED', None)
    with open(so, 'w') as fo, open(se, 'w') as fe:
        p = subprocess.Popen(['unshare', '-rn', 'sh', '-c', 'ip link set lo up && exec node --test tools/walkHarness.test.js'], cwd=dest, stdout=fo, stderr=fe,
                             stdin=subprocess.DEVNULL, start_new_session=True, env=env)
        killed = False
        try:
            code = p.wait(timeout=timeout)
        except subprocess.TimeoutExpired:
            os.killpg(p.pid, signal.SIGKILL)
            p.wait()
            code, killed = None, True
        try:
            os.killpg(p.pid, signal.SIGKILL)
        except ProcessLookupError:
            pass
    text = open(so).read()
    counts = {k: int(m.group(1)) if (m := re.search(rf'^ℹ {k} (\d+)$', text, re.M)) else None for k in ('tests', 'pass', 'fail')}
    fails = []
    tail = text.split('✖ failing tests:', 1)
    if len(tail) == 2:
        fails = re.findall(r'^✖ (.+?) \(\d', tail[1], re.M)
    return code, killed, counts, fails


def main(argv):
    repo, sha, mutants_file, work, out = argv[:5]
    timeout = int(argv[5]) if len(argv) > 5 else 180
    os.makedirs(out, exist_ok=True)
    mutants = json.load(open(mutants_file))
    dest = os.path.join(work, 'export')
    export(repo, sha, dest)
    code, killed, counts, fails = run(dest, 'control', out, timeout)
    table = {'sha': sha, 'control': {'exit': code, 'timedOut': killed, **counts, 'failing': fails}, 'rows': []}
    if code != 0:
        json.dump(table, open(os.path.join(out, 'table.json'), 'w'), indent=1)
        print('control failed', code, counts)
        return 1
    for i, m in enumerate(mutants, 1):
        export(repo, sha, dest)
        f = os.path.join(dest, m['file'])
        src = open(f).read()
        if src.count(m['old']) != 1:
            table['rows'].append({'id': m['id'], 'outcome': 'NOT-APPLIED', 'occurrences': src.count(m['old'])})
            continue
        open(f, 'w').write(src.replace(m['old'], m['new']))
        code, killed, counts, fails = run(dest, f'mutant-{i}', out, timeout)
        outcome = 'KILLED' if killed or code != 0 else 'SURVIVED'
        table['rows'].append({'id': m['id'], 'run': f'mutant-{i}', 'outcome': outcome, 'exit': code, 'timedOut': killed, **counts, 'failing': fails})
        print(m['id'], outcome, counts, flush=True)
        json.dump(table, open(os.path.join(out, 'table.json'), 'w'), indent=1)
    json.dump(table, open(os.path.join(out, 'table.json'), 'w'), indent=1)
    shutil.rmtree(dest)
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
