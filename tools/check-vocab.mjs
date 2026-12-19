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
const POS = new Set(['f', 'i', 's', 'z', 'd', 'l', 'm']);
const NO_P_FILES = new Set(['en-idioms', 'de-phrases']);
const NO_ARTICLE = new Set(['Deutschland', 'Österreich']);
let errors = 0;
let warnings = 0;
const err = (msg) => { errors++; console.log('  HATA  ' + msg); };
const warn = (msg) => { warnings++; console.log('  UYARI ' + msg); };

const expected = files.map((f) => f.replace(/\.js$/, ''));
const allWords = new Map();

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
    if (e.p === undefined && !NO_P_FILES.has(id)) warn(at + ' "' + e.w + '" kelime türü (p) yok');
    if (e.ex !== undefined && (typeof e.ex !== 'string' || !e.ex.trim())) err(at + ' "' + e.w + '" örnek cümle (ex) boş');
    if (e.exTr !== undefined && (typeof e.exTr !== 'string' || !e.exTr.trim())) err(at + ' "' + e.w + '" örnek çevirisi (exTr) boş');
    if (e.exTr !== undefined && (e.ex === undefined || typeof e.ex !== 'string' || !e.ex.trim())) err(at + ' "' + e.w + '" exTr var ama ex yok');
    if (id.startsWith('zh-')) {
      if (typeof e.py !== 'string' || !e.py.trim()) err(at + ' "' + e.w + '" pinyin (py) yok');
      if (!/[\u4e00-\u9fff]/.test(e.w)) err(at + ' "' + e.w + '" Çince karakter içermiyor');
    }
    if (id.startsWith('ko-')) {
      if (typeof e.rom !== 'string' || !e.rom.trim()) err(at + ' "' + e.w + '" romanizasyon (rom) yok');
      else if (e.rom !== e.rom.trim() || /\s{2,}/.test(e.rom) || !/^[a-z0-9 '\-?!.,/]+$/.test(e.rom)) err(at + ' "' + e.w + '" geçersiz romanizasyon (rom): ' + e.rom);
      if (!/[\uac00-\ud7a3]/.test(e.w)) err(at + ' "' + e.w + '" Hangul içermiyor');
    }

    const kw = e.w.trim().toLocaleLowerCase('tr');
    if (seenW.has(kw)) err(at + ' tekrar eden kelime: "' + e.w + '" (önce ' + seenW.get(kw) + ')');
    else seenW.set(kw, at);
    if (!allWords.has(kw)) allWords.set(kw, []);
    allWords.get(kw).push(id + ':' + at);

    const kt = normTr(e.tr);
    if (seenTr.has(kt)) err(at + ' tekrar eden anlam: "' + e.tr + '" (' + e.w + ' / önce ' + seenTr.get(kt) + ')');
    else seenTr.set(kt, e.w);

    if (id.startsWith('de-') && id !== 'de-phrases') {
      const trimmed = e.w.trim();
      const art = /^(der|die|das)\s+(.+)$/.exec(trimmed);
      if (art) {
        if (!/^[A-ZÄÖÜ]/.test(art[2])) warn(at + ' Almanca isimde artikelden sonra büyük harf yok: "' + e.w + '"');
      } else if (/^[A-ZÄÖÜ]/.test(trimmed) && !NO_ARTICLE.has(trimmed)) {
        warn(at + ' Almanca isimde artikel yok: "' + e.w + '"');
      }
    }
    if (/\s{2,}/.test(e.w) || e.w !== e.w.trim()) warn(at + ' fazla boşluk: "' + e.w + '"');
    if (e.w === e.tr) warn(at + ' kelime ve anlam aynı: "' + e.w + '"');
  });

  if (seenTr.size < 4) err('4 şıklı soru için en az 4 farklı anlam gerekli, var: ' + seenTr.size);
}

for (const [word, places] of allWords) {
  const levels = [...new Set(places.map((p) => p.split(':')[0]))];
  if (levels.length > 1) warn('çapraz seviye tekrar: "' + word + '" (' + places.join(', ') + ')');
}

const extra = Object.keys(vocab).filter((k) => !expected.includes(k));
if (extra.length) warn('dosyası olmayan seviyeler: ' + extra.join(', '));

console.log('\nSonuç: ' + errors + ' hata, ' + warnings + ' uyarı');
process.exit(errors ? 1 : 0);
