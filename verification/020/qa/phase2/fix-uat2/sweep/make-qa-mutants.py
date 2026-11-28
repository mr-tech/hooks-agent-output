# QA hand mutants for the UAT-2 fix (website 5b06c2e, src/components/SlateEditor/index.tsx).
# usage: python3 -I make-qa-mutants.py <index.tsx at 5b06c2e> <out.json>
import json, sys
src = open(sys.argv[1]).read()
F = 'src/components/SlateEditor/index.tsx'
REPORT = "    reported.current = text;\n    latestOnChange.current(text);"
IMP = "  memo, useCallback, useEffect, useId, useMemo, useRef, useState,"
# a span from the react import through changeValue, for mutants that need an import and a body edit together
i0 = src.index(IMP); i1 = src.index("  }, []);\n", src.index("const changeValue")) + len("  }, []);\n")
SPAN = src[i0:i1]
def span(new_imp, f):
    s = SPAN.replace(IMP, new_imp, 1); return f(s)
M = [
 dict(id="Q-1 the report arrives two tasks late", why="AC-2.4 member limb (b): a report still pending after one task must redden the settle case",
      old=REPORT, new="    reported.current = text;\n    setTimeout(() => { setTimeout(() => { latestOnChange.current(text); }); });"),
 dict(id="Q-2 the report inside a transition", why="QAF-22 deferral form: startTransition",
      old=SPAN, new=span("  memo, startTransition, useCallback, useEffect, useId, useMemo, useRef, useState,",
        lambda s: s.replace(REPORT, "    reported.current = text;\n    startTransition(() => { latestOnChange.current(text); });"))),
 dict(id="Q-3 the report deferred to a microtask", why="QAF-22 deferral form; the implementer's survivor, re-run",
      old=REPORT, new="    reported.current = text;\n    queueMicrotask(() => { latestOnChange.current(text); });"),
 dict(id="Q-4 the effect hop restored behind a timer", why="QAF-22 hiding form: the passive-effect report, deferred to a timer",
      old=SPAN, new=span(IMP, lambda s: s.replace(
        "    if (text === reported.current) return;\n    reported.current = text;\n    latestOnChange.current(text);\n",
        "    void text;\n").replace(
        "  useEffect(() => { latestOnChange.current(reported.current); }, []);",
        "  const hopText = flattenNodeText(descendants);\n  useEffect(() => { const t = setTimeout(() => { latestOnChange.current(hopText); }); return () => { clearTimeout(t); }; }, [hopText]);"))),
 dict(id="Q-5 the onChange of the first render, not the latest", why="useLatest's guard: the report reaches the parent's current onChange",
      old="    latestOnChange.current(text);\n  }, []);", new="    onChange(text);\n  }, []);"),
 dict(id="Q-6 the text remembered after the report, not before", why="coupling: reported.current set before the call (a re-entrant report)",
      old=REPORT, new="    latestOnChange.current(text);\n    reported.current = text;"),
 dict(id="Q-7 the mount report from the first render's onChange", why="the mount report reads the latest onChange",
      old="  useEffect(() => { latestOnChange.current(reported.current); }, []);", new="  useEffect(() => { onChange(reported.current); }, []);"),
]
for m in M:
    assert src.count(m['old']) == 1, m['id']; assert m['old'] != m['new'], m['id']; m['file'] = F
json.dump(M, open(sys.argv[2], 'w'), ensure_ascii=False, indent=1)
print(len(M), 'mutants')
