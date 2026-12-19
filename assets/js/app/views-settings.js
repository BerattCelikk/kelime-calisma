/* Kelime — ayarlar görünümü ve yedekleme (assets/js/app/views-settings.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

  var importMode = 'replace';

  /* ---------- HTML: Ayarlar ---------- */
  function settingsHTML() {
    var goal = getGoal();
    var backup = backupStatus();
    var presets = GOAL_PRESETS.map(function (g) {
      return '<button class="qtype-chip' + (g === goal ? ' is-on' : '') + '" aria-pressed="' + (g === goal) + '" data-act="goal" data-goal="' + g + '">' + g + ' soru</button>';
    }).join('');
    var curTheme = db.settings.theme || 'system';
    var themes = THEMES.map(function (t) {
      return '<button class="qtype-chip' + (t.id === curTheme ? ' is-on' : '') + '" aria-pressed="' + (t.id === curTheme) + '" data-act="theme" data-theme="' + t.id + '">' + t.label + '</button>';
    }).join('');
    var curSize = db.settings.size || 'normal';
    var sizes = SIZES.map(function (s) {
      return '<button class="qtype-chip' + (s.id === curSize ? ' is-on' : '') + '" aria-pressed="' + (s.id === curSize) + '" data-act="size" data-size="' + s.id + '">' + s.label + '</button>';
    }).join('');
    var curRate = db.settings.rate || 'normal';
    var rates = RATES.map(function (r) {
      return '<button class="qtype-chip' + (r.id === curRate ? ' is-on' : '') + '" aria-pressed="' + (r.id === curRate) + '" data-act="rate" data-rate="' + r.id + '">' + r.label + '</button>';
    }).join('');
    return '<section class="view" data-view="settings">' +
      '<header class="sub-top">' +
        '<button class="back-btn" data-act="home" aria-label="Ana sayfaya dön">' + ICON_BACK + '</button>' +
        '<div class="sub-title"><h2>Ayarlar</h2><p>Veriler bu cihazda saklanır</p></div>' +
      '</header>' +
      updatePanelHTML() +
      '<div class="panel">' +
        '<h3 class="panel-title">Günlük hedef</h3>' +
        '<p class="panel-desc">Günde kaç soru/kart çözmek istiyorsun?</p>' +
        '<div class="qtype-row">' + presets + '</div>' +
      '</div>' +
      reminderPanelHTML() +
      '<div class="panel">' +
        '<h3 class="panel-title">Görünüm</h3>' +
        '<p class="panel-desc">Tema seç. “Sistem” telefonun açık/koyu ayarını izler.</p>' +
        '<div class="qtype-row">' + themes + '</div>' +
        '<p class="panel-desc panel-desc-2">Yazı boyutu</p>' +
        '<div class="qtype-row">' + sizes + '</div>' +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Ses</h3>' +
        '<p class="panel-desc">Kelime okunurken sesin hızı. Yalnız tarayıcı sesi olan cihazlarda çalışır.</p>' +
        '<div class="qtype-row">' + rates + '</div>' +
        (CAN_SPEAK ? '<p class="panel-note">Telefonda dinleme sorularının sesi için bir kez “Sesi test et” düğmesine veya sorudaki hoparlör simgesine dokunman gerekebilir.</p>' +
          '<button class="btn btn-ghost run-btn" data-act="speech-test">Sesi test et</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Yedekleme</h3>' +
        '<p class="panel-desc">İlerlemeni dosyaya veya panoya kaydet; başka cihazda geri yükle.</p>' +
        '<p class="backup-status' + (backup.overdue ? ' is-due' : '') + '">' + esc(backup.label) + '</p>' +
        (backup.hash ? '<p class="panel-note backup-code">Yedek doğrulama kodu: <code>' + esc(backup.hash.slice(0, 12)) + '…</code></p>' : '') +
        '<div class="btn-row btn-row-tight">' +
          '<button class="btn btn-primary" data-act="export">Yedeği indir</button>' +
          '<button class="btn btn-ghost" data-act="copy-backup">Panoya kopyala</button>' +
          '<button class="btn btn-ghost" data-act="import">Dosyadan içe aktar</button>' +
          '<button class="btn btn-ghost" data-act="import-merge">Dosyadan birleştir</button>' +
        '</div>' +
        '<input id="import-file" type="file" accept="application/json,.json" hidden>' +
        '<details class="paste-box">' +
          '<summary>Yedek metnini yapıştır</summary>' +
          '<textarea id="backup-paste" class="write-input paste-area" spellcheck="false" placeholder="Yedek JSON metnini buraya yapıştır"></textarea>' +
          '<button class="btn btn-ghost run-btn" data-act="import-text">Metinden yükle</button>' +
          '<button class="btn btn-ghost run-btn" data-act="import-text-merge">Metinden birleştir</button>' +
        '</details>' +
        '<p class="panel-note">Her cihazın ilerlemesi ayrıdır. Telefon değişince yedeği yeni cihazda içe aktar.</p>' +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">AI (Konuşma)</h3>' +
        '<p class="panel-desc">OpenAI API anahtarı. Konuşma puanlaması için gerekir. Anahtar yalnızca bu cihazda saklanır; yedeklere dahil edilmez.</p>' +
        '<input id="openai-key" class="write-input" type="password" placeholder="sk-..." value="' + esc(db.settings.openaiKey || '') + '">' +
        '<button class="btn btn-ghost run-btn" data-act="save-openai-key">Kaydet</button>' +
      '</div>' +
      '<div class="panel" id="install-panel">' +
        '<h3 class="panel-title">Telefona ekle</h3>' +
        '<p class="panel-desc">Ana ekrandan uygulama gibi tam ekran açılır ve çevrimdışı çalışır.</p>' +
        installPanelBody() +
        '<p class="panel-note">Kurulumdan önce yedek almanı öneririz; bazı telefonlarda tarayıcı ve ana ekran uygulaması ayrı depolama kullanabilir.</p>' +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Depolama</h3>' +
        '<p class="panel-desc">Tarayıcı yer açmak için verileri silebilir. Kalıcı depolama bunu engellemeye yardımcı olur.</p>' +
        '<p id="storage-status" class="panel-note">Kontrol ediliyor...</p>' +
        '<button class="btn btn-ghost run-btn" data-act="persist-storage">Kalıcı depolamayı aç</button>' +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Sıfırlama</h3>' +
        '<p class="panel-desc">Tüm ilerleme ve ayarlar silinir. Bu işlem geri alınamaz.</p>' +
        '<button class="btn btn-danger" data-act="reset">İlerlemeyi sıfırla</button>' +
      '</div>' +
    '</section>';
  }

  /* ---------- Yedekleme ---------- */
  function backupData() {
    var copy = JSON.parse(JSON.stringify(db));
    if (copy.settings) copy.settings.openaiKey = '';
    return copy;
  }

  function backupPayload(note) {
    var data = backupData();
    var payload = { app: 'kelime', version: 2, exportedAt: new Date().toISOString(), data: data, hash: core.backupHash(data) };
    if (note) payload.note = String(note);
    return payload;
  }

  function backupDone(hash) {
    markBackupDone(hash);
    if (state.view === 'settings' || state.view === 'home') render();
  }

  function backupFileName(payload) {
    var hashPart = String((payload && payload.hash) || '').slice(0, 8);
    return 'kelime-yedek-' + todayStr() + (hashPart ? '-' + hashPart : '') + '.json';
  }

  function exportBackup() {
    var note = '';
    try { note = window.prompt('Yedeğe eklenecek not (isteğe bağlı):', '') || ''; } catch (e) { note = ''; }
    var payload = backupPayload(note.trim());
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = backupFileName(payload);
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    backupDone(payload.hash);
  }

  function legacyCopy(text, success) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    try {
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      if (document.execCommand && document.execCommand('copy')) success();
      else window.alert('Kopyalanamadı. “Yedeği indir” seçeneğini kullan.');
    } catch (e) {
      window.alert('Kopyalanamadı. “Yedeği indir” seçeneğini kullan.');
    }
    ta.remove();
  }

  function copyBackup() {
    var note = '';
    try { note = window.prompt('Yedeğe eklenecek not (isteğe bağlı):', '') || ''; } catch (e) { note = ''; }
    var payload = backupPayload(note.trim());
    var text = JSON.stringify(payload, null, 2);
    function success() {
      backupDone(payload.hash);
      window.alert('Yedek panoya kopyalandı. Notlar uygulamasına veya kendine mesaj olarak kaydedebilirsin.');
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(success).catch(function () { legacyCopy(text, success); });
    } else {
      legacyCopy(text, success);
    }
  }

  function parseBackup(text) {
    var parsed = null;
    try { parsed = JSON.parse(String(text)); } catch (e) { return null; }
    var incoming = parsed && parsed.data ? parsed.data : parsed;
    if (!incoming || typeof incoming !== 'object' || !incoming.levels || typeof incoming.levels !== 'object') return null;
    return {
      data: incoming,
      exportedAt: parsed && typeof parsed.exportedAt === 'string' ? parsed.exportedAt : '',
      hash: parsed && typeof parsed.hash === 'string' ? parsed.hash : '',
      note: parsed && typeof parsed.note === 'string' ? parsed.note : '',
      version: parsed && typeof parsed.version === 'number' ? parsed.version : 2
    };
  }

  function backupDateLabel(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    try {
      return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) {
      return d.toLocaleDateString('tr-TR');
    }
  }

  function applyBackupText(text, merge) {
    var parsed = parseBackup(text);
    if (!parsed) {
      window.alert('Bu metin geçerli bir Kelime yedeği değil.');
      return false;
    }
    var sum = core.backupSummary(parsed.data);
    var when = backupDateLabel(parsed.exportedAt);
    var msg = 'Yedekte ' + sum.words + ' kelime kaydı var' + (when ? ' (' + when + ')' : '') + '.';
    if (parsed.note) msg += '\nNot: ' + parsed.note;
    if (parsed.version && parsed.version !== 2) msg += '\nYedek sürümü: v' + parsed.version + ' (otomatik dönüştürülecek).';
    // Yedekteki hash ile veriyi karşılaştır: bozulma veya sonradan değişikliği yakala.
    var hashNote = '';
    if (parsed.hash) {
      var actualHash = core.backupHash(parsed.data);
      if (parsed.hash !== actualHash) {
        hashNote = '\n\nDİKKAT: Yedek doğrulama kodu (hash) uyuşmuyor. Dosya bozulmuş veya sonradan değiştirilmiş olabilir.';
      }
    }
    msg += hashNote + '\n\nMevcut ilerlemenin üzerine yazılacak. Devam edilsin mi?';
    if (!window.confirm(msg)) return false;
    var keepKey = (db.settings && db.settings.openaiKey) || '';
    var incoming = normalizeDB(parsed.data);
    incoming.settings.openaiKey = keepKey;
    if (merge) {
      if (!db.extra || typeof db.extra !== 'object') db.extra = core.freshDB(todayStr()).extra;
      if (!db.extra.grammar || typeof db.extra.grammar !== 'object') db.extra.grammar = core.freshDB(todayStr()).extra.grammar;
      if (!db.extra.cloze || typeof db.extra.cloze !== 'object') db.extra.cloze = core.freshDB(todayStr()).extra.cloze;
      if (!db.extra.speaking || typeof db.extra.speaking !== 'object') db.extra.speaking = core.freshDB(todayStr()).extra.speaking;
      if (!db.extra.quiz || typeof db.extra.quiz !== 'object') db.extra.quiz = core.freshDB(todayStr()).extra.quiz;
      // Birleştir: mevcut ilerlemeyi koru, yedekteki eksikleri tamamla.
      Object.keys(incoming.levels || {}).forEach(function (id) {
        if (!db.levels[id]) { db.levels[id] = incoming.levels[id]; return; }
        var cur = db.levels[id]; var inc = incoming.levels[id];
        if (!cur.known) cur.known = {};
        if (!cur.wrong) cur.wrong = {};
        if (!cur.srs) cur.srs = {};
        if (!cur.fav) cur.fav = {};
        Object.keys(inc.wrong || {}).forEach(function (w) { cur.wrong[w] = (cur.wrong[w] || 0) + (inc.wrong[w] || 0); });
        Object.keys(inc.srs || {}).forEach(function (w) {
          if (!cur.srs[w]) { cur.srs[w] = inc.srs[w]; return; }
          var a = cur.srs[w], b = inc.srs[w];
          if ((b.box || 0) > (a.box || 0)) a.box = b.box;
          if (b.lastSeen && (!a.lastSeen || b.lastSeen > a.lastSeen)) a.lastSeen = b.lastSeen;
          if (b.due && (!a.due || b.due < a.due)) a.due = b.due;
          a.ok = Math.max(a.ok || 0, b.ok || 0);
          a.bad = Math.max(a.bad || 0, b.bad || 0);
        });
        Object.keys(inc.known || {}).forEach(function (w) { cur.known[w] = inc.known[w]; });
        Object.keys(inc.fav || {}).forEach(function (w) { cur.fav[w] = true; });
      });
      Object.keys(incoming.days || {}).forEach(function (d) {
        if (!db.days[d] || (incoming.days[d] || 0) > (db.days[d] || 0)) db.days[d] = incoming.days[d];
      });
      // Bugünün sayacı da birleştir (aynı gün için en yüksek değer korunur).
      if (incoming.daily && incoming.daily.date === todayStr()) {
        db.daily.count = Math.max(db.daily.count || 0, incoming.daily.count || 0);
      }
      if (incoming.extra) {
        var ig = incoming.extra.grammar || {};
        var ic = incoming.extra.cloze || {};
        var isp = incoming.extra.speaking || {};
        var iq = incoming.extra.quiz || {};
        db.extra.grammar.answered = (db.extra.grammar.answered || 0) + (ig.answered || 0);
        db.extra.grammar.correct = (db.extra.grammar.correct || 0) + (ig.correct || 0);
        db.extra.cloze.answered = (db.extra.cloze.answered || 0) + (ic.answered || 0);
        db.extra.cloze.correct = (db.extra.cloze.correct || 0) + (ic.correct || 0);
        db.extra.speaking.scored = (db.extra.speaking.scored || 0) + (isp.scored || 0);
        if (!db.extra.speaking.fav || typeof db.extra.speaking.fav !== 'object') db.extra.speaking.fav = {};
        Object.keys(isp.fav || {}).forEach(function (id) { db.extra.speaking.fav[id] = true; });
        if (typeof isp.lastTopic === 'string' && isp.lastTopic && !db.extra.speaking.lastTopic) db.extra.speaking.lastTopic = isp.lastTopic;
        // byTopic ve byLevel haritalarını konu bazında birleştir (en yüksek değerler korunur).
        if (!db.extra.grammar.favTopics || typeof db.extra.grammar.favTopics !== 'object') db.extra.grammar.favTopics = {};
        Object.keys(ig.favTopics || {}).forEach(function (id) { db.extra.grammar.favTopics[id] = true; });
        if (!db.extra.grammar.notes || typeof db.extra.grammar.notes !== 'object') db.extra.grammar.notes = {};
        Object.keys(ig.notes || {}).forEach(function (id) { if (!db.extra.grammar.notes[id]) db.extra.grammar.notes[id] = ig.notes[id]; });
        if (!db.extra.grammar.byTopic || typeof db.extra.grammar.byTopic !== 'object') db.extra.grammar.byTopic = {};
        Object.keys(ig.byTopic || {}).forEach(function (id) {
          var cur = db.extra.grammar.byTopic[id];
          var inc = ig.byTopic[id];
          if (!cur) { db.extra.grammar.byTopic[id] = JSON.parse(JSON.stringify(inc)); return; }
          cur.answered = (cur.answered || 0) + (inc.answered || 0);
          cur.correct = (cur.correct || 0) + (inc.correct || 0);
          if (typeof inc.card === 'number' && (typeof cur.card !== 'number' || inc.card > cur.card)) cur.card = inc.card;
          if (inc.read === true) cur.read = true;
        });
        if (!db.extra.cloze.fav || typeof db.extra.cloze.fav !== 'object') db.extra.cloze.fav = {};
        Object.keys(ic.fav || {}).forEach(function (s) { db.extra.cloze.fav[s] = true; });
        if (!db.extra.cloze.byLevel || typeof db.extra.cloze.byLevel !== 'object') db.extra.cloze.byLevel = {};
        Object.keys(ic.byLevel || {}).forEach(function (lv) {
          var cur = db.extra.cloze.byLevel[lv];
          var inc = ic.byLevel[lv];
          if (!cur) { db.extra.cloze.byLevel[lv] = JSON.parse(JSON.stringify(inc)); return; }
          cur.answered = (cur.answered || 0) + (inc.answered || 0);
          cur.correct = (cur.correct || 0) + (inc.correct || 0);
        });
        // Speaking geçmişi: en yeni 10 kayıt birleştirilir.
        if (Array.isArray(isp.history)) {
          if (!Array.isArray(db.extra.speaking.history)) db.extra.speaking.history = [];
          db.extra.speaking.history = db.extra.speaking.history.concat(isp.history);
          db.extra.speaking.history.sort(function (a, b) { return String(b && b.at || '').localeCompare(String(a && a.at || '')); });
          db.extra.speaking.history = db.extra.speaking.history.slice(0, 10);
        }
        // Quiz özeti: daha yeni olan korunur.
        if (iq && iq.at && (!db.extra.quiz || !db.extra.quiz.at || iq.at > db.extra.quiz.at)) {
          db.extra.quiz = JSON.parse(JSON.stringify(iq));
        }
      }
    } else {
      db = incoming;
      db.settings.openaiKey = keepKey;
    }
    db = normalizeDB(db);
    saveDB();
    window.alert(merge ? 'Yedek birleştirildi.' : 'Yedek geri yüklendi.');
    location.reload();
    return true;
  }

  function importBackup(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () { applyBackupText(reader.result, importMode === 'merge'); importMode = 'replace'; };
    reader.onerror = function () { window.alert('Dosya okunamadı.'); importMode = 'replace'; };
    reader.readAsText(file);
  }

  function resetAll() {
    if (!window.confirm('Tüm ilerlemen ve ayarların silinecek. Emin misin?')) return;
    db = freshDB();
    saveDB();
    location.reload();
  }

