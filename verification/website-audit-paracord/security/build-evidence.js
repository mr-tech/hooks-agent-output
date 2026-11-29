// usage: node build-evidence.js <export dir> <out file>
// Reads a finished `next build`: which routes' file traces name the flagged packages, and whether
// any browser chunk or server chunk carries a marker string from them.
const fs = require('fs'); const path = require('path');
const [,, exportDir, outFile] = process.argv;
const next = path.join(exportDir, '.next');
const walk = (d, acc = []) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p, acc); else acc.push(p); } return acc; };
const flagged = ['paracord', 'axios', 'follow-redirects', 'protobufjs', '@protobufjs/utf8', '@grpc/grpc-js', '@grpc/proto-loader', 'pm2', '@pm2/js-api', '@pm2/agent', '@pm2/io', 'pm2-sysmonit', 'systeminformation', 'basic-ftp', 'ip', 'semver', 'proxy-agent', 'get-uri'];
const out = [];
const serverFiles = walk(path.join(next, 'server'));
const nft = serverFiles.filter(f => f.endsWith('.nft.json'));
out.push(`trace files (.nft.json) under .next/server: ${nft.length}`);
const table = [];
for (const f of nft) {
  const files = JSON.parse(fs.readFileSync(f, 'utf8')).files || [];
  const seen = new Map();
  for (const rel of files) {
    const m = rel.match(/node_modules\/\.pnpm\/([^/]+)\/node_modules\/((?:@[^/]+\/)?[^/]+)\//);
    if (!m) continue;
    if (!flagged.includes(m[2])) continue;
    const ver = m[1].replace(/^.*?@(?=\d)/, '').replace(/_.*$/, '');
    const k = `${m[2]}@${m[2] === 'paracord' ? '3f203086' : ver}`;
    seen.set(k, (seen.get(k) || 0) + 1);
  }
  table.push([path.relative(next, f), [...seen].sort().map(([k, n]) => `${k}(${n})`).join(' ') || '-']);
}
for (const [f, s] of table.sort()) out.push(`${f}\t${s}`);
const markers = { paracord: 'DiscordBot (', axios: 'AxiosError', protobufjs: 'protobufjs', grpc: 'grpc-js', pm2: 'PM2_HOME', followRedirects: 'ERR_FR_', systeminformation: 'systeminformation', basicFtp: 'basic-ftp' };
const scan = (label, files) => {
  out.push(`--- ${label}: ${files.length} files`);
  for (const [name, mk] of Object.entries(markers)) {
    const hits = files.filter(f => fs.readFileSync(f).includes(mk));
    out.push(`${name} marker ${JSON.stringify(mk)}: ${hits.length} file(s)${hits.length ? ' — ' + hits.slice(0, 6).map(h => path.relative(next, h)).join(', ') : ''}`);
  }
};
scan('browser chunks (.next/static, *.js)', walk(path.join(next, 'static')).filter(f => f.endsWith('.js')));
scan('server chunks (.next/server, *.js)', serverFiles.filter(f => f.endsWith('.js')));
fs.writeFileSync(outFile, out.join('\n') + '\n');
