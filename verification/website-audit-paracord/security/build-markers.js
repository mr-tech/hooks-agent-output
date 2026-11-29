// usage: node build-markers.js <export dir with a finished next build> <out file> <package>... -- <label=marker>...
// For each named package: which .nft.json file traces under .next/server name it, by version.
// For each marker string: how many browser chunks and server chunks contain it.
const fs = require('fs'); const path = require('path');
const args = process.argv.slice(2); const [exportDir, outFile] = args;
const split = args.indexOf('--'); const pkgs = args.slice(2, split); const markers = args.slice(split + 1).map(a => a.split('='));
const next = path.join(exportDir, '.next');
const walk = (d, acc = []) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p, acc); else acc.push(p); } return acc; };
const serverFiles = walk(path.join(next, 'server')); const out = [];
const nft = serverFiles.filter(f => f.endsWith('.nft.json'));
out.push(`trace files (.nft.json) under .next/server: ${nft.length}`);
const hits = new Map();
for (const f of nft) for (const rel of (JSON.parse(fs.readFileSync(f, 'utf8')).files || [])) {
  const m = rel.match(/node_modules\/\.pnpm\/([^/]+)\/node_modules\/((?:@[^/]+\/)?[^/]+)\//); if (!m || !pkgs.includes(m[2])) continue;
  const k = `${m[2]}@${m[1].replace(/^.*?@(?=\d)/, '').replace(/_.*$/, '')}`; const s = hits.get(k) || new Set(); s.add(path.relative(next, f)); hits.set(k, s);
}
for (const p of pkgs) { const ks = [...hits.keys()].filter(k => k.startsWith(p + '@')); if (!ks.length) out.push(`${p}: in 0 traces`); for (const k of ks.sort()) out.push(`${k}: in ${hits.get(k).size} trace(s) — ${[...hits.get(k)].sort().slice(0, 4).join(', ')}${hits.get(k).size > 4 ? ', …' : ''}`); }
const count = (files, mk) => files.filter(f => fs.readFileSync(f).includes(mk));
const browser = walk(path.join(next, 'static')).filter(f => f.endsWith('.js')); const server = serverFiles.filter(f => f.endsWith('.js'));
out.push(`browser chunks: ${browser.length}; server chunks: ${server.length}`);
for (const [label, mk] of markers) out.push(`${label} marker ${JSON.stringify(mk)}: ${count(browser, mk).length} browser chunk(s), ${count(server, mk).length} server chunk(s)`);
fs.writeFileSync(outFile, out.join('\n') + '\n');
