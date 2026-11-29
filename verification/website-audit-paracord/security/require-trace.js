// Records every file Node loads when the website's export requires a module by name.
// usage: node require-trace.js <export dir> <module name> <out file>
const Module = require('module');
const path = require('path');
const fs = require('fs');
const [exportDir, name, outFile] = process.argv.slice(2);
const loaded = new Set();
const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  let file;
  try { file = Module._resolveFilename(request, parent, isMain); } catch (e) { file = null; }
  if (file && path.isAbsolute(file)) loaded.add(fs.realpathSync(file));
  return origLoad.apply(this, arguments);
};
const req = Module.createRequire(path.join(exportDir, 'package.json'));
let err = null;
try { req(name); } catch (e) { err = e; }
const pkgs = new Map();
for (const f of loaded) {
  const m = f.match(/node_modules\/\.pnpm\/[^/]+\/node_modules\/((?:@[^/]+\/)?[^/]+)\//);
  if (!m) continue;
  let dir = f.slice(0, f.indexOf(m[0]) + m[0].length);
  let version = '?';
  try { version = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8')).version; } catch (e) {}
  const key = m[1] + '@' + version;
  pkgs.set(key, (pkgs.get(key) || 0) + 1);
}
const lines = [`require(${JSON.stringify(name)}) error: ${err ? err.message : 'none'}`, `files loaded: ${loaded.size}`, `packages loaded: ${pkgs.size}`];
for (const [k, n] of [...pkgs].sort()) lines.push(`${k}\t${n}`);
lines.push('--- files');
for (const f of [...loaded].sort()) lines.push(f.replace(exportDir, '<export>'));
fs.writeFileSync(outFile, lines.join('\n') + '\n');
setTimeout(() => process.exit(0), 200);
