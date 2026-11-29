'use strict';

const REVIEW = 'pending review at 51ba542d';
const http = require('node:http');
const zlib = require('node:zlib');

const HOST = '127.0.0.1';
const SIZE = 96;
const MAX_DELAY_MS = 60000;
const USAGE = `usage: node image-server.js --port <n>

Fixture images for a UAT walk, on ${HOST} alone. Every response carries Cache-Control: no-store.
  GET /good/<name>.png          200, a ${SIZE}x${SIZE} PNG whose colour follows <name>
  GET /slow/<ms>/<name>.png     the same PNG after <ms> milliseconds (0 to ${MAX_DELAY_MS})
  GET /missing/<anything>       404
  anything else                 404
--port 0 takes a port the system picks. The bound port is printed as "listening <port>" once it accepts.

Review state: ${REVIEW}`;

function chunk(type, data) {
  const head = Buffer.alloc(8);
  head.writeUInt32BE(data.length, 0);
  head.write(type, 4, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(zlib.crc32(Buffer.concat([head.subarray(4), data])) >>> 0, 0);
  return Buffer.concat([head, data, crc]);
}

function png(name) {
  let h = 2166136261;
  for (const ch of name) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0;
  const rgb = [h & 0xff, (h >>> 8) & 0xff, (h >>> 16) & 0xff];
  const row = Buffer.alloc(1 + SIZE * 3);
  for (let x = 0; x < SIZE; x += 1) row.set(rgb, 1 + x * 3);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(SIZE, 0);
  ihdr.writeUInt32BE(SIZE, 4);
  ihdr.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(Buffer.concat(Array(SIZE).fill(row)))),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function route(pathname) {
  const good = /^\/good\/([A-Za-z0-9._-]+)\.png$/.exec(pathname);
  if (good) return { status: 200, name: good[1], delay: 0 };
  const slow = /^\/slow\/([0-9]{1,5})\/([A-Za-z0-9._-]+)\.png$/.exec(pathname);
  if (slow && Number(slow[1]) <= MAX_DELAY_MS) return { status: 200, name: slow[2], delay: Number(slow[1]) };
  return { status: 404 };
}

function serve(port) {
  const server = http.createServer((req, res) => {
    const common = { 'Cache-Control': 'no-store', 'Access-Control-Allow-Origin': '*' };
    const r = (req.method === 'GET' || req.method === 'HEAD') ? route(new URL(req.url, `http://${HOST}`).pathname) : { status: 404 };
    if (r.status !== 200) {
      res.writeHead(404, { ...common, 'Content-Type': 'text/plain' });
      res.end(req.method === 'HEAD' ? undefined : 'not found\n');
      return;
    }
    const body = png(r.name);
    const send = () => {
      res.writeHead(200, { ...common, 'Content-Type': 'image/png', 'Content-Length': body.length });
      res.end(req.method === 'HEAD' ? undefined : body);
    };
    if (r.delay === 0) { send(); return; }
    const t = setTimeout(send, r.delay);
    res.on('close', () => clearTimeout(t));
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, HOST, () => {
      server.off('error', reject);
      resolve(server);
    });
  });
}

function main(argv) {
  if (argv.length === 1 && (argv[0] === '-h' || argv[0] === '--help')) { process.stdout.write(`${USAGE}\n`); return; }
  if (argv.length !== 2 || argv[0] !== '--port' || !/^[0-9]{1,5}$/.test(argv[1]) || Number(argv[1]) > 65535) {
    process.stderr.write(`image-server: ${USAGE}\n`);
    process.exitCode = 2;
    return;
  }
  serve(Number(argv[1])).then((server) => {
    process.stdout.write(`listening ${server.address().port}\n`);
    for (const sig of ['SIGTERM', 'SIGINT', 'SIGHUP']) process.on(sig, () => { server.close(() => process.exit(0)); server.closeAllConnections(); });
  }, (err) => {
    process.stderr.write(`image-server: cannot listen on ${HOST}:${argv[1]} (${err.code || err.message})\n`);
    process.exit(1);
  });
}

if (require.main === module) main(process.argv.slice(2));

module.exports = { png, route, serve, HOST, MAX_DELAY_MS };
