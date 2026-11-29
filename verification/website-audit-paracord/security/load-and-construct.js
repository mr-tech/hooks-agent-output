// usage: node load-and-construct.js <export dir> <out file>
// Requires paracord from the export, constructs its Api exactly as the site does (one argument),
// stays alive 3 s, then records every package loaded and how often protobufjs's code generator ran.
const Module = require('module'); const path = require('path'); const fs = require('fs');
const [exportDir, outFile] = process.argv.slice(2);
const loaded = new Set(); let codegenCalls = 0; const errors = [];
const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  let file = null;
  try { file = Module._resolveFilename(request, parent, isMain); } catch (e) {}
  const result = origLoad.apply(this, arguments);
  if (file && path.isAbsolute(file)) {
    const real = fs.realpathSync(file); loaded.add(real);
    if (/@protobufjs\/codegen\/index\.js$/.test(real) && typeof result === 'function' && !result.__counted) {
      const wrapped = function () { codegenCalls++; return result.apply(this, arguments); };
      Object.assign(wrapped, result); wrapped.__counted = true;
      return wrapped;
    }
  }
  return result;
};
process.on('uncaughtException', e => errors.push('uncaughtException: ' + e.message));
const req = Module.createRequire(path.join(exportDir, 'package.json'));
const marks = {};
const paracord = req('paracord');
marks.afterRequire = loaded.size;
const api = new paracord.Api('probe-token-not-a-secret');
marks.afterConstruct = loaded.size;
marks.hasRateLimitService = api.hasRateLimitService; marks.hasRequestService = api.hasRequestService;
setTimeout(() => {
  marks.after3s = loaded.size;
  const pkgs = new Map();
  for (const f of loaded) {
    const m = f.match(/node_modules\/\.pnpm\/[^/]+\/node_modules\/((?:@[^/]+\/)?[^/]+)\//); if (!m) continue;
    const dir = f.slice(0, f.indexOf(m[0]) + m[0].length); let v = '?';
    try { v = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8')).version; } catch (e) {}
    const k = m[1] + '@' + v; pkgs.set(k, (pkgs.get(k) || 0) + 1);
  }
  const flagged = ['axios@0.21.4', 'axios@1.6.2', 'follow-redirects@1.15.2', 'protobufjs@7.2.4', 'protobufjs@7.5.4', '@protobufjs/utf8@1.1.0', '@grpc/grpc-js@1.14.3', 'pm2@5.3.0', 'semver@6.3.0', 'systeminformation@5.21.18', 'basic-ftp@5.0.3', 'ip@1.1.8', 'ip@2.0.0'];
  const lines = [`node ${process.version}`, `files loaded: after require ${marks.afterRequire}, after new Api(token) ${marks.afterConstruct}, after 3 s ${marks.after3s}`,
    `protobufjs code generator calls: ${codegenCalls}`, `api.hasRateLimitService=${marks.hasRateLimitService} api.hasRequestService=${marks.hasRequestService}`,
    `errors: ${errors.length ? errors.join(' | ') : 'none'}`, '--- flagged packages (files loaded)'];
  for (const k of flagged) lines.push(`${k}\t${pkgs.get(k) || 0}`);
  lines.push('--- all packages loaded'); for (const [k, n] of [...pkgs].sort()) lines.push(`${k}\t${n}`);
  fs.writeFileSync(outFile, lines.join('\n') + '\n');
  process.exit(0);
}, 3000);
