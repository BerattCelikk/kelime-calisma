/* Kelime — test ve sonuç görünümleri (assets/js/app/views-quiz.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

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
    var pct = Math.round(((qz.idx + 1) / qz.qs.length) * 100);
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
    } else if (qt === 'writeRev') {
      prompt = '<div class="q-word-row">' +
          '<h2 class="q-word q-word-tr">' + esc(q.tr) + '</h2>' +
        '</div>' +
        '<p class="q-hint">' + esc(LANGS[lv.lang].label) + ' karşılığını yaz</p>';
      body = '<div class="write-row">' +
        '<input id="write-input" class="write-input" type="text" lang="' + lv.lang + '" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Kelimeyi yaz..." aria-label="' + esc(LANGS[lv.lang].label) + ' kelimeyi yaz">' +
        '<button class="btn btn-primary write-btn" data-act="check">Kontrol Et</button>' +
      '</div>';
    } else if (qt === 'listen') {
      prompt = '<div class="listen-box">' +
          '<button class="listen-btn" data-act="speak-q" aria-label="Kelimeyi tekrar dinle">' + ICON_SPEAK + '</button>' +
          '<span class="listen-lab">' + (speechUnlocked ? 'Kelimeyi tekrar dinle' : 'Dinlemek için dokun') + '</span>' +
        '</div>' +
        '<p class="q-hint">Duyduğun kelimenin Türkçe anlamını seç</p>';
      body = '<div class="options" role="group" aria-label="Seçenekler">' +
        q.opts.map(function (o, i) { return optionHTML(o, i); }).join('') + '</div>';
    } else if (qt === 'dictate') {
      prompt = '<div class="listen-box">' +
          '<button class="listen-btn" data-act="speak-q" aria-label="Kelimeyi tekrar dinle">' + ICON_SPEAK + '</button>' +
          '<span class="listen-lab">' + (speechUnlocked ? 'Kelimeyi tekrar dinle' : 'Dinlemek için dokun') + '</span>' +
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
          (q.retry ? '<span class="pos-chip retry-chip">Tekrar</span>' : '') +
        '</div>' +
        prompt + body +
        (core.isTypedQtype(qt) ? '<button class="skip-btn" data-act="hint">İpucu</button>' : '') +
        '<button class="skip-btn" data-act="fav-q">' + (function(){ var st=lstate(q.levelId); return (st.fav && st.fav[q.w]) ? '★ Favori' : '☆ Favori'; })() + '</button>' +
        '<button class="skip-btn" data-act="skip">Bilmiyorum, cevabı göster</button>' +
        (qz.hint ? '<p class="panel-note">İpucu: ' + esc(String(q.w || q.tr || '').charAt(0).toUpperCase()) + '… · ' + String(q.w || q.tr || '').length + ' karakter</p>' : '') +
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
          var st = lstate(x.levelId);
          var isFav = !!(st.fav && st.fav[x.w]);
          return '<li class="wrong-item"><span class="wrong-w" lang="' + lg + '">' + formatWord({ w: x.w, py: x.py, rom: x.rom }) + '</span><span class="wrong-tr">' + esc(x.tr) + '</span>' +
            '<button class="w-star' + (isFav ? ' is-on' : '') + '" data-act="fav" data-level="' + esc(x.levelId) + '" data-w="' + esc(x.w) + '" aria-pressed="' + isFav + '">' + (isFav ? '★' : '☆') + '</button></li>';
        }).join('') +
        '</ul></div>';
    } else if (correct < total) {
      wrongHTML = '<p class="result-perfect">Yanlışlarını tur içinde tekrar ederek düzelttin ✓</p>';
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

