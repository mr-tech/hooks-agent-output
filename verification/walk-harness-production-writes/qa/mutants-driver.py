import json, os, re, shlex, shutil, signal, subprocess, sys, tempfile, hashlib
# QA Phase 2 mutant driver (walk-harness-production-writes). Copy of kill-round/mutant-gen/mutants-driver.py, changed:
#  - each run is network-isolated (unshare -rn, loopback up) with every capability dropped (setpriv), as qa/run.py;
#  - each run gets a private short TMPDIR (/tmp/qa-mx-*), removed after it, so a mutant's sweep touches no other run's logs;
#  - the export lives under a work dir outside the record; the mutated file's blob is recorded before and after the patch;
#  - outcome reads the counts: KILLED needs exit != 0 and tests equal to the control's; a run with 0 or no tests and a load
#    error is STILLBORN; any other count mismatch is ABORTED; a timeout (600 s, whole process group SIGKILLed) counts as KILLED.
# usage: mutants-driver.py <sha> <mutants.json> <work dir> <out dir>   (writes <out>/table.json and per-run .stdout/.stderr)
R = '/usr/local/bin/hooks/agent-output'
sha, mfile, work, out = sys.argv[1:5]
mutants = json.load(open(mfile))
os.makedirs(out, exist_ok=True); os.makedirs(work, exist_ok=True)
INNER = 'ip link set lo up && exec setpriv --bounding-set=-all --inh-caps=-all node --test tools/walkHarness.test.js'
def blob(path):
    return subprocess.run(['git', 'hash-object', path], capture_output=True, text=True).stdout.strip()
def run(tag, patch, control_tests=None):
    safe = re.sub(r'[^A-Za-z0-9._-]', '_', tag)
    d = os.path.join(work, 'x-' + safe); shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    subprocess.run(f"git -C {shlex.quote(R)} archive {shlex.quote(sha)} tools/walk-harness tools/walkHarness.test.js | tar -x -C {shlex.quote(d)}", shell=True, check=True)
    os.symlink(f'{R}/tools/walk-harness/node_modules', f'{d}/tools/walk-harness/node_modules')
    row = {'id': tag}
    if patch:
        f = os.path.join(d, patch['file'].replace('walk-harness.js', 'tools/walk-harness/walk-harness.js') if not patch['file'].startswith('tools/') else patch['file'])
        row['blob_before'] = blob(f)
        s = open(f).read()
        if s.count(patch['old']) != 1: shutil.rmtree(d, ignore_errors=True); return {**row, 'outcome': 'NOT-APPLIED'}
        open(f, 'w').write(s.replace(patch['old'], patch['new']))
        row['blob_after'] = blob(f)
    tmp = tempfile.mkdtemp(prefix='qa-mx-', dir='/tmp')
    log = os.path.join(out, safe)
    with open(log + '.stdout', 'wb') as o, open(log + '.stderr', 'wb') as e:
        p = subprocess.Popen(['unshare', '-rn', 'sh', '-c', INNER], cwd=d, stdout=o, stderr=e, start_new_session=True, env=dict(os.environ, TMPDIR=tmp))
        try: code = p.wait(timeout=600)
        except subprocess.TimeoutExpired:
            os.killpg(p.pid, signal.SIGKILL); p.wait(); code = 'killed-by-timeout'
        try: os.killpg(p.pid, signal.SIGKILL)
        except ProcessLookupError: pass
    shutil.rmtree(tmp, ignore_errors=True)
    txt = open(log + '.stdout', encoding='utf8', errors='replace').read()
    err = open(log + '.stderr', encoding='utf8', errors='replace').read()
    cnt = {c: next((int(l.split()[-1]) for l in txt.splitlines() if l.startswith('ℹ ' + c + ' ')), None) for c in ('tests', 'pass', 'fail')}
    tail = txt.split('✖ failing tests:')[-1] if '✖ failing tests:' in txt else ''
    failing = [l[2:].rsplit(' (', 1)[0] for l in tail.splitlines() if l.startswith('✖ ')]
    shutil.rmtree(d, ignore_errors=True)
    if not patch: outcome = 'CONTROL-PASS' if code == 0 and cnt['fail'] == 0 else 'CONTROL-FAILED'
    elif code == 'killed-by-timeout': outcome = 'KILLED'
    elif code == 0: outcome = 'SURVIVED'
    elif not cnt['tests'] and re.search(r'SyntaxError|Cannot find module|ReferenceError: \w+ is not defined', txt + err): outcome = 'STILLBORN'
    elif cnt['tests'] == control_tests: outcome = 'KILLED'
    else: outcome = 'ABORTED'
    return {**row, 'exit': code, **cnt, 'outcome': outcome, 'failing': failing}
rows = [run('control', None)]
print(json.dumps(rows[-1]), flush=True)
if rows[0]['outcome'] == 'CONTROL-PASS':
    for m in mutants:
        rows.append({**run(m['id'], m, rows[0]['tests']), 'op': m['op'], 'line': m['line'], 'text': m['text'][:160]}); print(json.dumps(rows[-1]), flush=True)
        json.dump(rows, open(os.path.join(out, 'table.json'), 'w'), indent=1)
json.dump({'sha': sha, 'mutants_file': mfile, 'mutants_blob': blob(mfile), 'driver_blob': blob(__file__), 'rows': rows}, open(os.path.join(out, 'table.json'), 'w'), indent=1)
