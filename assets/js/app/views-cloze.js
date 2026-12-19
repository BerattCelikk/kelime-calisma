/* Kelime — boşluk doldurma görünümü (assets/js/app/views-cloze.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

  function clozeFav() {
    if (!db.extra || typeof db.extra !== 'object') db.extra = core.freshDB(todayStr()).extra;
    if (!db.extra.cloze || typeof db.extra.cloze !== 'object') db.extra.cloze = { answered: 0, correct: 0, byLevel: {}, bestTime: null, bestByLevel: {}, fav: {}, lastLevel: '' };
    if (!db.extra.cloze.fav || typeof db.extra.cloze.fav !== 'object') db.extra.cloze.fav = {};
    return db.extra.cloze.fav;
  }

  function clozeLevels() {
    var levels = [];
    contentTopics('cloze').forEach(function (x) {
      if (x && typeof x.level === 'string' && x.level && levels.indexOf(x.level) === -1) levels.push(x.level);
    });
    return levels;
  }

  function startCloze(level) {
    var entered = state.view !== 'cloze';
    var levels = clozeLevels();
    if (level === 'all' || levels.indexOf(level) !== -1) {
      state.clozeLevel = level;
    }
    var all = contentTopics('cloze');
    var filtered = state.clozeLevel === 'all' ? all.slice() : all.filter(function (x) { return x.level === state.clozeLevel; });
    var cs = (state.clozeSearch || '').trim().toLowerCase();
    if (cs) {
      var sFiltered = filtered.filter(function (x) {
        var hay = (x.sentence || '') + ' ' + (x.answer || '') + ' ' + ((x.options || []).join(' '));
        return hay.toLowerCase().indexOf(cs) >= 0;
      });
      if (sFiltered.length) filtered = sFiltered;
    }
    if (state.clozeFavOnly) {
      var favs = clozeFav();
      var fFiltered = filtered.filter(function (x) { return !!favs[x.sentence]; });
      if (fFiltered.length) filtered = fFiltered;
    }
    if (!filtered.length) filtered = all.slice();
    var items = shuffle(filtered).slice(0, CLOZE_ROUND);
    state.cloze = { idx: 0, score: 0, total: items.length, done: false, answered: false, chosen: null, hint: false, wrong: [], startedAt: Date.now(), timeRecorded: false, items: items, level: state.clozeLevel };
    if (!db.extra || typeof db.extra !== 'object') db.extra = core.freshDB(todayStr()).extra;
    if (!db.extra.cloze || typeof db.extra.cloze !== 'object') db.extra.cloze = { answered: 0, correct: 0, byLevel: {}, fav: {}, bestTime: 0, bestByLevel: {}, lastLevel: '' };
    db.extra.cloze.lastLevel = state.clozeLevel || 'all';
    saveDB();
    state.view = 'cloze';
    if (entered) { rememberHomeScroll(); pushHistory(); scrollTop(); }
    render();
  }

  function clozeLevelCount(lv) {
    var all = contentTopics('cloze');
    var cs = (state.clozeSearch || '').trim().toLowerCase();
    var pool = cs ? all.filter(function (x) {
      var hay = (x.sentence || '') + ' ' + (x.answer || '') + ' ' + ((x.options || []).join(' '));
      return hay.toLowerCase().indexOf(cs) >= 0;
    }) : all;
    if (lv === 'all') return pool.length;
    return pool.filter(function (x) { return x.level === lv; }).length;
  }

  function clozeFilterHTML(cur) {
    var levels = ['all'].concat(clozeLevels());
    return '<div class="qtype-row cloze-levels" role="group" aria-label="Seviye filtresi">' +
      levels.map(function (lv) {
        var cnt = clozeLevelCount(lv);
        var label = lv === 'all' ? 'Tümü' : lv;
        return '<button class="qtype-chip' + (cur === lv ? ' is-on' : '') + '" type="button" aria-pressed="' + (cur === lv) + '" data-act="cloze-level" data-level="' + lv + '">' + label + ' (' + cnt + ')</button>';
      }).join('') +
    '</div>';
  }

  function clozeHTML() {
    var c = state.cloze;
    var lang = contentLang('cloze');
    var cur = (c && c.level) || state.clozeLevel || 'all';
    var head = sectionHeaderHTML('cloze', 'Boşluk Doldur', (LANGS[lang] || LANGS.en).label + ' · Cümledeki boşluğu doğru kelimeyle tamamla');
    var chips = langChipsHTML('cloze-lang', 'cloze');
    var filter = clozeFilterHTML(cur);
    var searchBox = '<div class="panel"><input id="cloze-search" class="write-input" type="search" placeholder="Cümle ara..." value="' + esc(state.clozeSearch || '') + '" aria-label="Boşluk doldurma cümlesi ara"><button class="btn btn-ghost run-btn" data-act="cloze-fav-toggle-filter">' + (state.clozeFavOnly ? 'Tüm cümleler' : 'Sadece favoriler') + '</button></div>';
    if (!c || !c.items || !c.items.length) {
      return '<section class="view" data-view="cloze">' + head + chips + filter + searchBox +
        '<div class="panel"><p class="panel-desc">Boşluk doldurma sorusu bulunamadı.</p></div></section>';
    }
    if (c.done) {
      var elapsed = null;
      if (c.startedAt) elapsed = Math.max(1, Math.round((Date.now() - c.startedAt) / 1000));
      if (elapsed !== null && !c.timeRecorded) {
        if (!db.extra || typeof db.extra !== 'object') db.extra = core.freshDB(todayStr()).extra;
        if (!db.extra.cloze || typeof db.extra.cloze !== 'object') db.extra.cloze = { answered: 0, correct: 0, byLevel: {}, bestTime: null };
        if (typeof db.extra.cloze.bestTime !== 'number' || db.extra.cloze.bestTime <= 0) db.extra.cloze.bestTime = elapsed;
        else if (elapsed < db.extra.cloze.bestTime) db.extra.cloze.bestTime = elapsed;
        if (!db.extra.cloze.bestByLevel || typeof db.extra.cloze.bestByLevel !== 'object') db.extra.cloze.bestByLevel = {};
        var lvlKey = c.level || 'all';
        var prev = db.extra.cloze.bestByLevel[lvlKey];
        if (typeof prev !== 'number' || prev <= 0 || elapsed < prev) db.extra.cloze.bestByLevel[lvlKey] = elapsed;
        c.timeRecorded = true;
        saveDB();
      }
      if (c.done && !c.resultRecorded) {
        if (!db.extra || typeof db.extra !== 'object') db.extra = core.freshDB(todayStr()).extra;
        if (!db.extra.cloze || typeof db.extra.cloze !== 'object') db.extra.cloze = { answered: 0, correct: 0, byLevel: {}, fav: {}, bestTime: 0, bestByLevel: {}, lastLevel: '', lastScore: 0, lastTotal: 0, lastAt: '' };
        db.extra.cloze.lastScore = c.score || 0;
        db.extra.cloze.lastTotal = c.total || 0;
        db.extra.cloze.lastAt = new Date().toISOString();
        c.resultRecorded = true;
        saveDB();
      }
      var bestTime = (db.extra && db.extra.cloze && db.extra.cloze.bestTime) || null;
      var levelBest = (db.extra && db.extra.cloze && db.extra.cloze.bestByLevel && db.extra.cloze.bestByLevel[c.level || 'all']) || null;
      var timeLine = elapsed !== null ? ' · Süre: ' + elapsed + ' sn' + (bestTime ? ' (en iyi ' + bestTime + ' sn)' : '') + (levelBest && levelBest !== bestTime ? ' · seviye en iyi ' + levelBest + ' sn' : '') : '';
      var pct = c.total ? Math.round((c.score / c.total) * 100) : 0;
      var wrong = c.wrong || [];
      var wrongHTML = '';
      if (wrong.length) {
        wrongHTML = '<div class="wrong-block"><p class="wrong-head">Tekrar edilecek cümleler</p><ul class="wrong-list">' +
          wrong.map(function (x) { return '<li class="wrong-item"><span class="wrong-w" lang="' + lang + '">' + esc(x.sentence.replace('___', x.answer)) + '</span><span class="wrong-tr">Doğru: ' + esc(x.answer) + '</span></li>'; }).join('') +
          '</ul></div>';
      }
      var buttons = '';
      if (wrong.length) {
        buttons += '<button class="btn btn-primary" type="button" data-act="cloze-retry-wrong">Yanlışları Tekrar Et (' + wrong.length + ')</button>';
        buttons += '<button class="btn btn-ghost" type="button" data-act="cloze">Yeni Tur</button>';
      } else {
        buttons += '<button class="btn btn-primary" type="button" data-act="cloze">Yeni Tur</button>';
      }
      buttons += '<button class="btn btn-ghost" type="button" data-act="home">Ana Sayfa</button>';
      return '<section class="view" data-view="cloze">' + head + chips + filter + searchBox +
        '<article class="result"><div class="ring" style="--p:' + pct + '"><div class="ring-inner"><div><div class="ring-num">%' + pct + '</div><div class="ring-lab">' + c.score + '/' + c.total + '</div></div></div></div>' +
        '<h2 class="result-title">Tur bitti</h2><p class="result-sub">' + c.total + ' cümlenin ' + c.score + ' tanesini doğru tamamladın.' + timeLine + '</p>' +
        wrongHTML +
        '<div class="btn-row">' + buttons + '</div></article></section>';
    }
    var it = c.items[c.idx];
    var pct = c.total ? Math.round(((c.idx + (c.answered ? 1 : 0)) / c.total) * 100) : 0;
    var opts = it.options.map(function (o) {
      var cls = 'option';
      if (c.answered) { if (o === it.answer) cls += ' is-correct'; else if (o === c.chosen) cls += ' is-wrong'; }
      return '<button class="' + cls + '" type="button" data-act="cloze-answer" data-opt="' + esc(o) + '"' + (c.answered ? ' disabled' : '') + '><span class="opt-text" lang="' + lang + '">' + esc(o) + '</span></button>';
    }).join('');
    var fb = '';
    if (c.answered) {
      var ok = c.chosen === it.answer;
      fb = '<p class="feedback ' + (ok ? 'is-ok' : 'is-bad') + '">' + (ok ? 'Doğru!' : 'Yanlış. Doğru cevap: <strong>' + esc(it.answer) + '</strong>') + '</p>';
    }
    return '<section class="view" data-view="cloze">' + head + chips + filter + searchBox +
      '<div class="section-progress"><div class="q-meta-row"><span class="quiz-title">Cümle tamamlama' + (it.level ? ' · ' + esc(it.level) : '') + '</span><span class="q-count">' + (c.idx + 1) + ' / ' + c.total + '</span></div><div class="bar"><i style="width:' + pct + '%"></i></div></div>' +
      '<div class="quiz-card"><p class="q-word" style="font-size:1.1rem;line-height:1.5" lang="' + lang + '">' + esc(it.sentence.replace('___', '_____')) + '</p>' +
      (CAN_SPEAK ? '<button class="speak-btn" data-act="speak-cloze" aria-label="Cümleyi dinle">' + ICON_SPEAK + '</button>' : '') +
      '<button class="speak-btn" data-act="cloze-fav-toggle" aria-label="Favorilere ekle">' + (clozeFav()[it.sentence] ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="options">' + opts + '</div>' + fb +
      (c.hint && !c.answered ? '<p class="panel-note">İpucu: ' + esc(String(it.answer || '').charAt(0).toUpperCase()) + '… · ' + (it.answer || '').length + ' karakter</p>' : '') +
      (!c.answered ? '<div class="btn-row btn-row-tight"><button class="skip-btn" data-act="cloze-hint">İpucu</button><button class="skip-btn" data-act="cloze-skip">Cevabı göster</button></div>' : '') +
      (c.answered ? '<div class="btn-row btn-row-tight"><button class="btn btn-primary" type="button" data-act="cloze-next">' + (c.idx + 1 < c.total ? 'Sonraki' : 'Sonuç') + '</button></div>' : '') +
    '</section>';
  }

