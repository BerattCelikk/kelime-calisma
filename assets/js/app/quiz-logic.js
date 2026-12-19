/* Kelime — test mantığı, cevap işleme, SRS (assets/js/app/quiz-logic.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

  /* ---------- Test mantığı ---------- */
  function makeQuestion(entry, pool, levelId, qtype) {
    return core.makeQuestion(entry, pool, levelId, qtype, CAN_SPEAK, shuffle);
  }

  function launchQuiz(cfg) {
    var qtype = cfg.qtype || db.settings.qtype || 'choice';
    if (!QTYPES[qtype]) qtype = 'choice';
    var qs = [];
    for (var i = 0; i < cfg.items.length; i++) {
      var it = cfg.items[i];
      var lid = it.levelId || cfg.levelId;
      var qt = qtype === 'mixed' ? core.pickMixedQtype(it.e, CAN_SPEAK) : qtype;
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
      requeued: {},
      answered: false,
      hint: false,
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
    } else if (mode === 'fav-all') {
      items = favItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · Favori kelimeler';
    } else if (mode === 'strong') {
      items = strongItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · Güçlü kelimeler';
    } else if (mode === 'lowest-box') {
      items = lowestBoxItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · En düşük kutu';
    } else if (mode === 'highest-box') {
      items = highestBoxItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · En yüksek kutu';
    } else if (mode === 'least-correct') {
      items = leastCorrectItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · En az doğru';
    } else if (mode === 'most-wrong') {
      items = mostWrongItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · En çok yanlış';
    } else if (mode === 'recent-wrong') {
      items = recentWrongItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · Son yanlışlar';
    } else if (mode === 'most-practiced') {
      items = mostPracticedItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · En çok çalışılan';
    } else if (mode === 'least-practiced') {
      items = leastPracticedItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · En az çalışılan';
    } else if (mode === 'least-practiced-known') {
      items = leastPracticedKnownItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · En az çalışılan öğrenilenler';
    } else if (mode === 'recent-practiced') {
      items = recentPracticedItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · En son çalışılan';
    } else if (mode === 'oldest-practiced') {
      items = oldestPracticedItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · En eski çalışılan';
    } else if (mode === 'long-unpracticed') {
      items = longUnpracticedItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · Uzun süredir çalışılmayan';
    } else if (mode === 'recent-strong') {
      items = recentStrongItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · Son öğrenilen';
    } else if (mode === 'recent-strong-known') {
      items = recentStrongKnownItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · Son öğrenilen (öğrenilmiş)';
    } else if (mode === 'most-correct') {
      items = mostCorrectItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · En çok doğru';
    } else if (mode === 'long-unpracticed-known') {
      items = longUnpracticedKnownItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · Uzun süredir tekrar edilmeyen öğrenilenler';
    } else if (mode === 'most-wrong-known') {
      items = mostWrongKnownItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · En çok yanlış öğrenilenler';
    } else if (mode === 'recent-wrong-known') {
      items = recentWrongKnownItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · Son yanlış öğrenilenler';
    } else if (mode === 'fav-wrong') {
      items = favWrongItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · En çok yanlış favoriler';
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
    var due = [], unseen = [], learning = [], known = [];
    langLevels(lang).forEach(function (l) {
      var st = lstate(l.id);
      var all = data(l.id);
      all.forEach(function (e) {
        var item = { e: e, levelId: l.id };
        var hasSrs = !!(st.srs && st.srs[e.w]);
        if (isDue(e, st)) due.push(item);
        else if (st.known && st.known[e.w]) known.push(item);
        else if (hasSrs) learning.push(item);
        else unseen.push(item);
      });
    });
    var pool = shuffle(due).concat(shuffle(unseen), shuffle(learning), shuffle(known));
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

  function startWeakCards() {
    var lang = state.lang;
    var items = weakItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startStrongCards() {
    var lang = state.lang;
    var items = strongItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startLowestBoxCards() {
    var lang = state.lang;
    var items = lowestBoxItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startHighestBoxCards() {
    var lang = state.lang;
    var items = highestBoxItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startLeastCorrectCards() {
    var lang = state.lang;
    var items = leastCorrectItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startMostWrongCards() {
    var lang = state.lang;
    var items = mostWrongItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startRecentWrongCards() {
    var lang = state.lang;
    var items = recentWrongItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startMostPracticedCards() {
    var lang = state.lang;
    var items = mostPracticedItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startLeastPracticedCards() {
    var lang = state.lang;
    var items = leastPracticedItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startLeastPracticedKnownCards() {
    var lang = state.lang;
    var items = leastPracticedKnownItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startRecentPracticedCards() {
    var lang = state.lang;
    var items = recentPracticedItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startOldestPracticedCards() {
    var lang = state.lang;
    var items = oldestPracticedItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startLongUnpracticedCards() {
    var lang = state.lang;
    var items = longUnpracticedItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startRecentStrongCards() {
    var lang = state.lang;
    var items = recentStrongItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startRecentStrongKnownCards() {
    var lang = state.lang;
    var items = recentStrongKnownItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startMostCorrectCards() {
    var lang = state.lang;
    var items = mostCorrectItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startLongUnpracticedKnownCards() {
    var lang = state.lang;
    var items = longUnpracticedKnownItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startMostWrongKnownCards() {
    var lang = state.lang;
    var items = mostWrongKnownItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startRecentWrongKnownCards() {
    var lang = state.lang;
    var items = recentWrongKnownItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startFavWrongCards() {
    var lang = state.lang;
    var items = favWrongItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startDueCards() {
    var lang = state.lang;
    var items = dueItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startLevelCards(levelId) {
    var lv = levelById(levelId);
    var st = lstate(levelId);
    var due = [], unseen = [], learning = [], known = [];
    data(levelId).forEach(function (e) {
      var item = { e: e, levelId: levelId };
      var hasSrs = !!(st.srs && st.srs[e.w]);
      if (isDue(e, st)) due.push(item);
      else if (st.known && st.known[e.w]) known.push(item);
      else if (hasSrs) learning.push(item);
      else unseen.push(item);
    });
    var pool = shuffle(due).concat(shuffle(unseen), shuffle(learning), shuffle(known));
    var items = pool.slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lv.lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    if (state.view === 'list') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startFavCards() {
    var lang = state.lang;
    var items = favItems(lang).slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = { lang: lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function startLevelFavCards(levelId) {
    var lv = levelById(levelId);
    var st = lstate(levelId);
    var items = shuffle(data(levelId).filter(function (e) { return st.fav && st.fav[e.w]; }))
      .slice(0, CARD_ROUND)
      .map(function (e) { return { e: e, levelId: levelId }; });
    if (!items.length) return;
    state.cards = { lang: lv.lang, items: items, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    if (state.view === 'list') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function openList(levelId) {
    state.levelId = levelId;
    state.query = '';
    state.listFilter = 'all';
    state.listSort = 'default';
    state.listLimit = LIST_PAGE;
    state.listSelected = {};
    state.homeScroll = window.scrollY || 0;
    state.view = 'list';
    pushHistory();
    scrollTop();
    render();
  }

  function setLang(code) {
    if (!LANGS[code]) return;
    state.lang = code;
    db.lastLang = code;
    saveDB();
    if (isLangDataLoaded(code)) { render(); return; }
    loadLangData(code).then(function () {
      if (state.lang === code) render();
    });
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
  function applySRS(levelId, entry, ok, wrongList) {
    ensureDaily();
    var st = lstate(levelId);
    var w = entry.w;
    var today = todayStr();
    var next = core.srsAdvance(st.srs[w], ok, today, BOX_DAYS);

    if (ok) {
      delete st.wrong[w];
      if (next.box >= KNOWN_BOX) st.known[w] = 1;
      // Tur içinde tekrar sorulup doğru bilinen kelime, "tekrar edilecekler" listesinden çıkar.
      if (wrongList) {
        for (var r = wrongList.length - 1; r >= 0; r--) {
          if (wrongList[r].w === w && wrongList[r].levelId === levelId) wrongList.splice(r, 1);
        }
      }
    } else {
      delete st.known[w];
      st.wrong[w] = 1;
      if (wrongList) {
        var dup = false;
        for (var k = 0; k < wrongList.length; k++) {
          if (wrongList[k].w === w && wrongList[k].levelId === levelId) dup = true;
        }
        if (!dup) wrongList.push({ w: w, tr: entry.tr, p: entry.p, py: entry.py, rom: entry.rom, levelId: levelId });
      }
    }

    st.srs[w] = next;
    db.daily.count = (db.daily.count || 0) + 1;
    db.days[today] = db.daily.count;
    saveDB();
  }

  /* Gramer, boşluk doldurma ve konuşma ilerlemesini kaydet */
  function recordExtra(kind, key, ok) {
    ensureDaily();
    if (!db.extra || typeof db.extra !== 'object') db.extra = core.freshDB(todayStr()).extra;
    var bucket = db.extra[kind];
    if (!bucket) bucket = db.extra[kind] = { answered: 0, correct: 0 };
    bucket.answered = (bucket.answered || 0) + 1;
    if (ok) bucket.correct = (bucket.correct || 0) + 1;
    var mapKey = kind === 'grammar' ? 'byTopic' : kind === 'cloze' ? 'byLevel' : null;
    if (mapKey) {
      if (!bucket[mapKey] || typeof bucket[mapKey] !== 'object') bucket[mapKey] = {};
      var k = key || 'all';
      if (!bucket[mapKey][k]) bucket[mapKey][k] = { answered: 0, correct: 0 };
      bucket[mapKey][k].answered++;
      if (ok) bucket[mapKey][k].correct++;
    }
    // Gramer ve boşluk soruları da günlük hedef sayacına eklenir.
    db.daily.count = (db.daily.count || 0) + 1;
    db.days[todayStr()] = db.daily.count;
    saveDB();
  }

  function grammarTopicTitle(id) {
    var all = (window.GRAMMAR_TOPICS || []).concat(window.GRAMMAR_TOPICS_DE || [], window.GRAMMAR_TOPICS_ZH || [], window.GRAMMAR_TOPICS_KO || []);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i].title + ' (' + all[i].level + ')';
    return id;
  }

  function extraStatsHTML() {
    var ex = db.extra || {};
    var g = ex.grammar || { answered: 0, correct: 0, byTopic: {} };
    var c = ex.cloze || { answered: 0, correct: 0, byLevel: {} };
    var sp = ex.speaking || { scored: 0 };
    var lessonStats = grammarLessonStats();
    var lessonLine = lessonStats.read + ' / ' + lessonStats.total + ' ders okundu';
    if (!g.answered && !c.answered && !(sp.scored || 0) && !lessonStats.read) {
      return '<div class="panel"><h3 class="panel-title">Gramer, boşluk ve konuşma</h3>' +
        '<p class="panel-note">Bu bölümlerde ders okumaya veya soru çözmeye başlayınca ilerlemen burada görünür.</p></div>';
    }
    function pctOf(b) { return b && b.answered ? Math.round((b.correct / b.answered) * 100) : null; }
    var gPct = pctOf(g), cPct = pctOf(c);
    var weakTopics = [];
    Object.keys(g.byTopic || {}).forEach(function (id) {
      var b = g.byTopic[id];
      if (!b || !b.answered) return;
      var bad = b.answered - (b.correct || 0);
      if (bad > 0) weakTopics.push({ id: id, bad: bad, answered: b.answered, correct: b.correct || 0 });
    });
    weakTopics.sort(function (a, b) { return b.bad - a.bad || b.answered - a.answered; });
    var levelRows = [];
    Object.keys(c.byLevel || {}).forEach(function (lv) {
      var b = c.byLevel[lv];
      if (!b || !b.answered) return;
      levelRows.push(lv + ': ' + b.answered + ' cümle · %' + pctOf(b) + ' doğru');
    });
    return '<div class="panel">' +
      '<h3 class="panel-title">Gramer, boşluk ve konuşma</h3>' +
      '<p class="panel-desc">Bu bölümlerde çözdüğün sorular günlük hedefe ve son 7 gün sayacına eklenir.</p>' +
      '<ul class="stat-word-list">' +
        '<li class="stat-word"><span class="stat-word-main"><span class="w-word">Gramer</span><span class="w-tr">' + (g.answered ? g.answered + ' soru · %' + gPct + ' doğru · ' : 'Henüz soru çözülmedi · ') + lessonLine + '</span></span></li>' +
        '<li class="stat-word"><span class="stat-word-main"><span class="w-word">Boşluk Doldur</span><span class="w-tr">' + (c.answered ? c.answered + ' cümle · %' + cPct + ' doğru' : 'Henüz çözülmedi') + '</span></span></li>' +
        (sp.scored ? '<li class="stat-word"><span class="stat-word-main"><span class="w-word">Speaking</span><span class="w-tr">' + sp.scored + ' değerlendirme</span></span></li>' : '') +
      '</ul>' +
      (levelRows.length ? '<p class="panel-note">Boşluk doldurma seviyeleri: ' + esc(levelRows.join(' · ')) + '</p>' : '') +
      (weakTopics.length
        ? '<p class="panel-desc panel-desc-2">Zayıf gramer konuları</p><ul class="stat-word-list">' +
          weakTopics.slice(0, 5).map(function (t) {
            return '<li class="stat-word"><span class="stat-word-main"><span class="w-word">' + esc(grammarTopicTitle(t.id)) + '</span><span class="w-tr">' + t.answered + ' soru · %' + pctOf(t) + ' doğru</span></span><button class="chip-btn" type="button" data-act="grammar-weak" data-topic="' + esc(t.id) + '">Bu konuyu çalış</button></li>';
          }).join('') + '</ul>'
        : '') +
    '</div>';
  }

  function recordAnswer(q, ok) {
    var qz = state.quiz;
    qz.answered = true;
    if (ok) qz.correct++;
    applySRS(q.levelId, q, ok, qz.wrongWords);

    // Yanlış cevaplanan kelimeyi aynı turun sonuna bir kez daha sor (deneme sınavı hariç).
    if (!ok && !qz.exam) {
      if (!qz.requeued) qz.requeued = {};
      var rk = q.levelId + '|' + q.w;
      if (!qz.requeued[rk]) {
        qz.requeued[rk] = 1;
        var retryQ = makeQuestion(q, data(q.levelId), q.levelId, q.qtype);
        retryQ.retry = true;
        qz.qs.push(retryQ);
      }
    }
  }

  function correctAnswerHTML(q) {
    if (q.qtype === 'reverse') {
      return '<span lang="' + levelById(q.levelId).lang + '">' + formatWord(q) + '</span>';
    }
    if (q.qtype === 'dictate' || q.qtype === 'writeRev') {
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
      fb.innerHTML += exampleHTML(q, levelById(q.levelId).lang);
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

    if (core.isTypedQtype(q.qtype)) {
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
      fb.innerHTML = 'Doğru cevap: <strong>' + correctAnswerHTML(q) + '</strong>' + exampleHTML(q, levelById(q.levelId).lang);
    }

    updateQuizChrome(qz);
    vibrate(false);
    state.timer = setTimeout(next, 1900);
  }

  function checkWrite() {
    var qz = state.quiz;
    if (!qz || qz.answered) return;
    var q = currentQ();
    if (!core.isTypedQtype(q.qtype)) return;
    var input = document.getElementById('write-input');
    var val = input ? input.value : '';
    if (!normTr(val).trim()) { if (input) input.focus(); return; }

    var isDictate = q.qtype === 'dictate' || q.qtype === 'writeRev';
    var given = isDictate ? normForeign(val) : normAnswer(val);
    var target = isDictate ? normForeign(cleanWord(q.w)) : normAnswer(q.tr);
    var typo = false;
    var ok = false;
    if (isDictate) {
      var targetList = [target];
      // Almanca isimde artikel yazmadan da doğru say
      var mArt = /^(der|die|das)\s+(.+)$/.exec(target);
      if (mArt) targetList.push(mArt[2]);
      for (var t = 0; t < targetList.length && !ok; t++) {
        if (given === targetList[t]) ok = true;
      }
      for (var tt = 0; tt < targetList.length && !ok; tt++) {
        if (core.isOneTypo(given, targetList[tt])) { ok = true; typo = true; }
      }
    } else {
      var candidates = core.writeCandidates(q.tr);
      for (var c = 0; c < candidates.length && !ok; c++) {
        if (given === candidates[c]) ok = true;
      }
      // Parantezli açıklamayı ve virgülle ayrılmış eş anlamlıları da kabul et
      for (var ct = 0; ct < candidates.length && !ok; ct++) {
        if (core.isOneTypo(given, candidates[ct])) { ok = true; typo = true; }
      }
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
      fb.innerHTML += exampleHTML(q, levelById(q.levelId).lang);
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
      qz.hint = false;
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
    if (!db.extra || typeof db.extra !== 'object') db.extra = core.freshDB(todayStr()).extra;
    if (!db.extra.quiz || typeof db.extra.quiz !== 'object') db.extra.quiz = { levelId: '', mode: '', title: '', correct: 0, total: 0, elapsed: 0, exam: false, at: '', lang: '' };
    db.extra.quiz.levelId = qz.levelId || '';
    db.extra.quiz.mode = qz.mode || '';
    db.extra.quiz.title = qz.title || '';
    db.extra.quiz.correct = qz.correct || 0;
    db.extra.quiz.total = (qz.qs && qz.qs.length) || 0;
    db.extra.quiz.elapsed = qz.elapsed || 0;
    db.extra.quiz.exam = !!qz.exam;
    db.extra.quiz.lang = qz.lang || '';
    db.extra.quiz.at = new Date().toISOString();
    saveDB();
    state.view = 'result';
    try {
      if (window.history.state && window.history.state.kelime) window.history.replaceState({ kelime: 1 }, '');
    } catch (e) { /* yok say */ }
    scrollTop();
    render();
  }

