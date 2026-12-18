import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const core = require('../assets/js/core.js');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = path.join(root, 'assets', 'data');
const files = fs.readdirSync(dataDir).filter((f) => f.endsWith('.js')).sort();

const sandbox = {};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const f of files) {
  vm.runInContext(fs.readFileSync(path.join(dataDir, f), 'utf8'), sandbox, { filename: f });
}
const vocab = sandbox.window.VOCAB;

const POS = new Set(['f', 'i', 's', 'z', 'd', 'l', 'm']);
const NO_P = new Set(['en-idioms', 'de-phrases']);
const NO_ARTICLE = new Set(['Deutschland', 'Österreich']);

test('tüm veri dosyaları yüklenir ve en az 20 kelime içerir', () => {
  assert.ok(files.length >= 14);
  for (const f of files) {
    const id = f.replace(/\.js$/, '');
    assert.ok(Array.isArray(vocab[id]), id + ' VOCAB dizisi yok');
    assert.ok(vocab[id].length >= 20, id + ' az kelime');
  }
});

test('kelime ve anlam alanları geçerli; tekrar ve eksik tür yok', () => {
  const globalWords = new Map();
  for (const f of files) {
    const id = f.replace(/\.js$/, '');
    const arr = vocab[id];
    const seenW = new Map();
    const seenTr = new Map();

    for (let i = 0; i < arr.length; i++) {
      const e = arr[i];
      const at = id + '#' + (i + 1);
      assert.equal(typeof e.w, 'string', at + ' w');
      assert.ok(e.w.trim().length > 0, at + ' w boş');
      assert.equal(typeof e.tr, 'string', at + ' tr');
      assert.ok(e.tr.trim().length > 0, at + ' tr boş');
      if (NO_P.has(id)) {
        assert.ok(e.p === undefined || POS.has(e.p), at + ' "' + e.w + '" geçersiz tür: ' + e.p);
      } else {
        assert.ok(POS.has(e.p), at + ' "' + e.w + '" geçersiz/eksik tür: ' + e.p);
      }

      if (id.startsWith('zh-')) {
        assert.equal(typeof e.py, 'string', at + ' pinyin (py) yok');
        assert.ok(e.py.trim().length > 0 && e.py === e.py.trim(), at + ' pinyin (py) boş veya boşluklu: ' + e.py);
        assert.ok(/[\u4e00-\u9fff]/.test(e.w), at + ' Çince karakter yok: ' + e.w);
      }

      if (id.startsWith('ko-')) {
        assert.equal(typeof e.rom, 'string', at + ' romanizasyon (rom) yok');
        assert.ok(e.rom.trim().length > 0 && e.rom === e.rom.trim(), at + ' rom boş veya boşluklu: ' + e.rom);
        assert.ok(!/\s{2,}/.test(e.rom) && /^[a-z0-9 '\-?!.,/]+$/.test(e.rom), at + ' rom geçersiz: ' + e.rom);
        assert.ok(/[\uac00-\ud7a3]/.test(e.w), at + ' Hangul yok: ' + e.w);
      }

      const kw = e.w.trim().toLocaleLowerCase('tr');
      assert.ok(!seenW.has(kw), at + ' tekrar eden kelime: ' + e.w + ' (önce ' + seenW.get(kw) + ')');
      seenW.set(kw, at);
      if (!globalWords.has(kw)) globalWords.set(kw, []);
      globalWords.get(kw).push(id + ':' + (i + 1));

      const kt = e.tr.toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim();
      assert.ok(!seenTr.has(kt), at + ' tekrar eden anlam: ' + e.tr);
      seenTr.set(kt, e.w);

      if (id.startsWith('de-') && id !== 'de-phrases') {
        const trimmed = e.w.trim();
        const art = /^(der|die|das)\s+(.+)$/.exec(trimmed);
        if (art) {
          assert.ok(/^[A-ZÄÖÜ]/.test(art[2]), at + ' artikelden sonra büyük harf yok: ' + e.w);
        } else if (/^[A-ZÄÖÜ]/.test(trimmed)) {
          assert.ok(NO_ARTICLE.has(trimmed), at + ' Almanca isimde artikel yok: ' + e.w);
        }
      }

      assert.ok(!/\s{2,}/.test(e.w) && e.w === e.w.trim(), at + ' fazla boşluk: ' + e.w);
      assert.notEqual(e.w, e.tr, at + ' kelime ve anlam aynı: ' + e.w);
    }

    assert.ok(seenTr.size >= 4, id + ' en az 4 farklı anlam içermeli');
  }

  const cross = [...globalWords.entries()].filter(([, places]) => {
    const levels = new Set(places.map((p) => p.split(':')[0]));
    return levels.size > 1;
  });
  assert.deepEqual(cross, [], 'çapraz seviye tekrar: ' + JSON.stringify(cross));
});

test('her kelime için yazma adayları ve soru üretimi tutarlı', () => {
  const identity = (arr) => arr.slice();
  for (const f of files) {
    const id = f.replace(/\.js$/, '');
    const arr = vocab[id];
    for (const entry of arr) {
      const cands = core.writeCandidates(entry.tr);
      assert.ok(cands.length > 0, id + ' ' + entry.w + ' aday yok');
      assert.ok(cands.includes(core.normAnswer(entry.tr)), id + ' ' + entry.w + ' tam anlam adayı yok');

      const qtype = core.resolveQtype(entry, 'write', true);
      if (core.isTypedSafe(entry)) assert.equal(qtype, 'write', id + ' ' + entry.w);
      else assert.equal(qtype, 'choice', id + ' ' + entry.w);

      const qc = core.makeQuestion(entry, arr, id, 'choice', true, identity);
      assert.equal(qc.opts.length, 4, id + ' ' + entry.w + ' seçenek sayısı');
      assert.equal(new Set(qc.opts).size, 4, id + ' ' + entry.w + ' seçenekler benzersiz değil');
      assert.equal(qc.opts[qc.answer], entry.tr, id + ' ' + entry.w + ' doğru cevap');
      assert.ok(qc.answer >= 0 && qc.answer < 4, id + ' ' + entry.w + ' cevap indeksi');

      const qr = core.makeQuestion(entry, arr, id, 'reverse', true, identity);
      assert.equal(qr.opts.length, 4, id + ' ' + entry.w + ' ters seçenek sayısı');
      assert.equal(new Set(qr.opts).size, 4, id + ' ' + entry.w + ' ters benzersiz değil');
      assert.equal(qr.opts[qr.answer], entry.w, id + ' ' + entry.w + ' ters doğru cevap');
    }
  }
});
