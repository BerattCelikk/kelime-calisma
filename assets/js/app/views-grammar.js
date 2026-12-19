/* Kelime — gramer görünümü ve ders kartları (assets/js/app/views-grammar.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

  function grammarTopicLang(id) {
    if ((window.GRAMMAR_TOPICS_DE || []).some(function (t) { return t && t.id === id; })) return 'de';
    if ((window.GRAMMAR_TOPICS_ZH || []).some(function (t) { return t && t.id === id; })) return 'zh';
    if ((window.GRAMMAR_TOPICS_KO || []).some(function (t) { return t && t.id === id; })) return 'ko';
    return 'en';
  }

  function findGrammarTopic(id) {
    var topics = contentTopics('grammar');
    for (var i = 0; i < topics.length; i++) if (topics[i].id === id) return topics[i];
    return null;
  }

  function emptyGrammar(phase, topicId) {
    return {
      topicId: topicId || null,
      phase: phase || 'topics',
      card: 0,
      idx: 0,
      score: 0,
      total: 0,
      done: false,
      answered: false,
      chosen: null,
      hint: false,
      wrong: [],
      startedAt: null,
      timeRecorded: false,
      items: null
    };
  }

  function grammarLessonCards(topic) {
    var map = window.GRAMMAR_LESSONS;
    var explicit = map && topic && Array.isArray(map[topic.id]) ? map[topic.id] : null;
    return core.grammarLessonCards(topic, explicit);
  }

  function grammarNotes() {
    if (!db.extra || typeof db.extra !== 'object') db.extra = core.freshDB(todayStr()).extra;
    if (!db.extra.grammar || typeof db.extra.grammar !== 'object') db.extra.grammar = { answered: 0, correct: 0, byTopic: {}, favTopics: {}, notes: {} };
    if (!db.extra.grammar.notes || typeof db.extra.grammar.notes !== 'object') db.extra.grammar.notes = {};
    return db.extra.grammar.notes;
  }

  function highlightText(text, term) {
    var out = esc(String(text || ''));
    term = String(term || '').trim();
    if (!term) return out;
    try {
      var re = new RegExp('(' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
      out = out.replace(re, '<mark>$1</mark>');
    } catch (e) {}
    return out;
  }

  function grammarFavTopics() {
    if (!db.extra || typeof db.extra !== 'object') db.extra = core.freshDB(todayStr()).extra;
    if (!db.extra.grammar || typeof db.extra.grammar !== 'object') db.extra.grammar = { answered: 0, correct: 0, byTopic: {}, favTopics: {} };
    if (!db.extra.grammar.favTopics || typeof db.extra.grammar.favTopics !== 'object') db.extra.grammar.favTopics = {};
    return db.extra.grammar.favTopics;
  }

  function grammarTopicProgress(id) {
    var by = db.extra && db.extra.grammar && db.extra.grammar.byTopic;
    var row = by && by[id];
    return row && typeof row === 'object' ? row : null;
  }

  function ensureGrammarTopicProgress(id) {
    if (!db.extra || typeof db.extra !== 'object') db.extra = core.freshDB(todayStr()).extra;
    if (!db.extra.grammar || typeof db.extra.grammar !== 'object') db.extra.grammar = { answered: 0, correct: 0, byTopic: {} };
    var g = db.extra.grammar;
    if (!g.byTopic || typeof g.byTopic !== 'object') g.byTopic = {};
    var row = g.byTopic[id];
    if (!row || typeof row !== 'object') row = g.byTopic[id] = {};
    if (typeof row.answered !== 'number' || !(row.answered >= 0)) row.answered = 0;
    if (typeof row.correct !== 'number' || !(row.correct >= 0)) row.correct = 0;
    if (row.correct > row.answered) row.correct = row.answered;
    if (typeof row.card !== 'number' || !(row.card >= 0) || Math.floor(row.card) !== row.card) row.card = 0;
    if (typeof row.read !== 'boolean') row.read = false;
    return row;
  }

  function saveGrammarLessonCard(id, cardIdx, total) {
    if (!id) return;
    var row = ensureGrammarTopicProgress(id);
    var max = Math.max(0, (total || 1) - 1);
    var idx = Math.max(0, Math.min(cardIdx || 0, max));
    var changed = false;
    if (row.card !== idx) { row.card = idx; changed = true; }
    if (total && idx >= max && !row.read) { row.read = true; changed = true; }
    if (changed) saveDB();
  }

  function grammarLessonStats() {
    var lists = [window.GRAMMAR_TOPICS, window.GRAMMAR_TOPICS_DE, window.GRAMMAR_TOPICS_ZH, window.GRAMMAR_TOPICS_KO];
    var by = db.extra && db.extra.grammar && db.extra.grammar.byTopic;
    var total = 0, read = 0;
    lists.forEach(function (list) {
      (Array.isArray(list) ? list : []).forEach(function (t) {
        if (!t || !t.id) return;
        total++;
        var row = by && by[t.id];
        if (row && row.read) read++;
      });
    });
    return { read: read, total: total };
  }

  function showGrammarTopics() {
    var entered = state.view !== 'grammar';
    state.grammar = emptyGrammar('topics', null);
    state.view = 'grammar';
    if (entered) { rememberHomeScroll(); pushHistory(); }
    scrollTop();
    render();
  }

  function startGrammar(topicId, mode) {
    var entered = state.view !== 'grammar';
    var topic = topicId ? findGrammarTopic(topicId) : null;
    if (!topic) {
      state.grammar = emptyGrammar('topics', null);
      state.view = 'grammar';
      if (entered) { rememberHomeScroll(); pushHistory(); }
      scrollTop();
      render();
      return;
    }
    var items = (topic.quiz || []).slice();
    var phase = mode === 'quiz' ? 'quiz' : 'lesson';
    var startCard = 0;
    if (phase === 'lesson') {
      var saved = grammarTopicProgress(topic.id);
      var totalCards = grammarLessonCards(topic).length;
      if (saved && typeof saved.card === 'number' && totalCards > 0) {
        startCard = Math.max(0, Math.min(saved.card, totalCards - 1));
      }
    }
    state.grammar = {
      topicId: topic.id,
      phase: phase,
      card: startCard,
      idx: 0,
      score: 0,
      total: items.length,
      done: false,
      answered: false,
      chosen: null,
      hint: false,
      wrong: [],
      startedAt: Date.now(),
      timeRecorded: false,
      items: items
    };
    state.view = 'grammar';
    if (entered) { rememberHomeScroll(); pushHistory(); }
    scrollTop();
    render();
  }

  function startGrammarQuiz(topicId) {
    var id = topicId || state.grammar.topicId;
    var topic = findGrammarTopic(id);
    if (!topic) { showGrammarTopics(); return; }
    var entered = state.view !== 'grammar';
    var items = (topic.quiz || []).slice();
    state.grammar = {
      topicId: topic.id,
      phase: 'quiz',
      card: 0,
      idx: 0,
      score: 0,
      total: items.length,
      done: false,
      answered: false,
      chosen: null,
      hint: false,
      wrong: [],
      startedAt: Date.now(),
      timeRecorded: false,
      items: items
    };
    state.view = 'grammar';
    if (entered) { rememberHomeScroll(); pushHistory(); }
    scrollTop();
    render();
  }

  function startGrammarLesson(topicId) {
    var id = topicId || state.grammar.topicId;
    if (!id) { showGrammarTopics(); return; }
    startGrammar(id, 'lesson');
  }

  function startGrammarRestart(topicId) {
    var id = topicId || state.grammar.topicId;
    var topic = id ? findGrammarTopic(id) : null;
    if (!topic) { showGrammarTopics(); return; }
    var row = ensureGrammarTopicProgress(topic.id);
    row.card = 0;
    saveDB();
    startGrammar(topic.id, 'lesson');
  }

  function grammarTopicBarHTML(topic, showLessonBtn) {
    return '<div class="grammar-topic-bar">' +
      '<button class="back-btn" type="button" data-act="grammar-topics" aria-label="Gramer konularına dön">' + ICON_BACK + '</button>' +
      '<div class="grammar-topic-bar-text"><h2>' + esc(topic.title) + '</h2><p>' + esc(topic.level) + ' · ' + (topic.quiz || []).length + ' soru</p></div>' +
      (showLessonBtn ? '<button class="chip-btn" type="button" data-act="grammar-lesson" data-topic="' + esc(topic.id) + '">Dersi oku</button>' : '') +
    '</div>';
  }

  function grammarTopicsHTML(topics) {
    var byTopic = db.extra && db.extra.grammar && db.extra.grammar.byTopic ? db.extra.grammar.byTopic : {};
    var cards = topics.map(function (t) {
      var cardCount = grammarLessonCards(t).length;
      var qn = (t.quiz || []).length;
      var st = byTopic[t.id];
      var progress = st && st.answered
        ? '%' + Math.round((st.correct / st.answered) * 100) + ' doğru · ' + st.answered + ' soru'
        : 'Henüz çözülmedi';
      var read = !!(st && st.read);
      var hasCard = st && typeof st.card === 'number';
      var favTopics = grammarFavTopics();
      var isFavTopic = !!favTopics[t.id];
      var tested = !!(st && st.answered);
      var badges = (read ? '<span class="gt-badge is-read">Okundu</span>' : '') + (tested ? '<span class="gt-badge is-tested">Test çözüldü</span>' : '');
      var notePreview = grammarNotes()[t.id];
      var noteHTML = notePreview ? '<p class="gt-note-preview">' + esc(String(notePreview).slice(0, 60)) + '</p>' : '';
      var cardNo = hasCard ? Math.max(0, Math.min(st.card, Math.max(0, cardCount - 1))) + 1 : 0;
      var lessonLabel = read ? 'Ders okundu ✓' : hasCard ? cardNo + '/' + cardCount + ' kart' : 'Ders henüz okunmadı';
      var progressPct = read ? 100 : (cardCount ? Math.round((cardNo / cardCount) * 100) : 0);
      return '<button class="grammar-topic-card" type="button" data-act="grammar" data-topic="' + esc(t.id) + '">' +
        '<span class="gt-top"><span class="gt-level">' + esc(t.level) + '</span><span class="gt-meta">' + cardCount + ' kart · ' + qn + ' soru</span>' + badges + '</span>' +
        '<strong class="gt-title">' + highlightText(t.title, state.grammarSearch) + '</strong>' +
        '<span class="gt-status">' +
          '<span class="gt-lesson-state' + (read ? ' is-read' : '') + '">' + esc(lessonLabel) + '</span>' +
          '<span class="gt-progress' + (st && st.answered ? ' has-progress' : '') + '">' + esc(progress) + '</span>' +
          '<span class="gt-bar"><i style="width:' + progressPct + '%"></i></span>' +
        '</span>' +
        noteHTML +
        '<span class="gt-arrow" aria-hidden="true">›</span>' +
        '<span class="gt-star' + (isFavTopic ? ' is-on' : '') + '" data-act="grammar-fav" data-topic="' + esc(t.id) + '" role="button" tabindex="0" aria-pressed="' + isFavTopic + '" aria-label="Favorilere ekle">' + (isFavTopic ? '★' : '☆') + '</span>' +
      '</button>';
    }).join('');
    return '<div class="panel grammar-topics-intro"><p class="panel-desc">Bir konuya dokun: önce kaydırmalı kartlarla kuralı ve örnekleri öğren, sonra mini testi çöz.</p></div>' +
      '<div class="grammar-topic-list">' + cards + '</div>';
  }

  function lessonExamplesHTML(card, lang, big) {
    if (!card.examples || !card.examples.length) return '';
    return '<div class="lesson-ex-list' + (big ? ' is-big' : '') + '">' + card.examples.map(function (ex) {
      return '<div class="lesson-ex-item">' +
        '<div class="lesson-ex-head">' +
          '<p class="lesson-ex-text" lang="' + lang + '">' + esc(ex.text) + '</p>' +
          (CAN_SPEAK ? '<button class="q-speak-btn lesson-ex-speak" type="button" data-act="speak-en" data-text="' + esc(ex.text) + '" data-lang="' + lang + '" aria-label="Örnek cümleyi dinle">' + ICON_SPEAK + '</button>' : '') +
        '</div>' +
        (ex.tr ? '<p class="lesson-ex-tr">' + esc(ex.tr) + '</p>' : '') +
        (ex.note ? '<p class="lesson-ex-note">' + esc(ex.note) + '</p>' : '') +
      '</div>';
    }).join('') + '</div>';
  }

  function grammarLessonHTML(topic, lang) {
    var g = state.grammar;
    var cards = grammarLessonCards(topic);
    var total = cards.length;
    var idx = Math.max(0, Math.min(g.card || 0, total - 1));
    var qn = (topic.quiz || []).length;
    var cardsHTML = cards.map(function (c, i) {
      var inner = '';
      if (c.kind === 'ready') {
        inner = '<span class="lesson-badge">' + esc(c.label) + '</span>' +
          '<h3 class="lesson-title">' + esc(c.title) + '</h3>' +
          '<p class="lesson-body">' + esc(c.body) + '</p>' +
          '<div class="lesson-ready-actions">' +
            (qn ? '<button class="btn btn-primary" type="button" data-act="grammar-quiz">Mini Teste Başla</button>' : '') +
            '<button class="btn btn-ghost" type="button" data-act="grammar-restart">Baştan Oku</button>' +
            '<button class="btn btn-ghost" type="button" data-act="grammar-topics">Konulara Dön</button>' +
          '</div>' +
          '<div class="grammar-note-box">' +
            '<label class="field-label" for="grammar-note">Notun</label>' +
            '<textarea id="grammar-note" class="write-input" rows="3" placeholder="Bu konuyla ilgili notunu yaz...">' + esc(grammarNotes()[topic.id] || '') + '</textarea>' +
            '<button class="btn btn-ghost run-btn" type="button" data-act="grammar-note-save" data-topic="' + esc(topic.id) + '">Notu kaydet</button>' +
          '</div>';
      } else if (c.kind === 'example') {
        if (c.examples && c.examples.length) {
          inner = '<span class="lesson-badge">' + esc(c.label) + '</span>' +
            '<h3 class="lesson-title">' + esc(c.title) + '</h3>' +
            (c.body ? '<p class="lesson-body lesson-lead">' + esc(c.body) + '</p>' : '') +
            lessonExamplesHTML(c, lang, true) +
            '<p class="lesson-hint">Cümleleri yüksek sesle tekrar et; sonra mini testte denersin.</p>';
        } else {
          inner = '<span class="lesson-badge">' + esc(c.label) + '</span>' +
            '<h3 class="lesson-title">' + esc(c.title) + '</h3>' +
            '<p class="lesson-example" lang="' + lang + '">' + esc(c.body) + '</p>' +
            (CAN_SPEAK ? '<button class="lesson-speak q-speak-btn" type="button" data-act="speak-en" data-text="' + esc(c.body) + '" data-lang="' + lang + '" aria-label="Örnek cümleyi dinle">' + ICON_SPEAK + '</button>' : '') +
            '<p class="lesson-hint">Kuralı bu cümlede tekrar oku; sonra mini testte denersin.</p>';
        }
      } else {
        inner = '<span class="lesson-badge">' + esc(c.label) + '</span>' +
          '<h3 class="lesson-title">' + esc(c.title) + '</h3>' +
          (c.body ? '<p class="lesson-body">' + esc(c.body) + '</p>' : '') +
          lessonExamplesHTML(c, lang, false);
      }
      return '<article class="lesson-card lesson-card-' + c.kind + '" data-card="' + i + '" aria-label="Kart ' + (i + 1) + ' / ' + total + '">' + inner + '</article>';
    }).join('');
    var dots = cards.map(function (c, i) {
      return '<button class="lesson-dot' + (i === idx ? ' is-on' : '') + '" type="button" data-act="grammar-card-jump" data-index="' + i + '" aria-label="Kart ' + (i + 1) + ': ' + esc(c.title) + '"' + (i === idx ? ' aria-current="true"' : '') + '></button>';
    }).join('');
    return '<div class="lesson-top"><span class="lesson-count" id="lesson-count">' + (idx + 1) + ' / ' + total + '</span><span class="lesson-step-label">Kaydırarak ilerle</span></div>' +
      '<div class="lesson-track" id="lesson-track" tabindex="0" aria-label="' + esc(topic.title) + ' konu anlatım kartları">' + cardsHTML + '</div>' +
      '<div class="lesson-dots">' + dots + '</div>' +
      '<div class="lesson-nav">' +
        '<button class="btn btn-ghost" id="lesson-prev" type="button" data-act="grammar-card-prev"' + (idx <= 0 ? ' disabled' : '') + '>Geri</button>' +
        '<button class="btn btn-primary" id="lesson-next" type="button" data-act="grammar-card-next">' + (idx >= total - 1 ? (qn ? 'Teste Başla' : 'Konulara Dön') : 'İleri') + '</button>' +
      '</div>';
  }

  function nearestLessonCard(track, cards) {
    var tRect = track.getBoundingClientRect();
    var center = tRect.left + track.clientWidth / 2;
    var best = 0, dist = Infinity;
    for (var i = 0; i < cards.length; i++) {
      var r = cards[i].getBoundingClientRect();
      var d = Math.abs((r.left + r.right) / 2 - center);
      if (d < dist) { dist = d; best = i; }
    }
    return best;
  }

  function updateLessonNavUI(track, idx, total) {
    state.grammar.card = idx;
    saveGrammarLessonCard(state.grammar.topicId, idx, total);
    var count = document.getElementById('lesson-count');
    if (count) count.textContent = (idx + 1) + ' / ' + total;
    var root = track.parentNode;
    if (root) {
      var dots = root.querySelectorAll('[data-act="grammar-card-jump"]');
      for (var i = 0; i < dots.length; i++) {
        var on = i === idx;
        if (on) dots[i].classList.add('is-on'); else dots[i].classList.remove('is-on');
        if (on) dots[i].setAttribute('aria-current', 'true'); else dots[i].removeAttribute('aria-current');
      }
    }
    var prev = document.getElementById('lesson-prev');
    var next = document.getElementById('lesson-next');
    if (prev) prev.disabled = idx <= 0;
    if (next) next.textContent = idx >= total - 1 ? ((state.grammar.items || []).length ? 'Teste Başla' : 'Konulara Dön') : 'İleri';
  }

  function initLessonTrack() {
    var track = document.getElementById('lesson-track');
    if (!track) return;
    var cards = track.querySelectorAll('.lesson-card');
    if (!cards.length) return;
    var idx = Math.max(0, Math.min(state.grammar.card || 0, cards.length - 1));
    var left0 = cards[idx].getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    track.scrollLeft = left0;
    updateLessonNavUI(track, idx, cards.length);
    var raf = null;
    var rafFn = window.requestAnimationFrame || function (cb) { return setTimeout(cb, 50); };
    track.addEventListener('scroll', function () {
      if (track.dataset.lock === '1') return;
      if (raf) return;
      raf = rafFn(function () {
        raf = null;
        if (!document.contains(track)) return;
        updateLessonNavUI(track, nearestLessonCard(track, cards), cards.length);
      });
    }, { passive: true });
  }

  function lessonGoTo(index) {
    var track = document.getElementById('lesson-track');
    if (!track) return;
    var cards = track.querySelectorAll('.lesson-card');
    if (!cards.length) return;
    var idx = Math.max(0, Math.min(index, cards.length - 1));
    updateLessonNavUI(track, idx, cards.length);
    track.dataset.lock = '1';
    if (track._lockTimer) clearTimeout(track._lockTimer);
    track._lockTimer = setTimeout(function () {
      track.dataset.lock = '';
      if (!document.contains(track)) return;
      updateLessonNavUI(track, nearestLessonCard(track, cards), cards.length);
    }, 480);
    var left = cards[idx].getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    if (typeof track.scrollTo === 'function') {
      try { track.scrollTo({ left: left, behavior: 'smooth' }); }
      catch (e) { track.scrollLeft = left; }
    } else {
      track.scrollLeft = left;
    }
  }

  function lessonStep(delta) {
    var track = document.getElementById('lesson-track');
    if (!track) return;
    var total = track.querySelectorAll('.lesson-card').length;
    if (!total) return;
    var next = (state.grammar.card || 0) + delta;
    if (next < 0) return;
    if (next >= total) {
      if ((state.grammar.items || []).length) startGrammarQuiz();
      else showGrammarTopics();
      return;
    }
    lessonGoTo(next);
  }

  var GRAMMAR_LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  function grammarLevelRank(level) {
    var first = String(level || '').split('-')[0].trim();
    var idx = GRAMMAR_LEVEL_ORDER.indexOf(first);
    return idx === -1 ? GRAMMAR_LEVEL_ORDER.length : idx;
  }
  function sortGrammarTopics(topics) {
    return (topics || []).slice().sort(function (a, b) {
      return grammarLevelRank(a && a.level) - grammarLevelRank(b && b.level);
    });
  }

  function grammarHTML() {
    var topics = sortGrammarTopics(contentTopics('grammar'));
    var lang = contentLang('grammar');
    var gSearch = (state.grammarSearch || '').trim().toLowerCase();
    if (gSearch) {
      topics = topics.filter(function (t) {
        var hay = (t.title || '') + ' ' + (t.level || '') + ' ' + (t.rule || '');
        if (Array.isArray(t.examples)) hay += ' ' + t.examples.map(function (e) { return e && (e.text || '') + ' ' + (e.tr || ''); }).join(' ');
        var note = grammarNotes()[t.id];
        if (note) hay += ' ' + note;
        return hay.toLowerCase().indexOf(gSearch) >= 0;
      });
    }
    var gLevel = state.grammarLevelFilter || 'all';
    if (gLevel !== 'all') {
      topics = topics.filter(function (t) { return String(t.level || '').split('-')[0].trim() === gLevel; });
    }
    var gStatus = state.grammarStatusFilter || 'all';
    if (state.grammarFavOnly) {
      var gfav = grammarFavTopics();
      topics = topics.filter(function (t) { return !!gfav[t.id]; });
    }
    if (gStatus !== 'all') {
      topics = topics.filter(function (t) {
        var st = (db.extra && db.extra.grammar && db.extra.grammar.byTopic) ? db.extra.grammar.byTopic[t.id] : null;
        var read = !!(st && st.read);
        var tested = !!(st && st.answered);
        if (gStatus === 'read') return read;
        if (gStatus === 'unread') return !read;
        if (gStatus === 'tested') return tested;
        return true;
      });
    }
    var g = state.grammar;
    var totalQ = 0;
    topics.forEach(function (t) { totalQ += (t.quiz || []).length; });
    var sub = (LANGS[lang] || LANGS.en).label + ' · ' + (topics.length ? topics.length + ' konu · ' + totalQ + ' soru' : 'Dilbilgisi') + ' · kartlarla öğren + mini test';
    var head = sectionHeaderHTML('grammar', 'Gramer', sub);
    var chips = langChipsHTML('grammar-lang', 'grammar');
    if (!topics.length) {
      return '<section class="view" data-view="grammar">' + head + chips +
        '<div class="panel"><p class="panel-desc">Gramer konusu bulunamadı.</p></div></section>';
    }
          var topic = g.topicId ? findGrammarTopic(g.topicId) : null;
      if (topic) { grammarNotes(); if (!db.extra.grammar.lastTopic || db.extra.grammar.lastTopic !== topic.id) { db.extra.grammar.lastTopic = topic.id; saveDB(); } }
    if (g.phase === 'topics' || !topic) {
      var searchBox = '<div class="panel"><input id="grammar-search" class="write-input" type="search" placeholder="Konu ara..." value="' + esc(state.grammarSearch || '') + '" aria-label="Gramer konusu ara"></div>';
      var levelChips = '<div class="qtype-row grammar-level-filter" role="group" aria-label="Seviye filtresi">' +
        ['all', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(function (lv) {
          return '<button class="qtype-chip' + (gLevel === lv ? ' is-on' : '') + '" type="button" aria-pressed="' + (gLevel === lv) + '" data-act="grammar-level" data-level="' + lv + '">' + (lv === 'all' ? 'Tümü' : lv) + '</button>';
        }).join('') + '</div>';
      var favCount = Object.keys(grammarFavTopics()).length;
      var favRunBtn = favCount ? '<button class="btn btn-ghost run-btn" data-act="grammar-fav-run">Favori konuları çalış (' + favCount + ')</button>' : '';
      var favFilterBtn = '<button class="btn btn-ghost run-btn" data-act="grammar-fav-filter">' + (state.grammarFavOnly ? 'Tüm konular' : 'Sadece favoriler') + '</button>';
      var statusChips = '<div class="qtype-row grammar-status-filter" role="group" aria-label="Durum filtresi">' +
        ['all', 'read', 'unread', 'tested'].map(function (st) {
          var label = st === 'all' ? 'Tümü' : st === 'read' ? 'Okundu' : st === 'unread' ? 'Okunmadı' : 'Test çözüldü';
          return '<button class="qtype-chip' + (gStatus === st ? ' is-on' : '') + '" type="button" aria-pressed="' + (gStatus === st) + '" data-act="grammar-status" data-status="' + st + '">' + label + '</button>';
        }).join('') + '</div>';
      return '<section class="view" data-view="grammar">' + head + chips + searchBox + levelChips + statusChips + favFilterBtn + favRunBtn + grammarTopicsHTML(topics) + '</section>';
    }
    if (g.phase === 'lesson') {
      return '<section class="view" data-view="grammar">' + head + grammarTopicBarHTML(topic, false) + grammarLessonHTML(topic, lang) + '</section>';
    }
    if (!g.items || !g.items.length) {
      return '<section class="view" data-view="grammar">' + head + grammarTopicBarHTML(topic, true) +
        '<div class="panel"><p class="panel-desc">Bu konu için mini test henüz eklenmemiş.</p></div></section>';
    }
    if (g.done) {
      var elapsed = null;
      if (g.startedAt) elapsed = Math.max(1, Math.round((Date.now() - g.startedAt) / 1000));
      if (elapsed !== null && !g.timeRecorded) {
        if (!db.extra || typeof db.extra !== 'object') db.extra = core.freshDB(todayStr()).extra;
        if (!db.extra.grammar || typeof db.extra.grammar !== 'object') db.extra.grammar = { answered: 0, correct: 0, byTopic: {}, favTopics: {}, bestTime: null };
        if (typeof db.extra.grammar.bestTime !== 'number' || db.extra.grammar.bestTime <= 0) db.extra.grammar.bestTime = elapsed;
        else if (elapsed < db.extra.grammar.bestTime) db.extra.grammar.bestTime = elapsed;
        db.extra.grammar.lastScore = g.score || 0;
        db.extra.grammar.lastTotal = g.total || 0;
        db.extra.grammar.lastAt = new Date().toISOString();
        g.timeRecorded = true;
        saveDB();
      }
      var bestTime = (db.extra && db.extra.grammar && db.extra.grammar.bestTime) || null;
      var timeLine = elapsed !== null ? ' · Süre: ' + elapsed + ' sn' + (bestTime ? ' (en iyi ' + bestTime + ' sn)' : '') : '';
      var pct = g.total ? Math.round((g.score / g.total) * 100) : 0;
      var wrong = g.wrong || [];
      var wrongHTML = '';
      if (wrong.length) {
        wrongHTML = '<div class="wrong-block"><p class="wrong-head">Tekrar edilecek sorular</p><ul class="wrong-list">' +
          wrong.map(function (x) { return '<li class="wrong-item"><span class="wrong-w" lang="' + lang + '">' + esc(x.q) + '</span><span class="wrong-tr">Doğru: ' + esc(x.answer) + '</span></li>'; }).join('') +
          '</ul></div>';
      }
      var buttons = '';
      if (wrong.length) {
        buttons += '<button class="btn btn-primary" type="button" data-act="grammar-retry-wrong">Yanlışları Tekrar Et (' + wrong.length + ')</button>';
      }
      buttons += '<button class="btn btn-ghost" type="button" data-act="grammar-quiz" data-topic="' + esc(topic.id) + '">Testi Tekrar Çöz</button>';
      buttons += '<button class="btn btn-ghost" type="button" data-act="grammar-lesson" data-topic="' + esc(topic.id) + '">Konuyu Tekrar Oku</button>';
      buttons += '<button class="btn btn-ghost" type="button" data-act="grammar-topics">Konulara Dön</button>';
      return '<section class="view" data-view="grammar">' + head + grammarTopicBarHTML(topic, true) +
        '<article class="result"><div class="ring" style="--p:' + pct + '"><div class="ring-inner"><div><div class="ring-num">%' + pct + '</div><div class="ring-lab">' + g.score + '/' + g.total + '</div></div></div></div>' +
        '<h2 class="result-title">Mini test bitti</h2><p class="result-sub">' + esc(topic.title) + timeLine + '</p>' +
        wrongHTML +
        '<div class="btn-row">' + buttons + '</div></article></section>';
    }
    var it = g.items[g.idx];
    var pct = g.total ? Math.round(((g.idx + (g.answered ? 1 : 0)) / g.total) * 100) : 0;
    var opts = it.options.map(function (o) {
      var cls = 'option';
      if (g.answered) { if (o === it.answer) cls += ' is-correct'; else if (o === g.chosen) cls += ' is-wrong'; }
      return '<button class="' + cls + '" type="button" data-act="grammar-answer" data-opt="' + esc(o) + '"' + (g.answered ? ' disabled' : '') + '><span class="opt-text" lang="' + lang + '">' + esc(o) + '</span></button>';
    }).join('');
    var fb = '';
    if (g.answered) {
      var ok = g.chosen === it.answer;
      fb = '<p class="feedback ' + (ok ? 'is-ok' : 'is-bad') + '">' + (ok ? 'Doğru!' : 'Yanlış. Doğru cevap: <strong>' + esc(it.answer) + '</strong>') + '</p>';
    }
    return '<section class="view" data-view="grammar">' + head + grammarTopicBarHTML(topic, true) +
      '<div class="section-progress"><div class="q-meta-row"><span class="quiz-title">Mini test · ' + esc(topic.title) + '</span><span class="q-count">' + (g.idx + 1) + ' / ' + g.total + '</span></div><div class="bar"><i style="width:' + pct + '%"></i></div></div>' +
      '<div class="quiz-card"><p class="q-word" style="font-size:1.05rem;line-height:1.5" lang="' + lang + '">' + esc(it.q) + '</p></div>' +
      '<div class="options">' + opts + '</div>' + fb +
      (g.hint && !g.answered ? '<p class="panel-note">İpucu: ' + esc(String(it.answer || '').charAt(0).toUpperCase()) + '… · ' + (it.answer || '').length + ' karakter</p>' : '') +
      (!g.answered ? '<div class="btn-row btn-row-tight"><button class="skip-btn" type="button" data-act="grammar-hint">İpucu</button></div>' : '') +
      (g.answered ? '<div class="btn-row btn-row-tight"><button class="btn btn-primary" type="button" data-act="grammar-next">' + (g.idx + 1 < g.total ? 'Sonraki' : 'Sonuç') + '</button></div>' : '') +
    '</section>';
  }

