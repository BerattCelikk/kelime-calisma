/* Kelime — günlük hedef, aralıklı tekrar durumu, uygulama durumu (assets/js/app/srs-state.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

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

  function isLearning(e, st) {
    return !!(e && st && st.srs && st.srs[e.w] &&
      !(st.known && st.known[e.w]) && !(st.wrong && st.wrong[e.w]));
  }

  /* Günlük hedefe ulaşılan gün sayısı: şu anki seri ve en uzun seri */
  function streakInfo() {
    return core.streakInfo(db.days, todayStr(), getGoal());
  }

  function isDue(e, st) {
    return core.isDue(e, st, todayStr());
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
    listSort: 'default',
    listLimit: LIST_PAGE,
    listSelected: {},
    quiz: null,
    cards: null,
    timer: null,
    tick: null,
    homeScroll: 0,
    navOpen: false,
    speaking: { topicId: null, text: '', result: '', loading: false, listening: false, search: '', favOnly: false },
    cloze: { idx: 0, score: 0, total: 0, done: false, answered: false, chosen: null, hint: false, wrong: [], startedAt: null, timeRecorded: false },
    clozeLevel: 'all',
    clozeFavOnly: false,
    clozeSearch: '',
    grammar: { topicId: null, phase: 'topics', card: 0, idx: 0, score: 0, total: 0, done: false, answered: false, chosen: null, hint: false, wrong: [], startedAt: null, timeRecorded: false, items: null },
    grammarSearch: '',
    grammarLevelFilter: 'all',
    grammarStatusFilter: 'all',
    grammarFavOnly: false,
    goalCelebratedDate: '',
    speakingLang: null,
    clozeLang: null,
    grammarLang: null
  };

