/* Meta veri ve dokümantasyon kelime sayısı denetçisi.
   Kullanım: node tools/verify-meta.mjs */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'assets', 'data');
const files = fs.readdirSync(dataDir).filter((f) => f.endsWith('.js')).sort();

const sandbox = {};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const f of files) {
  vm.runInContext(fs.readFileSync(path.join(dataDir, f), 'utf8'), sandbox, { filename: f });
}
const vocab = sandbox.window.VOCAB || {};
const counts = {};
let total = 0;
for (const f of files) {
  const id = f.replace(/\.js$/, '');
  const arr = vocab[id];
  if (!Array.isArray(arr)) {
    console.error('HATA: VOCAB["' + id + '"] yok');
    process.exit(1);
  }
  counts[id] = arr.length;
  total += arr.length;
}

let errors = 0;
const fail = (msg) => { errors++; console.log('  HATA  ' + msg); };
const ok = (msg) => console.log('  TAMAM ' + msg);

const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

// 1) README toplam ve seviye sayıları
const readme = read('README.md');
const totalRe = /- \*\*Toplam:\*\* (\d+) kelime/;
const tm = totalRe.exec(readme);
if (!tm) fail('README.md içinde "- **Toplam:** N kelime" satırı bulunamadı');
else if (parseInt(tm[1], 10) !== total) fail('README toplam: ' + tm[1] + ' != veri toplamı ' + total);
else ok('README toplam: ' + total);

const enLine = /- \*\*İngilizce:\*\*(.+)/.exec(readme);
const deLine = /- \*\*Almanca:\*\*(.+)/.exec(readme);
const zhLine = /- \*\*Çince:\*\*(.+)/.exec(readme);
const koLine = /- \*\*Korece:\*\*(.+)/.exec(readme);
const checkLine = (line, label, pairs) => {
  if (!line) { fail('README ' + label + ' satırı bulunamadı'); return; }
  for (const [name, id] of pairs) {
    const re = new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ' \\((\\d+)(?: kelime)?\\)');
    const m = re.exec(line[0]);
    if (!m) fail('README ' + label + ' içinde "' + name + '" sayısı yok');
    else if (parseInt(m[1], 10) !== counts[id]) fail('README ' + id + ': ' + m[1] + ' != ' + counts[id]);
    else ok('README ' + id + ': ' + counts[id]);
  }
};
checkLine(enLine, 'İngilizce', [
  ['B1', 'en-b1'], ['B2', 'en-b2'], ['C1', 'en-c1'], ['C2', 'en-c2'],
  ['IELTS akademik', 'en-ielts'], ['IELTS+ ileri akademik', 'en-ielts2'],
  ['iş İngilizcesi', 'en-business'], ['eşdizimler', 'en-collocations'],
  ['deyimsel fiiller', 'en-phrasal'], ['bağlantı kalıpları', 'en-phrases'], ['deyimler', 'en-idioms']
]);
checkLine(deLine, 'Almanca', [
  ['A1', 'de-a1'], ['A2', 'de-a2'], ['B1', 'de-b1'], ['B2', 'de-b2'], ['C1', 'de-c1'],
  ['iş Almancası', 'de-business'],
  ['önekli fiiller', 'de-verbs'], ['günlük kalıplar', 'de-phrases']
]);
checkLine(zhLine, 'Çince', [
  ['A1', 'zh-a1'], ['A2', 'zh-a2'], ['B1', 'zh-b1'], ['B2', 'zh-b2'], ['C1', 'zh-c1'],
  ['iş Çincesi', 'zh-business'],
  ['fiil birleşimleri', 'zh-verbs'], ['günlük kalıplar', 'zh-phrases']
]);
checkLine(koLine, 'Korece', [
  ['A1', 'ko-a1'], ['A2', 'ko-a2'], ['B1', 'ko-b1'], ['B2', 'ko-b2'], ['C1', 'ko-c1'],
  ['iş Korecesi', 'ko-business'],
  ['fiil birleşimleri', 'ko-verbs'], ['günlük kalıplar', 'ko-phrases']
]);

// 2) index.html ve manifest metinlerindeki sayılar
const checkCountText = (name, text, minMatches) => {
  const matches = [...text.matchAll(/(\d{4}) kelime/g)];
  if (matches.length < minMatches) fail(name + ' içinde "' + minMatches + '" adet "N kelime" ifadesi bekleniyordu, ' + matches.length + ' bulundu');
  let bad = 0;
  for (const m of matches) {
    if (parseInt(m[1], 10) !== total) { bad++; fail(name + ': ' + m[0] + ' != ' + total + ' kelime'); }
  }
  if (!bad && matches.length >= minMatches) ok(name + ' sayıları: ' + total + ' (' + matches.length + ' yerde)');
  if (/\b(3300|3390|3600)(?:'den fazla)?\b/.test(text)) fail(name + ' içinde eski/uyumsuz sayı ifadesi var (3300/3390/3600)');
};
const indexHtml = read('index.html');
checkCountText('index.html', indexHtml, 4);
const manifest = read('manifest.webmanifest');
checkCountText('manifest.webmanifest', manifest, 1);

// 3) index.html core.js script sırası
if (!indexHtml.includes('./assets/js/core.js')) fail('index.html core.js scriptini içermiyor');
else if (indexHtml.indexOf('./assets/js/core.js') > indexHtml.indexOf('./assets/js/app.js')) fail('core.js app.js\'ten sonra yükleniyor');
else ok('index.html core.js sırası');

// 4) sw.js core.js önbelleği
const sw = read('sw.js');
if (!sw.includes('./assets/js/core.js')) fail('sw.js SHELL listesinde core.js yok');
else ok('sw.js core.js önbelleği');

// 5) manifest kısayolları app.js ile uyumlu mu?
let manifestObj = null;
try { manifestObj = JSON.parse(manifest); } catch (e) { fail('manifest.webmanifest geçerli JSON değil'); }
if (manifestObj) {
  const shortcuts = Array.isArray(manifestObj.shortcuts) ? manifestObj.shortcuts : [];
  if (!shortcuts.length) fail('manifest.webmanifest kısayol içermiyor');
  else {
    const appSrc = read('assets/js/app.js');
    for (const s of shortcuts) {
      const m = /\?action=([a-z-]+)/.exec(s.url || '');
      if (!m) { fail('kısayol adresinde action yok: ' + s.url); continue; }
      if (!appSrc.includes("action === '" + m[1] + "'")) fail('app.js "' + m[1] + '" kısayolunu işlemiyor');
    }
    ok('manifest kısayolları: ' + shortcuts.length);
  }
  const icons = Array.isArray(manifestObj.icons) ? manifestObj.icons : [];
  for (const ic of icons) {
    const rel = String(ic.src || '').replace(/^\.\//, '');
    if (rel && !fs.existsSync(path.join(root, rel))) fail('manifest ikonu yok: ' + ic.src);
  }
}

console.log('\nSonuç: ' + errors + ' hata');
process.exit(errors ? 1 : 0);
