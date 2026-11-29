#!/bin/sh
# QA Phase 2 suite command for mutation-run.py (walk-harness-production-writes). Run from an export root (the runner's cwd).
# Links the shared tree's harness node_modules into the export (no bwrap: Chrome does not start inside it), then runs the
# untimed suite network-isolated (unshare -rn, loopback up) with every capability dropped (setpriv), as qa/run.py does.
# TMPDIR is the runner's own, per run.
set -e
ln -s /usr/local/bin/hooks/agent-output/tools/walk-harness/node_modules tools/walk-harness/node_modules
exec unshare -rn sh -c 'ip link set lo up && exec setpriv --bounding-set=-all --inh-caps=-all node --test tools/walkHarness.test.js'
