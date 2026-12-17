/* İngilizce gramer konuları ve mini testler — A1'den C2'ye 22 konu */
window.GRAMMAR_TOPICS = [
  { id: 'g-to-be', title: 'Verb to be', level: 'A1-A2', rule: 'am / is / are yapısı; olumlu, olumsuz ve soru biçimleri. Yaş, yer, meslek ve durum bildirir.', examples: ['I am a student.', 'She is at home now.', 'They are happy.'], quiz: [
    { q: 'I ___ a student.', options: ['am', 'is', 'are', 'be'], answer: 'am' },
    { q: 'She ___ at home now.', options: ['am', 'is', 'are', 'be'], answer: 'is' },
    { q: 'They ___ from Spain.', options: ['am', 'is', 'are', 'be'], answer: 'are' },
    { q: 'He ___ not tired.', options: ['am', 'is', 'are', 'be'], answer: 'is' },
    { q: '___ you ready?', options: ['Am', 'Is', 'Are', 'Be'], answer: 'Are' },
    { q: 'We ___ in the same class.', options: ['am', 'is', 'are', 'be'], answer: 'are' }
  ] },
  { id: 'g-present-simple', title: 'Present Simple', level: 'A2-B1', rule: 'Alışkanlık, genel doğrular ve rutinler için kullanılır. He/she/it ile fiile -s/-es eklenir.', examples: ['I work every day.', 'She plays tennis on Sundays.', 'Water boils at 100°C.'], quiz: [
    { q: 'She ___ to school by bus.', options: ['go', 'goes', 'going', 'gone'], answer: 'goes' },
    { q: 'They usually ___ dinner at 7.', options: ['have', 'has', 'had', 'having'], answer: 'have' },
    { q: 'My brother ___ coffee every morning.', options: ['drink', 'drinks', 'drinking', 'drank'], answer: 'drinks' },
    { q: '___ you like classical music?', options: ['Do', 'Does', 'Are', 'Is'], answer: 'Do' },
    { q: 'He ___ not work on Sundays.', options: ['do', 'does', 'is', 'are'], answer: 'does' },
    { q: 'The sun ___ in the east.', options: ['rise', 'rises', 'rose', 'rising'], answer: 'rises' }
  ] },
  { id: 'g-present-continuous', title: 'Present Continuous', level: 'A1-A2', rule: 'Şu anda süren veya geçici olan eylemler için am/is/are + V-ing kullanılır.', examples: ['I am studying now.', 'She is working in London this month.'], quiz: [
    { q: 'She ___ reading a book now.', options: ['am', 'is', 'are', 'be'], answer: 'is' },
    { q: 'They ___ playing football.', options: ['am', 'is', 'are', 'be'], answer: 'are' },
    { q: 'I ___ not watching TV.', options: ['am', 'is', 'are', 'be'], answer: 'am' },
    { q: '___ he working today?', options: ['Am', 'Is', 'Are', 'Be'], answer: 'Is' },
    { q: 'We ___ having lunch right now.', options: ['am', 'is', 'are', 'be'], answer: 'are' },
    { q: 'The baby ___ sleeping.', options: ['am', 'is', 'are', 'be'], answer: 'is' }
  ] },
  { id: 'g-past-simple', title: 'Past Simple', level: 'A2-B1', rule: 'Geçmişte tamamlanmış olaylar için kullanılır. Düzenli fiiller -ed, düzensiz fiiller özel biçim alır.', examples: ['I visited London last year.', 'She wrote an email yesterday.'], quiz: [
    { q: 'We ___ the film last night.', options: ['watch', 'watched', 'watching', 'watches'], answer: 'watched' },
    { q: 'He ___ to his grandmother.', options: ['write', 'wrote', 'written', 'writing'], answer: 'wrote' },
    { q: 'They ___ not come to the party.', options: ['do', 'does', 'did', 'are'], answer: 'did' },
    { q: '___ you see the match yesterday?', options: ['Do', 'Did', 'Are', 'Have'], answer: 'Did' },
    { q: 'She ___ a new dress last week.', options: ['buy', 'bought', 'buying', 'buys'], answer: 'bought' },
    { q: 'I ___ at home all weekend.', options: ['stay', 'stayed', 'staying', 'stays'], answer: 'stayed' }
  ] },
  { id: 'g-past-continuous', title: 'Past Continuous', level: 'A2-B1', rule: 'Geçmişte belirli bir anda süren eylemler için was/were + V-ing kullanılır. Genellikle when/while ile birlikte görülür.', examples: ['I was cooking when you called.', 'They were playing football at 5 p.m.'], quiz: [
    { q: 'I ___ dinner when you called.', options: ['cook', 'cooked', 'was cooking', 'am cooking'], answer: 'was cooking' },
    { q: 'They ___ football at 5 p.m. yesterday.', options: ['play', 'played', 'were playing', 'are playing'], answer: 'were playing' },
    { q: 'She ___ when the phone rang.', options: ['sleep', 'slept', 'was sleeping', 'sleeps'], answer: 'was sleeping' },
    { q: 'While we ___ for the bus, it started to rain.', options: ['wait', 'waited', 'were waiting', 'are waiting'], answer: 'were waiting' },
    { q: 'He ___ not listening to me.', options: ['was', 'were', 'is', 'are'], answer: 'was' },
    { q: 'What ___ you doing at 8 p.m.?', options: ['was', 'were', 'is', 'are'], answer: 'were' }
  ] },
  { id: 'g-future-forms', title: 'Future Forms', level: 'A2-B1', rule: 'will karar ve tahminlerde; be going to planlarda ve kanıtlı tahminlerde; present continuous ise kesinleşmiş randevularda kullanılır.', examples: ['I will help you.', 'We are going to move house.', 'She is meeting us at six.'], quiz: [
    { q: 'I think it ___ rain tomorrow.', options: ['will', 'is going to', 'rains', 'rained'], answer: 'will' },
    { q: 'We ___ move to a new house next month.', options: ['will', 'are going to', 'are moving', 'moved'], answer: 'are going to' },
    { q: 'She ___ the doctor at 5 p.m.', options: ['sees', 'is seeing', 'will see', 'saw'], answer: 'is seeing' },
    { q: 'Don\'t worry, I ___ carry the bags.', options: ['will', 'am going to', 'carry', 'carried'], answer: 'will' },
    { q: 'Look at those clouds! It ___ rain.', options: ['will', 'is going to', 'rains', 'rained'], answer: 'is going to' },
    { q: 'They ___ visit us next weekend; they have booked the tickets.', options: ['will', 'are going to', 'visited', 'visit'], answer: 'are going to' }
  ] },
  { id: 'g-present-perfect', title: 'Present Perfect', level: 'B1-B2', rule: 'Geçmişte başlayıp etkisi süren veya deneyim anlatan durumlar için kullanılır: have/has + V3.', examples: ['I have lived here for five years.', 'She has never been to Japan.'], quiz: [
    { q: 'They ___ already finished the project.', options: ['have', 'has', 'had', 'having'], answer: 'have' },
    { q: 'I ___ never ___ sushi.', options: ['have / eat', 'has / ate', 'had / eaten', 'have / eaten'], answer: 'have / eaten' },
    { q: 'She ___ here since 2020.', options: ['works', 'worked', 'has worked', 'is working'], answer: 'has worked' },
    { q: 'We ___ not seen that film yet.', options: ['have', 'has', 'had', 'are'], answer: 'have' },
    { q: 'He ___ just ___ his keys.', options: ['has / lose', 'have / lost', 'has / lost', 'had / lose'], answer: 'has / lost' },
    { q: '___ you ever been to Berlin?', options: ['Did', 'Have', 'Do', 'Are'], answer: 'Have' }
  ] },
  { id: 'g-comparatives', title: 'Comparatives', level: 'A2-B1', rule: 'İki şeyi karşılaştırmak için -er / more kullanılır. En üstünlük için -est / most kullanılır.', examples: ['This book is more interesting than that one.', 'She is the tallest in the class.'], quiz: [
    { q: 'This test is ___ than the last one.', options: ['easy', 'easier', 'easiest', 'more easy'], answer: 'easier' },
    { q: 'He is the ___ player in the team.', options: ['good', 'better', 'best', 'most good'], answer: 'best' },
    { q: 'My new phone is ___ than my old one.', options: ['fast', 'faster', 'fastest', 'more fast'], answer: 'faster' },
    { q: 'This is the ___ book I have ever read.', options: ['interesting', 'more interesting', 'most interesting', 'interestinger'], answer: 'most interesting' },
    { q: 'The weather today is ___ than yesterday.', options: ['bad', 'worse', 'worst', 'more bad'], answer: 'worse' },
    { q: 'She speaks English ___ than her brother.', options: ['clear', 'clearer', 'more clearly', 'most clearly'], answer: 'more clearly' }
  ] },
  { id: 'g-modals', title: 'Modal Verbs', level: 'B1-B2', rule: 'Olasılık, izin, zorunluluk ve tavsiye anlatmak için can, could, must, should gibi modal fiiller kullanılır.', examples: ['You must wear a seatbelt.', 'She can speak three languages.'], quiz: [
    { q: 'You ___ see a doctor if you feel ill.', options: ['can', 'must', 'should', 'may'], answer: 'should' },
    { q: 'Students ___ use phones during the exam.', options: ['mustn\'t', 'should', 'could', 'may'], answer: 'mustn\'t' },
    { q: '___ I open the window?', options: ['May', 'Should', 'Must', 'Need'], answer: 'May' },
    { q: 'You ___ wear a helmet on a motorcycle.', options: ['must', 'shouldn\'t', 'might', 'could'], answer: 'must' },
    { q: 'She ___ be at home; the lights are on.', options: ['must', 'can\'t', 'shouldn\'t', 'needn\'t'], answer: 'must' },
    { q: 'We ___ hurry; we have plenty of time.', options: ['must', 'needn\'t', 'should', 'mustn\'t'], answer: 'needn\'t' }
  ] },
  { id: 'g-conditionals', title: 'Conditionals', level: 'B1-B2', rule: 'Koşul cümlelerinde if ile başlar. Zero/first/second/third conditional zaman uyumuna dikkat edilir.', examples: ['If it rains, we stay home.', 'If I won the lottery, I would travel.'], quiz: [
    { q: 'If I ___ you, I would apologize.', options: ['am', 'was', 'were', 'be'], answer: 'were' },
    { q: 'If you heat water, it ___.', options: ['boil', 'boils', 'boiled', 'will boil'], answer: 'boils' },
    { q: 'If it ___ tomorrow, we will stay home.', options: ['rains', 'will rain', 'rained', 'raining'], answer: 'rains' },
    { q: 'If I had known, I ___ you.', options: ['will tell', 'would tell', 'would have told', 'told'], answer: 'would have told' },
    { q: 'She would pass the exam if she ___ harder.', options: ['studies', 'studied', 'will study', 'has studied'], answer: 'studied' },
    { q: 'If you ___ the button, the machine stops.', options: ['press', 'will press', 'pressed', 'pressing'], answer: 'press' }
  ] },
  { id: 'g-passive', title: 'Passive Voice', level: 'B2-C1', rule: 'Eylemi yapan önemli değilse veya bilinmiyorsa be + V3 yapısı kullanılır.', examples: ['The bridge was built in 1990.', 'English is spoken worldwide.'], quiz: [
    { q: 'The email ___ yesterday.', options: ['was sent', 'sent', 'was sending', 'has sent'], answer: 'was sent' },
    { q: 'This car ___ in Germany.', options: ['makes', 'is made', 'made', 'is making'], answer: 'is made' },
    { q: 'The results ___ tomorrow.', options: ['will announce', 'will be announced', 'are announcing', 'announced'], answer: 'will be announced' },
    { q: 'The bridge ___ in 1990.', options: ['built', 'was built', 'is building', 'has built'], answer: 'was built' },
    { q: 'English ___ all over the world.', options: ['speaks', 'is spoken', 'spoke', 'is speaking'], answer: 'is spoken' },
    { q: 'The problem ___ by the team right now.', options: ['is discussing', 'is being discussed', 'discusses', 'discussed'], answer: 'is being discussed' }
  ] },
  { id: 'g-relative', title: 'Relative Clauses', level: 'B2-C1', rule: 'İsimlere açıklama eklemek için who, which, that, where, whose kullanılır.', examples: ['The man who called you is my uncle.', 'This is the book that I bought.'], quiz: [
    { q: 'The student ___ won the prize is my friend.', options: ['which', 'who', 'where', 'whose'], answer: 'who' },
    { q: 'This is the house ___ I grew up.', options: ['which', 'who', 'where', 'that'], answer: 'where' },
    { q: 'The book ___ you lent me was excellent.', options: ['who', 'whose', 'which', 'where'], answer: 'which' },
    { q: 'I met a man ___ sister works at the bank.', options: ['who', 'which', 'whose', 'where'], answer: 'whose' },
    { q: 'The city ___ we visited last year is beautiful.', options: ['who', 'which', 'where', 'whose'], answer: 'which' },
    { q: 'That is the reason ___ I called you.', options: ['which', 'why', 'who', 'where'], answer: 'why' }
  ] },
  { id: 'g-articles', title: 'Articles', level: 'A2-B1', rule: 'a/an belirsiz, the belirli isimlerden önce kullanılır. Genel çoğullarda ve soyut isimlerde artikel kullanılmaz.', examples: ['I saw a dog.', 'The dog is friendly.', 'Books are expensive.'], quiz: [
    { q: 'She bought ___ umbrella.', options: ['a', 'an', 'the', '-'], answer: 'an' },
    { q: '___ sun rises in the east.', options: ['A', 'An', 'The', '-'], answer: 'The' },
    { q: 'I want to be ___ engineer.', options: ['a', 'an', 'the', '-'], answer: 'an' },
    { q: 'He plays ___ piano very well.', options: ['a', 'an', 'the', '-'], answer: 'the' },
    { q: 'We had ___ lunch at noon.', options: ['a', 'an', 'the', '-'], answer: '-' },
    { q: 'She is ___ honest person.', options: ['a', 'an', 'the', '-'], answer: 'an' }
  ] },
  { id: 'g-prepositions', title: 'Prepositions of Place', level: 'A2-B1', rule: 'in, on, at yer ve zaman bildirmek için kullanılır: in room, on table, at door; in 2020, on Monday, at 8 o\'clock.', examples: ['The book is on the table.', 'She is in the kitchen.'], quiz: [
    { q: 'The keys are ___ the table.', options: ['in', 'on', 'at', 'under'], answer: 'on' },
    { q: 'He is waiting ___ the bus stop.', options: ['in', 'on', 'at', 'by'], answer: 'at' },
    { q: 'We will meet ___ Monday.', options: ['in', 'on', 'at', 'by'], answer: 'on' },
    { q: 'She was born ___ 1995.', options: ['in', 'on', 'at', 'by'], answer: 'in' },
    { q: 'The film starts ___ 8 o\'clock.', options: ['in', 'on', 'at', 'by'], answer: 'at' },
    { q: 'There is a picture ___ the wall.', options: ['in', 'on', 'at', 'under'], answer: 'on' }
  ] },
  { id: 'g-quantifiers', title: 'Quantifiers', level: 'B1-B2', rule: 'some, any, much, many, few, little, each, every miktar ve sayı belirtir.', examples: ['There are some apples.', 'I do not have any money.'], quiz: [
    { q: 'There are ___ students in the class.', options: ['much', 'many', 'little', 'a little'], answer: 'many' },
    { q: 'I have ___ time, so I can help.', options: ['a few', 'few', 'a little', 'little'], answer: 'a little' },
    { q: 'We don\'t have ___ milk left.', options: ['some', 'any', 'many', 'a few'], answer: 'any' },
    { q: '___ of the two answers is correct, so you can choose either one.', options: ['Both', 'Either', 'Neither', 'All'], answer: 'Either' },
    { q: 'There is very ___ water in the bottle.', options: ['few', 'little', 'many', 'a few'], answer: 'little' },
    { q: 'She has ___ friends in the city.', options: ['much', 'a little', 'a few', 'any'], answer: 'a few' }
  ] },
  { id: 'g-countable', title: 'Countable / Uncountable', level: 'A2-B1', rule: 'Sayılabilen isimlerde many/a few; sayılamayanlarda much/a little kullanılır. some olumlu, any olumsuz ve soru cümlelerinde yaygındır.', examples: ['How many apples do you need?', 'How much water is there?'], quiz: [
    { q: 'How ___ money do you need?', options: ['many', 'much', 'few', 'a few'], answer: 'much' },
    { q: 'How ___ apples are there?', options: ['much', 'many', 'little', 'a little'], answer: 'many' },
    { q: 'There is only ___ water left.', options: ['a few', 'few', 'a little', 'little'], answer: 'a little' },
    { q: 'I have ___ questions about the lesson.', options: ['much', 'a little', 'a few', 'any'], answer: 'a few' },
    { q: 'We need ___ information.', options: ['many', 'a few', 'an', 'some'], answer: 'some' },
    { q: 'She doesn\'t have ___ time.', options: ['many', 'much', 'a few', 'few'], answer: 'much' }
  ] },
  { id: 'g-gerunds', title: 'Gerunds and Infinitives', level: 'B1-B2', rule: 'Bazı fiillerden sonra V-ing, bazılarından sonra to + V gelir.', examples: ['I enjoy reading.', 'She decided to leave.'], quiz: [
    { q: 'I enjoy ___ in the morning.', options: ['run', 'running', 'to run', 'ran'], answer: 'running' },
    { q: 'She decided ___ abroad.', options: ['study', 'studying', 'to study', 'studied'], answer: 'to study' },
    { q: 'They avoided ___ the question.', options: ['answer', 'answering', 'to answer', 'answered'], answer: 'answering' },
    { q: 'He wants ___ a new car.', options: ['buy', 'buying', 'to buy', 'bought'], answer: 'to buy' },
    { q: 'We finished ___ the report.', options: ['write', 'writing', 'to write', 'wrote'], answer: 'writing' },
    { q: 'She hopes ___ the exam.', options: ['pass', 'passing', 'to pass', 'passed'], answer: 'to pass' }
  ] },
  { id: 'g-question-tags', title: 'Question Tags', level: 'B1-B2', rule: 'Olumlu cümlede olumsuz, olumsuz cümlede olumlu kısa soru eki kullanılır. Yardımcı fiil ve özne zamiri tekrar edilir.', examples: ['You are coming, aren\'t you?', 'She doesn\'t like coffee, does she?'], quiz: [
    { q: 'You are coming, ___?', options: ['aren\'t you', 'don\'t you', 'are you', 'do you'], answer: 'aren\'t you' },
    { q: 'She doesn\'t like coffee, ___?', options: ['does she', 'is she', 'doesn\'t she', 'isn\'t she'], answer: 'does she' },
    { q: 'They went home, ___?', options: ['didn\'t they', 'did they', 'do they', 'don\'t they'], answer: 'didn\'t they' },
    { q: 'He can swim, ___?', options: ['can\'t he', 'can he', 'doesn\'t he', 'does he'], answer: 'can\'t he' },
    { q: 'We have met before, ___?', options: ['haven\'t we', 'have we', 'didn\'t we', 'don\'t we'], answer: 'haven\'t we' },
    { q: 'It isn\'t cold today, ___?', options: ['is it', 'isn\'t it', 'does it', 'doesn\'t it'], answer: 'is it' }
  ] },
  { id: 'g-reported-speech', title: 'Reported Speech', level: 'B1-B2', rule: 'Dolaylı anlatımda zaman geriye kayar; say/tell, sorularda if/whether kullanılır.', examples: ['She said she was tired.', 'He asked me where I lived.'], quiz: [
    { q: 'She said she ___ tired.', options: ['is', 'was', 'will be', 'has been'], answer: 'was' },
    { q: 'He told me he ___ the film the day before.', options: ['sees', 'saw', 'has seen', 'will see'], answer: 'saw' },
    { q: 'They asked ___ I was ready.', options: ['if', 'that', 'what', 'which'], answer: 'if' },
    { q: 'She said she ___ call me later.', options: ['will', 'would', 'can', 'must'], answer: 'would' },
    { q: 'He asked me where I ___.', options: ['live', 'lived', 'am living', 'will live'], answer: 'lived' },
    { q: 'They told us they ___ arrive at noon.', options: ['will', 'would', 'can', 'are'], answer: 'would' }
  ] },
  { id: 'g-mixed-conditionals', title: 'Mixed Conditionals', level: 'B2-C1', rule: 'Geçmiş koşul + şimdiki sonuç veya şimdiki koşul + geçmiş sonuç anlatmak için karışık koşul yapıları kullanılır.', examples: ['If I had studied, I would be a doctor now.', 'If she were more organised, she would have met the deadline.'], quiz: [
    { q: 'If I had studied harder, I ___ the exam now.', options: ['would pass', 'would have passed', 'passed', 'will pass'], answer: 'would pass' },
    { q: 'If she were more organised, she ___ the deadline yesterday.', options: ['would meet', 'would have met', 'met', 'will meet'], answer: 'would have met' },
    { q: 'If he had taken the job, he ___ in London now.', options: ['would live', 'would have lived', 'lived', 'will live'], answer: 'would live' },
    { q: 'If they ___ the map, they would not be lost now.', options: ['had brought', 'brought', 'bring', 'will bring'], answer: 'had brought' },
    { q: 'If I ___ you, I would have accepted the offer.', options: ['was', 'were', 'am', 'be'], answer: 'were' },
    { q: 'If we had left earlier, we ___ the train.', options: ['would catch', 'would have caught', 'caught', 'will catch'], answer: 'would have caught' }
  ] },
  { id: 'g-inversion', title: 'Inversion', level: 'C1-C2', rule: 'Olumsuz veya sınırlayıcı zarflar cümle başına geldiğinde yardımcı fiil öznenin önüne geçer: Never have I..., Hardly had we...', examples: ['Never have I seen such a beautiful sunset.', 'No sooner had he left than the phone rang.'], quiz: [
    { q: 'Never ___ I seen such a beautiful sunset.', options: ['have', 'has', 'had', 'do'], answer: 'have' },
    { q: 'Hardly ___ we arrived when it started raining.', options: ['had', 'have', 'did', 'do'], answer: 'had' },
    { q: 'Not only ___ she sing well, but she also plays the piano.', options: ['does', 'do', 'did', 'is'], answer: 'does' },
    { q: 'No sooner ___ he left than the phone rang.', options: ['had', 'has', 'did', 'does'], answer: 'had' },
    { q: 'Rarely ___ people read newspapers today.', options: ['do', 'does', 'did', 'are'], answer: 'do' },
    { q: 'Little ___ he know that he was being watched.', options: ['did', 'does', 'do', 'had'], answer: 'did' }
  ] },
  { id: 'g-participle-clauses', title: 'Participle Clauses', level: 'C1-C2', rule: 'V-ing etken ve eşzamanlı, V3 edilgen ve tamamlanmış, having + V3 ise daha önce olan eylemler için kullanılır.', examples: ['Hearing the news, she started to cry.', 'Having finished his homework, he went out.'], quiz: [
    { q: '___ the news, she started to cry.', options: ['Hear', 'Heard', 'Hearing', 'Having heard'], answer: 'Hearing' },
    { q: '___ by the noise, he woke up.', options: ['Disturb', 'Disturbed', 'Disturbing', 'To disturb'], answer: 'Disturbed' },
    { q: '___ his homework, he went out.', options: ['Finish', 'Finished', 'Having finished', 'To finish'], answer: 'Having finished' },
    { q: '___ in a hurry, she forgot her keys.', options: ['Leave', 'Left', 'Leaving', 'Having left'], answer: 'Leaving' },
    { q: '___ the letter, he put it in an envelope.', options: ['Write', 'Written', 'Having written', 'Writing'], answer: 'Having written' },
    { q: '___ from the top, the city looks beautiful.', options: ['See', 'Seen', 'Seeing', 'To see'], answer: 'Seen' }
  ] }
];
