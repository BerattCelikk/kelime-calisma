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
    return qtype === 'write' || qtype === 'dictate';
  }

  function resolveQtype(entry, qtype, canSpeak) {
    if (qtype === 'listen' && !canSpeak) qtype = 'choice';
    if (qtype === 'dictate' && !canSpeak) qtype = 'write';
    if (isTypedQtype(qtype) && !isTypedSafe(entry)) qtype = 'choice';
    return qtype;
  }

  function mixedQtypes(entry, canSpeak) {
    var list = ['choice', 'reverse', 'write', 'listen', 'dictate'];
    if (!canSpeak) list = list.filter(function (k) { return k !== 'listen' && k !== 'dictate'; });
    if (!isTypedSafe(entry)) list = list.filter(function (k) { return k !== 'write' && k !== 'dictate'; });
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
      settings: { goal: 20, qtype: 'choice', theme: 'system', rate: 'normal', size: 'normal' }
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
    if (d.lastLang !== 'de') d.lastLang = 'en';
    if (!d.settings || typeof d.settings !== 'object') d.settings = {};
    if (typeof d.settings.goal !== 'number' || !(d.settings.goal >= 1)) d.settings.goal = 20;
    if (d.settings.goal > 500) d.settings.goal = 500;
    if (!QTYPES[d.settings.qtype]) d.settings.qtype = 'choice';
    if (d.settings.theme !== 'light' && d.settings.theme !== 'dark') d.settings.theme = 'system';
    if (d.settings.rate !== 'slow' && d.settings.rate !== 'fast') d.settings.rate = 'normal';
    if (d.settings.size !== 'large') d.settings.size = 'normal';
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
      bad: cur.bad || 0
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
    backupSummary: backupSummary,
    makeQuestion: makeQuestion
  };
});
