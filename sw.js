/* Kelime — çevrimdışı önbellek (service worker)
   Dosyaları önbellekten sunar, arka planda günceller. */
var VERSION = 'v330';
var CACHE = 'kelime-' + VERSION;
var SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/css/style.css',
  './assets/js/core.js',
  './assets/js/app/constants.js',
  './assets/js/app/helpers.js',
  './assets/js/app/storage.js',
  './assets/js/app/srs-state.js',
  './assets/js/app/content-lang.js',
  './assets/js/app/speech.js',
  './assets/js/app/views-home.js',
  './assets/js/app/views-quiz.js',
  './assets/js/app/views-list-stats.js',
  './assets/js/app/reminder.js',
  './assets/js/app/views-settings.js',
  './assets/js/app/views-cards.js',
  './assets/js/app/views-speaking.js',
  './assets/js/app/views-cloze.js',
  './assets/js/app/views-grammar.js',
  './assets/js/app/views-render.js',
  './assets/js/app/quiz-logic.js',
  './assets/js/app/events.js',
  './assets/js/app/app.js',
  './assets/icon.svg',
  './assets/icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png',
  './assets/screenshot-mobile.png',
  './assets/screenshot-desktop.png',
  './assets/data/en-b1.js',
  './assets/data/en-b2.js',
  './assets/data/en-c1.js',
  './assets/data/en-c2.js',
  './assets/data/en-ielts.js',
  './assets/data/en-ielts2.js',
  './assets/data/en-business.js',
  './assets/data/en-collocations.js',
  './assets/data/en-phrasal.js',
  './assets/data/en-phrases.js',
  './assets/data/en-idioms.js',
  './assets/data/de-a1.js',
  './assets/data/de-a2.js',
  './assets/data/de-b1.js',
  './assets/data/de-b2.js',
  './assets/data/de-c1.js',
  './assets/data/de-business.js',
  './assets/data/de-verbs.js',
  './assets/data/de-phrases.js',
  './assets/data/zh-a1.js',
  './assets/data/zh-a2.js',
  './assets/data/zh-b1.js',
  './assets/data/zh-b2.js',
  './assets/data/zh-c1.js',
  './assets/data/zh-business.js',
  './assets/data/zh-verbs.js',
  './assets/data/zh-phrases.js',
  './assets/data/ko-a1.js',
  './assets/data/ko-a2.js',
  './assets/data/ko-b1.js',
  './assets/data/ko-b2.js',
  './assets/data/ko-c1.js',
  './assets/data/ko-business.js',
  './assets/data/ko-verbs.js',
  './assets/data/ko-phrases.js',
  './assets/js/speaking-topics.js',
  './assets/js/speaking-topics-de.js',
  './assets/js/speaking-topics-zh.js',
  './assets/js/speaking-topics-ko.js',
  './assets/js/cloze-questions.js',
  './assets/js/cloze-questions-de.js',
  './assets/js/cloze-questions-zh.js',
  './assets/js/cloze-questions-ko.js',
  './assets/js/grammar-topics.js',
  './assets/js/grammar-topics-de.js',
  './assets/js/grammar-topics-zh.js',
  './assets/js/grammar-topics-ko.js',
  './assets/js/grammar-lessons-en.js',
  './assets/js/grammar-lessons-de.js',
  './assets/js/grammar-lessons-zh.js',
  './assets/js/grammar-lessons-ko.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      // Tek dosya eksik olsa bile kurulumu düşürme; her dosyayı ayrı ekle.
      return Promise.all(SHELL.map(function (p) {
        var url = new URL(p, self.location).href;
        return cache.add(new Request(url, { cache: 'reload' })).catch(function () { return null; });
      }));
    }).then(function () {
      // Eski sürümdeki güncelleme çubuğu bazı telefonlarda ekrandan taşıyordu;
      // kullanıcı düğmeye ulaşamayınca güncelleme kilitleniyordu. Yeni sürümü
      // beklemeden devreye al; açık sayfa controllerchange ile kendini yeniler.
      return self.skipWaiting();
    })
  );
});

/* Elle "Güncelle" isteği (eski istemcilerle uyumluluk için). */
self.addEventListener('message', function (event) {
  var d = event.data;
  if (d === 'SKIP_WAITING' || (d && d.type === 'SKIP_WAITING')) self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (k) {
          if (k.indexOf('kelime-') === 0 && k !== CACHE) return caches.delete(k);
          return null;
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

/* Bildirim tıklanınca açık uygulamayı öne getir, yoksa uygulamayı aç. */
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  event.waitUntil((async function () {
    var open = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (var i = 0; i < open.length; i++) {
      if ('focus' in open[i]) {
        try { await open[i].focus(); return; } catch (e) { /* yok say */ }
      }
    }
    if (clients.openWindow) await clients.openWindow(new URL('./', self.location).href);
  })());
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async function () {
    var cache = await caches.open(CACHE);
    var cached = await cache.match(req, { ignoreSearch: true });
    var fresh = fetch(req).then(function (res) {
      if (res && res.ok && url.search === '' && !/\/sw\.js$/.test(url.pathname)) cache.put(req, res.clone());
      return res;
    }).catch(function () { return null; });

    if (cached) return cached;

    var res = await fresh;
    if (res) return res;

    if (req.mode === 'navigate') {
      var fallback = await cache.match(new URL('./index.html', self.location).href);
      if (fallback) return fallback;
    }
    return new Response('Çevrimdışısınız.', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  })());
});
