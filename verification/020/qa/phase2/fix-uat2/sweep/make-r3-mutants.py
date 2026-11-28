# QA's set at website c993b19: Round 3's generated mutants (5b06c2e..8aa08a7), QA's onClick couplings, and Q-5 and Q-7
# re-run against the committed latest-onChange case. usage: python3 -I make-r3-mutants.py <dir> <onClick.ts> <index.tsx>
import json, sys
d, onclick_p, index_p = sys.argv[1:4]
onclick = open(onclick_p).read(); index = open(index_p).read()
OC = 'src/components/SlateEditor/utils/onClick.ts'; IX = 'src/components/SlateEditor/index.tsx'
gen = json.load(open(d + '/generated-5b06c2e..8aa08a7.json'))
qa = [
 dict(id='R-1 the selection made backwards (anchor after the emoji)', file=OC,
      old='Transforms.select(editor, Editor.range(editor, before, Editor.start(editor, Path.next(path))));',
      new='Transforms.select(editor, { anchor: Editor.start(editor, Path.next(path)), focus: before });'),
 dict(id="R-2 the default not prevented, so slate-react's void click runs too", file=OC,
      old='  event.preventDefault();\n', new='\n'),
 dict(id='R-3 only the void selected, not the range around it', file=OC,
      old='Transforms.select(editor, Editor.range(editor, before, Editor.start(editor, Path.next(path))));',
      new='void before; Transforms.select(editor, Editor.range(editor, path));'),
 dict(id='R-4 the Node guard dropped', file=OC,
      old=' || !(event.target instanceof Node)) return;', new=') return;'),
 dict(id='Q-5 the onChange of the first render, not the latest', file=IX,
      old='    latestOnChange.current(text);\n  }, []);', new='    onChange(text);\n  }, []);'),
 dict(id="Q-7 the mount report from the first render's onChange", file=IX,
      old='  useEffect(() => { latestOnChange.current(reported.current); }, []);', new='  useEffect(() => { onChange(reported.current); }, []);'),
]
for m in qa:
    src = onclick if m['file'] == OC else index
    assert src.count(m['old']) == 1, m['id']
allm = gen + qa
for m in allm: m['tests'] = ['src/components/SlateEditor']
json.dump(allm, open(d + '/r3-c993b19.json', 'w'), ensure_ascii=False, indent=1); print(len(allm))
