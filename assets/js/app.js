/* Kelime — İngilizce, Almanca, Çince & Korece kelime çalışması
   Tek sayfa, çerçevesiz (vanilla) uygulama. Veriler assets/data/*.js içindedir. */
(function () {
  'use strict';

  var core = window.KelimeCore;

  /* ---------- Sabitler ---------- */
  var LEVELS = [
    { id: 'en-b1', lang: 'en', code: 'B1', name: 'Orta', desc: 'Günlük konuşma ve temel iş İngilizcesi' },
    { id: 'en-b2', lang: 'en', code: 'B2', name: 'Orta Üstü', desc: 'Günlük yaşam ve iş İngilizcesi' },
    { id: 'en-c1', lang: 'en', code: 'C1', name: 'İleri', desc: 'Akademik ve edebî İngilizce' },
    { id: 'en-c2', lang: 'en', code: 'C2', name: 'Ustalık', desc: 'C2 düzeyinde ileri ve nüanslı İngilizce' },
    { id: 'en-ielts', lang: 'en', code: 'IELTS', name: 'Akademik Sınav', desc: 'IELTS okuma ve yazma kelimeleri' },
    { id: 'en-ielts2', lang: 'en', code: 'IELTS+', name: 'İleri Sınav', desc: 'IELTS ve TOEFL için ileri akademik kelimeler' },
    { id: 'en-business', lang: 'en', code: 'BIZ', name: 'İş İngilizcesi', desc: 'Toplantı, müzakere, finans ve iş yazışması' },
    { id: 'en-collocations', lang: 'en', code: 'EŞD', name: 'Eşdizimler', desc: 'Akademik ve günlük dilde sık kullanılan kelime öbekleri' },
    { id: 'en-phrasal', lang: 'en', code: 'PV', name: 'Deyimsel Fiiller', desc: 'Sık kullanılan fiil + edat kalıpları' },
    { id: 'en-phrases', lang: 'en', code: 'KLP', name: 'Bağlantı Kalıpları', desc: 'Yazma ve konuşmada geçiş ifadeleri' },
    { id: 'en-idioms', lang: 'en', code: 'IDM', name: 'Deyimler', desc: 'Günlük konuşmada sık geçen İngilizce deyimler' },
    { id: 'de-a1', lang: 'de', code: 'A1', name: 'Başlangıç', desc: 'Temel günlük Almanca' },
    { id: 'de-a2', lang: 'de', code: 'A2', name: 'Temel', desc: 'Günlük yaşam, iş, sağlık, seyahat' },
    { id: 'de-b1', lang: 'de', code: 'B1', name: 'Orta', desc: 'İş, toplum, çevre, fikirler' },
    { id: 'de-b2', lang: 'de', code: 'B2', name: 'Orta Üstü', desc: 'İş, toplum ve akademik Almanca' },
    { id: 'de-c1', lang: 'de', code: 'C1', name: 'İleri', desc: 'C1 düzeyinde soyut ve akademik Almanca' },
    { id: 'de-business', lang: 'de', code: 'BIZ', name: 'İş Almancası', desc: 'Şirket, finans, insan kaynakları ve sözleşmeler' },
    { id: 'de-verbs', lang: 'de', code: 'FV', name: 'Deyimsel Fiiller', desc: 'Sık kullanılan Almanca önekli fiiller' },
    { id: 'de-phrases', lang: 'de', code: 'KLP', name: 'Günlük Kalıplar', desc: 'Konuşmada hazır kullanılan Almanca ifadeler' },
    { id: 'zh-a1', lang: 'zh', code: 'A1', name: 'Başlangıç', desc: 'Temel günlük Çince' },
    { id: 'zh-a2', lang: 'zh', code: 'A2', name: 'Temel', desc: 'Günlük yaşam, iş, sağlık, seyahat' },
    { id: 'zh-b1', lang: 'zh', code: 'B1', name: 'Orta', desc: 'İş, toplum, çevre, fikirler' },
    { id: 'zh-b2', lang: 'zh', code: 'B2', name: 'Orta Üstü', desc: 'İş, toplum ve akademik Çince' },
    { id: 'zh-c1', lang: 'zh', code: 'C1', name: 'İleri', desc: 'C1 düzeyinde soyut ve akademik Çince' },
    { id: 'zh-business', lang: 'zh', code: 'BIZ', name: 'İş Çincesi', desc: 'Şirket, finans, insan kaynakları ve sözleşmeler' },
    { id: 'zh-verbs', lang: 'zh', code: 'FV', name: 'Fiil Birleşimleri', desc: 'Sık kullanılan Çince sonuç ve yön tamamlayıcıları' },
    { id: 'zh-phrases', lang: 'zh', code: 'KLP', name: 'Günlük Kalıplar', desc: 'Konuşmada hazır kullanılan Çince ifadeler' },
    { id: 'ko-a1', lang: 'ko', code: 'A1', name: 'Başlangıç', desc: 'Temel günlük Korece' },
    { id: 'ko-a2', lang: 'ko', code: 'A2', name: 'Temel', desc: 'Günlük yaşam, iş, sağlık, seyahat' },
    { id: 'ko-b1', lang: 'ko', code: 'B1', name: 'Orta', desc: 'İş, toplum, çevre, fikirler' },
    { id: 'ko-b2', lang: 'ko', code: 'B2', name: 'Orta Üstü', desc: 'İş, toplum ve akademik Korece' },
    { id: 'ko-c1', lang: 'ko', code: 'C1', name: 'İleri', desc: 'C1 düzeyinde soyut ve akademik Korece' },
    { id: 'ko-business', lang: 'ko', code: 'BIZ', name: 'İş Korecesi', desc: 'Şirket, finans, insan kaynakları ve sözleşmeler' },
    { id: 'ko-verbs', lang: 'ko', code: 'FV', name: 'Fiil Birleşimleri', desc: 'Sık kullanılan Korece türetilmiş ve birleşik fiiller' },
    { id: 'ko-phrases', lang: 'ko', code: 'KLP', name: 'Günlük Kalıplar', desc: 'Konuşmada hazır kullanılan Korece ifadeler' }
  ];

  var LANGS = {
    en: { label: 'İngilizce', short: 'EN', speech: 'en-US' },
    de: { label: 'Almanca', short: 'DE', speech: 'de-DE' },
    zh: { label: 'Çince', short: 'ZH', speech: 'zh-CN' },
    ko: { label: 'Korece', short: 'KO', speech: 'ko-KR' }
  };

  var POS = { f: 'fiil', i: 'isim', s: 'sıfat', z: 'zarf', d: 'kalıp', l: 'bağlaç', m: 'ölçü sözcüğü' };

  /* Soru türleri. choice: kelime → Türkçe anlam, reverse: Türkçe → kelime,
     write: anlamı yaz, listen: kelimeyi dinle → anlamı seç */
  var QTYPES = {
    choice: { label: 'Anlamı seç' },
    reverse: { label: 'Ters çevir' },
    write: { label: 'Yazarak' },
    writeRev: { label: 'Ters yazarak' },
    listen: { label: 'Dinleyerek' },
    dictate: { label: 'Dinleyip yaz' },
    mixed: { label: 'Karışık türler' }
  };
  var ROUND = 10;      // Normal ve tekrar turlarındaki soru sayısı
  var ROUND_MIX = 15;  // Karma turdaki soru sayısı
  var EXAM_COUNT = 20; // Deneme sınavındaki soru sayısı
  var CARD_ROUND = 20; // Kelime kartı turundaki kart sayısı
  var CLOZE_ROUND = 15; // Boşluk doldurma turundaki cümle sayısı
  var LIST_PAGE = 60;  // Kelime listesinde bir seferde gösterilen satır sayısı
  var SECTIONS = [
    { view: 'home', act: 'home', letter: 'K', title: 'Kelime', sub: 'Vocabulary · kelime çalışması' },
    { view: 'grammar', act: 'grammar', letter: 'G', title: 'Gramer', sub: 'Grammar · kartlarla öğren + mini test' },
    { view: 'speaking', act: 'speaking', letter: 'S', title: 'Speaking', sub: 'Konuşma · IELTS soruları' },
    { view: 'cloze', act: 'cloze', letter: 'B', title: 'Boşluk Doldur', sub: 'Cloze · cümle tamamlama' }
  ];
  var RATES = [
    { id: 'slow', label: 'Yavaş', value: 0.72 },
    { id: 'normal', label: 'Normal', value: 0.92 },
    { id: 'fast', label: 'Hızlı', value: 1.15 }
  ];
  var SIZES = [
    { id: 'normal', label: 'Normal' },
    { id: 'large', label: 'Büyük' }
  ];
  var STORE_KEY = 'kelime.v2';
  var OLD_KEY = 'kelime.v1';
  var BACKUP_KEY = 'kelime.backup.v1';
  var FIRST_SEEN_KEY = 'kelime.firstseen.v1';
  var BACKUP_HINT_KEY = 'kelime.backuphint.v1';
  var INSTALL_HINT_KEY = 'kelime.installhint.v1';
  var REMIND_KEY = 'kelime.remind.v1';
  var BACKUP_REMIND_DAYS = 14;
  var BACKUP_HINT_DELAY_DAYS = 3;
  var HINT_SNOOZE_DAYS = 7;
  var GOAL_PRESETS = [10, 20, 30, 50];
  var BOX_DAYS = [0, 1, 3, 7, 14, 30, 60]; // aralıklı tekrar: kutu → sonraki tekrar günü
  var KNOWN_BOX = core.KNOWN_BOX; // bir kelime 3. kutuya ulaşınca (3 doğru) "öğrenildi" sayılır
  var DAY_LABELS = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  var LIST_FILTERS = [
    { id: 'all', label: 'Tümü' },
    { id: 'new', label: 'Yeni' },
    { id: 'learning', label: 'Öğreniliyor' },
    { id: 'known', label: 'Öğrenilen' },
    { id: 'wrong', label: 'Yanlışlar' },
    { id: 'fav', label: 'Favoriler' }
  ];
  var THEMES = [
    { id: 'system', label: 'Sistem' },
    { id: 'light', label: 'Açık' },
    { id: 'dark', label: 'Koyu' }
  ];

  var CAN_SPEAK = ('speechSynthesis' in window) && ('SpeechSynthesisUtterance' in window);
  var SPEECH_REC = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  var ICON_BACK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>';
  var ICON_CHEV = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  var ICON_MIC = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 10.5a6.5 6.5 0 0 0 13 0M12 17v4.5M8.5 21.5h7"/></svg>';
  var ICON_SPEAK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
  var ICON_STAR = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.9L12 3.5Z"/></svg>';

  /* ---------- Yardımcılar ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function pad2(n) { return core.pad2(n); }

  function todayStr() { return core.dateStr(new Date()); }

  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(sec / 60), s = sec % 60;
    return pad2(m) + ':' + pad2(s);
  }

  function addDays(dateStr, n) { return core.addDays(dateStr, n); }

  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function normTr(s) { return core.normTr(s); }
  function normAnswer(s) { return core.normAnswer(s); }
  function normForeign(s) { return core.normForeign(s); }
  function editDistance(a, b) { return core.editDistance(a, b); }
  function foldTr(s) { return core.foldTr(s); }

  function levelById(id) {
    for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].id === id) return LEVELS[i];
    return LEVELS[0];
  }

  function langLevels(lang) {
    return LEVELS.filter(function (l) { return l.lang === lang; });
  }

  function data(id) {
    var v = window.VOCAB && window.VOCAB[id];
    return Array.isArray(v) ? v : [];
  }

  /* Dil verileri seçilince yüklenir: açılışta yalnızca etkin dilin dosyaları gelir. */
  var DATA_FILES = {
    en: ['en-b1', 'en-b2', 'en-c1', 'en-c2', 'en-ielts', 'en-ielts2', 'en-business', 'en-collocations', 'en-phrasal', 'en-phrases', 'en-idioms'],
    de: ['de-a1', 'de-a2', 'de-b1', 'de-b2', 'de-c1', 'de-business', 'de-verbs', 'de-phrases'],
    zh: ['zh-a1', 'zh-a2', 'zh-b1', 'zh-b2', 'zh-c1', 'zh-business', 'zh-verbs', 'zh-phrases'],
    ko: ['ko-a1', 'ko-a2', 'ko-b1', 'ko-b2', 'ko-c1', 'ko-business', 'ko-verbs', 'ko-phrases']
  };
  var loadedLangs = {};

  function isLangDataLoaded(lang) {
    if (loadedLangs[lang]) return true;
    var list = DATA_FILES[lang] || [];
    if (!list.length) return true;
    return !!(window.VOCAB && Array.isArray(window.VOCAB[list[0]]));
  }

  function loadLangData(lang) {
    if (isLangDataLoaded(lang)) { loadedLangs[lang] = true; return Promise.resolve(); }
    var list = DATA_FILES[lang] || [];
    return Promise.all(list.map(function (id) {
      return new Promise(function (resolve) {
        if (window.VOCAB && Array.isArray(window.VOCAB[id])) { resolve(); return; }
        var s = document.createElement('script');
        s.src = './assets/data/' + id + '.js';
        s.onload = function () { resolve(); };
        s.onerror = function () { resolve(); };
        document.head.appendChild(s);
      });
    })).then(function () { loadedLangs[lang] = true; });
  }

  function exampleHTML(e, lang) {
    return e && e.ex ? '<p class="word-ex" lang="' + esc(lang) + '">' + esc(e.ex) + '</p>' : '';
  }

  function cleanWord(w) { return core.cleanWord(w); }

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

  function getGoal() { return db.settings.goal || 20; }

  function lstate(id) {
    if (!db.levels[id]) db.levels[id] = { known: {}, wrong: {}, srs: {}, fav: {} };
    var st = db.levels[id];
    if (!st.known) st.known = {};
    if (!st.wrong) st.wrong = {};
    if (!st.srs) st.srs = {};
    if (!st.fav) st.fav = {};
    return st;
  }

  function isLearning(e, st) {
    return !!(e && st && st.srs && st.srs[e.w] &&
      !(st.known && st.known[e.w]) && !(st.wrong && st.wrong[e.w]));
  }

  /* Günlük hedefe ulaşılan gün sayısı: şu anki seri ve en uzun seri */
  function streakInfo() {
    return core.streakInfo(db.days, todayStr(), getGoal());
  }

  function isDue(e, st) {
    return core.isDue(e, st, todayStr());
  }

  function dueCount(levelId) {
    var st = db.levels[levelId];
    if (!st) return 0;
    var n = 0;
    var arr = data(levelId);
    for (var i = 0; i < arr.length; i++) if (isDue(arr[i], st)) n++;
    return n;
  }

  var state = {
    view: 'home',
    lang: db.lastLang,
    levelId: null,
    query: '',
    listFilter: 'all',
    listLimit: LIST_PAGE,
    quiz: null,
    cards: null,
    timer: null,
    tick: null,
    homeScroll: 0,
    navOpen: false,
    speaking: { topicId: null, text: '', result: '', loading: false, listening: false },
    cloze: { idx: 0, score: 0, total: 0, done: false, answered: false, chosen: null },
    clozeLevel: 'all',
    grammar: { topicId: null, phase: 'topics', card: 0, idx: 0, score: 0, total: 0, done: false, answered: false, chosen: null, items: null },
    speakingLang: null,
    clozeLang: null,
    grammarLang: null
  };

  /* ---------- Bölüm dili (Gramer, Speaking, Boşluk Doldur) ---------- */
  function contentLang(kind) {
    var l = state[kind + 'Lang'];
    if (!LANGS[l]) l = LANGS[state.lang] ? state.lang : 'en';
    return l;
  }

  function contentTopics(kind) {
    var lang = contentLang(kind);
    var arr;
    if (kind === 'grammar') arr = lang === 'de' ? window.GRAMMAR_TOPICS_DE : lang === 'zh' ? window.GRAMMAR_TOPICS_ZH : lang === 'ko' ? window.GRAMMAR_TOPICS_KO : window.GRAMMAR_TOPICS;
    else if (kind === 'cloze') arr = lang === 'de' ? window.CLOZE_QUESTIONS_DE : lang === 'zh' ? window.CLOZE_QUESTIONS_ZH : lang === 'ko' ? window.CLOZE_QUESTIONS_KO : window.CLOZE_QUESTIONS;
    else arr = lang === 'de' ? window.SPEAKING_TOPICS_DE : lang === 'zh' ? window.SPEAKING_TOPICS_ZH : lang === 'ko' ? window.SPEAKING_TOPICS_KO : window.SPEAKING_TOPICS;
    return Array.isArray(arr) ? arr : [];
  }

  function langChipsHTML(act, kind) {
    var cur = contentLang(kind);
    return '<div class="qtype-row content-langs" role="group" aria-label="Dil seçimi">' +
      [['en', 'İngilizce'], ['de', 'Almanca'], ['zh', 'Çince'], ['ko', 'Korece']].map(function (x) {
        return '<button class="qtype-chip' + (cur === x[0] ? ' is-on' : '') + '" type="button" aria-pressed="' + (cur === x[0]) + '" data-act="' + act + '" data-lang="' + x[0] + '">' + x[1] + '</button>';
      }).join('') +
    '</div>';
  }

  /* ---------- Telaffuz ---------- */
  var voices = [];
  var speechUnlocked = false;

  function loadVoices() {
    if (!CAN_SPEAK) return;
    try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; }
  }

  function speak(text, lang, fromGesture) {
    if (!CAN_SPEAK) return;
    if (fromGesture) speechUnlocked = true;
    try {
      if (!voices.length) loadVoices();
      var synth = window.speechSynthesis;
      synth.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = (LANGS[lang] || LANGS.en).speech;
      var rateVal = 0.92;
      for (var r = 0; r < RATES.length; r++) if (RATES[r].id === db.settings.rate) rateVal = RATES[r].value;
      u.rate = rateVal;
      var prefix = lang || 'en';
      var pick = null;
      for (var i = 0; i < voices.length; i++) {
        var vl = (voices[i].lang || '').toLowerCase();
        if (vl.indexOf(prefix) === 0) { pick = voices[i]; if (voices[i].localService) break; }
      }
      if (pick) u.voice = pick;
      synth.speak(u);
    } catch (e) { /* ses yoksa sessizce geç */ }
  }

  if (CAN_SPEAK) {
    loadVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    }
  }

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
    return '<article class="level-card">' +
      '<button class="level-main" data-act="start" data-level="' + l.id + '" aria-label="' + esc(l.code + ' ' + l.name + ' testine başla') + '">' +
        '<span class="level-code' + (l.code.length > 3 ? ' is-word' : '') + '">' + esc(l.code) + '</span>' +
        '<span class="level-info">' +
          '<span class="level-name">' + esc(l.name) + '</span>' +
          '<span class="level-desc">' + esc(l.desc) + '</span>' +
          '<span class="bar"><i style="width:' + pct + '%"></i></span>' +
          '<span class="level-meta">' + known + ' / ' + arr.length + ' kelime öğrenildi' + (learning ? ' · ' + learning + ' öğreniliyor' : '') + '</span>' +
        '</span>' +
        '<span class="level-arrow" aria-hidden="true">›</span>' +
      '</button>' +
      '<div class="level-foot">' +
        (due ? '<button class="chip-btn is-review" data-act="review" data-level="' + l.id + '">Tekrar zamanı · ' + due + '</button>' : '') +
        '<button class="chip-btn" data-act="list" data-level="' + l.id + '">Kelime listesi (' + arr.length + ')</button>' +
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

  function dailyWordHTML() {
    var dw = dailyWord(state.lang);
    if (!dw) return '';
    var e = dw.e, lv = dw.l;
    return '<div class="daily-card">' +
      '<div class="daily-head"><span class="daily-lab">Günün kelimesi</span><span class="lang-chip">' + esc(LANGS[lv.lang].label) + ' · ' + esc(lv.code) + '</span></div>' +
      '<div class="daily-body">' +
        '<div class="daily-main">' +
          '<div class="daily-word-row"><h2 class="daily-word" lang="' + lv.lang + '">' + formatWord(e) + '</h2>' + posHTML(e) + '</div>' +
          '<p class="daily-tr">' + esc(e.tr) + '</p>' +
          (e.ex ? '<p class="daily-ex" lang="' + lv.lang + '">' + esc(e.ex) + '</p>' : '') +
        '</div>' +
        (CAN_SPEAK ? '<button class="speak-btn" data-act="speak-daily" data-w="' + esc(e.w) + '" data-lang="' + lv.lang + '" aria-label="Günün kelimesini dinle">' + ICON_SPEAK + '</button>' : '') +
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
    var streak = streakInfo();
    var weakCount = weakItems(lang).length;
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
      '<div class="goal-box' + (goalDone ? ' is-done' : '') + '">' +
        '<div class="goal-top"><span class="goal-lab">Günlük hedef' + (streak.cur > 0 ? ' · ' + streak.cur + ' günlük seri' : '') + '</span><span class="goal-num">' + today + ' / ' + goal + (goalDone ? ' · Tamam ✓' : '') + '</span></div>' +
        '<div class="bar"><i style="width:' + goalPct + '%"></i></div>' +
      '</div>' +
      '<div class="quick-row">' +
        '<button class="quick-btn" data-act="stats">İstatistikler</button>' +
        '<button class="quick-btn" data-act="settings">Ayarlar ve yedek</button>' +
      '</div>' +
      homeHintsHTML() +
      '<div class="lang-switch" role="tablist" aria-label="Dil seçimi">' + tabs + '</div>' +
      dailyWordHTML() +
      '<h2 class="section-title section-title-sm">Soru türü</h2>' +
      '<div class="qtype-row" role="group" aria-label="Soru türü">' + qtypeRow + '</div>' +
      '<div class="mode-row">' +
        '<button class="mode-btn" data-act="exam"><span class="mode-title">Deneme Sınavı</span><span class="mode-sub">' + EXAM_COUNT + ' soru · karışık türler · süreli</span></button>' +
        '<button class="mode-btn" data-act="cards"><span class="mode-title">Kelime Kartları</span><span class="mode-sub">' + CARD_ROUND + ' kart · bil / bilmiyorum</span></button>' +
        (weakCount ? '<button class="mode-btn mode-wide" data-act="weak-run"><span class="mode-title">Zayıf Kelimeleri Çalış</span><span class="mode-sub">' + weakCount + ' kelime · yanlış yaptıkların</span></button>' : '') +
      '</div>' +
      '<button class="mix-btn" data-act="mix" data-level="' + lvls[0].id + '">' +
        '<span><span class="mix-title">Karma Çalış</span><span class="mix-sub">' + LANGS[lang].label + ' · tüm seviyelerden ' + ROUND_MIX + ' soru · ' + QTYPES[qtype].label + '</span></span>' +
        '<span class="mix-arrow" aria-hidden="true">→</span>' +
      '</button>' +
      '<h2 class="section-title">Seviyeler</h2>' +
      '<div class="level-list">' + lvls.map(levelCardHTML).join('') + '</div>' +
      '<p class="foot-note">Bir kelimeyi aralıklı tekrarda 3 kez doğru bilince (3. kutuya ulaşınca) “öğrenildi” sayılır. Yanlış bilinenler tekrar listesine eklenir. İlerlemen yalnızca bu cihazda saklanır.</p>' +
    '</section>';
  }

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
        '<button class="skip-btn" data-act="skip">Bilmiyorum, cevabı göster</button>' +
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
          return '<li class="wrong-item"><span class="wrong-w" lang="' + lg + '">' + formatWord({ w: x.w, py: x.py, rom: x.rom }) + '</span><span class="wrong-tr">' + esc(x.tr) + '</span></li>';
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

  /* ---------- HTML: Kelime listesi ---------- */
  function listFiltered(lv) {
    var st = db.levels[lv.id] || { known: {}, wrong: {}, srs: {}, fav: {} };
    var q = foldTr(state.query.trim());
    var f = state.listFilter;
    return data(lv.id).filter(function (e) {
      if (q && foldTr(e.w).indexOf(q) === -1 && foldTr(e.tr).indexOf(q) === -1 && foldTr(e.ex || '').indexOf(q) === -1) return false;
      var isKnown = !!(st.known && st.known[e.w]);
      var isWrong = !!(st.wrong && st.wrong[e.w]);
      var isFav = !!(st.fav && st.fav[e.w]);
      if (f === 'known') return isKnown;
      if (f === 'wrong') return isWrong;
      if (f === 'fav') return isFav;
      if (f === 'learning') return isLearning(e, st);
      if (f === 'new') return !isKnown && !isWrong && !(st.srs && st.srs[e.w]);
      return true;
    });
  }

  function listItemsHTML(lv) {
    var st = db.levels[lv.id] || { known: {}, wrong: {}, srs: {}, fav: {} };
    var arr = listFiltered(lv);
    if (!arr.length) return '<li class="empty">Sonuç bulunamadı.</li>';
    var shown = arr.slice(0, state.listLimit);
    return shown.map(function (e) {
      var cls = (st.known && st.known[e.w]) ? ' is-known' : (st.wrong && st.wrong[e.w]) ? ' is-wrong' : isLearning(e, st) ? ' is-learning' : '';
      var isFav = !!(st.fav && st.fav[e.w]);
      return '<li class="w-item">' +
        '<button class="w-row' + cls + '" data-act="speak" data-w="' + esc(e.w) + '" data-lang="' + lv.lang + '" aria-label="' + esc(e.w + ' — ' + e.tr + '. Telaffuzu dinle.') + '">' +
          '<span class="w-dot" aria-hidden="true"></span>' +
          '<span class="w-main">' +
            '<span class="w-top"><span class="w-word" lang="' + lv.lang + '">' + formatWord(e) + '</span>' + posHTML(e) + '</span>' +
            '<span class="w-tr">' + esc(e.tr) + '</span>' +
            (e.ex ? '<span class="w-ex" lang="' + lv.lang + '">' + esc(e.ex) + '</span>' : '') +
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
      '</header>' +
      '<h1 class="print-title">Kelime · ' + esc(LANGS[lv.lang].label) + ' ' + esc(lv.code) + '</h1>' +
      '<input id="list-search" class="list-search" type="search" placeholder="Kelime veya anlam ara..." autocomplete="off" spellcheck="false" aria-label="Kelime ara" value="' + esc(state.query) + '">' +
      '<div class="qtype-row list-filter" role="group" aria-label="Kelime durumuna göre filtrele">' +
        LIST_FILTERS.map(function (fl) {
          return '<button class="qtype-chip' + (state.listFilter === fl.id ? ' is-on' : '') + '" aria-pressed="' + (state.listFilter === fl.id) + '" data-act="filter" data-filter="' + fl.id + '">' + fl.label + '</button>';
        }).join('') +
      '</div>' +
      (favCount ? '<button class="btn btn-ghost run-btn" data-act="fav-run" data-level="' + lv.id + '">Favorileri çalış (' + Math.min(favCount, ROUND) + ')</button>' : '') +
      '<ul class="word-list" id="word-list">' + listItemsHTML(lv) + '</ul>' +
      '<div id="list-foot">' + listPagerHTML(lv) + '</div>' +
    '</section>';
  }

  /* ---------- HTML: İstatistikler ---------- */
  function statWordRow(x) {
    return '<li class="stat-word">' +
      '<span class="stat-word-main">' +
        '<span class="w-word" lang="' + x.l.lang + '">' + formatWord(x.e) + '</span>' +
        '<span class="w-tr">' + esc(x.e.tr) + '</span>' +
      '</span>' +
      '<span class="pos-chip">' + esc(x.l.code) + '</span>' +
    '</li>';
  }

  function statsHTML() {
    var lang = state.lang;
    var lvls = langLevels(lang);
    var today = todayStr();
    var total = 0, known = 0, due = 0, okAll = 0, badAll = 0;
    var weak = [], strong = [];

    lvls.forEach(function (l) {
      var arr = data(l.id);
      var st = db.levels[l.id];
      total += arr.length;
      if (!st) return;
      arr.forEach(function (e) {
        var s = st.srs && st.srs[e.w];
        var isKnown = !!(st.known && st.known[e.w]);
        if (isKnown) known++;
        if (isDue(e, st)) due++;
        if (s) {
          okAll += s.ok || 0;
          badAll += s.bad || 0;
        }
        if (!isKnown && s && (s.bad || 0) >= 1) {
          weak.push({ e: e, l: l, s: s });
        }
        if (isKnown && s && (s.ok || 0) >= 3) {
          strong.push({ e: e, l: l, s: s });
        }
      });
    });

    weak.sort(function (a, b) { return (b.s.bad || 0) - (a.s.bad || 0) || (a.s.ok || 0) - (b.s.ok || 0); });
    strong.sort(function (a, b) { return (b.s.ok || 0) - (a.s.ok || 0); });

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
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Zayıf kelimeler</h3>' +
        '<p class="panel-desc">En çok yanlış yapılanlar önce gelir.</p>' +
        weakHTML +
        (weak.length ? '<button class="btn btn-ghost run-btn" data-act="weak-run">Zayıf kelimeleri çalış (' + Math.min(weak.length, ROUND) + ')</button>' : '') +
      '</div>' +
      '<div class="panel">' +
        '<h3 class="panel-title">Güçlü kelimeler</h3>' +
        '<p class="panel-desc">En çok doğru bilinen kelimeler.</p>' +
        strongHTML +
      '</div>' +
      extraStatsHTML() +
    '</section>';
  }

  /* ---------- Günlük hatırlatıcı ---------- */
  function reminderTimeValid(t) {
    return typeof t === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(t);
  }

  function reminderPermission() {
    if (typeof Notification === 'undefined') return 'unsupported';
    return Notification.permission || 'default';
  }

  function wantReminderPermission() {
    if (typeof Notification === 'undefined' || typeof Notification.requestPermission !== 'function') return;
    if (Notification.permission !== 'default') return;
    try {
      var p = Notification.requestPermission(function () {
        if (state.view === 'settings') render();
        checkReminder();
      });
      if (p && typeof p.then === 'function') p.then(function () {
        if (state.view === 'settings') render();
        checkReminder();
      });
    } catch (e) { /* yok say */ }
  }

  function remindedToday() {
    try { return localStorage.getItem(REMIND_KEY) === todayStr(); } catch (e) { return false; }
  }

  function markReminded() {
    try { localStorage.setItem(REMIND_KEY, todayStr()); } catch (e) { /* yok say */ }
  }

  function reminderDue(now) {
    if (!db.settings.reminder) return false;
    if ((db.daily.count || 0) >= getGoal()) return false;
    if (remindedToday()) return false;
    var t = db.settings.reminderTime || '20:00';
    if (!reminderTimeValid(t)) t = '20:00';
    var hm = pad2(now.getHours()) + ':' + pad2(now.getMinutes());
    return hm >= t;
  }

  function systemNotify(title, body, tag) {
    if (reminderPermission() !== 'granted') return false;
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.ready) {
        navigator.serviceWorker.ready.then(function (reg) {
          if (reg && typeof reg.showNotification === 'function') {
            try {
              reg.showNotification(title, {
                body: body,
                tag: tag,
                icon: './assets/icon-192.png',
                badge: './assets/icon-192.png'
              });
            } catch (e) { /* yok say */ }
          }
        }).catch(function () { /* yok say */ });
        return true;
      }
    } catch (e) { /* yok say */ }
    try { new Notification(title, { body: body, tag: tag }); return true; } catch (e) { return false; }
  }

  function showReminderBar(msg) {
    if (document.getElementById('reminder-bar')) return;
    var bar = document.createElement('div');
    bar.id = 'reminder-bar';
    bar.className = 'update-bar reminder-bar' + (document.getElementById('sw-update') ? ' is-stacked' : '');
    bar.setAttribute('role', 'status');
    bar.innerHTML = '<span>' + esc(msg) + '</span>' +
      '<span class="reminder-actions">' +
        '<button class="update-btn" type="button" data-rem="start">Başla</button>' +
        '<button class="reminder-close" type="button" data-rem="close" aria-label="Hatırlatmayı kapat">×</button>' +
      '</span>';
    bar.addEventListener('click', function (ev) {
      var t = ev.target.closest ? ev.target.closest('[data-rem]') : null;
      if (!t) return;
      bar.remove();
      if (t.dataset.rem === 'start') goHome();
    });
    document.body.appendChild(bar);
  }

  function checkReminder() {
    if (ensureDaily()) {
      saveDB();
      if (state.view === 'home' || state.view === 'stats') render();
    }
    if (state.view === 'quiz' || state.view === 'cards') return;
    var now = new Date();
    if (!reminderDue(now)) return;
    markReminded();
    var left = Math.max(0, getGoal() - (db.daily.count || 0));
    var msg = 'Bugün hedefine ' + left + ' soru kaldı (' + (db.daily.count || 0) + ' / ' + getGoal() + '). Serini sürdürmek için birkaç soru çöz.';
    systemNotify('Kelime · Günlük hatırlatma', msg, 'kelime-gunluk-hatirlatma');
    showReminderBar(msg);
  }

  function testReminder() {
    var t = db.settings.reminderTime || '20:00';
    var msg = 'Hatırlatıcı testi · Saat ' + t + '. Günlük hedefin tamamlanmadıysa bu saatte hatırlatılacaksın.';
    systemNotify('Kelime · Hatırlatma testi', msg, 'kelime-hatirlatici-test');
    showReminderBar(msg);
  }

  function reminderPanelHTML() {
    var on = !!db.settings.reminder;
    var time = reminderTimeValid(db.settings.reminderTime) ? db.settings.reminderTime : '20:00';
    var streak = streakInfo();
    var perm = reminderPermission();
    var permNote = '';
    if (on) {
      if (perm === 'granted') permNote = 'Sistem bildirimi izni açık.';
      else if (perm === 'denied') permNote = 'Bildirim izni kapalı. Hatırlatma, uygulamayı açtığında ekranda gösterilir.';
      else if (perm === 'unsupported') permNote = 'Bu tarayıcı sistem bildirimini desteklemiyor. Hatırlatma, uygulamayı açtığında ekranda gösterilir.';
      else permNote = 'Bildirim izni verilmedi. Hatırlatma, uygulamayı açtığında ekranda gösterilir.';
    }
    return '<div class="panel" id="reminder-panel">' +
      '<h3 class="panel-title">Günlük seri ve hatırlatma</h3>' +
      '<p class="panel-desc">Şu anki seri: <strong>' + streak.cur + ' gün</strong> · En uzun seri: <strong>' + streak.best + ' gün</strong>. Belirlediğin saatte günlük hedefi tamamlamadıysan hatırlatır.</p>' +
      '<div class="qtype-row">' +
        '<button class="qtype-chip' + (on ? ' is-on' : '') + '" aria-pressed="' + on + '" data-act="reminder-toggle">' + (on ? 'Hatırlatma açık' : 'Hatırlatma kapalı') + '</button>' +
      '</div>' +
      (on
        ? '<label class="field-label" for="reminder-time">Hatırlatma saati</label>' +
          '<input id="reminder-time" class="write-input" type="time" value="' + esc(time) + '">' +
          '<div class="btn-row btn-row-tight">' +
            '<button class="btn btn-ghost" type="button" data-act="reminder-test">Hatırlatıcıyı test et</button>' +
          '</div>' +
          '<p class="panel-note">' + esc(permNote) + '</p>'
        : '<p class="panel-note">Açtığında hatırlatma saatini seçebilirsin. Hatırlatma yalnızca bu cihazda çalışır; veri sunucuya gönderilmez.</p>') +
    '</div>';
  }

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
        '</div>' +
        '<input id="import-file" type="file" accept="application/json,.json" hidden>' +
        '<details class="paste-box">' +
          '<summary>Yedek metnini yapıştır</summary>' +
          '<textarea id="backup-paste" class="write-input paste-area" spellcheck="false" placeholder="Yedek JSON metnini buraya yapıştır"></textarea>' +
          '<button class="btn btn-ghost run-btn" data-act="import-text">Metinden yükle</button>' +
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

  function backupPayload() {
    var data = backupData();
    return { app: 'kelime', version: 2, exportedAt: new Date().toISOString(), data: data, hash: core.backupHash(data) };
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
    var payload = backupPayload();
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
    var payload = backupPayload();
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
      hash: parsed && typeof parsed.hash === 'string' ? parsed.hash : ''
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

  function applyBackupText(text) {
    var parsed = parseBackup(text);
    if (!parsed) {
      window.alert('Bu metin geçerli bir Kelime yedeği değil.');
      return false;
    }
    var sum = core.backupSummary(parsed.data);
    var when = backupDateLabel(parsed.exportedAt);
    var msg = 'Yedekte ' + sum.words + ' kelime kaydı var' + (when ? ' (' + when + ')' : '') + '.';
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
    db = normalizeDB(parsed.data);
    // API anahtarı yedekten gelmez; yalnızca bu cihazda kalır.
    db.settings.openaiKey = keepKey;
    saveDB();
    window.alert('Yedek geri yüklendi.');
    location.reload();
    return true;
  }

  function importBackup(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () { applyBackupText(reader.result); };
    reader.onerror = function () { window.alert('Dosya okunamadı.'); };
    reader.readAsText(file);
  }

  function resetAll() {
    if (!window.confirm('Tüm ilerlemen ve ayarların silinecek. Emin misin?')) return;
    db = freshDB();
    saveDB();
    location.reload();
  }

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
        '</div>' +
        (c.revealed
          ? '<div class="flash-answer"><span class="flash-lab">Türkçe anlamı</span><p class="flash-tr">' + esc(e.tr) + '</p>' +
            (e.ex ? '<p class="flash-ex" lang="' + lv.lang + '">' + esc(e.ex) + '</p>' : '') + '</div>'
          : '<p class="q-hint flash-hint">Anlamını hatırlamaya çalış, sonra cevabı gör.</p>') +
      '</article>' +
      '<div class="btn-row">' +
        (!c.revealed
          ? '<button class="btn btn-primary" data-act="card-show">Cevabı Göster</button>'
          : '<button class="btn btn-primary" data-act="card-yes">Biliyorum</button>' +
            '<button class="btn btn-ghost" data-act="card-no">Bilmiyorum</button>') +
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

  /* ---------- Render ---------- */
  var app = document.getElementById('app');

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
      ? 'You are a German (DaF) speaking examiner for levels B1 to C1. Evaluate the following German answer for the topic "' + (topic ? topic.topic : '') + '". Give: an estimated level (B1, B2 or C1), and concise feedback in Turkish (strengths + improvements). Answer in Turkish.' + questions + '\n\nAnswer:\n' + text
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
    var sub = lang === 'de' ? 'Almanca · B1-C1' : lang === 'zh' ? 'Çince · A1-C1' : lang === 'ko' ? 'Korece · A1-C1' : 'IELTS Part 1-2-3';
    var head = sectionHeaderHTML('speaking', 'Speaking', (topics.length ? topics.length + ' konu' : 'Konuşma') + ' · ' + sub);
    var chips = langChipsHTML('speaking-lang', 'speaking');
    if (!topics.length) {
      return '<section class="view" data-view="speaking">' + head + chips +
        '<div class="panel"><p class="panel-desc">Konuşma konusu bulunamadı.</p></div></section>';
    }
    if (!sp.topicId) sp.topicId = topics[0].id;
    var selected = topics.filter(function (t) { return t.id === sp.topicId; })[0] || topics[0];
    if (selected && sp.topicId !== selected.id) sp.topicId = selected.id;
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
    return '<section class="view" data-view="speaking">' + head + chips +
      '<div class="panel"><label class="field-label" for="speaking-topic">Konu seç</label><select id="speaking-topic" class="write-input select-input">' + topicOpts + '</select></div>' +
      '<div class="panel">' + topicBody +
        '<label class="field-label speaking-label" for="speaking-text">Cevabın</label>' +
        '<textarea id="speaking-text" class="write-input speaking-area" spellcheck="true" placeholder="' + (lang === 'de' ? 'Almanca' : lang === 'zh' ? 'Çince' : lang === 'ko' ? 'Korece' : 'İngilizce') + ' cevabını buraya yaz veya mikrofonla söyle...">' + esc(sp.text) + '</textarea>' +
        (hasKey ? '' : '<p class="panel-note">Puanlama için Ayarlar’dan OpenAI API anahtarı girmen gerekir. Anahtarsız da yazıp pratik yapabilirsin.</p>') +
        '<div class="btn-row btn-row-tight">' +
          '<button class="btn btn-primary" type="button" data-act="speaking-score"' + (sp.loading ? ' aria-disabled="true"' : '') + '>' + (sp.loading ? 'Puanlanıyor...' : 'Puanla') + '</button>' +
          micBtn +
          (hasKey ? '' : '<button class="btn btn-ghost" type="button" data-act="settings">Ayarları aç</button>') +
        '</div>' +
        resultHTML +
      '</div>' +
    '</section>';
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
    if (!filtered.length) filtered = all.slice();
    var items = shuffle(filtered).slice(0, CLOZE_ROUND);
    state.cloze = { idx: 0, score: 0, total: items.length, done: false, answered: false, chosen: null, items: items, level: state.clozeLevel };
    state.view = 'cloze';
    if (entered) { rememberHomeScroll(); pushHistory(); scrollTop(); }
    render();
  }

  function clozeFilterHTML(cur) {
    var levels = ['all'].concat(clozeLevels());
    return '<div class="qtype-row cloze-levels" role="group" aria-label="Seviye filtresi">' +
      levels.map(function (lv) {
        return '<button class="qtype-chip' + (cur === lv ? ' is-on' : '') + '" type="button" aria-pressed="' + (cur === lv) + '" data-act="cloze-level" data-level="' + lv + '">' + (lv === 'all' ? 'Tümü' : lv) + '</button>';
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
    if (!c || !c.items || !c.items.length) {
      return '<section class="view" data-view="cloze">' + head + chips + filter +
        '<div class="panel"><p class="panel-desc">Boşluk doldurma sorusu bulunamadı.</p></div></section>';
    }
    if (c.done) {
      var pct = c.total ? Math.round((c.score / c.total) * 100) : 0;
      return '<section class="view" data-view="cloze">' + head + chips + filter +
        '<article class="result"><div class="ring" style="--p:' + pct + '"><div class="ring-inner"><div><div class="ring-num">%' + pct + '</div><div class="ring-lab">' + c.score + '/' + c.total + '</div></div></div></div>' +
        '<h2 class="result-title">Tur bitti</h2><p class="result-sub">' + c.total + ' cümlenin ' + c.score + ' tanesini doğru tamamladın.</p>' +
        '<div class="btn-row"><button class="btn btn-primary" type="button" data-act="cloze">Yeni Tur</button><button class="btn btn-ghost" type="button" data-act="home">Ana Sayfa</button></div></article></section>';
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
    return '<section class="view" data-view="cloze">' + head + chips + filter +
      '<div class="section-progress"><div class="q-meta-row"><span class="quiz-title">Cümle tamamlama' + (it.level ? ' · ' + esc(it.level) : '') + '</span><span class="q-count">' + (c.idx + 1) + ' / ' + c.total + '</span></div><div class="bar"><i style="width:' + pct + '%"></i></div></div>' +
      '<div class="quiz-card"><p class="q-word" style="font-size:1.1rem;line-height:1.5" lang="' + lang + '">' + esc(it.sentence.replace('___', '_____')) + '</p></div>' +
      '<div class="options">' + opts + '</div>' + fb +
      (c.answered ? '<div class="btn-row btn-row-tight"><button class="btn btn-primary" type="button" data-act="cloze-next">' + (c.idx + 1 < c.total ? 'Sonraki' : 'Sonuç') + '</button></div>' : '') +
    '</section>';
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
      items: null
    };
  }

  function grammarLessonCards(topic) {
    var map = window.GRAMMAR_LESSONS;
    var explicit = map && topic && Array.isArray(map[topic.id]) ? map[topic.id] : null;
    return core.grammarLessonCards(topic, explicit);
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
      items: items
    };
    state.view = 'grammar';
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
      var cardNo = hasCard ? Math.max(0, Math.min(st.card, Math.max(0, cardCount - 1))) + 1 : 0;
      var lessonLabel = read ? 'Ders okundu ✓' : hasCard ? cardNo + '/' + cardCount + ' kart' : 'Ders henüz okunmadı';
      return '<button class="grammar-topic-card" type="button" data-act="grammar" data-topic="' + esc(t.id) + '">' +
        '<span class="gt-top"><span class="gt-level">' + esc(t.level) + '</span><span class="gt-meta">' + cardCount + ' kart · ' + qn + ' soru</span></span>' +
        '<strong class="gt-title">' + esc(t.title) + '</strong>' +
        '<span class="gt-status">' +
          '<span class="gt-lesson-state' + (read ? ' is-read' : '') + '">' + esc(lessonLabel) + '</span>' +
          '<span class="gt-progress' + (st && st.answered ? ' has-progress' : '') + '">' + esc(progress) + '</span>' +
        '</span>' +
        '<span class="gt-arrow" aria-hidden="true">›</span>' +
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

  function grammarHTML() {
    var topics = contentTopics('grammar');
    var lang = contentLang('grammar');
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
    if (g.phase === 'topics' || !topic) {
      return '<section class="view" data-view="grammar">' + head + chips + grammarTopicsHTML(topics) + '</section>';
    }
    if (g.phase === 'lesson') {
      return '<section class="view" data-view="grammar">' + head + grammarTopicBarHTML(topic, false) + grammarLessonHTML(topic, lang) + '</section>';
    }
    if (!g.items || !g.items.length) {
      return '<section class="view" data-view="grammar">' + head + grammarTopicBarHTML(topic, true) +
        '<div class="panel"><p class="panel-desc">Bu konu için mini test henüz eklenmemiş.</p></div></section>';
    }
    if (g.done) {
      var pct = g.total ? Math.round((g.score / g.total) * 100) : 0;
      return '<section class="view" data-view="grammar">' + head + grammarTopicBarHTML(topic, true) +
        '<article class="result"><div class="ring" style="--p:' + pct + '"><div class="ring-inner"><div><div class="ring-num">%' + pct + '</div><div class="ring-lab">' + g.score + '/' + g.total + '</div></div></div></div>' +
        '<h2 class="result-title">Mini test bitti</h2><p class="result-sub">' + esc(topic.title) + '</p>' +
        '<div class="btn-row"><button class="btn btn-primary" type="button" data-act="grammar-quiz" data-topic="' + esc(topic.id) + '">Testi Tekrar Çöz</button><button class="btn btn-ghost" type="button" data-act="grammar-lesson" data-topic="' + esc(topic.id) + '">Konuyu Tekrar Oku</button><button class="btn btn-ghost" type="button" data-act="grammar-topics">Konulara Dön</button></div></article></section>';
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
      (g.answered ? '<div class="btn-row btn-row-tight"><button class="btn btn-primary" type="button" data-act="grammar-next">' + (g.idx + 1 < g.total ? 'Sonraki' : 'Sonuç') + '</button></div>' : '') +
    '</section>';
  }

  function render() {
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    if (state.tick) { clearInterval(state.tick); state.tick = null; }
    if (ensureDaily()) saveDB();
    var html = '';
    if (state.view === 'quiz' && state.quiz) html = quizHTML();
    else if (state.view === 'result' && state.quiz) html = resultHTML();
    else if (state.view === 'cards' && state.cards) html = cardHTML();
    else if (state.view === 'list' && state.levelId) html = listHTML();
    else if (state.view === 'stats') html = statsHTML();
    else if (state.view === 'settings') html = settingsHTML();
    else if (state.view === 'speaking') html = speakingHTML();
    else if (state.view === 'cloze') html = clozeHTML();
    else if (state.view === 'grammar') html = grammarHTML();
    else html = homeHTML();
    app.innerHTML = html;
    if (state.view === 'grammar' && state.grammar.phase === 'lesson') initLessonTrack();
    if (state.view === 'settings') refreshStorageStatus();

    if (state.view === 'quiz' && state.quiz && state.quiz.exam) {
      updateTimerLabel();
      state.tick = setInterval(updateTimerLabel, 1000);
    }

    if (state.view === 'quiz' && state.quiz && !state.quiz.answered) {
      var q = currentQ();
      if (q) {
        if (core.isTypedQtype(q.qtype) && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
          var wi = document.getElementById('write-input');
          if (wi) wi.focus();
        }
        if ((q.qtype === 'listen' || q.qtype === 'dictate') && speechUnlocked) {
          speak(cleanWord(q.w), levelById(q.levelId).lang);
        }
      }
    }
  }

  function rememberHomeScroll() {
    if (state.view === 'home' || state.view === 'list' || state.view === 'stats' || state.view === 'settings') {
      state.homeScroll = window.scrollY || 0;
    }
  }

  function scrollTop() {
    try { window.scrollTo(0, 0); } catch (e) { /* yok say */ }
  }

  function pushHistory() {
    try {
      if (!(window.history.state && window.history.state.kelime)) {
        window.history.pushState({ kelime: 1 }, '');
      }
    } catch (e) { /* yok say */ }
  }

  function showHome() {
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    if (state.tick) { clearInterval(state.tick); state.tick = null; }
    state.navOpen = false;
    state.view = 'home';
    render();
    try { window.scrollTo(0, state.homeScroll || 0); } catch (e) { /* yok say */ }
  }

  function goHome() {
    state.navOpen = false;
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    if (window.history.state && window.history.state.kelime) {
      // Geçmişten geri dönünce popstate ana sayfayı çizer.
      window.history.back();
    } else {
      showHome();
    }
  }

  function openSub(view) {
    state.navOpen = false;
    rememberHomeScroll();
    state.view = view;
    pushHistory();
    scrollTop();
    render();
  }

  /* ---------- Test mantığı ---------- */
  function makeQuestion(entry, pool, levelId, qtype) {
    return core.makeQuestion(entry, pool, levelId, qtype, CAN_SPEAK, shuffle);
  }

  function launchQuiz(cfg) {
    var qtype = cfg.qtype || db.settings.qtype || 'choice';
    if (!QTYPES[qtype]) qtype = 'choice';
    var qs = [];
    for (var i = 0; i < cfg.items.length; i++) {
      var it = cfg.items[i];
      var lid = it.levelId || cfg.levelId;
      var qt = qtype === 'mixed' ? core.pickMixedQtype(it.e, CAN_SPEAK) : qtype;
      qs.push(makeQuestion(it.e, data(lid), lid, qt));
    }
    if (!qs.length) return;
    state.quiz = {
      levelId: cfg.levelId,
      lang: cfg.lang,
      mode: cfg.mode,
      qtype: qtype,
      title: cfg.title,
      qs: qs,
      idx: 0,
      correct: 0,
      wrongWords: [],
      requeued: {},
      answered: false,
      goalHit: false,
      exam: !!cfg.exam,
      startedAt: Date.now(),
      elapsed: null
    };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'quiz';
    pushHistory();
    scrollTop();
    render();
  }

  function startLevelQuiz(levelId, mode) {
    var lv = levelById(levelId);
    var lang = lv.lang;
    var items = [];
    var title;

    if (mode === 'mixed') {
      var pool = [];
      langLevels(lang).forEach(function (l) {
        data(l.id).forEach(function (e) { pool.push({ e: e, levelId: l.id }); });
      });
      items = shuffle(pool).slice(0, ROUND_MIX);
      title = LANGS[lang].label + ' · Karma';
    } else if (mode === 'review') {
      var stR = lstate(levelId);
      items = shuffle(data(levelId).filter(function (e) { return isDue(e, stR); }))
        .slice(0, ROUND)
        .map(function (e) { return { e: e, levelId: levelId }; });
      title = LANGS[lang].label + ' · ' + lv.code + ' tekrar';
    } else if (mode === 'fav') {
      var stF = lstate(levelId);
      items = shuffle(data(levelId).filter(function (e) { return stF.fav && stF.fav[e.w]; }))
        .slice(0, ROUND)
        .map(function (e) { return { e: e, levelId: levelId }; });
      title = LANGS[lang].label + ' · ' + lv.code + ' favoriler';
    } else if (mode === 'weak') {
      items = weakItems(lang).slice(0, ROUND);
      title = LANGS[lang].label + ' · Zayıf kelimeler';
    } else {
      var st = lstate(levelId);
      var all = data(levelId);
      var due = shuffle(all.filter(function (e) { return isDue(e, st); }));
      var picked = due.slice(0, 4);
      var pickedSet = {};
      picked.forEach(function (e) { pickedSet[e.w] = 1; });
      var unseen = shuffle(all.filter(function (e) {
        return !st.known[e.w] && !st.wrong[e.w] && !(st.srs && st.srs[e.w]) && !pickedSet[e.w];
      }));
      var known = shuffle(all.filter(function (e) { return st.known[e.w] && !pickedSet[e.w]; }));
      items = picked.concat(unseen, known).slice(0, ROUND)
        .map(function (e) { return { e: e, levelId: levelId }; });
      items = shuffle(items);
      title = LANGS[lang].label + ' · ' + lv.code;
    }

    if (!items.length) return;
    launchQuiz({ levelId: levelId, lang: lang, mode: mode, title: title, items: items });
  }

  function startExam() {
    var lang = state.lang;
    var pool = [];
    langLevels(lang).forEach(function (l) {
      data(l.id).forEach(function (e) { pool.push({ e: e, levelId: l.id }); });
    });
    var items = shuffle(pool).slice(0, EXAM_COUNT);
    if (!items.length) return;
    launchQuiz({
      levelId: langLevels(lang)[0].id,
      lang: lang,
      mode: 'exam',
      qtype: 'mixed',
      title: LANGS[lang].label + ' · Deneme sınavı',
      items: items,
      exam: true
    });
  }

  function startCards() {
    var lang = state.lang;
    var due = [], unseen = [], learning = [], known = [];
    langLevels(lang).forEach(function (l) {
      var st = lstate(l.id);
      var all = data(l.id);
      all.forEach(function (e) {
        var item = { e: e, levelId: l.id };
        var hasSrs = !!(st.srs && st.srs[e.w]);
        if (isDue(e, st)) due.push(item);
        else if (st.known && st.known[e.w]) known.push(item);
        else if (hasSrs) learning.push(item);
        else unseen.push(item);
      });
    });
    var pool = shuffle(due).concat(shuffle(unseen), shuffle(learning), shuffle(known));
    var items = pool.slice(0, CARD_ROUND);
    if (!items.length) return;
    state.cards = {
      lang: lang,
      items: items,
      idx: 0,
      revealed: false,
      known: 0,
      unknown: 0,
      wrong: [],
      done: false
    };
    if (state.view === 'home') state.homeScroll = window.scrollY || 0;
    state.view = 'cards';
    pushHistory();
    scrollTop();
    render();
  }

  function openList(levelId) {
    state.levelId = levelId;
    state.query = '';
    state.listFilter = 'all';
    state.listLimit = LIST_PAGE;
    state.homeScroll = window.scrollY || 0;
    state.view = 'list';
    pushHistory();
    scrollTop();
    render();
  }

  function setLang(code) {
    if (!LANGS[code]) return;
    state.lang = code;
    db.lastLang = code;
    saveDB();
    if (isLangDataLoaded(code)) { render(); return; }
    loadLangData(code).then(function () {
      if (state.lang === code) render();
    });
  }

  function currentQ() {
    var qz = state.quiz;
    return qz && qz.qs[qz.idx] ? qz.qs[qz.idx] : null;
  }

  function updateQuizChrome(qz) {
    var chip = app.querySelector('.score-chip');
    if (chip) chip.textContent = '✓ ' + qz.correct;
    var bar = app.querySelector('.quiz-progress .bar > i');
    if (bar) bar.style.width = Math.round(((qz.idx + 1) / qz.qs.length) * 100) + '%';
  }

  function vibrate(ok) {
    var canVibrate = navigator.vibrate && (!navigator.userActivation || navigator.userActivation.isActive);
    if (canVibrate) {
      try { navigator.vibrate(ok ? 12 : [18, 40, 18]); } catch (e) { /* yok say */ }
    }
  }

  /* Bir kelimeye doğru / yanlış cevabı işle: aralıklı tekrar, günlük sayaç, günlük geçmiş */
  function applySRS(levelId, entry, ok, wrongList) {
    ensureDaily();
    var st = lstate(levelId);
    var w = entry.w;
    var today = todayStr();
    var next = core.srsAdvance(st.srs[w], ok, today, BOX_DAYS);

    if (ok) {
      delete st.wrong[w];
      if (next.box >= KNOWN_BOX) st.known[w] = 1;
      // Tur içinde tekrar sorulup doğru bilinen kelime, "tekrar edilecekler" listesinden çıkar.
      if (wrongList) {
        for (var r = wrongList.length - 1; r >= 0; r--) {
          if (wrongList[r].w === w && wrongList[r].levelId === levelId) wrongList.splice(r, 1);
        }
      }
    } else {
      delete st.known[w];
      st.wrong[w] = 1;
      if (wrongList) {
        var dup = false;
        for (var k = 0; k < wrongList.length; k++) {
          if (wrongList[k].w === w && wrongList[k].levelId === levelId) dup = true;
        }
        if (!dup) wrongList.push({ w: w, tr: entry.tr, p: entry.p, py: entry.py, rom: entry.rom, levelId: levelId });
      }
    }

    st.srs[w] = next;
    db.daily.count = (db.daily.count || 0) + 1;
    db.days[today] = db.daily.count;
    saveDB();
  }

  /* Gramer, boşluk doldurma ve konuşma ilerlemesini kaydet */
  function recordExtra(kind, key, ok) {
    ensureDaily();
    if (!db.extra || typeof db.extra !== 'object') db.extra = core.freshDB(todayStr()).extra;
    var bucket = db.extra[kind];
    if (!bucket) bucket = db.extra[kind] = { answered: 0, correct: 0 };
    bucket.answered = (bucket.answered || 0) + 1;
    if (ok) bucket.correct = (bucket.correct || 0) + 1;
    var mapKey = kind === 'grammar' ? 'byTopic' : kind === 'cloze' ? 'byLevel' : null;
    if (mapKey) {
      if (!bucket[mapKey] || typeof bucket[mapKey] !== 'object') bucket[mapKey] = {};
      var k = key || 'all';
      if (!bucket[mapKey][k]) bucket[mapKey][k] = { answered: 0, correct: 0 };
      bucket[mapKey][k].answered++;
      if (ok) bucket[mapKey][k].correct++;
    }
    // Gramer ve boşluk soruları da günlük hedef sayacına eklenir.
    db.daily.count = (db.daily.count || 0) + 1;
    db.days[todayStr()] = db.daily.count;
    saveDB();
  }

  function grammarTopicTitle(id) {
    var all = (window.GRAMMAR_TOPICS || []).concat(window.GRAMMAR_TOPICS_DE || [], window.GRAMMAR_TOPICS_ZH || [], window.GRAMMAR_TOPICS_KO || []);
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i].title + ' (' + all[i].level + ')';
    return id;
  }

  function extraStatsHTML() {
    var ex = db.extra || {};
    var g = ex.grammar || { answered: 0, correct: 0, byTopic: {} };
    var c = ex.cloze || { answered: 0, correct: 0, byLevel: {} };
    var sp = ex.speaking || { scored: 0 };
    var lessonStats = grammarLessonStats();
    var lessonLine = lessonStats.read + ' / ' + lessonStats.total + ' ders okundu';
    if (!g.answered && !c.answered && !(sp.scored || 0) && !lessonStats.read) {
      return '<div class="panel"><h3 class="panel-title">Gramer, boşluk ve konuşma</h3>' +
        '<p class="panel-note">Bu bölümlerde ders okumaya veya soru çözmeye başlayınca ilerlemen burada görünür.</p></div>';
    }
    function pctOf(b) { return b && b.answered ? Math.round((b.correct / b.answered) * 100) : null; }
    var gPct = pctOf(g), cPct = pctOf(c);
    var weakTopics = [];
    Object.keys(g.byTopic || {}).forEach(function (id) {
      var b = g.byTopic[id];
      if (!b || !b.answered) return;
      var bad = b.answered - (b.correct || 0);
      if (bad > 0) weakTopics.push({ id: id, bad: bad, answered: b.answered, correct: b.correct || 0 });
    });
    weakTopics.sort(function (a, b) { return b.bad - a.bad || b.answered - a.answered; });
    var levelRows = [];
    Object.keys(c.byLevel || {}).forEach(function (lv) {
      var b = c.byLevel[lv];
      if (!b || !b.answered) return;
      levelRows.push(lv + ': ' + b.answered + ' cümle · %' + pctOf(b) + ' doğru');
    });
    return '<div class="panel">' +
      '<h3 class="panel-title">Gramer, boşluk ve konuşma</h3>' +
      '<p class="panel-desc">Bu bölümlerde çözdüğün sorular günlük hedefe ve son 7 gün sayacına eklenir.</p>' +
      '<ul class="stat-word-list">' +
        '<li class="stat-word"><span class="stat-word-main"><span class="w-word">Gramer</span><span class="w-tr">' + (g.answered ? g.answered + ' soru · %' + gPct + ' doğru · ' : 'Henüz soru çözülmedi · ') + lessonLine + '</span></span></li>' +
        '<li class="stat-word"><span class="stat-word-main"><span class="w-word">Boşluk Doldur</span><span class="w-tr">' + (c.answered ? c.answered + ' cümle · %' + cPct + ' doğru' : 'Henüz çözülmedi') + '</span></span></li>' +
        (sp.scored ? '<li class="stat-word"><span class="stat-word-main"><span class="w-word">Speaking</span><span class="w-tr">' + sp.scored + ' değerlendirme</span></span></li>' : '') +
      '</ul>' +
      (levelRows.length ? '<p class="panel-note">Boşluk doldurma seviyeleri: ' + esc(levelRows.join(' · ')) + '</p>' : '') +
      (weakTopics.length
        ? '<p class="panel-desc panel-desc-2">Zayıf gramer konuları</p><ul class="stat-word-list">' +
          weakTopics.slice(0, 5).map(function (t) {
            return '<li class="stat-word"><span class="stat-word-main"><span class="w-word">' + esc(grammarTopicTitle(t.id)) + '</span><span class="w-tr">' + t.answered + ' soru · %' + pctOf(t) + ' doğru</span></span></li>';
          }).join('') + '</ul>'
        : '') +
    '</div>';
  }

  function recordAnswer(q, ok) {
    var qz = state.quiz;
    qz.answered = true;
    if (ok) qz.correct++;
    applySRS(q.levelId, q, ok, qz.wrongWords);

    // Yanlış cevaplanan kelimeyi aynı turun sonuna bir kez daha sor (deneme sınavı hariç).
    if (!ok && !qz.exam) {
      if (!qz.requeued) qz.requeued = {};
      var rk = q.levelId + '|' + q.w;
      if (!qz.requeued[rk]) {
        qz.requeued[rk] = 1;
        var retryQ = makeQuestion(q, data(q.levelId), q.levelId, q.qtype);
        retryQ.retry = true;
        qz.qs.push(retryQ);
      }
    }
  }

  function correctAnswerHTML(q) {
    if (q.qtype === 'reverse') {
      return '<span lang="' + levelById(q.levelId).lang + '">' + formatWord(q) + '</span>';
    }
    if (q.qtype === 'dictate' || q.qtype === 'writeRev') {
      return '<span lang="' + levelById(q.levelId).lang + '">' + formatWord(q) + '</span> · ' + esc(q.tr);
    }
    return esc(q.tr);
  }

  function answer(i) {
    var qz = state.quiz;
    if (!qz || qz.answered) return;
    var q = currentQ();
    if (!q || i < 0 || i >= q.opts.length) return;

    var ok = (i === q.answer);
    recordAnswer(q, ok);

    var buttons = app.querySelectorAll('.option');
    for (var b = 0; b < buttons.length; b++) {
      var btn = buttons[b];
      btn.setAttribute('aria-disabled', 'true');
      if (b === q.answer) btn.classList.add('is-correct');
      else if (b === i) btn.classList.add('is-wrong');
      else btn.classList.add('is-dim');
    }

    var fb = app.querySelector('.feedback');
    if (fb) {
      fb.className = 'feedback ' + (ok ? 'is-ok' : 'is-bad');
      if (ok) {
        fb.innerHTML = q.qtype === 'listen'
          ? 'Doğru! <span lang="' + levelById(q.levelId).lang + '">' + formatWord(q) + '</span> = ' + esc(q.tr)
          : 'Doğru!';
      } else {
        fb.innerHTML = 'Yanlış. Doğru cevap: <strong>' + correctAnswerHTML(q) + '</strong>';
      }
      fb.innerHTML += exampleHTML(q, levelById(q.levelId).lang);
    }

    updateQuizChrome(qz);
    vibrate(ok);
    state.timer = setTimeout(next, ok ? 850 : 1700);
  }

  function skipQuestion() {
    var qz = state.quiz;
    if (!qz || qz.answered) return;
    var q = currentQ();
    if (!q) return;
    recordAnswer(q, false);

    if (core.isTypedQtype(q.qtype)) {
      var input = document.getElementById('write-input');
      if (input) { input.disabled = true; input.classList.add('is-wrong'); }
      var btn = app.querySelector('.write-btn');
      if (btn) { btn.setAttribute('aria-disabled', 'true'); btn.textContent = 'Yanlış'; }
    } else {
      var buttons = app.querySelectorAll('.option');
      for (var b = 0; b < buttons.length; b++) {
        var el = buttons[b];
        el.setAttribute('aria-disabled', 'true');
        if (b === q.answer) el.classList.add('is-correct');
        else el.classList.add('is-dim');
      }
    }

    var skip = app.querySelector('.skip-btn');
    if (skip) skip.setAttribute('aria-disabled', 'true');

    var fb = app.querySelector('.feedback');
    if (fb) {
      fb.className = 'feedback is-bad';
      fb.innerHTML = 'Doğru cevap: <strong>' + correctAnswerHTML(q) + '</strong>' + exampleHTML(q, levelById(q.levelId).lang);
    }

    updateQuizChrome(qz);
    vibrate(false);
    state.timer = setTimeout(next, 1900);
  }

  function checkWrite() {
    var qz = state.quiz;
    if (!qz || qz.answered) return;
    var q = currentQ();
    if (!core.isTypedQtype(q.qtype)) return;
    var input = document.getElementById('write-input');
    var val = input ? input.value : '';
    if (!normTr(val).trim()) { if (input) input.focus(); return; }

    var isDictate = q.qtype === 'dictate' || q.qtype === 'writeRev';
    var given = isDictate ? normForeign(val) : normAnswer(val);
    var target = isDictate ? normForeign(cleanWord(q.w)) : normAnswer(q.tr);
    var typo = false;
    var ok = false;
    if (isDictate) {
      var targetList = [target];
      // Almanca isimde artikel yazmadan da doğru say
      var mArt = /^(der|die|das)\s+(.+)$/.exec(target);
      if (mArt) targetList.push(mArt[2]);
      for (var t = 0; t < targetList.length && !ok; t++) {
        if (given === targetList[t]) ok = true;
      }
      for (var tt = 0; tt < targetList.length && !ok; tt++) {
        if (core.isOneTypo(given, targetList[tt])) { ok = true; typo = true; }
      }
    } else {
      var candidates = core.writeCandidates(q.tr);
      for (var c = 0; c < candidates.length && !ok; c++) {
        if (given === candidates[c]) ok = true;
      }
      // Parantezli açıklamayı ve virgülle ayrılmış eş anlamlıları da kabul et
      for (var ct = 0; ct < candidates.length && !ok; ct++) {
        if (core.isOneTypo(given, candidates[ct])) { ok = true; typo = true; }
      }
    }
    recordAnswer(q, ok);

    if (input) {
      input.disabled = true;
      input.classList.add(ok ? 'is-correct' : 'is-wrong');
    }
    var btn = app.querySelector('.write-btn');
    if (btn) {
      btn.setAttribute('aria-disabled', 'true');
      btn.textContent = ok ? 'Doğru' : 'Yanlış';
    }
    var fb = app.querySelector('.feedback');
    if (fb) {
      fb.className = 'feedback ' + (ok ? 'is-ok' : 'is-bad');
      if (isDictate) {
        var ansHTML = '<strong lang="' + levelById(q.levelId).lang + '">' + formatWord(q) + '</strong> · ' + esc(q.tr);
        if (ok) fb.innerHTML = typo ? 'Doğru! Küçük yazım hatası var, doğrusu: ' + ansHTML : 'Doğru! ' + ansHTML;
        else fb.innerHTML = 'Yanlış. Doğru cevap: ' + ansHTML;
      } else if (ok) fb.innerHTML = typo ? 'Doğru! Küçük yazım hatası var, doğrusu: <strong>' + esc(q.tr) + '</strong>' : 'Doğru!';
      else fb.innerHTML = 'Yanlış. Doğru cevap: <strong>' + esc(q.tr) + '</strong>';
      fb.innerHTML += exampleHTML(q, levelById(q.levelId).lang);
    }

    updateQuizChrome(qz);
    vibrate(ok);
    state.timer = setTimeout(next, ok ? 850 : 1900);
  }

  function next() {
    var qz = state.quiz;
    if (!qz || !qz.answered) return;
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    if (qz.idx + 1 < qz.qs.length) {
      qz.idx++;
      qz.answered = false;
      render();
      scrollTop();
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    var qz = state.quiz;
    if (state.timer) { clearTimeout(state.timer); state.timer = null; }
    if (state.tick) { clearInterval(state.tick); state.tick = null; }
    if (qz.exam && qz.elapsed === null) qz.elapsed = Math.max(1, Math.round((Date.now() - qz.startedAt) / 1000));
    var st = lstate(qz.levelId);
    st.sessions = (st.sessions || 0) + 1;
    qz.goalHit = (db.daily.count || 0) >= getGoal();
    saveDB();
    state.view = 'result';
    try {
      if (window.history.state && window.history.state.kelime) window.history.replaceState({ kelime: 1 }, '');
    } catch (e) { /* yok say */ }
    scrollTop();
    render();
  }

  /* ---------- Olaylar ---------- */
  app.addEventListener('click', function (ev) {
    var el = ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (!el) {
      if (state.view === 'quiz' && state.quiz && state.quiz.answered) next();
      return;
    }
    var act = el.dataset.act;

    if (act === 'nav-toggle') { toggleNav(); return; }
    closeNav();

    if (act === 'speech-test') {
      speak(state.lang === 'de' ? 'Guten Tag' : state.lang === 'zh' ? 'Nǐ hǎo' : state.lang === 'ko' ? '안녕하세요' : 'Hello', state.lang, true);
      return;
    }
    if (act === 'speak-en') {
      speak(el.dataset.text || '', el.dataset.lang || 'en', true);
      return;
    }
    if (act === 'lang') { setLang(el.dataset.lang); return; }
    if (act === 'start') { startLevelQuiz(el.dataset.level, 'normal'); return; }
    if (act === 'mix') { startLevelQuiz(el.dataset.level || langLevels(state.lang)[0].id, 'mixed'); return; }
    if (act === 'review') { startLevelQuiz(el.dataset.level, 'review'); return; }
    if (act === 'list') { openList(el.dataset.level); return; }
    if (act === 'exam') { startExam(); return; }
    if (act === 'cards') { if (state.view === 'cards' && state.cards && !state.cards.done) return; startCards(); return; }
    if (act === 'card-show') { if (state.cards && !state.cards.revealed) { state.cards.revealed = true; render(); } return; }
    if (act === 'card-yes') { answerCard(true); return; }
    if (act === 'card-no') { answerCard(false); return; }
    if (act === 'speak-card') {
      var cc = state.cards;
      if (cc && !cc.done) { var ci = cc.items[cc.idx]; speak(cleanWord(ci.e.w), levelById(ci.levelId).lang, true); }
      return;
    }
    if (act === 'print') { printList(); return; }
    if (act === 'size') {
      var sz = el.dataset.size;
      if (sz !== 'normal' && sz !== 'large') return;
      db.settings.size = sz;
      saveDB();
      applySize();
      render();
      return;
    }
    if (act === 'rate') {
      var rt = el.dataset.rate;
      if (rt !== 'slow' && rt !== 'normal' && rt !== 'fast') return;
      db.settings.rate = rt;
      saveDB();
      render();
      return;
    }
    if (act === 'fav-run') { startLevelQuiz(el.dataset.level, 'fav'); return; }
    if (act === 'weak-run') { startLevelQuiz(langLevels(state.lang)[0].id, 'weak'); return; }
    if (act === 'speaking') {
      var enteredSpeaking = state.view !== 'speaking';
      if (!state.speakingLang) state.speakingLang = LANGS[state.lang] ? state.lang : 'en';
      state.view = 'speaking';
      if (enteredSpeaking) {
        state.speaking.result = '';
        rememberHomeScroll();
        pushHistory();
        scrollTop();
      }
      render();
      return;
    }
    if (act === 'speaking-lang') {
      state.speakingLang = LANGS[el.dataset.lang] ? el.dataset.lang : 'en';
      state.speaking.topicId = null;
      state.speaking.result = '';
      state.speaking.text = '';
      render();
      return;
    }
    if (act === 'speaking-mic') { toggleSpeakingMic(); return; }
    if (act === 'grammar') {
      if (!state.grammarLang) state.grammarLang = LANGS[state.lang] ? state.lang : 'en';
      if (el.dataset.topic) startGrammar(el.dataset.topic, 'lesson');
      else showGrammarTopics();
      return;
    }
    if (act === 'grammar-lang') {
      state.grammarLang = LANGS[el.dataset.lang] ? el.dataset.lang : 'en';
      showGrammarTopics();
      return;
    }
    if (act === 'grammar-topics') { showGrammarTopics(); return; }
    if (act === 'grammar-quiz') { startGrammarQuiz(el.dataset.topic || null); return; }
    if (act === 'grammar-lesson') { startGrammarLesson(el.dataset.topic || null); return; }
    if (act === 'grammar-card-prev') { lessonStep(-1); return; }
    if (act === 'grammar-card-next') { lessonStep(1); return; }
    if (act === 'grammar-card-jump') { lessonGoTo(parseInt(el.dataset.index, 10) || 0); return; }
    if (act === 'grammar-restart') { startGrammarRestart(el.dataset.topic || null); return; }
    if (act === 'speaking-score') {
      var ta = document.getElementById('speaking-text');
      if (ta) state.speaking.text = ta.value;
      var sel = document.getElementById('speaking-topic');
      if (sel) state.speaking.topicId = sel.value;
      scoreSpeaking();
      return;
    }
    if (act === 'cloze') {
      if (!state.clozeLang) state.clozeLang = LANGS[state.lang] ? state.lang : 'en';
      startCloze();
      return;
    }
    if (act === 'cloze-lang') {
      state.clozeLang = LANGS[el.dataset.lang] ? el.dataset.lang : 'en';
      state.clozeLevel = 'all';
      startCloze('all');
      return;
    }
    if (act === 'cloze-level') { startCloze(el.dataset.level || 'all'); return; }
    if (act === 'grammar-answer') {
      var g = state.grammar;
      if (g.answered) return;
      g.chosen = el.dataset.opt;
      g.answered = true;
      var gOk = g.chosen === g.items[g.idx].answer;
      if (gOk) g.score++;
      recordExtra('grammar', g.topicId, gOk);
      render();
      return;
    }
    if (act === 'grammar-next') {
      var g2 = state.grammar;
      g2.idx++;
      g2.answered = false;
      g2.chosen = null;
      if (g2.idx >= g2.total) g2.done = true;
      render();
      return;
    }
    if (act === 'cloze-answer') {
      var c = state.cloze;
      if (c.answered) return;
      c.chosen = el.dataset.opt;
      c.answered = true;
      var cOk = c.chosen === c.items[c.idx].answer;
      if (cOk) c.score++;
      recordExtra('cloze', c.items[c.idx].level, cOk);
      render();
      return;
    }
    if (act === 'cloze-next') {
      var c2 = state.cloze;
      c2.idx++;
      c2.answered = false;
      c2.chosen = null;
      if (c2.idx >= c2.total) c2.done = true;
      render();
      return;
    }
    if (act === 'theme') {
      var th = el.dataset.theme;
      if (th !== 'system' && th !== 'light' && th !== 'dark') return;
      db.settings.theme = th;
      saveDB();
      applyTheme();
      render();
      return;
    }
    if (act === 'filter') {
      var fl = el.dataset.filter;
      if (!fl) return;
      state.listFilter = fl;
      state.listLimit = LIST_PAGE;
      render();
      return;
    }
    if (act === 'more') {
      state.listLimit += LIST_PAGE;
      refreshList();
      return;
    }
    if (act === 'home') { goHome(); return; }
    if (act === 'stats') { openSub('stats'); return; }
    if (act === 'settings') { openSub('settings'); return; }

    if (act === 'qtype') {
      var qt = el.dataset.qtype;
      if (!QTYPES[qt] || ((qt === 'listen' || qt === 'dictate') && !CAN_SPEAK)) return;
      db.settings.qtype = qt;
      saveDB();
      render();
      return;
    }

    if (act === 'goal') {
      var g = parseInt(el.dataset.goal, 10);
      if (!(g >= 1)) return;
      db.settings.goal = g;
      saveDB();
      render();
      return;
    }

    if (act === 'export') { exportBackup(); return; }
    if (act === 'copy-backup') { copyBackup(); return; }
    if (act === 'import') {
      var f = document.getElementById('import-file');
      if (f) f.click();
      return;
    }
    if (act === 'import-text') {
      var pasteEl = document.getElementById('backup-paste');
      if (!pasteEl || !pasteEl.value.trim()) {
        window.alert('Önce yedek metnini yapıştır.');
        return;
      }
      applyBackupText(pasteEl.value);
      return;
    }
    if (act === 'backup-dismiss') {
      try { localStorage.setItem(BACKUP_HINT_KEY, new Date().toISOString()); } catch (e) { /* yok say */ }
      render();
      return;
    }
    if (act === 'install-dismiss') {
      try { localStorage.setItem(INSTALL_HINT_KEY, new Date().toISOString()); } catch (e) { /* yok say */ }
      render();
      return;
    }
    if (act === 'install') {
      if (!deferredInstall) return;
      var promptEvent = deferredInstall;
      deferredInstall = null;
      promptEvent.prompt();
      if (promptEvent.userChoice && promptEvent.userChoice.then) {
        promptEvent.userChoice.then(function (choice) {
          if (choice && choice.outcome === 'accepted') {
            try { localStorage.setItem(INSTALL_HINT_KEY, new Date().toISOString()); } catch (e) { /* yok say */ }
          }
          if (state.view === 'home' || state.view === 'settings') render();
        }).catch(function () {
          if (state.view === 'home' || state.view === 'settings') render();
        });
      } else {
        if (state.view === 'home' || state.view === 'settings') render();
      }
      return;
    }
    if (act === 'install-help') {
      openSub('settings');
      setTimeout(function () {
        var panel = document.getElementById('install-panel');
        if (panel && panel.scrollIntoView) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    if (act === 'persist-storage') { requestPersistence(false); return; }
    if (act === 'apply-update') { applyUpdate(); return; }
    if (act === 'check-update') { checkForUpdate(); return; }
    if (act === 'reminder-toggle') {
      db.settings.reminder = !db.settings.reminder;
      saveDB();
      if (db.settings.reminder) wantReminderPermission();
      render();
      checkReminder();
      return;
    }
    if (act === 'reminder-test') { testReminder(); return; }
    if (act === 'save-openai-key') {
      var inp = document.getElementById('openai-key');
      if (inp) { db.settings.openaiKey = inp.value.trim(); saveDB(); }
      window.alert('API anahtarı kaydedildi.');
      return;
    }
    if (act === 'reset') { resetAll(); return; }

    if (act === 'opt') {
      if (!state.quiz) return;
      if (state.quiz.answered) next();
      else answer(parseInt(el.dataset.i, 10));
      return;
    }

    if (act === 'check') { checkWrite(); return; }
    if (act === 'skip') { skipQuestion(); return; }

    if (act === 'fav') {
      var fLv = el.dataset.level;
      var fW = el.dataset.w;
      if (!fLv || !fW) return;
      var fSt = lstate(fLv);
      if (fSt.fav[fW]) delete fSt.fav[fW];
      else fSt.fav[fW] = 1;
      saveDB();
      if (state.view === 'list' && state.levelId === fLv) render();
      return;
    }

    if (act === 'speak-q') {
      var q = currentQ();
      if (q && state.quiz) {
        speak(cleanWord(q.w), levelById(q.levelId).lang, true);
        var lab = el.closest ? el.closest('.listen-box') : null;
        if (lab) {
          var labText = lab.querySelector('.listen-lab');
          if (labText) labText.textContent = 'Kelimeyi tekrar dinle';
        }
      }
      return;
    }

    if (act === 'speak-daily') {
      speak(cleanWord(el.dataset.w), el.dataset.lang, true);
      return;
    }

    if (act === 'speak') {
      speak(cleanWord(el.dataset.w), el.dataset.lang, true);
      return;
    }

    if (act === 'retry') {
      if (!state.quiz) return;
      if (state.quiz.mode === 'exam') { state.lang = state.quiz.lang; startExam(); return; }
      startLevelQuiz(state.quiz.levelId, state.quiz.mode === 'review' ? 'normal' : state.quiz.mode);
      return;
    }

    if (act === 'retry-wrong') {
      var qz = state.quiz;
      if (!qz || !qz.wrongWords.length) return;
      launchQuiz({
        levelId: qz.levelId,
        lang: qz.lang,
        mode: 'review',
        qtype: qz.qtype,
        title: LANGS[qz.lang].label + ' · Yanlışlar',
        items: qz.wrongWords.map(function (x) {
          return { e: { w: x.w, tr: x.tr, p: x.p, py: x.py, rom: x.rom }, levelId: x.levelId };
        })
      });
      return;
    }
  });

  app.addEventListener('input', function (ev) {
    if (ev.target && ev.target.id === 'list-search') {
      state.query = ev.target.value;
      state.listLimit = LIST_PAGE;
      refreshList();
    }
    if (ev.target && ev.target.id === 'speaking-text') {
      state.speaking.text = ev.target.value;
    }
  });

  document.addEventListener('click', function (ev) {
    if (!state.navOpen) return;
    var dock = app.querySelector('.mode-dock');
    if (dock && dock.contains(ev.target)) return;
    closeNav();
  });

  app.addEventListener('change', function (ev) {
    if (ev.target && ev.target.id === 'reminder-time') {
      var rt = ev.target.value;
      if (reminderTimeValid(rt)) {
        db.settings.reminderTime = rt;
        saveDB();
        checkReminder();
      }
      return;
    }
    if (ev.target && ev.target.id === 'grammar-topic') {
      startGrammar(ev.target.value);
      return;
    }
    if (ev.target && ev.target.id === 'speaking-topic') {
      state.speaking.topicId = ev.target.value;
      state.speaking.result = '';
      render();
      return;
    }
    if (ev.target && ev.target.id === 'import-file') {
      var file = ev.target.files && ev.target.files[0];
      ev.target.value = '';
      importBackup(file);
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && state.navOpen) { closeNav(); return; }
    if (state.view === 'grammar' && state.grammar.phase === 'lesson') {
      if (ev.key === 'ArrowRight') { ev.preventDefault(); lessonStep(1); return; }
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); lessonStep(-1); return; }
    }
    if (state.view === 'cards' && state.cards && !state.cards.done) {
      if ((ev.key === 'Enter' || ev.key === ' ') && !state.cards.revealed) {
        ev.preventDefault();
        state.cards.revealed = true;
        render();
      }
      return;
    }
    if (state.view !== 'quiz' || !state.quiz) return;
    var q = currentQ();
    if (!q) return;
    if (!state.quiz.answered) {
      if (core.isTypedQtype(q.qtype)) {
        if (ev.key === 'Enter') { ev.preventDefault(); checkWrite(); }
        return;
      }
      if (ev.key >= '1' && ev.key <= '4') {
        var i = parseInt(ev.key, 10) - 1;
        if (q.opts && i < q.opts.length) answer(i);
      }
    } else if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      next();
    }
  });

  window.addEventListener('popstate', function () {
    var atAppEntry = !!(window.history.state && window.history.state.kelime);
    if (state.view === 'home' && atAppEntry) return;
    showHome();
  });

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
})();
