// usage: node merge-by-key.js <pnpm-audit.json> <dispositions.json> <out-prefix> <overview chars>
// One row per "<module>|<GHSA>" key with no disposition: the audit's entries for that key merged.
const fs = require('fs');
const [,, auditPath, dispPath, outPrefix, nChars] = process.argv;
const j = JSON.parse(fs.readFileSync(auditPath, 'utf8'));
const disp = JSON.parse(fs.readFileSync(dispPath, 'utf8'));
const clean = s => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
const byKey = new Map();
for (const a of Object.values(j.advisories)) {
  const key = `${a.module_name}|${a.github_advisory_id}`;
  if (key in disp) continue;
  const e = byKey.get(key) || { key, module: a.module_name, entries: 0, severities: new Set(), cvss: new Set(), ranges: [], versions: new Map(), title: a.title, overview: a.overview || '' };
  e.entries++; e.severities.add(a.severity); e.cvss.add(a.cvss && a.cvss.score); e.ranges.push(`${a.vulnerable_versions} (patched ${a.patched_versions})`);
  for (const f of a.findings) { const s = e.versions.get(f.version) || new Set(); f.paths.forEach(p => s.add(p)); e.versions.set(f.version, s); }
  byKey.set(key, e);
}
const order = { critical: 0, high: 1, moderate: 2, low: 3 };
const list = [...byKey.values()].sort((a, b) => a.module.localeCompare(b.module) || a.key.localeCompare(b.key));
const rows = [['key', 'entries', 'severity', 'cvss', 'installed', 'paths_by_version', 'ranges', 'title'].join('\t')];
const ov = [];
for (const e of list) {
  const versions = [...e.versions.keys()].sort();
  const pv = versions.map(v => `${v}: ${[...e.versions.get(v)].join(' , ')}`).join(' ; ');
  rows.push([e.key, e.entries, [...e.severities].join('/'), [...e.cvss].join('/'), versions.join(','), pv, e.ranges.join(' | '), clean(e.title)].join('\t'));
  ov.push(`=== ${e.key} [${[...e.severities].join('/')}] installed ${versions.join(', ')} ; ranges ${e.ranges.join(' | ')}\n${clean(e.title)}\n${clean(e.overview).slice(0, Number(nChars))}\n`);
}
fs.writeFileSync(outPrefix + '-keys.tsv', rows.join('\n') + '\n');
fs.writeFileSync(outPrefix + '-key-overviews.txt', ov.join('\n'));
const sev = {}; for (const e of list) for (const s of e.severities) sev[s] = (sev[s] || 0) + 1;
const mod = {}; for (const e of list) mod[e.module] = (mod[e.module] || 0) + 1;
console.log(JSON.stringify({ keys: list.length, bySeverity: sev, byModule: mod, multiSeverityKeys: list.filter(e => e.severities.size > 1).map(e => e.key) }));
