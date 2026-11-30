"""Count website/.env.local values inside every object a range would push. Prints key names and counts, never a value.

usage: python3 -I env-leak-scan.py <record-repo> <base> <tip> <env-file>
"""
import re
import subprocess
import sys
from urllib.parse import urlsplit

repo, base, tip, env_path = sys.argv[1:5]


def git(*args, stdin=None):
    return subprocess.run(['git', '-C', repo, *args], input=stdin, capture_output=True, check=True).stdout


needles = {}
for line in open(env_path, encoding='utf-8'):
    m = re.match(r'\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$', line)
    if not m:
        continue
    key, value = m.group(1), m.group(2)
    if len(value) >= 2 and value[0] == value[-1] and value[0] in '"\'':
        value = value[1:-1]
    if len(value) >= 8:
        needles[key] = value.encode()
    parts = urlsplit(value) if '://' in value else None
    if parts and parts.password and len(parts.password) >= 6:
        needles[key + ' (password part)'] = parts.password.encode()

objects = [row.split(b' ')[0] for row in git('rev-list', '--objects', f'{base}..{tip}').splitlines()]
batch = git('cat-file', '--batch', stdin=b'\n'.join(objects) + b'\n')
hits = {key: 0 for key in needles}
pos = 0
read = {}
while pos < len(batch):
    end = batch.index(b'\n', pos)
    _, kind, size = batch[pos:end].split(b' ')
    body = batch[end + 1:end + 1 + int(size)]
    pos = end + 2 + int(size)
    read[kind.decode()] = read.get(kind.decode(), 0) + 1
    if kind == b'tree':
        continue
    for key, needle in needles.items():
        if needle in body:
            hits[key] += 1

print(f'range {base}..{tip}: {len(objects)} objects listed, read {dict(sorted(read.items()))}')
print(f'keys searched: {len(needles)}')
for key in sorted(needles):
    print(f'{key}: in {hits[key]} object(s)')
