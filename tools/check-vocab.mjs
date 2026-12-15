/* Kelime veri denetçisi — bağımlılık yok.
   Kullanım: node tools/check-vocab.mjs
   Hata bulursa 1, yalnızca uyarı varsa 0 ile çıkar. */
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
const normTr = (s) => String(s).toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim();
const POS = new Set(['f', 'i', 's', 'z']);
let errors = 0;
let warnings = 0;
const err = (msg) => { errors++; console.log('  HATA  ' + msg); };
const warn = (msg) => { warnings++; console.log('  UYARI ' + msg); };

const expected = files.map((f) => f.replace(/\.js$/, ''));
for (const id of expected) {
  const arr = vocab[id];
  console.log('\n' + id + ': ' + (Array.isArray(arr) ? arr.length + ' kelime' : 'VERİ YOK'));
  if (!Array.isArray(arr)) { err('VOCAB["' + id + '"] bulunamadı'); continue; }
  if (arr.length < 20) warn('az kelime: ' + arr.length);

  const seenW = new Map();
  const seenTr = new Map();
  arr.forEach((e, i) => {
    const at = '#' + (i + 1);
    if (!e || typeof e.w !== 'string' || !e.w.trim()) { err(at + ' kelime boş'); return; }
    if (typeof e.tr !== 'string' || !e.tr.trim()) { err(at + ' "' + e.w + '" Türkçe anlamı boş'); return; }
    if (e.p !== undefined && !POS.has(e.p)) err(at + ' "' + e.w + '" geçersiz tür: ' + e.p);

    const kw = e.w.trim().toLocaleLowerCase('tr');
    if (seenW.has(kw)) err(at + ' tekrar eden kelime: "' + e.w + '" (önce ' + seenW.get(kw) + ')');
    else seenW.set(kw, at);

    const kt = normTr(e.tr);
    if (seenTr.has(kt)) err(at + ' tekrar eden anlam: "' + e.tr + '" (' + e.w + ' / önce ' + seenTr.get(kt) + ')');
    else seenTr.set(kt, e.w);

    // Almanca ülke adları artikel almaz (das Deutschland değil, Deutschland).
    const noArticle = new Set(['Deutschland', 'Österreich']);
    if (id.startsWith('de-') && /^[A-ZÄÖÜ]/.test(e.w.trim()) && !/^(der|die|das)\s/.test(e.w.trim()) && !noArticle.has(e.w.trim())) {
      warn(at + ' Almanca isimde artikel yok: "' + e.w + '"');
    }
    if (/\s{2,}/.test(e.w) || e.w !== e.w.trim()) warn(at + ' fazla boşluk: "' + e.w + '"');
    if (e.w === e.tr) warn(at + ' kelime ve anlam aynı: "' + e.w + '"');
  });

  if (seenTr.size < 4) err('4 şıklı soru için en az 4 farklı anlam gerekli, var: ' + seenTr.size);
}

const extra = Object.keys(vocab).filter((k) => !expected.includes(k));
if (extra.length) warn('dosyası olmayan seviyeler: ' + extra.join(', '));

console.log('\nSonuç: ' + errors + ' hata, ' + warnings + ' uyarı');
process.exit(errors ? 1 : 0);
