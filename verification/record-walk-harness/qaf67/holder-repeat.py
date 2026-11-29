#!/usr/bin/env python3
"""Repeat the suite's holder cases in a git-archive export of <sha>, under four busy loops.

Usage: python3 -I holder-repeat.py <repo> <sha> <work dir> <out file> [runs]
Runs `node --test --test-name-pattern="holder|holds" tools/walkHarness.test.js` <runs> times (default 200), each in a new
session with output to a file and a 120 s timeout that kills the process group. Writes <out file>: one JSON object with the
run count, how many runs exited non-zero, how many printed the fake holder's null ("'object' !== 'number'"), and the titles
of any failing cases.
"""
import io, json, os, re, shutil, signal, subprocess, sys, tarfile

repo, sha, work, out = sys.argv[1:5]
runs = int(sys.argv[5]) if len(sys.argv) > 5 else 200
dest = os.path.join(work, 'export')
if os.path.exists(dest):
    shutil.rmtree(dest)
os.makedirs(dest)
data = subprocess.run(['git', '-C', repo, 'archive', sha, '--', 'tools'], check=True, capture_output=True).stdout
with tarfile.open(fileobj=io.BytesIO(data)) as t:
    t.extractall(dest, filter='data')
os.symlink(os.path.join(repo, 'tools', 'walk-harness', 'node_modules'), os.path.join(dest, 'tools', 'walk-harness', 'node_modules'))
busy = [subprocess.Popen(['node', '-e', 'for(;;){}'], start_new_session=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL) for _ in range(4)]
res = {'sha': sha, 'runs': runs, 'nonzero': 0, 'holderNull': 0, 'killed': 0, 'failing': {}}
try:
    for i in range(runs):
        log = os.path.join(work, 'run.out')
        with open(log, 'w') as fo:
            p = subprocess.Popen(['node', '--test', '--test-name-pattern=holder|holds', 'tools/walkHarness.test.js'], cwd=dest, stdout=fo, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL, start_new_session=True)
            try:
                code = p.wait(timeout=120)
            except subprocess.TimeoutExpired:
                os.killpg(p.pid, signal.SIGKILL); p.wait(); code = None; res['killed'] += 1
            try:
                os.killpg(p.pid, signal.SIGKILL)
            except ProcessLookupError:
                pass
        text = open(log).read()
        if code != 0:
            res['nonzero'] += 1
        if "'object' !== 'number'" in text:
            res['holderNull'] += 1
        tail = text.split('✖ failing tests:', 1)
        for f in (re.findall(r'^✖ (.+?) \(\d', tail[1], re.M) if len(tail) == 2 else []):
            res['failing'][f] = res['failing'].get(f, 0) + 1
finally:
    for b in busy:
        os.killpg(b.pid, signal.SIGKILL)
json.dump(res, open(out, 'w'), indent=1)
print(json.dumps(res))
