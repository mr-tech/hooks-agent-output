// usage: node make-amended.js <pnpm-audit.json> <dispositions.json> <out amended.json> <out notes.txt>
// Builds the complete replacement value of each already-dispositioned key whose advisory also
// installs under paracord, naming every version the audit lists for it. Fails unless each value
// names exactly the audit's installed versions. Also writes a sweep of the older keys: which of
// them still match an advisory, and which of those name a chain that is no longer installed.
const fs = require('fs');
const [,, auditPath, dispPath, outJson, outNotes] = process.argv;
const j = JSON.parse(fs.readFileSync(auditPath, 'utf8'));
const disp = JSON.parse(fs.readFileSync(dispPath, 'utf8'));

const byKey = new Map();
for (const a of Object.values(j.advisories)) {
  const key = `${a.module_name}|${a.github_advisory_id}`;
  const e = byKey.get(key) || new Map();
  for (const f of a.findings) { const s = e.get(f.version) || new Set(); f.paths.forEach(p => s.add(p)); e.set(f.version, s); }
  byKey.set(key, e);
}

const PROBE = "requiring paracord and constructing its Api in an export of 4dcbf7d loads 0 files of ";
const YAML_CHAIN = "pm2 requires yamljs only inside Common.parseConfig (lib/Common.js), its config-file parser, and yamljs requires glob only in its two command-line scripts (cli/json2yaml.js, cli/yaml2json.js). The site calls no pm2 method; " + PROBE + "yamljs, glob, minimatch or brace-expansion.";
const BRACE = "Never loaded. The one installed copy in the advisory's range, 1.1.11, is under paracord > pm2 > yamljs > glob > minimatch. " + YAML_CHAIN;
const MINI = "Never loaded. The one installed copy in the advisory's range, 3.1.2, is under paracord > pm2 > yamljs > glob. " + YAML_CHAIN;
const WS_746 = "Never loaded. Installed under paracord > pm2 > @pm2/agent, which requires ws only in src/transporters/WebsocketTransport.js, part of its InteractorDaemon process; " + PROBE + "it.";
const WS_759 = "The 7.5.9 copy belongs to webpack-bundle-analyzer, which @next/bundle-analyzer requires only when ANALYZE=true on a webpack build.";
const WS_8130_LOAD = "Loaded on the server: paracord's root entry requires its Gateway modules (clients/Gateway/structures/Websocket.js and Session.js), which require ws. @vercel/functions also imports it, dynamically, inside its websocket helper, which the website never calls (it imports only waitUntil). ";
const WS_NONE = "No WebSocket server or client is ever created: the site imports only Api and isApiError from paracord, so paracord's Gateway, its only user of ws, is never constructed.";
const WS_8130 = {
  'GHSA-3h5v-q93c-6h6q': WS_8130_LOAD + "The advisory needs a ws server receiving a request. " + WS_NONE,
  'GHSA-96hv-2xvq-fx4p': WS_8130_LOAD + "The advisory needs an open WebSocket connection whose peer sends the fragments. " + WS_NONE,
};
const UUID_340 = "Never loaded. Installed under paracord > pm2 > @pm2/io > @opencensus/core, and pm2 requires @pm2/io only in lib/API/Serve.js and lib/ProcessUtils.js, files that run inside processes pm2 launches; " + PROBE + "@pm2/io, @opencensus or uuid.";
const UUID_832 = "The advisory needs v3, v5 or v6 called with a caller-supplied buffer. The two users of this copy call v4() with no argument: the AWS retry middleware (@smithy/middleware-retry retryMiddleware.js and StandardRetryStrategy.js) and next-auth's jwt/index.js.";

const out = {};
const expectVersions = (key, want) => {
  const got = [...byKey.get(key).keys()].sort().join(',');
  if (got !== want) throw new Error(`${key}: audit lists ${got}, judged ${want}`);
};
const targets = [...byKey].filter(([k, e]) => (k in disp) && [...e.values()].some(s => [...s].some(p => p.startsWith('.>paracord>')))
  && ['brace-expansion', 'minimatch', 'ws', 'uuid'].includes(k.split('|')[0])).map(([k]) => k).sort();
for (const key of targets) {
  const [mod, ghsa] = key.split('|');
  if (mod === 'brace-expansion') { expectVersions(key, '1.1.11'); out[key] = { disp: 'UNLOADED', ships: 'none', how: BRACE }; }
  else if (mod === 'minimatch') { expectVersions(key, '3.1.2'); out[key] = { disp: 'UNLOADED', ships: 'none', how: MINI }; }
  else if (mod === 'ws') {
    expectVersions(key, '7.4.6,7.5.9,8.13.0'); if (!WS_8130[ghsa]) throw new Error('ws ' + key);
    out[key] = { disp: 'UNLOADED 7.4.6; BUILD 7.5.9; ABSENT 8.13.0', ships: 'none 7.4.6; build 7.5.9; server 8.13.0', how: `7.4.6: ${WS_746} | 7.5.9: ${WS_759} | 8.13.0: ${WS_8130[ghsa]}` };
  } else if (mod === 'uuid') {
    expectVersions(key, '3.4.0,8.3.2');
    out[key] = { disp: 'UNLOADED 3.4.0; ABSENT 8.3.2', ships: 'none 3.4.0; server 8.3.2', how: `3.4.0: ${UUID_340} | 8.3.2: ${UUID_832}` };
  }
}
fs.writeFileSync(outJson, JSON.stringify(out, null, 2) + '\n');

// sweep of the keys the 74 did not add: do they still match an advisory, and what do they name?
const mine = new Set(Object.keys(JSON.parse(fs.readFileSync(require('path').join(require('path').dirname(outJson), 'dispositions-4dcbf7d.json'), 'utf8'))));
const older = Object.keys(disp).filter(k => k.includes('|') && !mine.has(k));
const notes = [`older keys (not among the 74): ${older.length}`];
const unmatched = older.filter(k => !byKey.has(k));
notes.push(`older keys matching no advisory in the audit at 4dcbf7d: ${unmatched.length}`, ...unmatched.map(k => '  ' + k));
const prisma = older.filter(k => byKey.has(k) && /prisma/i.test(disp[k].how));
notes.push(`older keys that match an advisory and whose how names the Prisma generator chain: ${prisma.length}`, ...prisma.map(k => '  ' + k + (out[k] ? '  (amended here)' : '  (NOT amended here)')));
const versionGap = older.filter(k => byKey.has(k) && [...byKey.get(k).keys()].length > 1 && [...byKey.get(k).keys()].some(v => !(disp[k].disp + ' ' + disp[k].how).includes(v)));
notes.push(`older keys with more than one installed version where the entry leaves a version unnamed: ${versionGap.length}`, ...versionGap.map(k => '  ' + k + ' — installed ' + [...byKey.get(k).keys()].sort().join(', ') + (out[k] ? '  (amended here)' : '  (NOT amended here)')));
notes.push(`amended keys: ${Object.keys(out).length}`);
fs.writeFileSync(outNotes, notes.join('\n') + '\n');
console.log(JSON.stringify({ amended: Object.keys(out).length, bytes: fs.statSync(outJson).size }));
