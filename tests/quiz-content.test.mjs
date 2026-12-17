import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = {};
sandbox.window = sandbox;
vm.createContext(sandbox);
for (const rel of ['assets/js/grammar-topics.js', 'assets/js/cloze-questions.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const grammar = sandbox.window.GRAMMAR_TOPICS;
const cloze = sandbox.window.CLOZE_QUESTIONS;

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

test('boşluk doldurma soruları A2-C1 seviyelerinde çok sayıda ve geçerli', () => {
  assert.ok(Array.isArray(cloze), 'CLOZE_QUESTIONS dizisi yok');
  assert.ok(cloze.length >= 100, 'en az 100 boşluk sorusu gerekli, var: ' + cloze.length);

  const expectedLevels = ['A2', 'B1', 'B2', 'C1'];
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

test('README gramer ve boşluk doldurma sayıları verilerle uyumlu', () => {
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  const totalQuiz = grammar.reduce((sum, topic) => sum + topic.quiz.length, 0);
  assert.ok(readme.includes(grammar.length + ' konu'), 'README gramer konu sayısı güncel değil');
  assert.ok(readme.includes(totalQuiz + ' soru'), 'README gramer soru sayısı güncel değil');
  assert.ok(readme.includes(cloze.length + ' cümle'), 'README boşluk doldurma cümle sayısı güncel değil');
});
