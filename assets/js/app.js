/* Kelime — İngilizce & Almanca kelime çalışması
   Tek sayfa, çerçevesiz (vanilla) uygulama. Veriler assets/data/*.js içindedir. */
(function () {
  'use strict';

  /* ---------- Sabitler ---------- */
  var LEVELS = [
    { id: 'en-b2', lang: 'en', code: 'B2', name: 'Orta Üstü', desc: 'Günlük yaşam ve iş İngilizcesi' },
    { id: 'en-c1', lang: 'en', code: 'C1', name: 'İleri', desc: 'Akademik ve edebî İngilizce' },
    { id: 'en-ielts', lang: 'en', code: 'IELTS', name: 'Akademik Sınav', desc: 'IELTS okuma ve yazma kelimeleri' },
    { id: 'de-a1', lang: 'de', code: 'A1', name: 'Başlangıç', desc: 'Temel günlük Almanca' },
    { id: 'de-a2', lang: 'de', code: 'A2', name: 'Temel', desc: 'Günlük yaşam, iş, sağlık, seyahat' },
    { id: 'de-b1', lang: 'de', code: 'B1', name: 'Orta', desc: 'İş, toplum, çevre, fikirler' }
  ];

  var LANGS = {
    en: { label: 'İngilizce', short: 'EN', speech: 'en-US' },
    de: { label: 'Almanca', short: 'DE', speech: 'de-DE' }
  };

  var POS = { f: 'fiil', i: 'isim', s: 'sıfat', z: 'zarf' };

  var ROUND = 10;      // Normal ve tekrar turlarındaki soru sayısı
  var ROUND_MIX = 15;  // Karma turdaki soru sayısı
  var STORE_KEY = 'kelime.v1';

  var CAN_SPEAK = ('speechSynthesis' in window) && ('SpeechSynthesisUtterance' in window);

  var ICON_BACK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>';
  var ICON_SPEAK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';

  /* ---------- Yardımcılar ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function normTr(s) { return String(s).toLocaleLowerCase('tr'); }

  function levelById(id) {
    for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].id === id) return LEVELS[i];
    return LEVELS[0];
  }

  function data(id) {
    var v = window.VOCAB && window.VOCAB[id];
    return Array.isArray(v) ? v : [];
  }

  function cleanWord(w) {
    return String(w).replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  }

  /* ---------- Kalıcı kayıt ---------- */
  function freshDB() {
    return { levels: {}, daily: { date: todayStr(), count: 0 }, lastLang: 'en' };
  }

  function loadDB() {
    var d = null;
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) d = JSON.parse(raw);
    } catch (e) { d = null; }
    if (!d || typeof d !== 'object') d = freshDB();
    if (!d.levels || typeof d.levels !== 'object') d.levels = {};
    if (!d.daily || typeof d.daily !== 'object') d.daily = { date: todayStr(), count: 0 };
    if (d.daily.date !== todayStr()) d.daily = { date: todayStr(), count: 0 };
    if (d.lastLang !== 'de') d.lastLang = 'en';
    return d;
  }

  function saveDB() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); } catch (e) { /* gizli sekme vb. */ }
  }

  var db = loadDB();

  function lstate(id) {
    if (!db.levels[id]) db.levels[id] = { known: {}, wrong: {}, sessions: 0 };
    var st = db.levels[id];
    if (!st.known) st.known = {};
    if (!st.wrong) st.wrong = {};
    return st;
  }

  var state = {
    view: 'home',
    lang: db.lastLang,
    levelId: null,
    query: '',
    quiz: null,
    timer: null,
    homeScroll: 0
  };

  /* ---------- Telaffuz ---------- */
  var voices = [];

  function loadVoices() {
    if (!CAN_SPEAK) return;
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; }
  }

  function speak(text, lang) {
    if (!CAN_SPEAK) return;
    try {
      if (!voices.length) loadVoices();
      var synth = window.speechSynthesis;
      synth.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = (LANGS[lang] || LANGS.en).speech;
      u.rate = 0.92;
      var prefix = lang || 'en';
      var pick = null;
      for (var i = 0; i < voices.length; i++) {
        var vl = (voices[i].lang || '').toLowerCase();
        if (vl.indexOf(prefix) === 0) { pick = voices[i]; if (voices[i].localService) break; }
      }
      if (pick) u.voice = pick;
      synth.speak(u);
    } catch (e) { /* ses yoksa sessizce geç */ }
  }

  if (CAN_SPEAK) {
    loadVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    }
  }

  /* ---------- Kelime biçimlendirme ---------- */
  function noteWord(s) {
    var m = /^(.*?)\s*(\([^)]*\))$/.exec(s);
    if (m) return esc(m[1]) + ' <span class="w-note">' + esc(m[2]) + '</span>';
    return esc(s);
  }

  function formatWord(e) {
    var m = /^(der|die|das)\s+(.+)$/.exec(e.w);
    if (m) {
      return '<span class="art art-' + m[1] + '">' + m[1] + '</span> <span class="noun">' + noteWord(m[2]) + '</span>';
    }
    return noteWord(e.w);
  }

  function posHTML(e) {
    return e.p && POS[e.p] ? '<span class="pos-chip">' + POS[e.p] + '</span>' : '';
  }

  /* ---------- HTML: Ana sayfa ---------- */
  function levelCardHTML(l) {
    var arr = data(l.id);
    var st = db.levels[l.id] || { known: {}, wrong: {} };
    var known = 0, wrong = 0;
    for (var i = 0; i < arr.length; i++) {
      if (st.known && st.known[arr[i].w]) known++;
      else if (st.wrong && st.wrong[arr[i].w]) wrong++;
    }
    var pct = arr.length ? Math.round((known / arr.length) * 100) : 0;
    return '<article class="level-card">' +
      '<button class="level-main" data-act="start" data-level="' + l.id + '" aria-label="' + esc(l.code + ' ' + l.name + ' testine başla') + '">' +
        '<span class="level-code' + (l.code.length > 3 ? ' is-word' : '') + '">' + esc(l.code) + '</span>' +
        '<span class="level-info">' +
          '<span class="level-name">' + esc(l.name) + '</span>' +
          '<span class="level-desc">' + esc(l.desc) + '</span>' +
          '<span class="bar"><i style="width:' + pct + '%"></i></span>' +
          '<span class="level-meta">' + known + ' / ' + arr.length + ' kelime öğrenildi</span>' +
        '</span>' +
        '<span class="level-arrow" aria-hidden="true">›</span>' +
      '</button>' +
      '<div class="level-foot">' +
        (wrong ? '<button class="chip-btn is-review" data-act="review" data-level="' + l.id + '">Yanlışları tekrar et · ' + wrong + '</button>' : '') +
        '<button class="chip-btn" data-act="list" data-level="' + l.id + '">Kelime listesi (' + arr.length + ')</button>' +
      '</div>' +
    '</article>';
  }

  function homeHTML() {
    var lang = state.lang;
    var lvls = LEVELS.filter(function (l) { return l.lang === lang; });
    var known = 0, total = 0;
    lvls.forEach(function (l) {
      var arr = data(l.id);
      total += arr.length;
      var st = db.levels[l.id];
      if (st && st.known) {
        for (var i = 0; i < arr.length; i++) if (st.known[arr[i].w]) known++;
      }
    });
    var tabs = ['en', 'de'].map(function (code) {
      return '<button role="tab" aria-selected="' + (lang === code) + '" data-act="lang" data-lang="' + code + '">' +
        '<span class="lang-code">' + LANGS[code].short + '</span>' + LANGS[code].label + '</button>';
    }).join('');

    return '<section class="view" data-view="home">' +
      '<header class="home-head">' +
        '<div class="brand">' +
          '<div class="brand-mark" aria-hidden="true">K</div>' +
          '<div><h1>Kelime</h1><p class="brand-sub">Telefonda kelime çalış · 4 şıklı test</p></div>' +
        '</div>' +
      '</header>' +
      '<div class="stats">' +
        '<div class="stat"><div class="stat-num">' + (db.daily.count || 0) + '</div><div class="stat-lab">Bugün çözülen soru</div></div>' +
        '<div class="stat"><div class="stat-num">' + known + '<span class="stat-of"> / ' + total + '</span></div><div class="stat-lab">' + LANGS[lang].label + ' · öğrenilen kelime</div></div>' +
      '</div>' +
      '<div class="lang-switch" role="tablist" aria-label="Dil seçimi">' + tabs + '</div>' +
      '<button class="mix-btn" data-act="mix" data-level="' + lvls[0].id + '">' +
        '<span><span class="mix-title">Karma Çalış</span><span class="mix-sub">' + LANGS[lang].label + ' · tüm seviyelerden ' + ROUND_MIX + ' soru</span></span>' +
        '<span class="mix-arrow" aria-hidden="true">→</span>' +
      '</button>' +
      '<h2 class="section-title">Seviyeler</h2>' +
      '<div class="level-list">' + lvls.map(levelCardHTML).join('') + '</div>' +
      '<p class="foot-note">Bir kelimeyi doğru bilince “öğrenildi” sayılır, yanlış bilince tekrar listesine eklenir. İlerlemen bu cihazda saklanır.</p>' +
    '</section>';
  }

  /* ---------- HTML: Test ---------- */
  function quizHTML() {
    var qz = state.quiz;
    var q = qz.qs[qz.idx];
    var lv = levelById(q.levelId);
    var pct = Math.round((qz.idx / qz.qs.length) * 100);
    var opts = q.opts.map(function (o, i) {
      return '<button class="option" data-act="opt" data-i="' + i + '">' +
        '<span class="opt-key">' + (i + 1) + '</span>' +
        '<span class="opt-text">' + esc(o) + '</span>' +
      '</button>';
    }).join('');

    return '<section class="view" data-view="quiz">' +
      '<header class="quiz-top">' +
        '<button class="back-btn" data-act="home" aria-label="Çalışmayı bırak ve ana sayfaya dön">' + ICON_BACK + '</button>' +
        '<div class="quiz-progress">' +
          '<div class="q-meta-row"><span class="quiz-title">' + esc(qz.title) + '</span><span class="q-count">' + (qz.idx + 1) + ' / ' + qz.qs.length + '</span></div>' +
          '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '</div>' +
        '<span class="score-chip" aria-label="Doğru sayısı">✓ ' + qz.correct + '</span>' +
      '</header>' +
      '<article class="quiz-card">' +
        '<div class="q-meta">' +
          '<span class="lang-chip">' + esc(LANGS[lv.lang].label) + ' · ' + esc(lv.code) + '</span>' +
          posHTML(q) +
        '</div>' +
        '<div class="q-word-row">' +
          '<h2 class="q-word" lang="' + lv.lang + '">' + formatWord(q) + '</h2>' +
          (CAN_SPEAK ? '<button class="speak-btn" data-act="speak-q" aria-label="Telaffuzu dinle">' + ICON_SPEAK + '</button>' : '') +
        '</div>' +
        '<p class="q-hint">Türkçe anlamını seç</p>' +
        '<div class="options" role="group" aria-label="Seçenekler">' + opts + '</div>' +
        '<p class="feedback" aria-live="polite"></p>' +
      '</article>' +
    '</section>';
  }

  /* ---------- HTML: Sonuç ---------- */
  function resultHTML() {
    var qz = state.quiz;
    var total = qz.qs.length;
    var correct = qz.correct;
    var pct = total ? Math.round((correct / total) * 100) : 0;
    var title = pct === 100 ? 'Kusursuz!' : pct >= 70 ? 'İyi iş!' : pct >= 40 ? 'Fena değil' : 'Biraz daha çalış';
    var wrong = qz.wrongWords;

    var wrongHTML = '';
    if (wrong.length) {
      wrongHTML = '<div class="wrong-block">' +
        '<p class="wrong-head">Tekrar edilecek kelimeler</p>' +
        '<ul class="wrong-list">' +
        wrong.map(function (x) {
          var lg = levelById(x.levelId).lang;
          return '<li class="wrong-item"><span class="wrong-w" lang="' + lg + '">' + formatWord({ w: x.w }) + '</span><span class="wrong-tr">' + esc(x.tr) + '</span></li>';
        }).join('') +
        '</ul></div>';
    } else {
      wrongHTML = '<p class="result-perfect">Bu turda yanlışın yok.</p>';
    }

    var buttons = '';
    if (wrong.length) {
      buttons += '<button class="btn btn-primary" data-act="retry-wrong">Yanlışları Tekrar Et (' + wrong.length + ')</button>';
      buttons += '<button class="btn btn-ghost" data-act="retry">Yeni Tur</button>';
    } else {
      buttons += '<button class="btn btn-primary" data-act="retry">Yeni Tur</button>';
    }
    buttons += '<button class="btn btn-ghost" data-act="home">Ana Sayfa</button>';

    return '<section class="view" data-view="result">' +
      '<article class="result">' +
        '<div class="ring" style="--p:' + pct + '" role="img" aria-label="Başarı yüzdesi: ' + pct + '">' +
          '<div class="ring-inner"><div><div class="ring-num">%' + pct + '</div><div class="ring-lab">' + correct + '/' + total + ' doğru</div></div></div>' +
        '</div>' +
        '<h2 class="result-title">' + title + '</h2>' +
        '<p class="result-sub">' + esc(qz.title) + ' · ' + total + ' soru</p>' +
        wrongHTML +
        '<div class="btn-row">' + buttons + '</div>' +
      '</article>' +
    '</section>';
  }

  /* ---------- HTML: Kelime listesi ---------- */
  function listItemsHTML(lv) {
    var st = db.levels[lv.id] || { known: {}, wrong: {} };
    var q = normTr(state.query.trim());
    var arr = data(lv.id).filter(function (e) {
      if (!q) return true;
      return normTr(e.w).indexOf(q) !== -1 || normTr(e.tr).indexOf(q) !== -1;
    });
    if (!arr.length) return '<li class="empty">Sonuç bulunamadı.</li>';
    return arr.map(function (e) {
      var cls = (st.known && st.known[e.w]) ? ' is-known' : (st.wrong && st.wrong[e.w]) ? ' is-wrong' : '';
      return '<li><button class="w-row' + cls + '" data-act="speak" data-w="' + esc(e.w) + '" data-lang="' + lv.lang + '" aria-label="' + esc(e.w + ' — ' + e.tr + '. Telaffuzu dinle.') + '">' +
        '<span class="w-dot" aria-hidden="true"></span>' +
        '<span class="w-main">' +
          '<span class="w-top"><span class="w-word" lang="' + lv.lang + '">' + formatWord(e) + '</span>' + posHTML(e) + '</span>' +
          '<span class="w-tr">' + esc(e.tr) + '</span>' +
        '</span>' +
        (CAN_SPEAK ? '<span class="w-speak" aria-hidden="true">' + ICON_SPEAK + '</span>' : '') +
      '</button></li>';
    }).join('');
  }

  function listHTML() {
    var lv = levelById(state.levelId);
    var arr = data(lv.id);
    var st = db.levels[lv.id] || { known: {}, wrong: {} };
    var known = 0;
    for (var i = 0; i < arr.length; i++) if (st.known && st.known[arr[i].w]) known++;
    return '<section class="view" data-view="list">' +
      '<header class="sub-top">' +
        '<button class="back-btn" data-act="home" aria-label="Ana sayfaya dön">' + ICON_BACK + '</button>' +
        '<div class="sub-title"><h2>' + esc(LANGS[lv.lang].label) + ' · ' + esc(lv.code) + '</h2><p>' + arr.length + ' kelime · ' + known + ' öğrenildi</p></div>' +
      '</header>' +
      '<input id="list-search" class="list-search" type="search" placeholder="Kelime veya anlam ara..." autocomplete="off" spellcheck="false" aria-label="Kelime ara" value="' + esc(state.query) + '">' +
      '<ul class="word-list" id="word-list">' + listItemsHTML(lv) + '</ul>' +
    '</section>';
  }

  /* ---------- Render ---------- */
  var app = document.getElementById('app');

  function render() {
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    var html = '';
    if (state.view === 'quiz' && state.quiz) html = quizHTML();
    else if (state.view === 'result' && state.quiz) html = resultHTML();
    else if (state.view === 'list' && state.levelId) html = listHTML();
    else html = homeHTML();
    app.innerHTML = html;
  }

  function scrollTop() {
    try { window.scrollTo(0, 0); } catch (e) { /* yok say */ }
  }

  function pushHistory() {
    try {
      if (!(window.history.state && window.history.state.kelime)) {
        window.history.pushState({ kelime: 1 }, '');
      }
    } catch (e) { /* yok say */ }
  }

  function showHome() {
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    state.view = 'home';
    render();
    try { window.scrollTo(0, state.homeScroll || 0); } catch (e) { /* yok say */ }
  }

  function goHome() {
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    if (window.history.state && window.history.state.kelime) {
      // Geçmişten geri dönünce popstate ana sayfayı çizer.
      window.history.back();
    } else {
      showHome();
    }
  }

  /* ---------- Test mantığı ---------- */
  function makeQuestion(entry, pool, levelId) {
    var target = normTr(entry.tr);
    var others = shuffle(pool.filter(function (x) {
      return x !== entry && normTr(x.tr) !== target;
    })).slice(0, 3);
    var opts = shuffle([entry.tr].concat(others.map(function (o) { return o.tr; })));
    return { levelId: levelId, w: entry.w, tr: entry.tr, p: entry.p, opts: opts, answer: opts.indexOf(entry.tr) };
  }

  function launchQuiz(cfg) {
    var qs = [];
    for (var i = 0; i < cfg.items.length; i++) {
      var it = cfg.items[i];
      var lid = it.levelId || cfg.levelId;
      qs.push(makeQuestion(it.e, data(lid), lid));
    }
    if (!qs.length) return;
    state.quiz = {
      levelId: cfg.levelId,
      lang: cfg.lang,
      mode: cfg.mode,
      title: cfg.title,
      qs: qs,
      idx: 0,
      correct: 0,
      wrongWords: [],
      answered: false
    };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'quiz';
    pushHistory();
    scrollTop();
    render();
  }

  function startLevelQuiz(levelId, mode) {
    var lv = levelById(levelId);
    var lang = lv.lang;
    var items = [];
    var title;

    if (mode === 'mixed') {
      var pool = [];
      LEVELS.forEach(function (l) {
        if (l.lang !== lang) return;
        data(l.id).forEach(function (e) { pool.push({ e: e, levelId: l.id }); });
      });
      items = shuffle(pool).slice(0, ROUND_MIX);
      title = LANGS[lang].label + ' · Karma';
    } else if (mode === 'review') {
      var stR = lstate(levelId);
      items = shuffle(data(levelId).filter(function (e) { return stR.wrong[e.w]; }))
        .map(function (e) { return { e: e, levelId: levelId }; });
      title = LANGS[lang].label + ' · ' + lv.code + ' tekrar';
    } else {
      var st = lstate(levelId);
      var all = data(levelId);
      var wrong = shuffle(all.filter(function (e) { return st.wrong[e.w]; }));
      var unseen = shuffle(all.filter(function (e) { return !st.known[e.w] && !st.wrong[e.w]; }));
      var known = shuffle(all.filter(function (e) { return st.known[e.w]; }));
      items = wrong.slice(0, 4).concat(unseen, known).slice(0, ROUND)
        .map(function (e) { return { e: e, levelId: levelId }; });
      items = shuffle(items);
      title = LANGS[lang].label + ' · ' + lv.code;
    }

    if (!items.length) return;
    launchQuiz({ levelId: levelId, lang: lang, mode: mode, title: title, items: items });
  }

  function openList(levelId) {
    state.levelId = levelId;
    state.query = '';
    state.homeScroll = window.scrollY || 0;
    state.view = 'list';
    pushHistory();
    scrollTop();
    render();
  }

  function setLang(code) {
    if (code !== 'en' && code !== 'de') return;
    state.lang = code;
    db.lastLang = code;
    saveDB();
    render();
  }

  function currentQ() {
    var qz = state.quiz;
    return qz && qz.qs[qz.idx] ? qz.qs[qz.idx] : null;
  }

  function answer(i) {
    var qz = state.quiz;
    if (!qz || qz.answered) return;
    var q = currentQ();
    if (!q || i < 0 || i >= q.opts.length) return;

    var ok = (i === q.answer);
    qz.answered = true;

    var st = lstate(q.levelId);
    if (ok) {
      qz.correct++;
      st.known[q.w] = 1;
      delete st.wrong[q.w];
    } else {
      delete st.known[q.w];
      st.wrong[q.w] = 1;
      var dup = false;
      for (var k = 0; k < qz.wrongWords.length; k++) if (qz.wrongWords[k].w === q.w && qz.wrongWords[k].levelId === q.levelId) dup = true;
      if (!dup) qz.wrongWords.push({ w: q.w, tr: q.tr, levelId: q.levelId });
    }

    db.daily.count = (db.daily.count || 0) + 1;
    saveDB();

    var buttons = app.querySelectorAll('.option');
    for (var b = 0; b < buttons.length; b++) {
      var btn = buttons[b];
      btn.setAttribute('aria-disabled', 'true');
      if (b === q.answer) btn.classList.add('is-correct');
      else if (b === i) btn.classList.add('is-wrong');
      else btn.classList.add('is-dim');
    }

    var fb = app.querySelector('.feedback');
    if (fb) {
      fb.className = 'feedback ' + (ok ? 'is-ok' : 'is-bad');
      fb.innerHTML = ok ? 'Doğru!' : 'Yanlış. Doğru cevap: <strong>' + esc(q.tr) + '</strong>';
    }

    var chip = app.querySelector('.score-chip');
    if (chip) chip.textContent = '✓ ' + qz.correct;

    var bar = app.querySelector('.quiz-progress .bar > i');
    if (bar) bar.style.width = Math.round(((qz.idx + 1) / qz.qs.length) * 100) + '%';

    var canVibrate = navigator.vibrate && (!navigator.userActivation || navigator.userActivation.isActive);
    if (canVibrate) {
      try { navigator.vibrate(ok ? 12 : [18, 40, 18]); } catch (e) { /* yok say */ }
    }

    state.timer = setTimeout(next, ok ? 850 : 1700);
  }

  function next() {
    var qz = state.quiz;
    if (!qz || !qz.answered) return;
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    if (qz.idx + 1 < qz.qs.length) {
      qz.idx++;
      qz.answered = false;
      render();
      scrollTop();
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    var qz = state.quiz;
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    var st = lstate(qz.levelId);
    st.sessions = (st.sessions || 0) + 1;
    saveDB();
    state.view = 'result';
    try {
      if (window.history.state && window.history.state.kelime) window.history.replaceState({ kelime: 1 }, '');
    } catch (e) { /* yok say */ }
    scrollTop();
    render();
  }

  /* ---------- Olaylar ---------- */
  app.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!el) {
      if (state.view === 'quiz' && state.quiz && state.quiz.answered) next();
      return;
    }
    var act = el.dataset.act;

    if (act === 'lang') { setLang(el.dataset.lang); return; }
    if (act === 'start') { startLevelQuiz(el.dataset.level, 'normal'); return; }
    if (act === 'mix') { startLevelQuiz(el.dataset.level || levelById(LEVELS.filter(function (l) { return l.lang === state.lang; })[0].id).id, 'mixed'); return; }
    if (act === 'review') { startLevelQuiz(el.dataset.level, 'review'); return; }
    if (act === 'list') { openList(el.dataset.level); return; }
    if (act === 'home') { goHome(); return; }

    if (act === 'opt') {
      if (!state.quiz) return;
      if (state.quiz.answered) next();
      else answer(parseInt(el.dataset.i, 10));
      return;
    }

    if (act === 'speak-q') {
      var q = currentQ();
      if (q && state.quiz) speak(cleanWord(q.w), state.quiz.lang);
      return;
    }

    if (act === 'speak') {
      speak(cleanWord(el.dataset.w), el.dataset.lang);
      return;
    }

    if (act === 'retry') {
      if (state.quiz) startLevelQuiz(state.quiz.levelId, state.quiz.mode === 'review' ? 'normal' : state.quiz.mode);
      return;
    }

    if (act === 'retry-wrong') {
      var qz = state.quiz;
      if (!qz || !qz.wrongWords.length) return;
      launchQuiz({
        levelId: qz.levelId,
        lang: qz.lang,
        mode: 'review',
        title: LANGS[qz.lang].label + ' · Yanlışlar',
        items: qz.wrongWords.map(function (x) { return { e: { w: x.w, tr: x.tr }, levelId: x.levelId }; })
      });
      return;
    }
  });

  app.addEventListener('input', function (ev) {
    if (ev.target && ev.target.id === 'list-search') {
      state.query = ev.target.value;
      var ul = document.getElementById('word-list');
      if (ul && state.levelId) ul.innerHTML = listItemsHTML(levelById(state.levelId));
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (state.view !== 'quiz' || !state.quiz) return;
    var q = currentQ();
    if (!q) return;
    if (!state.quiz.answered) {
      if (ev.key >= '1' && ev.key <= '4') {
        var i = parseInt(ev.key, 10) - 1;
        if (i < q.opts.length) answer(i);
      }
    } else if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      next();
    }
  });

  window.addEventListener('popstate', function () {
    var atAppEntry = !!(window.history.state && window.history.state.kelime);
    if (state.view === 'home' && atAppEntry) return;
    showHome();
  });

  /* ---------- Başlat ---------- */
  render();

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () { /* çevrimdışı önbellek isteğe bağlı */ });
    });
  }
})();
