# usage: python3 -I pass-set-compare.py <base offline.json> <fix offline.json>
# Per-file pass sets compared by path membership (the export prefix stripped). Control: a self-comparison moves 0 files.
import json,sys,re
def load(p):
    d=json.load(open(p)); r={}
    for t in d['testResults']:
        k=re.sub(r'^.*?/scratchpad/[^/]+/','',t['name'])
        r[k]=sorted(a['fullName'] for a in t['assertionResults'] if a['status']=='passed')
    return r
a,b=load(sys.argv[1]),load(sys.argv[2])
print('control self-comparison moved', sum(1 for k in a if a[k]!=a[k]))
print('files', len(a), len(b)); print('only base', sorted(set(a)-set(b))); print('only fix', sorted(set(b)-set(a)))
for k in sorted(k for k in set(a)&set(b) if a[k]!=b[k]):
    print('moved', k, len(a[k]), '->', len(b[k])); print('  added', sorted(set(b[k])-set(a[k]))); print('  removed', sorted(set(a[k])-set(b[k])))
print('total passed', sum(map(len,a.values())), sum(map(len,b.values())))
