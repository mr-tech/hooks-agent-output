#!/usr/bin/env python3
# QA Phase 3 step 1b (walk-harness-production-writes): the record has no tools/open-handoff-trigger-sweep.py, so this enumerates
# handoff/*.md (not closed/) with Status Open and prints each whose whole Review-Trigger value (folded lines included) matches any
# --pattern (case-insensitive regex). usage: handoff-trigger-sweep.py <record root> --pattern RE [--pattern RE ...]
import re, sys, os, glob
root = sys.argv[1]
pats = [re.compile(sys.argv[i + 1], re.I) for i, a in enumerate(sys.argv) if a == '--pattern']
opened = matched = 0
for f in sorted(glob.glob(os.path.join(root, 'handoff', '*.md'))):
    text = open(f, encoding='utf8').read()
    m = re.match(r'^---\n(.*?)\n---\n', text, re.S)
    if not m: continue
    fm = m.group(1)
    st = re.search(r'^Status:\s*(.*)$', fm, re.M)
    if not st or st.group(1).strip().strip('"') != 'Open': continue
    opened += 1
    rt = re.search(r'^Review-Trigger:(.*?)(?=^\S[^:\n]*:|\Z)', fm + '\n', re.M | re.S)
    val = ' '.join(rt.group(1).split()) if rt else ''
    if any(p.search(val) for p in pats):
        matched += 1
        print(f'{os.path.relpath(f, root)}\t{val}')
print(f'open handoffs: {opened}; matched: {matched}', file=sys.stderr)
