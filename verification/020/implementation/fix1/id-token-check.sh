#!/bin/sh
# Implementer 020 M2 fix round, copied from code-review/round1/id-token-check.sh with the range as arguments: the ID-token and basename checks convention-check.js skipped (its SKIP line), over the test-directory
# files the range 48eb60a..5bdb967 added, modified or renamed. Domains: basenames; lines holding an it/describe/test call; comment
# lines. Blind spot: a title split over lines, with the token on a line that holds no such call. Positive control at the end.
# Usage: sh id-token-check.sh <base> <tip> > out.txt
set -u
B="${1:?base}"; T="${2:?tip}"
G="git -C /usr/local/bin/hooks/website"
RE='\b(m|ms|cr|qa|qaf|fqa|f-qa|ec|d|l|plan|rider)-?[0-9]+[a-z]?\b|\b0[0-9]{2}\b|\b[0-9]{4}-[0-9]{2}-[0-9]{2}\b'
files=$($G diff --name-only --diff-filter=AMR "$B" "$T" -- 'src/**/__tests__/**')
echo "files: $(printf '%s\n' "$files" | grep -c .)"
echo "--- basename hits:"
printf '%s\n' "$files" | xargs -n1 basename | grep -i -E "$RE"
echo "--- .test basenames not of the positive form:"
printf '%s\n' "$files" | xargs -n1 basename | grep -E '\.test\.tsx?$' | grep -v -E '^[A-Za-z][a-zA-Z0-9-]*\.[a-z][a-zA-Z0-9-]*\.test\.tsx?$'
echo "--- title and comment lines with a token:"
for f in $files; do
  $G show "$T:$f" | grep -n -i -E "$RE" | grep -E "(describe|it|test)(\.each[^(]*)?\(|^[0-9]+:\s*(//|\*|/\*)" | sed "s|^|$f:|" | cut -c1-220
done
echo "--- control (expect lines 1 and 2, not 3):"
printf "it('QAF-8 case', () => {});\n// see 020\nit('plain wording', () => {});\n" | grep -n -i -E "$RE"
