/* Kelime — güncelleme paneli ve speaking görünümü (assets/js/app/views-speaking.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

  /* ---------- Render ---------- */
  var app = document.getElementById('app');

  function findSpeakingTopic(id) {
    var topics = contentTopics('speaking');
    for (var i = 0; i < topics.length; i++) if (topics[i].id === id) return topics[i];
    return null;
  }

  function speakingFav() {
    if (!db.extra || typeof db.extra !== 'object') db.extra = core.freshDB(todayStr()).extra;
    if (!db.extra.speaking || typeof db.extra.speaking !== 'object') db.extra.speaking = { scored: 0, history: [], fav: {}, lastTopic: '' };
    if (!db.extra.speaking.fav || typeof db.extra.speaking.fav !== 'object') db.extra.speaking.fav = {};
    return db.extra.speaking.fav;
  }

  function updateTimerLabel() {
    var qz = state.quiz;
    if (!qz || !qz.exam) return;
    var el = document.getElementById('quiz-timer');
    if (el) el.textContent = fmtTime((Date.now() - qz.startedAt) / 1000);
  }

  var speechRec = null;
  var swRegistration = null;
  var pendingUpdateWorker = null;

  function updatePanelHTML() {
    var ready = !!pendingUpdateWorker;
    return '<div class="panel" id="update-panel">' +
      '<h3 class="panel-title">Güncelleme</h3>' +
      (ready
        ? '<p class="panel-desc">Yeni sürüm hazır. “Güncelle”ye dokununca uygulama yenilenir.</p>' +
          '<button class="btn btn-primary" type="button" data-act="apply-update">Güncelle</button>'
        : '<p class="panel-desc">Uygulama güncel. Yeni bir sürüm yayınlandıysa buradan denetleyip güncelleyebilirsin.</p>' +
          '<button class="btn btn-ghost" type="button" data-act="check-update">Güncellemeyi denetle</button>') +
    '</div>';
  }

  function refreshUpdatePanel() {
    var old = document.getElementById('update-panel');
    if (old) old.outerHTML = updatePanelHTML();
  }

  function applyUpdate() {
    var worker = pendingUpdateWorker;
    if (!worker) { location.reload(); return; }
    try { worker.postMessage({ type: 'SKIP_WAITING' }); } catch (e) { location.reload(); }
  }

  function checkForUpdate() {
    if (!swRegistration) { window.alert('Bu tarayıcı güncelleme denetimini desteklemiyor.'); return; }
    swRegistration.update().then(function () {
      if (swRegistration.waiting) showUpdateBanner(swRegistration.waiting);
      else if (!swRegistration.installing) window.alert('Uygulama güncel.');
    }).catch(function () {
      window.alert('Güncelleme denetlenemedi. İnternet bağlantını kontrol et.');
    });
  }

  function toggleSpeakingMic() {
    var sp = state.speaking;
    if (!SPEECH_REC) { sp.result = 'Bu tarayıcı sesle yazmayı desteklemiyor.'; render(); return; }
    if (speechRec) {
      try { speechRec.onresult = null; speechRec.onerror = null; speechRec.onend = null; speechRec.stop(); } catch (e) { /* yok say */ }
      speechRec = null;
      sp.listening = false;
      render();
      return;
    }
    try {
      var rec = new SPEECH_REC();
      rec.lang = (LANGS[contentLang('speaking')] || LANGS.en).speech;
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.continuous = false;
      speechRec = rec;
      sp.listening = true;
      sp.result = '';
      rec.onresult = function (ev) {
        var txt = '';
        for (var i = ev.resultIndex || 0; i < ev.results.length; i++) txt += ev.results[i][0].transcript;
        txt = txt.trim();
        if (txt) sp.text = (sp.text ? sp.text.replace(/\s+$/, '') + ' ' : '') + txt;
        speechRec = null;
        sp.listening = false;
        render();
        if (txt) scoreSpeaking();
      };
      rec.onerror = function (ev) {
        speechRec = null;
        sp.listening = false;
        var code = ev && ev.error;
        if (code === 'not-allowed' || code === 'service-not-allowed') sp.result = 'Mikrofon izni verilmedi. Tarayıcı ayarlarından izin verebilirsin.';
        else if (code === 'no-speech') sp.result = 'Ses algılanamadı. Tekrar dene.';
        else sp.result = 'Sesle yazma sırasında bir sorun oluştu.';
        render();
      };
      rec.onend = function () {
        if (sp.listening) { speechRec = null; sp.listening = false; render(); }
      };
      rec.start();
      render();
    } catch (e) {
      speechRec = null;
      sp.listening = false;
      sp.result = 'Sesle yazma başlatılamadı.';
      render();
    }
  }

  function scoreSpeaking() {
    var sp = state.speaking;
    if (sp.loading) return;
    var topics = contentTopics('speaking');
    var lang = contentLang('speaking');
    var topic = topics.filter(function (t) { return t.id === sp.topicId; })[0];
    var text = (sp.text || '').trim();
    if (!text) { sp.result = 'Önce cevabını yaz.'; render(); return; }
    var key = (db.settings.openaiKey || '').trim();
    if (!key) { sp.result = 'Ayarlar’dan OpenAI API anahtarı gir.'; render(); return; }
    sp.loading = true; sp.result = ''; render();
    var questions = topic && topic.questions ? ' Sorular: ' + topic.questions.join(' | ') : '';
    var prompt = lang === 'de'
      ? 'You are a German (DaF) speaking examiner for levels A1 to C1. Evaluate the following German answer for the topic "' + (topic ? topic.topic : '') + '". Give: an estimated level (A1, A2, B1, B2 or C1), and concise feedback in Turkish (strengths + improvements). Answer in Turkish.' + questions + '\n\nAnswer:\n' + text
      : lang === 'zh'
      ? 'You are a Mandarin Chinese (HSK/CEFR A1 to C1) speaking examiner. Evaluate the following Chinese answer for the topic "' + (topic ? topic.topic : '') + '". Give: an estimated level (A1, A2, B1, B2 or C1), and concise feedback in Turkish (strengths + improvements). Answer in Turkish.' + questions + '\n\nAnswer:\n' + text
      : lang === 'ko'
      ? 'You are a Korean (TOPIK/CEFR A1 to C1) speaking examiner. Evaluate the following Korean answer for the topic "' + (topic ? topic.topic : '') + '". Give: an estimated level (A1, A2, B1, B2 or C1), and concise feedback in Turkish (strengths + improvements). Answer in Turkish.' + questions + '\n\nAnswer:\n' + text
      : 'You are an IELTS Speaking examiner. Score the following answer for the topic "' + (topic ? topic.topic : '') + '" on a 0-9 band scale. Give: Band score, and concise feedback in Turkish (strengths + improvements). Answer in Turkish.' + questions + '\n\nAnswer:\n' + text;
    fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
      body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }], temperature: 0.3 })
    }).then(function (r) { return r.json(); }).then(function (j) {
      sp.loading = false;
      if (j && j.choices && j.choices[0]) {
        sp.result = j.choices[0].message.content;
        if (!db.extra || !db.extra.speaking) db.extra = core.normalizeDB(db, todayStr()).extra;
        db.extra.speaking.scored = (db.extra.speaking.scored || 0) + 1;
        if (!Array.isArray(db.extra.speaking.history)) db.extra.speaking.history = [];
        db.extra.speaking.history.unshift({ topic: (topic ? topic.topic : ''), text: text, result: sp.result, at: new Date().toISOString() });
        db.extra.speaking.history = db.extra.speaking.history.slice(0, 10);
        saveDB();
      }
      else if (j && j.error) sp.result = 'Hata: ' + (j.error.message || 'bilinmeyen');
      else sp.result = 'Yanıt alınamadı.';
      render();
    }).catch(function (e) { sp.loading = false; sp.result = 'Bağlantı hatası: ' + e.message; render(); });
  }

  function speakingHTML() {
    var topics = contentTopics('speaking');
    var lang = contentLang('speaking');
    var sp = state.speaking;
    var spSearch = (sp.search || '').trim().toLowerCase();
    if (sp.favOnly) {
      var favFiltered = topics.filter(function (t) { return !!speakingFav()[t.id]; });
      if (favFiltered.length) topics = favFiltered;
    }
    if (spSearch) {
      var filtered = topics.filter(function (t) {
        var hay = (t.topic || '') + ' ' + (t.cue || '') + ' ' + ((t.questions || []).join(' '));
        return hay.toLowerCase().indexOf(spSearch) >= 0;
      });
      if (filtered.length) topics = filtered;
    }
    var sub = lang === 'de' ? 'Almanca · A1-C1' : lang === 'zh' ? 'Çince · A1-C1' : lang === 'ko' ? 'Korece · A1-C1' : 'IELTS Part 1-2-3';
    var head = sectionHeaderHTML('speaking', 'Speaking', (topics.length ? topics.length + ' konu' : 'Konuşma') + ' · ' + sub);
    var chips = langChipsHTML('speaking-lang', 'speaking');
    var favTools = '<div class="speaking-topic-tools">' +
      '<button class="btn btn-ghost run-btn" data-act="speaking-fav-toggle">' + (speakingFav()[sp.topicId] ? '★ Favoride' : '☆ Favori yap') + '</button>' +
      '<button class="btn btn-ghost run-btn" data-act="speaking-fav-filter">' + (sp.favOnly ? 'Tüm konular' : 'Sadece favoriler') + '</button>' +
    '</div>';
    if (!topics.length) {
      return '<section class="view" data-view="speaking">' + head + chips +
        '<div class="panel"><p class="panel-desc">Konuşma konusu bulunamadı.</p></div></section>';
    }
    if (!sp.topicId) sp.topicId = topics[0].id;
    var selected = topics.filter(function (t) { return t.id === sp.topicId; })[0] || topics[0];
    if (selected && sp.topicId !== selected.id) sp.topicId = selected.id;
    if (selected) {
      if (!db.extra || typeof db.extra !== 'object') db.extra = core.freshDB(todayStr()).extra;
      if (!db.extra.speaking || typeof db.extra.speaking !== 'object') db.extra.speaking = { scored: 0, fav: {}, history: [], lastTopic: '' };
      if (!db.extra.speaking.lastTopic || db.extra.speaking.lastTopic !== selected.id) { db.extra.speaking.lastTopic = selected.id; saveDB(); }
    }
    var partNames = { 1: 'Part 1 · Günlük sorular', 2: 'Part 2 · Uzun cevap', 3: 'Part 3 · Tartışma' };
    var topicOpts = [1, 2, 3].map(function (part) {
      var group = topics.filter(function (t) { return t.part === part; });
      if (!group.length) return '';
      return '<optgroup label="' + partNames[part] + '">' + group.map(function (t) {
        return '<option value="' + esc(t.id) + '"' + (t.id === sp.topicId ? ' selected' : '') + '>' + esc(t.topic) + '</option>';
      }).join('') + '</optgroup>';
    }).join('');
    var topicBody = '';
    if (selected) {
      topicBody = '<div class="speaking-topic-head"><span class="part-badge">Part ' + selected.part + '</span><h3 class="panel-title">' + esc(selected.topic) + '</h3></div>';
      if (selected.cue) topicBody += '<p class="cue-desc"><strong>Konu:</strong> ' + esc(selected.cue) + '</p>';
      topicBody += '<ul class="speaking-q-list">' + (selected.questions || []).map(function (q) {
        return '<li class="speaking-q"><span class="speaking-q-text" lang="' + lang + '">' + esc(q) + '</span>' +
          (CAN_SPEAK ? '<button class="q-speak-btn" type="button" data-act="speak-en" data-text="' + esc(q) + '" data-lang="' + lang + '" aria-label="Soruyu dinle">' + ICON_SPEAK + '</button>' : '') +
        '</li>';
      }).join('') + '</ul>';
    }
    var hasKey = !!(db.settings.openaiKey || '').trim();
    var micBtn = SPEECH_REC ? '<button class="btn btn-ghost" type="button" data-act="speaking-mic">' + (sp.listening ? 'Dinleniyor... Dokun ve durdur' : 'Sesle yaz (mikrofon)') + '</button>' : '';
    var resultHTML = sp.result
      ? '<div class="hint-box speaking-result"><div class="hint-text"><strong>Değerlendirme</strong><p>' + esc(sp.result).replace(/\n/g, '<br>') + '</p></div></div>'
      : '';
    return '<section class="view" data-view="speaking">' + head + chips + favTools +
      '<div class="panel"><label class="field-label" for="speaking-search">Konu ara</label><input id="speaking-search" class="write-input" type="search" placeholder="Konu ara..." value="' + esc(sp.search || '') + '" aria-label="Konuşma konusu ara"><label class="field-label" for="speaking-topic">Konu seç</label><select id="speaking-topic" class="write-input select-input">' + topicOpts + '</select></div>' +
      '<div class="panel">' + topicBody +
        '<label class="field-label speaking-label" for="speaking-text">Cevabın</label>' +
        '<textarea id="speaking-text" class="write-input speaking-area" spellcheck="true" placeholder="' + (lang === 'de' ? 'Almanca' : lang === 'zh' ? 'Çince' : lang === 'ko' ? 'Korece' : 'İngilizce') + ' cevabını buraya yaz veya mikrofonla söyle...">' + esc(sp.text) + '</textarea>' +
        (hasKey ? '' : '<p class="panel-note">Puanlama için Ayarlar’dan OpenAI API anahtarı girmen gerekir. Anahtarsız da yazıp pratik yapabilirsin.</p>') +
        '<div class="btn-row btn-row-tight">' +
          '<button class="btn btn-primary" type="button" data-act="speaking-score"' + (sp.loading ? ' aria-disabled="true"' : '') + '>' + (sp.loading ? 'Puanlanıyor...' : 'Puanla') + '</button>' +
          micBtn +
          '<button class="btn btn-ghost" type="button" data-act="speaking-clear">Temizle</button>' +
          '<button class="btn btn-ghost" type="button" data-act="speaking-template">Şablon ekle</button>' +
          '<button class="btn btn-ghost" type="button" data-act="speaking-reset">Yeniden dene</button>' +
          (hasKey ? '' : '<button class="btn btn-ghost" type="button" data-act="settings">Ayarları aç</button>') +
        '</div>' +
        '<p class="panel-note">' + (sp.text ? sp.text.trim().split(/\s+/).length + ' kelime' : 'Henüz cevap yok') + '</p>' +
        resultHTML +
      '</div>' +
      (function () {
        var hist = (db.extra && db.extra.speaking && Array.isArray(db.extra.speaking.history)) ? db.extra.speaking.history : [];
        if (!hist.length) return '';
        return '<div class="panel"><h3 class="panel-title">Son değerlendirmeler</h3><ul class="stat-word-list">' +
          hist.map(function (h) {
            return '<li class="stat-word"><span class="stat-word-main"><span class="w-word">' + esc(h.topic || 'Konuşma') + '</span><span class="w-tr">' + esc(String(h.result || '').slice(0, 140)) + '</span></span></li>';
          }).join('') + '</ul></div>';
      })() +
    '</section>';
  }

