/* Gramer, boşluk doldurma ve speaking içerik denetçisi — bağımlılık yok.
   Kullanım: node tools/check-content.mjs */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sandbox = {};
sandbox.window = sandbox;
vm.createContext(sandbox);
const contentFiles = [
  'assets/js/grammar-topics.js',
  'assets/js/grammar-topics-de.js',
  'assets/js/grammar-topics-zh.js',
  'assets/js/grammar-topics-ko.js',
  'assets/js/cloze-questions.js',
  'assets/js/cloze-questions-de.js',
  'assets/js/cloze-questions-zh.js',
  'assets/js/cloze-questions-ko.js',
  'assets/js/speaking-topics.js',
  'assets/js/speaking-topics-de.js',
  'assets/js/speaking-topics-zh.js',
  'assets/js/speaking-topics-ko.js'
];
for (const rel of contentFiles) {
  vm.runInContext(fs.readFileSync(path.join(root, rel), 'utf8'), sandbox, { filename: rel });
}

let errors = 0;
const fail = (msg) => { errors++; console.log('  HATA  ' + msg); };
const ok = (msg) => console.log('  TAMAM ' + msg);

function checkGrammar(name, grammar) {
  if (!Array.isArray(grammar) || !grammar.length) {
    fail(name + ' bulunamadı');
    return;
  }
  const before = errors;
  const ids = new Set();
  let totalQ = 0;
  grammar.forEach((topic, ti) => {
    const at = name + '#' + (ti + 1) + (topic && topic.id ? ' (' + topic.id + ')' : '');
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
  if (errors === before) ok(name + ': ' + grammar.length + ' konu, ' + totalQ + ' soru');
}

function checkCloze(name, cloze, levels) {
  if (!Array.isArray(cloze) || !cloze.length) {
    fail(name + ' bulunamadı');
    return;
  }
  const before = errors;
  const allowed = new Set(levels);
  const seen = new Set();
  const counts = {};
  cloze.forEach((q, i) => {
    const at = name + '#' + (i + 1);
    if (!q || typeof q.level !== 'string' || !allowed.has(q.level)) fail(at + ' geçersiz seviye: ' + (q && q.level));
    else counts[q.level] = (counts[q.level] || 0) + 1;
    if (!q || typeof q.sentence !== 'string' || !q.sentence.includes('___')) fail(at + ' cümlede boşluk (___) yok');
    else if (seen.has(q.sentence)) fail(at + ' tekrar eden cümle: ' + q.sentence);
    else seen.add(q.sentence);
    if (!q || !Array.isArray(q.options) || q.options.length !== 4) fail(at + ' 4 seçenek gerekli');
    else if (new Set(q.options).size !== 4) fail(at + ' seçenekler benzersiz değil');
    if (!q || typeof q.answer !== 'string' || !Array.isArray(q.options) || !q.options.includes(q.answer)) fail(at + ' cevap seçeneklerde yok');
  });
  if (errors === before) ok(name + ': ' + cloze.length + ' cümle (' + levels.map((l) => l + ': ' + (counts[l] || 0)).join(', ') + ')');
}

function checkSpeaking(name, topics) {
  if (!Array.isArray(topics) || !topics.length) {
    fail(name + ' bulunamadı');
    return;
  }
  const before = errors;
  const ids = new Set();
  let totalQ = 0;
  topics.forEach((t, i) => {
    const at = name + '#' + (i + 1) + (t && t.id ? ' (' + t.id + ')' : '');
    if (!t || typeof t.id !== 'string' || !t.id.trim()) fail(at + ' id yok');
    else if (ids.has(t.id)) fail(at + ' tekrar eden id: ' + t.id);
    else ids.add(t.id);
    if (!t || typeof t.topic !== 'string' || !t.topic.trim()) fail(at + ' konu adı yok');
    if (!t || ![1, 2, 3].includes(t.part)) fail(at + ' geçersiz part: ' + (t && t.part));
    if (!t || !Array.isArray(t.questions) || !t.questions.length) fail(at + ' soru yok');
    else t.questions.forEach((q, qi) => {
      totalQ++;
      if (typeof q !== 'string' || !q.trim()) fail(at + ' soru#' + (qi + 1) + ' boş');
    });
  });
  if (errors === before) ok(name + ': ' + topics.length + ' konu, ' + totalQ + ' soru');
}

checkGrammar('GRAMMAR_TOPICS', sandbox.window.GRAMMAR_TOPICS);
checkGrammar('GRAMMAR_TOPICS_DE', sandbox.window.GRAMMAR_TOPICS_DE);
checkGrammar('GRAMMAR_TOPICS_ZH', sandbox.window.GRAMMAR_TOPICS_ZH);
checkGrammar('GRAMMAR_TOPICS_KO', sandbox.window.GRAMMAR_TOPICS_KO);
checkCloze('CLOZE_QUESTIONS', sandbox.window.CLOZE_QUESTIONS, ['A2', 'B1', 'B2', 'C1']);
checkCloze('CLOZE_QUESTIONS_DE', sandbox.window.CLOZE_QUESTIONS_DE, ['B1', 'B2', 'C1']);
checkCloze('CLOZE_QUESTIONS_ZH', sandbox.window.CLOZE_QUESTIONS_ZH, ['B1', 'B2', 'C1']);
checkCloze('CLOZE_QUESTIONS_KO', sandbox.window.CLOZE_QUESTIONS_KO, ['B1', 'B2', 'C1']);
checkSpeaking('SPEAKING_TOPICS', sandbox.window.SPEAKING_TOPICS);
checkSpeaking('SPEAKING_TOPICS_DE', sandbox.window.SPEAKING_TOPICS_DE);
checkSpeaking('SPEAKING_TOPICS_ZH', sandbox.window.SPEAKING_TOPICS_ZH);
checkSpeaking('SPEAKING_TOPICS_KO', sandbox.window.SPEAKING_TOPICS_KO);

console.log('\nSonuç: ' + errors + ' hata');
process.exit(errors ? 1 : 0);
