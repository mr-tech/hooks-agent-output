import json, glob, os, re, sys
# usage: kill-kinds.py <run dir> ... ; per mutant: outcome, count of assertion failures and unhandled errors in its stdout
for d in sys.argv[1:]:
    t = json.load(open(glob.glob(os.path.join(d, 'mutation-table-*.json'))[0]))
    for i, m in enumerate(t['mutants'], 1):
        out = ''.join(open(p, encoding='utf8', errors='replace').read() for p in glob.glob(os.path.join(d, f'*-mutant-{i}.std*')))
        a = len(re.findall(r'AssertionError', out)); u = len(re.findall(r'Unhandled (Error|Rejection)', out))
        print(f"{os.path.basename(d)}\t{i}\t{m.get('outcome')}\tassertion={a}\tunhandled={u}\t{m.get('id')}")
