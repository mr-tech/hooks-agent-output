# Record hits on the Slate mechanism terms

## Commands

Listing, run from `/usr/local/bin/hooks/agent-output`:

```
grep -rl -E 'normalizeNode|withNormalizeNode|getInitialValue|emojiLift|codeFence|quoteMarker|quotePrefix|startCodeBlock|codeBlock|blockQuote|slate-history|126 iterations|Could not completely normalize|SlateEditor' architecture
grep -rl -E 'normalizeNode|withNormalizeNode|getInitialValue|emojiLift|codeFence|quoteMarker|quotePrefix|startCodeBlock|codeBlock|blockQuote|slate-history|126 iterations|Could not completely normalize|SlateEditor' research
grep -rl -E 'normalizeNode|withNormalizeNode|getInitialValue|emojiLift|codeFence|quoteMarker|quotePrefix|startCodeBlock|codeBlock|blockQuote|slate-history|126 iterations|Could not completely normalize|SlateEditor' planning
grep -rl -E 'normalizeNode|withNormalizeNode|getInitialValue|emojiLift|codeFence|quoteMarker|quotePrefix|startCodeBlock|codeBlock|blockQuote|slate-history|126 iterations|Could not completely normalize|SlateEditor' roadmap
```

Per-file hit count, status and title, run over the files the listing returned:

```
P='normalizeNode|withNormalizeNode|getInitialValue|emojiLift|codeFence|quoteMarker|quotePrefix|startCodeBlock|codeBlock|blockQuote|slate-history|126 iterations|Could not completely normalize|SlateEditor'
for f in $(grep -rl -E "$P" architecture research planning roadmap); do
  s=$(grep -m1 '^Status:' "$f"); c=$(grep -c -E "$P" "$f"); t=$(grep -m1 '^# ' "$f")
  echo "$f | ${s:-NO-STATUS-LINE} | hits=$c | $t"
done
```

Hit count is the number of matching lines (`grep -c`). Status is the frontmatter `Status:` line. Title is the first `# ` heading.

## Per-directory file counts

| Directory | Files naming a term |
|---|---|
| `architecture/` (includes `architecture/closed/`) | 7 (2 at top level, 5 in `closed/`) |
| `research/` (includes `research/closed/`) | 4 (2 at top level, 2 in `closed/`) |
| `planning/` (includes `planning/closed/`) | 8 (1 at top level, 7 in `closed/`) |
| `roadmap/` | 0 (directory exists; `grep -rl` returned no file) |

## Files

### architecture/

| Path | Status | Hits | Title |
|---|---|---|---|
| `/usr/local/bin/hooks/agent-output/architecture/website.md` | Status: Active | 8 | # website — architecture record |
| `/usr/local/bin/hooks/agent-output/architecture/system-architecture.md` | Status: Active | 5 | # System Architecture — Hooks.gg |

### architecture/closed/

| Path | Status | Hits | Title |
|---|---|---|---|
| `/usr/local/bin/hooks/agent-output/architecture/closed/019-slate-formatting-discord-engine-architecture-findings.md` | Status: Resolved | 69 | # 019 — architecture conformance: Slate formatting on Discord's engine |
| `/usr/local/bin/hooks/agent-output/architecture/closed/slate-formatting-preview-architecture-findings.md` | Status: Resolved | 3 | # Slate formatting effort — use Discord's formatter, or test against it (OQ-4) |
| `/usr/local/bin/hooks/agent-output/architecture/closed/015-bug-evaluation-fixes-architecture-findings.md` | Status: Resolved | 2 | # Architecture Findings — Plan 015: Bug-evaluation fixes (conformance pass) |
| `/usr/local/bin/hooks/agent-output/architecture/closed/004-lazy-loading-architecture-findings.md` | Status: Active | 2 | # Architecture Findings — Plan 004: Lazy Loading & Preload Overhaul |
| `/usr/local/bin/hooks/agent-output/architecture/closed/018-next-upgrade-save-size-cap-architecture-findings.md` | Status: Resolved | 1 | # Architecture Findings — Plan 018: Next.js 16.4.6 and the save-list cap (conformance pass) |

### research/

| Path | Status | Hits | Title |
|---|---|---|---|
| `/usr/local/bin/hooks/agent-output/research/codebase-bug-evaluation-2026-11-08.md` | Status: Active | 6 | # Codebase bug evaluation — intention vs execution, rated for ease of fix and severity |
| `/usr/local/bin/hooks/agent-output/research/competitive-feature-landscape-2026-11-08.md` | Status: Active | 2 | # Research — competitive feature landscape: what competitors offer, where Hooks.gg stands, and which features belong on a roadmap |

### research/closed/

| Path | Status | Hits | Title |
|---|---|---|---|
| `/usr/local/bin/hooks/agent-output/research/closed/slate-editor-design-2026-11-25.md` | Status: Answered | 36 | # Is there a better design for the website's message editor, and what would adopting it change for plan 019? |
| `/usr/local/bin/hooks/agent-output/research/closed/slate-formatting-discord-oracle-2026-11-23.md` | Status: Answered | 7 | # Which oracle can tell the Slate formatting effort "what Discord does"? |

### planning/

| Path | Status | Hits | Title |
|---|---|---|---|
| `/usr/local/bin/hooks/agent-output/planning/slate-editor-rebuild-sizing-2026-11-25.md` | Status: Active | 17 | # Sizing: rebuilding the editor's Slate layer on Discord's model, as an effort after plan 019's release |

### planning/closed/

| Path | Status | Hits | Title |
|---|---|---|---|
| `/usr/local/bin/hooks/agent-output/planning/closed/019-slate-formatting-discord-engine.md` | Status: Released | 68 | # 019 — Slate formatting: one Discord engine for the preview and the editor, with a Discord-derived fuzzer |
| `/usr/local/bin/hooks/agent-output/planning/closed/004-lazy-loading-preload-overhaul.md` | Status: Released | 4 | # Plan 004: Lazy Loading & Preload Overhaul (Revised) |
| `/usr/local/bin/hooks/agent-output/planning/closed/015-bug-evaluation-fixes.md` | Status: Released | 4 | # Plan 015 — Bug-evaluation fixes (website, preview-image-generator) |
| `/usr/local/bin/hooks/agent-output/planning/closed/005-user-reported-bug-fixes.md` | Status: Committed | 2 | # Plan 005 — User-Reported Bug Fixes |
| `/usr/local/bin/hooks/agent-output/planning/closed/001-components-v2-state-management.md` | Status: Released | 2 | # Plan 001 — Discord Components V2 State Management |
| `/usr/local/bin/hooks/agent-output/planning/closed/018-next-upgrade-save-size-cap.md` | Status: Released | 1 | # Plan 018 — Next.js 16.4.6 and the save-list cap (H-002, M-001) |
| `/usr/local/bin/hooks/agent-output/planning/closed/003-actions-menu-critique-remediation.md` | Status: Released | 1 | # Plan 003 — ActionsMenu Critique Remediation |

### roadmap/

No file in `/usr/local/bin/hooks/agent-output/roadmap/` names a term.
