/* sw.js içindeki önbellek sürümünü bir artırır ve sitemap lastmod tarihini günceller.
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

const pkgPath = path.join(root, 'package.json');
if (fs.existsSync(pkgPath)) {
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  const parts = String(pkg.version || '0.0.0').split('.').map((n) => parseInt(n, 10) || 0);
  parts[2] = (parts[2] || 0) + 1;
  pkg.version = parts.join('.');
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
  console.log('package.json sürümü: -> ' + pkg.version);
}

const sitemap = path.join(root, 'sitemap.xml');
if (fs.existsSync(sitemap)) {
  const sm = fs.readFileSync(sitemap, 'utf8');
  const today = new Date().toISOString().slice(0, 10);
  const updated = sm.replace(/<lastmod>[^<]*<\/lastmod>/, '<lastmod>' + today + '</lastmod>');
  if (updated !== sm) {
    fs.writeFileSync(sitemap, updated);
    console.log('sitemap.xml lastmod: ' + today);
  }
}
