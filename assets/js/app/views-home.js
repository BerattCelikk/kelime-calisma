/* Kelime — ana sayfa ve bölüm değiştirici görünümleri (assets/js/app/views-home.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

  /* ---------- Kelime biçimlendirme ---------- */
  function noteWord(s) {
    var m = /^(.*?)\s*(\([^)]*\))$/.exec(s);
    if (m) return esc(m[1]) + ' <span class="w-note">' + esc(m[2]) + '</span>';
    return esc(s);
  }

  function formatWord(e) {
    var out;
    var m = /^(der|die|das)\s+(.+)$/.exec(e.w);
    if (m) {
      out = '<span class="art art-' + m[1] + '">' + m[1] + '</span> <span class="noun">' + noteWord(m[2]) + '</span>';
    } else {
      out = noteWord(e.w);
    }
    if (e && e.py) out += ' <span class="word-py" lang="zh-Latn">' + esc(e.py) + '</span>';
    if (e && e.rom) out += ' <span class="word-py" lang="ko-Latn">' + esc(e.rom) + '</span>';
    return out;
  }

  function posHTML(e) {
    return e.p && POS[e.p] ? '<span class="pos-chip">' + POS[e.p] + '</span>' : '';
  }

  /* ---------- HTML: Ana sayfa ---------- */
  function levelCardHTML(l) {
    var arr = data(l.id);
    var st = db.levels[l.id] || { known: {}, wrong: {}, srs: {} };
    var known = 0, learning = 0;
    for (var i = 0; i < arr.length; i++) {
      if (st.known && st.known[arr[i].w]) known++;
      else if (isLearning(arr[i], st)) learning++;
    }
    var pct = arr.length ? Math.round((known / arr.length) * 100) : 0;
    var due = dueCount(l.id);
    var fav = st.fav ? Object.keys(st.fav).length : 0;
    return '<article class="level-card">' +
      '<button class="level-main" data-act="start" data-level="' + l.id + '" aria-label="' + esc(l.code + ' ' + l.name + ' testine başla') + '">' +
        '<span class="level-code' + (l.code.length > 3 ? ' is-word' : '') + '">' + esc(l.code) + '</span>' +
        '<span class="level-info">' +
          '<span class="level-name">' + esc(l.name) + '</span>' +
          '<span class="level-desc">' + esc(l.desc) + '</span>' +
          '<span class="bar"><i style="width:' + pct + '%"></i></span>' +
          '<span class="level-meta">' + known + ' / ' + arr.length + ' kelime öğrenildi' + (learning ? ' · ' + learning + ' öğreniliyor' : '') + (fav ? ' · ' + fav + ' favori' : '') + '</span>' +
        '</span>' +
        '<span class="level-arrow" aria-hidden="true">›</span>' +
      '</button>' +
      '<div class="level-foot">' +
        (due ? '<button class="chip-btn is-review" data-act="review" data-level="' + l.id + '">Tekrar zamanı · ' + due + '</button>' : '') +
        '<button class="chip-btn" data-act="list" data-level="' + l.id + '">Kelime listesi (' + arr.length + ')</button>' +
        '<button class="chip-btn" data-act="level-cards" data-level="' + l.id + '">Kartlar</button>' +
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

  function strongItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.known) return;
      data(l.id).forEach(function (e) {
        if (st.known[e.w]) res.push({ e: e, levelId: l.id });
      });
    });
    return shuffle(res);
  }

  function lowestBoxItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s) res.push({ e: e, levelId: l.id, box: s.box || 0, bad: s.bad || 0 });
      });
    });
    res.sort(function (a, b) {
      if (a.box !== b.box) return a.box - b.box;
      return b.bad - a.bad;
    });
    return res;
  }

  function highestBoxItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s) res.push({ e: e, levelId: l.id, box: s.box || 0, bad: s.bad || 0 });
      });
    });
    res.sort(function (a, b) {
      if (a.box !== b.box) return b.box - a.box;
      return a.bad - b.bad;
    });
    return res;
  }

  function leastCorrectItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s && ((s.ok || 0) + (s.bad || 0)) > 0) res.push({ e: e, levelId: l.id, ok: s.ok || 0, bad: s.bad || 0, total: (s.ok || 0) + (s.bad || 0) });
      });
    });
    res.sort(function (a, b) {
      if (a.ok !== b.ok) return a.ok - b.ok;
      if (b.bad !== a.bad) return b.bad - a.bad;
      return a.total - b.total;
    });
    return res;
  }

  function mostWrongItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s && !(st.known && st.known[e.w]) && (s.bad || 0) >= 1) res.push({ e: e, levelId: l.id, ok: s.ok || 0, bad: s.bad || 0, lastSeen: s.lastSeen || '' });
      });
    });
    res.sort(function (a, b) {
      if (b.bad !== a.bad) return b.bad - a.bad;
      return a.ok - b.ok;
    });
    return res;
  }

  function recentWrongItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s && !(st.known && st.known[e.w]) && (s.bad || 0) >= 1) res.push({ e: e, levelId: l.id, ok: s.ok || 0, bad: s.bad || 0, lastSeen: s.lastSeen || '' });
      });
    });
    res.sort(function (a, b) {
      if (a.lastSeen !== b.lastSeen) return b.lastSeen > a.lastSeen ? 1 : -1;
      return b.bad - a.bad;
    });
    return res;
  }

  function mostPracticedItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s && ((s.ok || 0) + (s.bad || 0)) > 0) res.push({ e: e, levelId: l.id, ok: s.ok || 0, bad: s.bad || 0, total: (s.ok || 0) + (s.bad || 0) });
      });
    });
    res.sort(function (a, b) {
      if (b.total !== a.total) return b.total - a.total;
      return b.bad - a.bad;
    });
    return res;
  }

  function leastPracticedItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s && ((s.ok || 0) + (s.bad || 0)) > 0) res.push({ e: e, levelId: l.id, ok: s.ok || 0, bad: s.bad || 0, total: (s.ok || 0) + (s.bad || 0), lastSeen: s.lastSeen || '' });
      });
    });
    res.sort(function (a, b) {
      if (a.total !== b.total) return a.total - b.total;
      return a.bad - b.bad;
    });
    return res;
  }

  function recentPracticedItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s && ((s.ok || 0) + (s.bad || 0)) > 0) res.push({ e: e, levelId: l.id, ok: s.ok || 0, bad: s.bad || 0, total: (s.ok || 0) + (s.bad || 0), lastSeen: s.lastSeen || '' });
      });
    });
    res.sort(function (a, b) {
      if (a.lastSeen !== b.lastSeen) return b.lastSeen > a.lastSeen ? 1 : -1;
      return b.total - a.total;
    });
    return res;
  }

  function oldestPracticedItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s && ((s.ok || 0) + (s.bad || 0)) > 0) res.push({ e: e, levelId: l.id, ok: s.ok || 0, bad: s.bad || 0, total: (s.ok || 0) + (s.bad || 0), lastSeen: s.lastSeen || '' });
      });
    });
    res.sort(function (a, b) {
      if (a.lastSeen !== b.lastSeen) return a.lastSeen > b.lastSeen ? 1 : -1;
      return a.total - b.total;
    });
    return res;
  }

  function longUnpracticedItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s && ((s.ok || 0) + (s.bad || 0)) > 0) res.push({ e: e, levelId: l.id, ok: s.ok || 0, bad: s.bad || 0, total: (s.ok || 0) + (s.bad || 0), lastSeen: s.lastSeen || '' });
      });
    });
    res.sort(function (a, b) {
      if (a.lastSeen !== b.lastSeen) return a.lastSeen > b.lastSeen ? 1 : -1;
      return b.bad - a.bad;
    });
    return res;
  }

  function mostCorrectItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s && ((s.ok || 0) + (s.bad || 0)) > 0) res.push({ e: e, levelId: l.id, ok: s.ok || 0, bad: s.bad || 0, total: (s.ok || 0) + (s.bad || 0) });
      });
    });
    res.sort(function (a, b) {
      if (b.ok !== a.ok) return b.ok - a.ok;
      return a.bad - b.bad;
    });
    return res;
  }

  function recentStrongItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s && (st.known && st.known[e.w]) && (s.ok || 0) >= 3) res.push({ e: e, levelId: l.id, ok: s.ok || 0, bad: s.bad || 0, lastSeen: s.lastSeen || '' });
      });
    });
    res.sort(function (a, b) {
      if (a.lastSeen !== b.lastSeen) return b.lastSeen > a.lastSeen ? 1 : -1;
      return b.ok - a.ok;
    });
    return res;
  }

  function longUnpracticedKnownItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s && (st.known && st.known[e.w]) && ((s.ok || 0) + (s.bad || 0)) > 0) res.push({ e: e, levelId: l.id, ok: s.ok || 0, bad: s.bad || 0, total: (s.ok || 0) + (s.bad || 0), lastSeen: s.lastSeen || '' });
      });
    });
    res.sort(function (a, b) {
      if (a.lastSeen !== b.lastSeen) return a.lastSeen > b.lastSeen ? 1 : -1;
      return b.bad - a.bad;
    });
    return res;
  }

  function mostWrongKnownItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s && (st.known && st.known[e.w]) && (s.bad || 0) >= 1) res.push({ e: e, levelId: l.id, ok: s.ok || 0, bad: s.bad || 0, lastSeen: s.lastSeen || '' });
      });
    });
    res.sort(function (a, b) {
      if (b.bad !== a.bad) return b.bad - a.bad;
      return a.ok - b.ok;
    });
    return res;
  }

  function recentWrongKnownItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s && (st.known && st.known[e.w]) && (s.bad || 0) >= 1) res.push({ e: e, levelId: l.id, ok: s.ok || 0, bad: s.bad || 0, lastSeen: s.lastSeen || '' });
      });
    });
    res.sort(function (a, b) {
      if (a.lastSeen !== b.lastSeen) return b.lastSeen > a.lastSeen ? 1 : -1;
      return b.bad - a.bad;
    });
    return res;
  }

  function dueItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = lstate(l.id);
      data(l.id).forEach(function (e) { if (isDue(e, st)) res.push({ e: e, levelId: l.id }); });
    });
    return res;
  }

  function favWrongItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.fav || !st.srs) return;
      data(l.id).forEach(function (e) {
        var s = st.srs[e.w];
        if (s && st.fav[e.w] && (s.bad || 0) >= 1) res.push({ e: e, levelId: l.id, ok: s.ok || 0, bad: s.bad || 0, lastSeen: s.lastSeen || '' });
      });
    });
    res.sort(function (a, b) {
      if (b.bad !== a.bad) return b.bad - a.bad;
      return a.ok - b.ok;
    });
    return res;
  }

  function favItems(lang) {
    var res = [];
    langLevels(lang).forEach(function (l) {
      var st = db.levels[l.id];
      if (!st || !st.fav) return;
      data(l.id).forEach(function (e) {
        if (st.fav[e.w]) res.push({ e: e, levelId: l.id });
      });
    });
    return shuffle(res);
  }

  function dailyWordHTML() {
    var dw = dailyWord(state.lang);
    if (!dw) return '';
    var e = dw.e, lv = dw.l;
    var st = lstate(lv.id);
    var isFav = !!(st.fav && st.fav[e.w]);
    return '<div class="daily-card">' +
      '<div class="daily-head"><span class="daily-lab">Günün kelimesi</span><span class="lang-chip">' + esc(LANGS[lv.lang].label) + ' · ' + esc(lv.code) + '</span></div>' +
      '<div class="daily-body">' +
        '<div class="daily-main">' +
          '<div class="daily-word-row"><h2 class="daily-word" lang="' + lv.lang + '">' + formatWord(e) + '</h2>' + posHTML(e) + '</div>' +
          '<p class="daily-tr">' + esc(e.tr) + '</p>' +
          (e.ex ? '<p class="daily-ex" lang="' + lv.lang + '">' + esc(e.ex) + '</p>' : '') +
          (e.exTr ? '<p class="daily-ex-tr">' + esc(e.exTr) + '</p>' : '') +
        '</div>' +
        (CAN_SPEAK ? '<button class="speak-btn" data-act="speak-daily" data-w="' + esc(e.w) + '" data-lang="' + lv.lang + '" aria-label="Günün kelimesini dinle">' + ICON_SPEAK + '</button>' : '') +
        '<button class="speak-btn" data-act="daily-fav" data-level="' + esc(lv.id) + '" data-word="' + esc(e.w) + '" aria-label="Favorilere ekle">' + (isFav ? '★' : '☆') + '</button>' +
        '<button class="btn btn-ghost daily-quiz-btn" data-act="daily-quiz" data-level="' + esc(lv.id) + '" data-word="' + esc(e.w) + '">Test et</button>' +
        '<button class="btn btn-ghost daily-quiz-btn" data-act="daily-cards" data-level="' + esc(lv.id) + '" data-word="' + esc(e.w) + '">Kart</button>' +
        '<button class="btn btn-ghost daily-quiz-btn" data-act="daily-share" data-level="' + esc(lv.id) + '" data-word="' + esc(e.w) + '">Paylaş</button>' +
      '</div>' +
    '</div>';
  }

  function backupHintHTML() {
    if (!shouldShowBackupHint()) return '';
    var st = backupStatus();
    var text = st.exists
      ? 'Son yedek ' + st.label.toLocaleLowerCase('tr') + '. Telefon değişince ilerlemen kaybolabilir.'
      : 'İlerlemen yalnızca bu telefonda. Yedek almak birkaç saniye sürer.';
    return '<div class="hint-box hint-backup">' +
      '<div class="hint-text"><strong>Yedek zamanı</strong><p>' + esc(text) + '</p></div>' +
      '<div class="hint-actions">' +
        '<button class="hint-btn" data-act="export">Yedek al</button>' +
        '<button class="hint-dismiss" data-act="backup-dismiss">Sonra</button>' +
      '</div>' +
    '</div>';
  }

  function installHintHTML() {
    if (!shouldShowInstallHint()) return '';
    return '<div class="hint-box hint-install">' +
      '<div class="hint-text"><strong>Ana ekrana ekle</strong><p>Uygulama gibi tam ekran açılır, çevrimdışı çalışır.</p></div>' +
      '<div class="hint-actions">' +
        (deferredInstall
          ? '<button class="hint-btn" data-act="install">Yükle</button>'
          : '<button class="hint-btn" data-act="install-help">Nasıl?</button>') +
        '<button class="hint-dismiss" data-act="install-dismiss">Sonra</button>' +
      '</div>' +
    '</div>';
  }

  function homeHintsHTML() {
    var backup = backupHintHTML();
    return backup || installHintHTML();
  }

  /* ---------- Bölüm değiştirici (K / G / S / B) ---------- */
  function modeDockHTML(activeView, title, sub, showBack) {
    var open = !!state.navOpen;
    var items = SECTIONS.map(function (s) {
      var cur = s.view === activeView;
      return '<button class="mode-item' + (cur ? ' is-active' : '') + '" type="button" role="menuitem" data-act="' + s.act + '"' + (cur ? ' aria-current="page"' : '') + '>' +
        '<span class="mode-item-letter" aria-hidden="true">' + s.letter + '</span>' +
        '<span class="mode-item-text"><strong>' + esc(s.title) + '</strong><small>' + esc(s.sub) + '</small></span>' +
      '</button>';
    }).join('');
    return '<div class="mode-dock' + (open ? ' is-open' : '') + '">' +
      '<div class="brand">' +
        '<button class="brand-mark mode-toggle" type="button" data-act="nav-toggle" aria-expanded="' + open + '" aria-controls="mode-tray" aria-label="Bölüm değiştir: Kelime, Gramer, Speaking, Boşluk Doldur">' +
          '<span aria-hidden="true">K</span>' + ICON_CHEV +
        '</button>' +
        '<div class="brand-titles"><h1>' + esc(title) + '</h1><p class="brand-sub">' + esc(sub) + '</p></div>' +
        (showBack ? '<button class="back-btn" type="button" data-act="home" aria-label="Kelime bölümüne dön">' + ICON_BACK + '</button>' : '') +
      '</div>' +
      '<div class="mode-tray" id="mode-tray" role="menu" aria-label="Bölümler">' +
        '<div class="mode-tray-inner"><div class="mode-grid">' + items + '</div></div>' +
      '</div>' +
    '</div>';
  }

  function sectionHeaderHTML(view, title, sub) {
    return '<header class="section-head">' + modeDockHTML(view, title, sub, true) + '</header>';
  }

  function toggleNav(force) {
    state.navOpen = typeof force === 'boolean' ? force : !state.navOpen;
    var dock = app.querySelector('.mode-dock');
    if (dock) dock.classList.toggle('is-open', state.navOpen);
    var btn = app.querySelector('[data-act="nav-toggle"]');
    if (btn) btn.setAttribute('aria-expanded', String(state.navOpen));
    if (state.navOpen) {
      var first = app.querySelector('#mode-tray .mode-item');
      if (first) { try { first.focus(); } catch (e) { /* yok say */ } }
    } else if (btn) { try { btn.focus(); } catch (e) { /* yok say */ } }
    return state.navOpen;
  }

  function closeNav() {
    if (!state.navOpen) return;
    toggleNav(false);
  }

  function installPanelBody() {
    if (isStandalone()) return '<p class="panel-note is-ok">✓ Uygulama ana ekran uygulaması olarak açık.</p>';
    if (deferredInstall) return '<button class="btn btn-primary run-btn" data-act="install">Uygulamayı yükle</button>';
    if (isIOS()) {
      return '<ol class="install-steps">' +
        '<li>Safari’de bu sayfayı aç.</li>' +
        '<li>Alttaki <strong>Paylaş</strong> düğmesine dokun.</li>' +
        '<li><strong>Ana Ekrana Ekle</strong> seçeneğini seç.</li>' +
      '</ol>';
    }
    if (isPhone()) {
      return '<ol class="install-steps">' +
        '<li>Chrome’da sağ üstteki <strong>⋮</strong> menüsünü aç.</li>' +
        '<li><strong>Ana ekrana ekle</strong> veya <strong>Uygulamayı yükle</strong> seçeneğine dokun.</li>' +
      '</ol>';
    }
    return '<p class="panel-note">Tarayıcı menüsünden “Yükle” veya “Ana ekrana ekle” seçeneğini kullanabilirsin.</p>';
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
    var tabs = ['en', 'de', 'zh', 'ko'].map(function (code) {
      return '<button role="tab" aria-selected="' + (lang === code) + '" data-act="lang" data-lang="' + code + '">' +
        '<span class="lang-code">' + LANGS[code].short + '</span>' + LANGS[code].label + '</button>';
    }).join('');

    var goal = getGoal();
    var today = db.daily.count || 0;
    var goalPct = Math.min(100, Math.round((today / goal) * 100));
    var goalDone = today >= goal;
    var celebrate = goalDone && state.goalCelebratedDate !== todayStr();
    if (celebrate) state.goalCelebratedDate = todayStr();
    var streak = streakInfo();
    var weakCount = weakItems(lang).length;
    var favCount = favItems(lang).length;
    var strongCount = strongItems(lang).length;
    var lastGrammarId = (db.extra && db.extra.grammar && db.extra.grammar.lastTopic) || '';
    var lastGrammarTopic = lastGrammarId ? (typeof findGrammarTopic === 'function' ? findGrammarTopic(lastGrammarId) : null) : null;
    var lastGrammarAt = (db.extra && db.extra.grammar && db.extra.grammar.lastAt) || '';
    var lastClozeLevel = (db.extra && db.extra.cloze && db.extra.cloze.lastLevel) || '';
    var lastClozeAt = (db.extra && db.extra.cloze && db.extra.cloze.lastAt) || '';
    var lastSpeakingId = (db.extra && db.extra.speaking && db.extra.speaking.lastTopic) || '';
    var lastSpeakingTopic = lastSpeakingId ? (typeof findSpeakingTopic === 'function' ? findSpeakingTopic(lastSpeakingId) : null) : null;
    var lastSpeakingEval = (db.extra && db.extra.speaking && Array.isArray(db.extra.speaking.history) && db.extra.speaking.history[0]) ? db.extra.speaking.history[0] : null;
    var lastQuiz = (db.extra && db.extra.quiz && db.extra.quiz.levelId && LEVELS.some(function (l) { return l.id === db.extra.quiz.levelId; })) ? db.extra.quiz : null;
    var homeDays = [];
    var homeMax = 1;
    for (var hi = 6; hi >= 0; hi--) {
      var hds = addDays(todayStr(), -hi);
      var hc = db.days[hds] || 0;
      if (hc > homeMax) homeMax = hc;
      homeDays.push({ ds: hds, c: hc, label: DAY_LABELS[new Date(parseInt(hds.slice(0,4),10), parseInt(hds.slice(5,7),10)-1, parseInt(hds.slice(8,10),10)).getDay()] });
    }
    var dueItems = [];
    langLevels(lang).forEach(function (l) {
      var st = lstate(l.id);
      data(l.id).forEach(function (e) { if (isDue(e, st)) dueItems.push({ e: e, levelId: l.id }); });
    });
    var lessonStats = grammarLessonStats();

    var qtype = db.settings.qtype;
    var qtypeRow = Object.keys(QTYPES).filter(function (k) {
      return (k !== 'listen' && k !== 'dictate') || CAN_SPEAK;
    }).map(function (k) {
      return '<button class="qtype-chip' + (qtype === k ? ' is-on' : '') + '" aria-pressed="' + (qtype === k) + '" data-act="qtype" data-qtype="' + k + '">' + QTYPES[k].label + '</button>';
    }).join('');

    return '<section class="view" data-view="home">' +
      '<header class="home-head">' +
        modeDockHTML('home', 'Kelime', 'İngilizce, Almanca, Çince & Korece · 6 soru türü', false) +
      '</header>' +
      '<div class="stats">' +
        '<div class="stat"><div class="stat-num">' + today + '</div><div class="stat-lab">Bugün çözülen soru / kart</div></div>' +
        '<div class="stat"><div class="stat-num">' + known + '<span class="stat-of"> / ' + total + '</span></div><div class="stat-lab">' + LANGS[lang].label + ' · öğrenilen kelime</div></div>' +
        '<div class="stat stat-wide"><div class="stat-num">' + lessonStats.read + '<span class="stat-of"> / ' + lessonStats.total + '</span></div><div class="stat-lab">okunan gramer dersi</div></div>' +
      '</div>' +
      '<div class="week-mini" role="img" aria-label="Son 7 gün">' + homeDays.map(function (d) { return '<span class="week-mini-col' + (d.ds === todayStr() ? ' is-today' : '') + '" title="' + d.ds + ': ' + d.c + '"><i style="height:' + Math.round((d.c / homeMax) * 100) + '%"></i></span>'; }).join('') + '</div>' +
      '<div class="goal-box' + (goalDone ? ' is-done' : '') + (celebrate ? ' is-celebrating' : '') + '">' +
        '<div class="goal-top"><span class="goal-lab">Günlük hedef' + (streak.cur > 0 ? ' · ' + streak.cur + ' günlük seri' : '') + '</span><span class="goal-num">' + today + ' / ' + goal + (goalDone ? ' · Tamam ✓' : '') + '</span>' + (streak.cur > 0 ? '<span class="streak-badge">🔥 ' + streak.cur + ' gün</span>' : '') + '</div>' +
        '<div class="bar"><i style="width:' + goalPct + '%"></i></div>' +
      '</div>' +
      '<div class="quick-row">' +
        '<button class="quick-btn" data-act="stats">İstatistikler</button>' +
        '<button class="quick-btn" data-act="settings">Ayarlar ve yedek</button>' +
      '</div>' +
      (navigator.onLine ? '' : '<div class="hint-box hint-offline"><div class="hint-text"><strong>Çevrimdışı</strong><p>Veriler bu cihazda saklanıyor. İnternet gelince güncelleme denetlenebilir.</p></div></div>') +
      homeHintsHTML() +
      '<div class="lang-switch" role="tablist" aria-label="Dil seçimi">' + tabs + '</div>' +
      dailyWordHTML() +
      '<h2 class="section-title section-title-sm">Soru türü</h2>' +
      '<div class="qtype-row" role="group" aria-label="Soru türü">' + qtypeRow + '</div>' +
      '<div class="mode-row">' +
        '<button class="mode-btn" data-act="exam"><span class="mode-title">Deneme Sınavı</span><span class="mode-sub">' + EXAM_COUNT + ' soru · karışık türler · süreli</span></button>' +
        '<button class="mode-btn" data-act="cards"><span class="mode-title">Kelime Kartları</span><span class="mode-sub">' + CARD_ROUND + ' kart · bil / bilmiyorum</span></button>' +
        (weakCount ? '<button class="mode-btn mode-wide" data-act="weak-run"><span class="mode-title">Zayıf Kelimeleri Çalış</span><span class="mode-sub">' + weakCount + ' kelime · yanlış yaptıkların</span></button>' : '') +
        (weakCount ? '<button class="mode-btn mode-wide" data-act="weak-cards-all"><span class="mode-title">Zayıf Kelimeleri Kart Olarak Çalış</span><span class="mode-sub">' + weakCount + ' kelime · yanlış yaptıkların</span></button>' : '') +
        (favCount ? '<button class="mode-btn mode-wide" data-act="fav-run-all"><span class="mode-title">Favori Kelimeleri Çalış</span><span class="mode-sub">' + favCount + ' kelime · favorilerin</span></button>' : '') +
        (favCount ? '<button class="mode-btn mode-wide" data-act="fav-cards-all"><span class="mode-title">Favori Kelimeleri Kart Olarak Çalış</span><span class="mode-sub">' + favCount + ' kelime · favorilerin</span></button>' : '') +
        (strongCount ? '<button class="mode-btn mode-wide" data-act="strong-run"><span class="mode-title">Güçlü Kelimeleri Çalış</span><span class="mode-sub">' + strongCount + ' kelime · en çok doğru bildiklerin</span></button>' : '') +
        (strongCount ? '<button class="mode-btn mode-wide" data-act="strong-cards-all"><span class="mode-title">Güçlü Kelimeleri Kart Olarak Çalış</span><span class="mode-sub">' + strongCount + ' kelime · en çok doğru bildiklerin</span></button>' : '') +
      '</div>' +
      '<button class="mix-btn" data-act="mix" data-level="' + lvls[0].id + '">' +
        '<span><span class="mix-title">Karma Çalış</span><span class="mix-sub">' + LANGS[lang].label + ' · tüm seviyelerden ' + ROUND_MIX + ' soru · ' + QTYPES[qtype].label + '</span></span>' +
        '<span class="mix-arrow" aria-hidden="true">→</span>' +
      '</button>' +
      (dueItems.length ? '<div class="panel"><h3 class="panel-title">Bugün çalışılacaklar (' + dueItems.length + ')</h3><p class="panel-desc">Tekrar zamanı gelen kelimeler.</p><ul class="stat-word-list">' + dueItems.slice(0, 5).map(function (x) { return '<li class="stat-word"><span class="stat-word-main"><span class="w-word" lang="' + levelById(x.levelId).lang + '">' + formatWord(x.e) + '</span><span class="w-tr">' + esc(x.e.tr) + '</span></span><span class="pos-chip">' + esc(levelById(x.levelId).code) + '</span></li>'; }).join('') + '</ul><button class="btn btn-primary run-btn" data-act="today-run">Bugünü çalış</button><button class="btn btn-ghost run-btn" data-act="due-cards">Bugünü kart olarak çalış</button></div>' : '') +
      (lastGrammarTopic ? '<div class="panel"><h3 class="panel-title">Gramerde devam et</h3><p class="panel-desc">' + esc(lastGrammarTopic.title) + ((db.extra && db.extra.grammar && db.extra.grammar.bestTime) ? ' · en iyi süre ' + db.extra.grammar.bestTime + ' sn' : '') + ((db.extra && db.extra.grammar && db.extra.grammar.lastTotal) ? ' · son: ' + (db.extra.grammar.lastScore || 0) + '/' + db.extra.grammar.lastTotal : '') + (lastGrammarAt && !isNaN(Date.parse(lastGrammarAt)) ? ' · ' + new Date(lastGrammarAt).toLocaleDateString('tr-TR') : '') + '</p><button class="btn btn-primary run-btn" data-act="grammar-continue">Devam et</button></div>' : '') +
      (lastClozeLevel ? '<div class="panel"><h3 class="panel-title">Boşluk doldurmada devam et</h3><p class="panel-desc">Son seviye: ' + esc(lastClozeLevel === 'all' ? 'Tümü' : lastClozeLevel) + ((db.extra && db.extra.cloze && db.extra.cloze.bestTime) ? ' · en iyi süre ' + db.extra.cloze.bestTime + ' sn' : '') + (((db.extra && db.extra.cloze && db.extra.cloze.bestByLevel && db.extra.cloze.bestByLevel[lastClozeLevel] && db.extra.cloze.bestByLevel[lastClozeLevel] !== (db.extra.cloze.bestTime || 0)) ? ' · seviye en iyi ' + db.extra.cloze.bestByLevel[lastClozeLevel] + ' sn' : '')) + ((db.extra && db.extra.cloze && db.extra.cloze.lastTotal) ? ' · son: ' + (db.extra.cloze.lastScore || 0) + '/' + db.extra.cloze.lastTotal : '') + (lastClozeAt && !isNaN(Date.parse(lastClozeAt)) ? ' · ' + new Date(lastClozeAt).toLocaleDateString('tr-TR') : '') + '</p><button class="btn btn-primary run-btn" data-act="cloze-continue">Devam et</button></div>' : '') +
      (lastSpeakingTopic ? '<div class="panel"><h3 class="panel-title">Speakingde devam et</h3><p class="panel-desc">' + esc(lastSpeakingTopic.topic) + ((db.extra && db.extra.speaking && db.extra.speaking.scored) ? ' · ' + db.extra.speaking.scored + ' değerlendirme' : '') + (lastSpeakingEval && lastSpeakingEval.result ? ' · son: ' + esc(String(lastSpeakingEval.result).slice(0, 60)) : '') + (lastSpeakingEval && lastSpeakingEval.at && !isNaN(Date.parse(lastSpeakingEval.at)) ? ' · ' + new Date(lastSpeakingEval.at).toLocaleDateString('tr-TR') : '') + '</p><button class="btn btn-primary run-btn" data-act="speaking-continue">Devam et</button></div>' : '') +
      (lastQuiz ? '<div class="panel"><h3 class="panel-title">Testte devam et</h3><p class="panel-desc">' + esc(lastQuiz.title || 'Son test') + ' · ' + (lastQuiz.correct || 0) + ' / ' + (lastQuiz.total || 0) + (lastQuiz.exam && lastQuiz.elapsed ? ' · ' + lastQuiz.elapsed + ' sn' : '') + (lastQuiz.at && !isNaN(Date.parse(lastQuiz.at)) ? ' · ' + new Date(lastQuiz.at).toLocaleDateString('tr-TR') : '') + '</p><button class="btn btn-primary run-btn" data-act="quiz-continue">Yeni tur</button></div>' : '') +
      '<h2 class="section-title">Seviyeler</h2>' +
      '<div class="level-list">' + lvls.map(levelCardHTML).join('') + '</div>' +
      '<p class="foot-note">Bir kelimeyi aralıklı tekrarda 3 kez doğru bilince (3. kutuya ulaşınca) “öğrenildi” sayılır. Yanlış bilinenler tekrar listesine eklenir. İlerlemen yalnızca bu cihazda saklanır.</p>' +
    '</section>';
  }

