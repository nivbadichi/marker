#!/usr/bin/env node
/* Packs a folder into assets/<name>.bin (gzip, then AES-GCM with a key from PBKDF2)
   and unpacks it again. The key is never stored: pass it in MARKER_KEY.

     MARKER_KEY=... node tools/pack.mjs unpack <empty folder outside the repo> [name]
     MARKER_KEY=... node tools/pack.mjs pack   <folder outside the repo> [name]

   name is one letter, d when left out. A new name also goes into PACKS in
   assets/gate.js, and needs a key no other pack has. All packs carry the salt
   of d.bin, so the browser derives the key once.

   The folder is a small site of the same shape as this one: index.html,
   courses.js, courses/<slug>/...  Shared files are reached through assets/. */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ITER = 2000000;            // the same number as in assets/gate.js
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8',
  json: 'application/json', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml', pdf: 'application/pdf' };

const [mode, dirArg, name = 'd'] = process.argv.slice(2);
const code = process.env.MARKER_KEY;
if (!['pack', 'unpack'].includes(mode) || !dirArg || !code || !/^[a-z]$/.test(name)) { console.error('See the comment at the top of this file.'); process.exit(1); }
const BIN = path.join(ROOT, 'assets', name + '.bin'), FIRST = path.join(ROOT, 'assets', 'd.bin');
const dir = path.resolve(dirArg);
if (dir === ROOT || dir.startsWith(ROOT + path.sep)) { console.error('The folder must be outside the repository.'); process.exit(1); }
const key = (salt) => crypto.pbkdf2Sync(code, salt, ITER, 32, 'sha256');

if (mode === 'pack') {
  const files = {};
  for (const e of fs.readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (!e.isFile()) continue;
    const full = path.join(e.parentPath, e.name);
    files[path.relative(dir, full).split(path.sep).join('/')] =
      { t: TYPES[path.extname(full).slice(1)] || 'application/octet-stream', b: fs.readFileSync(full).toString('base64') };
  }
  const salt = fs.existsSync(FIRST) ? fs.readFileSync(FIRST).subarray(0, 16) : crypto.randomBytes(16), iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', key(salt), iv);
  const body = Buffer.concat([c.update(zlib.gzipSync(JSON.stringify(files))), c.final(), c.getAuthTag()]);
  fs.writeFileSync(BIN, Buffer.concat([salt, iv, body]));
  console.log(`packed ${Object.keys(files).length} files`);
} else {
  const d = fs.readFileSync(BIN);
  const c = crypto.createDecipheriv('aes-256-gcm', key(d.subarray(0, 16)), d.subarray(16, 28));
  c.setAuthTag(d.subarray(-16));
  const files = JSON.parse(zlib.gunzipSync(Buffer.concat([c.update(d.subarray(28, -16)), c.final()])));
  for (const [p, f] of Object.entries(files)) {
    const out = path.join(dir, p);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, Buffer.from(f.b, 'base64'));
  }
  console.log(`unpacked ${Object.keys(files).length} files`);
}
