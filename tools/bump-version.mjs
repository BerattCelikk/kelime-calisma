/* sw.js içindeki önbellek sürümünü bir artırır.
   Kullanım: node tools/bump-version.mjs  (v1 -> v2) */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = path.join(root, 'sw.js');
const src = fs.readFileSync(file, 'utf8');
const m = /var VERSION = 'v(\d+)';/.exec(src);
if (!m) {
  console.error('sw.js içinde VERSION bulunamadı.');
  process.exit(1);
}
const next = 'v' + (parseInt(m[1], 10) + 1);
fs.writeFileSync(file, src.replace(m[0], "var VERSION = '" + next + "';"));
console.log('Service worker sürümü: v' + m[1] + ' -> ' + next);
