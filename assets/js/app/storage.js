/* Kelime — yerel kayıt, yedek durumu, depolama, tema ve yazı boyutu (assets/js/app/storage.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

  /* ---------- Kalıcı kayıt (cihazda tek yerel ilerleme) ---------- */
  function freshDB() { return core.freshDB(todayStr()); }

  function normalizeDB(d) { return core.normalizeDB(d, todayStr()); }

  function loadDB() {
    var d = null;
    try {
      var raw = localStorage.getItem(STORE_KEY) || localStorage.getItem(OLD_KEY);
      if (raw) d = JSON.parse(raw);
    } catch (e) { d = null; }
    return normalizeDB(d);
  }

  function saveDB() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); } catch (e) { /* gizli sekme vb. */ }
  }

  // Eski hesap sürümünden gelen ilerlemeyi cihazın tek yerel kaydına taşı.
  // Oturumdaki hesabın verisi varsa o, yoksa ilerlemesi olan son hesap kullanılır.
  function migrateAccountStorage() {
    var sessionId = '';
    var accountsRaw = '';
    try {
      sessionId = localStorage.getItem('kelime.session.v1') || '';
      accountsRaw = localStorage.getItem('kelime.accounts.v1') || '';
    } catch (e) { return; }
    if (!sessionId && !accountsRaw) return;

    var sourceKey = '';
    var sourceData = null;
    function readKey(key) {
      try { return localStorage.getItem(key); } catch (e) { return null; }
    }

    if (sessionId) {
      sourceKey = STORE_KEY + '.u.' + encodeURIComponent(sessionId);
      sourceData = readKey(sourceKey);
    }
    if (!sourceData && accountsRaw) {
      try {
        var arr = JSON.parse(accountsRaw);
        if (Array.isArray(arr)) {
          for (var i = arr.length - 1; i >= 0; i--) {
            if (!arr[i] || typeof arr[i].id !== 'string') continue;
            var k = STORE_KEY + '.u.' + encodeURIComponent(arr[i].id);
            var v = readKey(k);
            if (v) { sourceKey = k; sourceData = v; break; }
          }
        }
      } catch (e) { /* bozuk hesap listesi */ }
    }

    if (sourceData) {
      try { localStorage.setItem(STORE_KEY, sourceData); } catch (e) { return; }
      try { localStorage.removeItem(sourceKey); } catch (e) { /* yok say */ }
    }
    try {
      localStorage.removeItem('kelime.accounts.v1');
      localStorage.removeItem('kelime.session.v1');
    } catch (e) { /* yok say */ }
  }

  /* ---------- Yedek durumu ve telefon ipuçları ---------- */
  function readIsoMeta(key) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return 0;
      var t = Date.parse(raw);
      return isNaN(t) ? 0 : t;
    } catch (e) { return 0; }
  }

  function daysSince(t) {
    if (!t) return null;
    var diff = Date.now() - t;
    if (diff < 0) return 0;
    return Math.floor(diff / 86400000);
  }

  function backupInfo() {
    try {
      var raw = localStorage.getItem(BACKUP_KEY);
      if (!raw) return null;
      var o = JSON.parse(raw);
      return o && typeof o.at === 'string' ? o : null;
    } catch (e) { return null; }
  }

  function backupStatus() {
    var info = backupInfo();
    if (!info) return { exists: false, days: null, label: 'Henüz yedek alınmadı', overdue: true, hash: '' };
    var hash = typeof info.hash === 'string' ? info.hash : '';
    var t = Date.parse(info.at);
    var d = daysSince(t);
    if (d === null) return { exists: true, days: null, label: 'Yedek tarihi okunamadı', overdue: true, hash: hash };
    var label = d === 0 ? 'Bugün alındı' : d === 1 ? 'Dün alındı' : d + ' gün önce alındı';
    return { exists: true, days: d, label: label, overdue: d >= BACKUP_REMIND_DAYS, hash: hash };
  }

  function markBackupDone(hash) {
    var rec = { at: new Date().toISOString() };
    if (hash) rec.hash = String(hash);
    try { localStorage.setItem(BACKUP_KEY, JSON.stringify(rec)); } catch (e) { /* yok say */ }
  }

  function hasProgress() {
    if (db.daily && db.daily.count > 0) return true;
    return core.backupSummary(db).words > 0;
  }

  function shouldShowBackupHint() {
    if (!hasProgress()) return false;
    var st = backupStatus();
    if (st.exists && !st.overdue) return false;
    var first = readIsoMeta(FIRST_SEEN_KEY);
    if (!st.exists && first && daysSince(first) < BACKUP_HINT_DELAY_DAYS) return false;
    var snoozed = readIsoMeta(BACKUP_HINT_KEY);
    if (snoozed && daysSince(snoozed) < HINT_SNOOZE_DAYS) return false;
    return true;
  }

  function isStandalone() {
    try {
      if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return true;
      return window.navigator.standalone === true;
    } catch (e) { return false; }
  }

  function isPhone() {
    var ua = navigator.userAgent || '';
    if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return true;
    return /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  }

  function isIOS() {
    var ua = navigator.userAgent || '';
    return /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  }

  function shouldShowInstallHint() {
    if (isStandalone() || !isPhone()) return false;
    var snoozed = readIsoMeta(INSTALL_HINT_KEY);
    if (snoozed && daysSince(snoozed) < 30) return false;
    return true;
  }

  function storageApi() {
    return (window.navigator && navigator.storage) ? navigator.storage : null;
  }

  function canPersistStorage() {
    var s = storageApi();
    return !!(s && typeof s.persist === 'function' && typeof s.persisted === 'function');
  }

  function refreshStorageStatus() {
    var el = document.getElementById('storage-status');
    if (!el) return;
    var s = storageApi();
    if (!s || typeof s.persisted !== 'function') {
      el.textContent = 'Bu tarayıcı kalıcı depolamayı desteklemiyor. Yedek almak en güvenlisi.';
      return;
    }
    s.persisted().then(function (p) {
      var node = document.getElementById('storage-status');
      if (!node) return;
      node.textContent = p
        ? 'Kalıcı depolama açık ✓'
        : 'Kalıcı depolama kapalı. Tarayıcı yer açmak için verileri silebilir.';
      node.className = 'panel-note' + (p ? ' is-ok' : '');
    }).catch(function () {
      var node = document.getElementById('storage-status');
      if (node) node.textContent = 'Depolama durumu okunamadı.';
    });
  }

  function requestPersistence(silent) {
    var s = storageApi();
    if (!canPersistStorage()) {
      if (!silent) window.alert('Bu tarayıcı kalıcı depolamayı desteklemiyor. Yedek almak en güvenlisi.');
      return Promise.resolve(false);
    }
    return s.persist().then(function (granted) {
      if (!silent) {
        window.alert(granted
          ? 'Kalıcı depolama açıldı. Yine de düzenli yedek almanı öneririz.'
          : 'Tarayıcı kalıcı depolamaya izin vermedi. Yedek almak en güvenlisi.');
      }
      refreshStorageStatus();
      return granted;
    }).catch(function () {
      if (!silent) window.alert('Kalıcı depolama açılamadı. Yedek almak en güvenlisi.');
      return false;
    });
  }

  var deferredInstall = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstall = e;
  });
  window.addEventListener('appinstalled', function () {
    deferredInstall = null;
    try { localStorage.setItem(INSTALL_HINT_KEY, new Date().toISOString()); } catch (e) { /* yok say */ }
    if (state.view === 'home' || state.view === 'settings') render();
  });

  function ensureDaily() {
    var today = todayStr();
    if (!db.daily) {
      db.daily = { date: today, count: 0 };
      return true;
    }
    if (db.daily.date !== today) {
      if (db.daily.count > 0 && db.daily.date && !db.days[db.daily.date]) {
        db.days[db.daily.date] = db.daily.count;
      }
      db.daily = { date: today, count: 0 };
      return true;
    }
    return false;
  }

  var db = freshDB();

  function applyTheme() {
    var t = (db.settings && db.settings.theme) || 'system';
    var root = document.documentElement;
    if (t === 'light' || t === 'dark') root.setAttribute('data-theme', t);
    else root.removeAttribute('data-theme');
  }
  function applySize() {
    var s = (db.settings && db.settings.size) || 'normal';
    var root = document.documentElement;
    if (s === 'large') root.setAttribute('data-size', 'large');
    else root.removeAttribute('data-size');
  }
  applyTheme();
  applySize();

