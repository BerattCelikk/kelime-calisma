/* Kelime — bölüm dili seçimi (assets/js/app/content-lang.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

  /* ---------- Bölüm dili (Gramer, Speaking, Boşluk Doldur) ---------- */
  function contentLang(kind) {
    var l = state[kind + 'Lang'];
    if (!LANGS[l]) l = LANGS[state.lang] ? state.lang : 'en';
    return l;
  }

  function contentTopics(kind) {
    var lang = contentLang(kind);
    var arr;
    if (kind === 'grammar') arr = lang === 'de' ? window.GRAMMAR_TOPICS_DE : lang === 'zh' ? window.GRAMMAR_TOPICS_ZH : lang === 'ko' ? window.GRAMMAR_TOPICS_KO : window.GRAMMAR_TOPICS;
    else if (kind === 'cloze') arr = lang === 'de' ? window.CLOZE_QUESTIONS_DE : lang === 'zh' ? window.CLOZE_QUESTIONS_ZH : lang === 'ko' ? window.CLOZE_QUESTIONS_KO : window.CLOZE_QUESTIONS;
    else arr = lang === 'de' ? window.SPEAKING_TOPICS_DE : lang === 'zh' ? window.SPEAKING_TOPICS_ZH : lang === 'ko' ? window.SPEAKING_TOPICS_KO : window.SPEAKING_TOPICS;
    return Array.isArray(arr) ? arr : [];
  }

  function langChipsHTML(act, kind) {
    var cur = contentLang(kind);
    return '<div class="qtype-row content-langs" role="group" aria-label="Dil seçimi">' +
      [['en', 'İngilizce'], ['de', 'Almanca'], ['zh', 'Çince'], ['ko', 'Korece']].map(function (x) {
        return '<button class="qtype-chip' + (cur === x[0] ? ' is-on' : '') + '" type="button" aria-pressed="' + (cur === x[0]) + '" data-act="' + act + '" data-lang="' + x[0] + '">' + x[1] + '</button>';
      }).join('') +
    '</div>';
  }

