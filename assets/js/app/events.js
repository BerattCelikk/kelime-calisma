/* Kelime — olay işleyicileri (assets/js/app/events.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

  /* ---------- Olaylar ---------- */
  app.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!el) {
      if (state.view === 'quiz' && state.quiz && state.quiz.answered) next();
      return;
    }
    var act = el.dataset.act;

    if (act === 'nav-toggle') { toggleNav(); return; }
    closeNav();

    if (act === 'speech-test') {
      speak(state.lang === 'de' ? 'Guten Tag' : state.lang === 'zh' ? 'Nǐ hǎo' : state.lang === 'ko' ? '안녕하세요' : 'Hello', state.lang, true);
      return;
    }
    if (act === 'speak-en') {
      speak(el.dataset.text || '', el.dataset.lang || 'en', true);
      return;
    }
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
    if (act === 'card-postpone') {
      var c = state.cards;
      if (!c || c.done || !c.revealed) return;
      var it = c.items[c.idx];
      c.items.splice(c.idx, 1);
      c.items.push(it);
      c.revealed = false;
      if (!c.items.length) c.done = true;
      render();
      scrollTop();
      return;
    }
    if (act === 'card-never') {
      var c2 = state.cards;
      if (!c2 || c2.done || !c2.revealed) return;
      var it2 = c2.items[c2.idx];
      applySRS(it2.levelId, it2.e, true, c2.wrong);
      c2.known++;
      c2.items.splice(c2.idx, 1);
      c2.revealed = false;
      if (!c2.items.length) c2.done = true;
      vibrate(true);
      render();
      scrollTop();
      return;
    }
    if (act === 'speak-card') {
      var cc = state.cards;
      if (cc && !cc.done) { var ci = cc.items[cc.idx]; speak(cleanWord(ci.e.w), levelById(ci.levelId).lang, true); }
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
    if (act === 'today-run') {
      var dueLevel = '';
      langLevels(state.lang).forEach(function (l) { if (!dueLevel && dueCount(l.id) > 0) dueLevel = l.id; });
      if (dueLevel) startLevelQuiz(dueLevel, 'review');
      return;
    }
    if (act === 'fav-run-all') { startLevelQuiz(langLevels(state.lang)[0].id, 'fav-all'); return; }
    if (act === 'fav-cards-all') { startFavCards(); return; }
    if (act === 'weak-cards-all') { startWeakCards(); return; }
    if (act === 'strong-cards-all') { startStrongCards(); return; }
    if (act === 'lowest-box-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'lowest-box'); return; }
    if (act === 'lowest-box-cards') { startLowestBoxCards(); return; }
    if (act === 'highest-box-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'highest-box'); return; }
    if (act === 'highest-box-cards') { startHighestBoxCards(); return; }
    if (act === 'least-correct-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'least-correct'); return; }
    if (act === 'least-correct-cards') { startLeastCorrectCards(); return; }
    if (act === 'most-wrong-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'most-wrong'); return; }
    if (act === 'most-wrong-cards') { startMostWrongCards(); return; }
    if (act === 'recent-wrong-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'recent-wrong'); return; }
    if (act === 'recent-wrong-cards') { startRecentWrongCards(); return; }
    if (act === 'most-practiced-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'most-practiced'); return; }
    if (act === 'most-practiced-cards') { startMostPracticedCards(); return; }
    if (act === 'least-practiced-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'least-practiced'); return; }
    if (act === 'least-practiced-cards') { startLeastPracticedCards(); return; }
    if (act === 'least-practiced-known-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'least-practiced-known'); return; }
    if (act === 'least-practiced-known-cards') { startLeastPracticedKnownCards(); return; }
    if (act === 'recent-practiced-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'recent-practiced'); return; }
    if (act === 'recent-practiced-cards') { startRecentPracticedCards(); return; }
    if (act === 'oldest-practiced-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'oldest-practiced'); return; }
    if (act === 'oldest-practiced-cards') { startOldestPracticedCards(); return; }
    if (act === 'long-unpracticed-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'long-unpracticed'); return; }
    if (act === 'long-unpracticed-cards') { startLongUnpracticedCards(); return; }
    if (act === 'recent-strong-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'recent-strong'); return; }
    if (act === 'recent-strong-cards') { startRecentStrongCards(); return; }
    if (act === 'recent-strong-known-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'recent-strong-known'); return; }
    if (act === 'recent-strong-known-cards') { startRecentStrongKnownCards(); return; }
    if (act === 'most-correct-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'most-correct'); return; }
    if (act === 'most-correct-cards') { startMostCorrectCards(); return; }
    if (act === 'long-unpracticed-known-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'long-unpracticed-known'); return; }
    if (act === 'long-unpracticed-known-cards') { startLongUnpracticedKnownCards(); return; }
    if (act === 'most-wrong-known-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'most-wrong-known'); return; }
    if (act === 'most-wrong-known-cards') { startMostWrongKnownCards(); return; }
    if (act === 'recent-wrong-known-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'recent-wrong-known'); return; }
    if (act === 'recent-wrong-known-cards') { startRecentWrongKnownCards(); return; }
    if (act === 'fav-wrong-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'fav-wrong'); return; }
    if (act === 'fav-wrong-cards') { startFavWrongCards(); return; }
    if (act === 'fav-cards') { startLevelFavCards(el.dataset.level); return; }
    if (act === 'level-cards') { startLevelCards(el.dataset.level); return; }
    if (act === 'strong-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'strong'); return; }
    if (act === 'speaking-continue') {
      var sid = (db.extra && db.extra.speaking && db.extra.speaking.lastTopic) || '';
      if (!sid) return;
      if (sid.indexOf('de-') === 0) state.speakingLang = 'de';
      else if (sid.indexOf('zh-') === 0) state.speakingLang = 'zh';
      else if (sid.indexOf('ko-') === 0) state.speakingLang = 'ko';
      else state.speakingLang = 'en';
      if (!state.speakingLang) state.speakingLang = LANGS[state.lang] ? state.lang : 'en';
      state.speaking.topicId = sid;
      state.speaking.result = '';
      state.speaking.text = '';
      state.view = 'speaking';
      render();
      return;
    }
    if (act === 'speaking') {
      var enteredSpeaking = state.view !== 'speaking';
      if (!state.speakingLang) state.speakingLang = LANGS[state.lang] ? state.lang : 'en';
      state.view = 'speaking';
      if (enteredSpeaking) {
        state.speaking.result = '';
        rememberHomeScroll();
        pushHistory();
        scrollTop();
      }
      render();
      return;
    }
    if (act === 'speaking-lang') {
      state.speakingLang = LANGS[el.dataset.lang] ? el.dataset.lang : 'en';
      state.speaking.topicId = null;
      state.speaking.result = '';
      state.speaking.text = '';
      render();
      return;
    }
    if (act === 'speaking-mic') { toggleSpeakingMic(); return; }
    if (act === 'speaking-fav-toggle') {
      var sp = state.speaking;
      var favs = speakingFav();
      if (favs[sp.topicId]) delete favs[sp.topicId]; else favs[sp.topicId] = true;
      saveDB();
      render();
      return;
    }
    if (act === 'speaking-fav-filter') {
      state.speaking.favOnly = !state.speaking.favOnly;
      render();
      return;
    }
    if (act === 'speaking-clear') { state.speaking.text = ''; state.speaking.result = ''; render(); return; }
    if (act === 'speaking-template') {
      var sp = state.speaking;
      if (!sp.text || !sp.text.trim()) {
        sp.text = 'In my opinion, ... For example, ... Overall, ...';
      } else {
        sp.text = sp.text + '\n\nIn my opinion, ...';
      }
      render();
      return;
    }
    if (act === 'speaking-reset') { state.speaking.text = ''; state.speaking.result = ''; render(); return; }
    if (act === 'grammar') {
      if (!state.grammarLang) state.grammarLang = LANGS[state.lang] ? state.lang : 'en';
      if (el.dataset.topic) startGrammar(el.dataset.topic, 'lesson');
      else showGrammarTopics();
      return;
    }
    if (act === 'grammar-lang') {
      state.grammarLang = LANGS[el.dataset.lang] ? el.dataset.lang : 'en';
      showGrammarTopics();
      return;
    }
    if (act === 'grammar-topics') { showGrammarTopics(); return; }
    if (act === 'grammar-continue') {
      var lid = (db.extra && db.extra.grammar && db.extra.grammar.lastTopic) || '';
      if (!lid) return;
      state.grammar = { topicId: lid, phase: 'lesson', card: 0, idx: 0, score: 0, total: 0, done: false, answered: false, chosen: null, hint: false, wrong: [], startedAt: null, timeRecorded: false, items: null };
      state.view = 'grammar';
      render();
      return;
    }
    if (act === 'grammar-note-save') {
      var nid = el.dataset.topic;
      if (!nid) return;
      var ta = document.getElementById('grammar-note');
      var val = ta ? ta.value.trim() : '';
      var notes = grammarNotes();
      if (val) notes[nid] = val; else delete notes[nid];
      saveDB();
      render();
      return;
    }
    if (act === 'grammar-fav') {
      var gf = grammarFavTopics();
      var gid = el.dataset.topic;
      if (!gid) return;
      if (gf[gid]) delete gf[gid]; else gf[gid] = true;
      saveDB();
      render();
      return;
    }
    if (act === 'grammar-level') { state.grammarLevelFilter = el.dataset.level || 'all'; render(); return; }
    if (act === 'grammar-status') { state.grammarStatusFilter = el.dataset.status || 'all'; render(); return; }
    if (act === 'grammar-fav-filter') { state.grammarFavOnly = !state.grammarFavOnly; render(); return; }
    if (act === 'grammar-fav-run') {
      var favIds = Object.keys(grammarFavTopics());
      var favItems = [];
      favIds.forEach(function (id) {
        var t = findGrammarTopic(id);
        if (t && Array.isArray(t.quiz)) t.quiz.forEach(function (q) { favItems.push(q); });
      });
      if (!favItems.length) return;
      state.grammar = { topicId: favIds[0], phase: 'quiz', card: 0, idx: 0, score: 0, total: favItems.length, done: false, answered: false, chosen: null, hint: false, wrong: [], startedAt: Date.now(), timeRecorded: false, items: favItems };
      state.view = 'grammar';
      render();
      return;
    }
    if (act === 'grammar-quiz') { startGrammarQuiz(el.dataset.topic || null); return; }
    if (act === 'grammar-weak') {
      var weakTopic = el.dataset.topic;
      if (weakTopic) {
        state.grammarLang = grammarTopicLang(weakTopic);
        startGrammarQuiz(weakTopic);
      }
      return;
    }
    if (act === 'grammar-lesson') { startGrammarLesson(el.dataset.topic || null); return; }
    if (act === 'grammar-card-prev') { lessonStep(-1); return; }
    if (act === 'grammar-card-next') { lessonStep(1); return; }
    if (act === 'grammar-card-jump') { lessonGoTo(parseInt(el.dataset.index, 10) || 0); return; }
    if (act === 'grammar-restart') { startGrammarRestart(el.dataset.topic || null); return; }
    if (act === 'speaking-score') {
      var ta = document.getElementById('speaking-text');
      if (ta) state.speaking.text = ta.value;
      var sel = document.getElementById('speaking-topic');
      if (sel) state.speaking.topicId = sel.value;
      scoreSpeaking();
      return;
    }
    if (act === 'cloze-continue') {
      var cl = (db.extra && db.extra.cloze && db.extra.cloze.lastLevel) || 'all';
      if (!state.clozeLang) state.clozeLang = LANGS[state.lang] ? state.lang : 'en';
      startCloze(cl);
      return;
    }
    if (act === 'quiz-continue') {
      var qz = db.extra && db.extra.quiz;
      if (!qz || !qz.levelId) return;
      if (!LEVELS.some(function (l) { return l.id === qz.levelId; })) return;
      if (qz.exam) { if (qz.lang && LANGS[qz.lang]) state.lang = qz.lang; startExam(); return; }
      if (qz.lang && LANGS[qz.lang]) state.lang = qz.lang;
      startLevelQuiz(qz.levelId, qz.mode && qz.mode !== 'exam' ? qz.mode : 'normal');
      return;
    }
    if (act === 'cloze') {
      if (!state.clozeLang) state.clozeLang = LANGS[state.lang] ? state.lang : 'en';
      startCloze();
      return;
    }
    if (act === 'cloze-lang') {
      state.clozeLang = LANGS[el.dataset.lang] ? el.dataset.lang : 'en';
      state.clozeLevel = 'all';
      startCloze('all');
      return;
    }
    if (act === 'cloze-level') { startCloze(el.dataset.level || 'all'); return; }
    if (act === 'cloze-fav-toggle-filter') { state.clozeFavOnly = !state.clozeFavOnly; render(); return; }
    if (act === 'cloze-fav-toggle') {
      var c = state.cloze;
      if (!c || !c.items || c.items.length <= c.idx) return;
      var it = c.items[c.idx];
      var favs = clozeFav();
      if (favs[it.sentence]) delete favs[it.sentence]; else favs[it.sentence] = true;
      saveDB();
      render();
      return;
    }
    if (act === 'grammar-answer') {
      var g = state.grammar;
      if (g.answered) return;
      g.chosen = el.dataset.opt;
      g.answered = true;
      var gOk = g.chosen === g.items[g.idx].answer;
      if (gOk) g.score++;
      else if (g.items && g.items[g.idx]) {
        var gItem = g.items[g.idx];
        var gdup = false;
        for (var gi = 0; gi < (g.wrong || []).length; gi++) { if (g.wrong[gi] === gItem) gdup = true; }
        if (!gdup) g.wrong.push(gItem);
      }
      recordExtra('grammar', g.topicId, gOk);
      render();
      return;
    }
    if (act === 'grammar-retry-wrong') {
      var gr = state.grammar;
      if (!gr || !gr.wrong || !gr.wrong.length) return;
      var gitems = shuffle(gr.wrong.slice());
      var gtopic = findGrammarTopic(gr.topicId);
      state.grammar = {
        topicId: gr.topicId,
        phase: 'quiz',
        card: 0,
        idx: 0,
        score: 0,
        total: gitems.length,
        done: false,
        answered: false,
        chosen: null,
        hint: false,
        wrong: [],
        startedAt: Date.now(),
        timeRecorded: false,
        items: gitems
      };
      state.view = 'grammar';
      render();
      return;
    }
    if (act === 'grammar-next') {
      var g2 = state.grammar;
      g2.idx++;
      g2.answered = false;
      g2.chosen = null;
      g2.hint = false;
      if (g2.idx >= g2.total) g2.done = true;
      render();
      return;
    }
    if (act === 'cloze-hint') { if (state.cloze) { state.cloze.hint = true; render(); } return; }
    if (act === 'cloze-skip') {
      var c = state.cloze;
      if (!c || c.answered) return;
      c.answered = true;
      c.chosen = -1;
      c.hint = true;
      if (c.items && c.items[c.idx]) {
        var wItem = c.items[c.idx];
        var dup = false;
        for (var wi = 0; wi < (c.wrong || []).length; wi++) { if (c.wrong[wi] === wItem) dup = true; }
        if (!dup) c.wrong.push(wItem);
      }
      recordExtra('cloze', c.items[c.idx].level, false);
      render();
      return;
    }
    if (act === 'grammar-hint') { if (state.grammar) { state.grammar.hint = true; render(); } return; }
    if (act === 'cloze-answer') {
      var c = state.cloze;
      if (c.answered) return;
      c.chosen = el.dataset.opt;
      c.answered = true;
      var cOk = c.chosen === c.items[c.idx].answer;
      if (cOk) c.score++;
      else if (c.items && c.items[c.idx]) {
        var wItem = c.items[c.idx];
        var dup = false;
        for (var wi = 0; wi < (c.wrong || []).length; wi++) { if (c.wrong[wi] === wItem) dup = true; }
        if (!dup) c.wrong.push(wItem);
      }
      recordExtra('cloze', c.items[c.idx].level, cOk);
      render();
      return;
    }
    if (act === 'cloze-retry-wrong') {
      var cr = state.cloze;
      if (!cr || !cr.wrong || !cr.wrong.length) return;
      var items = shuffle(cr.wrong.slice());
      state.cloze = { idx: 0, score: 0, total: items.length, done: false, answered: false, chosen: null, hint: false, wrong: [], startedAt: Date.now(), timeRecorded: false, items: items, level: cr.level };
      state.view = 'cloze';
      render();
      return;
    }
    if (act === 'cloze-next') {
      var c2 = state.cloze;
      c2.idx++;
      c2.answered = false;
      c2.chosen = null;
      c2.hint = false;
      if (c2.idx >= c2.total) c2.done = true;
      render();
      return;
    }
    if (act === 'theme') {
      var th = el.dataset.theme;
      if (th !== 'system' && th !== 'light' && th !== 'dark') return;
      db.settings.theme = th;
      saveDB();
      applyTheme();
      render();
      return;
    }
    if (act === 'list-sort') { state.listSort = el.dataset.sort || 'default'; state.listLimit = LIST_PAGE; render(); return; }
    if (act === 'list-select') {
      var wsel = el.dataset.w;
      if (!wsel) return;
      if (state.listSelected[wsel]) delete state.listSelected[wsel];
      else state.listSelected[wsel] = true;
      render();
      return;
    }
    if (act === 'list-select-all') {
      if (!state.levelId) return;
      var lv = levelById(state.levelId);
      var arr = listFiltered(lv);
      arr.forEach(function (e) { state.listSelected[e.w] = true; });
      render();
      return;
    }
    if (act === 'list-bulk-clear') {
      state.listSelected = {};
      render();
      return;
    }
    if (act === 'list-copy-selected') {
      var words = Object.keys(state.listSelected);
      try { navigator.clipboard.writeText(JSON.stringify(words)); } catch (e) { window.prompt('Kopyala:', JSON.stringify(words)); }
      state.listSelected = {};
      render();
      return;
    }
    if (act === 'list-select-invert') {
      if (!state.levelId) return;
      var lv = levelById(state.levelId);
      var arr = listFiltered(lv);
      arr.forEach(function (e) {
        if (state.listSelected[e.w]) delete state.listSelected[e.w];
        else state.listSelected[e.w] = true;
      });
      render();
      return;
    }
    if (act === 'list-bulk-unfav') {
      if (!state.levelId) return;
      var st = lstate(state.levelId);
      Object.keys(state.listSelected).forEach(function (w) { delete st.fav[w]; });
      saveDB();
      state.listSelected = {};
      render();
      return;
    }
    if (act === 'list-bulk-unknown') {
      if (!state.levelId) return;
      var st2 = lstate(state.levelId);
      Object.keys(state.listSelected).forEach(function (w) {
        delete st2.known[w];
        st2.wrong[w] = 1;
      });
      saveDB();
      state.listSelected = {};
      render();
      return;
    }
    if (act === 'list-bulk-fav') {
      if (!state.levelId) return;
      var st = lstate(state.levelId);
      Object.keys(state.listSelected).forEach(function (w) { st.fav[w] = true; });
      saveDB();
      state.listSelected = {};
      render();
      return;
    }
    if (act === 'list-bulk-known') {
      if (!state.levelId) return;
      var st2 = lstate(state.levelId);
      Object.keys(state.listSelected).forEach(function (w) {
        st2.known[w] = 1;
        delete st2.wrong[w];
        if (!st2.srs[w]) st2.srs[w] = { box: KNOWN_BOX, due: addDays(todayStr(), BOX_DAYS[KNOWN_BOX]), lastSeen: todayStr(), ok: 3, bad: 0 };
        else { st2.srs[w].box = KNOWN_BOX; st2.srs[w].due = addDays(todayStr(), BOX_DAYS[KNOWN_BOX]); st2.srs[w].lastSeen = todayStr(); }
      });
      saveDB();
      state.listSelected = {};
      render();
      return;
    }
    if (act === 'list-bulk-quiz') {
      if (!state.levelId) return;
      var lvq = levelById(state.levelId);
      var qItems = data(lvq.id).filter(function (e) { return !!state.listSelected[e.w]; }).map(function (e) { return { e: e, levelId: lvq.id }; });
      if (!qItems.length) return;
      state.listSelected = {};
      launchQuiz({ levelId: lvq.id, lang: lvq.lang, mode: 'normal', title: LANGS[lvq.lang].label + ' · Seçili kelimeler', items: qItems, qtype: db.settings.qtype });
      return;
    }
    if (act === 'list-bulk-cards') {
      if (!state.levelId) return;
      var lvc = levelById(state.levelId);
      var cItems = data(lvc.id).filter(function (e) { return !!state.listSelected[e.w]; }).map(function (e) { return { e: e, levelId: lvc.id }; });
      if (!cItems.length) return;
      state.listSelected = {};
      state.cards = { lang: lvc.lang, items: cItems, idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
      if (state.view === 'home') state.homeScroll = window.scrollY || 0;
      state.view = 'cards';
      pushHistory();
      scrollTop();
      render();
      return;
    }
    if (act === 'filter') {
      var fl = el.dataset.filter;
      if (!fl) return;
      state.listFilter = fl;
      state.listLimit = LIST_PAGE;
      state.listSelected = {};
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
    if (act === 'copy-backup') { copyBackup(); return; }
    if (act === 'import') {
      importMode = 'replace';
      var f = document.getElementById('import-file');
      if (f) f.click();
      return;
    }
    if (act === 'import-merge') {
      importMode = 'merge';
      var fm = document.getElementById('import-file');
      if (fm) fm.click();
      return;
    }
    if (act === 'import-text') {
      var pasteEl = document.getElementById('backup-paste');
      if (!pasteEl || !pasteEl.value.trim()) {
        window.alert('Önce yedek metnini yapıştır.');
        return;
      }
      applyBackupText(pasteEl.value);
      return;
    }
    if (act === 'import-text-merge') {
      var pasteEl2 = document.getElementById('backup-paste');
      if (!pasteEl2 || !pasteEl2.value.trim()) {
        window.alert('Önce yedek metnini yapıştır.');
        return;
      }
      applyBackupText(pasteEl2.value, true);
      return;
    }
    if (act === 'backup-dismiss') {
      try { localStorage.setItem(BACKUP_HINT_KEY, new Date().toISOString()); } catch (e) { /* yok say */ }
      render();
      return;
    }
    if (act === 'install-dismiss') {
      try { localStorage.setItem(INSTALL_HINT_KEY, new Date().toISOString()); } catch (e) { /* yok say */ }
      render();
      return;
    }
    if (act === 'install') {
      if (!deferredInstall) return;
      var promptEvent = deferredInstall;
      deferredInstall = null;
      promptEvent.prompt();
      if (promptEvent.userChoice && promptEvent.userChoice.then) {
        promptEvent.userChoice.then(function (choice) {
          if (choice && choice.outcome === 'accepted') {
            try { localStorage.setItem(INSTALL_HINT_KEY, new Date().toISOString()); } catch (e) { /* yok say */ }
          }
          if (state.view === 'home' || state.view === 'settings') render();
        }).catch(function () {
          if (state.view === 'home' || state.view === 'settings') render();
        });
      } else {
        if (state.view === 'home' || state.view === 'settings') render();
      }
      return;
    }
    if (act === 'install-help') {
      openSub('settings');
      setTimeout(function () {
        var panel = document.getElementById('install-panel');
        if (panel && panel.scrollIntoView) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    if (act === 'persist-storage') { requestPersistence(false); return; }
    if (act === 'apply-update') { applyUpdate(); return; }
    if (act === 'check-update') { checkForUpdate(); return; }
    if (act === 'reminder-toggle') {
      db.settings.reminder = !db.settings.reminder;
      saveDB();
      if (db.settings.reminder) wantReminderPermission();
      render();
      checkReminder();
      return;
    }
    if (act === 'reminder-test') { testReminder(); return; }
    if (act === 'save-openai-key') {
      var inp = document.getElementById('openai-key');
      if (inp) { db.settings.openaiKey = inp.value.trim(); saveDB(); }
      window.alert('API anahtarı kaydedildi.');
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
    if (act === 'fav-q') {
      if (state.quiz) {
        var qf = currentQ();
        if (qf) {
          var st = lstate(qf.levelId);
          if (!st.fav) st.fav = {};
          if (st.fav[qf.w]) delete st.fav[qf.w]; else st.fav[qf.w] = true;
          saveDB();
          render();
        }
      }
      return;
    }
    if (act === 'skip') { skipQuestion(); return; }
    if (act === 'hint') { if (state.quiz) { state.quiz.hint = true; render(); } return; }

    if (act === 'fav-clear') {
      var cl = el.dataset.level;
      if (!cl) return;
      if (!window.confirm('Bu seviyedeki tüm favoriler silinecek. Devam edilsin mi?')) return;
      var cst = lstate(cl);
      cst.fav = {};
      saveDB();
      if (state.view === 'list' && state.levelId === cl) render();
      return;
    }
    if (act === 'fav') {
      var fLv = el.dataset.level;
      var fW = el.dataset.w;
      if (!fLv || !fW) return;
      var fSt = lstate(fLv);
      if (fSt.fav[fW]) delete fSt.fav[fW];
      else fSt.fav[fW] = 1;
      saveDB();
      if (state.view === 'list' && state.levelId === fLv) render();
      if (state.view === 'result') render();
      if (state.view === 'cards') render();
      if (state.view === 'stats') render();
      return;
    }

    if (act === 'speak-cloze') {
      var c = state.cloze;
      if (c && c.items && c.items[c.idx]) {
        var it = c.items[c.idx];
        var lang = contentLang('cloze');
        speak(cleanWord(it.sentence.replace('___', it.answer)), lang, true);
      }
      return;
    }
    if (act === 'speak-q') {
      var q = currentQ();
      if (q && state.quiz) {
        speak(cleanWord(q.w), levelById(q.levelId).lang, true);
        var lab = el.closest ? el.closest('.listen-box') : null;
        if (lab) {
          var labText = lab.querySelector('.listen-lab');
          if (labText) labText.textContent = 'Kelimeyi tekrar dinle';
        }
      }
      return;
    }

    if (act === 'daily-share') {
      var dlvl = levelById(el.dataset.level);
      if (!dlvl) return;
      var dent = data(dlvl.id).filter(function (x) { return x.w === el.dataset.word; })[0];
      if (!dent) return;
      var txt = dent.w + ' — ' + dent.tr + (dent.ex ? '\n' + dent.ex : '');
      if (navigator.share) { navigator.share({ title: 'Günün kelimesi', text: txt }).catch(function () {}); }
      else { try { navigator.clipboard.writeText(txt); } catch (e) { window.prompt('Paylaş:', txt); } }
      return;
    }
    if (act === 'daily-quiz') {
      var dlvl = el.dataset.level;
      var dw = el.dataset.word;
      if (!dlvl || !dw) return;
      var dlv = levelById(dlvl);
      var dentry = null;
      data(dlvl).forEach(function (e) { if (e.w === dw) dentry = e; });
      if (!dentry) return;
      launchQuiz({ levelId: dlvl, lang: dlv.lang, mode: 'normal', title: LANGS[dlv.lang].label + ' · Günün kelimesi', items: [{ e: dentry, levelId: dlvl }], qtype: db.settings.qtype });
      return;
    }
    if (act === 'due-cards') { startDueCards(); return; }
    if (act === 'daily-cards') {
      var dlvl = el.dataset.level;
      var dw = el.dataset.word;
      if (!dlvl || !dw) return;
      var dlv = levelById(dlvl);
      var dentry = null;
      data(dlvl).forEach(function (e) { if (e.w === dw) dentry = e; });
      if (!dentry) return;
      state.cards = { lang: dlv.lang, items: [{ e: dentry, levelId: dlvl }], idx: 0, revealed: false, known: 0, unknown: 0, wrong: [], done: false };
      if (state.view === 'home') state.homeScroll = window.scrollY || 0;
      state.view = 'cards';
      pushHistory();
      scrollTop();
      render();
      return;
    }
    if (act === 'daily-fav') {
      var lvl = el.dataset.level;
      var w = el.dataset.word;
      if (lvl && w) {
        var st = lstate(lvl);
        if (!st.fav) st.fav = {};
        st.fav[w] = !st.fav[w];
        if (!st.fav[w]) delete st.fav[w];
        saveDB();
        render();
      }
      return;
    }
    if (act === 'speak-daily') {
      speak(cleanWord(el.dataset.w), el.dataset.lang, true);
      return;
    }

    if (act === 'speak') {
      speak(cleanWord(el.dataset.w), el.dataset.lang, true);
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
        qtype: qz.qtype,
        title: LANGS[qz.lang].label + ' · Yanlışlar',
        items: qz.wrongWords.map(function (x) {
          return { e: { w: x.w, tr: x.tr, p: x.p, py: x.py, rom: x.rom }, levelId: x.levelId };
        })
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
    if (ev.target && ev.target.id === 'speaking-text') {
      state.speaking.text = ev.target.value;
    }
  });

  document.addEventListener('click', function (ev) {
    if (!state.navOpen) return;
    var dock = app.querySelector('.mode-dock');
    if (dock && dock.contains(ev.target)) return;
    closeNav();
  });

  app.addEventListener('change', function (ev) {
    if (ev.target && ev.target.id === 'reminder-time') {
      var rt = ev.target.value;
      if (reminderTimeValid(rt)) {
        db.settings.reminderTime = rt;
        saveDB();
        checkReminder();
      }
      return;
    }
    if (ev.target && ev.target.id === 'grammar-topic') {
      startGrammar(ev.target.value);
      return;
    }
    if (ev.target && ev.target.id === 'grammar-level') { /* handled by click */ }
    if (ev.target && ev.target.id === 'grammar-search') {
      state.grammarSearch = ev.target.value;
      render();
      var gi = document.getElementById('grammar-search');
      if (gi) { gi.focus(); gi.setSelectionRange(gi.value.length, gi.value.length); }
      return;
    }
    if (ev.target && ev.target.id === 'cloze-search') {
      state.clozeSearch = ev.target.value;
      startCloze(state.clozeLevel || 'all');
      var ci = document.getElementById('cloze-search');
      if (ci) { ci.focus(); ci.setSelectionRange(ci.value.length, ci.value.length); }
      return;
    }
    if (ev.target && ev.target.id === 'speaking-topic') {
      state.speaking.topicId = ev.target.value;
      state.speaking.result = '';
      render();
      return;
    }
    if (ev.target && ev.target.id === 'speaking-search') {
      state.speaking.search = ev.target.value;
      render();
      var si = document.getElementById('speaking-search');
      if (si) { si.focus(); si.setSelectionRange(si.value.length, si.value.length); }
      return;
    }
    if (ev.target && ev.target.id === 'import-file') {
      var file = ev.target.files && ev.target.files[0];
      ev.target.value = '';
      importBackup(file);
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && state.navOpen) { closeNav(); return; }
    if (state.navOpen && ev.key === 'Tab') {
      var items = app.querySelectorAll('#mode-tray .mode-item');
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
      else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
    }
    if (state.view === 'grammar' && state.grammar.phase === 'lesson') {
      if (ev.key === 'ArrowRight') { ev.preventDefault(); lessonStep(1); return; }
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); lessonStep(-1); return; }
    }
    if (state.view === 'cards' && state.cards && !state.cards.done) {
      if ((ev.key === 'Enter' || ev.key === ' ') && !state.cards.revealed) {
        ev.preventDefault();
        state.cards.revealed = true;
        render();
      }
      return;
    }
    if (state.view === 'cloze' && state.cloze && !state.cloze.answered && (ev.key === 'h' || ev.key === 'H')) {
      ev.preventDefault(); state.cloze.hint = true; render(); return;
    }
    if (state.view === 'grammar' && state.grammar && !state.grammar.answered && (ev.key === 'h' || ev.key === 'H')) {
      ev.preventDefault(); state.grammar.hint = true; render(); return;
    }
    if (state.view !== 'quiz' || !state.quiz) return;
    var q = currentQ();
    if (!q) return;
    if (!state.quiz.answered && q.options && (ev.key === '1' || ev.key === '2' || ev.key === '3' || ev.key === '4')) {
      var idx = parseInt(ev.key, 10) - 1;
      if (idx < q.options.length) { ev.preventDefault(); answer(idx); }
      return;
    }
    if (!state.quiz.answered) {
      if ((ev.key === 'h' || ev.key === 'H') && core.isTypedQtype(q.qtype)) {
        ev.preventDefault(); state.quiz.hint = true; render(); return;
      }
      if (core.isTypedQtype(q.qtype)) {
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


  window.addEventListener('online', function () { try { render(); } catch (e) { /* yok say */ } });
  window.addEventListener('offline', function () { try { render(); } catch (e) { /* yok say */ } });
