// usage: node list-undispositioned.js <pnpm-audit.json> <dispositions.json> <inbox.md> <out-prefix>
// Lists every advisory in the audit with no "<module>|<GHSA>" key in the dispositions file,
// compares that set with the keys the inbox entries name, and dumps each advisory's overview.
const fs = require('fs');
const [,, auditPath, dispPath, inboxPath, outPrefix] = process.argv;
const j = JSON.parse(fs.readFileSync(auditPath, 'utf8'));
const disp = JSON.parse(fs.readFileSync(dispPath, 'utf8'));
const inbox = fs.readFileSync(inboxPath, 'utf8');
const adv = Object.values(j.advisories);
const order = { critical: 0, high: 1, moderate: 2, low: 3, info: 4 };
const clean = s => String(s == null ? '' : s).replace(/[\t\n\r]+/g, ' ');
const missing = adv.filter(a => !(`${a.module_name}|${a.github_advisory_id}` in disp));
missing.sort((a, b) => a.module_name.localeCompare(b.module_name) || order[a.severity] - order[b.severity] || a.github_advisory_id.localeCompare(b.github_advisory_id));
const inboxKeys = new Set();
const re = /`pnpm audit --prod` lists (\S+) (GHSA-[0-9a-z-]+) \((\w+), /g;
let m; while ((m = re.exec(inbox))) inboxKeys.add(`${m[1]}|${m[2]}`);
const missKeys = new Set(missing.map(a => `${a.module_name}|${a.github_advisory_id}`));
const rows = [['key', 'severity', 'cvss', 'vulnerable_versions', 'patched_versions', 'installed', 'paths', 'title'].join('\t')];
const ov = [];
for (const a of missing) {
  const per = a.findings.map(f => `${f.version}: ${f.paths.join(' , ')}`).join(' ; ');
  const versions = [...new Set(a.findings.map(f => f.version))];
  rows.push([`${a.module_name}|${a.github_advisory_id}`, a.severity, a.cvss && a.cvss.score, a.vulnerable_versions, a.patched_versions, versions.join(','), per, a.title].map(clean).join('\t'));
  ov.push(`=== ${a.module_name}|${a.github_advisory_id} (${a.severity}; vulnerable ${a.vulnerable_versions}; installed ${versions.join(', ')})\n${a.title}\n${String(a.overview || '').slice(0, 1500)}\n`);
}
fs.writeFileSync(outPrefix + '-undispositioned.tsv', rows.join('\n') + '\n');
fs.writeFileSync(outPrefix + '-undispositioned-overviews.txt', ov.join('\n'));
const sev = {}; for (const a of missing) sev[a.severity] = (sev[a.severity] || 0) + 1;
const mod = {}; for (const a of missing) mod[a.module_name] = (mod[a.module_name] || 0) + 1;
const nonParacord = missing.filter(a => a.findings.some(f => f.paths.some(p => !p.startsWith('.>paracord>')))).map(a => a.module_name + '|' + a.github_advisory_id);
console.log(JSON.stringify({
  auditAdvisories: adv.length, dispositionKeys: Object.keys(disp).filter(k => k.includes('|')).length,
  undispositioned: missing.length, bySeverity: sev, byModule: mod, inboxKeys: inboxKeys.size,
  inAuditNotInbox: [...missKeys].filter(k => !inboxKeys.has(k)), inInboxNotAudit: [...inboxKeys].filter(k => !missKeys.has(k)),
  undispositionedWithNonParacordPath: nonParacord,
}, null, 1));
