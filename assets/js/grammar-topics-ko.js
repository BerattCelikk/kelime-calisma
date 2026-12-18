/* Korece gramer konuları ve mini testler — B1'den C1'e 13 konu */
window.GRAMMAR_TOPICS_KO = [
  {
    "id": "ko-basic-order",
    "title": "Temel cümle sırası ve özne-nesne ekleri",
    "level": "B1",
    "rule": "Korece cümle yapısı Özne + Nesne + Fiil (SOV) biçimindedir: 저는 밥을 먹어요 (ben pirinç yiyorum). Konu eki 은/는 ünsüzle biten sözcükten sonra 은, ünlüyle bitenden sonra 는 gelir; özne eki 이/가 da aynı kurala göre kullanılır. Belirtme eki 을/를 nesneyi işaretler. Günlük konuşmada özne ve nesne sık sık atlanabilir.",
    "examples": [
      "저는 한국어를 공부해요.",
      "동생이 사과를 먹어요.",
      "물을 마셔요."
    ],
    "quiz": [
      {
        "q": "저___ 한국어를 공부해요.",
        "options": [
          "는",
          "를",
          "가",
          "에"
        ],
        "answer": "는"
      },
      {
        "q": "동생___ 사과를 먹어요.",
        "options": [
          "이",
          "을",
          "는",
          "에"
        ],
        "answer": "이"
      },
      {
        "q": "물___ 마셔요.",
        "options": [
          "을",
          "이",
          "은",
          "에서"
        ],
        "answer": "을"
      },
      {
        "q": "친구___ 학교에 가요.",
        "options": [
          "가",
          "를",
          "은",
          "도"
        ],
        "answer": "가"
      },
      {
        "q": "저___ 학생이에요.",
        "options": [
          "는",
          "를",
          "가",
          "에"
        ],
        "answer": "는"
      },
      {
        "q": "빵___ 사요.",
        "options": [
          "을",
          "이",
          "는",
          "에서"
        ],
        "answer": "을"
      }
    ]
  },
  {
    "id": "ko-copula",
    "title": "이에요/예요 ve 아니다: isim cümlesi",
    "level": "B1",
    "rule": "İsim yüklemi için 받침 (son ünsüz) varsa 이에요, yoksa 예요 kullanılır: 학생이에요 (öğrenciyim), 의사예요 (doktorum). Resmî dilde 입니다 kullanılır. Olumsuzda 이/가 아니에요 gelir: 학생이 아니에요 (öğrenci değilim).",
    "examples": [
      "저는 학생이에요.",
      "그분은 의사예요.",
      "이것은 책이 아니에요."
    ],
    "quiz": [
      {
        "q": "저는 학생___",
        "options": [
          "이에요",
          "예요",
          "아니에요",
          "있어요"
        ],
        "answer": "이에요"
      },
      {
        "q": "그분은 의사___",
        "options": [
          "예요",
          "이에요",
          "아니에요",
          "이 있어요"
        ],
        "answer": "예요"
      },
      {
        "q": "이것은 책이 ___",
        "options": [
          "아니에요",
          "이에요",
          "예요",
          "없어요"
        ],
        "answer": "아니에요"
      },
      {
        "q": "저는 ___ 입니다.",
        "options": [
          "학생",
          "학생이",
          "학생은",
          "학생을"
        ],
        "answer": "학생"
      },
      {
        "q": "그 사람은 친구가 ___",
        "options": [
          "아니에요",
          "이에요",
          "예요",
          "있어요"
        ],
        "answer": "아니에요"
      },
      {
        "q": "이거 커피___?",
        "options": [
          "예요",
          "이에요",
          "아니에요",
          "있어요"
        ],
        "answer": "예요"
      }
    ]
  },
  {
    "id": "ko-particles",
    "title": "Yer ve yön ekleri: 에, 에서, 에게",
    "level": "B1",
    "rule": "에 hedef/varış yerini ve zamanı belirtir: 학교에 가요 (okula gidiyorum). 에서 eylemin yapıldığı yeri veya çıkış noktasını gösterir: 학교에서 공부해요 (okulda ders çalışıyorum), 집에서 와요 (evden geliyorum). 에게/한테 kişiye yönelik -e anlamı verir: 친구에게 말해요.",
    "examples": [
      "학교에 가요.",
      "도서관에서 책을 읽어요.",
      "친구에게 전화해요."
    ],
    "quiz": [
      {
        "q": "학교___ 가요.",
        "options": [
          "에",
          "에서",
          "를",
          "와"
        ],
        "answer": "에"
      },
      {
        "q": "도서관___ 책을 읽어요.",
        "options": [
          "에서",
          "에",
          "를",
          "까지"
        ],
        "answer": "에서"
      },
      {
        "q": "친구___ 전화해요.",
        "options": [
          "에게",
          "에서",
          "를",
          "에"
        ],
        "answer": "에게"
      },
      {
        "q": "집___ 와요.",
        "options": [
          "에서",
          "에",
          "를",
          "도"
        ],
        "answer": "에서"
      },
      {
        "q": "저녁 ___ 운동해요.",
        "options": [
          "에",
          "에서",
          "를",
          "과"
        ],
        "answer": "에"
      },
      {
        "q": "선생님___ 질문해요.",
        "options": [
          "에게",
          "에",
          "에서",
          "를"
        ],
        "answer": "에게"
      }
    ]
  },
  {
    "id": "ko-hada-basic",
    "title": "하다 fiilleri, -고 싶다 ve olumsuzluk",
    "level": "B1",
    "rule": "İsim + 하다 yaparak fiil üretilir: 공부하다, 운동하다, 전화하다. -고 싶다 isteği anlatır: 한국에 가고 싶어요 (Kore'ye gitmek istiyorum). Olumsuzluk için fiilden önce 안 veya fiil gövdesine -지 않다 gelir: 안 가요 / 가지 않아요. 못 yapamama/yeteneksizlik bildirir: 못 가요 (gidemiyorum).",
    "examples": [
      "저는 한국에 가고 싶어요.",
      "오늘은 운동하지 않아요.",
      "술을 못 마셔요."
    ],
    "quiz": [
      {
        "q": "저는 한국에 가고 ___",
        "options": [
          "싶어요",
          "있어요",
          "해요",
          "없어요"
        ],
        "answer": "싶어요"
      },
      {
        "q": "오늘은 운동하지 ___",
        "options": [
          "않아요",
          "싶어요",
          "있어요",
          "해요"
        ],
        "answer": "않아요"
      },
      {
        "q": "술을 ___ 마셔요.",
        "options": [
          "못",
          "안",
          "못해",
          "아니"
        ],
        "answer": "못"
      },
      {
        "q": "주말에 친구를 ___ 싶어요.",
        "options": [
          "만나고",
          "만나서",
          "만날",
          "만나"
        ],
        "answer": "만나고"
      },
      {
        "q": "밥을 안 ___",
        "options": [
          "먹어요",
          "먹고",
          "먹어서",
          "먹을"
        ],
        "answer": "먹어요"
      },
      {
        "q": "컴퓨터를 ___ 못해요.",
        "options": [
          "사용하지",
          "사용하고",
          "사용해",
          "사용할"
        ],
        "answer": "사용하지"
      }
    ]
  },
  {
    "id": "ko-past-connectors",
    "title": "Geçmiş zaman -았/었- ve -고, -지만",
    "level": "B1",
    "rule": "Geçmiş zaman için fiil gövdesine -았-/-었- eklenir: 가다 → 갔어요, 먹다 → 먹었어요, 하다 → 했어요. -고 fiilleri sıralar (먹고 자요 = yiyip uyuyorum); -지만 karşıtlık bildirir: 비싸지만 좋아요 (pahalı ama güzel).",
    "examples": [
      "어제 친구를 만났어요.",
      "밥을 먹고 잤어요.",
      "비싸지만 좋아요."
    ],
    "quiz": [
      {
        "q": "어제 친구를 ___",
        "options": [
          "만났어요",
          "만나요",
          "만날 거예요",
          "만나고"
        ],
        "answer": "만났어요"
      },
      {
        "q": "밥을 ___ 잤어요.",
        "options": [
          "먹고",
          "먹어서",
          "먹지만",
          "먹으면"
        ],
        "answer": "먹고"
      },
      {
        "q": "비싸___ 좋아요.",
        "options": [
          "지만",
          "고",
          "서",
          "면"
        ],
        "answer": "지만"
      },
      {
        "q": "숙제를 다 ___",
        "options": [
          "했어요",
          "해요",
          "하지만",
          "하고"
        ],
        "answer": "했어요"
      },
      {
        "q": "어제 비가 많이 ___",
        "options": [
          "왔어요",
          "와요",
          "올 거예요",
          "오고"
        ],
        "answer": "왔어요"
      },
      {
        "q": "피곤하___ 행복해요.",
        "options": [
          "지만",
          "고",
          "면",
          "서"
        ],
        "answer": "지만"
      }
    ]
  },
  {
    "id": "ko-politeness",
    "title": "Nazik dil: 아요/어요, -(으)세요, -겠-",
    "level": "B1-B2",
    "rule": "Günlük nazik dilde gövde son ünlüsü ㅏ/ㅗ ise -아요, diğerlerinde -어요, 하다 → 해요. Emir/rica için -(으)세요: 앉으세요, 가세요. Gelecek niyet veya tahmin için -겠- kullanılır: 먹겠습니다, 내일 가겠어요. Ünsüzle biten gövdede -으세요, ünlüyle bitende -세요 gelir.",
    "examples": [
      "여기 앉으세요.",
      "저는 내일 가겠습니다.",
      "천천히 드세요."
    ],
    "quiz": [
      {
        "q": "여기 ___",
        "options": [
          "앉으세요",
          "앉아요",
          "앉고",
          "앉지만"
        ],
        "answer": "앉으세요"
      },
      {
        "q": "저는 내일 ___",
        "options": [
          "가겠습니다",
          "가고",
          "가서",
          "가지만"
        ],
        "answer": "가겠습니다"
      },
      {
        "q": "천천히 ___",
        "options": [
          "드세요",
          "먹어요",
          "먹고",
          "먹서요"
        ],
        "answer": "드세요"
      },
      {
        "q": "그분은 방에 ___",
        "options": [
          "계세요",
          "있어요",
          "있고",
          "있지만"
        ],
        "answer": "계세요"
      },
      {
        "q": "제가 도와___",
        "options": [
          "드릴게요",
          "줘요",
          "주고",
          "주지만"
        ],
        "answer": "드릴게요"
      },
      {
        "q": "이 책을 ___",
        "options": [
          "읽으세요",
          "읽어요",
          "읽고",
          "읽지만"
        ],
        "answer": "읽으세요"
      }
    ]
  },
  {
    "id": "ko-comparison",
    "title": "Karşılaştırma: 보다, 처럼, 만큼",
    "level": "B2",
    "rule": "Karşılaştırmada A가 B보다 더 + sıfat: 서울이 부산보다 더 커요 (Seul Busan'dan daha büyük). Benzerlik için 처럼 gibi (바보처럼 = aptal gibi), eşitlik için 만큼 kadar (그만큼 = o kadar). En üstünlük için 가장 / 제일 kullanılır.",
    "examples": [
      "서울이 부산보다 더 커요.",
      "그는 바보처럼 웃어요.",
      "이만큼 좋아요."
    ],
    "quiz": [
      {
        "q": "서울이 부산___ 더 커요.",
        "options": [
          "보다",
          "처럼",
          "만큼",
          "하고"
        ],
        "answer": "보다"
      },
      {
        "q": "그는 바보___ 웃어요.",
        "options": [
          "처럼",
          "보다",
          "만큼",
          "에서"
        ],
        "answer": "처럼"
      },
      {
        "q": "이___ 좋아요.",
        "options": [
          "만큼",
          "보다",
          "처럼",
          "에게"
        ],
        "answer": "만큼"
      },
      {
        "q": "이게 가장 ___",
        "options": [
          "좋아요",
          "좋아서",
          "좋지만",
          "좋고"
        ],
        "answer": "좋아요"
      },
      {
        "q": "오늘이 어제___ 더워요.",
        "options": [
          "보다",
          "처럼",
          "만큼",
          "에"
        ],
        "answer": "보다"
      },
      {
        "q": "그녀는 꽃___ 예뻐요.",
        "options": [
          "처럼",
          "보다",
          "만큼",
          "에서"
        ],
        "answer": "처럼"
      }
    ]
  },
  {
    "id": "ko-reason-mid",
    "title": "Neden-sonuç ve koşul: -아서/어서, -니까, -(으)면",
    "level": "B2",
    "rule": "Neden bildirirken -아서/어서 kullanılır: 피곤해서 일찍 잤어요 (yorgun olduğum için erken yattım). Emir/rica cümlelerinden önce -아서/어서 kullanılmaz; onun yerine -니까 gelir: 비가 오니까 우산을 가져가세요. Koşul için -(으)면: 시간이 있으면 같이 가요.",
    "examples": [
      "피곤해서 일찍 잤어요.",
      "비가 오니까 우산을 가져가세요.",
      "시간이 있으면 같이 가요."
    ],
    "quiz": [
      {
        "q": "피곤___ 일찍 잤어요.",
        "options": [
          "해서",
          "하니까",
          "하면",
          "하지만"
        ],
        "answer": "해서"
      },
      {
        "q": "비가 오___ 우산을 가져가세요.",
        "options": [
          "니까",
          "아서",
          "면",
          "지만"
        ],
        "answer": "니까"
      },
      {
        "q": "시간이 있___ 같이 가요.",
        "options": [
          "으면",
          "어서",
          "으니까",
          "지만"
        ],
        "answer": "으면"
      },
      {
        "q": "배가 고파___ 밥을 먹어요.",
        "options": [
          "서",
          "면",
          "니까",
          "지만"
        ],
        "answer": "서"
      },
      {
        "q": "돈이 많___ 여행해요.",
        "options": [
          "으면",
          "아서",
          "으니까",
          "지만"
        ],
        "answer": "으면"
      },
      {
        "q": "늦___ 택시를 타세요.",
        "options": [
          "으니까",
          "어서",
          "으면",
          "지만"
        ],
        "answer": "으니까"
      }
    ]
  },
  {
    "id": "ko-future-intention",
    "title": "Gelecek ve niyet: -(으)ㄹ 거예요, -(으)려고 하다",
    "level": "B2",
    "rule": "Gelecek zaman -(으)ㄹ 거예요 ile kurulur: 내일 갈 거예요 (yarın gideceğim). Niyet için -(으)려고 하다: 한국에 가려고 해요 (Kore'ye gitmeyi planlıyorum). Yakın gelecek/kararlılık için -(으)ㄹ게요: 제가 할게요 (ben yapacağım).",
    "examples": [
      "내일 친구를 만날 거예요.",
      "한국에 가려고 해요.",
      "제가 도와드릴게요."
    ],
    "quiz": [
      {
        "q": "내일 친구를 ___",
        "options": [
          "만날 거예요",
          "만나요",
          "만났어요",
          "만나고"
        ],
        "answer": "만날 거예요"
      },
      {
        "q": "한국에 ___ 해요.",
        "options": [
          "가려고",
          "가고",
          "가서",
          "가지만"
        ],
        "answer": "가려고"
      },
      {
        "q": "제가 ___",
        "options": [
          "도와드릴게요",
          "도와줘요",
          "도왔어요",
          "도우세요"
        ],
        "answer": "도와드릴게요"
      },
      {
        "q": "주말에 청소___",
        "options": [
          "할 거예요",
          "해요",
          "했어요",
          "하고"
        ],
        "answer": "할 거예요"
      },
      {
        "q": "지금 출발___",
        "options": [
          "하려고 해요",
          "해요",
          "했어요",
          "하고"
        ],
        "answer": "하려고 해요"
      },
      {
        "q": "제가 문을 ___",
        "options": [
          "닫을게요",
          "닫아요",
          "닫았어요",
          "닫고"
        ],
        "answer": "닫을게요"
      }
    ]
  },
  {
    "id": "ko-modifiers",
    "title": "Sıfat-fiiller ve isimleştirme: -(으)ㄴ/는/ㄹ, -는 것",
    "level": "B2",
    "rule": "Fiil ismi nitelemek için -(으)ㄴ (geçmiş/durum), -는 (şimdiki), -(으)ㄹ (gelecek) alır: 어제 먹은 밥, 지금 먹는 밥, 내일 먹을 밥. Sıfatlar -(으)ㄴ ile ismi niteler: 큰 집 (büyük ev). -는 것 eylemi isimleştirir: 운동하는 것이 좋아요.",
    "examples": [
      "어제 먹은 밥이 맛있어요.",
      "지금 읽는 책이 재미있어요.",
      "운동하는 것이 좋아요."
    ],
    "quiz": [
      {
        "q": "어제 ___ 밥이 맛있어요.",
        "options": [
          "먹은",
          "먹는",
          "먹을",
          "먹고"
        ],
        "answer": "먹은"
      },
      {
        "q": "지금 ___ 책이 재미있어요.",
        "options": [
          "읽는",
          "읽은",
          "읽을",
          "읽고"
        ],
        "answer": "읽는"
      },
      {
        "q": "내일 ___ 사람이 누구예요?",
        "options": [
          "올",
          "온",
          "오는",
          "오고"
        ],
        "answer": "올"
      },
      {
        "q": "___ 집이 커요.",
        "options": [
          "큰",
          "크는",
          "클",
          "크고"
        ],
        "answer": "큰"
      },
      {
        "q": "운동___ 것이 좋아요.",
        "options": [
          "하는",
          "한",
          "할",
          "하고"
        ],
        "answer": "하는"
      },
      {
        "q": "그 사람이 ___ 음식이 맛있어요.",
        "options": [
          "만든",
          "만드는",
          "만들",
          "만들고"
        ],
        "answer": "만든"
      }
    ]
  },
  {
    "id": "ko-advanced-endings",
    "title": "İleri yapılar: -더라고요, -기는요, -잖아요",
    "level": "C1",
    "rule": "-더라고요 geçmişte deneyimlenen bir şeyi hatırlayarak aktarır: 생각보다 춥더라고요. -기는요 alçakgönüllülük veya karşı çıkma belirtir: 잘했기는요 (nerede o iyi iş). -잖아요 konuşmacının malum saydığı bilgiye vurgu yapar: 이미 알잖아요 (zaten biliyorsun ya).",
    "examples": [
      "생각보다 춥더라고요.",
      "저 잘했기는요.",
      "이미 약속했잖아요."
    ],
    "quiz": [
      {
        "q": "생각보다 ___",
        "options": [
          "춥더라고요",
          "춥기는요",
          "춥잖아요",
          "춥고요"
        ],
        "answer": "춥더라고요"
      },
      {
        "q": "저 잘했___",
        "options": [
          "기는요",
          "더라고요",
          "잖아요",
          "고요"
        ],
        "answer": "기는요"
      },
      {
        "q": "이미 약속했___",
        "options": [
          "잖아요",
          "기는요",
          "더라고요",
          "고요"
        ],
        "answer": "잖아요"
      },
      {
        "q": "어제 가 봤는데 정말 ___",
        "options": [
          "좋더라고요",
          "좋기는요",
          "좋잖아요",
          "좋고요"
        ],
        "answer": "좋더라고요"
      },
      {
        "q": "제가 뭐 ___",
        "options": [
          "대단하기는요",
          "대단하더라고요",
          "대단하잖아요",
          "대단하고요"
        ],
        "answer": "대단하기는요"
      },
      {
        "q": "너도 ___",
        "options": [
          "알잖아요",
          "알기는요",
          "알더라고요",
          "알고요"
        ],
        "answer": "알잖아요"
      }
    ]
  },
  {
    "id": "ko-indirect-speech",
    "title": "Dolaylı anlatım: -다고, -냐고, -자고, -라고",
    "level": "C1",
    "rule": "Dolaylı anlatımda düz cümle -다고 하다, soru -냐고 하다, öneri -자고 하다, isim cümlesi -라고 하다 alır: 간다고 했어요 (gideceğini söyledi), 어디 가냐고 물었어요 (nereye gittiğini sordu), 같이 가자고 했어요 (birlikte gidelim dedi).",
    "examples": [
      "간다고 했어요.",
      "어디 가냐고 물었어요.",
      "같이 가자고 했어요."
    ],
    "quiz": [
      {
        "q": "간___ 했어요.",
        "options": [
          "다고",
          "냐고",
          "자고",
          "라고"
        ],
        "answer": "다고"
      },
      {
        "q": "어디 가___ 물었어요.",
        "options": [
          "냐고",
          "다고",
          "자고",
          "라고"
        ],
        "answer": "냐고"
      },
      {
        "q": "같이 가___ 했어요.",
        "options": [
          "자고",
          "냐고",
          "다고",
          "라고"
        ],
        "answer": "자고"
      },
      {
        "q": "그 사람은 학생___ 했어요.",
        "options": [
          "이라고",
          "다고",
          "냐고",
          "자고"
        ],
        "answer": "이라고"
      },
      {
        "q": "뭐 먹___ 물어봐요.",
        "options": [
          "냐고",
          "다고",
          "자고",
          "라고"
        ],
        "answer": "냐고"
      },
      {
        "q": "조금 쉬___ 말해 주세요.",
        "options": [
          "자고",
          "라고",
          "다고",
          "냐고"
        ],
        "answer": "자고"
      }
    ]
  },
  {
    "id": "ko-formal-connectors",
    "title": "Resmî bağlaçlar: -(으)므로, -에 따라, -는 반면",
    "level": "C1",
    "rule": "-(으)므로 nedeniyle/-dığından (resmî), -에 따라 -e göre / -e bağlı olarak, -는 반면 ise / buna karşılık karşıtlığı, -기 마련이다 kaçınılmazdır / hep öyledir alışkanlığı anlatır: 노력하면 성공하기 마련이다. -(으)ㄹ 수밖에 없다 -mekten başka çare yok demektir.",
    "examples": [
      "시간이 없으므로 다음에 만나요.",
      "규정에 따라 처리합니다.",
      "그는 친절한 반면에 조용해요."
    ],
    "quiz": [
      {
        "q": "시간이 없___ 다음에 만나요.",
        "options": [
          "으므로",
          "에 따라",
          "는 반면",
          "기 마련"
        ],
        "answer": "으므로"
      },
      {
        "q": "규정___ 처리합니다.",
        "options": [
          "에 따라",
          "으므로",
          "는 반면",
          "기 마련"
        ],
        "answer": "에 따라"
      },
      {
        "q": "그는 친절한 ___ 조용해요.",
        "options": [
          "반면에",
          "으므로",
          "에 따라",
          "마련"
        ],
        "answer": "반면에"
      },
      {
        "q": "노력하면 성공하___이다.",
        "options": [
          "기 마련",
          "는 반면",
          "으므로",
          "에 따라"
        ],
        "answer": "기 마련"
      },
      {
        "q": "기다릴 수___ 없어요.",
        "options": [
          "밖에",
          "있게",
          "있어",
          "있는"
        ],
        "answer": "밖에"
      },
      {
        "q": "날씨___ 여행 일정이 달라져요.",
        "options": [
          "에 따라",
          "으므로",
          "는 반면",
          "기 마련"
        ],
        "answer": "에 따라"
      }
    ]
  }
];
