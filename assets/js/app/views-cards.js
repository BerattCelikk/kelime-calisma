/* Kelime — kelime kartları görünümü (assets/js/app/views-cards.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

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
            return '<li class="wrong-item"><span class="wrong-w" lang="' + lg + '">' + formatWord({ w: x.w, py: x.py, rom: x.rom }) + '</span><span class="wrong-tr">' + esc(x.tr) + '</span></li>';
          }).join('') + '</ul></div>'
        : '<p class="result-perfect">Bilmediğin kart yok.</p>';
      return '<section class="view" data-view="cards">' +
        '<article class="result">' +
          '<div class="ring" style="--p:' + pct + '" role="img" aria-label="Bilinen kart yüzdesi: ' + pct + '">' +
            '<div class="ring-inner"><div><div class="ring-num">%' + pct + '</div><div class="ring-lab">' + c.known + '/' + total + ' kart</div></div></div>' +
          '</div>' +
          '<h2 class="result-title">' + title + '</h2>' +
          '<p class="result-sub">' + esc(LANGS[c.lang].label) + ' · Kelime kartları · ' + total + ' kart</p>' +
          ((db.daily.count || 0) >= getGoal() ? '<p class="result-goal">Günlük hedef tamamlandı ✓ · ' + (db.daily.count || 0) + ' / ' + getGoal() + '</p>' : '') +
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
    var pct = Math.round(((c.idx + 1) / c.items.length) * 100);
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
          (function(){ var st=lstate(it.levelId); var isFav=!!(st.fav&&st.fav[e.w]); return '<button class="w-star' + (isFav?' is-on':'') + '" data-act="fav" data-level="' + esc(it.levelId) + '" data-w="' + esc(e.w) + '" aria-pressed="' + isFav + '">' + (isFav?'★':'☆') + '</button>'; })() +
        '</div>' +
        (c.revealed
          ? '<div class="flash-answer"><span class="flash-lab">Türkçe anlamı</span><p class="flash-tr">' + esc(e.tr) + '</p>' +
            (e.ex ? '<p class="flash-ex" lang="' + lv.lang + '">' + esc(e.ex) + '</p>' +
              (CAN_SPEAK ? '<button class="q-speak-btn" type="button" data-act="speak-en" data-text="' + esc(e.ex) + '" data-lang="' + lv.lang + '" aria-label="Örnek cümleyi dinle">' + ICON_SPEAK + '</button>' : '') : '') +
            (e.exTr ? '<p class="flash-ex-tr">' + esc(e.exTr) + '</p>' : '') + '</div>'
          : '<p class="q-hint flash-hint">Anlamını hatırlamaya çalış, sonra cevabı gör.</p>') +
      '</article>' +
      '<div class="btn-row">' +
        (!c.revealed
          ? '<button class="btn btn-primary" data-act="card-show">Cevabı Göster</button>'
          : '<button class="btn btn-primary" data-act="card-yes">Biliyorum</button>' +
            '<button class="btn btn-ghost" data-act="card-no">Bilmiyorum</button>' +
            '<button class="btn btn-ghost" data-act="card-postpone">Ertele</button>' +
            '<button class="btn btn-ghost" data-act="card-never">Bir daha gösterme</button>') +
      '</div>' +
    '</section>';
  }

  function answerCard(ok) {
    var c = state.cards;
    if (!c || c.done || !c.revealed) return;
    var it = c.items[c.idx];
    applySRS(it.levelId, it.e, ok, c.wrong);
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

