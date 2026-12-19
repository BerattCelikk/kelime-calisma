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
  'assets/js/grammar-lessons-en.js',
  'assets/js/grammar-lessons-de.js',
  'assets/js/grammar-lessons-zh.js',
  'assets/js/grammar-lessons-ko.js',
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
  const seenQ = new Map();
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
      else {
        const qt = q.q.trim();
        if (seenQ.has(qt)) fail(qat + ' tekrar eden soru: ' + qt + ' (önce ' + seenQ.get(qt) + ')');
        else seenQ.set(qt, at);
      }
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

function checkLessons(name, grammar, skills) {
  const lessons = skills || {};
  const before = errors;
  const ids = new Set(grammar.map((t) => t && t.id));
  for (const id of ids) {
    const cards = lessons[id];
    const at = name + ' (' + id + ')';
    if (!Array.isArray(cards) || !cards.length) { fail(at + ' ders kartları yok'); continue; }
    if (cards.length < 5) fail(at + ' en az 5 ders kartı gerekli, var: ' + cards.length);
    let hasExample = false;
    let hasRule = false;
    cards.forEach((c, i) => {
      const cat = at + ' kart#' + (i + 1);
      if (!c || typeof c !== 'object') { fail(cat + ' geçersiz kart'); return; }
      if (!['rule', 'example', 'tip', 'ready'].includes(c.kind)) fail(cat + ' geçersiz kind: ' + (c && c.kind));
      if (typeof c.label !== 'string' || !c.label.trim()) fail(cat + ' etiket yok');
      if (typeof c.title !== 'string' || !c.title.trim()) fail(cat + ' başlık yok');
      if (c.kind === 'rule' || c.kind === 'tip') {
        hasRule = true;
        if (typeof c.body !== 'string' || c.body.trim().length < 30) fail(cat + ' açıklama çok kısa veya yok');
      }
      if (c.kind === 'example') {
        hasExample = true;
        if (Array.isArray(c.examples) && c.examples.length) {
          c.examples.forEach((ex, ei) => {
            const xat = cat + ' örnek#' + (ei + 1);
            if (!ex || typeof ex.text !== 'string' || !ex.text.trim()) fail(xat + ' metin yok');
            if (!ex || typeof ex.tr !== 'string' || !ex.tr.trim()) fail(xat + ' çeviri yok');
          });
        } else if (typeof c.body !== 'string' || !c.body.trim()) {
          fail(cat + ' örnek metni yok');
        }
      }
    });
    if (!hasRule) fail(at + ' kural/açıklama kartı yok');
    if (!hasExample) fail(at + ' örnek kartı yok');
  }
  if (errors === before) ok(name + ': ' + ids.size + ' konu için ayrıntılı ders');
}

checkLessons('GRAMMAR_LESSONS (en)', sandbox.window.GRAMMAR_TOPICS, sandbox.window.GRAMMAR_LESSONS);
checkLessons('GRAMMAR_LESSONS (de)', sandbox.window.GRAMMAR_TOPICS_DE, sandbox.window.GRAMMAR_LESSONS);
checkLessons('GRAMMAR_LESSONS (zh)', sandbox.window.GRAMMAR_TOPICS_ZH, sandbox.window.GRAMMAR_LESSONS);
checkLessons('GRAMMAR_LESSONS (ko)', sandbox.window.GRAMMAR_TOPICS_KO, sandbox.window.GRAMMAR_LESSONS);
checkCloze('CLOZE_QUESTIONS', sandbox.window.CLOZE_QUESTIONS, ['A1', 'A2', 'B1', 'B2', 'C1']);
checkCloze('CLOZE_QUESTIONS_DE', sandbox.window.CLOZE_QUESTIONS_DE, ['A1', 'A2', 'B1', 'B2', 'C1']);
checkCloze('CLOZE_QUESTIONS_ZH', sandbox.window.CLOZE_QUESTIONS_ZH, ['A1', 'A2', 'B1', 'B2', 'C1']);
checkCloze('CLOZE_QUESTIONS_KO', sandbox.window.CLOZE_QUESTIONS_KO, ['A1', 'A2', 'B1', 'B2', 'C1']);
checkSpeaking('SPEAKING_TOPICS', sandbox.window.SPEAKING_TOPICS);
checkSpeaking('SPEAKING_TOPICS_DE', sandbox.window.SPEAKING_TOPICS_DE);
checkSpeaking('SPEAKING_TOPICS_ZH', sandbox.window.SPEAKING_TOPICS_ZH);
checkSpeaking('SPEAKING_TOPICS_KO', sandbox.window.SPEAKING_TOPICS_KO);

console.log('\nSonuç: ' + errors + ' hata');
process.exit(errors ? 1 : 0);
