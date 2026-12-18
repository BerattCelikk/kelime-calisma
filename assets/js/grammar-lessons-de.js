/* Almanca gramer konuları için ayrıntılı başlangıç dersleri (kaydırmalı kartlar) */
window.GRAMMAR_LESSONS = window.GRAMMAR_LESSONS || {};

window.GRAMMAR_LESSONS["de-artikel"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Almancada isimlerin cinsiyeti var",
    body: "Türkçede “masa, kadın, ev” gibi isimlerin önüne artikel koymayız. Almancada ise her ismin bir cinsiyeti vardır ve isimle birlikte artikelini de ezberleriz:\n• der → eril (maskulin)\n• die → dişil (feminin)\n• das → nötr (nötr)\n\n“Hangi artikel geleceğini kelimenin anlamından tahmin edemeyiz.” Bu yüzden yeni kelime öğrenirken “Haus” değil, “das Haus” diye öğrenmek en kolay yoldur. Çoğul isimlerin artikeli her zaman die olur.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "der, die, das ve ein, eine, ein",
    body: "Belirli artikel (bir şeyi biliyoruz):\n• eril: der Mann\n• dişil: die Frau\n• nötr: das Kind\n• çoğul: die Kinder\n\nBelirsiz artikel (herhangi bir şey, “bir”):\n• eril: ein Mann\n• dişil: eine Frau\n• nötr: ein Kind\n• çoğul: çoğulda belirsiz artikel yoktur → Kinder (çocuklar)\n\nCümlede artikel ismin önünde durur: Das Haus ist groß. (Ev büyük.)",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Aşağıdaki cümlelerde artikelin ismin cinsiyetine ve sayısına göre değiştiğine dikkat et.",
    examples: [
      { text: "Das Haus ist groß.", tr: "Ev büyük.", note: "Haus nötr bir isim → das." },
      { text: "Die Frau wohnt hier.", tr: "Kadın burada oturuyor.", note: "Frau dişil → die." },
      { text: "Die Kinder spielen draußen.", tr: "Çocuklar dışarıda oynuyor.", note: "Çoğul isimler daima die alır." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “Das Frau” denmez; Frau dişildir: die Frau.\n• “Die Haus” denmez; Haus nötrdür: das Haus.\n• Çoğulda belirsiz artikel kullanılmaz: “eine Kinder” değil, “Kinder”.\n• Artikel Türkçeye çevrilince her zaman “bir” demez; çoğu zaman ismin cinsiyetini gösteren gramer parçasıdır.\n• Bazı isimler mesleğe göre cinsiyet değiştirir: der Lehrer (erkek öğretmen) / die Lehrerin (kadın öğretmen).",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Her Almanca isim der, die veya das alır.\n• Belirli: der / die / das; çoğul: die.\n• Belirsiz: ein / eine / ein; çoğulda belirsiz artikel yok.\n• Yeni kelimeyi artikeliyle birlikte öğren: das Buch, die Stadt, der Tisch.\n• Bir ismi cümlede kullanırken önce cinsiyetini, sonra çoğul olup olmadığını düşün.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-kasus"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Kasus (hâl) nedir?",
    body: "Türkçede isimlerin hâllerini eklerle belirtiriz: “ev”, “evi”, “eve”, “evin”. Almancada bu görevi ismin önündeki artikel üstlenir; yani artikel cümledeki göreve göre değişir. Buna Kasus (hâl) denir.\n\nBu derste iki temel hâli öğreneceksin:\n• Nominativ → cümlenin öznesi: “Kim/ne yapıyor?”\n• Akkusativ → doğrudan nesne: “Kimi/neyi?”\n\nÖnce özneyi bul, sonra nesneyi. Artikel buna göre değişecek.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Der → den, ein → einen",
    body: "Nominativ (özne):\n• der Mann / ein Mann\n• die Frau / eine Frau\n• das Kind / ein Kind\n• die Kinder / Kinder\n\nAkkusativ (nesne):\n• den Mann / einen Mann (eril değişir!)\n• die Frau / eine Frau (dişil aynı)\n• das Kind / ein Kind (nötr aynı)\n• die Kinder / Kinder (çoğul aynı)\n\nYani sadece eril isimlerde artikel değişir: der → den, ein → einen.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Her cümlede önce özneyi (Nominativ), sonra nesneyi (Akkusativ) bul.",
    examples: [
      { text: "Der Mann liest den Brief.", tr: "Adam mektubu okuyor.", note: "Der Mann = özne; den Brief = nesne → der değişti, den oldu." },
      { text: "Sie kauft einen Apfel.", tr: "O bir elma alıyor.", note: "Apfel eril; nesne olduğu için ein → einen." },
      { text: "Die Kinder sehen die Katze.", tr: "Çocuklar kediyi görüyor.", note: "Dişil isimlerde Nominativ ve Akkusativ aynıdır: die Katze." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “Ich sehe der Mann” denmez; nesne eril olduğu için “Ich sehe den Mann” denir.\n• Nesne olduğu hâlde artikel değişmeyince de doğrudur: “Ich sehe die Frau.”\n• Cümlenin ilk kelimesi her zaman özne değildir: “Heute kauft der Mann den Brief.” Burada özne der Mann’dır.\n• Türkçede “-i” eki her isme gelirken Almancada sadece eril artikel değişir; bu yüzden ismin cinsiyetini bilmek çok önemlidir.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Nominativ = özne (der / die / das / ein / eine / ein).\n• Akkusativ = doğrudan nesne (den / die / das / einen / eine / ein).\n• Eril isimlerde der → den, ein → einen olur.\n• Dişil, nötr ve çoğulda artikel değişmez.\n• Cümleyi kurarken önce “Kim yapıyor?”, sonra “Neyi yapıyor?” diye sor.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-dativ"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Dativ nedir?",
    body: "Dativ, eylemin “kime” veya “ne için” yapıldığını anlatan dolaylı nesnedir. Türkçedeki “kime, neye, -e, -de” anlamlarını verir.\n\nÖrnek: “Ich gebe dem Kind ein Buch.” (Çocuğa bir kitap veriyorum.) Burada kitap doğrudan nesne (Akkusativ), çocuk ise kitabın verildiği kişi yani dolaylı nesnedir (Dativ).\n\nDativ’i sadece nesnelerde değil, bazı fiillerde ve “mit, bei, nach, von, zu” gibi edatlardan sonra da kullanırız.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Dativ artikelleri",
    body: "Belirli artikel:\n• der → dem (erkek)\n• die → der (kadın)\n• das → dem (nötr)\n• die (çoğul) → den + ismin sonuna -n\n\nBelirsiz artikel:\n• ein → einem\n• eine → einer\n• ein → einem\n• çoğul → keine Dativ belirsiz artikel / “+n”\n\nÖrnek: das Kind → dem Kind / die Frau → der Frau / die Kinder → den Kindern.\n\nDativ isteyen yaygın fiiller: helfen (yardım etmek), danken (teşekkür etmek), antworten (cevap vermek), gefallen (hoşuna gitmek).\nDativ isteyen edatlar: mit, bei, nach, von, zu, aus, seit, gegenüber.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Aşağıdaki cümlelerde Dativ’in hem fiillerle hem edatlarla nasıl kullanıldığını gör.",
    examples: [
      { text: "Ich helfe dem Kind.", tr: "Çocuğa yardım ediyorum.", note: "helfen Dativ ister; das Kind → dem Kind." },
      { text: "Sie antwortet der Lehrerin.", tr: "Öğretmene cevap veriyor.", note: "die Lehrerin → der Lehrerin." },
      { text: "Ich fahre mit dem Bus.", tr: "Otobüsle gidiyorum.", note: "mit edatı Dativ ister; der Bus → dem Bus." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “Ich helfe das Kind” denmez; helfen Dativ ister: “dem Kind”.\n• Çoğulda isme -n eklemeyi unutma: “mit die Kinder” değil, “mit den Kindern”.\n• “zu” edatı Dativ alır: zu dem → zum, zu der → zur.\n• Fiilin hangi hâli istediğini ezberlemek gerekir; her fiil Akkusativ almaz.\n• “Ich bin bei der Arbeit” (işteyim) kalıbında bei + Dativ birlikte öğrenilir.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Dativ = dolaylı nesne / “kime, neye” sorusunun cevabı.\n• der → dem, die → der, das → dem, çoğul die → den (+n).\n• ein → einem, eine → einer, ein → einem.\n• helfen, danken, antworten, gefallen fiilleri Dativ alır.\n• mit, bei, nach, von, zu, aus, seit edatlarından sonra Dativ gelir.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-genitiv"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Genitiv iyelik demektir",
    body: "Genitiv, bir şeyin kime ait olduğunu anlatır: “kimin?” sorusunun cevabıdır. Türkçedeki “-ın/-in/-un/-ün” iyelik ekinin karşılığıdır: “Aylin’in kitabı” gibi.\n\nAlmancada iki yolla iyelik kurulur:\n1) Sahibin ismi cümlede Genitiv artikel alır: das Auto des Vaters (babanın arabası).\n2) Bazı edatlar Genitiv ister: wegen (yüzünden/nedeniyle), trotz (rağmen), während (sırasında).\n\nGünlük konuşmada iyelik için “von + Dativ” de kullanılır: das Auto von meinem Vater.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "des, der, des, der",
    body: "Belirli artikel Genitiv:\n• eril: des Vaters (eril isimlere -(e)s eklenir)\n• dişil: der Mutter (ek yok)\n• nötr: des Kindes (nötr isimlere -(e)s eklenir)\n• çoğul: der Kinder (ek yok)\n\nBelirsiz artikel Genitiv:\n• eril: eines Vaters\n• dişil: einer Mutter\n• nötr: eines Kindes\n\nİyelik zamirleri de aynı ekleri alır: mein → meines, dein → deines, sein → seines.\nGenitiv isteyen edatlar: wegen, trotz, während, innerhalb, außerhalb, statt.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Aşağıdaki örneklerde sahip olan isim ve ek dikkatini çeksin.",
    examples: [
      { text: "Das ist das Auto meines Bruders.", tr: "Bu, kardeşimin arabası.", note: "mein Bruder eril → meines Bruders." },
      { text: "Wegen des Regens bleiben wir zu Hause.", tr: "Yağmur yüzünden evde kalıyoruz.", note: "wegen + Genitiv; der Regen → des Regens." },
      { text: "Die Farbe der Wand ist weiß.", tr: "Duvarın rengi beyaz.", note: "die Wand dişil → der Wand." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• Eril/nötr isimlere -(e)s eklemeyi unutma: “das Auto des Vater” değil, “des Vaters”.\n• Dişil ve çoğulda isme ek gelmez: “die Tasche der Frau”, “die Spielzeuge der Kinder”.\n• Özel isimlerde iyelik -s ile de gösterilir: Annes Auto (Anne’nin arabası).\n• “wegen” günlük dilde bazen Dativ ile görülür ama standart Almancada Genitiv alır.\n• “von + Dativ” konuşma dilinde yaygındır: das Auto von meinem Bruder.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Genitiv = iyelik, “kimin?” sorusu.\n• des + eril/nötr isim + -(e)s; der + dişil/çoğul isim.\n• Belirsiz: eines / einer / eines.\n• wegen, trotz, während, innerhalb edatları Genitiv ister.\n• Günlük dilde “von + Dativ” iyeliği anlatmak için sık kullanılır.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-praesens"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Präsens hem şimdi hem genel rutin",
    body: "Almancada şu anda olan bir eylemle her gün yapılan bir alışkanlığı anlatmak için aynı zaman kullanılır: Präsens. Türkçedeki geniş zaman ve şimdiki zamanın ikisinin de karşılığıdır.\n\n“Ich trinke Kaffee.” cümlesi hem “Kahve içiyorum.” hem “Kahve içerim.” anlamına gelebilir. Hangi anlamda olduğunu zaman zarfları belirler: jetzt (şimdi), jeden Tag (her gün), immer (her zaman).",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Fiil çekimi ve ayrılabilen fiiller",
    body: "Fiil köküne kişi eki gelir: ich mach-e, du mach-st, er/sie/es mach-t, wir mach-en, ihr mach-t, sie/Sie mach-en.\n\nKök ünlüsü değişen fiiller vardır: lesen → du liest, er liest; fahren → du fährst, er fährt; sprechen → du sprichst, er spricht.\n\nAyrılabilen fiillerde önek (auf-, an-, aus-, ein- gibi) cümlenin sonuna gider: aufstehen → Ich stehe um 7 Uhr auf. (Saat 7’de kalkarım.)",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "İlk iki cümlede ayrılabilen fiil, üçüncüsünde ünlü değişimi var.",
    examples: [
      { text: "Ich stehe jeden Tag um sieben Uhr auf.", tr: "Her gün saat yedide kalkarım.", note: "aufstehen ayrılır: auf cümle sonunda." },
      { text: "Er fährt mit dem Rad zur Arbeit.", tr: "İşe bisikletle gider.", note: "fahren → er fährt; mit dem Rad = bisikletle." },
      { text: "Wir kaufen im Supermarkt ein.", tr: "Süpermarkette alışveriş yaparız.", note: "einkaufen ayrılır: ein cümle sonunda." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “Du lesst” değil, “du liest” denir; kök ünlüsü değişir.\n• Ayrılabilen fiilin önekini unutma: “Ich stehe um 7 Uhr” eksik kalır; “Ich stehe um 7 Uhr auf.”\n• Ayrılabilen fiil yan cümledeyse önek tekrar birleşir: “Ich weiß, dass er um 7 Uhr aufsteht.”\n• Şimdiki zaman için “sein + -yor” gibi ayrı bir yapı yoktur; Präsens yeterlidir.\n• “Ich bin Student” cümlesinde fiil yoktur; isim cümlesinde sein (bin) kullanılır.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Präsens = şimdiki zaman + geniş zaman.\n• Ekler: -e, -st, -t, -en, -t, -en.\n• Bazı fiillerde du/er biçiminde ünlü değişir (lesen → liest, fahren → fährt).\n• Ayrılabilen fiillerde önek cümle sonuna gider.\n• Zaman zarfları anlamı belirler: jetzt, jeden Tag, immer, heute.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-perfekt"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Perfekt: geçmişi anlatmanın en yaygın yolu",
    body: "Almancada günlük konuşmada geçmişte olan şeyler genellikle Perfekt ile anlatılır: “Ich habe gestern einen Film gesehen.” (Dün bir film izledim.)\n\nPerfekt iki parçadan oluşur: yardımcı fiil (haben veya sein) + asıl fiilin Partizip II (3. hâli). Yardımcı fiil cümlenin ikinci yerinde çekimlenir; Partizip II cümlenin sonuna gider.\n\nYazılı ve resmî anlatımda Präteritum tercih edilir; ama günlük konuşma ve mesajlaşmada Perfekt çok daha yaygındır.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "haben mı, sein mi? Partizip II nasıl yapılır?",
    body: "Çoğu fiil haben ile kullanılır: Ich habe gemacht, wir haben gespielt.\nHareket (gitmek, gelmek, gitmek) ve durum değişimi (olmak, uyanmak, doğmak) bildiren fiiller sein alır: gehen → ist gegangen, fahren → ist gefahren, kommen → ist gekommen, werden → ist geworden. “sein” ve “bleiben” da sein alır.\n\nPartizip II:\n• Düzenli: ge- + kök + -t → machen → gemacht, spielen → gespielt.\n• Düzensiz: genellikle ge- + kök (değişmiş olabilir) + -en → sehen → gesehen, fahren → gefahren, schreiben → geschrieben.\n• Ayrılabilen fiillerde: aufstehen → aufgestanden, einkaufen → eingekauft.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Yardımcı fiil ikinci yerde, Partizip II sonda.",
    examples: [
      { text: "Ich habe gestern einen Film gesehen.", tr: "Dün bir film izledim.", note: "haben + gesehen; gesehen cümle sonunda." },
      { text: "Wir sind nach Berlin gefahren.", tr: "Berlin’e gittik.", note: "hareket fiili → sein: sind gefahren." },
      { text: "Sie hat ihre Hausaufgaben gemacht.", tr: "Ödevini yaptı.", note: "düzenli fiil: machen → gemacht." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “Ich habe nach Berlin gefahren” günlük dilde duyulabilse de standart cümle “Ich bin nach Berlin gefahren” olur.\n• Partizip II’yi cümlenin ortasına koyma: “Ich habe gesehen einen Film” değil, “Ich habe einen Film gesehen.”\n• “gehen” fiilinin Perfekt’i “gegangen”dir, “gegeht” değil.\n• Ayrılabilen fiilin Partizip II’si birleşik yazılır: “Ich bin um 7 Uhr aufgestanden.”\n• Soru: “Hast du das gemacht?” / “Bist du nach Hause gegangen?”",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Perfekt = haben/sein + Partizip II.\n• Yardımcı fiil 2. yerde, Partizip II sonda.\n• Çoğu fiil haben alır; hareket/durum değişimi ve bleiben/sein sein alır.\n• Düzenli Partizip II: ge-...-t; düzensiz: ge-...-en.\n• Ayrılabilen fiillerde önek “ge” ile birleşir: aufgestanden, eingekauft.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-modalverben"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Modalverben nedir?",
    body: "Modal fiiller bir eylemin kendisini değil, ona bakışını anlatır: yapabiliyor musun (können), yapmak zorunda mısın (müssen), izin var mı (dürfen), yapmalı mısın (sollen), istiyor musun (wollen), seviyor musun (mögen).\n\nTürkçede bunları “-ebilir, -meli, -mak zorunda” gibi eklerle veririz. Almancada modal fiil cümlenin ikinci yerinde çekimlenir; asıl fiil ise hiç çekimlenmeden mastar hâliyle cümlenin sonuna gider: “Ich kann heute nicht kommen.” (Bugün gelemem.)",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Modal fiillerin çekimi",
    body: "Tekil çekimlerde kök ünlüsü sık sık değişir; ich ve er/sie/es aynı biçimi alır:\n• können: ich kann, du kannst, er kann, wir können, ihr könnt, sie können\n• müssen: ich muss, du musst, er muss, wir müssen\n• dürfen: ich darf, du darfst, er darf, wir dürfen\n• sollen: ich soll, du sollst, er soll (düzenli)\n• wollen: ich will, du willst, er will\n• mögen: ich mag, du magst, er mag\n\nCümle sırası: Özne + modal + … + asıl fiil (mastar).\nOlumsuz: modal + nicht → Ich kann nicht schwimmen.\nSoru: modal başa gelir → Kannst du kommen?",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Dikkat et: çekimlenen kelime modal, sonda duran kelime ise mastar hâlindeki asıl fiil.",
    examples: [
      { text: "Ich kann heute nicht kommen.", tr: "Bugün gelemem.", note: "kann (modal) + kommen (mastar, sonda)." },
      { text: "Du musst mehr schlafen.", tr: "Daha çok uyumalısın.", note: "musst + schlafen sonda." },
      { text: "Wir dürfen hier nicht rauchen.", tr: "Burada sigara içemeyiz.", note: "dürfen + nicht = izin yok; rauchen sonda." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “Ich kann nicht komme” denmez; asıl fiil mastar kalır: “Ich kann nicht kommen.”\n• “Du musst zu schlafen” gibi “zu” ekleme; modal fiilden sonra yalın mastar gelir.\n• “müssen” (gerekmek) ile “dürfen” (izin) farklıdır: “Ich muss gehen” = gitmeliyim; “Ich darf gehen” = gitmem serbest.\n• “nicht müssen” = zorunda değilim; “nicht dürfen” = yasak.\n• Modal fiilin kendisi mastar olarak da kullanılabilir: “Ich will schwimmen können.”",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Modal fiil ikinci yerde çekimlenir, asıl fiil mastar olarak sonda durur.\n• können = -ebilmek, müssen = -meli/zorunda, dürfen = izin, sollen = -meli (tavsiye/görev), wollen = istemek, mögen = sevmek.\n• ich ve er/sie/es biçimleri çoğu modalda aynıdır: kann, muss, darf, will, mag.\n• Olumsuzlukta “nicht” modal ile mastar arasına gelir.\n• Soruda modal fiil başa geçer: Kannst du…?",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-wortstellung"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Almancada kelime sırası: fiil ikinci sırada",
    body: "Türkçede fiil genellikle cümlenin sonundadır. Almancada ise ana cümlede çekimli fiil her zaman ikinci sırada yer alır. Bu kural Almancanın en temel kurallarından biridir.\n\n“Ich gehe heute ins Kino.” cümlesinde fiil “gehe” ikinci sırada. Cümleye başka bir kelimeyle başlarsan da fiil yine ikinci sırada kalır; bu yüzden özne fiilden sonra gelir: “Heute gehe ich ins Kino.”",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Ana cümle, soru ve yan cümle",
    body: "Ana cümle: 1. sıra + FİİL (2. sıra) + diğerleri.\n• Ich (1) gehe (2) heute ins Kino.\nZarf başta olursa: Heute (1) gehe (2) ich ins Kino.\n\nEvet/hayır sorusu: fiil en başa gelir + özne.\n• Trinkst du Kaffee? (Kahve içer misin?)\nSoru kelimeli soru: soru kelimesi 1. sırada, fiil 2. sırada.\n• Wann kommst du? (Ne zaman geliyorsun?)\n\nYan cümle: bağlaç fiili sona iter. “Ich weiß, dass er in Berlin wohnt.” (Onun Berlin’de oturduğunu biliyorum.)",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Üç cümlede de fiilin konumuna dikkat et.",
    examples: [
      { text: "Heute gehe ich ins Kino.", tr: "Bugün sinemaya gidiyorum.", note: "Heute 1. sıra, gehe 2. sıra, ich sonra gelir." },
      { text: "Trinkst du Kaffee?", tr: "Kahve içiyor musun?", note: "Evet/hayır sorusunda fiil başta." },
      { text: "Ich weiß, dass er in Berlin wohnt.", tr: "Onun Berlin’de yaşadığını biliyorum.", note: "dass yan cümlesi kurar, fiil wohnt sonda." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “Heute ich gehe ins Kino” yanlıştır; zarf başta olunca fiil ikinci, özne üçüncü sırada olur: “Heute gehe ich ins Kino.”\n• Cümleye “und, aber, oder, denn” bağlaçlarıyla devam ediyorsan sıra değişmez: “Ich bin müde, aber ich gehe ins Kino.”\n• “weil, dass, wenn, obwohl” yan cümlede fiili sona iter.\n• Türkçe düşünüp fiili sonda koyma: “Ich ins Kino gehe” yanlıştır.\n• Cümlede çekimli fiil hangisiyse ikinci sıraya o girer; Perfekt’te yardımcı fiil ikinci, Partizip II sondadır.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Ana cümlede çekimli fiil her zaman 2. sırada.\n• 1. sıraya zarf koyarsan özne fiilden sonra gelir.\n• Evet/hayır sorusunda fiil en başta.\n• Soru kelimeli soruda soru kelimesi başta, fiil ikinci sırada.\n• Yan cümlede bağlaç (weil, dass, wenn, obwohl) fiili sona iter.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-nebensatz"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Nebensatz nedir?",
    body: "Nebensatz (yan cümle), ana cümlenin anlamını tamamlayan ve tek başına genellikle tam bir yargı vermeyen cümledir. Türkçedeki “çünkü, ki, -ince, -e rağmen” yapılarının karşılığıdır.\n\nAlmancada yan cümleyi tanımanın en kolay yolu bağlaca ve fiilin yerine bakmaktır: “weil, dass, wenn, obwohl” gibi bağlaçlardan sonra çekimli fiil cümlenin en sonuna gider: “Ich komme nicht, weil ich krank bin.” (Hasta olduğum için gelmiyorum.)",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Bağlaçlar ve fiilin yeri",
    body: "Yan cümle bağlaçlarında çekimli fiil sona gider:\n• weil → çünkü / -dığı için: Ich lerne Deutsch, weil ich in Berlin wohne.\n• dass → ki / -dığını: Er sagt, dass er morgen kommt.\n• wenn → eğer / -ınca: Wenn es regnet, bleiben wir zu Hause.\n• obwohl → -e rağmen: Obwohl es kalt ist, gehen wir spazieren.\n• während → iken / -e karşılık: Während ich lese, hört er Musik.\n\nYan cümle cümle başında gelirse ana cümlede fiil hemen yan cümleden sonra (2. sırada) gelir: “Wenn es regnet, bleiben wir zu Hause.”",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Fiilin yan cümlenin sonuna gidişine dikkat et.",
    examples: [
      { text: "Ich komme nicht, weil ich krank bin.", tr: "Hasta olduğum için gelmiyorum.", note: "weil yan cümlesi; çekimli fiil bin sonda." },
      { text: "Er sagt, dass er morgen kommt.", tr: "Yarın geleceğini söylüyor.", note: "dass cümlesi; kommt sonda." },
      { text: "Obwohl es kalt ist, gehen wir spazieren.", tr: "Hava soğuk olmasına rağmen yürüyüşe çıkıyoruz.", note: "Yan cümle başta; ana cümede fiil hemen sonra: gehen." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “weil ich bin krank” yanlıştır; fiil sona gider: “weil ich krank bin”.\n• Yan cümle başta ise virgülden sonra özne değil fiil gelir: “Weil ich krank bin, komme ich nicht.”\n• “dass” ile “das” farklıdır: “das” artikel, “dass” bağlaçtır.\n• “wenn” hem “eğer” hem “...-ınca” anlamı verir; bağlamdan anlaşılır.\n• “obwohl” zıtlık, “weil” sebep bildirir; ikisini karıştırma.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Yan cümle bağlaçları: weil, dass, wenn, obwohl, während.\n• Bu bağlaçlardan sonra çekimli fiil cümle sonuna gider.\n• Yan cümle başta olursa ana cümlede fiil hemen arkadan gelir.\n• weil = sebep, dass = nesne cümlesi, wenn = koşul/zaman, obwohl = zıtlık.\n• Ana cümlede fiil 2. sırada kalır.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-adjektiv"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Sıfatlar isimden önce gelince ek alır",
    body: "Türkçede sıfatlar ismin önüne ek almadan gelir: “güzel ev”. Almancada da sıfat isimden önce gelir ama artikel türüne ve cümlenin hâline göre sıfata eklenen harfler değişir. Buna Adjektivdeklination (sıfat çekimi) denir.\n\nÖrneğin “ein guter Freund” (iyi bir arkadaş) derken “gut” sıfatı -er alır; “eine gute Idee” derken -e alır. Bu ekler tesadüf değildir; ismin cinsiyetini ve hâlini ele verir.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Belirli ve belirsiz artikelden sonra ekler",
    body: "Belirli artikelden sonra (der/die/das):\n• Nominativ: der gute Freund, die gute Idee, das gute Kind → -e\n• Akkusativ: den guten Freund, die gute Idee, das gute Kind → eril -en, dişil/nötr -e\n• Dativ: dem guten Freund, der guten Idee, dem guten Kind → -en\n\nBelirsiz artikelden sonra (ein/eine/ein):\n• Nominativ: ein guter Freund, eine gute Idee, ein gutes Kind\n• Akkusativ: einen guten Freund, eine gute Idee, ein gutes Kind\n• Dativ: einem guten Freund, einer guten Idee, einem guten Kind\n\nKural: Belirsiz artikel cinsiyeti göstermediği için sıfat bu bilgiyi taşır: -er (eril), -e (dişil), -es (nötr).",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Aşağıdaki örneklerde sıfat eklerinin artikel ve hâle göre değiştiğini gör.",
    examples: [
      { text: "Das ist ein guter Freund.", tr: "Bu iyi bir arkadaş.", note: "der Freund eril; ein + gut + er." },
      { text: "Ich habe eine schöne Wohnung.", tr: "Güzel bir dairem var.", note: "die Wohnung dişil; eine + schön + e." },
      { text: "Wir kaufen frisches Brot.", tr: "Taze ekmek alıyoruz.", note: "das Brot nötr, artikel yok; frisch + es." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “ein gut Freund” eksiktir; eril Nominativ’de “ein guter Freund” gerekir.\n• “das gute Kind” doğrudur ama Akkusativ’de de “das gute Kind” kalır; nötr değişmez.\n• Dativ’de sıfat neredeyse her zaman -en alır: dem guten Kind, der guten Frau.\n• Artikel yoksa sıfat cinsiyeti gösterir: guter Wein (eril), gute Milch (dişil), gutes Wasser (nötr).\n• Sıfat yüklem olarak kullanılırsa ek almaz: “Das Haus ist groß.” (Ev büyük.)",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Sıfat isimden önce gelirse ek alır; yüklemse almaz.\n• Belirli artikelden sonra: çoğunlukla -e (Nominativ tekil) veya -en (diğer hâller).\n• Belirsiz artikelden sonra: eril -er, dişil -e, nötr -es (Nominativ).\n• Akkusativ eril -en; Dativ her cinsiyette -en.\n• Artikel yoksa sıfat cinsiyeti gösterir: guter, gute, gutes.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-konjunktiv2"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Konjunktiv II: hayal ve kibarlık",
    body: "Konjunktiv II gerçekleşmemiş hayalleri, koşulları, önerileri ve kibar istekleri anlatır. Türkçedeki “-seydim, -ebilirdim, -meliydim” gibi yapıların karşılığıdır.\n\n“Wenn ich Zeit hätte, würde ich mehr reisen.” (Zamanım olsaydı daha çok seyahat ederdim.) Burada zaman yok gerçek bir durum değil, hayal edilen bir koşuldur. Bu yüzden fiil normal çekim yerine Konjunktiv II biçiminde kullanılır.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "würde + mastar ve sık fiiller",
    body: "En yaygın yapı: würde + mastar (cümlenin sonunda).\n• Ich würde mehr reisen. (Daha çok seyahat ederdim.)\n• Wenn ich Zeit hätte, würde ich kommen.\n\nSık kullanılan fiillerde kısa biçim tercih edilir:\n• haben → hätte\n• sein → wäre\n• können → könnte\n• müssen → müsste\n• dürfen → dürfte\n• mögen → möchte\n• werden → würde\n\nKibar isteklerde de kullanılır: Könntest du mir bitte helfen? (Bana yardım edebilir misin?)",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "İlk iki cümlede hayali koşul, üçüncüsünde kibar bir istek var.",
    examples: [
      { text: "Wenn ich Zeit hätte, würde ich mehr reisen.", tr: "Zamanım olsaydı daha çok seyahat ederdim.", note: "hätte (haben) + würde reisen." },
      { text: "Ich wäre gern in Berlin.", tr: "Keşke Berlin’de olsaydım.", note: "sein → wäre; gern isteği yumuşatır." },
      { text: "Könntest du mir bitte helfen?", tr: "Bana yardım edebilir misin?", note: "können → könntest; kibar rica." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “Wenn ich Zeit habe, würde ich reisen” koşulun gerçek olabileceğini anlatır; hayali koşul için “hätte” kullan: “Wenn ich Zeit hätte, würde ich reisen.”\n• “würde” yan cümlede değil genellikle ana cümlede kullanılır: “Wenn ich Zeit hätte, würde ich kommen.”\n• Kibar istekte “Willst du mir helfen?” sert olabilir; “Könntest du mir helfen?” daha naziktir.\n• “wäre” (olmak) ile “hätte” (sahip olmak) yer değiştirmez.\n• “möchte” de Konjunktiv II’dir ve “istemek” anlamında kibar bir biçimdir.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Konjunktiv II = hayal, koşul, öneri, kibar istek.\n• Yaygın yapı: würde + mastar.\n• Önemli kısa biçimler: hätte, wäre, könnte, müsste, dürfte, möchte.\n• Kalıp: Wenn + ... hätte/wäre, würde + mastar.\n• Günlük yaşamda en sık duyacağın yer: kibar rica ve “keşke” cümleleri.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-passiv"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Passiv: eylemin ön planda olduğu cümle",
    body: "Aktif cümlede eylemi kimin yaptığı önemlidir: “Die Firma putzt das Haus.” (Firma evi temizliyor.) Passiv cümlede ise eylemi kimin yaptığı arka plana atılır ve eylemin kendisi öne çıkar: “Das Haus wird geputzt.” (Ev temizleniyor.)\n\nKimin yaptığı bilinmiyorsa, önemsizse veya herkesçe biliniyorsa Passiv kullanılır. Haberlerde, resmî metinlerde ve tariflerde çok sıktır.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "werden + Partizip II",
    body: "Formül: werden (çekimli) + Partizip II (cümle sonunda).\n• Şimdiki zaman: das Haus wird geputzt / die Häuser werden geputzt.\n• Geçmiş zaman: das Haus wurde geputzt / die Häuser wurden geputzt.\n• Perfekt: das Haus ist geputzt worden.\n\nEylemi yapan kişi eklenmek istenirse “von + Dativ” kullanılır: Das Problem wird von der Firma gelöst. (Sorun firma tarafından çözülüyor.)\n\nOlumsuz: Das Haus wird nicht geputzt.\nSoru: Wird das Haus geputzt?",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Üç cümlede de eylemi yapan değil, eylem ve sonucu ön planda.",
    examples: [
      { text: "Das Haus wird jeden Tag geputzt.", tr: "Ev her gün temizleniyor.", note: "werden + Partizip II: wird geputzt." },
      { text: "Die E-Mail wurde gestern geschickt.", tr: "E-posta dün gönderildi.", note: "geçmiş: wurde + geschickt." },
      { text: "Das Problem wird von der Firma gelöst.", tr: "Sorun firma tarafından çözülüyor.", note: "Yapan kişi: von + Dativ (von der Firma)." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “Das Haus ist geputzt” cümlesi “ev temizlendi/temiz durumda” anlamına gelir; şimdiki edilgen için “wird geputzt” gerekir.\n• Partizip II’yi başa koyma: “Geputzt wird das Haus” vurgu için mümkündür ama normal sıra “Das Haus wird geputzt.”\n• Partizip II düzensiz olabilir: schreiben → geschrieben, bauen → gebaut.\n• Yapan kişi için “von + Dativ” kullanılır; “mit” değil.\n• Öznenin tekil/çoğul olması werden’i değiştirir: wird / werden.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Passiv = werden + Partizip II.\n• Şimdiki: wird/werden + Partizip II. Geçmiş: wurde/wurden + Partizip II.\n• Yapan kişi önemliyse “von + Dativ” eklenir.\n• Eylemi yapan bilinmiyor/önemsizse Passiv tercih edilir.\n• Partizip II’yi düzenli/düzensiz olarak ayrı öğren.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-konnektoren"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Konnektoren: cümleleri bağlayan kelimeler",
    body: "Konnektoren, iki cümleyi birbirine bağlayarak neden, sonuç, zıtlık veya ekleme anlamı verir. Türkçedeki “bu yüzden, buna rağmen, hem ... hem de” gibi ifadelerin karşılığıdır.\n\nAlmancada her bağlacın fiilin yerini farklı etkilemesi işini zorlaştırabilir: bazıları fiil ikinci sırada kalır (deshalb, trotzdem), bazıları fiili sona iter (obwohl, weil). Bu yüzden bağlacı öğrenirken fiille olan ilişkisini de birlikte öğrenmelisin.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Hangi bağlaç fiilin yerini nasıl değiştirir?",
    body: "Fiil 2. sırada kalır (bağlaç 1. sırada):\n• deshalb / daher → bu yüzden: Es regnete, deshalb blieben wir zu Hause.\n• trotzdem → buna rağmen: Trotzdem war der Tag schön.\n• außerdem → ayrıca: Außerdem spreche ich Englisch.\n\nYan cümle kurar, fiil sona gider:\n• obwohl → -e rağmen: Obwohl es kalt war, gingen wir spazieren.\n• weil → çünkü: Ich bleibe zu Hause, weil es regnet.\n\nİkili yapılar:\n• sowohl A als auch B → hem A hem B\n• entweder A oder B → ya A ya B\n• nicht nur A, sondern auch B → sadece A değil, B de\n• weder A noch B → ne A ne B",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Bağlacın anlamı kadar fiilin yerini nasıl etkilediğine de dikkat et.",
    examples: [
      { text: "Es regnete, deshalb blieben wir zu Hause.", tr: "Yağmur yağıyordu, bu yüzden evde kaldık.", note: "deshalb 1. sırada; fiil blieben 2. sırada." },
      { text: "Trotzdem war der Tag schön.", tr: "Buna rağmen gün güzeldi.", note: "trotzdem + fiil ikinci sırada: war." },
      { text: "Sie spricht sowohl Deutsch als auch Englisch.", tr: "Hem Almanca hem İngilizce konuşuyor.", note: "sowohl ... als auch ikili bağlaç." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “deshalb ich gehe” yanlıştır; fiil hemen sonra gelir: “deshalb gehe ich”.\n• “obwohl” yan cümle kurar ve fiil sona gider: “Obwohl es regnete, blieben wir zu Hause.” Yan cümle başta olduğunda ana cümlede fiil hemen gelir: blieben.\n• “trotzdem” ile “obwohl” aynı değildir: trotzdem ana cümle bağlacıdır, obwohl yan cümle ister.\n• “sowohl ... als auch” yerine “sowohl ... wie auch” günlük dilde duyulur; standart yazımda “als auch” kullanılır.\n• “entweder ... oder” ikilisinde her iki seçenek de aynı türde olmalıdır.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• deshalb, trotzdem, außerdem: fiil 2. sırada kalır.\n• obwohl, weil: yan cümle, fiil sonda.\n• sowohl ... als auch = hem ... hem de.\n• entweder ... oder = ya ... ya.\n• weder ... noch = ne ... ne de.\n• Bağlacı öğrenirken fiil sırasını da birlikte öğren.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-a1-verben"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Almancada fiiller kişiye göre değişir",
    body: "Türkçede “öğreniyorum, öğreniyorsun, öğreniyor” derken fiilin sonuna ek gelir. Almancada da fiil, öznesine göre sonuna ek alır. Bu yüzden cümlede özneyi (ich, du, er …) fark ettiğin anda fiilin sonuna bakarak doğru biçimi seçebilirsin.\n\nAlmancada şimdiki zaman ile geniş zaman aynı çekimle anlatılır: “Ich lerne Deutsch.” hem “Almanca öğreniyorum.” hem de “Almanca öğrenirim.” demektir. Ayrıca en sık kullanılan iki fiil olan sein (olmak) ve haben (sahip olmak) düzensizdir; bunları ezberlemek gerekir.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Düzenli çekim, sein ve haben",
    body: "Düzenli fiillerde fiil köküne kişi eki gelir:\n• ich → -e: ich lerne\n• du → -st: du lernst\n• er/sie/es → -t: er lernt\n• wir → -en: wir lernen\n• ihr → -t: ihr lernt\n• sie/Sie → -en: sie lernen\n\nKökü -t veya -d ile biten fiillerde du ve er/sie/es biçimine -e eklenir: arbeiten → du arbeitest, er arbeitet.\n\nsein (olmak): ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.\nhaben (sahip olmak): ich habe, du hast, er/sie/es hat, wir haben, ihr habt, sie/Sie haben.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Aşağıdaki cümlelerde özneye göre fiilin nasıl değiştiğine dikkat et.",
    examples: [
      { text: "Ich lerne Deutsch.", tr: "Almanca öğreniyorum.", note: "ich → fiil sonuna -e: lerne." },
      { text: "Er arbeitet in Berlin.", tr: "Berlin'de çalışıyor.", note: "arbeiten kökü -t ile bittiği için er biçimi arbeite-t: arbeitet." },
      { text: "Wir sind müde.", tr: "Yorgunuz.", note: "sein fiilinin wir biçimi sind'dir." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “Ich bin müde” doğrudur ama “Ich lerne” derken değil: sein sadece “olmak” anlamı verir.\n• “Du lernen” yanlıştır; doğrusu “Du lernst”.\n• “Er arbeite” değil, “Er arbeitet” denir; kök -t ile bitince -e eklenir.\n• Türkçede “hastam” gibi tek kelimeyle söylediğimiz durumlar Almancada iki kelimedir: Ich bin krank.\n• “Sie hat ein Buch.” cümlesinde haben “sahip olmak” demektir; “es gibt” (var) ile karıştırma.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Almancada Präsens hem şimdiki hem geniş zamanı anlatır.\n• Düzenli ekler: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en.\n• -t/-d ile biten köklerde du ve er/sie/es biçimine -e eklenir: arbeitest, arbeitet.\n• sein: bin, bist, ist, sind, seid, sind.\n• haben: habe, hast, hat, haben, habt, haben.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-a1-fragen"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Almancada soru iki şekilde kurulur",
    body: "Bir bilgiyi doğrulamak için evet/hayır cevabı olan sorular sorarız: “Almanca mı öğreniyorsun?” gibi. Bu sorularda Almancada kelime sırasını değiştirmemiz gerekir: fiili cümlenin başına alırız.\n\nÖte yandan bir bilgiyi öğrenmek için soru kelimesi kullanırız: kim, ne, nerede, ne zaman, nasıl, neden. Almancada bu sorulara W-Fragen denir çünkü soru kelimelerinin çoğu w- ile başlar (wer, was, wo, wie, wann). Bu sorularda soru kelimesi başta, fiil ikinci sırada olur.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Evet/hayır sorusu ve W-Fragen",
    body: "Evet/hayır sorusu: fiil başa, özne hemen sonra gelir.\n• Du lernst Deutsch. → Lernst du Deutsch?\n• Er wohnt in Berlin. → Wohnt er in Berlin?\n\nW-Fragen: soru kelimesi + fiil + özne + geri kalanı.\n• Wo wohnst du? (Nerede oturuyorsun?)\n• Was ist das? (Bu nedir?)\n• Wann beginnt der Kurs? (Kurs ne zaman başlıyor?)\n\nSoru kelimeleri:\n• wer = kim\n• was = ne\n• wo = nerede\n• woher = nereden\n• wohin = nereye\n• wie = nasıl\n• wann = ne zaman\n• warum = neden\n• wie viel = ne kadar\n• welcher = hangi",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "İlk cümle evet/hayır sorusu, ikinci ve üçüncü cümle W-Frage örneğidir.",
    examples: [
      { text: "Lernst du Deutsch?", tr: "Almanca mı öğreniyorsun?", note: "Düz cümlede ikinci sıradaki fiil (lernst) soruda başa geldi." },
      { text: "Wo wohnst du?", tr: "Nerede oturuyorsun?", note: "wo başta, fiil ikinci sırada: wohnst." },
      { text: "Wann beginnt der Kurs?", tr: "Kurs ne zaman başlıyor?", note: "wann + beginnt + özne (der Kurs)." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “Du lernst Deutsch?” sadece tonlamayla sorulabilir; yazılıda ve net konuşmada fiil başa alınır: “Lernst du Deutsch?”\n• W-Frage'de fiil ikinci sıradadır: “Wo du wohnst?” yanlıştır; doğrusu “Wo wohnst du?”\n• “Was” ile “wer” karıştırılmamalıdır: was = ne (şey), wer = kim (kişi).\n• “Wie heißt du?” (Adın ne?) kalıbı ezberlenir; “Was heißt du?” denmez.\n• Soru kelimesi cümlenin başına gelir; Türkçedeki gibi fiilin hemen önüne değil.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Evet/hayır sorusu: fiil başta → Lernst du Deutsch?\n• W-Frage: soru kelimesi + fiil + özne → Wo wohnst du?\n• wer = kim, was = ne, wo = nerede, wann = ne zaman, wie = nasıl, warum = neden.\n• Fiilin yeri değişse de özneye göre çekimi aynı kalır.\n• Soru sorarken önce hangi bilgiyi istediğini belirle: evet/hayır mı, yoksa yeni bilgi mi?",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-a2-komparativ"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "İki şeyi karşılaştırmak",
    body: "Türkçede “daha genç”, “en iyi” gibi ifadelerle karşılaştırma yaparız. Almancada bu görevi sıfatın komparativ (daha ...) ve superlativ (en ...) biçimleri görür.\n\nİki kişiyi veya şeyi karşılaştırırken sıfatın sonuna -er eklenir ve karşılaştırılan şeyden önce als gelir: “Anna ist jünger als Tom.” (Anna Tom'dan daha genç.) İki şey eşitse sıfat değişmez; so ... wie kalıbı kullanılır: “Er ist so groß wie ich.” (O benim kadar uzun.)",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Komparativ, Superlativ ve düzensizler",
    body: "Komparativ: sıfat + -er + als\n• groß → größer: Das Haus ist größer als meine Wohnung.\n• schnell → schneller: Er läuft schneller als ich.\n\nEşitlik: so + sıfat + wie\n• Sie ist so alt wie ich. (O benimle aynı yaşta.)\n\nSuperlativ: am + sıfat + -sten VEYA der/die/das + sıfat + -ste\n• Das ist der beste Film. (Bu en iyi film.)\n• Er läuft am schnellsten. (En hızlı o koşuyor.)\n\nUmlaut alan tek heceli sıfatlar: alt → älter, groß → größer, kalt → kälter, stark → stärker, jung → jünger.\n\nDüzensizler: gut → besser → am besten; viel → mehr → am meisten; gern → lieber → am liebsten; hoch → höher; nah → näher.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Karşılaştırılan iki şeyi ve kullanılan yapıyı (als, wie, der/die/das ...-ste) bul.",
    examples: [
      { text: "Anna ist jünger als Tom.", tr: "Anna Tom'dan daha genç.", note: "jung + er = jünger; karşılaştırma als ile bağlanır." },
      { text: "Er ist so groß wie ich.", tr: "O benim kadar uzun.", note: "Eşitlik: so ... wie; sıfat değişmez." },
      { text: "Das ist der beste Film.", tr: "Bu en iyi film.", note: "gut düzensizdir: beste; artikel (der) superlativle birlikte gelir." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “als” ve “wie” karıştırılmamalıdır: farklıysa als, eşitse wie kullanılır. “Anna ist jünger wie Tom” yanlıştır.\n• “mehr gut” denmez; doğrusu “besser”dir.\n• Tek heceli sıfatlarda umlautu unutma: “großer als” değil, “größer als”.\n• Superlativde “am” varsa sıfat -sten alır: am schnellsten. Artikel varsa -ste alır: der schnellste Läufer.\n• “gern” karşılaştırmasında lieber kullanılır: Ich trinke Tee lieber als Kaffee.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Farklılık: sıfat + -er + als → größer als.\n• Eşitlik: so + sıfat + wie → so groß wie.\n• En üstünlük: der/die/das + -ste veya am + -sten.\n• Umlaut: groß → größer, kalt → kälter, jung → jünger.\n• Düzensizler: gut → besser → am besten; gern → lieber → am liebsten; viel → mehr → am meisten.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["de-a2-zeit"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Saat ve zaman sormak",
    body: "Günlük konuşmada en çok ihtiyaç duyduğumuz şeylerden biri saat ve zaman sormaktır. Almancada saati sormak için “Wie spät ist es?” veya “Wie viel Uhr ist es?” denir.\n\nSaat söylerken Türkçeden farklı bir nokta var: Almancada “halb neun” (yarım dokuz) 8:30 demektir, 9:30 değil. Çünkü “yarım”, söylenen saatten önceki yarım saati anlatır: halb neun = dokuzdan yarım saat önce. Ayrıca gün, saat ve dönemlerle kullanılan edatlar farklıdır: am, um, im.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Saat söyleme ve am, um, im",
    body: "Saat sorma ve söyleme:\n• Wie spät ist es? – Es ist acht Uhr. (Saat kaç? – Saat sekiz.)\n• Es ist halb neun. = 8:30\n• Es ist Viertel nach acht. = 8:15\n• Es ist Viertel vor neun. = 8:45\n\nEdatlar:\n• am + gün / gün bölümü: am Montag, am Morgen, am Wochenende\n• um + saat: um acht Uhr, um 15 Uhr\n• im + ay / mevsim / dönem: im Januar, im Sommer, im Urlaub\n\nSorular ve kısa cevaplar:\n• Wann? (Ne zaman?) → Am Montag. / Im Sommer.\n• Um wie viel Uhr? (Saat kaçta?) → Um acht Uhr.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Her cümlede hangi edatın neden seçildiğine dikkat et.",
    examples: [
      { text: "Der Kurs beginnt um acht Uhr.", tr: "Kurs saat sekizde başlıyor.", note: "Saat ifadesi um alır: um acht Uhr." },
      { text: "Am Montag habe ich frei.", tr: "Pazartesi günü iznim var.", note: "Gün adı am alır: am Montag; fiil (habe) ikinci sırada." },
      { text: "Im Sommer fahren wir nach Italien.", tr: "Yazın İtalya'ya gidiyoruz.", note: "Mevsim adı im alır: im Sommer." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “halb neun” 8:30 demektir; 9:30 için “halb zehn” denir.\n• Gün adlarıyla “um” değil “am” kullanılır: am Montag.\n• Ay ve mevsimlerde “in” değil “im” kullanılır: im Januar, im Winter.\n• Saatlerde “am” değil “um” kullanılır: um acht Uhr.\n• “Wie viel Uhr ist es?” günlük dilde yaygındır; ikisi de doğrudur.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Saat sorma: Wie spät ist es? / Wie viel Uhr ist es?\n• halb neun = 8:30; Viertel nach acht = 8:15; Viertel vor neun = 8:45.\n• am + gün: am Montag, am Wochenende.\n• um + saat: um acht Uhr.\n• im + ay/mevsim: im Januar, im Sommer.",
    examples: []
  }
];
