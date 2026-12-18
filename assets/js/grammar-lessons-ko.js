/* Korece gramer konuları için ayrıntılı başlangıç dersleri (kaydırmalı kartlar) */
window.GRAMMAR_LESSONS = window.GRAMMAR_LESSONS || {};

window.GRAMMAR_LESSONS["ko-basic-order"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Korecede kelime sırası: Özne + Nesne + Fiil",
    body: "Türkçede “Ben elmayı yerim” derken sıra Özne + Nesne + Fiil şeklindedir. Korece de aynı sırayı kullanır: Özne + Nesne + Fiil (SOV).\n\n“저는 사과를 먹어요.” (Jeoneun sagwareul meogeoyo.) = Ben elmayı yiyorum.\n• 저 = ben\n• 는 = konu eki\n• 사과 = elma\n• 를 = nesne eki\n• 먹어요 = yerim\n\nFiil her zaman cümlenin sonundadır. Bu yüzden Korece cümleyi Türkçeye çevirirken kelime sırasını çok değiştirmen gerekmez.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "은/는, 이/가 ve 을/를 ekleri",
    body: "Korecede ekler kelimenin son ünsüzüne bakılarak seçilir. 받침 (batchim) = hece sonundaki ünsüz.\n\nKonu eki 은/는:\n• ünsüzle biten kelime + 은: 책은 (chaeg-eun)\n• ünlüyle biten kelime + 는: 나는 (na-neun), 저는\n\nÖzne eki 이/가:\n• ünsüzle biten + 이: 동생이 (dongsaeng-i) — kardeş\n• ünlüyle biten + 가: 친구가 (chingu-ga) — arkadaş\n\nNesne eki 을/를:\n• ünsüzle biten + 을: 밥을 (bab-eul) — pirinci/yemeği\n• ünlüyle biten + 를: 사과를 (sagwa-reul) — elmayı\n\n은/는 konuyu vurgular, 이/가 ise cümlenin öznesini belirtir. Günlük konuşmada özne ve nesne sık sık atlanabilir.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Aşağıdaki cümlelerde eklerin kelimenin son ünsüzüne göre seçildiğine dikkat et.",
    examples: [
      { text: "저는 한국어를 공부해요.", tr: "Jeoneun hangugeoreul gongbuhaeyo. — Ben Korece çalışıyorum.", note: "저 (ünlü) + 는; 한국어 (ünlü) + 를." },
      { text: "동생이 사과를 먹어요.", tr: "Dongsaeng-i sagwareul meogeoyo. — Kardeşim elma yiyor.", note: "동생 (ünsüz) + 이; 사과 (ünlü) + 를." },
      { text: "물을 마셔요.", tr: "Mureul masyeoyo. — Su içiyorum.", note: "물 (ünsüz) + 을; özne cümleden düşmüş." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• Ekleri kelimenin son ünlüsüne göre değil, son ünsüzüne (받침) göre seç. “물를” değil, “물을”.\n• 은/는, 이/가 ve 을/를 karıştırılabilir; şimdilik “konu = 은/는, özne = 이/가, nesne = 을/를” diye ayır.\n• Fiil cümlenin sonunda olur: “저는 먹어요 사과를” yanlıştır.\n• Korecede cümlede noktalama ve boşluk önemlidir; ekler kelimeye bitişik yazılır.\n• Günlük konuşmada “나” (ben) kullanılır; nazik konuşmada “저” tercih edilir.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Sıra: Özne + Nesne + Fiil.\n• Konu: 은 (ünsüz) / 는 (ünlü).\n• Özne: 이 (ünsüz) / 가 (ünlü).\n• Nesne: 을 (ünsüz) / 를 (ünlü).\n• Fiil cümle sonunda gelir; özne/nesne günlük dilde atlanabilir.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-copula"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Korecede “...dır” demek",
    body: "Türkçede “Ben öğrenciyim”, “O doktor” derken ismin sonuna “-im, -dir” gibi ekler gelir. Korecede bu görev 이에요 / 예요 tarafından görülür.\n\nHangisini seçeceğin, ismin son hecesinde ünsüz (받침) olup olmamasına bağlıdır:\n• Ünsüz varsa: 이에요 → 학생이에요 (öğrenciyim)\n• Ünlü varsa: 예요 → 의사예요 (doktorum)\n\nResmî ve daha nazik dilde 입니다 kullanılır: 저는 학생입니다.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "이에요 / 예요, 입니다 ve 아니에요",
    body: "Olumlu isim cümlesi:\n• 학생 + 이에요 → 학생이에요. (Öğrenciyim.)\n• 의사 + 예요 → 의사예요. (Doktorum.)\n• 책 + 이에요 → 책이에요. (Kitaptır.)\n• 학교 + 예요 → 학교예요. (Okuldur.)\n\nResmî dil: 입니다 → 저는 학생입니다.\n\nOlumsuz: 이/가 아니에요.\n• 학생이 아니에요. = Öğrenci değilim.\n• 의사가 아니에요. = Doktor değilim.\n\nSoru: cümle sonunda yükselen ton kullanılır; yazıda 물음표 yeterlidir: 학생이에요? = Öğrenci misin?",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "İlk iki cümlede ünsüz/ünlü ayrımı, üçüncüde olumsuzluk var.",
    examples: [
      { text: "저는 학생이에요.", tr: "Jeoneun haksaeng-ieyo. — Ben öğrenciyim.", note: "학생 son hece ünsüzle biter (생) → 이에요." },
      { text: "그분은 의사예요.", tr: "Geubun-eun uisayeyo. — O bir doktor.", note: "의사 ünlüyle biter (사) → 예요." },
      { text: "이것은 책이 아니에요.", tr: "Igeoseun chaegi anieyo. — Bu bir kitap değil.", note: "책 (ünsüz) + 이 아니에요." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “학생예요” yanlıştır; 학생 ünsüzle bittiği için “학생이에요” olur.\n• “의사이에요” yanlıştır; 의사 ünlüyle bittiği için “의사예요” olur.\n• Olumsuzda sadece “아니에요” demek yetmez; önce 이/가 gelir: “학생이 아니에요.”\n• 입니다 daha resmîdir; günlük nazik konuşmada 이에요/예요 kullanılır.\n• “저는” ve “제가” farklı vurgular taşır; tanışmada “저는 학생이에요” doğal bir kalıptır.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Ünsüzle biten isim + 이에요.\n• Ünlüyle biten isim + 예요.\n• Resmî: 입니다.\n• Olumsuz: 이/가 아니에요.\n• Soru: yükselen ton veya yazıda ? işareti.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-particles"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Yer ve yön ekleri: 에, 에서, 에게",
    body: "Türkçede “okula, okulda, evden, arkadaşa” derken yer ve yön ekleri kullanırız. Korecede bu anlamlar için isimden sonra gelen ekler vardır:\n• 에 = -e / -a (hedef, varış yeri, zaman)\n• 에서 = -de / -da (eylemin yapıldığı yer) veya -den / -dan (çıkış noktası)\n• 에게 / 한테 = kişiye doğru “-e” (biri için)\n\nBu ekler cümlenin anlamını belirleyen küçük ama çok önemli parçalardır.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "에, 에서 ve 에게’nin kullanımı",
    body: "에:\n• Yön/varış: 학교에 가요. = Okula gidiyorum.\n• Zaman: 세 시에 만나요. = Saat üçte buluşalım.\n• Bulunma: 집에 있어요. = Evdeyim.\n\n에서:\n• Eylemin yeri: 학교에서 공부해요. = Okulda ders çalışıyorum.\n• Çıkış noktası: 집에서 와요. = Evden geliyorum.\n• “-den beri”: 아침에서 지금까지 = sabahtan şimdiye kadar.\n\n에게 / 한테:\n• Kişiye yönelik: 친구에게 말해요. = Arkadaşıma söylüyorum.\n• 전화하다, 선물하다, 주다 gibi fiillerle sık kullanılır.\n• 한테 daha çok günlük konuşmada, 에게 daha yazılı/resmî dilde tercih edilir.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Üç cümlede sırasıyla hedef, yer ve kişi eki var.",
    examples: [
      { text: "학교에 가요.", tr: "Hakgyo-e gayo. — Okula gidiyorum.", note: "에 = hedef/varış yeri." },
      { text: "도서관에서 책을 읽어요.", tr: "Doseogwan-eseo chaegeul ilgeoyo. — Kütüphanede kitap okuyorum.", note: "에서 = eylemin yapıldığı yer." },
      { text: "친구에게 전화해요.", tr: "Chingu-ege jeonhwahaeyo. — Arkadaşıma telefon ediyorum.", note: "에게 = kişiye yönelik." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “학교에서 가요” çoğunlukla yanlıştır; gitmek için hedefe 에 gelir: “학교에 가요”.\n• “집에 있어요” (evdeyim) ile “집에서 있어요” (evden...) farklıdır; bulunma için 에 kullanılır.\n• 에서 hem “-de” hem “-den” anlamı verebilir; fiile bakarak anlaşılır: 공부해요 = -de, 와요 = -den.\n• Kişiye “-e” için 에 değil 에게/한테 kullanılır: “친구에 말해요” değil, “친구에게 말해요”.\n• Zaman ifadelerinde 에 kullanılır: 월요일에 = pazartesi günü.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• 에 = -e/-a (hedef, zaman) veya bulunma.\n• 에서 = -de/-da (eylem yeri) veya -den/-dan (çıkış).\n• 에게/한테 = kişiye doğru -e.\n• 에서 günlük konuşmada kısaca 서 olabilir.\n• Ekleri fiilin anlamıyla birlikte düşün.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-hada-basic"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "하다 fiilleri, istek ve olumsuzluk",
    body: "Korecede birçok fiil isim + 하다 (yapmak) kalıbıyla kurulur:\n• 공부 + 하다 = 공부하다 (ders çalışmak)\n• 운동 + 하다 = 운동하다 (spor yapmak)\n• 전화 + 하다 = 전화하다 (telefon etmek)\n\n“-고 싶다” istediğin şeyi anlatır: 한국에 가고 싶어요. = Kore’ye gitmek istiyorum.\n\nOlumsuzluk iki yolla yapılır:\n• 안 + fiil: 안 가요. = Gitmiyorum.\n• Fiil gövdesi + -지 않다: 가지 않아요. = Gitmiyorum.\n“못” ise yapamamayı anlatır: 못 가요. = Gidemiyorum.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "-고 싶다, 안, -지 않다, 못",
    body: "-고 싶다: Fiil gövdesi + 고 싶다\n• 가다 → 가고 싶어요. = Gitmek istiyorum.\n• 먹다 → 먹고 싶어요. = Yemek istiyorum.\n• 공부하다 → 공부하고 싶어요. = Ders çalışmak istiyorum.\n\nOlumsuzluk:\n• 안 + fiil: 안 가요 / 안 먹어요. (kısa ve günlük)\n• Fiil gövdesi + 지 않다: 가지 않아요 / 먹지 않아요. (daha yazılı/nazik)\n\nYapamama: 못 + fiil\n• 술을 못 마셔요. = Alkol içemiyorum.\n• 갈 수 없어요 da “gidemem” demektir; 못 daha kısa ve doğrudandır.\n\nNot: 하다 fiillerinde olumsuzluk “안 공부해요” veya “공부하지 않아요” şeklinde olur.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Üç cümlede sırasıyla istek, olumsuzluk ve yapamama var.",
    examples: [
      { text: "저는 한국에 가고 싶어요.", tr: "Jeoneun hanguge gago sipeoyo. — Kore’ye gitmek istiyorum.", note: "가다 + 고 싶다 → 가고 싶어요." },
      { text: "오늘은 운동하지 않아요.", tr: "Oneureun undonghaji anayo. — Bugün spor yapmıyorum.", note: "운동하다 → 운동하지 않아요." },
      { text: "술을 못 마셔요.", tr: "Sureul mot masyeoyo. — Alkol içemiyorum.", note: "못 + 마시다 = içememek." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “안 운동해요” doğal olsa da daha yaygın biçim “운동하지 않아요”dur.\n• “못” yapamama, “안” ise yapmama/istememe anlamı verir: 안 가요 = gitmiyorum; 못 가요 = gidemiyorum.\n• -고 싶다’dan önce fiil gövdesi gelir; “가고 싶다” doğru, “가서 싶다” yanlış.\n• “싶어요” özneye göre değişmez: 저는 가고 싶어요 / 친구는 가고 싶어요.\n• 하다 fiillerinde isim ile 하다 arasında boşluk olabilir: 공부해요 / 공부를 해요.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• İsim + 하다 = fiil üretir.\n• Fiil + 고 싶다 = ...mek istemek.\n• 안 + fiil = yapmamak; Fiil + 지 않다 = yapmamak (daha nazik/yazılı).\n• 못 + fiil = yapamamak.\n• 하다 fiilleri: 공부하다, 운동하다, 전화하다.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-past-connectors"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Geçmiş zaman ve cümle bağlama",
    body: "Korecede geçmiş zaman fiil gövdesine -았- veya -었- eklenerek yapılır. Hangi ekin geleceği son ünlüye bağlıdır:\n• ㅏ, ㅗ → -았-: 가다 → 갔어요 (gitti), 자다 → 잤어요 (yattı)\n• Diğer ünlüler → -었-: 먹다 → 먹었어요 (yedi), 읽다 → 읽었어요 (okudu)\n• 하다 → 했어요 (yaptı)\n\nCümleleri bağlamak için -고 (ve, -ıp) ve -지만 (ama, -e rağmen) kullanılır.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "-았/었-, -고 ve -지만",
    body: "Geçmiş zaman:\n• 가다 → 갔어요 / 갔습니다\n• 먹다 → 먹었어요 / 먹었습니다\n• 하다 → 했어요 / 했습니다\n• 살다 → 살았어요 (yaşadı)\n\n-고: iki eylemi sırayla bağlar, “ve / -ıp”.\n• 밥을 먹고 잤어요. = Yemek yiyip uyudum.\n• 친구를 만나고 영화를 봤어요. = Arkadaşımla buluşup film izledim.\n\n-지만: zıtlık bildirir, “ama / -e rağmen”.\n• 비싸지만 좋아요. = Pahalı ama güzel.\n• 피곤하지만 공부해요. = Yorgunum ama çalışıyorum.\n\nSıra: Fiil gövdesi + -고 / -지만 + (geçmiş ek gerekirse) eklenir: 먹고 싶었어요 = yemek istedim.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "İlk cümlede geçmiş zaman, ikincide -고, üçüncüde -지만 var.",
    examples: [
      { text: "어제 친구를 만났어요.", tr: "Eoje chingureul mannasseoyo. — Dün arkadaşımla buluştum.", note: "만나다 → 만났어요 (ㅏ → 았)." },
      { text: "밥을 먹고 잤어요.", tr: "Babeul meokgo jasseoyo. — Yemek yiyip uyudum.", note: "먹다 + -고 + 자다 (geçmiş: 잤어요)." },
      { text: "비싸지만 좋아요.", tr: "Bissajiman joayo. — Pahalı ama güzel.", note: "비싸다 + -지만 = pahalı ama." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• 하다 fiilinin geçmişi “하았어요” değil, “했어요”dür.\n• Ünlü uyumuna dikkat et: 가다 → 갔어요, 먹다 → 먹었어요; “먹았어요” yanlıştır.\n• -고’dan sonra ikinci cümlede ayrıca geçmiş eki kullanılır: “먹고 잤어요” (ikisi de geçmiş).\n• -지만’den sonra zaman eki gelmez: “비싸지만 좋았어요” değil, “비쌌지만 좋아요” gibi zaman uyumuna dikkat et.\n• Cümle sonundaki 요 nazik dil ekidir; arkadaşlar arasında 반말 (반말) kullanılabilir ama nazik kalın.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Geçmiş: ㅏ/ㅗ → -았-, diğerleri → -었-, 하다 → 했-.\n• -고 = ve / -ıp (eylemleri sıralar).\n• -지만 = ama / -e rağmen (zıtlık).\n• Zaman eki cümlenin sonuna veya ikinci fiile eklenir.\n• Nazik dilde -어요/-아요 kullanılır.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-politeness"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Nazik dil: -아요/어요, -(으)세요, -겠-",
    body: "Korecede konuşurken kime hitap ettiğin çok önemlidir. Yabancılarla, yaşça büyüklerle ve resmî ortamlarda nazik dil (-아요/어요) kullanılır. Arkadaşlar arasında daha samimi 반말 kullanılabilir.\n\nNazik dilin temel eki: gövde son ünlüsü ㅏ/ㅗ ise -아요, diğer ünlülerde -어요, 하다 → 해요.\nÖrnek: 가다 → 가요, 먹다 → 먹어요, 하다 → 해요.\n\nEmir/rica için -(으)세요: 앉으세요 (oturun), 가세요 (gidin).\nGelecek niyet/tahmin için -겠-: 먹겠습니다 (yiyeceğim), 내일 가겠어요 (yarın gideceğim).",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Nazik çekim ve -(으)세요",
    body: "-아요/어요 seçimi:\n• ㅏ, ㅗ → -아요: 가다 → 가요, 보다 → 봐요, 좋다 → 좋아요\n• ㅓ, ㅜ, ㅡ, ㅣ vb. → -어요: 먹다 → 먹어요, 마시다 → 마셔요, 읽다 → 읽어요\n• 하다 → 해요: 공부하다 → 공부해요\n\nEmir/rica -(으)세요:\n• ünsüzle biten gövde + 으세요: 앉다 → 앉으세요, 먹다 → 먹으세요\n• ünlüyle biten gövde + 세요: 가다 → 가세요, 보다 → 보세요\n\n-겠-:\n• Niyet/kararlılık: 제가 하겠습니다. = Ben yapacağım.\n• Tahmin: 비가 오겠어요. = Yağmur yağacak galiba.\n• Saygılı soru/rica: 도와드리겠습니다. = Yardım edeceğim.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Üç cümlede sırasıyla emir, gelecek ve nazik rica var.",
    examples: [
      { text: "여기 앉으세요.", tr: "Yeogi anjeuseyo. — Buraya oturun.", note: "앉다 (ünsüz) + 으세요." },
      { text: "저는 내일 가겠습니다.", tr: "Jeoneun naeil gagesseumnida. — Yarın gideceğim.", note: "가다 + 겠 + 습니다 (resmî)." },
      { text: "천천히 드세요.", tr: "Cheoncheonhi deuseyo. — Yavaşça yiyin / buyurun.", note: "들다 → 드세요 (nazik emir)." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “먹아요” yanlıştır; 먹다’nın gövdesi ㅓ olduğu için “먹어요” olur.\n• -(으)세요 seçimi ünsüz/ünlüye göre yapılır: “가으세요” değil, “가세요”; “앉세요” değil, “앉으세요”.\n• -겠- hem gelecek hem tahmin hem de nazik niyet anlamı verebilir; bağlamdan anlaşılır.\n• Resmî dilde -습니다/-ㅂ니다 kullanılır: 감사합니다, 잘 먹겠습니다.\n• Günlük konuşmada “저” (ben) ve “제가” (ben - vurgulu) kullanımına dikkat et.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Nazik dil: ㅏ/ㅗ → -아요, diğerleri → -어요, 하다 → 해요.\n• Emir/rica: ünsüz + 으세요, ünlü + 세요.\n• -겠- = gelecek niyet, tahmin veya saygılı karar.\n• Resmî dil: -습니다/-ㅂ니다.\n• Bağlama göre nazik dil ile samimi dil (반말) ayrılır.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-comparison"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Karşılaştırma: 보다, 처럼, 만큼",
    body: "Türkçede “daha büyük, onun gibi, o kadar” derken karşılaştırma yaparız. Korecede bunun için isimlerden sonra gelen ekler kullanılır:\n• 보다 = -den/-dan (karşılaştırma)\n• 처럼 = gibi (benzerlik)\n• 만큼 = kadar (eşitlik/derece)\n• 가장 / 제일 = en (üstünlük)\n\n“서울이 부산보다 더 커요.” (Seouri Busan-boda deo keoyo.) = Seul, Busan’dan daha büyük.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Karşılaştırma ve en üstünlük kalıpları",
    body: "Karşılaştırma: A + 이/가 + B + 보다 + daha + sıfat\n• 서울이 부산보다 더 커요. = Seul Busan’dan daha büyük.\n• 오늘은 어제보다 더 추워요. = Bugün dünden daha soğuk.\n“더” (daha) çoğu zaman eklenir; bazen atlanabilir.\n\nBenzerlik: A + 처럼 + isim/fiil\n• 그는 바보처럼 웃어요. = Aptal gibi gülüyor.\n• 친구처럼 생각해요. = Arkadaş gibi düşünüyorum.\n\nEşitlik/derece: 만큼\n• 그만큼 좋아요. = O kadar iyi.\n• 저만큼 키가 커요. = Benim kadar uzun.\n\nEn üstünlük: 가장 / 제일 + sıfat\n• 가장 큰 도시 = en büyük şehir\n• 제일 좋아요. = En iyisi.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "İlk cümlede karşılaştırma, ikincide benzerlik, üçüncüde derece var.",
    examples: [
      { text: "서울이 부산보다 더 커요.", tr: "Seouri Busan-boda deo keoyo. — Seul, Busan’dan daha büyük.", note: "Busan + 보다 = Busan’dan; daha = deo." },
      { text: "그는 바보처럼 웃어요.", tr: "Geuneun babo-cheoreom useoyo. — Aptal gibi gülüyor.", note: "바보 + 처럼 = aptal gibi." },
      { text: "이만큼 좋아요.", tr: "I-mankeum joayo. — Bu kadar iyi.", note: "이 + 만큼 = bu kadar." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• Karşılaştırmada karşılaştırılan isim + 보다 gelir; “Busan보다 서울이 더 커요” da doğrudur.\n• 처럼 benzerlik, 만큼 ise derece/eşitlik anlamı verir; birbirinin yerine kullanılamaz.\n• “더” bazen atlanabilir ama “보다” ile birlikte kullanmak anlamı daha net ve vurgulu kılar.\n• En üstünlükte 가장 veya 제일 sıfattan önce gelir: 가장 큰, 제일 좋아요.\n• Sıfatlar Korecede fiil gibi çekimlenir: 크다 → 커요 (büyük).",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Karşılaştırma: A + 이/가 + B + 보다 + daha + sıfat.\n• Benzerlik: isim + 처럼 = gibi.\n• Derece: isim + 만큼 = kadar.\n• En üstünlük: 가장 / 제일 + sıfat.\n• “더” daha anlamını pekiştirir.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-reason-mid"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Neden-sonuç ve koşul: -아서/어서, -니까, -(으)면",
    body: "Korecede bir eylemin nedenini, sonucunu veya koşulunu anlatmak için fiil gövdelerine eklenen bağlaçlar vardır:\n• -아서/어서 = -dığı için / -ıp (neden, sıralama)\n• -니까 = -dığı için / madem (neden, özellikle emir ve ricalarda)\n• -(으)면 = -sa/-se (koşul)\n\n“피곤해서 일찍 잤어요.” (Pigonhaeseo iljjik jasseoyo.) = Yorgun olduğum için erken yattım.\n“비가 오니까 우산을 가져가세요.” = Yağmur yağdığı için şemsiye alın.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Neden ve koşul eklerinin seçimi",
    body: "-아서/어서:\n• Neden: 피곤해서 일찍 잤어요. = Yorgun olduğum için erken yattım.\n• Sıralama: 집에 가서 밥을 먹어요. = Eve gidip yemek yiyorum.\n• Emir/rica cümlelerinden önce kullanılmaz: “비가 와서 우산을 가져가세요” yerine -니까 kullanılır.\n\n-니까:\n• Neden + emir/rica: 비가 오니까 우산을 가져가세요. = Yağmur yağdığı için şemsiye alın.\n• “Madem”: 시간이 없으니까 택시를 타요. = Zaman yok, o hâlde taksiye binelim.\n\n-(으)면:\n• ünsüzle biten gövde + 으면: 먹다 → 먹으면, 있다 → 있으면\n• ünlüyle biten gövde + 면: 가다 → 가면, 크다 → 크면\n• Koşul: 시간이 있으면 같이 가요. = Zamanın varsa birlikte gidelim.\n• Genel doğru: 겨울이 되면 눈이 와요. = Kış gelince kar yağar.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "İlk cümlede -아서, ikincide -니까, üçüncüde -(으)면 var.",
    examples: [
      { text: "피곤해서 일찍 잤어요.", tr: "Pigonhaeseo iljjik jasseoyo. — Yorgun olduğum için erken yattım.", note: "피곤하다 → 피곤해서 (neden)." },
      { text: "비가 오니까 우산을 가져가세요.", tr: "Biga onikka usaneul gajigaseyo. — Yağmur yağdığı için şemsiye alın.", note: "-니까 emir cümlesiyle kullanılır." },
      { text: "시간이 있으면 같이 가요.", tr: "Sigani isseumyeon gachi gayo. — Zamanın varsa birlikte gidelim.", note: "있다 (ünsüz) + 으면." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• Emir/rica cümlesinde -아서/어서 kullanılmaz; -니까 tercih edilir.\n• -(으)면 seçiminde ünsüz/ünlü kontrolü yapılır: “가으면” değil, “가면”; “있면” değil, “있으면”.\n• -아서/어서’nin ünlü uyumu vardır: ㅏ/ㅗ → 아서, diğerleri → 어서, 하다 → 해서.\n• -니까 bazen “madem” anlamı verir; bağlamdan ayırt et.\n• Neden-sonuç cümlesinde zaman uyumu önemlidir: geçmiş için -았/었어요.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• -아서/어서 = neden veya sıralama; emir/ricayla kullanılmaz.\n• -니까 = neden (özellikle emir/ricayla) veya “madem”.\n• -(으)면 = -sa/-se (koşul).\n• Ünsüz + 으면, ünlü + 면.\n• Zaman ekleriyle birlikte kullanılabilir: 갔으니까, 먹으면.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-future-intention"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Gelecek ve niyet anlatmak",
    body: "Türkçede gelecek için “-acağım” deriz; Korecede niyetin kesinliğine ve bağlama göre birkaç farklı kalıp vardır:\n• -(으)ㄹ 거예요 = gelecek zaman / plan (en yaygın)\n• -(으)려고 하다 = yapmayı planlamak / niyet etmek\n• -(으)ㄹ게요 = yakın gelecek, kararlılık, söz verme\n\n“내일 갈 거예요.” (Naeil gal geoyeyo.) = Yarın gideceğim.\n“한국에 가려고 해요.” (Hanguge garyeogo haeyo.) = Kore’ye gitmeyi planlıyorum.\n“제가 할게요.” (Jega halgeyo.) = Ben yapacağım.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "-(으)ㄹ 거예요, -(으)려고 하다, -(으)ㄹ게요",
    body: "-(으)ㄹ 거예요:\n• ünsüzle biten gövde + 을 거예요: 먹다 → 먹을 거예요, 가다 (ünlü) → 갈 거예요\n• ünlüyle biten gövde + ㄹ 거예요: 가다 → 갈 거예요\n• Olumsuz: 안 갈 거예요 / 가지 않을 거예요.\n• Soru: 갈 거예요? = Gidecek misin?\n\n-(으)려고 하다:\n• 가다 → 가려고 해요 (gitmeyi planlıyorum)\n• 먹다 → 먹으려고 해요 (yemeyi düşünüyorum)\n• 하다 → 하려고 해요\nNiyet ve planı vurgular; “-mek istiyorum”dan biraz daha planlıdır.\n\n-(으)ㄹ게요:\n• 제가 할게요. = Ben yapacağım (söz/karar).\n• 내일 갈게요. = Yarın gideceğim (yakın gelecek).\n• Konuşma anında verilen karar veya dinleyene söz verme anlamı taşır.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Üç cümlede gelecek, niyet ve söz verme anlamları var.",
    examples: [
      { text: "내일 친구를 만날 거예요.", tr: "Naeil chingureul mannal geoyeyo. — Yarın arkadaşımla buluşacağım.", note: "만나다 → 만날 거예요 (ünlü + ㄹ)." },
      { text: "한국에 가려고 해요.", tr: "Hanguge garyeogo haeyo. — Kore’ye gitmeyi planlıyorum.", note: "가다 → 가려고 해요." },
      { text: "제가 도와드릴게요.", tr: "Jega dowadeurilgeyo. — Ben yardım edeceğim.", note: "돕다 → 도와드리다 + ㄹ게요; söz verme." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• “먹을 거예요” doğru, “먹을 거예요” yerine “먹거예요” yazmak yanlış; -(으)ㄹ 거예요 ayrı yazılır.\n• -(으)려고 하다’da gövde ünlü/ünsüz uyumuna dikkat et: 먹으려고, 가려고.\n• -(으)ㄹ게요 genellikle birinci şahıs (ben) ile kullanılır; karşındakinin geleceğini anlatırken -(으)ㄹ 거예요 kullan.\n• -(으)ㄹ 거예요 hem plan hem tahmin olabilir: 비가 올 거예요 = Yağmur yağacak.\n• -(으)려고 하다’nın olumsuzu “-지 않으려고 하다” veya “안 -(으)려고 하다” olabilir.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• -(으)ㄹ 거예요 = gelecek zaman / plan / tahmin.\n• -(으)려고 하다 = niyet etmek, yapmayı planlamak.\n• -(으)ㄹ게요 = konuşma anında karar, söz verme, yakın gelecek.\n• Ünsüz + 을 거예요, ünlü + ㄹ 거예요.\n• Olumsuz: 안 + fiil veya -지 않을 거예요.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-modifiers"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Sıfat-fiiller ve isimleştirme",
    body: "Türkçede “dün yediğim yemek, şimdi okuduğum kitap, yarın gideceğim okul” derken fiilleri ismin önüne alıp sıfat gibi kullanırız. Korecede bu görev fiil gövdesine eklenen -(으)ㄴ, -는, -(으)ㄹ ekleriyle yapılır:\n• -(으)ㄴ → geçmiş / tamamlanmış durum\n• -는 → şimdiki zaman\n• -(으)ㄹ → gelecek\n\n“-는 것” ise bir fiili isimleştirir: “운동하는 것이 좋아요.” = Spor yapmak iyidir.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "-(으)ㄴ, -는, -(으)ㄹ ve -는 것",
    body: "Geçmiş / tamamlanmış: -(으)ㄴ\n• 어제 먹은 밥 = dün yediğim yemek\n• 어제 만난 친구 = dün buluştuğum arkadaş\n• Ünsüz gövde + 은: 먹다 → 먹은; ünlü gövde + ㄴ: 가다 → 간\n\nŞimdiki: -는\n• 지금 먹는 밥 = şimdi yediğim yemek\n• 지금 읽는 책 = şimdi okuduğum kitap\n• Bazı fiillerde (가다, 오다 gibi) -는 yerine -(으)ㄴ kullanılabilir; ama genel kural -는’dır.\n\nGelecek: -(으)ㄹ\n• 내일 먹을 밥 = yarın yiyeceğim yemek\n• 갈 곳 = gidilecek yer\n\nSıfatlar: -(으)ㄴ\n• 큰 집 = büyük ev (크다 → 큰)\n• 예쁜 꽃 = güzel çiçek\n\nİsimleştirme -는 것:\n• 운동하는 것이 좋아요. = Spor yapmak iyidir.\n• 책을 읽는 것을 좋아해요. = Kitap okumayı seviyorum.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Üç cümlede geçmiş, şimdiki ve isimleştirme var.",
    examples: [
      { text: "어제 먹은 밥이 맛있어요.", tr: "Eoje meogeun bobi masisseoyo. — Dün yediğim yemek lezzetli.", note: "먹다 (ünsüz) + 은 → 먹은." },
      { text: "지금 읽는 책이 재미있어요.", tr: "Jigeum ingneun chaegi jaemiisseoyo. — Şimdi okuduğum kitap ilginç.", note: "읽다 + 는 → 읽는." },
      { text: "운동하는 것이 좋아요.", tr: "Undonghaneun geosi joayo. — Spor yapmak iyidir.", note: "동사 + 는 것 = isimleştirme." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• Fiil ismi nitelerken zaman farkı önemlidir: 먹은 밥 (yediğim), 먹는 밥 (yediğim/şu an), 먹을 밥 (yiyeceğim).\n• Sıfatlar -(으)ㄴ alır: “큰 집” doğru, “크는 집” yanlış.\n• 있다/없다 gibi fiiller -는 alır: 있는 책, 없는 사람.\n• -는 것 cümlede özne veya nesne olabilir: 운동하는 것이 (özne), 책을 읽는 것을 (nesne).\n• -(으)ㄴ seçimi ünsüz/ünlüye göre yapılır: 먹은, 간; “먹ㄴ” olmaz.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• -(으)ㄴ = geçmiş / tamamlanmış sıfat-fiil ve sıfatlar.\n• -는 = şimdiki sıfat-fiil.\n• -(으)ㄹ = gelecek sıfat-fiil.\n• Fiil / sıfat + -(으)ㄴ, -는, -(으)ㄹ + isim.\n• -는 것 = -mek/-mak, fiili isimleştirir.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-advanced-endings"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "İleri bitiş kalıpları: -더라고요, -기는요, -잖아요",
    body: "Korecede konuşurken duyduklarını aktarmak, alçakgönüllülük göstermek veya karşındakinin bildiği bir şeyi hatırlatmak için özel bitişler kullanılır:\n• -더라고요 = geçmişte bizzat deneyimlediğim şeyi hatırlayarak anlatmak\n• -기는요 = alçakgönüllülük / karşı çıkma (“ne münasebet, o kadar değil”)\n• -잖아요 = “zaten biliyorsun ya” anlamıyla bilinen bilgiye vurgu\n\nBu yapılar konuşma dilini daha doğal ve akıcı kılar.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Kullanım ve anlam incelikleri",
    body: "-더라고요:\n• Fiil gövdesi + 더라고요 (genellikle geçmiş deneyim).\n• 생각보다 춥더라고요. = Sandığımdan soğukmuş.\n• 그 식당은 맛있더라고요. = O restoran lezzetliydi (gidip gördüm).\n• Duymak değil, bizzat yaşamak/deneyimlemek vurgusu vardır.\n\n-기는요:\n• Fiil/sıfat + 기는요.\n• 잘했기는요. = Ne başarısı / Hiç de iyi değilim.\n• 멀기는요. = Ne uzaklığı (hiç uzak değil).\n• Övgüyü reddetmek veya bir iddiayı hafifçe çürütmek için.\n\n-잖아요:\n• Fiil/sıfat + 잖아요.\n• 이미 알잖아요. = Zaten biliyorsun ya.\n• 내가 말했잖아요. = Sana söylemiştim ya.\n• Karşındakinin de bildiği bir gerçeği hatırlatır.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Üç bitişin tipik kullanımı.",
    examples: [
      { text: "생각보다 춥더라고요.", tr: "Saenggakboda chupdeoragoyo. — Sandığımdan soğukmuş.", note: "Bizzat deneyimledim; hatırlayarak aktarıyorum." },
      { text: "저 잘했기는요.", tr: "Jeo jalhaetgineunyo. — Ben mi iyi yaptım? Ne münasebet.", note: "Alçakgönüllülük / övgüyü reddetme." },
      { text: "이미 약속했잖아요.", tr: "Imi yagsokhaetjanayo. — Zaten söz vermiştin ya.", note: "-잖아요 bilinen bir şeyi hatırlatır." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• -더라고요 sadece geçmişte bizzat deneyimlenen şeyler için kullanılır; duyulan bir şeyi aktarırken -대요 kullanılır.\n• -기는요 genellikle olumlu bir övgüye yanıt olarak alçakgönüllülük için kullanılır; bağlam olmadan kaba görünebilir.\n• -잖아요 bazen karşındakini suçlar gibi duyulabilir; nazik ton önemlidir.\n• Bu bitişler nazik dil (-요) ile birlikte kullanılır: -더라고요, -기는요, -잖아요.\n• “-더라고요” ile “-더라” (samimi) aynı anlamın farklı tonlarıdır.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• -더라고요 = geçmişte bizzat yaşadığımı hatırlayarak anlatmak.\n• -기는요 = alçakgönüllülük / “ne münasebet”.\n• -잖아요 = “zaten biliyorsun ya” / bilineni hatırlatma.\n• Üçü de konuşma dilinde doğallık sağlar.\n• Duyulan bilgi için -대요 kullanılır, -더라고요 değil.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-indirect-speech"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Dolaylı anlatım nedir?",
    body: "Birinin söylediğini başkasına aktarırken Türkçede “gideceğini söyledi, nereye gittiğini sordu, birlikte gidelim dedi” gibi yapılar kullanırız. Korecede bu aktarım cümle türüne göre farklı ekler alır:\n• Düz cümle → -다고 하다\n• Soru → -냐고 하다\n• Öneri → -자고 하다\n• İsim cümlesi → -라고 하다\n\n“간다고 했어요.” (Gandago haesseoyo.) = Gideceğini söyledi.\n“어디 가냐고 물었어요.” = Nereye gittiğini sordu.\n“같이 가자고 했어요.” = Birlikte gidelim dedi.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Cümle türüne göre dolaylı anlatım",
    body: "Düz cümle: Fiil gövdesi + 다고 하다.\n• 가다 → 간다고 해요. = Gidiyor (diyor).\n• 먹다 → 먹는다고 해요. (şimdiki)\n• 먹었다 → 먹었다고 해요. (geçmiş)\n\nSoru: Fiil gövdesi + 냐고 하다.\n• 가다 → 가냐고 해요. = Gidiyor mu diye soruyor.\n• 어디 가냐고 물었어요. = Nereye gittiğini sordu.\n\nÖneri: Fiil gövdesi + 자고 하다.\n• 같이 가자고 해요. = Birlikte gidelim diyor.\n• 밥을 먹자고 했어요. = Yemek yiyelim dedi.\n\nİsim cümlesi: (이)라고 하다.\n• 학생이라고 해요. = Öğrenci olduğunu söylüyor.\n• 의사라고 해요. = Doktor olduğunu söylüyor.\n\nNot: 하다 yerine 말하다, 묻다, 대답하다 gibi fiiller de kullanılabilir.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Üç cümlede düz cümle, soru ve öneri aktarımı var.",
    examples: [
      { text: "간다고 했어요.", tr: "Gandago haesseoyo. — Gideceğini söyledi.", note: "가다 → 간다고 했어요 (ㄴ eklenir)." },
      { text: "어디 가냐고 물었어요.", tr: "Eodi ganyago mureosseoyo. — Nereye gittiğini sordu.", note: "가다 + 냐고 물었어요." },
      { text: "같이 가자고 했어요.", tr: "Gachi gajago haesseoyo. — Birlikte gidelim dedi.", note: "가다 + 자고 했어요." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• Düz cümle aktarımında fiil gövdesine -ㄴ다고 / -는다고 gelir: 가다 → 간다고, 먹다 → 먹는다고.\n• Soru aktarımı -냐고, öneri -자고; bunları karıştırma.\n• İsim cümlesinde 이라고/라고 kullanılır: 학생이라고 해요, 의사라고 해요.\n• “같이 가자고 물었어요” yanlış; öneri aktarımında genellikle 했어요 veya 말했어요 kullanılır.\n• Kendi söylediğin şeyi aktarırken de aynı ekler kullanılabilir: “내가 간다고 했잖아요.”",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Düz cümle: -ㄴ/는다고 하다.\n• Soru: -냐고 하다 / 묻다.\n• Öneri: -자고 하다.\n• İsim cümlesi: (이)라고 하다.\n• Aktarırken cümle türünü belirle, sonra eki seç.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-formal-connectors"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Resmî bağlaçlar ve ileri kalıplar",
    body: "Yazılı metinlerde, haberlerde, resmî konuşmalarda daha ağır ve edebî bağlaçlar kullanılır:\n• -(으)므로 = -dığı için / nedeniyle (resmî)\n• -에 따라 = -e göre / -e bağlı olarak\n• -는 반면 (에) = iken / buna karşılık (karşıtlık)\n• -기 마련이다 = kaçınılmazdır, hep öyledir\n• -(으)ㄹ 수밖에 없다 = -mekten başka çare yok\n\nBu kalıplar C1 seviyesinde okuma ve yazma için önemlidir.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Kullanım biçimleri",
    body: "-(으)므로:\n• Ünsüz gövde + 으므로: 없다 → 없으므로\n• Ünlü gövde + 므로: 가다 → 가므로\n• 시간이 없으므로 다음에 만나요. = Zaman olmadığı için sonra buluşalım.\n\n-에 따라:\n• İsim + 에 따라: 규정에 따라 = kurallara göre\n• 사람에 따라 생각이 달라요. = Kişiye göre düşünce değişir.\n\n-는 반면(에):\n• Fiil + 는 반면: 그는 친절한 반면에 조용해요. = O kibar olmasına karşılık sessizdir.\n• Sıfat + 은/ㄴ 반면: 크다 → 큰 반면.\n\n-기 마련이다:\n• Fiil + 기 마련이다: 노력하면 성공하기 마련이다. = Çalışırsan başarı kaçınılmazdır.\n\n-(으)ㄹ 수밖에 없다:\n• 갈 수밖에 없어요. = Gitmekten başka çare yok.\n• 기다릴 수밖에 없어요. = Beklemekten başka çare yok.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Üç cümlede resmî neden, kurala göre ve karşıtlık anlamları var.",
    examples: [
      { text: "시간이 없으므로 다음에 만나요.", tr: "Sigani eopseumeuro daeume mannayo. — Zaman olmadığı için sonra buluşalım.", note: "없다 + 으므로 (resmî neden)." },
      { text: "규정에 따라 처리합니다.", tr: "Gyujeonge ttara cheorihamnida. — Kurallara göre işleme alıyoruz.", note: "규정 + 에 따라 = kurallara göre." },
      { text: "그는 친절한 반면에 조용해요.", tr: "Geuneun chinjeolhan banmyeone joyonghaeyo. — Kibar olmasına karşılık sessizdir.", note: "친절하다 + ㄴ 반면에 = karşıtlık." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• -(으)므로 resmî yazıda kullanılır; günlük konuşmada -아서/어서 veya -니까 daha doğaldır.\n• -에 따라’nın anlamı “-e göre” veya “-e bağlı olarak”tır; “따라서” (bu nedenle) farklıdır.\n• -는 반면에’de karşıtlık vurgusu vardır; “반면” tek başına da kullanılabilir.\n• -기 마련이다 genelleme ve kaçınılmazlık bildirir; kişisel istek için kullanılmaz.\n• -(으)ㄹ 수밖에 없다 “-mek zorunda”dan farklıdır; çaresizliği vurgular.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• -(으)므로 = resmî neden (“-dığından”).\n• -에 따라 = -e göre / -e bağlı olarak.\n• -는 반면(에) = ... iken / buna karşılık.\n• -기 마련이다 = kaçınılmazdır, hep öyledir.\n• -(으)ㄹ 수밖에 없다 = başka çare yok.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-a1-pronouns"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Korecede ben, sen, bu, şu",
    body: "Korecede zamirler Türkçedekine benzer ama nazik ve samimi dilde farklı biçimler alır. Yeni tanıştığın kişilere karşı 저 (ben) ve 제 (benim) kullanılır; arkadaşlar arasında 나 ve 내 kullanılır. Bu ayrım Korecede nezaketin önemli bir parçasıdır.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Kişi zamirleri ve işaret kelimeleri",
    body: "Kişi zamirleri:\n• 저 = ben (nazik), 나 = ben (samimi)\n• 너 = sen (samimi)\n• 그 = o (erkek), 그녀 = o (kadın)\n• 우리 = biz\n\nİşaret kelimeleri:\n• 이 = bu (yakın): 이 책 = bu kitap\n• 그 = o (orta): 그 사람 = o kişi\n• 저 = şu (uzak): 저 집 = şu ev\n\nTek başına kullanınca 것 eklenir: 이것 (bu şey), 그것 (o şey), 저것 (şu şey).\n\nSahiplik eki 의’dir; günlük dilde 저의 → 제, 나의 → 내 olur.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Üç cümlede kişi zamiri, işaret kelimesi ve sahiplik eki kullanılıyor.",
    examples: [
      { text: "저는 학생이에요.", tr: "Jeoneun haksaengieyo. — Ben öğrenciyim.", note: "저 + 는 = ben (konu ekiyle)." },
      { text: "이 책은 제 거예요.", tr: "I chaekeun je geoyeyo. — Bu kitap benim.", note: "제 거예요 = benim şeyim." },
      { text: "그 사람은 제 친구예요.", tr: "Geu sarameun je chinguyeyo. — O kişi benim arkadaşım.", note: "그 = o (orta mesafe)." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• Yeni biriyle konuşurken 나 değil 저 kullan; 나 samimi arkadaşlar arasındadır.\n• 이, 그, 저 isimden önce gelir; tek başına “şey” için 것 eklenir: 이 책 / 이것.\n• 제, 내 sahiplik bildirir; 저는 “ben” demektir, karıştırma.\n• 그녀 yazılı dilde daha yaygındır; konuşmada çoğunlukla 그 사람 veya kişinin adı kullanılır.\n• 의 günlük konuşmada çoğu zaman söylenmez; 제 책 doğal biçimdir.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• 저/나 = ben; 제/내 = benim.\n• 너 = sen; 우리 = biz.\n• 이 bu, 그 o, 저 şu.\n• Tek başına: 이것, 그것, 저것.\n• Sahiplik eki 의.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-a1-numbers"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Korecede iki sayı sistemi",
    body: "Korecede sayılar için iki ayrı sistem kullanılır. Hangi sistemin seçileceği saydığın şeye bağlıdır: saat, kişi sayısı ve yaş için yerli sayılar; tarih, para ve dakika için Sino-Korece sayılar kullanılır.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "Yerli ve Sino-Korece sayılar",
    body: "Yerli sayılar: 하나 1, 둘 2, 셋 3, 넷 4, 다섯 5, 여섯 6, 일곱 7, 여덟 8, 아홉 9, 열 10.\nSino-Korece: 일 1, 이 2, 삼 3, 사 4, 오 5, 육 6, 칠 7, 팔 8, 구 9, 십 10.\n\nKullanım:\n• Saat (yerli): 한 시 = 1:00, 두 시 = 2:00, 세 시 반 = 3:30.\n• Kişi (yerli): 세 명 = üç kişi.\n• Dakika (Sino): 이십 분 = 20 dakika.\n• Tarih (Sino): 삼월 = mart.\n• Para (Sino): 천 원 = 1000 won.\n\nSoru: 지금 몇 시예요? = Şimdi saat kaç?; 몇 분이에요? = Kaç dakika?",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Üç cümlede saat, kişi ve para için hangi sayı sisteminin kullanıldığına bak.",
    examples: [
      { text: "지금 두 시예요.", tr: "Jigeum du sieyo. — Şimdi saat iki.", note: "Saat için yerli sayı: 두 시." },
      { text: "세 명이 와요.", tr: "Se myeongi wayo. — Üç kişi geliyor.", note: "Kişi için yerli sayı: 세 명." },
      { text: "이천 원이에요.", tr: "Icheon wonieyo. — İki bin won.", note: "Para için Sino-Korece sayı: 이천." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• Saat ve kişi için yerli, tarih/para/dakika için Sino-Korece kullan; sistemleri karıştırma.\n• 1, 2, 3, 4 yerli sayıları isimden önce kısalır: 하나 → 한 시, 둘 → 두 시, 셋 → 세 명, 넷 → 네 개.\n• 시 saat, 분 dakika, 원 won demektir.\n• 반 yarım demektir: 세 시 반 = 3:30.\n• 몇 hangi sayı sorusunda kullanılır: 몇 시? 몇 명? 몇 분?",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• Yerli: 하나, 둘, 셋... → saat, kişi.\n• Sino: 일, 이, 삼... → tarih, para, dakika.\n• 한 시, 두 시, 세 명, 네 개.\n• 삼월 mart, 이십 분 20 dakika, 천 원 1000 won.\n• 지금 몇 시예요? = Saat kaç?",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-a2-irregular"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Düzensiz fiil nedir?",
    body: "Korecede çoğu fiil düzenli olarak ek alır, ama bazı fiillerde kökün son harfi ek gelince değişir. Bu fiillere düzensiz fiiller denir. En sık karşılaşacakların ㅂ, ㄷ, 르 ve ㅅ düzensizlikleridir.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "ㅂ, ㄷ, 르, ㅅ düzensizlikleri",
    body: "ㅂ düzensizliği: ㅂ → 우/오\n• 춥다 → 추워요 (soğuk)\n• 쉽다 → 쉬워요 (kolay)\n• 돕다 → 도와요 (yardım eder)\n\nㄷ düzensizliği: ㄷ → ㄹ\n• 듣다 → 들어요 (dinler)\n• 걷다 → 걸어요 (yürür)\n\n르 düzensizliği: 르 → ㄹㄹ\n• 모르다 → 몰라요 (bilmez)\n• 빠르다 → 빨라요 (hızlı)\n\nㅅ düzensizliği: ㅅ düşer\n• 낫다 → 나아요 (iyileşir)\n• 짓다 → 지어요 (yapar)\n\nDüzenli kalanlar: 입다 → 입어요, 닫다 → 닫아요.",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Üç cümlede sıfat ve fiillerin ek alırken nasıl değiştiğine bak.",
    examples: [
      { text: "날씨가 추워요.", tr: "Nalsiga chuwoyo. — Hava soğuk.", note: "춥다 → 추워요 (ㅂ düzensizliği)." },
      { text: "저는 음악을 들어요.", tr: "Jeoneun eumageul deureoyo. — Müzik dinliyorum.", note: "듣다 → 들어요 (ㄷ düzensizliği)." },
      { text: "저는 길을 몰라요.", tr: "Jeoneun gireul mollayo. — Yolu bilmiyorum.", note: "모르다 → 몰라요 (르 düzensizliği)." }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• Bütün ㅂ ve ㄷ fiilleri düzensiz değildir: 입다 → 입어요, 닫다 → 닫아요, 받다 → 받아요.\n• 돕다 ㅗ ile 도와요 olur; diğer ㅂ fiilleri 우 ile 추워요, 쉬워요 olur.\n• 르 düzensizliğinde hece ikiye ayrılır ve ㄹ iki kez yazılır: 모르다 → 몰라요.\n• ㅅ düzensizliği sadece ünlüyle başlayan ek almadan önce olur; ünsüz ekte ㅅ kalır: 지어요 ama 짓고.\n• Düzensiz fiilleri örnek cümlelerle birlikte ezberle.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• ㅂ → 우/오: 추워요, 쉬워요, 도와요.\n• ㄷ → ㄹ: 들어요, 걸어요.\n• 르 → ㄹㄹ: 몰라요, 빨라요.\n• ㅅ düşer: 나아요, 지어요.\n• 입다, 닫다 gibi bazı fiiller düzenli kalır.",
    examples: []
  }
];

window.GRAMMAR_LESSONS["ko-a2-ability"] = [
  {
    kind: "rule",
    label: "1 · Başlangıç",
    title: "Yapabilmek ve rica etmek",
    body: "Korecede “yapabilirim / yapamam” demek için fiile -(으)ㄹ 수 있다/없다 eklenir. Birinden bir şey isterken de -아/어 주세요 veya isim + 주세요 kullanılır. Bu iki yapı günlük konuşmada çok sık geçer.",
    examples: []
  },
  {
    kind: "rule",
    label: "2 · Kural",
    title: "-(으)ㄹ 수 있다 ve -아/어 주세요",
    body: "Yetenek:\n• Ünlüyle biten gövde + ㄹ 수 있어요/없어요: 가다 → 갈 수 있어요 (gidebilirim), 수영하다 → 수영할 수 없어요 (yüzemem).\n• Ünsüzle biten gövde + 을 수 있어요/없어요: 먹다 → 먹을 수 있어요 (yiyebilirim).\n\nRica:\n• Fiil + -아/어 주세요: 도와주세요 (lütfen yardım edin), 천천히 말해 주세요 (lütfen yavaş konuşun).\n• İsim + 주세요: 커피 주세요 (kahve lütfen), 영수증 주세요 (fiş lütfen).\n\nSoru: 앉을 수 있어요? = Oturabilir miyim?",
    examples: []
  },
  {
    kind: "example",
    label: "3 · Örnekler",
    title: "Cümlede nasıl görünür?",
    body: "Üç cümlede yetenek ve rica anlamlarını karşılaştır.",
    examples: [
      { text: "한국어를 말할 수 있어요.", tr: "Hangugeoreul malhal su isseoyo. — Korece konuşabilirim.", note: "말하다 + ㄹ 수 있어요." },
      { text: "천천히 말해 주세요.", tr: "Cheoncheonhi malhae juseyo. — Lütfen yavaş konuşun.", note: "말하다 + 아/어 주세요." },
      { text: "여기 앉을 수 있어요?", tr: "Yeogi anjeul su isseoyo? — Buraya oturabilir miyim?", note: "앉다 + 을 수 있어요?" }
    ]
  },
  {
    kind: "tip",
    label: "4 · Dikkat",
    title: "Sık yapılan hatalar",
    body: "• Ünsüzle biten gövdede -(으)ㄹ 수: 먹다 → 먹을 수; “먹ㄹ 수” denmez.\n• 없어요 olumsuz yetenek/olasılıktır: 수영할 수 없어요 = yüzemem.\n• -아/어 주세요 rica anlamı verir; -(으)세요 ise daha resmî bir emir/ricadır.\n• 주세요 tek başına “verin” demektir; isimle birleşince kibar istek olur.\n• 못 먹어요 da yapamama anlamı verir ama -(으)ㄹ 수 없어요 daha açık bir yetenek/olasılık ifadesidir.",
    examples: []
  },
  {
    kind: "rule",
    label: "5 · Özet",
    title: "Aklında kalması gerekenler",
    body: "• -(으)ㄹ 수 있어요 = yapabilirim.\n• -(으)ㄹ 수 없어요 = yapamam.\n• -아/어 주세요 = lütfen yapın.\n• İsim + 주세요 = lütfen ... verin.\n• Ünlü gövde + ㄹ 수, ünsüz gövde + 을 수.",
    examples: []
  }
];
