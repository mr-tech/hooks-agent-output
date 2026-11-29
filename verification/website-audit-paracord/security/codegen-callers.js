// usage: node codegen-callers.js <export dir> <out file>
// Requires paracord from the export and records, for every call of protobufjs's code generator,
// the protobufjs function that called it and the first frame outside protobufjs.
const Module = require('module'); const path = require('path'); const fs = require('fs');
const [exportDir, outFile] = process.argv.slice(2);
const callers = new Map(); let total = 0;
Error.stackTraceLimit = 60;
const short = l => l.trim().replace(/^at /, '').replace(/\(?\/.*node_modules\/\.pnpm\/[^/]+\/node_modules\//, '(').replace(exportDir, '<export>');
const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  let file = null; try { file = Module._resolveFilename(request, parent, isMain); } catch (e) {}
  const result = origLoad.apply(this, arguments);
  if (file && /@protobufjs\/codegen\/index\.js$/.test(file) && typeof result === 'function' && !result.__counted) {
    const wrapped = function () {
      total++;
      const frames = new Error().stack.split('\n').slice(2);
      const inner = short(frames[0] || '?');
      const outer = short(frames.find(f => !/node_modules\/(protobufjs|@protobufjs)\//.test(f) && /node_modules/.test(f)) || '?');
      const k = inner + '  <=  ' + outer; callers.set(k, (callers.get(k) || 0) + 1);
      return result.apply(this, arguments);
    };
    Object.assign(wrapped, result); wrapped.__counted = true; return wrapped;
  }
  return result;
};
const req = Module.createRequire(path.join(exportDir, 'package.json'));
req('paracord');
const lines = [`protobufjs code generator calls during require('paracord'): ${total}`];
for (const [k, n] of [...callers].sort((a, b) => b[1] - a[1])) lines.push(`${n}\t${k}`);
fs.writeFileSync(outFile, lines.join('\n') + '\n');
setTimeout(() => process.exit(0), 300);
