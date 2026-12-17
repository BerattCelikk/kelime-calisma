/* Gramer ve boşluk doldurma içerik denetçisi — bağımlılık yok.
   Kullanım: node tools/check-content.mjs */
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

let errors = 0;
const fail = (msg) => { errors++; console.log('  HATA  ' + msg); };
const ok = (msg) => console.log('  TAMAM ' + msg);

const grammar = sandbox.window.GRAMMAR_TOPICS;
if (!Array.isArray(grammar) || !grammar.length) {
  fail('GRAMMAR_TOPICS bulunamadı');
} else {
  const ids = new Set();
  let totalQ = 0;
  grammar.forEach((topic, ti) => {
    const at = 'grammar#' + (ti + 1) + (topic && topic.id ? ' (' + topic.id + ')' : '');
    if (!topic || typeof topic.id !== 'string' || !topic.id.trim()) fail(at + ' id yok');
    else if (ids.has(topic.id)) fail(at + ' tekrar eden id: ' + topic.id);
    else ids.add(topic.id);
    if (!topic || typeof topic.title !== 'string' || !topic.title.trim()) fail(at + ' başlık yok');
    if (!topic || typeof topic.level !== 'string' || !topic.level.trim()) fail(at + ' seviye yok');
    if (!topic || typeof topic.rule !== 'string' || !topic.rule.trim()) fail(at + ' kural açıklaması yok');
    if (!topic || !Array.isArray(topic.examples) || !topic.examples.length) fail(at + ' örnek cümle yok');
    if (!topic || !Array.isArray(topic.quiz) || topic.quiz.length < 6) fail(at + ' en az 6 soru gerekli');
    (topic && topic.quiz || []).forEach((q, qi) => {
      const qat = at + ' soru#' + (qi + 1);
      totalQ++;
      if (!q || typeof q.q !== 'string' || !q.q.trim()) fail(qat + ' soru metni yok');
      if (!q || !Array.isArray(q.options) || q.options.length !== 4) fail(qat + ' 4 seçenek gerekli');
      else if (new Set(q.options).size !== 4) fail(qat + ' seçenekler benzersiz değil');
      if (!q || typeof q.answer !== 'string' || !Array.isArray(q.options) || !q.options.includes(q.answer)) fail(qat + ' cevap seçeneklerde yok');
    });
  });
  if (!errors) ok('gramer: ' + grammar.length + ' konu, ' + totalQ + ' soru');
}

const cloze = sandbox.window.CLOZE_QUESTIONS;
if (!Array.isArray(cloze) || !cloze.length) {
  fail('CLOZE_QUESTIONS bulunamadı');
} else {
  const levels = new Set(['A2', 'B1', 'B2', 'C1']);
  const seen = new Set();
  const counts = {};
  cloze.forEach((q, i) => {
    const at = 'cloze#' + (i + 1);
    if (!q || typeof q.level !== 'string' || !levels.has(q.level)) fail(at + ' geçersiz seviye: ' + (q && q.level));
    else counts[q.level] = (counts[q.level] || 0) + 1;
    if (!q || typeof q.sentence !== 'string' || !q.sentence.includes('___')) fail(at + ' cümlede boşluk (___) yok');
    else if (seen.has(q.sentence)) fail(at + ' tekrar eden cümle: ' + q.sentence);
    else seen.add(q.sentence);
    if (!q || !Array.isArray(q.options) || q.options.length !== 4) fail(at + ' 4 seçenek gerekli');
    else if (new Set(q.options).size !== 4) fail(at + ' seçenekler benzersiz değil');
    if (!q || typeof q.answer !== 'string' || !Array.isArray(q.options) || !q.options.includes(q.answer)) fail(at + ' cevap seçeneklerde yok');
  });
  if (!errors) ok('boşluk doldur: ' + cloze.length + ' cümle (' + ['A2', 'B1', 'B2', 'C1'].map((l) => l + ': ' + (counts[l] || 0)).join(', ') + ')');
}

console.log('\nSonuç: ' + errors + ' hata');
process.exit(errors ? 1 : 0);
