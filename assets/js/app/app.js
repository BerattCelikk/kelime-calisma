/* Kelime — başlatma (assets/js/app/app.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

  /* ---------- Başlat ---------- */
  function dueLevelForLang(lang) {
    var lvls = langLevels(lang);
    for (var i = 0; i < lvls.length; i++) {
      if (dueCount(lvls[i].id) > 0) return lvls[i].id;
    }
    return '';
  }

  function handleLaunchAction() {
    var action = '';
    try { action = new URLSearchParams(window.location.search).get('action') || ''; } catch (e) { action = ''; }
    if (!action) return;
    try { window.history.replaceState(window.history.state, '', window.location.pathname + window.location.hash); } catch (e) { /* yok say */ }
    if (action === 'cards') { startCards(); return; }
    if (action === 'mix') { startLevelQuiz(langLevels(state.lang)[0].id, 'mixed'); return; }
    if (action === 'review') {
      var lv = dueLevelForLang(state.lang);
      if (lv) startLevelQuiz(lv, 'review');
      return;
    }
    if (action === 'settings') openSub('settings');
  }

  migrateAccountStorage();
  db = loadDB();
  try {
    if (!localStorage.getItem(FIRST_SEEN_KEY)) {
      var firstSeen = hasProgress()
        ? new Date(Date.now() - BACKUP_HINT_DELAY_DAYS * 86400000).toISOString()
        : new Date().toISOString();
      localStorage.setItem(FIRST_SEEN_KEY, firstSeen);
    }
  } catch (e) { /* yok say */ }
  saveDB(); // normalize edilmiş veriyi (günlük sayaç, eski "öğrenildi" kayıtları) kalıcılaştır
  state.lang = db.lastLang || 'en';
  applyTheme();
  applySize();
  if (canPersistStorage()) requestPersistence(true);
  loadLangData(state.lang).then(function () {
    render();
    handleLaunchAction();
    checkReminder();
  });
  setInterval(checkReminder, 30000);

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) return;
    if (ensureDaily()) {
      saveDB();
      if (state.view === 'home' || state.view === 'stats') render();
    }
    checkReminder();
  });

  /* ---------- Service worker: çevrimdışı önbellek + güncelleme bildirimi ---------- */
  function showUpdateBanner(worker) {
    pendingUpdateWorker = worker;
    refreshUpdatePanel();
    if (document.getElementById('sw-update')) return;
    var bar = document.createElement('div');
    bar.id = 'sw-update';
    bar.className = 'update-bar';
    bar.setAttribute('role', 'status');
    bar.innerHTML = '<span>Yeni sürüm hazır.</span><button class="update-btn" type="button">Güncelle</button>';
    bar.addEventListener('click', applyUpdate);
    bar.querySelector('button').addEventListener('click', applyUpdate);
    document.body.appendChild(bar);
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () {
      var hadController = !!navigator.serviceWorker.controller;
      var reloading = false;

      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (reloading || !hadController) return;
        reloading = true;
        location.reload();
      });

      navigator.serviceWorker.register('./sw.js').then(function (reg) {
        swRegistration = reg;
        if (reg.waiting && hadController) showUpdateBanner(reg.waiting);
        reg.addEventListener('updatefound', function () {
          var nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', function () {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) showUpdateBanner(nw);
          });
        });
        document.addEventListener('visibilitychange', function () {
          if (!document.hidden) reg.update().catch(function () { /* yok say */ });
        });
      }).catch(function () { /* çevrimdışı önbellek isteğe bağlı */ });
    });
  }
