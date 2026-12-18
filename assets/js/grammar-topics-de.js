/* Almanca gramer konuları ve mini testler — B1'den C1'e 13 konu */
window.GRAMMAR_TOPICS_DE = [
  { id: 'de-artikel', title: 'Artikel: der, die, das', level: 'B1', rule: 'Almanca isimlerin bir artikeli vardır: der (eril), die (dişil), das (nötr). Belirsiz artikel eril ve dişilde ein/eine, nötrde ein olur. Çoğulda belirli artikel die, belirsiz artikel yoktur. Artikel isimle birlikte öğrenilir.', examples: ['Das Haus ist groß.', 'Die Frau wohnt hier.', 'Die Kinder spielen draußen.'], quiz: [
    { q: '___ Haus ist groß.', options: ['Das', 'Der', 'Die', 'Den'], answer: 'Das' },
    { q: 'Ich habe ___ Schwester.', options: ['eine', 'ein', 'einen', 'einer'], answer: 'eine' },
    { q: '___ Mädchen heißt Anna.', options: ['Das', 'Der', 'Die', 'Den'], answer: 'Das' },
    { q: 'Wir kaufen ___ Tisch.', options: ['einen', 'ein', 'eine', 'einer'], answer: 'einen' },
    { q: '___ Kinder spielen im Garten.', options: ['Die', 'Der', 'Das', 'Den'], answer: 'Die' },
    { q: 'Sie ist ___ Lehrerin.', options: ['eine', 'ein', 'einen', 'einem'], answer: 'eine' }
  ] },
  { id: 'de-kasus', title: 'Nominativ und Akkusativ', level: 'B1', rule: 'Nominativ cümlenin öznesidir (wer?). Akkusativ doğrudan nesnedir (wen/was?). Eril isimde belirli artikel der → den, belirsiz ein → einen olur. Dişil ve nötrde artikel değişmez.', examples: ['Der Mann liest den Brief.', 'Sie kauft einen Apfel.', 'Die Kinder sehen die Katze.'], quiz: [
    { q: 'Ich sehe ___ Mann.', options: ['den', 'der', 'dem', 'das'], answer: 'den' },
    { q: 'Sie liest ___ Buch.', options: ['das', 'der', 'dem', 'den'], answer: 'das' },
    { q: 'Wir haben ___ Hund.', options: ['einen', 'ein', 'einem', 'eine'], answer: 'einen' },
    { q: '___ Frau arbeitet im Krankenhaus.', options: ['Die', 'Der', 'Das', 'Den'], answer: 'Die' },
    { q: 'Er fragt ___ Lehrerin.', options: ['die', 'der', 'das', 'den'], answer: 'die' },
    { q: 'Das Kind trinkt ___ Milch.', options: ['die', 'der', 'das', 'den'], answer: 'die' }
  ] },
  { id: 'de-dativ', title: 'Dativ', level: 'B1-B2', rule: 'Dativ dolaylı nesneyi (wem?) anlatır. Belirli artikel: der → dem, die → der, das → dem, çoğul die → den (isme -n eklenir). Belirsiz artikel: ein → einem, eine → einer. "helfen, danken, antworten, gefallen" gibi fiiller ve mit, bei, nach, von, zu edatları Dativ ister.', examples: ['Ich helfe dem Kind.', 'Sie antwortet der Lehrerin.', 'Ich fahre mit dem Bus.'], quiz: [
    { q: 'Ich danke ___ Lehrer.', options: ['dem', 'den', 'der', 'das'], answer: 'dem' },
    { q: 'Sie hilft ___ Mutter.', options: ['der', 'dem', 'die', 'den'], answer: 'der' },
    { q: 'Das Buch gefällt ___ Studenten.', options: ['den', 'die', 'der', 'dem'], answer: 'den' },
    { q: 'Wir geben ___ Freunden die Karten.', options: ['den', 'die', 'der', 'das'], answer: 'den' },
    { q: 'Er antwortet ___ Frau nicht.', options: ['der', 'dem', 'die', 'den'], answer: 'der' },
    { q: 'Ich fahre mit ___ Bus.', options: ['dem', 'den', 'der', 'das'], answer: 'dem' }
  ] },
  { id: 'de-genitiv', title: 'Genitiv', level: 'B2', rule: 'Genitiv iyelik bildirir (wessen?). Eril ve nötr isimlere -(e)s eklenir: das Auto des Vaters. Dişil ve çoğul isimlerde ek yoktur: die Tasche der Frau. Bazı edatlar Genitiv ister: wegen, trotz, während, innerhalb.', examples: ['Das ist das Auto meines Bruders.', 'Wegen des Regens bleiben wir zu Hause.', 'Die Farbe der Wand ist weiß.'], quiz: [
    { q: 'Das ist das Handy ___ Bruders.', options: ['meines', 'mein', 'meinem', 'meinen'], answer: 'meines' },
    { q: 'Die Tasche ___ Frau ist neu.', options: ['der', 'dem', 'den', 'des'], answer: 'der' },
    { q: 'Wegen ___ Wetters bleiben wir drinnen.', options: ['des', 'dem', 'der', 'den'], answer: 'des' },
    { q: 'Trotz ___ Kälte gehen wir spazieren.', options: ['der', 'dem', 'des', 'den'], answer: 'der' },
    { q: 'Die Fenster ___ Hauses sind groß.', options: ['des', 'dem', 'der', 'den'], answer: 'des' },
    { q: 'Die Meinung ___ Lehrerin ist wichtig.', options: ['der', 'dem', 'den', 'des'], answer: 'der' }
  ] },
  { id: 'de-praesens', title: 'Präsens und trennbare Verben', level: 'B1', rule: 'Şimdiki zaman ve genel rutin için Präsens kullanılır. Fiil köküne kişi eki gelir. Ayrılabilen fiillerde önek cümle sonuna gider: aufstehen → Ich stehe um 7 Uhr auf. Bazı fiillerde kök ünlüsü değişir: lesen → du liest, er liest.', examples: ['Ich stehe jeden Tag um sieben Uhr auf.', 'Er fährt mit dem Rad zur Arbeit.', 'Wir kaufen im Supermarkt ein.'], quiz: [
    { q: 'Ich ___ um 6 Uhr auf.', options: ['stehe', 'stehst', 'steht', 'stehen'], answer: 'stehe' },
    { q: 'Er ___ gern Bücher.', options: ['liest', 'lese', 'lest', 'lesen'], answer: 'liest' },
    { q: 'Wir ___ am Freitag Freunde ein.', options: ['laden', 'ladet', 'lädt', 'ladest'], answer: 'laden' },
    { q: 'Du ___ zu spät an.', options: ['kommst', 'kommt', 'komme', 'kommen'], answer: 'kommst' },
    { q: 'Sie ___ gut Deutsch.', options: ['spricht', 'spreche', 'sprichst', 'sprechen'], answer: 'spricht' },
    { q: 'Das Konzert ___ um 20 Uhr an.', options: ['fängt', 'fangt', 'fangen', 'fängst'], answer: 'fängt' }
  ] },
  { id: 'de-perfekt', title: 'Perfekt', level: 'B1', rule: 'Geçmişte anlatılan olaylarda konuşma dilinde Perfekt kullanılır: haben veya sein + Partizip II. "sein" hareket ve durum değişimi bildiren fiillerle kullanılır (gehen, fahren, kommen, werden). Düzenli fiiller ge-...-t, düzensizler ge-...-en alır.', examples: ['Ich habe gestern einen Film gesehen.', 'Wir sind nach Berlin gefahren.', 'Sie hat ihre Hausaufgaben gemacht.'], quiz: [
    { q: 'Ich ___ gestern Fußball gespielt.', options: ['habe', 'bin', 'hat', 'ist'], answer: 'habe' },
    { q: 'Wir ___ nach München gefahren.', options: ['sind', 'haben', 'seid', 'ist'], answer: 'sind' },
    { q: 'Sie ___ das Buch gelesen.', options: ['hat', 'ist', 'haben', 'hast'], answer: 'hat' },
    { q: 'Er ___ um 8 Uhr angekommen.', options: ['ist', 'hat', 'sind', 'habe'], answer: 'ist' },
    { q: '___ du schon gegessen?', options: ['Hast', 'Bist', 'Habt', 'Habe'], answer: 'Hast' },
    { q: 'Die Kinder ___ im Garten gespielt.', options: ['haben', 'sind', 'hat', 'seid'], answer: 'haben' }
  ] },
  { id: 'de-modalverben', title: 'Modalverben', level: 'B1', rule: 'Modalverben (können, müssen, dürfen, sollen, wollen, mögen) yanındaki fiilin mastar hâli cümle sonuna gider. Tekil kişilerde kök ünlüsü çoğu zaman değişir: ich kann, du kannst, er kann. "sollen" ve "mögen" düzenli çekilir: soll, mag.', examples: ['Ich kann heute nicht kommen.', 'Du musst mehr schlafen.', 'Wir dürfen hier nicht rauchen.'], quiz: [
    { q: 'Ich ___ heute nicht kommen.', options: ['kann', 'kannst', 'können', 'könnt'], answer: 'kann' },
    { q: 'Du ___ mehr schlafen.', options: ['musst', 'muss', 'müssen', 'müsst'], answer: 'musst' },
    { q: 'Hier ___ man nicht rauchen.', options: ['darf', 'dürfen', 'darfst', 'dürft'], answer: 'darf' },
    { q: 'Wir ___ am Wochenende nach Hamburg fahren.', options: ['wollen', 'wollt', 'will', 'willst'], answer: 'wollen' },
    { q: '___ du mir bitte helfen?', options: ['Kannst', 'Kann', 'Können', 'Könnt'], answer: 'Kannst' },
    { q: 'Die Kinder ___ fernsehen.', options: ['dürfen', 'darf', 'dürft', 'darfst'], answer: 'dürfen' }
  ] },
  { id: 'de-wortstellung', title: 'Satzstellung', level: 'B1-B2', rule: 'Ana cümlede çekimli fiil ikinci sırada yer alır. Cümle bir zarfla başlarsa özne fiilden sonra gelir: Heute gehe ich ins Kino. Evet/hayır sorularında fiil başta olur. Yan cümlelerde ise çekimli fiil sona gider.', examples: ['Heute gehe ich ins Kino.', 'Trinkst du Kaffee?', 'Ich weiß, dass er in Berlin wohnt.'], quiz: [
    { q: 'Heute ___ ich ins Kino.', options: ['gehe', 'gehst', 'gehen', 'geht'], answer: 'gehe' },
    { q: 'Am Montag ___ wir Deutsch.', options: ['lernen', 'lernt', 'lerne', 'lernst'], answer: 'lernen' },
    { q: '___ du Kaffee?', options: ['Trinkst', 'Trinkt', 'Trinken', 'Trinke'], answer: 'Trinkst' },
    { q: 'Ich weiß, dass er in Berlin ___.', options: ['wohnt', 'wohnen', 'wohne', 'wohnst'], answer: 'wohnt' },
    { q: 'Wenn es regnet, ___ wir zu Hause.', options: ['bleiben', 'bleibt', 'bleibe', 'bleibst'], answer: 'bleiben' },
    { q: 'Sie ___ heute nicht, weil sie krank ist.', options: ['kommt', 'kommen', 'kommst', 'komme'], answer: 'kommt' }
  ] },
  { id: 'de-nebensatz', title: 'Nebensätze: weil, dass, wenn, obwohl', level: 'B2', rule: 'Yan cümle bağlaçları (weil, dass, wenn, obwohl, während) yeni bir cümle kurar ve çekimli fiil yan cümlenin sonuna gider. "dass" nesne cümlesi, "weil" sebep, "wenn" koşul veya zaman, "obwohl" zıtlık anlatır.', examples: ['Ich komme nicht, weil ich krank bin.', 'Er sagt, dass er morgen kommt.', 'Obwohl es kalt ist, gehen wir spazieren.'], quiz: [
    { q: 'Ich komme nicht, weil ich krank ___.', options: ['bin', 'ist', 'bist', 'sind'], answer: 'bin' },
    { q: 'Sie sagt, dass sie morgen ___.', options: ['kommt', 'kommen', 'kommst', 'komme'], answer: 'kommt' },
    { q: 'Wenn ich Zeit ___, rufe ich dich an.', options: ['habe', 'hast', 'hat', 'haben'], answer: 'habe' },
    { q: 'Obwohl es ___ , gehen wir spazieren.', options: ['kalt ist', 'kalt', 'ist kalt', 'kalte ist'], answer: 'kalt ist' },
    { q: 'Wir bleiben zu Hause, weil es stark ___.', options: ['regnet', 'regnen', 'regne', 'regnest'], answer: 'regnet' },
    { q: 'Ich glaube, dass du Recht ___.', options: ['hast', 'haben', 'hat', 'habe'], answer: 'hast' }
  ] },
  { id: 'de-adjektiv', title: 'Adjektivdeklination', level: 'B2', rule: 'Sıfat isimden önce gelirse artikel türüne göre ek alır. Belirli artikelden sonra -e veya -en görülür. Belirsiz artikelden sonra sıfat cinsiyet ve hâl bilgisini taşır: ein guter Freund, eine gute Idee, ein gutes Kind, einen guten Freund.', examples: ['Das ist ein guter Freund.', 'Ich habe eine schöne Wohnung.', 'Wir kaufen frisches Brot.'], quiz: [
    { q: 'Das ist ein ___ Freund.', options: ['guter', 'gute', 'gutes', 'guten'], answer: 'guter' },
    { q: 'Ich habe eine ___ Wohnung.', options: ['schöne', 'schönen', 'schönes', 'schöner'], answer: 'schöne' },
    { q: 'Wir kaufen ___ Brot.', options: ['frisches', 'frische', 'frischen', 'frischer'], answer: 'frisches' },
    { q: 'Der ___ Mann ist mein Lehrer.', options: ['alte', 'alten', 'altes', 'alter'], answer: 'alte' },
    { q: 'Sie wohnt in einem ___ Haus.', options: ['großen', 'große', 'großes', 'großer'], answer: 'großen' },
    { q: 'Ich habe den ___ Film gesehen.', options: ['neuen', 'neue', 'neues', 'neuer'], answer: 'neuen' }
  ] },
  { id: 'de-konjunktiv2', title: 'Konjunktiv II', level: 'B2-C1', rule: 'Gerçekleşmemiş istek, öneri ve koşulları anlatır. "würde + mastar" yaygın biçimdir. Sık kullanılan fiillerde hätte, wäre, könnte, müsste biçimleri tercih edilir. "Wenn ich ... hätte, würde ich ..." kalıbı sık görülür.', examples: ['Wenn ich Zeit hätte, würde ich mehr reisen.', 'Ich wäre gern in Berlin.', 'Könntest du mir bitte helfen?'], quiz: [
    { q: 'Wenn ich Zeit ___, würde ich mehr lesen.', options: ['hätte', 'habe', 'hatte', 'haben'], answer: 'hätte' },
    { q: 'Ich ___ gern in Berlin.', options: ['wäre', 'bin', 'war', 'sei'], answer: 'wäre' },
    { q: '___ du mir bitte helfen?', options: ['Könntest', 'Kannst', 'Konntest', 'Können'], answer: 'Könntest' },
    { q: 'Wenn wir das gewusst hätten, ___ wir anders entschieden.', options: ['hätten', 'haben', 'hatten', 'wären'], answer: 'hätten' },
    { q: 'Er ___ mehr schlafen.', options: ['müsste', 'muss', 'musste', 'müssen'], answer: 'müsste' },
    { q: 'An deiner Stelle ___ ich zum Arzt gehen.', options: ['würde', 'werde', 'wurde', 'würdest'], answer: 'würde' }
  ] },
  { id: 'de-passiv', title: 'Passiv', level: 'B2-C1', rule: 'Eylemi kimin yaptığı önemli değilse veya bilinmiyorsa Passiv kullanılır: werden (çekimli) + Partizip II. Şimdiki zamanda wird/werden + Partizip II, geçmiş zamanda wurde/wurden + Partizip II kullanılır. Yapıcı özne "von + Dativ" ile eklenebilir.', examples: ['Das Haus wird jeden Tag geputzt.', 'Die E-Mail wurde gestern geschickt.', 'Das Problem wird von der Firma gelöst.'], quiz: [
    { q: 'Das Haus ___ jeden Tag geputzt.', options: ['wird', 'werden', 'wurde', 'ist'], answer: 'wird' },
    { q: 'Die E-Mail ___ gestern geschickt.', options: ['wurde', 'wird', 'werden', 'hat'], answer: 'wurde' },
    { q: 'Die Brücke ___ 1990 gebaut.', options: ['wurde', 'wird', 'werden', 'wurden'], answer: 'wurde' },
    { q: 'Hier ___ viel Deutsch gesprochen.', options: ['wird', 'werden', 'wurde', 'haben'], answer: 'wird' },
    { q: 'Das Problem ___ von der Firma gelöst.', options: ['wird', 'werden', 'wurde', 'ist'], answer: 'wird' },
    { q: 'Die Bücher ___ in der Bibliothek aufbewahrt.', options: ['werden', 'wird', 'wurde', 'hat'], answer: 'werden' }
  ] },
  { id: 'de-konnektoren', title: 'Konnektoren', level: 'C1', rule: 'Cümleler arasında anlam bağı kurar. "deshalb" sonuç cümlesinde kullanılır ve fiil ikinci sırada kalır: Deshalb gehe ich... "obwohl" yan cümlede fiil sona gider. "trotzdem" zıtlık bildirir ve fiil ikinci sırada kalır. "sowohl ... als auch" ve "entweder ... oder" ikili yapılar için kullanılır.', examples: ['Es regnete, deshalb blieben wir zu Hause.', 'Trotzdem war der Tag schön.', 'Sie spricht sowohl Deutsch als auch Englisch.'], quiz: [
    { q: 'Es regnete, ___ blieben wir zu Hause.', options: ['deshalb', 'obwohl', 'weil', 'damit'], answer: 'deshalb' },
    { q: '___ er müde war, arbeitete er weiter.', options: ['Obwohl', 'Deshalb', 'Trotzdem', 'Weil'], answer: 'Obwohl' },
    { q: 'Sie spricht sowohl Deutsch ___ auch Französisch.', options: ['als', 'wie', 'oder', 'und'], answer: 'als' },
    { q: 'Ich lerne viel, ___ ich die Prüfung bestehe.', options: ['damit', 'obwohl', 'trotzdem', 'deshalb'], answer: 'damit' },
    { q: 'Er hatte wenig Zeit, ___ half er uns.', options: ['trotzdem', 'obwohl', 'weil', 'damit'], answer: 'trotzdem' },
    { q: '___ du kommst oder nicht, wir fangen um 8 an.', options: ['Ob', 'Wenn', 'Weil', 'Damit'], answer: 'Ob' }
  ] }
];
