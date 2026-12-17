/* İngilizce grammer konuları ve mini testler */
window.GRAMMAR_TOPICS = [
  { id: 'g-present-simple', title: 'Present Simple', level: 'A2-B1', rule: 'Alışkanlık, genel doğrular ve rutinler için kullanılır. He/she/it ile fiile -s/-es eklenir.', examples: ['I work every day.', 'She plays tennis on Sundays.', 'Water boils at 100°C.'], quiz: [
    { q: 'She ___ to school by bus.', options: ['go', 'goes', 'going', 'gone'], answer: 'goes' },
    { q: 'They usually ___ dinner at 7.', options: ['have', 'has', 'had', 'having'], answer: 'have' }
  ] },
  { id: 'g-past-simple', title: 'Past Simple', level: 'A2-B1', rule: 'Geçmişte tamamlanmış olaylar için kullanılır. Düzenli fiiller -ed, düzensiz fiiller özel biçim alır.', examples: ['I visited London last year.', 'She wrote an email yesterday.'], quiz: [
    { q: 'We ___ the film last night.', options: ['watch', 'watched', 'watching', 'watches'], answer: 'watched' },
    { q: 'He ___ to his grandmother.', options: ['write', 'wrote', 'written', 'writing'], answer: 'wrote' }
  ] },
  { id: 'g-present-perfect', title: 'Present Perfect', level: 'B1-B2', rule: 'Geçmişte başlayıp etkisi süren veya deneyim anlatan durumlar için kullanılır: have/has + V3.', examples: ['I have lived here for five years.', 'She has never been to Japan.'], quiz: [
    { q: 'They ___ already finished the project.', options: ['have', 'has', 'had', 'having'], answer: 'have' },
    { q: 'I ___ never ___ sushi.', options: ['have / eat', 'has / ate', 'had / eaten', 'have / eaten'], answer: 'have / eaten' }
  ] },
  { id: 'g-comparatives', title: 'Comparatives', level: 'A2-B1', rule: 'İki şeyi karşılaştırmak için -er / more kullanılır. En üstünlük için -est / most kullanılır.', examples: ['This book is more interesting than that one.', 'She is the tallest in the class.'], quiz: [
    { q: 'This test is ___ than the last one.', options: ['easy', 'easier', 'easiest', 'more easy'], answer: 'easier' },
    { q: 'He is the ___ player in the team.', options: ['good', 'better', 'best', 'most good'], answer: 'best' }
  ] },
  { id: 'g-modals', title: 'Modal Verbs', level: 'B1-B2', rule: 'Olasılık, izin, zorunluluk ve tavsiye anlatmak için can, could, must, should gibi modal fiiller kullanılır.', examples: ['You must wear a seatbelt.', 'She can speak three languages.'], quiz: [
    { q: 'You ___ see a doctor if you feel ill.', options: ['can', 'must', 'should', 'may'], answer: 'should' },
    { q: 'Students ___ use phones during the exam.', options: ['mustn\'t', 'should', 'could', 'may'], answer: 'mustn\'t' }
  ] },
  { id: 'g-conditionals', title: 'Conditionals', level: 'B1-B2', rule: 'Koşul cümlelerinde if ile başlar. Zero/first/second conditional zaman uyumuna dikkat edilir.', examples: ['If it rains, we stay home.', 'If I won the lottery, I would travel.'], quiz: [
    { q: 'If I ___ you, I would apologize.', options: ['am', 'was', 'were', 'be'], answer: 'were' },
    { q: 'If you heat water, it ___.', options: ['boil', 'boils', 'boiled', 'will boil'], answer: 'boils' }
  ] },
  { id: 'g-passive', title: 'Passive Voice', level: 'B2-C1', rule: 'Eylemi yapan önemli değilse veya bilinmiyorsa be + V3 yapısı kullanılır.', examples: ['The bridge was built in 1990.', 'English is spoken worldwide.'], quiz: [
    { q: 'The email ___ yesterday.', options: ['was sent', 'sent', 'was sending', 'has sent'], answer: 'was sent' },
    { q: 'This car ___ in Germany.', options: ['makes', 'is made', 'made', 'is making'], answer: 'is made' }
  ] },
  { id: 'g-relative', title: 'Relative Clauses', level: 'B2-C1', rule: 'İsimlere açıklama eklemek için who, which, that, where kullanılır.', examples: ['The man who called you is my uncle.', 'This is the book that I bought.'], quiz: [
    { q: 'The student ___ won the prize is my friend.', options: ['which', 'who', 'where', 'whose'], answer: 'who' },
    { q: 'This is the house ___ I grew up.', options: ['which', 'who', 'where', 'that'], answer: 'where' }
  ] }
  , { id: 'g-articles', title: 'Articles', level: 'A2-B1', rule: 'a/an belirsiz, the belirli isimlerden önce kullanılır.', examples: ['I saw a dog.', 'The dog is friendly.'], quiz: [
    { q: 'She bought ___ umbrella.', options: ['a', 'an', 'the', '-'], answer: 'an' },
    { q: '___ sun rises in the east.', options: ['A', 'An', 'The', '-'], answer: 'The' }
  ] }
  , { id: 'g-prepositions', title: 'Prepositions of Place', level: 'A2-B1', rule: 'in, on, at yer bildirmek için kullanılır: in room, on table, at door.', examples: ['The book is on the table.', 'She is in the kitchen.'], quiz: [
    { q: 'The keys are ___ the table.', options: ['in', 'on', 'at', 'under'], answer: 'on' },
    { q: 'He is waiting ___ the bus stop.', options: ['in', 'on', 'at', 'by'], answer: 'at' }
  ] }
  , { id: 'g-quantifiers', title: 'Quantifiers', level: 'B1-B2', rule: 'some, any, much, many, few, little miktar belirtir.', examples: ['There are some apples.', 'I do not have any money.'], quiz: [
    { q: 'There are ___ students in the class.', options: ['much', 'many', 'little', 'a little'], answer: 'many' },
    { q: 'I have ___ time, so I can help.', options: ['a few', 'few', 'a little', 'little'], answer: 'a little' }
  ] }
  , { id: 'g-gerunds', title: 'Gerunds and Infinitives', level: 'B1-B2', rule: 'Bazı fiillerden sonra V-ing, bazılarından sonra to + V gelir.', examples: ['I enjoy reading.', 'She decided to leave.'], quiz: [
    { q: 'I enjoy ___ in the morning.', options: ['run', 'running', 'to run', 'ran'], answer: 'running' },
    { q: 'She decided ___ abroad.', options: ['study', 'studying', 'to study', 'studied'], answer: 'to study' }
  ] }
];
