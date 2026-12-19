/* Kelime — sabitler, tanımlar (assets/js/app/constants.js)
   Parça: app.js içinden ayrıldı. Tüm dosyalar aynı genel kapsamı paylaşır;
   index.html içindeki sırayla yüklenir. */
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
    { id: 'weak', label: 'Zayıf' },
    { id: 'due', label: 'Bugün tekrar' },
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

