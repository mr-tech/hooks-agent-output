#!/usr/bin/env python3
"""usage: python3 -I bench-base.py <an7/summary.txt> <an9/an9a-abba2-summary.txt> <out.json>

Builds the base readings the editor's timed bench (withPasses.fence-and-quote-time.bench.ts) reads through
EDITOR_BENCH_BASE: `ceiling` from AN-7's "other-lines ceiling" section (48eb60a's median per fill, size and member),
`history` from AN-9's ABBA summary (the mean of the two base readings per member, undo and redo).
"""
import json
import re
import sys

an7, an9, out = sys.argv[1:4]

ceiling = {}
section = None
for line in open(an7, encoding='utf-8'):
    if line.startswith('## '):
        section = line
        continue
    if section and 'other-lines ceiling' in section:
        m = re.match(r'^(\w+)\s+(\d+)\s+(.+?)\s+base\s+([\d.]+)\s+proto\s', line)
        if m:
            ceiling[f'{m.group(1)}|{m.group(2)}|{m.group(3)}'] = float(m.group(4))

history = {}
kind = None
for line in open(an9, encoding='utf-8'):
    if line.startswith('# undo'):
        kind = 'undo'
    elif line.startswith('# redo'):
        kind = 'redo'
    elif kind:
        m = re.match(r'^\s*(\d+)\s+(.+?)\s+base\s+([\d.]+)\s+([\d.]+)\s+form', line)
        if m:
            key = f'emoji|{m.group(1)}|{m.group(2)}'
            history.setdefault(key, {})[kind] = (float(m.group(3)) + float(m.group(4))) / 2

json.dump({'ceiling': ceiling, 'history': history}, open(out, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(f'ceiling={len(ceiling)} history={len(history)}')
