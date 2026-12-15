/* Kelime — İngilizce & Almanca kelime çalışması
   Tek sayfa, çerçevesiz (vanilla) uygulama. Veriler assets/data/*.js içindedir. */
(function () {
  'use strict';

  /* ---------- Sabitler ---------- */
  var LEVELS = [
    { id: 'en-b1', lang: 'en', code: 'B1', name: 'Orta', desc: 'Günlük konuşma ve temel iş İngilizcesi' },
    { id: 'en-b2', lang: 'en', code: 'B2', name: 'Orta Üstü', desc: 'Günlük yaşam ve iş İngilizcesi' },
    { id: 'en-c1', lang: 'en', code: 'C1', name: 'İleri', desc: 'Akademik ve edebî İngilizce' },
    { id: 'en-ielts', lang: 'en', code: 'IELTS', name: 'Akademik Sınav', desc: 'IELTS okuma ve yazma kelimeleri' },
    { id: 'en-ielts2', lang: 'en', code: 'IELTS+', name: 'İleri Sınav', desc: 'IELTS ve TOEFL için ileri akademik kelimeler' },
    { id: 'en-phrasal', lang: 'en', code: 'PV', name: 'Deyimsel Fiiller', desc: 'Sık kullanılan fiil + edat kalıpları' },
    { id: 'en-phrases', lang: 'en', code: 'KLP', name: 'Bağlantı Kalıpları', desc: 'Yazma ve konuşmada geçiş ifadeleri' },
    { id: 'en-idioms', lang: 'en', code: 'IDM', name: 'Deyimler', desc: 'Günlük konuşmada sık geçen İngilizce deyimler' },
    { id: 'de-a1', lang: 'de', code: 'A1', name: 'Başlangıç', desc: 'Temel günlük Almanca' },
    { id: 'de-a2', lang: 'de', code: 'A2', name: 'Temel', desc: 'Günlük yaşam, iş, sağlık, seyahat' },
    { id: 'de-b1', lang: 'de', code: 'B1', name: 'Orta', desc: 'İş, toplum, çevre, fikirler' },
    { id: 'de-b2', lang: 'de', code: 'B2', name: 'Orta Üstü', desc: 'İş, toplum ve akademik Almanca' },
    { id: 'de-verbs', lang: 'de', code: 'FV', name: 'Deyimsel Fiiller', desc: 'Sık kullanılan Almanca önekli fiiller' },
    { id: 'de-phrases', lang: 'de', code: 'KLP', name: 'Günlük Kalıplar', desc: 'Konuşmada hazır kullanılan Almanca ifadeler' }
  ];

  var LANGS = {
    en: { label: 'İngilizce', short: 'EN', speech: 'en-US' },
    de: { label: 'Almanca', short: 'DE', speech: 'de-DE' }
  };

  var POS = { f: 'fiil', i: 'isim', s: 'sıfat', z: 'zarf' };

  /* Soru türleri. choice: kelime → Türkçe anlam, reverse: Türkçe → kelime,
     write: anlamı yaz, listen: kelimeyi dinle → anlamı seç */
  var QTYPES = {
    choice: { label: 'Anlamı seç' },
    reverse: { label: 'Ters çevir' },
    write: { label: 'Yazarak' },
    listen: { label: 'Dinleyerek' },
    dictate: { label: 'Dinleyip yaz' },
    mixed: { label: 'Karışık türler' }
  };
  var MIX_QTYPES = ['choice', 'reverse', 'write', 'listen', 'dictate'];

  var ROUND = 10;      // Normal ve tekrar turlarındaki soru sayısı
  var ROUND_MIX = 15;  // Karma turdaki soru sayısı
  var EXAM_COUNT = 20; // Deneme sınavındaki soru sayısı
  var CARD_ROUND = 20; // Kelime kartı turundaki kart sayısı
  var LIST_PAGE = 60;  // Kelime listesinde bir seferde gösterilen satır sayısı
  var RATES = [
    { id: 'slow', label: 'Yavaş', value: 0.72 },
    { id: 'normal', label: 'Normal', value: 0.92 },
    { id: 'fast', label: 'Hızlı', value: 1.15 }
  ];
  var SIZES = [
    { id: 'normal', label: 'Normal' },
    { id: 'large', label: 'Büyük' }
  ];
  var STORE_KEY = 'kelime.v2';
  var OLD_KEY = 'kelime.v1';
  var GOAL_PRESETS = [10, 20, 30, 50];
  var BOX_DAYS = [0, 1, 3, 7, 14, 30, 60]; // aralıklı tekrar: kutu → sonraki tekrar günü
  var DAY_LABELS = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  var LIST_FILTERS = [
    { id: 'all', label: 'Tümü' },
    { id: 'new', label: 'Yeni' },
    { id: 'known', label: 'Öğrenilen' },
    { id: 'wrong', label: 'Yanlışlar' },
    { id: 'fav', label: 'Favoriler' }
  ];
  var THEMES = [
    { id: 'system', label: 'Sistem' },
    { id: 'light', label: 'Açık' },
    { id: 'dark', label: 'Koyu' }
  ];

  var CAN_SPEAK = ('speechSynthesis' in window) && ('SpeechSynthesisUtterance' in window);

  var ICON_BACK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>';
  var ICON_SPEAK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  var ICON_STAR = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.9L12 3.5Z"/></svg>';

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

  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(sec / 60), s = sec % 60;
    return pad2(m) + ':' + pad2(s);
  }

  function addDays(dateStr, n) {
    var p = dateStr.split('-');
    var d = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
    d.setDate(d.getDate() + n);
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

  /* Yazma cevabını karşılaştırma: noktalama ve fazla boşluk fark etmez */
  function normAnswer(s) {
    return normTr(s).replace(/[.,!?;:()[\]"'’]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /* Yabancı kelime yazımı: Türkçe harf kuralı uygulanmaz, ß = ss sayılır */
  function normForeign(s) {
    return String(s).toLocaleLowerCase('en').replace(/ß/g, 'ss')
      .replace(/[.,!?;:()[\]"'’\-]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function editDistance(a, b) {
    if (a === b) return 0;
    if (Math.abs(a.length - b.length) > 2) return 3;
    var prev = [], cur = [];
    for (var j = 0; j <= b.length; j++) prev[j] = j;
    for (var i = 1; i <= a.length; i++) {
      cur[0] = i;
      for (var k = 1; k <= b.length; k++) {
        var cost = a.charAt(i - 1) === b.charAt(k - 1) ? 0 : 1;
        var v = Math.min(prev[k] + 1, cur[k - 1] + 1, prev[k - 1] + cost);
        cur[k] = v;
      }
      for (var m = 0; m <= b.length; m++) prev[m] = cur[m];
    }
    return prev[b.length];
  }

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

  function cleanWord(w) {
    return String(w).replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  }

  /* ---------- Kalıcı kayıt (v2: aralıklı tekrar + ayarlar + günlük geçmiş) ---------- */
  function freshDB() {
    return {
      v: 2,
      levels: {},
      daily: { date: todayStr(), count: 0 },
      days: {},
      lastLang: 'en',
      settings: { goal: 20, qtype: 'choice', theme: 'system', rate: 'normal', size: 'normal' }
    };
  }

  function normalizeDB(d) {
    if (!d || typeof d !== 'object') d = freshDB();
    if (!d.levels || typeof d.levels !== 'object') d.levels = {};
    Object.keys(d.levels).forEach(function (id) {
      var st = d.levels[id];
      if (!st || typeof st !== 'object') { d.levels[id] = { known: {}, wrong: {}, srs: {}, fav: {} }; return; }
      if (!st.known || typeof st.known !== 'object') st.known = {};
      if (!st.wrong || typeof st.wrong !== 'object') st.wrong = {};
      if (!st.srs || typeof st.srs !== 'object') st.srs = {};
      if (!st.fav || typeof st.fav !== 'object') st.fav = {};
    });
    if (!d.daily || typeof d.daily !== 'object') d.daily = { date: todayStr(), count: 0 };
    if (typeof d.daily.count !== 'number' || d.daily.count !== d.daily.count) d.daily.count = 0;
    if (!d.days || typeof d.days !== 'object') d.days = {};
    if (d.daily.date === todayStr() && d.daily.count > 0 && !d.days[todayStr()]) d.days[todayStr()] = d.daily.count;
    if (d.daily.date !== todayStr()) d.daily = { date: todayStr(), count: 0 };
    if (d.lastLang !== 'de') d.lastLang = 'en';
    if (!d.settings || typeof d.settings !== 'object') d.settings = {};
    if (typeof d.settings.goal !== 'number' || !(d.settings.goal >= 1)) d.settings.goal = 20;
    if (d.settings.goal > 500) d.settings.goal = 500;
    if (!QTYPES[d.settings.qtype]) d.settings.qtype = 'choice';
    if (d.settings.theme !== 'light' && d.settings.theme !== 'dark') d.settings.theme = 'system';
    if (d.settings.rate !== 'slow' && d.settings.rate !== 'fast') d.settings.rate = 'normal';
    if (d.settings.size !== 'large') d.settings.size = 'normal';
    d.v = 2;
    return d;
  }

  function loadDB() {
    var d = null;
    try {
      var raw = localStorage.getItem(STORE_KEY) || localStorage.getItem(OLD_KEY);
      if (raw) d = JSON.parse(raw);
    } catch (e) { d = null; }
    return normalizeDB(d);
  }

  function saveDB() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); } catch (e) { /* gizli sekme vb. */ }
  }

  var db = loadDB();

  function applyTheme() {
    var t = (db.settings && db.settings.theme) || 'system';
    var root = document.documentElement;
    if (t === 'light' || t === 'dark') root.setAttribute('data-theme', t);
    else root.removeAttribute('data-theme');
  }
  function applySize() {
    var s = (db.settings && db.settings.size) || 'normal';
    var root = document.documentElement;
    if (s === 'large') root.setAttribute('data-size', 'large');
    else root.removeAttribute('data-size');
  }
  applyTheme();
  applySize();

  function getGoal() { return db.settings.goal || 20; }

  function lstate(id) {
    if (!db.levels[id]) db.levels[id] = { known: {}, wrong: {}, srs: {}, fav: {} };
    var st = db.levels[id];
    if (!st.known) st.known = {};
    if (!st.wrong) st.wrong = {};
    if (!st.srs) st.srs = {};
    if (!st.fav) st.fav = {};
    return st;
  }

  /* Günlük hedefe ulaşılan gün sayısı: şu anki seri ve en uzun seri */
  function streakInfo() {
    var goal = getGoal();
    var cur = 0;
    var d = todayStr();
    if ((db.days[d] || 0) < goal) d = addDays(d, -1);
    while ((db.days[d] || 0) >= goal) { cur++; d = addDays(d, -1); }
    var best = 0, run = 0, prev = null;
    Object.keys(db.days).sort().forEach(function (k) {
      if ((db.days[k] || 0) >= goal) {
        run = (prev !== null && k === addDays(prev, 1)) ? run + 1 : 1;
        prev = k;
        if (run > best) best = run;
      } else {
        run = 0; prev = null;
      }
    });
    return { cur: cur, best: Math.max(best, cur) };
  }

  function isDue(e, st) {
    if (!st) return false;
    if (st.wrong && st.wrong[e.w]) return true;
    var s = st.srs && st.srs[e.w];
    return !!(s && s.due && s.due <= todayStr());
  }

  function dueCount(levelId) {
    var st = db.levels[levelId];
    if (!st) return 0;
    var n = 0;
    var arr = data(levelId);
    for (var i = 0; i < arr.length; i++) if (isDue(arr[i], st)) n++;
    return n;
  }

  var state = {
    view: 'home',
    lang: db.lastLang,
    levelId: null,
    query: '',
    listFilter: 'all',
    listLimit: LIST_PAGE,
    quiz: null,
    cards: null,
    timer: null,
    tick: null,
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
      var rateVal = 0.92;
      for (var r = 0; r < RATES.length; r++) if (RATES[r].id === db.settings.rate) rateVal = RATES[r].value;
      u.rate = rateVal;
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
    var st = db.levels[l.id] || { known: {}, wrong: {}, srs: {} };
    var known = 0;
    for (var i = 0; i < arr.length; i++) {
      if (st.known && st.known[arr[i].w]) known++;
    }
    var pct = arr.length ? Math.round((known / arr.length) * 100) : 0;
    var due = dueCount(l.id);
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
        (due ? '<button class="chip-btn is-review" data-act="review" data-level="' + l.id + '">Tekrar zamanı · ' + due + '</button>' : '') +
        '<button class="chip-btn" data-act="list" data-level="' + l.id + '">Kelime listesi (' + arr.length + ')</button>' +
      '</div>' +
    '</article>';
  }

  /* Günün kelimesi: aynı gün ve dil için hep aynı kelimeyi seçer */
  function dailyWord(lang) {
    var pool = [];
    langLevels(lang).forEach(function (l) {
      data(l.id).forEach(function (e) { pool.push({ e: e, l: l }); });
    });
    if (!pool.length) return null;
    var s = todayStr() + '|' + lang;
    var seed = 0;
    for (var i = 0; i < s.length; i++) seed = (seed * 31 + s.charCodeAt(i)) >>> 0;
    return pool[seed % pool.length];
  }

  /* Seçili dilde yanlış bilinen ve henüz öğrenilmemiş kelimeler */
  function weakItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (!(st.known && st.known[e.w]) && s && (s.bad || 0) >= 1) {
          res.push({ e: e, levelId: l.id, weight: (s.bad || 0) - (s.ok || 0) * 0.1 });
        }
      });
    });
    res.sort(function (a, b) { return b.weight - a.weight; });
    return res;
  }

  function dailyWordHTML() {
    var dw = dailyWord(state.lang);
    if (!dw) return '';
    var e = dw.e, lv = dw.l;
    return '<div class="daily-card">' +
      '<div class="daily-head"><span class="daily-lab">Günün kelimesi</span><span class="lang-chip">' + esc(LANGS[lv.lang].label) + ' · ' + esc(lv.code) + '</span></div>' +
      '<div class="daily-body">' +
        '<div class="daily-main">' +
          '<div class="daily-word-row"><h2 class="daily-word" lang="' + lv.lang + '">' + formatWord(e) + '</h2>' + posHTML(e) + '</div>' +
          '<p class="daily-tr">' + esc(e.tr) + '</p>' +
        '</div>' +
        (CAN_SPEAK ? '<button class="speak-btn" data-act="speak-daily" data-w="' + esc(e.w) + '" data-lang="' + lv.lang + '" aria-label="Günün kelimesini dinle">' + ICON_SPEAK + '</button>' : '') +
      '</div>' +
    '</div>';
  }

  function homeHTML() {
    var lang = state.lang;
    var lvls = langLevels(lang);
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

    var goal = getGoal();
    var today = db.daily.count || 0;
    var goalPct = Math.min(100, Math.round((today / goal) * 100));
    var goalDone = today >= goal;
    var streak = streakInfo();
    var weakCount = weakItems(lang).length;

    var qtype = db.settings.qtype;
    var qtypeRow = Object.keys(QTYPES).filter(function (k) {
      return (k !== 'listen' && k !== 'dictate') || CAN_SPEAK;
    }).map(function (k) {
      return '<button class="qtype-chip' + (qtype === k ? ' is-on' : '') + '" aria-pressed="' + (qtype === k) + '" data-act="qtype" data-qtype="' + k + '">' + QTYPES[k].label + '</button>';
    }).join('');

    return '<section class="view" data-view="home">' +
      '<header class="home-head">' +
        '<div class="brand">' +
          '<div class="brand-mark" aria-hidden="true">K</div>' +
          '<div><h1>Kelime</h1><p class="brand-sub">Telefonda kelime çalış · 4 şıklı test</p></div>' +
        '</div>' +
      '</header>' +
      '<div class="stats">' +
        '<div class="stat"><div class="stat-num">' + today + '</div><div class="stat-lab">Bugün çözülen soru</div></div>' +
        '<div class="stat"><div class="stat-num">' + known + '<span class="stat-of"> / ' + total + '</span></div><div class="stat-lab">' + LANGS[lang].label + ' · öğrenilen kelime</div></div>' +
      '</div>' +
      '<div class="goal-box' + (goalDone ? ' is-done' : '') + '">' +
        '<div class="goal-top"><span class="goal-lab">Günlük hedef' + (streak.cur > 0 ? ' · ' + streak.cur + ' günlük seri' : '') + '</span><span class="goal-num">' + today + ' / ' + goal + (goalDone ? ' · Tamam ✓' : '') + '</span></div>' +
        '<div class="bar"><i style="width:' + goalPct + '%"></i></div>' +
      '</div>' +
      '<div class="quick-row">' +
        '<button class="quick-btn" data-act="stats">İstatistikler</button>' +
        '<button class="quick-btn" data-act="settings">Ayarlar ve yedek</button>' +
      '</div>' +
      '<div class="lang-switch" role="tablist" aria-label="Dil seçimi">' + tabs + '</div>' +
      dailyWordHTML() +
      '<h2 class="section-title section-title-sm">Soru türü</h2>' +
      '<div class="qtype-row" role="group" aria-label="Soru türü">' + qtypeRow + '</div>' +
      '<div class="mode-row">' +
        '<button class="mode-btn" data-act="exam"><span class="mode-title">Deneme Sınavı</span><span class="mode-sub">' + EXAM_COUNT + ' soru · karışık türler · süreli</span></button>' +
        '<button class="mode-btn" data-act="cards"><span class="mode-title">Kelime Kartları</span><span class="mode-sub">' + CARD_ROUND + ' kart · bil / bilmiyorum</span></button>' +
        (weakCount ? '<button class="mode-btn mode-wide" data-act="weak-run"><span class="mode-title">Zayıf Kelimeleri Çalış</span><span class="mode-sub">' + weakCount + ' kelime · yanlış yaptıkların</span></button>' : '') +
      '</div>' +
      '<button class="mix-btn" data-act="mix" data-level="' + lvls[0].id + '">' +
        '<span><span class="mix-title">Karma Çalış</span><span class="mix-sub">' + LANGS[lang].label + ' · tüm seviyelerden ' + ROUND_MIX + ' soru · ' + QTYPES[qtype].label + '</span></span>' +
        '<span class="mix-arrow" aria-hidden="true">→</span>' +
      '</button>' +
      '<h2 class="section-title">Seviyeler</h2>' +
      '<div class="level-list">' + lvls.map(levelCardHTML).join('') + '</div>' +
      '<p class="foot-note">Bir kelimeyi doğru bilince “öğrenildi” sayılır ve aralıklı tekrar takvimine girer. Yanlış bilinenler tekrar listesine eklenir. İlerlemen bu cihazda saklanır.</p>' +
    '</section>';
  }

  /* ---------- HTML: Test ---------- */
  function optionHTML(o, i, lang) {
    return '<button class="option" data-act="opt" data-i="' + i + '">' +
      '<span class="opt-key">' + (i + 1) + '</span>' +
      '<span class="opt-text"' + (lang ? ' lang="' + lang + '"' : '') + '>' + esc(o) + '</span>' +
    '</button>';
  }

  function speakBtnHTML() {
    return CAN_SPEAK ? '<button class="speak-btn" data-act="speak-q" aria-label="Telaffuzu dinle">' + ICON_SPEAK + '</button>' : '';
  }

  function quizHTML() {
    var qz = state.quiz;
    var q = qz.qs[qz.idx];
    var lv = levelById(q.levelId);
    var pct = Math.round((qz.idx / qz.qs.length) * 100);
    var qt = q.qtype;
    var prompt = '';
    var body = '';

    if (qt === 'reverse') {
      prompt = '<div class="q-word-row">' +
          '<h2 class="q-word q-word-tr">' + esc(q.tr) + '</h2>' +
        '</div>' +
        '<p class="q-hint">' + esc(LANGS[lv.lang].label) + ' karşılığını seç</p>';
      body = '<div class="options" role="group" aria-label="Seçenekler">' +
        q.opts.map(function (o, i) { return optionHTML(o, i, lv.lang); }).join('') + '</div>';
    } else if (qt === 'write') {
      prompt = '<div class="q-word-row">' +
          '<h2 class="q-word" lang="' + lv.lang + '">' + formatWord(q) + '</h2>' +
          speakBtnHTML() +
        '</div>' +
        '<p class="q-hint">Türkçe anlamını yaz</p>';
      body = '<div class="write-row">' +
        '<input id="write-input" class="write-input" type="text" lang="tr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Türkçe anlam..." aria-label="Türkçe anlamını yaz">' +
        '<button class="btn btn-primary write-btn" data-act="check">Kontrol Et</button>' +
      '</div>';
    } else if (qt === 'listen') {
      prompt = '<div class="listen-box">' +
          '<button class="listen-btn" data-act="speak-q" aria-label="Kelimeyi tekrar dinle">' + ICON_SPEAK + '</button>' +
          '<span class="listen-lab">Kelimeyi dinle</span>' +
        '</div>' +
        '<p class="q-hint">Duyduğun kelimenin Türkçe anlamını seç</p>';
      body = '<div class="options" role="group" aria-label="Seçenekler">' +
        q.opts.map(function (o, i) { return optionHTML(o, i); }).join('') + '</div>';
    } else if (qt === 'dictate') {
      prompt = '<div class="listen-box">' +
          '<button class="listen-btn" data-act="speak-q" aria-label="Kelimeyi tekrar dinle">' + ICON_SPEAK + '</button>' +
          '<span class="listen-lab">Kelimeyi dinle</span>' +
        '</div>' +
        '<p class="q-hint">' + esc(LANGS[lv.lang].label) + ' kelimeyi yaz</p>';
      body = '<div class="write-row">' +
        '<input id="write-input" class="write-input" type="text" lang="' + lv.lang + '" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Kelimeyi yaz..." aria-label="Duyduğun kelimeyi yaz">' +
        '<button class="btn btn-primary write-btn" data-act="check">Kontrol Et</button>' +
      '</div>';
    } else {
      prompt = '<div class="q-word-row">' +
          '<h2 class="q-word" lang="' + lv.lang + '">' + formatWord(q) + '</h2>' +
          speakBtnHTML() +
        '</div>' +
        '<p class="q-hint">Türkçe anlamını seç</p>';
      body = '<div class="options" role="group" aria-label="Seçenekler">' +
        q.opts.map(function (o, i) { return optionHTML(o, i); }).join('') + '</div>';
    }

    return '<section class="view" data-view="quiz">' +
      '<header class="quiz-top">' +
        '<button class="back-btn" data-act="home" aria-label="Çalışmayı bırak ve ana sayfaya dön">' + ICON_BACK + '</button>' +
        '<div class="quiz-progress">' +
          '<div class="q-meta-row"><span class="quiz-title">' + esc(qz.title) + '</span><span class="q-count">' + (qz.idx + 1) + ' / ' + qz.qs.length + '</span>' + (qz.exam ? '<span class="exam-time" id="quiz-timer" aria-label="Geçen süre">00:00</span>' : '') + '</div>' +
          '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '</div>' +
        '<span class="score-chip" aria-label="Doğru sayısı">✓ ' + qz.correct + '</span>' +
      '</header>' +
      '<article class="quiz-card">' +
        '<div class="q-meta">' +
          '<span class="lang-chip">' + esc(LANGS[lv.lang].label) + ' · ' + esc(lv.code) + '</span>' +
          posHTML(q) +
          '<span class="pos-chip">' + esc(QTYPES[qt].label) + '</span>' +
        '</div>' +
        prompt + body +
        '<button class="skip-btn" data-act="skip">Bilmiyorum, cevabı göster</button>' +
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

    var goalHTML = qz.goalHit ? '<p class="result-goal">Günlük hedef tamamlandı ✓ · ' + (db.daily.count || 0) + ' / ' + getGoal() + '</p>' : '';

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
        '<p class="result-sub">' + esc(qz.title) + ' · ' + total + ' soru · ' + QTYPES[qz.qtype].label + (qz.exam && qz.elapsed !== null && qz.elapsed !== undefined ? ' · Süre: ' + fmtTime(qz.elapsed) : '') + '</p>' +
        goalHTML +
        wrongHTML +
        '<div class="btn-row">' + buttons + '</div>' +
      '</article>' +
    '</section>';
  }

  /* ---------- HTML: Kelime listesi ---------- */
  function listFiltered(lv) {
    var st = db.levels[lv.id] || { known: {}, wrong: {}, srs: {}, fav: {} };
    var q = normTr(state.query.trim());
    var f = state.listFilter;
    return data(lv.id).filter(function (e) {
      if (q && normTr(e.w).indexOf(q) === -1 && normTr(e.tr).indexOf(q) === -1) return false;
      var isKnown = !!(st.known && st.known[e.w]);
      var isWrong = !!(st.wrong && st.wrong[e.w]);
      var isFav = !!(st.fav && st.fav[e.w]);
      if (f === 'known') return isKnown;
      if (f === 'wrong') return isWrong;
      if (f === 'fav') return isFav;
      if (f === 'new') return !isKnown && !isWrong;
      return true;
    });
  }

  function listItemsHTML(lv) {
    var st = db.levels[lv.id] || { known: {}, wrong: {}, srs: {}, fav: {} };
    var arr = listFiltered(lv);
    if (!arr.length) return '<li class="empty">Sonuç bulunamadı.</li>';
    var shown = arr.slice(0, state.listLimit);
    return shown.map(function (e) {
      var cls = (st.known && st.known[e.w]) ? ' is-known' : (st.wrong && st.wrong[e.w]) ? ' is-wrong' : '';
      var isFav = !!(st.fav && st.fav[e.w]);
      return '<li class="w-item">' +
        '<button class="w-row' + cls + '" data-act="speak" data-w="' + esc(e.w) + '" data-lang="' + lv.lang + '" aria-label="' + esc(e.w + ' — ' + e.tr + '. Telaffuzu dinle.') + '">' +
          '<span class="w-dot" aria-hidden="true"></span>' +
          '<span class="w-main">' +
            '<span class="w-top"><span class="w-word" lang="' + lv.lang + '">' + formatWord(e) + '</span>' + posHTML(e) + '</span>' +
            '<span class="w-tr">' + esc(e.tr) + '</span>' +
          '</span>' +
          (CAN_SPEAK ? '<span class="w-speak" aria-hidden="true">' + ICON_SPEAK + '</span>' : '') +
        '</button>' +
        '<button class="w-star' + (isFav ? ' is-on' : '') + '" data-act="fav" data-level="' + lv.id + '" data-w="' + esc(e.w) + '" aria-pressed="' + isFav + '" aria-label="' + esc(e.w + (isFav ? ' kelimesini favorilerden çıkar' : ' kelimesini favorilere ekle')) + '">' + ICON_STAR + '</button>' +
      '</li>';
    }).join('');
  }

  function listPagerHTML(lv) {
    var total = listFiltered(lv).length;
    var shown = Math.min(state.listLimit, total);
    if (total <= shown) return '';
    return '<p class="list-count">' + shown + ' / ' + total + ' kelime gösteriliyor</p>' +
      '<button class="btn btn-ghost run-btn" data-act="more">Daha fazla göster (' + Math.min(LIST_PAGE, total - shown) + ')</button>';
  }

  function refreshList() {
    if (!state.levelId) return;
    var lv = levelById(state.levelId);
    var ul = document.getElementById('word-list');
    if (ul) ul.innerHTML = listItemsHTML(lv);
    var foot = document.getElementById('list-foot');
    if (foot) foot.innerHTML = listPagerHTML(lv);
  }

  function listHTML() {
    var lv = levelById(state.levelId);
    var arr = data(lv.id);
    var st = db.levels[lv.id] || { known: {}, wrong: {}, srs: {} };
    var known = 0;
    for (var i = 0; i < arr.length; i++) if (st.known && st.known[arr[i].w]) known++;
    var favCount = st.fav ? Object.keys(st.fav).length : 0;
    return '<section class="view" data-view="list">' +
      '<header class="sub-top">' +
        '<button class="back-btn" data-act="home" aria-label="Ana sayfaya dön">' + ICON_BACK + '</button>' +
        '<div class="sub-title"><h2>' + esc(LANGS[lv.lang].label) + ' · ' + esc(lv.code) + '</h2><p>' + arr.length + ' kelime · ' + known + ' öğrenildi</p></div>' +
        '<button class="print-btn" data-act="print" aria-label="Kelime listesini yazdır">Yazdır</button>' +
      '</header>' +
      '<h1 class="print-title">Kelime · ' + esc(LANGS[lv.lang].label) + ' ' + esc(lv.code) + '</h1>' +
      '<input id="list-search" class="list-search" type="search" placeholder="Kelime veya anlam ara..." autocomplete="off" spellcheck="false" aria-label="Kelime ara" value="' + esc(state.query) + '">' +
      '<div class="qtype-row list-filter" role="group" aria-label="Kelime durumuna göre filtrele">' +
        LIST_FILTERS.map(function (fl) {
          return '<button class="qtype-chip' + (state.listFilter === fl.id ? ' is-on' : '') + '" aria-pressed="' + (state.listFilter === fl.id) + '" data-act="filter" data-filter="' + fl.id + '">' + fl.label + '</button>';
        }).join('') +
      '</div>' +
      (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-run" data-level="' + lv.id + '">Favorileri çalış (' + Math.min(favCount, ROUND) + ')</button>' : '') +
      '<ul class="word-list" id="word-list">' + listItemsHTML(lv) + '</ul>' +
      '<div id="list-foot">' + listPagerHTML(lv) + '</div>' +
    '</section>';
  }

  /* ---------- HTML: İstatistikler ---------- */
  function statWordRow(x) {
    return '<li class="stat-word">' +
      '<span class="stat-word-main">' +
        '<span class="w-word" lang="' + x.l.lang + '">' + formatWord(x.e) + '</span>' +
        '<span class="w-tr">' + esc(x.e.tr) + '</span>' +
      '</span>' +
      '<span class="pos-chip">' + esc(x.l.code) + '</span>' +
    '</li>';
  }

  function statsHTML() {
    var lang = state.lang;
    var lvls = langLevels(lang);
    var today = todayStr();
    var total = 0, known = 0, due = 0, okAll = 0, badAll = 0;
    var weak = [], strong = [];

    lvls.forEach(function (l) {
      var arr = data(l.id);
      var st = db.levels[l.id];
      total += arr.length;
      if (!st) return;
      arr.forEach(function (e) {
        var s = st.srs && st.srs[e.w];
        var isKnown = !!(st.known && st.known[e.w]);
        if (isKnown) known++;
        if (isDue(e, st)) due++;
        if (s) {
          okAll += s.ok || 0;
          badAll += s.bad || 0;
        }
        if (!isKnown && s && (s.bad || 0) >= 1) {
          weak.push({ e: e, l: l, s: s });
        }
        if (isKnown && s && (s.ok || 0) >= 3) {
          strong.push({ e: e, l: l, s: s });
        }
      });
    });

    weak.sort(function (a, b) { return (b.s.bad || 0) - (a.s.bad || 0) || (a.s.ok || 0) - (b.s.ok || 0); });
    strong.sort(function (a, b) { return (b.s.ok || 0) - (a.s.ok || 0); });

    var pctKnown = total ? Math.round((known / total) * 100) : 0;
    var accuracy = (okAll + badAll) ? Math.round((okAll / (okAll + badAll)) * 100) : null;

    var days = [];
    var max = 1;
    for (var i = 6; i >= 0; i--) {
      var ds = addDays(today, -i);
      var c = db.days[ds] || 0;
      if (c > max) max = c;
      var dt = new Date(parseInt(ds.slice(0, 4), 10), parseInt(ds.slice(5, 7), 10) - 1, parseInt(ds.slice(8, 10), 10));
      days.push({ ds: ds, c: c, label: DAY_LABELS[dt.getDay()] });
    }
    var weekTotal = days.reduce(function (s, d) { return s + d.c; }, 0);
    var goalDays = days.filter(function (d) { return d.c >= getGoal(); }).length;
    var streak = streakInfo();

    var weekHTML = '<div class="week-chart" role="img" aria-label="Son 7 günün soru sayıları: ' + days.map(function (d) { return d.label + ' ' + d.c; }).join(', ') + '">' +
      days.map(function (d) {
        return '<div class="week-col' + (d.ds === today ? ' is-today' : '') + '">' +
          '<span class="week-c">' + (d.c || '') + '</span>' +
          '<div class="week-bar"><i style="height:' + Math.round((d.c / max) * 100) + '%"></i></div>' +
          '<span class="week-d">' + d.label + '</span>' +
        '</div>';
      }).join('') +
    '</div>';

    var weakHTML = weak.length
      ? '<ul class="stat-word-list">' + weak.slice(0, 10).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz yanlış bilinen kelime yok.</p>';
    var strongHTML = strong.length
      ? '<ul class="stat-word-list">' + strong.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Bir kelime 3 kez doğru bilinince burada görünür.</p>';

    return '<section class="view" data-view="stats">' +
      '<header class="sub-top">' +
        '<button class="back-btn" data-act="home" aria-label="Ana sayfaya dön">' + ICON_BACK + '</button>' +
        '<div class="sub-title"><h2>İstatistikler</h2><p>' + esc(LANGS[lang].label) + ' · günlük hedef ' + getGoal() + ' soru</p></div>' +
      '</header>' +
      '<div class="stat-grid">' +
        '<div class="stat"><div class="stat-num">' + pctKnown + '%</div><div class="stat-lab">Öğrenilen (' + known + ' / ' + total + ')</div></div>' +
        '<div class="stat"><div class="stat-num">' + due + '</div><div class="stat-lab">Bugün tekrar edilecek</div></div>' +
        '<div class="stat"><div class="stat-num">' + (accuracy === null ? '—' : accuracy + '%') + '</div><div class="stat-lab">Doğru cevap oranı</div></div>' +
        '<div class="stat"><div class="stat-num">' + weekTotal + '</div><div class="stat-lab">Son 7 günde soru</div></div>' +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Son 7 gün</h3>' +
        '<p class="panel-desc">Bu hafta ' + goalDays + ' gün hedefe ulaştın.' + (streak.cur > 0 ? ' Şu anki seri: ' + streak.cur + ' gün.' : '') + ' En uzun seri: ' + streak.best + ' gün.</p>' +
        weekHTML +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Zayıf kelimeler</h3>' +
        '<p class="panel-desc">En çok yanlış yapılanlar önce gelir.</p>' +
        weakHTML +
        (weak.length ? '<button class="btn btn-ghost run-btn" data-act="weak-run">Zayıf kelimeleri çalış (' + Math.min(weak.length, ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Güçlü kelimeler</h3>' +
        '<p class="panel-desc">En çok doğru bilinen kelimeler.</p>' +
        strongHTML +
      '</div>' +
    '</section>';
  }

  /* ---------- HTML: Ayarlar ---------- */
  function settingsHTML() {
    var goal = getGoal();
    var presets = GOAL_PRESETS.map(function (g) {
      return '<button class="qtype-chip' + (g === goal ? ' is-on' : '') + '" aria-pressed="' + (g === goal) + '" data-act="goal" data-goal="' + g + '">' + g + ' soru</button>';
    }).join('');
    var curTheme = db.settings.theme || 'system';
    var themes = THEMES.map(function (t) {
      return '<button class="qtype-chip' + (t.id === curTheme ? ' is-on' : '') + '" aria-pressed="' + (t.id === curTheme) + '" data-act="theme" data-theme="' + t.id + '">' + t.label + '</button>';
    }).join('');
    var curSize = db.settings.size || 'normal';
    var sizes = SIZES.map(function (s) {
      return '<button class="qtype-chip' + (s.id === curSize ? ' is-on' : '') + '" aria-pressed="' + (s.id === curSize) + '" data-act="size" data-size="' + s.id + '">' + s.label + '</button>';
    }).join('');
    var curRate = db.settings.rate || 'normal';
    var rates = RATES.map(function (r) {
      return '<button class="qtype-chip' + (r.id === curRate ? ' is-on' : '') + '" aria-pressed="' + (r.id === curRate) + '" data-act="rate" data-rate="' + r.id + '">' + r.label + '</button>';
    }).join('');
    return '<section class="view" data-view="settings">' +
      '<header class="sub-top">' +
        '<button class="back-btn" data-act="home" aria-label="Ana sayfaya dön">' + ICON_BACK + '</button>' +
        '<div class="sub-title"><h2>Ayarlar</h2><p>Veriler bu cihazda saklanır</p></div>' +
      '</header>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Günlük hedef</h3>' +
        '<p class="panel-desc">Günde kaç soru çözmek istiyorsun?</p>' +
        '<div class="qtype-row">' + presets + '</div>' +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Görünüm</h3>' +
        '<p class="panel-desc">Tema seç. “Sistem” telefonun açık/koyu ayarını izler.</p>' +
        '<div class="qtype-row">' + themes + '</div>' +
        '<p class="panel-desc panel-desc-2">Yazı boyutu</p>' +
        '<div class="qtype-row">' + sizes + '</div>' +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Ses</h3>' +
        '<p class="panel-desc">Kelime okunurken sesin hızı. Yalnız tarayıcı sesi olan cihazlarda çalışır.</p>' +
        '<div class="qtype-row">' + rates + '</div>' +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Yedekleme</h3>' +
        '<p class="panel-desc">İlerlemeni dosyaya kaydet veya başka bir cihazdan geri yükle.</p>' +
        '<div class="btn-row btn-row-tight">' +
          '<button class="btn btn-primary" data-act="export">Yedeği indir</button>' +
          '<button class="btn btn-ghost" data-act="import">Yedeği içe aktar</button>' +
        '</div>' +
        '<input id="import-file" type="file" accept="application/json,.json" hidden>' +
        '<p class="panel-note">Cihazlar arası otomatik eşitleme için sunucu hesabı gerekir. Şimdilik yedek dosyası kullanılıyor.</p>' +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Sıfırlama</h3>' +
        '<p class="panel-desc">Tüm ilerleme ve ayarlar silinir. Bu işlem geri alınamaz.</p>' +
        '<button class="btn btn-danger" data-act="reset">İlerlemeyi sıfırla</button>' +
      '</div>' +
    '</section>';
  }

  /* ---------- Yedekleme ---------- */
  function exportBackup() {
    var payload = { app: 'kelime', version: 2, exportedAt: new Date().toISOString(), data: db };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'kelime-yedek-' + todayStr() + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function importBackup(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var parsed = null;
      try { parsed = JSON.parse(String(reader.result)); } catch (e) { parsed = null; }
      var incoming = parsed && parsed.data ? parsed.data : parsed;
      if (!incoming || typeof incoming !== 'object' || !incoming.levels || typeof incoming.levels !== 'object') {
        window.alert('Bu dosya geçerli bir Kelime yedeği değil.');
        return;
      }
      if (!window.confirm('Mevcut ilerlemen yedekteki verilerle değiştirilecek. Devam edilsin mi?')) return;
      db = normalizeDB(incoming);
      saveDB();
      window.alert('Yedek geri yüklendi.');
      location.reload();
    };
    reader.onerror = function () { window.alert('Dosya okunamadı.'); };
    reader.readAsText(file);
  }

  function resetAll() {
    if (!window.confirm('Tüm ilerlemen ve ayarların silinecek. Emin misin?')) return;
    db = freshDB();
    saveDB();
    location.reload();
  }

  /* ---------- HTML: Kelime kartları ---------- */
  function cardHTML() {
    var c = state.cards;
    if (c.done) {
      var total = c.items.length;
      var pct = total ? Math.round((c.known / total) * 100) : 0;
      var title = pct === 100 ? 'Hepsini bildin!' : pct >= 70 ? 'İyi iş!' : pct >= 40 ? 'Fena değil' : 'Biraz daha çalış';
      var wrongHTML = c.wrong.length
        ? '<div class="wrong-block"><p class="wrong-head">Tekrar edilecek kelimeler</p><ul class="wrong-list">' +
          c.wrong.map(function (x) {
            var lg = levelById(x.levelId).lang;
            return '<li class="wrong-item"><span class="wrong-w" lang="' + lg + '">' + formatWord({ w: x.w }) + '</span><span class="wrong-tr">' + esc(x.tr) + '</span></li>';
          }).join('') + '</ul></div>'
        : '<p class="result-perfect">Bilmediğin kart yok.</p>';
      return '<section class="view" data-view="cards">' +
        '<article class="result">' +
          '<div class="ring" style="--p:' + pct + '" role="img" aria-label="Bilinen kart yüzdesi: ' + pct + '">' +
            '<div class="ring-inner"><div><div class="ring-num">%' + pct + '</div><div class="ring-lab">' + c.known + '/' + total + ' kart</div></div></div>' +
          '</div>' +
          '<h2 class="result-title">' + title + '</h2>' +
          '<p class="result-sub">' + esc(LANGS[c.lang].label) + ' · Kelime kartları · ' + total + ' kart</p>' +
          (c.known + c.unknown >= getGoal() || (db.daily.count || 0) >= getGoal() ? '<p class="result-goal">Günlük hedef tamamlandı ✓ · ' + (db.daily.count || 0) + ' / ' + getGoal() + '</p>' : '') +
          wrongHTML +
          '<div class="btn-row">' +
            '<button class="btn btn-primary" data-act="cards">Yeni Kart Turu</button>' +
            '<button class="btn btn-ghost" data-act="home">Ana Sayfa</button>' +
          '</div>' +
        '</article>' +
      '</section>';
    }
    var it = c.items[c.idx];
    var lv = levelById(it.levelId);
    var e = it.e;
    var pct = Math.round((c.idx / c.items.length) * 100);
    return '<section class="view" data-view="cards">' +
      '<header class="quiz-top">' +
        '<button class="back-btn" data-act="home" aria-label="Kart turunu bırak ve ana sayfaya dön">' + ICON_BACK + '</button>' +
        '<div class="quiz-progress">' +
          '<div class="q-meta-row"><span class="quiz-title">' + esc(LANGS[c.lang].label) + ' · Kelime kartları</span><span class="q-count">' + (c.idx + 1) + ' / ' + c.items.length + '</span></div>' +
          '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
        '</div>' +
        '<span class="score-chip" aria-label="Bilinen kart sayısı">✓ ' + c.known + '</span>' +
      '</header>' +
      '<article class="flash-card' + (c.revealed ? ' is-revealed' : '') + '">' +
        '<div class="q-meta">' +
          '<span class="lang-chip">' + esc(LANGS[lv.lang].label) + ' · ' + esc(lv.code) + '</span>' + posHTML(e) +
        '</div>' +
        '<div class="flash-word-row">' +
          '<h2 class="flash-word" lang="' + lv.lang + '">' + formatWord(e) + '</h2>' +
          (CAN_SPEAK ? '<button class="speak-btn" data-act="speak-card" aria-label="Telaffuzu dinle">' + ICON_SPEAK + '</button>' : '') +
        '</div>' +
        (c.revealed
          ? '<div class="flash-answer"><span class="flash-lab">Türkçe anlamı</span><p class="flash-tr">' + esc(e.tr) + '</p></div>'
          : '<p class="q-hint flash-hint">Anlamını hatırlamaya çalış, sonra cevabı gör.</p>') +
      '</article>' +
      '<div class="btn-row">' +
        (!c.revealed
          ? '<button class="btn btn-primary" data-act="card-show">Cevabı Göster</button>'
          : '<button class="btn btn-primary" data-act="card-yes">Biliyorum</button>' +
            '<button class="btn btn-ghost" data-act="card-no">Bilmiyorum</button>') +
      '</div>' +
    '</section>';
  }

  function answerCard(ok) {
    var c = state.cards;
    if (!c || c.done || !c.revealed) return;
    var it = c.items[c.idx];
    applySRS(it.levelId, it.e.w, it.e.tr, ok, c.wrong);
    if (ok) c.known++; else c.unknown++;
    c.idx++;
    c.revealed = false;
    if (c.idx >= c.items.length) c.done = true;
    vibrate(ok);
    render();
    scrollTop();
  }

  function printList() {
    var prev = state.listLimit;
    state.listLimit = 99999;
    refreshList();
    var restore = function () {
      state.listLimit = prev;
      refreshList();
      window.removeEventListener('afterprint', restore);
    };
    window.addEventListener('afterprint', restore);
    try { window.print(); } catch (e) { restore(); }
  }

  /* ---------- Render ---------- */
  var app = document.getElementById('app');

  function updateTimerLabel() {
    var qz = state.quiz;
    if (!qz || !qz.exam) return;
    var el = document.getElementById('quiz-timer');
    if (el) el.textContent = fmtTime((Date.now() - qz.startedAt) / 1000);
  }

  function render() {
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    if (state.tick) { clearInterval(state.tick); state.tick = null; }
    var html = '';
    if (state.view === 'quiz' && state.quiz) html = quizHTML();
    else if (state.view === 'result' && state.quiz) html = resultHTML();
    else if (state.view === 'cards' && state.cards) html = cardHTML();
    else if (state.view === 'list' && state.levelId) html = listHTML();
    else if (state.view === 'stats') html = statsHTML();
    else if (state.view === 'settings') html = settingsHTML();
    else html = homeHTML();
    app.innerHTML = html;

    if (state.view === 'quiz' && state.quiz && state.quiz.exam) {
      updateTimerLabel();
      state.tick = setInterval(updateTimerLabel, 1000);
    }

    if (state.view === 'quiz' && state.quiz && !state.quiz.answered) {
      var q = currentQ();
      if (q) {
        if ((q.qtype === 'write' || q.qtype === 'dictate') && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
          var wi = document.getElementById('write-input');
          if (wi) wi.focus();
        }
        if (q.qtype === 'listen' || q.qtype === 'dictate') speak(cleanWord(q.w), levelById(q.levelId).lang);
      }
    }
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
    if (state.tick) { clearInterval(state.tick); state.tick = null; }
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

  function openSub(view) {
    state.homeScroll = window.scrollY || 0;
    state.view = view;
    pushHistory();
    scrollTop();
    render();
  }

  /* ---------- Test mantığı ---------- */
  function makeQuestion(entry, pool, levelId, qtype) {
    if (qtype === 'listen' && !CAN_SPEAK) qtype = 'choice';
    if (qtype === 'dictate' && !CAN_SPEAK) qtype = 'write';
    var q = { levelId: levelId, w: entry.w, tr: entry.tr, p: entry.p, qtype: qtype };

    if (qtype === 'write' || qtype === 'dictate') {
      return q;
    }

    if (qtype === 'reverse') {
      var used = {};
      used[entry.w] = 1;
      var others = [];
      var cand = shuffle(pool.filter(function (x) { return x !== entry; }));
      for (var i = 0; i < cand.length && others.length < 3; i++) {
        if (!used[cand[i].w]) { used[cand[i].w] = 1; others.push(cand[i]); }
      }
      var optsR = shuffle([entry.w].concat(others.map(function (o) { return o.w; })));
      q.opts = optsR;
      q.answer = optsR.indexOf(entry.w);
      return q;
    }

    var target = normTr(entry.tr);
    var usedTr = {};
    usedTr[target] = 1;
    var othersTr = [];
    var candTr = shuffle(pool.filter(function (x) { return x !== entry; }));
    for (var j = 0; j < candTr.length && othersTr.length < 3; j++) {
      var key = normTr(candTr[j].tr);
      if (!usedTr[key]) { usedTr[key] = 1; othersTr.push(candTr[j]); }
    }
    var opts = shuffle([entry.tr].concat(othersTr.map(function (o) { return o.tr; })));
    q.opts = opts;
    q.answer = opts.indexOf(entry.tr);
    return q;
  }

  function launchQuiz(cfg) {
    var qtype = cfg.qtype || db.settings.qtype || 'choice';
    if (!QTYPES[qtype]) qtype = 'choice';
    var mixedPool = MIX_QTYPES.filter(function (k) { return (k !== 'listen' && k !== 'dictate') || CAN_SPEAK; });
    var qs = [];
    for (var i = 0; i < cfg.items.length; i++) {
      var it = cfg.items[i];
      var lid = it.levelId || cfg.levelId;
      var qt = qtype === 'mixed' ? mixedPool[Math.floor(Math.random() * mixedPool.length)] : qtype;
      qs.push(makeQuestion(it.e, data(lid), lid, qt));
    }
    if (!qs.length) return;
    state.quiz = {
      levelId: cfg.levelId,
      lang: cfg.lang,
      mode: cfg.mode,
      qtype: qtype,
      title: cfg.title,
      qs: qs,
      idx: 0,
      correct: 0,
      wrongWords: [],
      answered: false,
      goalHit: false,
      exam: !!cfg.exam,
      startedAt: Date.now(),
      elapsed: null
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
      langLevels(lang).forEach(function (l) {
        data(l.id).forEach(function (e) { pool.push({ e: e, levelId: l.id }); });
      });
      items = shuffle(pool).slice(0, ROUND_MIX);
      title = LANGS[lang].label + ' · Karma';
    } else if (mode === 'review') {
      var stR = lstate(levelId);
      items = shuffle(data(levelId).filter(function (e) { return isDue(e, stR); }))
        .slice(0, ROUND)
        .map(function (e) { return { e: e, levelId: levelId }; });
      title = LANGS[lang].label + ' · ' + lv.code + ' tekrar';
    } else if (mode === 'fav') {
      var stF = lstate(levelId);
      items = shuffle(data(levelId).filter(function (e) { return stF.fav && stF.fav[e.w]; }))
        .slice(0, ROUND)
        .map(function (e) { return { e: e, levelId: levelId }; });
      title = LANGS[lang].label + ' · ' + lv.code + ' favoriler';
    } else if (mode === 'weak') {
      items = weakItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · Zayıf kelimeler';
    } else {
      var st = lstate(levelId);
      var all = data(levelId);
      var due = shuffle(all.filter(function (e) { return isDue(e, st); }));
      var picked = due.slice(0, 4);
      var pickedSet = {};
      picked.forEach(function (e) { pickedSet[e.w] = 1; });
      var unseen = shuffle(all.filter(function (e) {
        return !st.known[e.w] && !st.wrong[e.w] && !(st.srs && st.srs[e.w]) && !pickedSet[e.w];
      }));
      var known = shuffle(all.filter(function (e) { return st.known[e.w] && !pickedSet[e.w]; }));
      items = picked.concat(unseen, known).slice(0, ROUND)
        .map(function (e) { return { e: e, levelId: levelId }; });
      items = shuffle(items);
      title = LANGS[lang].label + ' · ' + lv.code;
    }

    if (!items.length) return;
    launchQuiz({ levelId: levelId, lang: lang, mode: mode, title: title, items: items });
  }

  function startExam() {
    var lang = state.lang;
    var pool = [];
    langLevels(lang).forEach(function (l) {
      data(l.id).forEach(function (e) { pool.push({ e: e, levelId: l.id }); });
    });
    var items = shuffle(pool).slice(0, EXAM_COUNT);
    if (!items.length) return;
    launchQuiz({
      levelId: langLevels(lang)[0].id,
      lang: lang,
      mode: 'exam',
      qtype: 'mixed',
      title: LANGS[lang].label + ' · Deneme sınavı',
      items: items,
      exam: true
    });
  }

  function startCards() {
    var lang = state.lang;
    var due = [], unseen = [], known = [], unknown = [];
    langLevels(lang).forEach(function (l) {
      var st = lstate(l.id);
      var all = data(l.id);
      all.forEach(function (e) {
        var item = { e: e, levelId: l.id };
        if (isDue(e, st)) due.push(item);
        else if (!st.known[e.w] && !st.wrong[e.w] && !(st.srs && st.srs[e.w])) unseen.push(item);
        else if (st.wrong[e.w]) unknown.push(item);
        else if (st.known[e.w]) known.push(item);
      });
    });
    var pool = shuffle(due).concat(shuffle(unknown), shuffle(unseen), shuffle(known));
    var items = pool.slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = {
      lang: lang,
      items: items,
      idx: 0,
      revealed: false,
      known: 0,
      unknown: 0,
      wrong: [],
      done: false
    };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function openList(levelId) {
    state.levelId = levelId;
    state.query = '';
    state.listFilter = 'all';
    state.listLimit = LIST_PAGE;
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

  function updateQuizChrome(qz) {
    var chip = app.querySelector('.score-chip');
    if (chip) chip.textContent = '✓ ' + qz.correct;
    var bar = app.querySelector('.quiz-progress .bar > i');
    if (bar) bar.style.width = Math.round(((qz.idx + 1) / qz.qs.length) * 100) + '%';
  }

  function vibrate(ok) {
    var canVibrate = navigator.vibrate && (!navigator.userActivation || navigator.userActivation.isActive);
    if (canVibrate) {
      try { navigator.vibrate(ok ? 12 : [18, 40, 18]); } catch (e) { /* yok say */ }
    }
  }

  /* Bir kelimeye doğru / yanlış cevabı işle: aralıklı tekrar, günlük sayaç, günlük geçmiş */
  function applySRS(levelId, w, tr, ok, wrongList) {
    var st = lstate(levelId);
    var today = todayStr();
    var srs = st.srs[w] || { box: 0, due: today, ok: 0, bad: 0 };

    if (ok) {
      st.known[w] = 1;
      delete st.wrong[w];
      var nb = Math.min(BOX_DAYS.length - 1, (srs.box || 0) + 1);
      srs.box = nb;
      srs.due = addDays(today, BOX_DAYS[nb]);
      srs.ok = (srs.ok || 0) + 1;
    } else {
      delete st.known[w];
      st.wrong[w] = 1;
      srs.box = 0;
      srs.due = today;
      srs.bad = (srs.bad || 0) + 1;
      if (wrongList) {
        var dup = false;
        for (var k = 0; k < wrongList.length; k++) {
          if (wrongList[k].w === w && wrongList[k].levelId === levelId) dup = true;
        }
        if (!dup) wrongList.push({ w: w, tr: tr, levelId: levelId });
      }
    }

    st.srs[w] = srs;
    db.daily.count = (db.daily.count || 0) + 1;
    db.days[today] = db.daily.count;
    saveDB();
  }

  function recordAnswer(q, ok) {
    var qz = state.quiz;
    qz.answered = true;
    if (ok) qz.correct++;
    applySRS(q.levelId, q.w, q.tr, ok, qz.wrongWords);
  }

  function correctAnswerHTML(q) {
    if (q.qtype === 'reverse') {
      return '<span lang="' + levelById(q.levelId).lang + '">' + formatWord(q) + '</span>';
    }
    if (q.qtype === 'dictate') {
      return '<span lang="' + levelById(q.levelId).lang + '">' + formatWord(q) + '</span> · ' + esc(q.tr);
    }
    return esc(q.tr);
  }

  function answer(i) {
    var qz = state.quiz;
    if (!qz || qz.answered) return;
    var q = currentQ();
    if (!q || i < 0 || i >= q.opts.length) return;

    var ok = (i === q.answer);
    recordAnswer(q, ok);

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
      if (ok) {
        fb.innerHTML = q.qtype === 'listen'
          ? 'Doğru! <span lang="' + levelById(q.levelId).lang + '">' + formatWord(q) + '</span> = ' + esc(q.tr)
          : 'Doğru!';
      } else {
        fb.innerHTML = 'Yanlış. Doğru cevap: <strong>' + correctAnswerHTML(q) + '</strong>';
      }
    }

    updateQuizChrome(qz);
    vibrate(ok);
    state.timer = setTimeout(next, ok ? 850 : 1700);
  }

  function skipQuestion() {
    var qz = state.quiz;
    if (!qz || qz.answered) return;
    var q = currentQ();
    if (!q) return;
    recordAnswer(q, false);

    if (q.qtype === 'write' || q.qtype === 'dictate') {
      var input = document.getElementById('write-input');
      if (input) { input.disabled = true; input.classList.add('is-wrong'); }
      var btn = app.querySelector('.write-btn');
      if (btn) { btn.setAttribute('aria-disabled', 'true'); btn.textContent = 'Yanlış'; }
    } else {
      var buttons = app.querySelectorAll('.option');
      for (var b = 0; b < buttons.length; b++) {
        var el = buttons[b];
        el.setAttribute('aria-disabled', 'true');
        if (b === q.answer) el.classList.add('is-correct');
        else el.classList.add('is-dim');
      }
    }

    var skip = app.querySelector('.skip-btn');
    if (skip) skip.setAttribute('aria-disabled', 'true');

    var fb = app.querySelector('.feedback');
    if (fb) {
      fb.className = 'feedback is-bad';
      fb.innerHTML = 'Doğru cevap: <strong>' + correctAnswerHTML(q) + '</strong>';
    }

    updateQuizChrome(qz);
    vibrate(false);
    state.timer = setTimeout(next, 1900);
  }

  function checkWrite() {
    var qz = state.quiz;
    if (!qz || qz.answered) return;
    var q = currentQ();
    if (!q || (q.qtype !== 'write' && q.qtype !== 'dictate')) return;
    var input = document.getElementById('write-input');
    var val = input ? input.value : '';
    if (!normTr(val).trim()) { if (input) input.focus(); return; }

    var isDictate = q.qtype === 'dictate';
    var given = isDictate ? normForeign(val) : normAnswer(val);
    var target = isDictate ? normForeign(cleanWord(q.w)) : normAnswer(q.tr);
    var typo = false;
    var ok = given === target;
    if (!ok && isDictate) {
      // Almanca isimde artikel yazmadan da doğru say
      var mArt = /^(der|die|das)\s+(.+)$/.exec(target);
      if (mArt && given === mArt[2]) ok = true;
    }
    if (!ok && target.replace(/ /g, '').length >= 4) {
      var dist = editDistance(given.replace(/ /g, ''), target.replace(/ /g, ''));
      if (dist <= 1) { ok = true; typo = true; }
    }
    recordAnswer(q, ok);

    if (input) {
      input.disabled = true;
      input.classList.add(ok ? 'is-correct' : 'is-wrong');
    }
    var btn = app.querySelector('.write-btn');
    if (btn) {
      btn.setAttribute('aria-disabled', 'true');
      btn.textContent = ok ? 'Doğru' : 'Yanlış';
    }
    var fb = app.querySelector('.feedback');
    if (fb) {
      fb.className = 'feedback ' + (ok ? 'is-ok' : 'is-bad');
      if (isDictate) {
        var ansHTML = '<strong lang="' + levelById(q.levelId).lang + '">' + formatWord(q) + '</strong> · ' + esc(q.tr);
        if (ok) fb.innerHTML = typo ? 'Doğru! Küçük yazım hatası var, doğrusu: ' + ansHTML : 'Doğru! ' + ansHTML;
        else fb.innerHTML = 'Yanlış. Doğru cevap: ' + ansHTML;
      } else if (ok) fb.innerHTML = typo ? 'Doğru! Küçük yazım hatası var, doğrusu: <strong>' + esc(q.tr) + '</strong>' : 'Doğru!';
      else fb.innerHTML = 'Yanlış. Doğru cevap: <strong>' + esc(q.tr) + '</strong>';
    }

    updateQuizChrome(qz);
    vibrate(ok);
    state.timer = setTimeout(next, ok ? 850 : 1900);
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
    if (state.tick) { clearInterval(state.tick); state.tick = null; }
    if (qz.exam && qz.elapsed === null) qz.elapsed = Math.max(1, Math.round((Date.now() - qz.startedAt) / 1000));
    var st = lstate(qz.levelId);
    st.sessions = (st.sessions || 0) + 1;
    qz.goalHit = (db.daily.count || 0) >= getGoal();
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
    if (act === 'mix') { startLevelQuiz(el.dataset.level || langLevels(state.lang)[0].id, 'mixed'); return; }
    if (act === 'review') { startLevelQuiz(el.dataset.level, 'review'); return; }
    if (act === 'list') { openList(el.dataset.level); return; }
    if (act === 'exam') { startExam(); return; }
    if (act === 'cards') { if (state.view === 'cards' && state.cards && !state.cards.done) return; startCards(); return; }
    if (act === 'card-show') { if (state.cards && !state.cards.revealed) { state.cards.revealed = true; render(); } return; }
    if (act === 'card-yes') { answerCard(true); return; }
    if (act === 'card-no') { answerCard(false); return; }
    if (act === 'speak-card') {
      var cc = state.cards;
      if (cc && !cc.done) { var ci = cc.items[cc.idx]; speak(cleanWord(ci.e.w), levelById(ci.levelId).lang); }
      return;
    }
    if (act === 'print') { printList(); return; }
    if (act === 'size') {
      var sz = el.dataset.size;
      if (sz !== 'normal' && sz !== 'large') return;
      db.settings.size = sz;
      saveDB();
      applySize();
      render();
      return;
    }
    if (act === 'rate') {
      var rt = el.dataset.rate;
      if (rt !== 'slow' && rt !== 'normal' && rt !== 'fast') return;
      db.settings.rate = rt;
      saveDB();
      render();
      return;
    }
    if (act === 'fav-run') { startLevelQuiz(el.dataset.level, 'fav'); return; }
    if (act === 'weak-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'weak'); return; }
    if (act === 'theme') {
      var th = el.dataset.theme;
      if (th !== 'system' && th !== 'light' && th !== 'dark') return;
      db.settings.theme = th;
      saveDB();
      applyTheme();
      render();
      return;
    }
    if (act === 'filter') {
      var fl = el.dataset.filter;
      if (!fl) return;
      state.listFilter = fl;
      state.listLimit = LIST_PAGE;
      render();
      return;
    }
    if (act === 'more') {
      state.listLimit += LIST_PAGE;
      refreshList();
      return;
    }
    if (act === 'home') { goHome(); return; }
    if (act === 'stats') { openSub('stats'); return; }
    if (act === 'settings') { openSub('settings'); return; }

    if (act === 'qtype') {
      var qt = el.dataset.qtype;
      if (!QTYPES[qt] || ((qt === 'listen' || qt === 'dictate') && !CAN_SPEAK)) return;
      db.settings.qtype = qt;
      saveDB();
      render();
      return;
    }

    if (act === 'goal') {
      var g = parseInt(el.dataset.goal, 10);
      if (!(g >= 1)) return;
      db.settings.goal = g;
      saveDB();
      render();
      return;
    }

    if (act === 'export') { exportBackup(); return; }
    if (act === 'import') {
      var f = document.getElementById('import-file');
      if (f) f.click();
      return;
    }
    if (act === 'reset') { resetAll(); return; }

    if (act === 'opt') {
      if (!state.quiz) return;
      if (state.quiz.answered) next();
      else answer(parseInt(el.dataset.i, 10));
      return;
    }

    if (act === 'check') { checkWrite(); return; }
    if (act === 'skip') { skipQuestion(); return; }

    if (act === 'fav') {
      var fLv = el.dataset.level;
      var fW = el.dataset.w;
      if (!fLv || !fW) return;
      var fSt = lstate(fLv);
      if (fSt.fav[fW]) delete fSt.fav[fW];
      else fSt.fav[fW] = 1;
      saveDB();
      if (state.view === 'list' && state.levelId === fLv) render();
      return;
    }

    if (act === 'speak-q') {
      var q = currentQ();
      if (q && state.quiz) speak(cleanWord(q.w), levelById(q.levelId).lang);
      return;
    }

    if (act === 'speak-daily') {
      speak(cleanWord(el.dataset.w), el.dataset.lang);
      return;
    }

    if (act === 'speak') {
      speak(cleanWord(el.dataset.w), el.dataset.lang);
      return;
    }

    if (act === 'retry') {
      if (!state.quiz) return;
      if (state.quiz.mode === 'exam') { state.lang = state.quiz.lang; startExam(); return; }
      startLevelQuiz(state.quiz.levelId, state.quiz.mode === 'review' ? 'normal' : state.quiz.mode);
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
      state.listLimit = LIST_PAGE;
      refreshList();
    }
  });

  app.addEventListener('change', function (ev) {
    if (ev.target && ev.target.id === 'import-file') {
      var file = ev.target.files && ev.target.files[0];
      ev.target.value = '';
      importBackup(file);
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (state.view === 'cards' && state.cards && !state.cards.done) {
      if ((ev.key === 'Enter' || ev.key === ' ') && !state.cards.revealed) {
        ev.preventDefault();
        state.cards.revealed = true;
        render();
      }
      return;
    }
    if (state.view !== 'quiz' || !state.quiz) return;
    var q = currentQ();
    if (!q) return;
    if (!state.quiz.answered) {
      if (q.qtype === 'write' || q.qtype === 'dictate') {
        if (ev.key === 'Enter') { ev.preventDefault(); checkWrite(); }
        return;
      }
      if (ev.key >= '1' && ev.key <= '4') {
        var i = parseInt(ev.key, 10) - 1;
        if (q.opts && i < q.opts.length) answer(i);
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

  /* ---------- Service worker: çevrimdışı önbellek + güncelleme bildirimi ---------- */
  function showUpdateBanner(worker) {
    if (document.getElementById('sw-update')) return;
    var bar = document.createElement('div');
    bar.id = 'sw-update';
    bar.className = 'update-bar';
    bar.setAttribute('role', 'status');
    bar.innerHTML = '<span>Yeni sürüm hazır.</span><button class="update-btn" type="button">Yenile</button>';
    bar.querySelector('button').addEventListener('click', function () {
      try { worker.postMessage({ type: 'SKIP_WAITING' }); } catch (e) { location.reload(); }
    });
    document.body.appendChild(bar);
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () {
      var hadController = !!navigator.serviceWorker.controller;
      var reloading = false;

      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (reloading || !hadController) return;
        reloading = true;
        location.reload();
      });

      navigator.serviceWorker.register('./sw.js').then(function (reg) {
        if (reg.waiting && hadController) showUpdateBanner(reg.waiting);
        reg.addEventListener('updatefound', function () {
          var nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', function () {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) showUpdateBanner(nw);
          });
        });
        document.addEventListener('visibilitychange', function () {
          if (!document.hidden) reg.update().catch(function () { /* yok say */ });
        });
      }).catch(function () { /* çevrimdışı önbellek isteğe bağlı */ });
    });
  }
})();
