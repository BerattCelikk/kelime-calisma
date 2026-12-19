import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = {};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const rel of ['assets/js/grammar-topics.js', 'assets/js/grammar-topics-de.js', 'assets/js/grammar-topics-zh.js', 'assets/js/grammar-topics-ko.js', 'assets/js/grammar-lessons-en.js', 'assets/js/grammar-lessons-de.js', 'assets/js/grammar-lessons-zh.js', 'assets/js/grammar-lessons-ko.js', 'assets/js/cloze-questions.js', 'assets/js/cloze-questions-de.js', 'assets/js/cloze-questions-zh.js', 'assets/js/cloze-questions-ko.js', 'assets/js/speaking-topics.js', 'assets/js/speaking-topics-de.js', 'assets/js/speaking-topics-zh.js', 'assets/js/speaking-topics-ko.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const grammar = sandbox.window.GRAMMAR_TOPICS;
const cloze = sandbox.window.CLOZE_QUESTIONS;
const grammarDe = sandbox.window.GRAMMAR_TOPICS_DE;
const clozeDe = sandbox.window.CLOZE_QUESTIONS_DE;
const speakingEn = sandbox.window.SPEAKING_TOPICS;
const speakingDe = sandbox.window.SPEAKING_TOPICS_DE;
const grammarZh = sandbox.window.GRAMMAR_TOPICS_ZH;
const clozeZh = sandbox.window.CLOZE_QUESTIONS_ZH;
const speakingZh = sandbox.window.SPEAKING_TOPICS_ZH;
const grammarKo = sandbox.window.GRAMMAR_TOPICS_KO;
const clozeKo = sandbox.window.CLOZE_QUESTIONS_KO;
const speakingKo = sandbox.window.SPEAKING_TOPICS_KO;
const lessons = sandbox.window.GRAMMAR_LESSONS;

test('tüm dil ve konular için ayrıntılı ders kartları var', () => {
  const core = createRequire(import.meta.url)('../assets/js/core.js');
  for (const [name, topics] of [
    ['en', grammar],
    ['de', grammarDe],
    ['zh', grammarZh],
    ['ko', grammarKo]
  ]) {
    for (const topic of topics) {
      const explicit = lessons[topic.id];
      assert.ok(Array.isArray(explicit) && explicit.length >= 5, name + ' ' + topic.id + ' ders kartları eksik');
      assert.ok(explicit.some((c) => c.kind === 'rule' || c.kind === 'tip'), name + ' ' + topic.id + ' kural kartı yok');
      assert.ok(explicit.some((c) => c.kind === 'example'), name + ' ' + topic.id + ' örnek kartı yok');
      for (const c of explicit) {
        assert.ok(typeof c.title === 'string' && c.title.trim(), topic.id + ' kart başlığı boş');
        if (c.kind === 'rule' || c.kind === 'tip') {
          assert.ok(typeof c.body === 'string' && c.body.trim().length >= 30, topic.id + ' açıklama çok kısa');
        }
        if (c.kind === 'example') {
          assert.ok(Array.isArray(c.examples) && c.examples.length > 0, topic.id + ' örnek listesi boş');
          for (const ex of c.examples) {
            assert.ok(typeof ex.text === 'string' && ex.text.trim(), topic.id + ' örnek metni boş');
            assert.ok(typeof ex.tr === 'string' && ex.tr.trim(), topic.id + ' örnek çevirisi boş');
          }
        }
      }
      const cards = core.grammarLessonCards(topic, explicit);
      assert.ok(cards.length >= explicit.length, topic.id + ' ders kartları uygulanmadı');
      assert.equal(cards[cards.length - 1].kind, 'ready', topic.id + ' son kart hazırlık olmalı');
    }
  }
});

function coveredLevels(level) {
  const parts = String(level).split('-');
  if (parts.length === 1) return LEVELS.includes(parts[0]) ? [parts[0]] : [];
  if (parts.length !== 2) return [];
  const a = LEVELS.indexOf(parts[0]);
  const b = LEVELS.indexOf(parts[1]);
  if (a === -1 || b === -1 || a > b) return [];
  return LEVELS.slice(a, b + 1);
}

test('gramer konuları A1-C2 seviyelerini kapsar ve her konuda en az 6 soru var', () => {
  assert.ok(Array.isArray(grammar), 'GRAMMAR_TOPICS dizisi yok');
  assert.ok(grammar.length >= 22, 'en az 22 gramer konusu gerekli, var: ' + grammar.length);

  const ids = new Set();
  const coverage = new Set();
  let totalQuestions = 0;

  for (const topic of grammar) {
    assert.equal(typeof topic.id, 'string');
    assert.ok(topic.id.trim().length > 0, 'konu id boş');
    assert.ok(!ids.has(topic.id), 'tekrar eden konu id: ' + topic.id);
    ids.add(topic.id);

    assert.equal(typeof topic.title, 'string');
    assert.ok(topic.title.trim().length > 0, topic.id + ' başlık boş');
    assert.equal(typeof topic.rule, 'string');
    assert.ok(topic.rule.trim().length > 0, topic.id + ' kural boş');
    assert.ok(Array.isArray(topic.examples) && topic.examples.length >= 2, topic.id + ' en az 2 örnek cümle içermeli');

    const levels = coveredLevels(topic.level);
    assert.ok(levels.length > 0, topic.id + ' geçersiz seviye: ' + topic.level);
    levels.forEach((lv) => coverage.add(lv));

    assert.ok(Array.isArray(topic.quiz), topic.id + ' quiz dizisi yok');
    assert.ok(topic.quiz.length >= 6, topic.id + ' en az 6 soru içermeli, var: ' + topic.quiz.length);
    totalQuestions += topic.quiz.length;

    const seenQuestions = new Set();
    for (const q of topic.quiz) {
      assert.equal(typeof q.q, 'string');
      assert.ok(q.q.trim().length > 0, topic.id + ' boş soru');
      assert.ok(!seenQuestions.has(q.q), topic.id + ' tekrar eden soru: ' + q.q);
      seenQuestions.add(q.q);
      assert.ok(Array.isArray(q.options) && q.options.length === 4, topic.id + ' 4 seçenek gerekli: ' + q.q);
      assert.equal(new Set(q.options).size, 4, topic.id + ' seçenekler benzersiz değil: ' + q.q);
      assert.ok(q.options.includes(q.answer), topic.id + ' cevap seçeneklerde yok: ' + q.q);
    }
  }

  assert.deepEqual([...coverage].sort(), LEVELS.slice().sort());
  assert.ok(totalQuestions >= 132, 'toplam gramer sorusu en az 132 olmalı, var: ' + totalQuestions);
});

test('boşluk doldurma soruları A1-C1 seviyelerinde çok sayıda ve geçerli', () => {
  assert.ok(Array.isArray(cloze), 'CLOZE_QUESTIONS dizisi yok');
  assert.ok(cloze.length >= 120, 'en az 120 boşluk sorusu gerekli, var: ' + cloze.length);
  assert.equal(cloze.length, 122, 'boşluk doldurma sorusu sayısı 122 olmalı, var: ' + cloze.length);

  const expectedLevels = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const counts = {};
  const seenSentences = new Set();

  for (const q of cloze) {
    assert.ok(expectedLevels.includes(q.level), 'geçersiz seviye: ' + q.level);
    counts[q.level] = (counts[q.level] || 0) + 1;
    assert.equal(typeof q.sentence, 'string');
    assert.ok(q.sentence.includes('___'), 'boşluk (___) yok: ' + q.sentence);
    assert.ok(!seenSentences.has(q.sentence), 'tekrar eden cümle: ' + q.sentence);
    seenSentences.add(q.sentence);
    assert.ok(Array.isArray(q.options) && q.options.length === 4, '4 seçenek gerekli: ' + q.sentence);
    assert.equal(new Set(q.options).size, 4, 'seçenekler benzersiz değil: ' + q.sentence);
    assert.ok(q.options.includes(q.answer), 'cevap seçeneklerde yok: ' + q.sentence);
  }

  for (const lv of expectedLevels) {
    assert.ok((counts[lv] || 0) >= 15, lv + ' seviyesinde en az 15 soru gerekli, var: ' + (counts[lv] || 0));
  }
});

test('Almanca gramer konuları A1-C1 seviyelerini kapsar ve her konuda en az 6 soru var', () => {
  assert.ok(Array.isArray(grammarDe), 'GRAMMAR_TOPICS_DE dizisi yok');
  assert.ok(grammarDe.length >= 10, 'en az 10 Almanca gramer konusu gerekli, var: ' + grammarDe.length);

  const allowed = new Set(['A1', 'A2', 'B1', 'B2', 'C1']);
  const ids = new Set();
  const coverage = new Set();
  let totalQuestions = 0;

  for (const topic of grammarDe) {
    assert.equal(typeof topic.id, 'string');
    assert.ok(topic.id.trim().length > 0, 'konu id boş');
    assert.ok(!ids.has(topic.id), 'tekrar eden konu id: ' + topic.id);
    ids.add(topic.id);
    assert.ok(topic.id.startsWith('de-'), 'Almanca konu id "de-" ile başlamalı: ' + topic.id);
    assert.ok(!grammar.some((g) => g.id === topic.id), 'İngilizce ile çakışan id: ' + topic.id);
    assert.ok(typeof topic.title === 'string' && topic.title.trim(), topic.id + ' başlık boş');
    assert.ok(typeof topic.rule === 'string' && topic.rule.trim(), topic.id + ' kural boş');
    assert.ok(Array.isArray(topic.examples) && topic.examples.length >= 2, topic.id + ' en az 2 örnek cümle içermeli');

    const levels = coveredLevels(topic.level);
    assert.ok(levels.length > 0, topic.id + ' geçersiz seviye: ' + topic.level);
    levels.forEach((lv) => { assert.ok(allowed.has(lv), topic.id + ' A1-C1 dışı seviye: ' + lv); coverage.add(lv); });

    assert.ok(Array.isArray(topic.quiz) && topic.quiz.length >= 6, topic.id + ' en az 6 soru içermeli');
    totalQuestions += topic.quiz.length;
    const seenQuestions = new Set();
    for (const q of topic.quiz) {
      assert.ok(typeof q.q === 'string' && q.q.trim(), topic.id + ' boş soru');
      assert.ok(!seenQuestions.has(q.q), topic.id + ' tekrar eden soru: ' + q.q);
      seenQuestions.add(q.q);
      assert.ok(Array.isArray(q.options) && q.options.length === 4, topic.id + ' 4 seçenek gerekli: ' + q.q);
      assert.equal(new Set(q.options).size, 4, topic.id + ' seçenekler benzersiz değil: ' + q.q);
      assert.ok(q.options.includes(q.answer), topic.id + ' cevap seçeneklerde yok: ' + q.q);
    }
  }

  assert.deepEqual([...coverage].sort(), ['A1', 'A2', 'B1', 'B2', 'C1']);
  assert.ok(totalQuestions >= 102, 'toplam Almanca gramer sorusu en az 102 olmalı, var: ' + totalQuestions);
});

test('Almanca boşluk doldurma soruları A1-C1 seviyelerinde ve geçerli', () => {
  assert.ok(Array.isArray(clozeDe), 'CLOZE_QUESTIONS_DE dizisi yok');
  assert.ok(clozeDe.length >= 75, 'en az 75 Almanca boşluk sorusu gerekli, var: ' + clozeDe.length);
  const expectedLevels = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const counts = {};
  const seen = new Set();
  for (const q of clozeDe) {
    assert.ok(expectedLevels.includes(q.level), 'geçersiz seviye: ' + q.level);
    counts[q.level] = (counts[q.level] || 0) + 1;
    assert.ok(typeof q.sentence === 'string' && q.sentence.includes('___'), 'boşluk (___) yok: ' + q.sentence);
    assert.ok(!seen.has(q.sentence), 'tekrar eden cümle: ' + q.sentence);
    seen.add(q.sentence);
    assert.ok(Array.isArray(q.options) && q.options.length === 4, '4 seçenek gerekli: ' + q.sentence);
    assert.equal(new Set(q.options).size, 4, 'seçenekler benzersiz değil: ' + q.sentence);
    assert.ok(q.options.includes(q.answer), 'cevap seçeneklerde yok: ' + q.sentence);
  }
  for (const lv of expectedLevels) {
    assert.ok((counts[lv] || 0) >= 15, lv + ' seviyesinde en az 15 Almanca soru gerekli, var: ' + (counts[lv] || 0));
  }
});

test('Speaking konuları İngilizce ve Almanca için geçerli ve benzersiz', () => {
  for (const [name, topics] of [['SPEAKING_TOPICS', speakingEn], ['SPEAKING_TOPICS_DE', speakingDe]]) {
    assert.ok(Array.isArray(topics) && topics.length >= 10, name + ' en az 10 konu içermeli');
    const ids = new Set();
    const parts = new Set();
    for (const t of topics) {
      assert.ok(typeof t.id === 'string' && t.id.trim(), name + ' konu id boş');
      assert.ok(!ids.has(t.id), name + ' tekrar eden id: ' + t.id);
      ids.add(t.id);
      assert.ok([1, 2, 3].includes(t.part), name + ' geçersiz part: ' + t.id);
      parts.add(t.part);
      assert.ok(typeof t.topic === 'string' && t.topic.trim(), name + ' konu adı boş');
      assert.ok(Array.isArray(t.questions) && t.questions.length >= 3, t.id + ' en az 3 soru içermeli');
      for (const q of t.questions) assert.ok(typeof q === 'string' && q.trim(), t.id + ' boş soru');
    }
    assert.deepEqual([...parts].sort(), [1, 2, 3]);
  }
  const enIds = new Set(speakingEn.map((t) => t.id));
  for (const t of speakingDe) assert.ok(!enIds.has(t.id), 'İngilizce ile çakışan speaking id: ' + t.id);
});


test('Çince gramer konuları A1-C1 seviyelerini kapsar ve her konuda en az 6 soru var', () => {
  assert.ok(Array.isArray(grammarZh), 'GRAMMAR_TOPICS_ZH dizisi yok');
  assert.ok(grammarZh.length >= 10, 'en az 10 Çince gramer konusu gerekli, var: ' + grammarZh.length);

  const allowed = new Set(['A1', 'A2', 'B1', 'B2', 'C1']);
  const ids = new Set();
  const coverage = new Set();
  let totalQuestions = 0;

  for (const topic of grammarZh) {
    assert.equal(typeof topic.id, 'string');
    assert.ok(topic.id.trim().length > 0, 'konu id boş');
    assert.ok(!ids.has(topic.id), 'tekrar eden konu id: ' + topic.id);
    ids.add(topic.id);
    assert.ok(topic.id.startsWith('zh-'), 'Çince konu id "zh-" ile başlamalı: ' + topic.id);
    assert.ok(!grammar.some((g) => g.id === topic.id), 'İngilizce ile çakışan id: ' + topic.id);
    assert.ok(!grammarDe.some((g) => g.id === topic.id), 'Almanca ile çakışan id: ' + topic.id);
    assert.ok(typeof topic.title === 'string' && topic.title.trim(), topic.id + ' başlık boş');
    assert.ok(typeof topic.rule === 'string' && topic.rule.trim(), topic.id + ' kural boş');
    assert.ok(Array.isArray(topic.examples) && topic.examples.length >= 2, topic.id + ' en az 2 örnek cümle içermeli');

    const levels = coveredLevels(topic.level);
    assert.ok(levels.length > 0, topic.id + ' geçersiz seviye: ' + topic.level);
    levels.forEach((lv) => { assert.ok(allowed.has(lv), topic.id + ' A1-C1 dışı seviye: ' + lv); coverage.add(lv); });

    assert.ok(Array.isArray(topic.quiz) && topic.quiz.length >= 6, topic.id + ' en az 6 soru içermeli');
    totalQuestions += topic.quiz.length;
    const seenQuestions = new Set();
    for (const q of topic.quiz) {
      assert.ok(typeof q.q === 'string' && q.q.trim(), topic.id + ' boş soru');
      assert.ok(!seenQuestions.has(q.q), topic.id + ' tekrar eden soru: ' + q.q);
      seenQuestions.add(q.q);
      assert.ok(Array.isArray(q.options) && q.options.length === 4, topic.id + ' 4 seçenek gerekli: ' + q.q);
      assert.equal(new Set(q.options).size, 4, topic.id + ' seçenekler benzersiz değil: ' + q.q);
      assert.ok(q.options.includes(q.answer), topic.id + ' cevap seçeneklerde yok: ' + q.q);
    }
  }

  assert.deepEqual([...coverage].sort(), ['A1', 'A2', 'B1', 'B2', 'C1']);
  assert.ok(totalQuestions >= 102, 'toplam Çince gramer sorusu en az 102 olmalı, var: ' + totalQuestions);
});

test('Çince boşluk doldurma soruları A1-C1 seviyelerinde ve geçerli', () => {
  assert.ok(Array.isArray(clozeZh), 'CLOZE_QUESTIONS_ZH dizisi yok');
  assert.ok(clozeZh.length >= 75, 'en az 75 Çince boşluk sorusu gerekli, var: ' + clozeZh.length);
  const expectedLevels = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const counts = {};
  const seen = new Set();
  for (const q of clozeZh) {
    assert.ok(expectedLevels.includes(q.level), 'geçersiz seviye: ' + q.level);
    counts[q.level] = (counts[q.level] || 0) + 1;
    assert.ok(typeof q.sentence === 'string' && q.sentence.includes('___'), 'boşluk (___) yok: ' + q.sentence);
    assert.ok(!seen.has(q.sentence), 'tekrar eden cümle: ' + q.sentence);
    seen.add(q.sentence);
    assert.ok(Array.isArray(q.options) && q.options.length === 4, '4 seçenek gerekli: ' + q.sentence);
    assert.equal(new Set(q.options).size, 4, 'seçenekler benzersiz değil: ' + q.sentence);
    assert.ok(q.options.includes(q.answer), 'cevap seçeneklerde yok: ' + q.sentence);
  }
  for (const lv of expectedLevels) {
    assert.ok((counts[lv] || 0) >= 15, lv + ' seviyesinde en az 15 Çince soru gerekli, var: ' + (counts[lv] || 0));
  }
});

test('Çince speaking konuları geçerli ve benzersiz', () => {
  for (const [name, topics] of [['SPEAKING_TOPICS_ZH', speakingZh]]) {
    assert.ok(Array.isArray(topics) && topics.length >= 10, name + ' en az 10 konu içermeli');
    const ids = new Set();
    const parts = new Set();
    for (const t of topics) {
      assert.ok(typeof t.id === 'string' && t.id.startsWith('zh-sp-'), name + ' konu id "zh-sp-" ile başlamalı: ' + t.id);
      assert.ok(!ids.has(t.id), name + ' tekrar eden id: ' + t.id);
      ids.add(t.id);
      assert.ok(!speakingEn.some((x) => x.id === t.id) && !speakingDe.some((x) => x.id === t.id), name + ' başka dille çakışan id: ' + t.id);
      assert.ok([1, 2, 3].includes(t.part), name + ' geçersiz part: ' + t.id);
      parts.add(t.part);
      assert.ok(typeof t.topic === 'string' && t.topic.trim(), name + ' konu adı boş');
      assert.ok(Array.isArray(t.questions) && t.questions.length >= 3, t.id + ' en az 3 soru içermeli');
      for (const q of t.questions) assert.ok(typeof q === 'string' && q.trim(), t.id + ' boş soru');
    }
    assert.deepEqual([...parts].sort(), [1, 2, 3]);
  }
});

test('Korece gramer konuları A1-C1 seviyelerini kapsar ve her konuda en az 6 soru var', () => {
  assert.ok(Array.isArray(grammarKo), 'GRAMMAR_TOPICS_KO dizisi yok');
  assert.ok(grammarKo.length >= 10, 'en az 10 Korece gramer konusu gerekli, var: ' + grammarKo.length);

  const allowed = new Set(['A1', 'A2', 'B1', 'B2', 'C1']);
  const ids = new Set();
  const coverage = new Set();
  let totalQuestions = 0;

  for (const topic of grammarKo) {
    assert.equal(typeof topic.id, 'string');
    assert.ok(topic.id.trim().length > 0, 'konu id boş');
    assert.ok(!ids.has(topic.id), 'tekrar eden konu id: ' + topic.id);
    ids.add(topic.id);
    assert.ok(topic.id.startsWith('ko-'), 'Korece konu id "ko-" ile başlamalı: ' + topic.id);
    assert.ok(!grammar.some((g) => g.id === topic.id), 'İngilizce ile çakışan id: ' + topic.id);
    assert.ok(!grammarDe.some((g) => g.id === topic.id), 'Almanca ile çakışan id: ' + topic.id);
    assert.ok(!grammarZh.some((g) => g.id === topic.id), 'Çince ile çakışan id: ' + topic.id);
    assert.ok(typeof topic.title === 'string' && topic.title.trim(), topic.id + ' başlık boş');
    assert.ok(typeof topic.rule === 'string' && topic.rule.trim(), topic.id + ' kural boş');
    assert.ok(Array.isArray(topic.examples) && topic.examples.length >= 2, topic.id + ' en az 2 örnek cümle içermeli');

    const levels = coveredLevels(topic.level);
    assert.ok(levels.length > 0, topic.id + ' geçersiz seviye: ' + topic.level);
    levels.forEach((lv) => { assert.ok(allowed.has(lv), topic.id + ' A1-C1 dışı seviye: ' + lv); coverage.add(lv); });

    assert.ok(Array.isArray(topic.quiz) && topic.quiz.length >= 6, topic.id + ' en az 6 soru içermeli');
    totalQuestions += topic.quiz.length;
    const seenQuestions = new Set();
    for (const q of topic.quiz) {
      assert.ok(typeof q.q === 'string' && q.q.trim(), topic.id + ' boş soru');
      assert.ok(!seenQuestions.has(q.q), topic.id + ' tekrar eden soru: ' + q.q);
      seenQuestions.add(q.q);
      assert.ok(Array.isArray(q.options) && q.options.length === 4, topic.id + ' 4 seçenek gerekli: ' + q.q);
      assert.equal(new Set(q.options).size, 4, topic.id + ' seçenekler benzersiz değil: ' + q.q);
      assert.ok(q.options.includes(q.answer), topic.id + ' cevap seçeneklerde yok: ' + q.q);
    }
  }

  assert.deepEqual([...coverage].sort(), ['A1', 'A2', 'B1', 'B2', 'C1']);
  assert.ok(totalQuestions >= 102, 'toplam Korece gramer sorusu en az 102 olmalı, var: ' + totalQuestions);
});

test('Korece boşluk doldurma soruları A1-C1 seviyelerinde ve geçerli', () => {
  assert.ok(Array.isArray(clozeKo), 'CLOZE_QUESTIONS_KO dizisi yok');
  assert.ok(clozeKo.length >= 75, 'en az 75 Korece boşluk sorusu gerekli, var: ' + clozeKo.length);
  const expectedLevels = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const counts = {};
  const seen = new Set();
  for (const q of clozeKo) {
    assert.ok(expectedLevels.includes(q.level), 'geçersiz seviye: ' + q.level);
    counts[q.level] = (counts[q.level] || 0) + 1;
    assert.ok(typeof q.sentence === 'string' && q.sentence.includes('___'), 'boşluk (___) yok: ' + q.sentence);
    assert.ok(/[\uac00-\ud7a3]/.test(q.sentence), 'Korece cümlede Hangul yok: ' + q.sentence);
    assert.ok(!seen.has(q.sentence), 'tekrar eden cümle: ' + q.sentence);
    seen.add(q.sentence);
    assert.ok(Array.isArray(q.options) && q.options.length === 4, '4 seçenek gerekli: ' + q.sentence);
    assert.equal(new Set(q.options).size, 4, 'seçenekler benzersiz değil: ' + q.sentence);
    assert.ok(q.options.includes(q.answer), 'cevap seçeneklerde yok: ' + q.sentence);
  }
  for (const lv of expectedLevels) {
    assert.ok((counts[lv] || 0) >= 15, lv + ' seviyesinde en az 15 Korece soru gerekli, var: ' + (counts[lv] || 0));
  }
});

test('Korece speaking konuları geçerli ve benzersiz', () => {
  for (const [name, topics] of [['SPEAKING_TOPICS_KO', speakingKo]]) {
    assert.ok(Array.isArray(topics) && topics.length >= 10, name + ' en az 10 konu içermeli');
    const ids = new Set();
    const parts = new Set();
    for (const t of topics) {
      assert.ok(typeof t.id === 'string' && t.id.startsWith('ko-sp-'), name + ' konu id "ko-sp-" ile başlamalı: ' + t.id);
      assert.ok(!ids.has(t.id), name + ' tekrar eden id: ' + t.id);
      ids.add(t.id);
      assert.ok(!speakingEn.some((x) => x.id === t.id) && !speakingDe.some((x) => x.id === t.id) && !speakingZh.some((x) => x.id === t.id), name + ' başka dille çakışan id: ' + t.id);
      assert.ok([1, 2, 3].includes(t.part), name + ' geçersiz part: ' + t.id);
      parts.add(t.part);
      assert.ok(typeof t.topic === 'string' && t.topic.trim(), name + ' konu adı boş');
      assert.ok(Array.isArray(t.questions) && t.questions.length >= 3, t.id + ' en az 3 soru içermeli');
      for (const q of t.questions) assert.ok(typeof q === 'string' && q.trim(), t.id + ' boş soru');
    }
    assert.deepEqual([...parts].sort(), [1, 2, 3]);
  }
});

test('README gramer ve boşluk doldurma sayıları verilerle uyumlu', () => {
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  const totalQuiz = grammar.reduce((sum, topic) => sum + topic.quiz.length, 0);
  const totalQuizDe = grammarDe.reduce((sum, topic) => sum + topic.quiz.length, 0);
  assert.ok(readme.includes(grammar.length + ' konu'), 'README gramer konu sayısı güncel değil');
  assert.ok(readme.includes(totalQuiz + ' soru'), 'README gramer soru sayısı güncel değil');
  assert.ok(readme.includes(cloze.length + ' cümle'), 'README boşluk doldurma cümle sayısı güncel değil');
  assert.ok(readme.includes(grammarDe.length + ' Almanca konu'), 'README Almanca gramer konu sayısı güncel değil');
  assert.ok(readme.includes(totalQuizDe + ' Almanca soru'), 'README Almanca gramer soru sayısı güncel değil');
  assert.ok(readme.includes(clozeDe.length + ' Almanca cümle'), 'README Almanca boşluk doldurma cümle sayısı güncel değil');
  assert.ok(readme.includes(speakingDe.length + ' Almanca konuşma'), 'README Almanca speaking sayısı güncel değil');
  const totalQuizZh = grammarZh.reduce((sum, topic) => sum + topic.quiz.length, 0);
  assert.ok(readme.includes(grammarZh.length + ' Çince konu'), 'README Çince gramer konu sayısı güncel değil');
  assert.ok(readme.includes(totalQuizZh + ' Çince soru'), 'README Çince gramer soru sayısı güncel değil');
  assert.ok(readme.includes(clozeZh.length + ' Çince cümle'), 'README Çince boşluk doldurma cümle sayısı güncel değil');
  assert.ok(readme.includes(speakingZh.length + ' Çince konuşma'), 'README Çince speaking sayısı güncel değil');
  const totalQuizKo = grammarKo.reduce((sum, topic) => sum + topic.quiz.length, 0);
  assert.ok(readme.includes(grammarKo.length + ' Korece konu'), 'README Korece gramer konu sayısı güncel değil');
  assert.ok(readme.includes(totalQuizKo + ' Korece soru'), 'README Korece gramer soru sayısı güncel değil');
  assert.ok(readme.includes(clozeKo.length + ' Korece cümle'), 'README Korece boşluk doldurma cümle sayısı güncel değil');
  assert.ok(readme.includes(speakingKo.length + ' Korece konuşma'), 'README Korece speaking sayısı güncel değil');
});
