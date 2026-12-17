import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const core = require('../assets/js/core.js');

const TODAY = '2026-12-15';
const BOX_DAYS = [0, 1, 3, 7, 14, 30, 60];

test('gece yarısı günlük sayaç yeni güne sıfırlanır, geçmiş korunur', () => {
  const db = core.freshDB('2026-12-14');
  db.daily = { date: '2026-12-14', count: 12 };
  db.days['2026-12-14'] = 12;
  db.levels['en-b1'] = {
    known: { abandon: 1 },
    wrong: {},
    srs: { abandon: { box: 3, due: '2026-12-21', ok: 3, bad: 0 } },
    fav: {}
  };

  const normalized = core.normalizeDB(db, TODAY);
  assert.equal(normalized.daily.date, TODAY);
  assert.equal(normalized.daily.count, 0);
  assert.equal(normalized.days['2026-12-14'], 12);
  assert.equal(normalized.levels['en-b1'].known.abandon, 1);
  assert.equal(normalized.v, 2);
});

test('geçmiş günlük sayaç günlük geçmişte yoksa kurtarılır', () => {
  const db = core.freshDB('2026-12-14');
  db.daily = { date: '2026-12-14', count: 9 };
  db.days = {};
  const n = core.normalizeDB(db, TODAY);
  assert.equal(n.daily.date, TODAY);
  assert.equal(n.daily.count, 0);
  assert.equal(n.days['2026-12-14'], 9);
});

test('normalizeDB eksik alanları ve geçersiz ayarları onarır', () => {
  const db = core.normalizeDB(null, TODAY);
  assert.deepEqual(db.daily, { date: TODAY, count: 0 });
  assert.equal(db.lastLang, 'en');
  assert.equal(db.settings.goal, 20);
  assert.equal(db.settings.qtype, 'choice');

  const bad = core.normalizeDB({
    levels: { 'de-a1': { known: null } },
    settings: { goal: 0, qtype: 'yok', theme: 'x', rate: 'x', size: 'x' },
    lastLang: 'xx'
  }, TODAY);
  assert.deepEqual(bad.levels['de-a1'], { known: {}, wrong: {}, srs: {}, fav: {} });
  assert.equal(bad.settings.goal, 20);
  assert.equal(bad.settings.qtype, 'choice');
  assert.equal(bad.settings.theme, 'system');
  assert.equal(bad.settings.rate, 'normal');
  assert.equal(bad.settings.size, 'normal');
  assert.equal(bad.lastLang, 'en');
});

test('normalizeDB günlük hatırlatma ayarlarını doğrular', () => {
  const db = core.normalizeDB(null, TODAY);
  assert.equal(db.settings.reminder, false);
  assert.equal(db.settings.reminderTime, '20:00');

  const ok = core.normalizeDB({ settings: { reminder: true, reminderTime: '07:45' } }, TODAY);
  assert.equal(ok.settings.reminder, true);
  assert.equal(ok.settings.reminderTime, '07:45');

  const bad = core.normalizeDB({ settings: { reminder: 'evet', reminderTime: '25:99' } }, TODAY);
  assert.equal(bad.settings.reminder, false);
  assert.equal(bad.settings.reminderTime, '20:00');
});

test('eski "ilk doğruda öğrenildi" kayıtları 3. kutu kuralına uyarlanır', () => {
  const db = core.freshDB(TODAY);
  db.levels['en-b1'] = {
    known: { a: 1, b: 1, c: 1 },
    wrong: {},
    srs: {
      a: { box: 1, due: TODAY, ok: 1, bad: 0 },
      b: { box: 3, due: TODAY, ok: 3, bad: 0 },
      c: { box: 0, due: TODAY, ok: 0, bad: 0 }
    },
    fav: {}
  };
  const n = core.normalizeDB(db, TODAY);
  assert.equal(n.levels['en-b1'].known.a, undefined);
  assert.equal(n.levels['en-b1'].known.b, 1);
  assert.equal(n.levels['en-b1'].known.c, undefined);
});

test('SRS kutuları 1, 3, 7 gün aralıklı ilerler; yanlışta sıfırlanır', () => {
  let s = core.srsAdvance(undefined, true, TODAY, BOX_DAYS);
  assert.equal(s.box, 1);
  assert.equal(s.due, '2026-12-16');
  assert.equal(s.ok, 1);
  assert.equal(s.bad, 0);

  s = core.srsAdvance(s, true, TODAY, BOX_DAYS);
  assert.equal(s.box, 2);
  assert.equal(s.due, '2026-12-18');
  assert.equal(s.ok, 2);

  s = core.srsAdvance(s, true, TODAY, BOX_DAYS);
  assert.equal(s.box, 3);
  assert.equal(s.due, '2026-12-22');
  assert.equal(s.ok, 3);

  const bad = core.srsAdvance(s, false, TODAY, BOX_DAYS);
  assert.equal(bad.box, 0);
  assert.equal(bad.due, TODAY);
  assert.equal(bad.ok, 3);
  assert.equal(bad.bad, 1);
});

test('SRS en son kutuda taşmaz', () => {
  let s = { box: 6, due: TODAY, ok: 10, bad: 0 };
  s = core.srsAdvance(s, true, TODAY, BOX_DAYS);
  assert.equal(s.box, 6);
  assert.equal(s.due, '2027-02-13');
  assert.equal(s.ok, 11);
});

test('isDue yanlışları ve zamanı gelenleri döndürür', () => {
  const e = { w: 'book', tr: 'kitap' };
  assert.equal(core.isDue(e, null, TODAY), false);
  assert.equal(core.isDue(e, { wrong: {}, srs: {} }, TODAY), false);
  assert.equal(core.isDue(e, { wrong: { book: 1 }, srs: {} }, TODAY), true);
  assert.equal(core.isDue(e, { wrong: {}, srs: { book: { due: '2026-12-15' } } }, TODAY), true);
  assert.equal(core.isDue(e, { wrong: {}, srs: { book: { due: '2026-12-14' } } }, TODAY), true);
  assert.equal(core.isDue(e, { wrong: {}, srs: { book: { due: '2026-12-16' } } }, TODAY), false);
  const other = { wrong: { book: 1 }, srs: {} };
  assert.equal(core.isDue({ w: 'pen', tr: 'kalem' }, other, TODAY), false);
});

test('streakInfo mevcut ve en uzun seriyi hesaplar', () => {
  const days = {
    '2026-12-10': 10,
    '2026-12-11': 12,
    '2026-12-12': 5,
    '2026-12-13': 10,
    '2026-12-14': 11,
    '2026-12-15': 4
  };
  const s = core.streakInfo(days, TODAY, 10);
  assert.equal(s.cur, 2);
  assert.equal(s.best, 2);

  const s2 = core.streakInfo({
    '2026-12-12': 10,
    '2026-12-13': 10,
    '2026-12-14': 10,
    '2026-12-15': 10
  }, TODAY, 10);
  assert.equal(s2.cur, 4);
  assert.equal(s2.best, 4);

  const s3 = core.streakInfo({ '2026-12-15': 10 }, TODAY, 10);
  assert.equal(s3.cur, 1);
  assert.equal(s3.best, 1);

  const empty = core.streakInfo({}, TODAY, 10);
  assert.deepEqual(empty, { cur: 0, best: 0 });
});
