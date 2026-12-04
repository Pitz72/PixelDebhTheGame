// The web version of the game for Itch.io, as a zip to upload ("HTML" kind of project, "This file will be played in
// the browser"). Run it from the root of the repository:
//
//   node tools/itch/build_web.mjs           builds exe/itch/PixelDebh-<version>-web.zip
//   node tools/itch/build_web.mjs --serve   builds it, then serves it at http://localhost:8765/pixeldebh/ to try it
//   node tools/itch/build_web.mjs --serve-only   serves what was built last, without building again
//
// What it does, and why:
//  - builds with Vite into exe/itch/web (exe/ is kept out of git). The build has relative paths (vite.config.ts), so
//    it works from the sub-folder Itch.io serves a web game from; --serve tries it the same way, from /pixeldebh/.
//  - builds WITHOUT the tournament key: in a browser the key would be readable by anyone in the page, and the
//    tournaments of pixeldebh.it stay with the Windows and Linux copies. With no key the game shows no tournament
//    switch at all (services/tournament.ts). Any key in the environment or in a .env file is ignored here.
//  - checks what Itch.io asks: index.html at the top of the zip, at most 1000 files, no file over 200 MB.
// The zip is written here with Node alone (no zip program needed on the PC).
import { spawnSync } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { crc32, deflateRawSync } from 'node:zlib';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const { version } = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const outDir = join(root, 'exe', 'itch', 'web');
const zipPath = join(root, 'exe', 'itch', `PixelDebh-${version}-web.zip`);
const args = new Set(process.argv.slice(2));
const PORT = 8765;
const MAX_FILES = 1000;
const MAX_FILE_BYTES = 200 * 1024 * 1024;

function filesOf(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...filesOf(path));
    else out.push(path);
  }
  return out;
}

function build() {
  console.log(`Building the web version ${version} (no tournament key)...`);
  const env = { ...process.env, VITE_PIXELDEBH_TORNEO_CHIAVE: '' }; // an empty value wins over any .env file
  const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  const r = spawnSync(npx, ['vite', 'build', '--outDir', outDir, '--emptyOutDir'], { cwd: root, env, stdio: 'inherit', shell: process.platform === 'win32' });
  if (r.status !== 0) {
    console.error('The build failed.');
    process.exit(1);
  }
}

function check(files) {
  const problems = [];
  const index = readFileSync(join(outDir, 'index.html'), 'utf8');
  if (/(src|href)="\/(?!\/)/.test(index)) problems.push('index.html asks for a file with a path from the root');
  if (files.length > MAX_FILES) problems.push(`${files.length} files: Itch.io takes at most ${MAX_FILES}`);
  for (const f of files) {
    if (statSync(f).size > MAX_FILE_BYTES) problems.push(`${relative(outDir, f)} is over 200 MB`);
  }
  const code = files.filter(f => f.endsWith('.js')).map(f => readFileSync(f, 'utf8')).join('\n');
  // services/tournament.ts reads the key from import.meta.env and Vite writes its value in its place: a key is 64
  // lowercase hex characters, and no other string of that shape is in the game
  if (/["'`][0-9a-f]{64}["'`]/.test(code)) problems.push('a tournament key (64 hex characters) ended up in the build');
  if (problems.length) {
    for (const p of problems) console.error(`  PROBLEM: ${p}`);
    process.exit(1);
  }
}

/** A zip of the files (deflated, or stored when that is not smaller), with names relative to `base`. */
function zip(files, base) {
  const locals = [];
  const centrals = [];
  let offset = 0;
  const when = new Date();
  const dosTime = (when.getHours() << 11) | (when.getMinutes() << 5) | Math.floor(when.getSeconds() / 2);
  const dosDate = ((when.getFullYear() - 1980) << 9) | ((when.getMonth() + 1) << 5) | when.getDate();
  for (const file of files) {
    const name = Buffer.from(relative(base, file).split(sep).join('/'), 'utf8');
    const data = readFileSync(file);
    const packed = deflateRawSync(data, { level: 9 });
    const stored = packed.length >= data.length;
    const body = stored ? data : packed;
    const crc = crc32(data) >>> 0;
    const head = Buffer.alloc(30);
    head.writeUInt32LE(0x04034b50, 0);
    head.writeUInt16LE(20, 4);
    head.writeUInt16LE(0x0800, 6); // names in UTF-8
    head.writeUInt16LE(stored ? 0 : 8, 8);
    head.writeUInt16LE(dosTime, 10);
    head.writeUInt16LE(dosDate, 12);
    head.writeUInt32LE(crc, 14);
    head.writeUInt32LE(body.length, 18);
    head.writeUInt32LE(data.length, 22);
    head.writeUInt16LE(name.length, 26);
    head.writeUInt16LE(0, 28);
    locals.push(head, name, body);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(stored ? 0 : 8, 10);
    central.writeUInt16LE(dosTime, 12);
    central.writeUInt16LE(dosDate, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(body.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt32LE(offset, 42);
    centrals.push(central, name);
    offset += head.length + name.length + body.length;
  }
  const centralSize = centrals.reduce((n, b) => n + b.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, ...centrals, end]);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.webm': 'video/webm',
  '.ogg': 'audio/ogg',
  '.mp3': 'audio/mpeg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

/** Serves the build from /pixeldebh/, a sub-folder as on Itch.io: a path from the root would fail here too. */
function serve() {
  const prefix = '/pixeldebh/';
  createServer((req, res) => {
    const url = decodeURIComponent((req.url ?? '/').split('?')[0]);
    if (!url.startsWith(prefix)) {
      res.writeHead(url === '/' ? 302 : 404, url === '/' ? { Location: prefix } : {});
      return res.end(url === '/' ? '' : `Not found (outside ${prefix}): ${url}`);
    }
    const rest = url.slice(prefix.length) || 'index.html';
    const file = join(outDir, ...rest.split('/'));
    if (!file.startsWith(outDir) || !existsSync(file) || statSync(file).isDirectory()) {
      res.writeHead(404);
      return res.end(`Not found: ${url}`);
    }
    res.writeHead(200, { 'Content-Type': TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream' });
    createReadStream(file).pipe(res);
  }).listen(PORT, 'localhost', () => console.log(`Serving the web version at http://localhost:${PORT}${prefix} (Ctrl+C stops it)`));
}

if (!args.has('--serve-only')) {
  build();
  const files = filesOf(outDir);
  check(files);
  mkdirSync(dirname(zipPath), { recursive: true });
  writeFileSync(zipPath, zip(files, outDir));
  const bytes = files.reduce((n, f) => n + statSync(f).size, 0);
  console.log(`${zipPath}\n  ${files.length} files, ${(bytes / 1048576).toFixed(1)} MB unpacked, ${(statSync(zipPath).size / 1048576).toFixed(1)} MB zipped`);
}
if (args.has('--serve') || args.has('--serve-only')) {
  if (!existsSync(join(outDir, 'index.html'))) {
    console.error('Nothing built yet: run it without --serve-only first.');
    process.exit(1);
  }
  serve();
}
