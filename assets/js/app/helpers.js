/* Kelime — yardımcı işlevler, dil verisi yükleme (assets/js/app/helpers.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

  /* ---------- Yardımcılar ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function pad2(n) { return core.pad2(n); }

  function todayStr() { return core.dateStr(new Date()); }

  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(sec / 60), s = sec % 60;
    return pad2(m) + ':' + pad2(s);
  }

  function addDays(dateStr, n) { return core.addDays(dateStr, n); }

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function normTr(s) { return core.normTr(s); }
  function normAnswer(s) { return core.normAnswer(s); }
  function normForeign(s) { return core.normForeign(s); }
  function editDistance(a, b) { return core.editDistance(a, b); }
  function foldTr(s) { return core.foldTr(s); }

  function levelById(id) {
    for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].id === id) return LEVELS[i];
    return LEVELS[0];
  }

  function langLevels(lang) {
    return LEVELS.filter(function (l) { return l.lang === lang; });
  }

  function data(id) {
    var v = window.VOCAB && window.VOCAB[id];
    return Array.isArray(v) ? v : [];
  }

  /* Dil verileri seçilince yüklenir: açılışta yalnızca etkin dilin dosyaları gelir. */
  var DATA_FILES = {
    en: ['en-b1', 'en-b2', 'en-c1', 'en-c2', 'en-ielts', 'en-ielts2', 'en-business', 'en-collocations', 'en-phrasal', 'en-phrases', 'en-idioms'],
    de: ['de-a1', 'de-a2', 'de-b1', 'de-b2', 'de-c1', 'de-business', 'de-verbs', 'de-phrases'],
    zh: ['zh-a1', 'zh-a2', 'zh-b1', 'zh-b2', 'zh-c1', 'zh-business', 'zh-verbs', 'zh-phrases'],
    ko: ['ko-a1', 'ko-a2', 'ko-b1', 'ko-b2', 'ko-c1', 'ko-business', 'ko-verbs', 'ko-phrases']
  };
  var loadedLangs = {};

  function isLangDataLoaded(lang) {
    if (loadedLangs[lang]) return true;
    var list = DATA_FILES[lang] || [];
    if (!list.length) return true;
    return !!(window.VOCAB && Array.isArray(window.VOCAB[list[0]]));
  }

  function loadLangData(lang) {
    if (isLangDataLoaded(lang)) { loadedLangs[lang] = true; return Promise.resolve(); }
    var list = DATA_FILES[lang] || [];
    return Promise.all(list.map(function (id) {
      return new Promise(function (resolve) {
        if (window.VOCAB && Array.isArray(window.VOCAB[id])) { resolve(); return; }
        var s = document.createElement('script');
        s.src = './assets/data/' + id + '.js';
        s.onload = function () { resolve(); };
        s.onerror = function () { resolve(); };
        document.head.appendChild(s);
      });
    })).then(function () { loadedLangs[lang] = true; });
  }

  function exampleHTML(e, lang) {
    if (!e || !e.ex) return '';
    return '<p class="word-ex" lang="' + esc(lang) + '">' + esc(e.ex) + '</p>' +
      (e.exTr ? '<p class="word-ex-tr">' + esc(e.exTr) + '</p>' : '');
  }

  function cleanWord(w) { return core.cleanWord(w); }

