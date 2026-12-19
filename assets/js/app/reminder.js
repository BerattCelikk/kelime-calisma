/* Kelime — günlük hatırlatıcı (assets/js/app/reminder.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
'use strict';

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

