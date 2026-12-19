/* Kelime — kelime listesi ve istatistik görünümleri (assets/js/app/views-list-stats.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

  /* ---------- HTML: Kelime listesi ---------- */
  function listFiltered(lv) {
    var st = db.levels[lv.id] || { known: {}, wrong: {}, srs: {}, fav: {} };
    var q = foldTr(state.query.trim());
    var f = state.listFilter;
    var arr = data(lv.id).filter(function (e) {
      if (q && foldTr(e.w).indexOf(q) === -1 && foldTr(e.tr).indexOf(q) === -1 && foldTr(e.ex || '').indexOf(q) === -1 && foldTr(e.exTr || '').indexOf(q) === -1) return false;
      var isKnown = !!(st.known && st.known[e.w]);
      var isWrong = !!(st.wrong && st.wrong[e.w]);
      var isFav = !!(st.fav && st.fav[e.w]);
      if (f === 'known') return isKnown;
      if (f === 'wrong') return isWrong;
      if (f === 'weak') { var ws = st.srs && st.srs[e.w]; return !isKnown && !!(ws && (ws.bad || 0) >= 1); }
      if (f === 'due') return isDue(e, st);
      if (f === 'fav') return isFav;
      if (f === 'learning') return isLearning(e, st);
      if (f === 'new') return !isKnown && !isWrong && !(st.srs && st.srs[e.w]);
      return true;
    });
    var sort = state.listSort || 'default';
    if (sort === 'alpha') {
      arr.sort(function (a, b) { return String(a.w).localeCompare(String(b.w), 'tr'); });
    } else if (sort === 'alpha-tr') {
      arr.sort(function (a, b) { return String(a.tr).localeCompare(String(b.tr), 'tr'); });
    } else if (sort === 'hard') {
      arr.sort(function (a, b) {
        var sa = (st.srs && st.srs[a.w]) || {};
        var sb = (st.srs && st.srs[b.w]) || {};
        return (sb.bad || 0) - (sa.bad || 0);
      });
    } else if (sort === 'easy') {
      arr.sort(function (a, b) {
        var sa = (st.srs && st.srs[a.w]) || {};
        var sb = (st.srs && st.srs[b.w]) || {};
        if ((sa.box || 0) !== (sb.box || 0)) return (sb.box || 0) - (sa.box || 0);
        return (sa.bad || 0) - (sb.bad || 0);
      });
    } else if (sort === 'strong') {
      arr.sort(function (a, b) {
        var sa = (st.srs && st.srs[a.w]) || {};
        var sb = (st.srs && st.srs[b.w]) || {};
        if ((sb.ok || 0) !== (sa.ok || 0)) return (sb.ok || 0) - (sa.ok || 0);
        return (sa.bad || 0) - (sb.bad || 0);
      });
    } else if (sort === 'practiced') {
      arr.sort(function (a, b) {
        var sa = (st.srs && st.srs[a.w]) || {};
        var sb = (st.srs && st.srs[b.w]) || {};
        var ta = (sa.ok || 0) + (sa.bad || 0);
        var tb = (sb.ok || 0) + (sb.bad || 0);
        if (tb !== ta) return tb - ta;
        return (sb.bad || 0) - (sa.bad || 0);
      });
    } else if (sort === 'least-practiced') {
      arr.sort(function (a, b) {
        var sa = (st.srs && st.srs[a.w]) || {};
        var sb = (st.srs && st.srs[b.w]) || {};
        var ta = (sa.ok || 0) + (sa.bad || 0);
        var tb = (sb.ok || 0) + (sb.bad || 0);
        if (ta !== tb) return ta - tb;
        return (sa.bad || 0) - (sb.bad || 0);
      });
    } else if (sort === 'least-correct') {
      arr.sort(function (a, b) {
        var sa = (st.srs && st.srs[a.w]) || {};
        var sb = (st.srs && st.srs[b.w]) || {};
        var oa = sa.ok || 0, ob = sb.ok || 0;
        if (oa !== ob) return oa - ob;
        return (sb.bad || 0) - (sa.bad || 0);
      });
    } else if (sort === 'lowest-box') {
      arr.sort(function (a, b) {
        var sa = (st.srs && st.srs[a.w]) || {};
        var sb = (st.srs && st.srs[b.w]) || {};
        if ((sa.box || 0) !== (sb.box || 0)) return (sa.box || 0) - (sb.box || 0);
        return (sb.bad || 0) - (sa.bad || 0);
      });
    } else if (sort === 'highest-box') {
      arr.sort(function (a, b) {
        var sa = (st.srs && st.srs[a.w]) || {};
        var sb = (st.srs && st.srs[b.w]) || {};
        if ((sa.box || 0) !== (sb.box || 0)) return (sb.box || 0) - (sa.box || 0);
        return (sa.bad || 0) - (sb.bad || 0);
      });
    } else if (sort === 'recent') {
      arr.sort(function (a, b) {
        var sa = (st.srs && st.srs[a.w]) || {};
        var sb = (st.srs && st.srs[b.w]) || {};
        var la = sa.lastSeen || '', lb = sb.lastSeen || '';
        if (la !== lb) return lb > la ? 1 : -1;
        return (sb.bad || 0) - (sa.bad || 0);
      });
    } else if (sort === 'oldest-practiced') {
      arr.sort(function (a, b) {
        var sa = (st.srs && st.srs[a.w]) || {};
        var sb = (st.srs && st.srs[b.w]) || {};
        var la = sa.lastSeen || '', lb = sb.lastSeen || '';
        if (la !== lb) return la > lb ? 1 : -1;
        return (sb.bad || 0) - (sa.bad || 0);
      });
    } else if (sort === 'longest') {
      arr.sort(function (a, b) { return String(b.w).length - String(a.w).length || String(a.w).localeCompare(String(b.w), 'tr'); });
    } else if (sort === 'shortest') {
      arr.sort(function (a, b) { return String(a.w).length - String(b.w).length || String(a.w).localeCompare(String(b.w), 'tr'); });
    } else if (sort === 'fav-first') {
      arr.sort(function (a, b) {
        var fa = !!(st.fav && st.fav[a.w]);
        var fb = !!(st.fav && st.fav[b.w]);
        if (fa !== fb) return fb ? 1 : -1;
        return 0;
      });
    } else if (sort === 'least-wrong') {
      arr.sort(function (a, b) {
        var sa = (st.srs && st.srs[a.w]) || {};
        var sb = (st.srs && st.srs[b.w]) || {};
        if ((sa.bad || 0) !== (sb.bad || 0)) return (sa.bad || 0) - (sb.bad || 0);
        return (sb.ok || 0) - (sa.ok || 0);
      });
    }
    return arr;
  }

  function listFilterCount(lv, filterId) {
    var st = db.levels[lv.id] || { known: {}, wrong: {}, srs: {}, fav: {} };
    var q = foldTr(state.query.trim());
    var n = 0;
    data(lv.id).forEach(function (e) {
      if (q && foldTr(e.w).indexOf(q) === -1 && foldTr(e.tr).indexOf(q) === -1 && foldTr(e.ex || '').indexOf(q) === -1 && foldTr(e.exTr || '').indexOf(q) === -1) return;
      var isKnown = !!(st.known && st.known[e.w]);
      var isWrong = !!(st.wrong && st.wrong[e.w]);
      var isFav = !!(st.fav && st.fav[e.w]);
      var ok = true;
      if (filterId === 'known') ok = isKnown;
      else if (filterId === 'wrong') ok = isWrong;
      else if (filterId === 'weak') { var wss = st.srs && st.srs[e.w]; ok = !isKnown && !!(wss && (wss.bad || 0) >= 1); }
      else if (filterId === 'due') ok = isDue(e, st);
      else if (filterId === 'fav') ok = isFav;
      else if (filterId === 'learning') ok = isLearning(e, st);
      else if (filterId === 'new') ok = !isKnown && !isWrong && !(st.srs && st.srs[e.w]);
      if (ok) n++;
    });
    return n;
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

  function listItemsHTML(lv) {
    var st = db.levels[lv.id] || { known: {}, wrong: {}, srs: {}, fav: {} };
    var arr = listFiltered(lv);
    if (!arr.length) return '<li class="empty">Sonuç bulunamadı.</li>';
    var shown = arr.slice(0, state.listLimit);
    return shown.map(function (e) {
      var cls = (st.known && st.known[e.w]) ? ' is-known' : (st.wrong && st.wrong[e.w]) ? ' is-wrong' : isLearning(e, st) ? ' is-learning' : '';
      var isFav = !!(st.fav && st.fav[e.w]);
      var checked = !!state.listSelected[e.w];
      return '<li class="w-item' + (checked ? ' is-selected' : '') + '">' +
        '<input type="checkbox" class="list-check" data-act="list-select" data-w="' + esc(e.w) + '"' + (checked ? ' checked' : '') + ' aria-label="' + esc(e.w + ' seç') + '">' +
        '<button class="w-row' + cls + '" data-act="speak" data-w="' + esc(e.w) + '" data-lang="' + lv.lang + '" aria-label="' + esc(e.w + ' — ' + e.tr + '. Telaffuzu dinle.') + '">' +
          '<span class="w-dot" aria-hidden="true"></span>' +
          '<span class="w-main">' +
            '<span class="w-top"><span class="w-word" lang="' + lv.lang + '">' + highlightText(formatWord(e), state.query) + '</span>' + posHTML(e) + '</span>' +
            '<span class="w-tr">' + highlightText(e.tr, state.query) + '</span>' +
            (e.ex ? '<span class="w-ex" lang="' + lv.lang + '">' + esc(e.ex) + '</span>' : '') +
            (e.exTr ? '<span class="w-ex-tr">' + esc(e.exTr) + '</span>' : '') +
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
        '<button class="print-btn" data-act="level-cards" data-level="' + lv.id + '" aria-label="Seviyeyi kart olarak çalış">Kartlar</button>' +
      '</header>' +
      '<h1 class="print-title">Kelime · ' + esc(LANGS[lv.lang].label) + ' ' + esc(lv.code) + '</h1>' +
      '<input id="list-search" class="list-search" type="search" placeholder="Kelime veya anlam ara..." autocomplete="off" spellcheck="false" aria-label="Kelime ara" value="' + esc(state.query) + '">' +
      '<div class="qtype-row list-filter" role="group" aria-label="Kelime durumuna göre filtrele">' +
        LIST_FILTERS.map(function (fl) {
          return '<button class="qtype-chip' + (state.listFilter === fl.id ? ' is-on' : '') + '" aria-pressed="' + (state.listFilter === fl.id) + '" data-act="filter" data-filter="' + fl.id + '">' + fl.label + ' (' + listFilterCount(lv, fl.id) + ')</button>';
        }).join('') +
      '</div>' +
      '<details class="qtype-row list-sort"><summary class="sort-summary">Sıralama' + (state.listSort && state.listSort !== 'default' ? ' · ' + ({'alpha':'Alfabetik (kelime)','alpha-tr':'Alfabetik (anlam)','hard':'En zorlar','easy':'En kolaylar','strong':'En çok doğru','practiced':'En çok çalışılan','least-practiced':'En az çalışılan','least-correct':'En az doğru','lowest-box':'En düşük kutu','highest-box':'En yüksek kutu','recent':'En son çalışılan','oldest-practiced':'En uzun süredir çalışılmayan','longest':'En uzun kelimeler','shortest':'En kısa kelimeler','least-wrong':'En az yanlış','fav-first':'Favoriler önce'}[state.listSort] || 'Varsayılan') : '') + '</summary>' +
        [{id:'default',label:'Varsayılan'},{id:'alpha',label:'Alfabetik (kelime)'},{id:'alpha-tr',label:'Alfabetik (anlam)'},{id:'hard',label:'En zorlar'},{id:'easy',label:'En kolaylar'},{id:'strong',label:'En çok doğru'},{id:'practiced',label:'En çok çalışılan'},{id:'least-practiced',label:'En az çalışılan'},{id:'least-correct',label:'En az doğru'},{id:'lowest-box',label:'En düşük kutu'},{id:'highest-box',label:'En yüksek kutu'},{id:'recent',label:'En son çalışılan'},{id:'oldest-practiced',label:'En uzun süredir çalışılmayan'},{id:'longest',label:'En uzun kelimeler'},{id:'shortest',label:'En kısa kelimeler'},{id:'least-wrong',label:'En az yanlış'},{id:'fav-first',label:'Favoriler önce'}].map(function (s) {
          return '<button class="qtype-chip' + (state.listSort === s.id ? ' is-on' : '') + '" type="button" aria-pressed="' + (state.listSort === s.id) + '" data-act="list-sort" data-sort="' + s.id + '">' + s.label + '</button>';
        }).join('') +
      '</details>' +
      (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-run" data-level="' + lv.id + '">Favorileri çalış (' + Math.min(favCount, ROUND) + ')</button>' : '') +
      (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-cards" data-level="' + lv.id + '">Favorileri kart olarak çalış (' + Math.min(favCount, CARD_ROUND) + ')</button>' : '') +
      '<div class="list-bulk">' +
        '<button class="btn btn-ghost run-btn" data-act="list-select-all">Tümünü seç</button>' +
        '<button class="btn btn-ghost run-btn" data-act="list-bulk-fav">Seçililere favori</button>' +
        '<button class="btn btn-ghost run-btn" data-act="list-bulk-known">Seçilileri öğrenildi işaretle</button>' +
        '<button class="btn btn-ghost run-btn" data-act="list-bulk-quiz">Seçilileri test et</button>' +
        '<button class="btn btn-ghost run-btn" data-act="list-bulk-cards">Seçilileri kart olarak çalış</button>' +
        '<button class="btn btn-ghost run-btn" data-act="list-bulk-clear">Seçimi temizle</button>' +
        '<button class="btn btn-ghost run-btn" data-act="list-copy-selected">Seçilileri kopyala</button>' +
        '<button class="btn btn-ghost run-btn" data-act="list-select-invert">Seçimi ters çevir</button>' +
        '<button class="btn btn-ghost run-btn" data-act="list-bulk-unfav">Seçililerden favori kaldır</button>' +
        '<button class="btn btn-ghost run-btn" data-act="list-bulk-unknown">Seçilileri öğrenilmedi işaretle</button>' +
        '<span class="list-bulk-count">Seçili: ' + Object.keys(state.listSelected).length + '</span>' +
      '</div>' +
      (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-clear" data-level="' + lv.id + '">Favorileri temizle</button>' : '') +
      '<ul class="word-list" id="word-list">' + listItemsHTML(lv) + '</ul>' +
      '<div id="list-foot">' + listPagerHTML(lv) + '</div>' +
    '</section>';
  }

  /* ---------- HTML: İstatistikler ---------- */
  function statWordRow(x) {
    var st = db.levels[x.l.id] || { fav: {} };
    var isFav = !!(st.fav && st.fav[x.e.w]);
    return '<li class="stat-word">' +
      '<span class="stat-word-main">' +
        '<span class="w-word" lang="' + x.l.lang + '">' + formatWord(x.e) + '</span>' +
        '<span class="w-tr">' + esc(x.e.tr) + '</span>' +
      '</span>' +
      '<button class="w-star' + (isFav ? ' is-on' : '') + '" data-act="fav" data-level="' + esc(x.l.id) + '" data-w="' + esc(x.e.w) + '" aria-pressed="' + isFav + '">' + (isFav ? '★' : '☆') + '</button>' +
      '<span class="pos-chip">' + esc(x.l.code) + '</span>' +
    '</li>';
  }

  function statsHTML() {
    var lang = state.lang;
    var lvls = langLevels(lang);
    var today = todayStr();
    var total = 0, known = 0, due = 0, okAll = 0, badAll = 0;
    var weak = [], strong = [], practiced = [], leastPracticed = [], lowestBox = [], highestBox = [], leastCorrect = [], mostCorrect = [], recentPracticed = [], oldestPracticed = [], recentWrong = [], longUnpracticed = [], mostWrong = [], recentStrong = [], longUnpracticedKnown = [], mostPracticed = [], leastPracticedKnown = [], recentStrongKnown = [], favWords = [], recentWrongKnown = [], mostWrongKnown = [], favWrong = [], favCorrect = [], recentFav = [], favLeastPracticed = [], favLongUnpracticed = [], favPracticed = [], favLeastCorrect = [], favHighestBox = [], favLeastWrong = [], favLowestBox = [];
    var favCount = 0;

    lvls.forEach(function (l) {
      var arr = data(l.id);
      var st = db.levels[l.id];
      total += arr.length;
      if (!st) return;
      arr.forEach(function (e) {
        var s = st.srs && st.srs[e.w];
        var isKnown = !!(st.known && st.known[e.w]);
        if (isKnown) known++;
                  if (isKnown && s && ((s.ok || 0) + (s.bad || 0)) > 0) longUnpracticedKnown.push({ e: e, l: l, s: s, total: (s.ok || 0) + (s.bad || 0) });
          if (isKnown && s && ((s.ok || 0) + (s.bad || 0)) > 0) leastPracticedKnown.push({ e: e, l: l, s: s, total: (s.ok || 0) + (s.bad || 0) });
        if (isDue(e, st)) due++;
        if (s) {
          okAll += s.ok || 0;
          badAll += s.bad || 0;
        }
        if (!isKnown && s && (s.bad || 0) >= 1) {
          weak.push({ e: e, l: l, s: s });
          recentWrong.push({ e: e, l: l, s: s });
          mostWrong.push({ e: e, l: l, s: s });
        }
                  if (isKnown && s && (s.ok || 0) >= 3) {
            strong.push({ e: e, l: l, s: s });
            recentStrong.push({ e: e, l: l, s: s });
            recentStrongKnown.push({ e: e, l: l, s: s });
          }
        if (s && ((s.ok || 0) + (s.bad || 0)) > 0) {
          practiced.push({ e: e, l: l, s: s, total: (s.ok || 0) + (s.bad || 0) });
          leastPracticed.push({ e: e, l: l, s: s, total: (s.ok || 0) + (s.bad || 0) });
        }
        if (s) {
          lowestBox.push({ e: e, l: l, s: s });
          highestBox.push({ e: e, l: l, s: s });
          if (((s.ok || 0) + (s.bad || 0)) > 0) {
            longUnpracticed.push({ e: e, l: l, s: s, total: (s.ok || 0) + (s.bad || 0) });
            leastCorrect.push({ e: e, l: l, s: s, total: (s.ok || 0) + (s.bad || 0) });
            mostCorrect.push({ e: e, l: l, s: s, total: (s.ok || 0) + (s.bad || 0) });
            recentPracticed.push({ e: e, l: l, s: s, total: (s.ok || 0) + (s.bad || 0) });
            oldestPracticed.push({ e: e, l: l, s: s, total: (s.ok || 0) + (s.bad || 0) });
            mostPracticed.push({ e: e, l: l, s: s, total: (s.ok || 0) + (s.bad || 0) });
            if (isKnown && (s.bad || 0) > 0) recentWrongKnown.push({ e: e, l: l, s: s });
            if (isKnown && (s.bad || 0) > 0) mostWrongKnown.push({ e: e, l: l, s: s });
            if (st && st.fav && st.fav[e.w] && (s.bad || 0) > 0) favWrong.push({ e: e, l: l, s: s });
          }
        }
        if (st && st.fav && st.fav[e.w]) { favCount++; favWords.push({ e: e, l: l, s: s }); favCorrect.push({ e: e, l: l, s: s }); recentFav.push({ e: e, l: l, s: s }); favLeastCorrect.push({ e: e, l: l, s: s, total: s ? ((s.ok || 0) + (s.bad || 0)) : 0 }); favLeastWrong.push({ e: e, l: l, s: s, total: s ? ((s.ok || 0) + (s.bad || 0)) : 0 }); if (s) { favHighestBox.push({ e: e, l: l, s: s }); favLowestBox.push({ e: e, l: l, s: s }); } var favTotal = s ? ((s.ok || 0) + (s.bad || 0)) : 0; if (favTotal > 0) { favPracticed.push({ e: e, l: l, s: s, total: favTotal }); favLeastPracticed.push({ e: e, l: l, s: s, total: favTotal }); favLongUnpracticed.push({ e: e, l: l, s: s, total: favTotal }); } }
      });
    });

    weak.sort(function (a, b) { return (b.s.bad || 0) - (a.s.bad || 0) || (a.s.ok || 0) - (b.s.ok || 0); });
    strong.sort(function (a, b) { return (b.s.ok || 0) - (a.s.ok || 0); });
    practiced.sort(function (a, b) { return b.total - a.total || (b.s.bad || 0) - (a.s.bad || 0); });
    leastPracticed.sort(function (a, b) { return a.total - b.total || (a.s.bad || 0) - (b.s.bad || 0); });
    lowestBox.sort(function (a, b) { return (a.s.box || 0) - (b.s.box || 0) || (b.s.bad || 0) - (a.s.bad || 0); });
    highestBox.sort(function (a, b) { return (b.s.box || 0) - (a.s.box || 0) || (a.s.bad || 0) - (b.s.bad || 0); });
    leastCorrect.sort(function (a, b) { return (a.s.ok || 0) - (b.s.ok || 0) || (b.s.bad || 0) - (a.s.bad || 0) || a.total - b.total; });
    mostCorrect.sort(function (a, b) { return (b.s.ok || 0) - (a.s.ok || 0) || (a.s.bad || 0) - (b.s.bad || 0) || b.total - a.total; });
    recentPracticed.sort(function (a, b) { return (b.s.lastSeen || '').localeCompare(a.s.lastSeen || '') || b.total - a.total; });
    oldestPracticed.sort(function (a, b) { return (a.s.lastSeen || '').localeCompare(b.s.lastSeen || '') || a.total - b.total; });
    recentWrong.sort(function (a, b) { return (b.s.lastSeen || '').localeCompare(a.s.lastSeen || '') || (b.s.bad || 0) - (a.s.bad || 0); });
    mostWrong.sort(function (a, b) { return (b.s.bad || 0) - (a.s.bad || 0) || (a.s.ok || 0) - (b.s.ok || 0); });
    recentStrong.sort(function (a, b) { return (b.s.lastSeen || '').localeCompare(a.s.lastSeen || '') || (b.s.ok || 0) - (a.s.ok || 0); });
    recentStrongKnown.sort(function (a, b) { return (b.s.lastSeen || '').localeCompare(a.s.lastSeen || '') || (b.s.ok || 0) - (a.s.ok || 0); });
    favWords.sort(function (a, b) { var sa = a.s || {}, sb = b.s || {}; return (sb.lastSeen || '').localeCompare(sa.lastSeen || '') || (sb.ok || 0) - (sa.ok || 0); });
    recentWrongKnown.sort(function (a, b) { return (b.s.lastSeen || '').localeCompare(a.s.lastSeen || '') || (b.s.bad || 0) - (a.s.bad || 0); });
    mostWrongKnown.sort(function (a, b) { return (b.s.bad || 0) - (a.s.bad || 0) || (a.s.ok || 0) - (b.s.ok || 0); });
    favWrong.sort(function (a, b) { return (b.s.bad || 0) - (a.s.bad || 0) || (a.s.ok || 0) - (b.s.ok || 0); });
    favCorrect.sort(function (a, b) { var sa = a.s || {}, sb = b.s || {}; return (sb.ok || 0) - (sa.ok || 0) || (sa.bad || 0) - (sb.bad || 0); });
    favLeastCorrect.sort(function (a, b) { return ((a.s && a.s.ok) || 0) - ((b.s && b.s.ok) || 0) || (((b.s && b.s.bad) || 0) - (((a.s && a.s.bad) || 0))) || a.total - b.total; });
    favHighestBox.sort(function (a, b) { return (b.s.box || 0) - (a.s.box || 0) || (a.s.bad || 0) - (b.s.bad || 0); });
    favLeastWrong.sort(function (a, b) { return (((a.s && a.s.bad) || 0) - (((b.s && b.s.bad) || 0))) || ((((b.s && b.s.ok) || 0) - (((a.s && a.s.ok) || 0)))) || a.total - b.total; });
    favLowestBox.sort(function (a, b) { return (a.s.box || 0) - (b.s.box || 0) || (b.s.bad || 0) - (a.s.bad || 0); });
    recentFav.sort(function (a, b) { var sa = a.s || {}, sb = b.s || {}; return (sb.lastSeen || '').localeCompare(sa.lastSeen || '') || (sb.ok || 0) - (sa.ok || 0); });
    favLeastPracticed.sort(function (a, b) { return a.total - b.total || (a.s.bad || 0) - (b.s.bad || 0); });
    favLongUnpracticed.sort(function (a, b) { return (a.s.lastSeen || '').localeCompare(b.s.lastSeen || '') || (a.s.bad || 0) - (b.s.bad || 0); });
    favPracticed.sort(function (a, b) { return b.total - a.total || (b.s.bad || 0) - (a.s.bad || 0); });
    mostPracticed.sort(function (a, b) { return b.total - a.total || (b.s.bad || 0) - (a.s.bad || 0); });
    longUnpracticedKnown.sort(function (a, b) { return (a.s.lastSeen || '').localeCompare(b.s.lastSeen || '') || (a.s.bad || 0) - (b.s.bad || 0); });
    leastPracticedKnown.sort(function (a, b) { return a.total - b.total || (a.s.bad || 0) - (b.s.bad || 0); });
    longUnpracticed.sort(function (a, b) { return (a.s.lastSeen || '').localeCompare(b.s.lastSeen || '') || (b.s.bad || 0) - (a.s.bad || 0); });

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

    var monthDays = [];
    var monthMax = 1;
    for (var mi = 29; mi >= 0; mi--) {
      var mds = addDays(today, -mi);
      var mc = db.days[mds] || 0;
      if (mc > monthMax) monthMax = mc;
      monthDays.push({ ds: mds, c: mc });
    }
    var monthHTML = '<div class="month-chart" role="img" aria-label="Son 30 günün soru sayıları">' +
      monthDays.map(function (d) {
        return '<div class="month-col' + (d.ds === today ? ' is-today' : '') + '">' +
          '<div class="month-bar"><i style="height:' + Math.round((d.c / monthMax) * 100) + '%"></i></div>' +
        '</div>';
      }).join('') +
    '</div>';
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
    var practicedHTML = practiced.length
      ? '<ul class="stat-word-list">' + practiced.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz çalışılan kelime yok.</p>';
    var leastPracticedHTML = leastPracticed.length
      ? '<ul class="stat-word-list">' + leastPracticed.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz çalışılan kelime yok.</p>';
    var lowestBoxHTML = lowestBox.length
      ? '<ul class="stat-word-list">' + lowestBox.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz çalışılan kelime yok.</p>';
    var highestBoxHTML = highestBox.length
      ? '<ul class="stat-word-list">' + highestBox.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz çalışılan kelime yok.</p>';
    var leastCorrectHTML = leastCorrect.length
      ? '<ul class="stat-word-list">' + leastCorrect.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz çalışılan kelime yok.</p>';
    var mostCorrectHTML = mostCorrect.length
      ? '<ul class="stat-word-list">' + mostCorrect.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz çalışılan kelime yok.</p>';
    var recentPracticedHTML = recentPracticed.length
      ? '<ul class="stat-word-list">' + recentPracticed.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz çalışılan kelime yok.</p>';
    var oldestPracticedHTML = oldestPracticed.length
      ? '<ul class="stat-word-list">' + oldestPracticed.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz çalışılan kelime yok.</p>';
    var recentWrongHTML = recentWrong.length
      ? '<ul class="stat-word-list">' + recentWrong.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz yanlış bilinen kelime yok.</p>';
    var longUnpracticedHTML = longUnpracticed.length
      ? '<ul class="stat-word-list">' + longUnpracticed.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz çalışılan kelime yok.</p>';
    var mostWrongHTML = mostWrong.length
      ? '<ul class="stat-word-list">' + mostWrong.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz yanlış bilinen kelime yok.</p>';
    var recentStrongHTML = recentStrong.length
      ? '<ul class="stat-word-list">' + recentStrong.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz öğrenilen kelime yok.</p>';
    var recentStrongKnownHTML = recentStrongKnown.length
      ? '<ul class="stat-word-list">' + recentStrongKnown.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz öğrenilen kelime yok.</p>';
    var longUnpracticedKnownHTML = longUnpracticedKnown.length
      ? '<ul class="stat-word-list">' + longUnpracticedKnown.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz öğrenilen kelime yok.</p>';
    var mostPracticedHTML = mostPracticed.length
      ? '<ul class="stat-word-list">' + mostPracticed.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz çalışılan kelime yok.</p>';
    var leastPracticedKnownHTML = leastPracticedKnown.length
      ? '<ul class="stat-word-list">' + leastPracticedKnown.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz öğrenilen kelime yok.</p>';
    var favWordsHTML = favWords.length
      ? '<ul class="stat-word-list">' + favWords.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz favori kelime yok.</p>';
    var recentWrongKnownHTML = recentWrongKnown.length
      ? '<ul class="stat-word-list">' + recentWrongKnown.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz yanlış bilinen öğrenilmiş kelime yok.</p>';
    var mostWrongKnownHTML = mostWrongKnown.length
      ? '<ul class="stat-word-list">' + mostWrongKnown.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz yanlış bilinen öğrenilmiş kelime yok.</p>';
    var favWrongHTML = favWrong.length
      ? '<ul class="stat-word-list">' + favWrong.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz yanlış bilinen favori kelime yok.</p>';
    var favLeastWrongHTML = favLeastWrong.length
      ? '<ul class="stat-word-list">' + favLeastWrong.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz favori kelime yok.</p>';
    var favCorrectHTML = favCorrect.length
      ? '<ul class="stat-word-list">' + favCorrect.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz favori kelime yok.</p>';
    var favLeastCorrectHTML = favLeastCorrect.length
      ? '<ul class="stat-word-list">' + favLeastCorrect.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz favori kelime yok.</p>';
    var favHighestBoxHTML = favHighestBox.length
      ? '<ul class="stat-word-list">' + favHighestBox.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz favori kelime yok.</p>';
    var favLowestBoxHTML = favLowestBox.length
      ? '<ul class="stat-word-list">' + favLowestBox.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz favori kelime yok.</p>';
    var recentFavHTML = recentFav.length
      ? '<ul class="stat-word-list">' + recentFav.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz favori kelime yok.</p>';
    var favLeastPracticedHTML = favLeastPracticed.length
      ? '<ul class="stat-word-list">' + favLeastPracticed.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz favori kelime yok.</p>';
    var favLongUnpracticedHTML = favLongUnpracticed.length
      ? '<ul class="stat-word-list">' + favLongUnpracticed.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz favori kelime yok.</p>';
    var favPracticedHTML = favPracticed.length
      ? '<ul class="stat-word-list">' + favPracticed.slice(0, 6).map(statWordRow).join('') + '</ul>'
      : '<p class="panel-note">Henüz favori kelime yok.</p>';

    return '<section class="view" data-view="stats">' +
      '<header class="sub-top">' +
        '<button class="back-btn" data-act="home" aria-label="Ana sayfaya dön">' + ICON_BACK + '</button>' +
        '<div class="sub-title"><h2>İstatistikler</h2><p>' + esc(LANGS[lang].label) + ' · günlük hedef ' + getGoal() + ' soru</p></div>' +
      '</header>' +
      '<div class="stat-grid">' +
        '<div class="stat"><div class="stat-num">' + pctKnown + '%</div><div class="stat-lab">Öğrenilen (' + known + ' / ' + total + ')</div></div>' +
        '<div class="stat"><div class="stat-num">' + due + '</div><div class="stat-lab">Bugün tekrar edilecek</div></div>' +
        '<div class="stat"><div class="stat-num">' + (accuracy === null ? '—' : accuracy + '%') + '</div><div class="stat-lab">Doğru cevap oranı</div></div>' +
        '<div class="stat"><div class="stat-num">' + weekTotal + '</div><div class="stat-lab">Son 7 günde soru / kart</div></div>' +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Son 7 gün</h3>' +
        '<p class="panel-desc">Bu hafta ' + goalDays + ' gün hedefe ulaştın.' + (streak.cur > 0 ? ' Şu anki seri: ' + streak.cur + ' gün.' : '') + ' En uzun seri: ' + streak.best + ' gün.</p>' +
        weekHTML +
        '<div class="goal-dots" role="img" aria-label="Hedefe ulaşan günler">' +
          days.map(function (d) { return '<span class="goal-dot' + (d.c >= getGoal() ? ' is-on' : '') + '" title="' + d.ds + ': ' + d.c + '"></span>'; }).join('') +
        '</div>' +
        '<p class="panel-desc panel-desc-2">Son 30 gün</p>' +
        monthHTML +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Zayıf kelimeler</h3>' +
        '<p class="panel-desc">En çok yanlış yapılanlar önce gelir.</p>' +
        weakHTML +
        (weak.length ? '<button class="btn btn-ghost run-btn" data-act="weak-run">Zayıf kelimeleri çalış (' + Math.min(weak.length, ROUND) + ')</button>' : '') +
        (weak.length ? '<button class="btn btn-ghost run-btn" data-act="weak-cards-all">Zayıf kelimeleri kart olarak çalış (' + Math.min(weak.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Güçlü kelimeler</h3>' +
        '<p class="panel-desc">En çok doğru bilinen kelimeler.</p>' +
        strongHTML +
        (strong.length ? '<button class="btn btn-ghost run-btn" data-act="strong-run">Güçlü kelimeleri çalış (' + Math.min(strong.length, ROUND) + ')</button>' : '') +
        (strong.length ? '<button class="btn btn-ghost run-btn" data-act="strong-cards-all">Güçlü kelimeleri kart olarak çalış (' + Math.min(strong.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<details class="panel more-stats"><summary class="panel-title">Daha fazla istatistik</summary>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En çok çalışılan kelimeler</h3>' +
        '<p class="panel-desc">En fazla soru çözülen kelimeler.</p>' +
        practicedHTML +
        (practiced.length ? '<button class="btn btn-ghost run-btn" data-act="most-practiced-run">En çok çalışılan kelimeleri çalış (' + Math.min(practiced.length, ROUND) + ')</button>' : '') +
        (practiced.length ? '<button class="btn btn-ghost run-btn" data-act="most-practiced-cards">En çok çalışılan kelimeleri kart olarak çalış (' + Math.min(practiced.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En az çalışılan kelimeler</h3>' +
        '<p class="panel-desc">En az soru çözülen kelimeler.</p>' +
        leastPracticedHTML +
        (leastPracticed.length ? '<button class="btn btn-ghost run-btn" data-act="least-practiced-run">En az çalışılan kelimeleri çalış (' + Math.min(leastPracticed.length, ROUND) + ')</button>' : '') +
        (leastPracticed.length ? '<button class="btn btn-ghost run-btn" data-act="least-practiced-cards">En az çalışılan kelimeleri kart olarak çalış (' + Math.min(leastPracticed.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En düşük kutu kelimeler</h3>' +
        '<p class="panel-desc">Tekrar kutusu en düşük kelimeler.</p>' +
        lowestBoxHTML +
        (lowestBox.length ? '<button class="btn btn-ghost run-btn" data-act="lowest-box-run">En düşük kutu kelimeleri çalış (' + Math.min(lowestBox.length, ROUND) + ')</button>' : '') +
        (lowestBox.length ? '<button class="btn btn-ghost run-btn" data-act="lowest-box-cards">En düşük kutu kelimeleri kart olarak çalış (' + Math.min(lowestBox.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En yüksek kutu kelimeler</h3>' +
        '<p class="panel-desc">Tekrar kutusu en yüksek kelimeler.</p>' +
        highestBoxHTML +
        (highestBox.length ? '<button class="btn btn-ghost run-btn" data-act="highest-box-run">En yüksek kutu kelimeleri çalış (' + Math.min(highestBox.length, ROUND) + ')</button>' : '') +
        (highestBox.length ? '<button class="btn btn-ghost run-btn" data-act="highest-box-cards">En yüksek kutu kelimeleri kart olarak çalış (' + Math.min(highestBox.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En az doğru kelimeler</h3>' +
        '<p class="panel-desc">Doğru sayısı en düşük kelimeler.</p>' +
        leastCorrectHTML +
        (leastCorrect.length ? '<button class="btn btn-ghost run-btn" data-act="least-correct-run">En az doğru kelimeleri çalış (' + Math.min(leastCorrect.length, ROUND) + ')</button>' : '') +
        (leastCorrect.length ? '<button class="btn btn-ghost run-btn" data-act="least-correct-cards">En az doğru kelimeleri kart olarak çalış (' + Math.min(leastCorrect.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En çok doğru kelimeler</h3>' +
        '<p class="panel-desc">Doğru sayısı en yüksek kelimeler.</p>' +
        mostCorrectHTML +
        (mostCorrect.length ? '<button class="btn btn-ghost run-btn" data-act="most-correct-run">En çok doğru kelimeleri çalış (' + Math.min(mostCorrect.length, ROUND) + ')</button>' : '') +
        (mostCorrect.length ? '<button class="btn btn-ghost run-btn" data-act="most-correct-cards">En çok doğru kelimeleri kart olarak çalış (' + Math.min(mostCorrect.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En son çalışılan kelimeler</h3>' +
        '<p class="panel-desc">Son çalışılma tarihine göre kelimeler.</p>' +
        recentPracticedHTML +
        (recentPracticed.length ? '<button class="btn btn-ghost run-btn" data-act="recent-practiced-run">En son çalışılan kelimeleri çalış (' + Math.min(recentPracticed.length, ROUND) + ')</button>' : '') +
        (recentPracticed.length ? '<button class="btn btn-ghost run-btn" data-act="recent-practiced-cards">En son çalışılan kelimeleri kart olarak çalış (' + Math.min(recentPracticed.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En eski çalışılan kelimeler</h3>' +
        '<p class="panel-desc">En uzun süredir çalışılmayan kelimeler.</p>' +
        oldestPracticedHTML +
        (oldestPracticed.length ? '<button class="btn btn-ghost run-btn" data-act="oldest-practiced-run">En eski çalışılan kelimeleri çalış (' + Math.min(oldestPracticed.length, ROUND) + ')</button>' : '') +
        (oldestPracticed.length ? '<button class="btn btn-ghost run-btn" data-act="oldest-practiced-cards">En eski çalışılan kelimeleri kart olarak çalış (' + Math.min(oldestPracticed.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Son yanlış bilinen kelimeler</h3>' +
        '<p class="panel-desc">Son çalışılma tarihine göre yanlışlar.</p>' +
        recentWrongHTML +
        (recentWrong.length ? '<button class="btn btn-ghost run-btn" data-act="recent-wrong-run">Son yanlışları çalış (' + Math.min(recentWrong.length, ROUND) + ')</button>' : '') +
        (recentWrong.length ? '<button class="btn btn-ghost run-btn" data-act="recent-wrong-cards">Son yanlışları kart olarak çalış (' + Math.min(recentWrong.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Uzun süredir çalışılmayan kelimeler</h3>' +
        '<p class="panel-desc">Öğrenilmemiş ve uzun süredir çalışılmayan kelimeler.</p>' +
        longUnpracticedHTML +
        (longUnpracticed.length ? '<button class="btn btn-ghost run-btn" data-act="long-unpracticed-run">Uzun süredir çalışılmayan kelimeleri çalış (' + Math.min(longUnpracticed.length, ROUND) + ')</button>' : '') +
        (longUnpracticed.length ? '<button class="btn btn-ghost run-btn" data-act="long-unpracticed-cards">Uzun süredir çalışılmayan kelimeleri kart olarak çalış (' + Math.min(longUnpracticed.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En çok yanlış kelimeler</h3>' +
        '<p class="panel-desc">Yanlış sayısı en yüksek kelimeler.</p>' +
        mostWrongHTML +
        (mostWrong.length ? '<button class="btn btn-ghost run-btn" data-act="most-wrong-run">En çok yanlış kelimeleri çalış (' + Math.min(mostWrong.length, ROUND) + ')</button>' : '') +
        (mostWrong.length ? '<button class="btn btn-ghost run-btn" data-act="most-wrong-cards">En çok yanlış kelimeleri kart olarak çalış (' + Math.min(mostWrong.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Son öğrenilen kelimeler</h3>' +
        '<p class="panel-desc">Son çalışılma tarihine göre öğrenilenler.</p>' +
        recentStrongHTML +
        (recentStrong.length ? '<button class="btn btn-ghost run-btn" data-act="recent-strong-run">Son öğrenilen kelimeleri çalış (' + Math.min(recentStrong.length, ROUND) + ')</button>' : '') +
        (recentStrong.length ? '<button class="btn btn-ghost run-btn" data-act="recent-strong-cards">Son öğrenilen kelimeleri kart olarak çalış (' + Math.min(recentStrong.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Son öğrenilen kelimeler (öğrenilmiş)</h3>' +
        '<p class="panel-desc">Öğrenilmiş kelimeler içinde en son çalışılanlar.</p>' +
        recentStrongKnownHTML +
        (recentStrongKnown.length ? '<button class="btn btn-ghost run-btn" data-act="recent-strong-known-run">Son öğrenilen kelimeleri çalış (' + Math.min(recentStrongKnown.length, ROUND) + ')</button>' : '') +
        (recentStrongKnown.length ? '<button class="btn btn-ghost run-btn" data-act="recent-strong-known-cards">Son öğrenilen kelimeleri kart olarak çalış (' + Math.min(recentStrongKnown.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Uzun süredir tekrar edilmeyen öğrenilenler</h3>' +
        '<p class="panel-desc">Öğrenilmiş ama uzun süredir çalışılmayan kelimeler.</p>' +
        longUnpracticedKnownHTML +
        (longUnpracticedKnown.length ? '<button class="btn btn-ghost run-btn" data-act="long-unpracticed-known-run">Uzun süredir tekrar edilmeyen öğrenilenleri çalış (' + Math.min(longUnpracticedKnown.length, ROUND) + ')</button>' : '') +
        (longUnpracticedKnown.length ? '<button class="btn btn-ghost run-btn" data-act="long-unpracticed-known-cards">Uzun süredir tekrar edilmeyen öğrenilenleri kart olarak çalış (' + Math.min(longUnpracticedKnown.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En çok çalışılan kelimeler</h3>' +
        '<p class="panel-desc">Toplam soru sayısı en yüksek kelimeler.</p>' +
        mostPracticedHTML +
        (mostPracticed.length ? '<button class="btn btn-ghost run-btn" data-act="most-practiced-run">En çok çalışılan kelimeleri çalış (' + Math.min(mostPracticed.length, ROUND) + ')</button>' : '') +
        (mostPracticed.length ? '<button class="btn btn-ghost run-btn" data-act="most-practiced-cards">En çok çalışılan kelimeleri kart olarak çalış (' + Math.min(mostPracticed.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En az çalışılan öğrenilen kelimeler</h3>' +
        '<p class="panel-desc">Öğrenilmiş kelimeler içinde en az soru çözülenler.</p>' +
        leastPracticedKnownHTML +
        (leastPracticedKnown.length ? '<button class="btn btn-ghost run-btn" data-act="least-practiced-known-run">En az çalışılan öğrenilenleri çalış (' + Math.min(leastPracticedKnown.length, ROUND) + ')</button>' : '') +
        (leastPracticedKnown.length ? '<button class="btn btn-ghost run-btn" data-act="least-practiced-known-cards">En az çalışılan öğrenilenleri kart olarak çalış (' + Math.min(leastPracticedKnown.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Favori kelimeler</h3>' +
        '<p class="panel-desc">Favori işaretlenen kelimeler.</p>' +
        favWordsHTML +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-run-all">Favori kelimeleri çalış (' + Math.min(favCount, ROUND) + ')</button>' : '') +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-cards-all">Favori kelimeleri kart olarak çalış (' + Math.min(favCount, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Son yanlış bilinen öğrenilmiş kelimeler</h3>' +
        '<p class="panel-desc">Öğrenilmiş kelimeler içinde son yanlışlar.</p>' +
        recentWrongKnownHTML +
        (recentWrongKnown.length ? '<button class="btn btn-ghost run-btn" data-act="recent-wrong-known-run">Son yanlış öğrenilenleri çalış (' + Math.min(recentWrongKnown.length, ROUND) + ')</button>' : '') +
        (recentWrongKnown.length ? '<button class="btn btn-ghost run-btn" data-act="recent-wrong-known-cards">Son yanlış öğrenilenleri kart olarak çalış (' + Math.min(recentWrongKnown.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En çok yanlış öğrenilmiş kelimeler</h3>' +
        '<p class="panel-desc">Öğrenilmiş kelimeler içinde en çok yanlış.</p>' +
        mostWrongKnownHTML +
        (mostWrongKnown.length ? '<button class="btn btn-ghost run-btn" data-act="most-wrong-known-run">En çok yanlış öğrenilenleri çalış (' + Math.min(mostWrongKnown.length, ROUND) + ')</button>' : '') +
        (mostWrongKnown.length ? '<button class="btn btn-ghost run-btn" data-act="most-wrong-known-cards">En çok yanlış öğrenilenleri kart olarak çalış (' + Math.min(mostWrongKnown.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En çok yanlış favori kelimeler</h3>' +
        '<p class="panel-desc">Favori kelimeler içinde en çok yanlış.</p>' +
        favWrongHTML +
        (favWrong.length ? '<button class="btn btn-ghost run-btn" data-act="fav-wrong-run">En çok yanlış favorileri çalış (' + Math.min(favWrong.length, ROUND) + ')</button>' : '') +
        (favWrong.length ? '<button class="btn btn-ghost run-btn" data-act="fav-wrong-cards">En çok yanlış favorileri kart olarak çalış (' + Math.min(favWrong.length, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En az yanlış favori kelimeler</h3>' +
        '<p class="panel-desc">Favori kelimeler içinde yanlış sayısı en düşük olanlar.</p>' +
        favLeastWrongHTML +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-run-all">Favori kelimeleri çalış (' + Math.min(favCount, ROUND) + ')</button>' : '') +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-cards-all">Favori kelimeleri kart olarak çalış (' + Math.min(favCount, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En çok doğru favori kelimeler</h3>' +
        '<p class="panel-desc">Favori kelimeler içinde en çok doğru.</p>' +
        favCorrectHTML +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-run-all">Favori kelimeleri çalış (' + Math.min(favCount, ROUND) + ')</button>' : '') +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-cards-all">Favori kelimeleri kart olarak çalış (' + Math.min(favCount, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En az doğru favori kelimeler</h3>' +
        '<p class="panel-desc">Favori kelimeler içinde doğru sayısı en düşük olanlar.</p>' +
        favLeastCorrectHTML +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-run-all">Favori kelimeleri çalış (' + Math.min(favCount, ROUND) + ')</button>' : '') +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-cards-all">Favori kelimeleri kart olarak çalış (' + Math.min(favCount, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En yüksek kutu favori kelimeler</h3>' +
        '<p class="panel-desc">Favori kelimeler içinde tekrar kutusu en yüksek olanlar.</p>' +
        favHighestBoxHTML +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-run-all">Favori kelimeleri çalış (' + Math.min(favCount, ROUND) + ')</button>' : '') +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-cards-all">Favori kelimeleri kart olarak çalış (' + Math.min(favCount, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En düşük kutu favori kelimeler</h3>' +
        '<p class="panel-desc">Favori kelimeler içinde tekrar kutusu en düşük olanlar.</p>' +
        favLowestBoxHTML +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-run-all">Favori kelimeleri çalış (' + Math.min(favCount, ROUND) + ')</button>' : '') +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-cards-all">Favori kelimeleri kart olarak çalış (' + Math.min(favCount, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Son çalışılan favori kelimeler</h3>' +
        '<p class="panel-desc">Favori kelimeler içinde en son çalışılanlar.</p>' +
        recentFavHTML +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-run-all">Favori kelimeleri çalış (' + Math.min(favCount, ROUND) + ')</button>' : '') +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-cards-all">Favori kelimeleri kart olarak çalış (' + Math.min(favCount, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En az çalışılan favori kelimeler</h3>' +
        '<p class="panel-desc">Favori kelimeler içinde en az soru çözülenler.</p>' +
        favLeastPracticedHTML +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-run-all">Favori kelimeleri çalış (' + Math.min(favCount, ROUND) + ')</button>' : '') +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-cards-all">Favori kelimeleri kart olarak çalış (' + Math.min(favCount, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Uzun süredir tekrar edilmeyen favoriler</h3>' +
        '<p class="panel-desc">Favori kelimeler içinde uzun süredir çalışılmayanlar.</p>' +
        favLongUnpracticedHTML +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-run-all">Favori kelimeleri çalış (' + Math.min(favCount, ROUND) + ')</button>' : '') +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-cards-all">Favori kelimeleri kart olarak çalış (' + Math.min(favCount, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">En çok çalışılan favori kelimeler</h3>' +
        '<p class="panel-desc">Favori kelimeler içinde en fazla soru çözülenler.</p>' +
        favPracticedHTML +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-run-all">Favori kelimeleri çalış (' + Math.min(favCount, ROUND) + ')</button>' : '') +
        (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-cards-all">Favori kelimeleri kart olarak çalış (' + Math.min(favCount, CARD_ROUND) + ')</button>' : '') +
      '</div>' +
      '</details>' +
      extraStatsHTML() +
    '</section>';
  }

