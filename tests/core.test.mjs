import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const core = require('../assets/js/core.js');

const identity = (arr) => arr.slice();

test('tarih yardımcıları ay/yıl geçişini doğru hesaplar', () => {
  assert.equal(core.dateStr(new Date(2026, 11, 15)), '2026-12-15');
  assert.equal(core.addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(core.addDays('2024-02-28', 1), '2024-02-29');
  assert.equal(core.addDays('2025-03-01', -1), '2025-02-28');
  assert.equal(core.addDays('2026-01-01', -1), '2025-12-31');
});

test('Türkçe normalizasyon ve cevap temizliği', () => {
  assert.equal(core.normTr('İSTANBUL'), 'istanbul');
  assert.equal(core.normTr('IŞIK'), 'ışık');
  assert.equal(core.normAnswer('  Önkoşul!  '), 'önkoşul');
  assert.equal(core.normAnswer('Bir şey, başka (açıklama).'), 'bir şey başka açıklama');
  assert.equal(core.normForeign('Straße'), 'strasse');
  assert.equal(core.normForeign('Give up!'), 'give up');
});

test('düzenleme mesafesi ve tek harf toleransı', () => {
  assert.equal(core.editDistance('kitap', 'kitap'), 0);
  assert.equal(core.editDistance('kitap', 'kitapl'), 1);
  assert.equal(core.editDistance('kitap', 'kalem'), 4);
  assert.equal(core.isOneTypo('gulmek', 'gülmek'), true);
  assert.equal(core.isOneTypo('tamamen', 'farkli'), false);
  assert.equal(core.isOneTypo('ab', 'abc'), false);
  assert.equal(core.isOneTypo('calismk', 'calismak'), true);
});

test('cleanWord parantezli açıklamayı kaldırır', () => {
  assert.equal(core.cleanWord('run (something)'), 'run');
  assert.equal(core.cleanWord('  der Baum (Bäume) '), 'der Baum');
});

test('Türkçe arama katlama', () => {
  assert.equal(core.foldTr('ÖĞRETMEN'), 'ogretmen');
  assert.equal(core.foldTr('Çalışıyor musun?'), 'calisiyor musun?');
  assert.equal(core.foldTr('Güneş ışığı'), 'gunes isigi');
  assert.equal(core.foldTr('İstanbul'), 'istanbul');
});

test('writeCandidates parantez ve virgüllü eş anlamlıları kabul eder', () => {
  const c1 = core.writeCandidates('önkoşul (şart)');
  assert.ok(c1.includes('önkoşul'));
  assert.ok(c1.includes(core.normAnswer('önkoşul şart')));

  const c2 = core.writeCandidates('ev, konut');
  assert.ok(c2.includes('ev'));
  assert.ok(c2.includes('konut'));
  assert.ok(c2.includes('ev konut'));

  const c3 = core.writeCandidates('bakmak; görmek');
  assert.ok(c3.includes('bakmak'));
  assert.ok(c3.includes('görmek'));

  const c4 = core.writeCandidates('plan (taslak)');
  assert.ok(c4.includes('plan'));
  assert.ok(!c4.includes(''));
  assert.equal(new Set(c4).size, c4.length);
});

test('uzun ifadeler yazarak/dinleyip yazarak sorulmaz', () => {
  assert.equal(core.isTypedSafe({ w: 'ev', tr: 'konut' }), true);
  assert.equal(core.isTypedSafe({ w: 'in the long run', tr: 'uzun vadede' }), false);
  assert.equal(core.isTypedSafe({ w: 'run', tr: 'bir şeyi uzun uzun anlatmak' }), false);
  assert.equal(core.isTypedSafe({ w: 'take off', tr: 'havalanmak' }), true);
  assert.equal(core.isTypedSafe(null), false);

  const long = { w: 'in the long run', tr: 'uzun vadede' };
  const short = { w: 'laugh', tr: 'gülmek' };
  assert.equal(core.resolveQtype(long, 'write', true), 'choice');
  assert.equal(core.resolveQtype(long, 'dictate', true), 'choice');
  assert.equal(core.resolveQtype(short, 'write', true), 'write');
  assert.equal(core.resolveQtype(short, 'dictate', true), 'dictate');
  assert.equal(core.resolveQtype(short, 'dictate', false), 'write');
  assert.equal(core.resolveQtype(short, 'listen', false), 'choice');
});

test('karışık tür seçimi uzun ve sessiz durumları dışlar', () => {
  const long = { w: 'in the long run', tr: 'uzun vadede' };
  const short = { w: 'laugh', tr: 'gülmek' };
  assert.deepEqual(core.mixedQtypes(long, true).sort(), ['choice', 'listen', 'reverse']);
  assert.deepEqual(core.mixedQtypes(long, false).sort(), ['choice', 'reverse']);
  assert.deepEqual(core.mixedQtypes(short, false).sort(), ['choice', 'reverse', 'write', 'writeRev']);
  assert.equal(core.resolveQtype(short, 'writeRev', false), 'writeRev');
  assert.equal(core.resolveQtype(long, 'writeRev', false), 'choice');
  const qwr = core.makeQuestion({ w: 'laugh', tr: 'gülmek', ex: 'We laugh a lot.' }, [{ w: 'laugh', tr: 'gülmek' }], 'en-b1', 'writeRev', false, identity);
  assert.equal(qwr.qtype, 'writeRev');
  assert.equal(qwr.ex, 'We laugh a lot.');
  const seen = new Set();
  for (let i = 0; i < 200; i++) seen.add(core.pickMixedQtype(long, true));
  assert.deepEqual([...seen].sort(), ['choice', 'listen', 'reverse']);
  const picked = core.pickMixedQtype(short, true, () => 0);
  assert.equal(picked, 'choice');
});

test('makeQuestion dört farklı ve geçerli seçenek üretir', () => {
  const pool = [
    { w: 'abandon', tr: 'terk etmek' },
    { w: 'ability', tr: 'yetenek' },
    { w: 'abroad', tr: 'yurt dışında' },
    { w: 'absent', tr: 'yok' },
    { w: 'absolute', tr: 'mutlak' }
  ];
  const entry = pool[0];

  const qc = core.makeQuestion(entry, pool, 'en-b2', 'choice', true, identity);
  assert.equal(qc.qtype, 'choice');
  assert.equal(qc.opts.length, 4);
  assert.equal(new Set(qc.opts).size, 4);
  assert.equal(qc.answer, 0);
  assert.equal(qc.opts[qc.answer], entry.tr);
  assert.equal(qc.w, entry.w);
  assert.equal(qc.tr, entry.tr);

  const qr = core.makeQuestion(entry, pool, 'en-b2', 'reverse', true, identity);
  assert.equal(qr.qtype, 'reverse');
  assert.equal(qr.opts.length, 4);
  assert.equal(new Set(qr.opts).size, 4);
  assert.equal(qr.opts[qr.answer], entry.w);

  const qw = core.makeQuestion(entry, pool, 'en-b2', 'write', true, identity);
  assert.equal(qw.qtype, 'write');
  assert.equal(qw.opts, undefined);
  assert.equal(qw.p, entry.p);

  const long = { w: 'in the long run', tr: 'uzun vadede' };
  const ql = core.makeQuestion(long, pool.concat(long), 'en-b2', 'write', true, identity);
  assert.equal(ql.qtype, 'choice');
  assert.equal(ql.opts.length, 4);
});

test('writeCandidates her anlamın kendisini içerir', () => {
  for (const tr of ['gülmek', 'önkoşul (şart)', 'ev, konut', 'bir yere gitmek']) {
    const cands = core.writeCandidates(tr);
    assert.ok(cands.length > 0);
    assert.ok(cands.includes(core.normAnswer(tr)), tr);
  }
});

test('normalizeDB ekstra ilerleme alanını onarır', () => {
  const fresh = core.normalizeDB(null, '2026-12-15');
  assert.deepEqual(fresh.extra, { grammar: { answered: 0, correct: 0, byTopic: {}, favTopics: {}, notes: {}, lastTopic: '', bestTime: 0, lastScore: 0, lastTotal: 0, lastAt: '' }, cloze: { answered: 0, correct: 0, byLevel: {}, fav: {}, bestTime: 0, bestByLevel: {}, lastLevel: '', lastScore: 0, lastTotal: 0, lastAt: '' }, speaking: { scored: 0, fav: {}, history: [], lastTopic: '' }, quiz: { levelId: '', mode: '', title: '', correct: 0, total: 0, elapsed: 0, exam: false, at: '', lang: '' } });

  const fixed = core.normalizeDB({
    extra: {
      grammar: { answered: 5, correct: 9, byTopic: { 'g-to-be': { answered: 2, correct: 1 }, x: null } },
      cloze: { answered: 'x', correct: -3, byLevel: 'bozuk' },
      speaking: { scored: -1 }
    }
  }, '2026-12-15');
  assert.equal(fixed.extra.grammar.answered, 5);
  assert.equal(fixed.extra.grammar.correct, 5);
  assert.deepEqual(fixed.extra.grammar.byTopic['g-to-be'], { answered: 2, correct: 1 });
  assert.deepEqual(fixed.extra.grammar.byTopic.x, { answered: 0, correct: 0 });
  assert.deepEqual(fixed.extra.cloze, { answered: 0, correct: 0, byLevel: {}, fav: {}, bestTime: 0, bestByLevel: {}, lastLevel: '', lastScore: 0, lastTotal: 0, lastAt: '' });
  assert.equal(fixed.extra.speaking.scored, 0);

  const kept = core.normalizeDB({ extra: { grammar: { answered: 4, correct: 3, byTopic: { a: { answered: 1, correct: 1 } } } } }, '2026-12-15');
  assert.equal(kept.extra.grammar.correct, 3);
  assert.deepEqual(kept.extra.grammar.byTopic.a, { answered: 1, correct: 1 });
  assert.equal(kept.extra.cloze.answered, 0);
  assert.equal(kept.extra.speaking.scored, 0);

  const lesson = core.normalizeDB({ extra: { grammar: { byTopic: {
    'g-to-be': { answered: 6, correct: 5, card: 4, read: true },
    'g-present': { answered: 0, correct: 0, card: -2, read: 'yes' },
    'g-past': { answered: 0, correct: 0, card: 2.5, read: 1 }
  } } } }, '2026-12-15');
  assert.deepEqual(lesson.extra.grammar.byTopic['g-to-be'], { answered: 6, correct: 5, card: 4, read: true });
  assert.deepEqual(lesson.extra.grammar.byTopic['g-present'], { answered: 0, correct: 0, card: 0, read: false });
  assert.deepEqual(lesson.extra.grammar.byTopic['g-past'], { answered: 0, correct: 0, card: 0, read: false });
});

test('grammarLessonCards kural ve örnekleri kaydırmalı kartlara böler', () => {
  const parts = core.splitRuleParts('İki şeyi karşılaştırmak için -er / more kullanılır. En üstünlük için -est / most kullanılır.');
  assert.deepEqual(parts, [
    'İki şeyi karşılaştırmak için -er / more kullanılır.',
    'En üstünlük için -est / most kullanılır.'
  ]);
  assert.deepEqual(core.splitRuleParts('Bir kural; ikinci kısım. Son cümle.'), [
    'Bir kural.',
    'ikinci kısım.',
    'Son cümle.'
  ]);
  assert.deepEqual(core.splitRuleParts('第一。第二。'), ['第一。', '第二。']);

  const topic = {
    id: 'g-cmp',
    title: 'Comparatives',
    level: 'A2-B1',
    rule: 'İki şeyi karşılaştırmak için -er / more kullanılır. En üstünlük için -est / most kullanılır.',
    examples: ['This book is more interesting than that one.', 'She is the tallest in the class.'],
    quiz: [{ q: 'a' }, { q: 'b' }, { q: 'c' }]
  };
  const cards = core.grammarLessonCards(topic);
  assert.equal(cards.length, 5);
  assert.deepEqual(cards.map((c) => c.kind), ['rule', 'rule', 'example', 'example', 'ready']);
  assert.equal(cards[0].label, 'Kural 1 / 2');
  assert.equal(cards[1].body, 'En üstünlük için -est / most kullanılır.');
  assert.equal(cards[2].label, 'Örnek 1');
  assert.equal(cards[2].body, topic.examples[0]);
  assert.ok(cards[4].body.includes('3 soruluk'));
  assert.ok(topic.examples);

  const explicit = core.grammarLessonCards({
    title: 'Özel',
    rule: 'yok',
    quiz: [],
    lesson: [{ title: 'Giriş', body: 'Anlatım' }, { kind: 'example', body: 'Hello!' }]
  });
  assert.deepEqual(explicit.map((c) => c.kind), ['rule', 'example', 'ready']);
  assert.equal(explicit[0].title, 'Giriş');
  assert.equal(explicit[2].kind, 'ready');
});

test('backupSummary benzersiz kelimeleri ve seviyeleri sayar', () => {
  assert.deepEqual(core.backupSummary(null), { words: 0, levelCount: 0 });
  assert.deepEqual(core.backupSummary({}), { words: 0, levelCount: 0 });
  const db = {
    levels: {
      'en-b1': {
        known: { abandon: 1, able: 1 },
        wrong: { abandon: 2 },
        srs: { abandon: {}, able: {} },
        fav: { able: 1, brave: 1 }
      },
      'de-a1': {
        known: { 'die Zeit': 1 },
        wrong: {},
        srs: {},
        fav: {}
      },
      'en-b2': { known: {} }
    }
  };
  assert.deepEqual(core.backupSummary(db), { words: 4, levelCount: 2 });
});


