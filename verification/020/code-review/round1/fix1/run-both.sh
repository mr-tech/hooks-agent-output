#!/bin/sh
# Code review 020 M2 Round 1 fix sub-entry: the two Round 1 probes, in sequence, at website e75fb7c.
here=$(cd "$(dirname "$0")" && pwd)
sh "$here/run-handler-wiring.sh"; echo "handler-wiring exit $?"
sh "$here/run-red-evidence.sh"; echo "red-evidence exit $?"
