/* Kelime — saf yardımcı fonksiyonlar (DOM'dan bağımsız, Node testlerinde kullanılabilir) */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.KelimeCore = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function () {
  'use strict';

  var QTYPES = {
    choice: true,
    reverse: true,
    write: true,
    writeRev: true,
    listen: true,
    dictate: true,
    mixed: true
  };
  var KNOWN_BOX = 3; // 3. kutuya (3 doğru) ulaşan kelime "öğrenildi" sayılır

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }

  function dateStr(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function addDays(dateStrValue, n) {
    var p = String(dateStrValue).split('-');
    var d = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
    d.setDate(d.getDate() + n);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function normTr(s) { return String(s).toLocaleLowerCase('tr'); }

  /* Yazma cevabını karşılaştırma: noktalama ve fazla boşluk fark etmez */
  function normAnswer(s) {
    return normTr(s).replace(/[.,!?;:()[\]"'’]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /* Yabancı kelime yazımı: Türkçe harf kuralı uygulanmaz, ß = ss sayılır */
  function normForeign(s) {
    return String(s).toLocaleLowerCase('en').replace(/ß/g, 'ss')
      .replace(/[.,!?;:()[\]"'’\-]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function editDistance(a, b) {
    if (a === b) return 0;
    if (Math.abs(a.length - b.length) > 2) return 3;
    var prev = [], cur = [];
    for (var j = 0; j <= b.length; j++) prev[j] = j;
    for (var i = 1; i <= a.length; i++) {
      cur[0] = i;
      for (var k = 1; k <= b.length; k++) {
        var cost = a.charAt(i - 1) === b.charAt(k - 1) ? 0 : 1;
        var v = Math.min(prev[k] + 1, cur[k - 1] + 1, prev[k - 1] + cost);
        cur[k] = v;
      }
      for (var m = 0; m <= b.length; m++) prev[m] = cur[m];
    }
    return prev[b.length];
  }

  function isOneTypo(given, target) {
    var a = String(given).replace(/ /g, '');
    var b = String(target).replace(/ /g, '');
    return b.length >= 4 && editDistance(a, b) <= 1;
  }

  function cleanWord(w) {
    return String(w).replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  }

  /* Türkçe arama için karakter katlama: öğretmen -> ogretmen */
  function foldTr(s) {
    return normTr(s)
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ü/g, 'u')
      .replace(/ğ/g, 'g')
      .replace(/ş/g, 's')
      .replace(/ç/g, 'c')
      .replace(/â/g, 'a')
      .replace(/î/g, 'i')
      .replace(/û/g, 'u')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function wordCount(s) {
    var t = String(s || '').trim();
    return t ? t.split(/\s+/).length : 0;
  }

  /* Uzun ifadeler yazarak/dinleyip yazarak sorularında adil olmayabilir */
  function isTypedSafe(entry) {
    if (!entry) return false;
    var w = cleanWord(entry.w || '');
    var tr = String(entry.tr || '');
    return wordCount(w) <= 3 && wordCount(tr) <= 3 && tr.length <= 25;
  }

  function isTypedQtype(qtype) {
    return qtype === 'write' || qtype === 'writeRev' || qtype === 'dictate';
  }

  function resolveQtype(entry, qtype, canSpeak) {
    if (qtype === 'listen' && !canSpeak) qtype = 'choice';
    if (qtype === 'dictate' && !canSpeak) qtype = 'write';
    if (isTypedQtype(qtype) && !isTypedSafe(entry)) qtype = 'choice';
    return qtype;
  }

  function mixedQtypes(entry, canSpeak) {
    var list = ['choice', 'reverse', 'write', 'writeRev', 'listen', 'dictate'];
    if (!canSpeak) list = list.filter(function (k) { return k !== 'listen' && k !== 'dictate'; });
    if (!isTypedSafe(entry)) list = list.filter(function (k) { return !isTypedQtype(k); });
    return list;
  }

  function pickMixedQtype(entry, canSpeak, randomFn) {
    var list = mixedQtypes(entry, canSpeak);
    var rnd = randomFn || Math.random;
    return list[Math.floor(rnd() * list.length)] || 'choice';
  }

  /* Yazma cevabı için kabul edilecek biçimler:
     tam anlam, parantezsiz hali ve virgülle ayrılmış eş anlamlılar */
  function writeCandidates(tr) {
    var raw = String(tr);
    var out = [];
    function add(x) {
      var n = normAnswer(x);
      if (n && out.indexOf(n) === -1) out.push(n);
    }
    add(raw);
    add(raw.replace(/\s*\([^)]*\)/g, ' '));
    raw.split(/[,;]/).forEach(function (part) {
      add(part);
      add(part.replace(/\s*\([^)]*\)/g, ' '));
    });
    return out;
  }

  function freshDB(today) {
    return {
      v: 2,
      levels: {},
      daily: { date: today, count: 0 },
      days: {},
      lastLang: 'en',
      settings: { goal: 20, qtype: 'choice', theme: 'system', rate: 'normal', size: 'normal', openaiKey: '', reminder: false, reminderTime: '20:00' },
      extra: { grammar: { answered: 0, correct: 0, byTopic: {}, favTopics: {}, notes: {}, lastTopic: '', bestTime: 0, lastScore: 0, lastTotal: 0, lastAt: '' }, cloze: { answered: 0, correct: 0, byLevel: {}, fav: {}, bestTime: 0, bestByLevel: {}, lastLevel: '', lastScore: 0, lastTotal: 0, lastAt: '' }, speaking: { scored: 0, fav: {}, history: [], lastTopic: '' }, quiz: { levelId: '', mode: '', title: '', correct: 0, total: 0, elapsed: 0, exam: false, at: '', lang: '' } }
    };
  }

  function normalizeDB(d, today) {
    if (!d || typeof d !== 'object') d = freshDB(today);
    if (!d.levels || typeof d.levels !== 'object') d.levels = {};
    Object.keys(d.levels).forEach(function (id) {
      var st = d.levels[id];
      if (!st || typeof st !== 'object') { d.levels[id] = { known: {}, wrong: {}, srs: {}, fav: {} }; return; }
      if (!st.known || typeof st.known !== 'object') st.known = {};
      if (!st.wrong || typeof st.wrong !== 'object') st.wrong = {};
      if (!st.srs || typeof st.srs !== 'object') st.srs = {};
      if (!st.fav || typeof st.fav !== 'object') st.fav = {};
      // Eski veya bozuk SRS kayıtlarını onar: due/lastSeen alanlarını güvenceye al.
      Object.keys(st.srs).forEach(function (w) {
        var s = st.srs[w];
        if (!s || typeof s !== 'object') { st.srs[w] = { box: 0, due: today, ok: 0, bad: 0, lastSeen: '' }; return; }
        if (typeof s.box !== 'number' || !(s.box >= 0) || Math.floor(s.box) !== s.box) s.box = 0;
        if (typeof s.ok !== 'number' || !(s.ok >= 0)) s.ok = 0;
        if (typeof s.bad !== 'number' || !(s.bad >= 0)) s.bad = 0;
        if (typeof s.due !== 'string') {
          if (typeof s.nextDue === 'string' && s.nextDue) s.due = s.nextDue;
          else s.due = today;
        }
        if (typeof s.lastSeen !== 'string') s.lastSeen = '';
        if ('nextDue' in s) delete s.nextDue;
      });
      // Eski sürümde ilk doğruda işaretlenen "öğrenildi" kayıtlarını yeni kurala uyarla:
      // 3. kutuya (3 doğru) ulaşmamış kelimeler yeniden "öğreniliyor" sayılır.
      Object.keys(st.known).forEach(function (w) {
        var s = st.srs[w];
        if (s && (s.box || 0) < KNOWN_BOX) delete st.known[w];
      });
    });
    if (!d.daily || typeof d.daily !== 'object') d.daily = { date: today, count: 0 };
    if (typeof d.daily.count !== 'number' || d.daily.count !== d.daily.count) d.daily.count = 0;
    if (!d.days || typeof d.days !== 'object') d.days = {};
    // Günlük sayaç geçmiş güne aitse ve geçmiş kaydı yoksa önce onu kurtar, sonra yeni güne geç.
    if (typeof d.daily.date === 'string' && d.daily.count > 0 && !d.days[d.daily.date]) {
      d.days[d.daily.date] = d.daily.count;
    }
    if (d.daily.date !== today) d.daily = { date: today, count: 0 };
    if (d.lastLang !== 'en' && d.lastLang !== 'de' && d.lastLang !== 'zh' && d.lastLang !== 'ko') d.lastLang = 'en';
    if (!d.settings || typeof d.settings !== 'object') d.settings = {};
    if (typeof d.settings.goal !== 'number' || !(d.settings.goal >= 1)) d.settings.goal = 20;
    if (d.settings.goal > 500) d.settings.goal = 500;
    if (!QTYPES[d.settings.qtype]) d.settings.qtype = 'choice';
    if (d.settings.theme !== 'light' && d.settings.theme !== 'dark') d.settings.theme = 'system';
    if (d.settings.rate !== 'slow' && d.settings.rate !== 'fast') d.settings.rate = 'normal';
    if (d.settings.size !== 'large') d.settings.size = 'normal';
    if (typeof d.settings.openaiKey !== 'string') d.settings.openaiKey = '';
    if (typeof d.settings.reminder !== 'boolean') d.settings.reminder = false;
    if (typeof d.settings.reminderTime !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(d.settings.reminderTime)) d.settings.reminderTime = '20:00';
    if (!d.extra || typeof d.extra !== 'object') d.extra = {};
    ['grammar', 'cloze'].forEach(function (kind) {
      var b = d.extra[kind];
      if (!b || typeof b !== 'object') b = d.extra[kind] = {};
      if (typeof b.answered !== 'number' || !(b.answered >= 0)) b.answered = 0;
      if (typeof b.correct !== 'number' || !(b.correct >= 0)) b.correct = 0;
      if (b.correct > b.answered) b.correct = b.answered;
      var mapKey = kind === 'grammar' ? 'byTopic' : 'byLevel';
      if (!b[mapKey] || typeof b[mapKey] !== 'object') b[mapKey] = {};
      Object.keys(b[mapKey]).forEach(function (k) {
        var row = b[mapKey][k];
        if (!row || typeof row !== 'object') { b[mapKey][k] = { answered: 0, correct: 0 }; return; }
        if (typeof row.answered !== 'number' || !(row.answered >= 0)) row.answered = 0;
        if (typeof row.correct !== 'number' || !(row.correct >= 0)) row.correct = 0;
        if (row.correct > row.answered) row.correct = row.answered;
        if (kind === 'grammar') {
          if ('card' in row && (typeof row.card !== 'number' || !(row.card >= 0) || Math.floor(row.card) !== row.card)) row.card = 0;
          if ('read' in row && typeof row.read !== 'boolean') row.read = false;
        }
      });
    });
    if (!d.extra.speaking || typeof d.extra.speaking !== 'object') d.extra.speaking = { scored: 0 };
    if (typeof d.extra.speaking.scored !== 'number' || !(d.extra.speaking.scored >= 0)) d.extra.speaking.scored = 0;
    if (!d.extra.speaking.fav || typeof d.extra.speaking.fav !== 'object') d.extra.speaking.fav = {};
    if (!Array.isArray(d.extra.speaking.history)) d.extra.speaking.history = [];
    if (typeof d.extra.speaking.lastTopic !== 'string') d.extra.speaking.lastTopic = '';
    if (!d.extra.quiz || typeof d.extra.quiz !== 'object') d.extra.quiz = { levelId: '', mode: '', title: '', correct: 0, total: 0, elapsed: 0, exam: false, at: '' };
    if (typeof d.extra.quiz.levelId !== 'string') d.extra.quiz.levelId = '';
    if (typeof d.extra.quiz.mode !== 'string') d.extra.quiz.mode = '';
    if (typeof d.extra.quiz.title !== 'string') d.extra.quiz.title = '';
    if (typeof d.extra.quiz.correct !== 'number' || !(d.extra.quiz.correct >= 0)) d.extra.quiz.correct = 0;
    if (typeof d.extra.quiz.total !== 'number' || !(d.extra.quiz.total >= 0)) d.extra.quiz.total = 0;
    if (d.extra.quiz.correct > d.extra.quiz.total) d.extra.quiz.correct = d.extra.quiz.total;
    if (typeof d.extra.quiz.elapsed !== 'number' || !(d.extra.quiz.elapsed >= 0)) d.extra.quiz.elapsed = 0;
    if (typeof d.extra.quiz.exam !== 'boolean') d.extra.quiz.exam = false;
    if (typeof d.extra.quiz.at !== 'string') d.extra.quiz.at = '';
    if (typeof d.extra.quiz.lang !== 'string') d.extra.quiz.lang = '';
    // grammar yeni alanlar
    if (!d.extra.grammar.favTopics || typeof d.extra.grammar.favTopics !== 'object') d.extra.grammar.favTopics = {};
    if (!d.extra.grammar.notes || typeof d.extra.grammar.notes !== 'object') d.extra.grammar.notes = {};
    if (typeof d.extra.grammar.lastTopic !== 'string') d.extra.grammar.lastTopic = '';
    if (typeof d.extra.grammar.bestTime !== 'number' || !(d.extra.grammar.bestTime > 0)) d.extra.grammar.bestTime = 0;
    if (typeof d.extra.grammar.lastScore !== 'number' || !(d.extra.grammar.lastScore >= 0)) d.extra.grammar.lastScore = 0;
    if (typeof d.extra.grammar.lastTotal !== 'number' || !(d.extra.grammar.lastTotal >= 0)) d.extra.grammar.lastTotal = 0;
    if (d.extra.grammar.lastScore > d.extra.grammar.lastTotal) d.extra.grammar.lastScore = d.extra.grammar.lastTotal;
    if (typeof d.extra.grammar.lastAt !== 'string') d.extra.grammar.lastAt = '';
    // cloze yeni alanlar
    if (!d.extra.cloze.fav || typeof d.extra.cloze.fav !== 'object') d.extra.cloze.fav = {};
    if (typeof d.extra.cloze.bestTime !== 'number' || !(d.extra.cloze.bestTime > 0)) d.extra.cloze.bestTime = 0;
    if (!d.extra.cloze.bestByLevel || typeof d.extra.cloze.bestByLevel !== 'object') d.extra.cloze.bestByLevel = {};
    if (typeof d.extra.cloze.lastLevel !== 'string') d.extra.cloze.lastLevel = '';
    if (typeof d.extra.cloze.lastScore !== 'number' || !(d.extra.cloze.lastScore >= 0)) d.extra.cloze.lastScore = 0;
    if (typeof d.extra.cloze.lastTotal !== 'number' || !(d.extra.cloze.lastTotal >= 0)) d.extra.cloze.lastTotal = 0;
    if (d.extra.cloze.lastScore > d.extra.cloze.lastTotal) d.extra.cloze.lastScore = d.extra.cloze.lastTotal;
    if (typeof d.extra.cloze.lastAt !== 'string') d.extra.cloze.lastAt = '';
    d.v = 2;
    return d;
  }

  function isDue(entry, st, today) {
    if (!st || !entry) return false;
    if (st.wrong && st.wrong[entry.w]) return true;
    var s = st.srs && st.srs[entry.w];
    return !!(s && s.due && s.due <= today);
  }

  function srsAdvance(srs, ok, today, boxDays) {
    var cur = srs || { box: 0, due: today, ok: 0, bad: 0 };
    var next = {
      box: cur.box || 0,
      due: cur.due || today,
      ok: cur.ok || 0,
      bad: cur.bad || 0,
      lastSeen: today
    };
    if (ok) {
      var nb = Math.min(boxDays.length - 1, next.box + 1);
      next.box = nb;
      next.due = addDays(today, boxDays[nb]);
      next.ok += 1;
    } else {
      next.box = 0;
      next.due = today;
      next.bad += 1;
    }
    return next;
  }

  function streakInfo(days, today, goal) {
    days = days || {};
    var cur = 0;
    var d = today;
    if ((days[d] || 0) < goal) d = addDays(d, -1);
    while ((days[d] || 0) >= goal) { cur++; d = addDays(d, -1); }
    var best = 0, run = 0, prev = null;
    Object.keys(days).sort().forEach(function (k) {
      if ((days[k] || 0) >= goal) {
        run = (prev !== null && k === addDays(prev, 1)) ? run + 1 : 1;
        prev = k;
        if (run > best) best = run;
      } else {
        run = 0; prev = null;
      }
    });
    return { cur: cur, best: Math.max(best, cur) };
  }

  function shuffleWith(arr, rnd) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  /* SHA-256 (saf JS, tarayıcı ve Node'da aynı sonucu verir) */
  var SHA256_K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];

  function rotr32(x, n) { return (x >>> n) | (x << (32 - n)); }

  function sha256Bytes(bytes) {
    var l = bytes.length;
    var bitLen = l * 8;
    var paddedLen = ((l + 9 + 63) >> 6) << 6;
    var padded = new Uint8Array(paddedLen);
    padded.set(bytes);
    padded[l] = 0x80;
    var view = new DataView(padded.buffer);
    view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(paddedLen - 4, bitLen >>> 0, false);

    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var W = new Uint32Array(64);
    for (var offset = 0; offset < paddedLen; offset += 64) {
      for (var i = 0; i < 16; i++) W[i] = view.getUint32(offset + i * 4, false);
      for (var i = 16; i < 64; i++) {
        var s0 = rotr32(W[i-15],7) ^ rotr32(W[i-15],18) ^ (W[i-15] >>> 3);
        var s1 = rotr32(W[i-2],17) ^ rotr32(W[i-2],19) ^ (W[i-2] >>> 10);
        W[i] = (W[i-16] + s0 + W[i-7] + s1) >>> 0;
      }
      var a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
      for (var i = 0; i < 64; i++) {
        var S1 = rotr32(e,6) ^ rotr32(e,11) ^ rotr32(e,25);
        var ch = (e & f) ^ (~e & g);
        var temp1 = (h + S1 + ch + SHA256_K[i] + W[i]) >>> 0;
        var S0 = rotr32(a,2) ^ rotr32(a,13) ^ rotr32(a,22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0; d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    return H.map(function (x) { return ('00000000' + x.toString(16)).slice(-8); }).join('');
  }

  function toBytes(input) {
    if (input instanceof Uint8Array) return input;
    if (input instanceof ArrayBuffer) return new Uint8Array(input);
    if (typeof input === 'string') {
      var out = [];
      for (var i = 0; i < input.length; i++) {
        var c = input.charCodeAt(i);
        if (c < 0x80) out.push(c);
        else if (c < 0x800) { out.push(0xc0 | (c >> 6)); out.push(0x80 | (c & 0x3f)); }
        else { out.push(0xe0 | (c >> 12)); out.push(0x80 | ((c >> 6) & 0x3f)); out.push(0x80 | (c & 0x3f)); }
      }
      return new Uint8Array(out);
    }
    if (input && typeof input === 'object') {
      try { return toBytes(JSON.stringify(input)); } catch (e) { return toBytes(String(input)); }
    }
    if (input == null) return new Uint8Array(0);
    return toBytes(String(input));
  }

  function sha256(input) {
    return sha256Bytes(toBytes(input));
  }

  function backupHash(input) {
    if (typeof input === 'string') return sha256(input);
    if (input && typeof input === 'object') {
      try { return sha256(JSON.stringify(input)); } catch (e) { return sha256(String(input)); }
    }
    if (input == null) return sha256('');
    return sha256(String(input));
  }

  /* Yedek dosyasındaki benzersiz kelime kayıtlarını sayar. */
  function backupSummary(d) {
    var words = 0;
    var levelCount = 0;
    if (!d || typeof d !== 'object' || !d.levels || typeof d.levels !== 'object') {
      return { words: 0, levelCount: 0 };
    }
    Object.keys(d.levels).forEach(function (id) {
      var st = d.levels[id];
      if (!st || typeof st !== 'object') return;
      var set = {};
      ['known', 'wrong', 'srs', 'fav'].forEach(function (k) {
        var m = st[k];
        if (!m || typeof m !== 'object') return;
        Object.keys(m).forEach(function (w) { set[w] = 1; });
      });
      var n = Object.keys(set).length;
      if (n) { words += n; levelCount++; }
    });
    return { words: words, levelCount: levelCount };
  }

  function makeQuestion(entry, pool, levelId, qtype, canSpeak, shuffleFn) {
    qtype = resolveQtype(entry, qtype, canSpeak);
    var q = { levelId: levelId, w: entry.w, tr: entry.tr, p: entry.p, qtype: qtype };
    if (entry.ex) q.ex = entry.ex;
    if (entry.exTr) q.exTr = entry.exTr;
    if (entry.py) q.py = entry.py;
    if (entry.rom) q.rom = entry.rom;

    if (isTypedQtype(qtype)) return q;

    var shuf = shuffleFn || function (a) { return shuffleWith(a, Math.random); };
    var source = Array.isArray(pool) ? pool : [];

    if (qtype === 'reverse') {
      var used = {};
      used[entry.w] = 1;
      var others = [];
      var cand = shuf(source.filter(function (x) { return x !== entry; }));
      for (var i = 0; i < cand.length && others.length < 3; i++) {
        if (!used[cand[i].w]) { used[cand[i].w] = 1; others.push(cand[i]); }
      }
      var optsR = shuf([entry.w].concat(others.map(function (o) { return o.w; })));
      q.opts = optsR;
      q.answer = optsR.indexOf(entry.w);
      return q;
    }

    var target = normTr(entry.tr);
    var usedTr = {};
    usedTr[target] = 1;
    var othersTr = [];
    var candTr = shuf(source.filter(function (x) { return x !== entry; }));
    for (var j = 0; j < candTr.length && othersTr.length < 3; j++) {
      var key = normTr(candTr[j].tr);
      if (!usedTr[key]) { usedTr[key] = 1; othersTr.push(candTr[j]); }
    }
    var opts = shuf([entry.tr].concat(othersTr.map(function (o) { return o.tr; })));
    q.opts = opts;
    q.answer = opts.indexOf(entry.tr);
    return q;
  }

  /* Gramer anlatım kartları: kural cümlelerini adımlara böler, örnekleri ayrı karta koyar. */
  function splitRuleParts(rule) {
    var text = String(rule || '')
      .replace(/([.!?;])\s+/g, '$1\n')
      .replace(/。\s*/g, '。\n');
    return text.split('\n').map(function (s) {
      s = s.trim();
      if (/;$/.test(s)) s = s.replace(/;\s*$/, '.');
      return s;
    }).filter(function (s) { return s.length > 0; });
  }

  function normalizeLessonExamples(list) {
    if (!Array.isArray(list)) return [];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var x = list[i];
      if (typeof x === 'string') {
        if (x.trim()) out.push({ text: x.trim(), tr: '', note: '' });
        continue;
      }
      if (!x || typeof x !== 'object') continue;
      var text = typeof x.text === 'string' ? x.text.trim() : (typeof x.w === 'string' ? x.w.trim() : '');
      if (!text) continue;
      out.push({
        text: text,
        tr: typeof x.tr === 'string' ? x.tr.trim() : '',
        note: typeof x.note === 'string' ? x.note.trim() : ''
      });
    }
    return out;
  }

  function grammarLessonCards(topic, explicitLesson) {
    topic = topic || {};
    var cards = [];
    var explicit = Array.isArray(explicitLesson) ? explicitLesson : (Array.isArray(topic.lesson) ? topic.lesson : []);
    for (var i = 0; i < explicit.length; i++) {
      var c = explicit[i];
      if (!c || typeof c !== 'object') continue;
      var kind = c.kind === 'example' ? 'example' : (c.kind === 'tip' ? 'tip' : (c.kind === 'ready' ? 'ready' : 'rule'));
      var body = typeof c.body === 'string' ? c.body : (typeof c.text === 'string' ? c.text : '');
      var examples = normalizeLessonExamples(c.examples);
      cards.push({
        kind: kind,
        label: typeof c.label === 'string' && c.label.trim()
          ? c.label.trim()
          : (kind === 'example' ? 'Örnek ' + (i + 1) : (kind === 'ready' ? 'Hazırsın' : (kind === 'tip' ? 'Dikkat' : 'Kural'))),
        title: typeof c.title === 'string' && c.title.trim()
          ? c.title.trim()
          : (kind === 'example' ? 'Örnek cümle' : (topic.title || '')),
        body: body,
        examples: examples
      });
    }
    if (!cards.length) {
      var parts = splitRuleParts(topic.rule);
      if (!parts.length && topic.rule) parts = [String(topic.rule).trim()];
      parts.forEach(function (part, idx) {
        cards.push({
          kind: 'rule',
          label: parts.length > 1 ? 'Kural ' + (idx + 1) + ' / ' + parts.length : 'Kural',
          title: topic.title || '',
          body: part,
          examples: []
        });
      });
      var exs = Array.isArray(topic.examples) ? topic.examples : [];
      exs.forEach(function (ex, idx) {
        if (typeof ex !== 'string' || !ex.trim()) return;
        cards.push({
          kind: 'example',
          label: 'Örnek ' + (idx + 1),
          title: 'Örnek cümle ' + (idx + 1) + ' / ' + exs.length,
          body: ex.trim(),
          examples: []
        });
      });
    }
    var hasReady = cards.some(function (c) { return c.kind === 'ready'; });
    if (!hasReady) {
      var qn = Array.isArray(topic.quiz) ? topic.quiz.length : 0;
      cards.push({
        kind: 'ready',
        label: 'Hazırsın',
        title: 'Şimdi test zamanı',
        body: qn
          ? qn + ' soruluk mini testle öğrendiklerini dene. Her sorudan sonra doğru cevabı hemen göreceksin.'
          : 'Bu konu için mini test henüz eklenmemiş.',
        examples: []
      });
    }
    return cards;
  }
  return {
    KNOWN_BOX: KNOWN_BOX,
    pad2: pad2,
    dateStr: dateStr,
    addDays: addDays,
    normTr: normTr,
    normAnswer: normAnswer,
    normForeign: normForeign,
    editDistance: editDistance,
    isOneTypo: isOneTypo,
    cleanWord: cleanWord,
    foldTr: foldTr,
    wordCount: wordCount,
    isTypedSafe: isTypedSafe,
    isTypedQtype: isTypedQtype,
    resolveQtype: resolveQtype,
    mixedQtypes: mixedQtypes,
    pickMixedQtype: pickMixedQtype,
    writeCandidates: writeCandidates,
    freshDB: freshDB,
    normalizeDB: normalizeDB,
    isDue: isDue,
    srsAdvance: srsAdvance,
    streakInfo: streakInfo,
    sha256: sha256,
    sha256Hex: sha256,
    sha256Digest: sha256,
    computeSha256: sha256,
    computeSHA256: sha256,
    SHA256: sha256,
    digest: sha256,
    digestHex: sha256,
    hash: sha256,
    hashHex: sha256,
    hashString: sha256,
    hashText: sha256,
    backupHash: backupHash,
    backupHashHex: backupHash,
    hashBackup: backupHash,
    hashBackupData: backupHash,
    computeBackupHash: backupHash,
    backupSha256: backupHash,
    sha256Backup: backupHash,
    backupHashSha256: backupHash,
    sha256BackupHash: backupHash,
    backupDigest: backupHash,
    backupDigestHex: backupHash,
    computeHash: backupHash,
    computeHashHex: backupHash,
    yedekHash: backupHash,
    backupSummary: backupSummary,
    makeQuestion: makeQuestion,
    splitRuleParts: splitRuleParts,
    grammarLessonCards: grammarLessonCards
  };
});
