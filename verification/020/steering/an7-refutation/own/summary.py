import json,sys,glob,os
D=os.path.dirname(os.path.abspath(__file__))
def rows(files):
    out={}
    for f in files:
        for l in open(f):
            r=json.loads(l); out.setdefault((r['n'],r['member']),[]).append(r)
    return out
sets={'a🙂 (emoji)':(['abba-1-base','abba-4b-base'],['abba-2-proto-history','abba-3-proto-history']),
 'a (plain)':(['fill-plain-1-base','fill-plain-4-base'],['fill-plain-2-proto-history','fill-plain-3-proto-history']),
 'empty':(['fill-empty-1-base','fill-empty-4-base'],['fill-empty-2-proto-history','fill-empty-3-proto-history'])}
worst={}
for fill,(b,p) in sets.items():
    bf=[f'{D}/{x}.jsonl' for x in b if os.path.exists(f'{D}/{x}.jsonl')]; pf=[f'{D}/{x}.jsonl' for x in p if os.path.exists(f'{D}/{x}.jsonl')]
    if not bf or not pf: print(fill,'MISSING',bf,pf); continue
    B=rows(bf); P=rows(pf)
    print('##',fill,'base runs',len(bf),'proto runs',len(pf))
    for k in B:
        if k not in P: continue
        n,m=k; line=f'{n:>5} {m[:50]:<50}'
        for pr in ('edit','undo','redo'):
            bm=sum(r[pr] for r in B[k])/len(B[k]); pm=sum(r[pr] for r in P[k])/len(P[k]); ratio=pm/bm
            pairs=[]  # per-pairing ratios
            line+=f' | {pr} {bm:9.2f} {pm:9.2f} {ratio:5.2f}{"*" if ratio>1.25 else " "}'
            worst.setdefault((fill,pr),[]).append((ratio,n,m))
        fd=[r['freshDiffs'] for r in P[k]]+[r['freshDiffs'] for r in B[k]]
        bad=[x for x in fd if any(v for v in x.values())]
        ok=all(r['textsOk'] and r['restored'] for r in B[k]+P[k])
        line+=f' | freshdiff-nonzero {len(bad)} textsok {ok}'
        print(line)
for k,v in worst.items(): print('WORST',k,max(v))
