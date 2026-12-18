/* Çince gramer konuları ve mini testler — B1'den C1'e 13 konu */
window.GRAMMAR_TOPICS_ZH = [
  { id: 'zh-shi-de', title: '是 cümlesi ve 的 tamlaması', level: 'B1', rule: 'Çincede "A 是 B" kalıbı A=B demektir. Sıfatlar 是 almadan yüklem olabilir (我很好 = iyiyim). İyelik ve aidiyet için "A 的 B" kullanılır: 我的书 = benim kitabım. Sıfat + isim arasında da 的 gerekir: 干净的房间.', examples: ['我是学生。', '这是我的手机。', '她是一个很好的老师。'], quiz: [
    { q: '___ 是土耳其人。', options: ['我', '我是', '我的', '我吗'], answer: '我' },
    { q: '这是我的___。', options: ['书', '的书', '是书', '书是'], answer: '书' },
    { q: '___ 很漂亮。', options: ['她', '她是', '她的', '她吗'], answer: '她' },
    { q: '他___中国人。', options: ['是', '不是', '的', '在'], answer: '是' },
    { q: '这是谁___包?', options: ['的', '是', '在', '了'], answer: '的' },
    { q: '我___哥哥是医生。', options: ['的', '是', '在', '也'], answer: '的' }
  ] },
  { id: 'zh-you-zai', title: '有 (var) ve 在 (bulunmak)', level: 'B1', rule: '有 bir şeyin varlığını anlatır: 我有书 (kitabım var), 桌上有很多书 (masada çok kitap var). 在 bir öznenin nerede bulunduğunu söyler: 我在家 (evdeyim), 他在中国 (Çin\'de). Olumsuzda 没有 ve 不在 kullanılır.', examples: ['我有一本词典。', '他在学校。', '桌子上有电脑吗?'], quiz: [
    { q: '我___两个手机。', options: ['有', '在', '是', '的'], answer: '有' },
    { q: '他___家。', options: ['在', '有', '是', '的'], answer: '在' },
    { q: '房间里___人吗?', options: ['有', '在', '是', '和'], answer: '有' },
    { q: '我___钱。', options: ['没有', '不在', '不是', '没在'], answer: '没有' },
    { q: '你现在___哪儿?', options: ['在', '有', '是', '去'], answer: '在' },
    { q: '学校附近___一个超市。', options: ['有', '在', '是', '和'], answer: '有' }
  ] },
  { id: 'zh-questions', title: 'Soru kalıpları: 吗, 呢, 什么, 哪', level: 'B1', rule: 'Evet-hayır sorusu için cümlenin sonuna 吗 gelir: 你去吗? (gidecek misin?). 呢 "peki/ya" demektir: 我很好，你呢?. 什么 "ne", 谁 "kim", 哪 "hangi", 怎么 "nasıl", 为什么 "neden", 多少 "ne kadar" sorularını kurar. Soru kelimesi olan cümlede ayrıca 吗 kullanılmaz.', examples: ['你喜欢中国菜吗?', '这是什么?', '你去哪儿?'], quiz: [
    { q: '你吃饭___?', options: ['了吗', '吗了', '呢吗', '的'], answer: '了吗' },
    { q: '这___是什么?', options: ['个', '在', '里', '的'], answer: '个' },
    { q: '你___去北京?', options: ['什么时候', '什么时候吗', '几', '哪儿吗'], answer: '什么时候' },
    { q: '我很好，你___?', options: ['呢', '吗', '吧', '啊'], answer: '呢' },
    { q: '他___没来上课?', options: ['为什么', '为什么吗', '什么', '哪'], answer: '为什么' },
    { q: '这个苹果___钱?', options: ['多少', '多', '几', '什么'], answer: '多少' }
  ] },
  { id: 'zh-le-guo', title: '了 ve 过: tamamlanan ve deneyimlenen', level: 'B1-B2', rule: 'Fiilden sonraki 了 bir eylemin tamamlandığını ya da durum değiştiğini anlatır: 我吃了 (yedim), 他来了 (geldi). Cümle sonundaki 了 değişen durumu vurgular. 过 ise deneyimi anlatır: 我去过中国 (Çin\'e gitmiştim). Olumsuzda 了/过 kalkar, 没有 kullanılır: 我没去过.', examples: ['我昨天买了三本书。', '他去过上海吗?', '天气冷了。'], quiz: [
    { q: '我昨天买___三本书。', options: ['了', '过', '着', '的'], answer: '了' },
    { q: '你去___中国吗?', options: ['过', '了', '着', '得'], answer: '过' },
    { q: '他昨天没___上课。', options: ['来', '来了', '来过', '来着'], answer: '来' },
    { q: '天气___，多穿点衣服。', options: ['冷了', '冷过', '冷着', '冷得'], answer: '冷了' },
    { q: '我还没吃___饭。', options: ['过', '了', '着', '的'], answer: '过' },
    { q: '她结婚___吗?', options: ['了', '过', '着', '得'], answer: '了' }
  ] },
  { id: 'zh-zhe', title: '着: süren durum ve eşlik', level: 'B2', rule: 'Fiil + 着 bir durumun sürdüğünü anlatır: 门开着 (kapı açık duruyor), 他坐着 (oturuyor). "Fiil1 + 着 + Fiil2" iki eylemin aynı anda yapıldığını gösterir: 他笑着说 (gülerek söyledi). 着 varken 了 kullanılmaz.', examples: ['灯开着。', '她穿着一件红衣服。', '他听着音乐做作业。'], quiz: [
    { q: '门 ___ 呢，进去吧。', options: ['开着', '开了', '开过', '开得'], answer: '开着' },
    { q: '她 ___ 一件白衬衫。', options: ['穿着', '穿了', '穿得', '穿过'], answer: '穿着' },
    { q: '他 ___ 音乐做作业。', options: ['听着', '听了', '听', '听吧'], answer: '听着' },
    { q: '别站 ___，坐下吧。', options: ['着', '了', '过', '得'], answer: '着' },
    { q: '电脑还 ___ 呢。', options: ['开着', '开了', '开过', '开得'], answer: '开着' },
    { q: '孩子们笑 ___ 跑了出去。', options: ['着', '了', '过', '得'], answer: '着' }
  ] },
  { id: 'zh-ba', title: '把 cümlesi: nesneyi öne almak', level: 'B2', rule: '"Özne + 把 + nesne + fiil + tamamlayıcı" kalıbı, nesneye ne yapıldığını vurgular: 我把书放在桌子上了 (kitabı masaya koydum). Fiilden sonra mutlaka sonuç, yön ya da 了/掉 gibi bir tamamlayıcı gerekir. 把 nesnenin belirli olmasını gerektirir.', examples: ['请把门关上。', '他把作业做完了。', '我把手机忘在家里了。'], quiz: [
    { q: '请 ___ 门关上。', options: ['把', '被', '在', '从'], answer: '把' },
    { q: '他 ___ 作业做完了。', options: ['把', '被', '跟', '对'], answer: '把' },
    { q: '我 ___ 手机忘在家里了。', options: ['把', '被', '给', '向'], answer: '把' },
    { q: '别 ___ 垃圾扔在这里。', options: ['把', '被', '从', '往'], answer: '把' },
    { q: '她把房间打扫得 ___ 干净。', options: ['很', '把', '被', '了'], answer: '很' },
    { q: '请把这些文件发给经理 ___。', options: ['吧', '把', '被', '在'], answer: '吧' }
  ] },
  { id: 'zh-bei', title: '被 cümlesi: edilgen yapı', level: 'B2', rule: '"Özne + 被 + (fail) + fiil + tamamlayıcı" edilgen cümle kurar: 杯子被他打破了 (bardak onun tarafından kırıldı). Olumsuzluk 被\'den önce gelir: 杯子没被他打破. Çincede edilgen yapı genelde olumsuz ya da beklenmeyen durumlarda kullanılır.', examples: ['我的自行车被人偷了。', '他没被老师批评。', '衣服被雨淋湿了。'], quiz: [
    { q: '我的自行车 ___ 人偷了。', options: ['被', '把', '给', '让'], answer: '被' },
    { q: '杯子是 ___ 他打破的。', options: ['被', '把', '在', '对'], answer: '被' },
    { q: '他没 ___ 老师批评。', options: ['被', '把', '跟', '给'], answer: '被' },
    { q: '衣服 ___ 雨淋湿了。', options: ['被', '把', '向', '往'], answer: '被' },
    { q: '那本词典 ___ 谁拿走了?', options: ['被', '把', '在', '从'], answer: '被' },
    { q: '他 ___ 这件事情感动了。', options: ['被', '把', '对', '和'], answer: '被' }
  ] },
  { id: 'zh-compare', title: 'Karşılaştırma: 比, 跟...一样, 没有', level: 'B1-B2', rule: '"A 比 B + sıfat" A\'nın B\'den daha ... olduğunu söyler: 他比我高 (benden uzun). "A 跟 B 一样 + sıfat" eşitliği anlatır. "A 没有 B + sıfat" A\'nın B kadar olmadığını belirtir: 我没有他高. 比 cümlesinde 很 kullanılmaz.', examples: ['今天比昨天冷。', '我的书跟你的一样。', '这个手机没有那个贵。'], quiz: [
    { q: '今天 ___ 昨天冷。', options: ['比', '跟', '没有', '一样'], answer: '比' },
    { q: '他 ___ 我高一点。', options: ['比', '跟', '像', '从'], answer: '比' },
    { q: '我的包跟你的 ___。', options: ['一样', '比', '没有', '更'], answer: '一样' },
    { q: '这个手机 ___ 那个贵。', options: ['没有', '比', '跟', '一样'], answer: '没有' },
    { q: '上海 ___ 北京一样大吗?', options: ['跟', '比', '没有', '比一比'], answer: '跟' },
    { q: '中文比德语难 ___?', options: ['吗', '得', '了', '着呢'], answer: '吗' }
  ] },
  { id: 'zh-shi-de-focus', title: '是...的 vurgu kalıbı', level: 'B2', rule: 'Geçmişte olan bir olayın zamanını, yerini ya da biçimini vurgulamak için "是...的" kullanılır: 我是昨天来的 (dün geldim). Vurgulanan öğe 是 ile 的 arasına alınır. Olumsuzda 是 yerine 不是 gelir; soruda 吗 eklenir.', examples: ['他是坐飞机来的。', '我不是在办公室开会。', '你是几点到的?'], quiz: [
    { q: '我 ___ 昨天来的。', options: ['是', '在', '了', '的'], answer: '是' },
    { q: '他 ___ 坐飞机来的。', options: ['是', '在', '了', '从'], answer: '是' },
    { q: '你 ___ 在哪儿学的汉语?', options: ['是', '在', '了', '从'], answer: '是' },
    { q: '我 ___ 跟他一起去的。', options: ['不是', '没有', '不', '别'], answer: '不是' },
    { q: '这本书 ___ 谁写的?', options: ['是', '在', '了', '把'], answer: '是' },
    { q: '我们是去年 ___。', options: ['认识的', '认识', '认识了', '认识过'], answer: '认识的' }
  ] },
  { id: 'zh-complements', title: 'Sonuç tamamlayıcıları: 完, 到, 好, 得', level: 'B1-B2', rule: 'Fiilden sonra 完 bitirme (吃完), 到 ulaşma (找到), 好 olumlu sonuç (做好), 错 yanlışlık (写错) anlamı katar. "Fiil + 得 + zarf/sıfat" eylemin nasıl yapıldığını anlatır: 他说得很好 (çok iyi konuştu). "Fiil + 不 + tamamlayıcı" olumsuz olanak: 听不懂 (anlayamıyorum).', examples: ['他很快写完了作业。', '她说汉语说得很流利。', '这个字我看不懂。'], quiz: [
    { q: '我 ___ 了那本书。', options: ['看完', '看完得', '看得完', '看了完'], answer: '看完' },
    { q: '我的钥匙找不 ___ 了。', options: ['到', '完', '好', '得'], answer: '到' },
    { q: '他唱歌唱 ___ 很好。', options: ['得', '的', '地', '了'], answer: '得' },
    { q: '对不起，我写 ___ 了你的名字。', options: ['错', '完', '好', '到'], answer: '错' },
    { q: '这个字太难，我 ___ 懂。', options: ['看不', '看得', '看不到', '看不好'], answer: '看不' },
    { q: '请把这张表填 ___。', options: ['好', '到', '错', '了'], answer: '好' }
  ] },
  { id: 'zh-directional', title: '连动 cümleleri ve yön tamamlayıcıları', level: 'B1-B2', rule: 'Çincede iki fiil art arda gelebilir: 我去商店买东西 (alışverişe gidip bir şey alırım). 来/去 yön tamamlayıcıları konuşmacının konumuna göre hareketi belirtir: 进来 (içeri gel), 进去 (içeri gir), 带来 (getir), 带去 (götür), 出来 (dışarı çık), 出去 (dışarı git).', examples: ['他回家吃午饭。', '请进来坐。', '我明天带书来。'], quiz: [
    { q: '我明天去北京 ___ 朋友。', options: ['看', '看了', '看得', '看吗'], answer: '看' },
    { q: '请进 ___!', options: ['来', '去', '到', '在'], answer: '来' },
    { q: '他拿 ___ 一本书。', options: ['出', '上', '下', '回'], answer: '出' },
    { q: '我明天带词典 ___。', options: ['来', '去', '到', '上'], answer: '来' },
    { q: '我们下课后一起 ___ 吃饭吧。', options: ['去', '来', '到', '在'], answer: '去' },
    { q: '她走 ___ 房间了。', options: ['进', '来', '去', '到'], answer: '进' }
  ] },
  { id: 'zh-conjunctions', title: 'Bağlaçlar: 不但...而且, 虽然...但是', level: 'B2', rule: '"不但 A，而且 B" A\'nın yanında B\'nin de olduğunu söyler: 他不但会说英语，而且会说汉语. "虽然 A，但是 B" ödün verip karşıtlık kurar: 虽然很累，但是很开心. "因为 A，所以 B" neden-sonuç bildirir.', examples: ['她不但聪明，而且很努力。', '虽然下雨了，但是我们还是去了。', '因为生病，所以没来上课。'], quiz: [
    { q: '他不但会说英语，___ 会说汉语。', options: ['而且', '但是', '虽然', '因为'], answer: '而且' },
    { q: '___ 很累，但是他还是做完了工作。', options: ['虽然', '因为', '不但', '所以'], answer: '虽然' },
    { q: '因为生病，___ 没来上课。', options: ['所以', '但是', '虽然', '而且'], answer: '所以' },
    { q: '这个城市不但漂亮，___ 很干净。', options: ['而且', '但是', '虽然', '因为'], answer: '而且' },
    { q: '___ 下雨了，我们还是决定去爬山。', options: ['虽然', '因为', '不但', '所以'], answer: '虽然' },
    { q: '他学习很努力，___ 成绩提高得很快。', options: ['所以', '但是', '虽然', '而且'], answer: '所以' }
  ] },
  { id: 'zh-advanced-conj', title: 'İleri bağlaçlar: 即使...也, 无论...都', level: 'C1', rule: '"即使 A，也 B" "A olsa bile B" demektir: 即使很困难，我也要坚持. "无论 A，都 B" "A ne olursa olsun B" demektir: 无论多忙，他都会给我打电话. "只要 A，就 B" yeterlilik koşulu kurar: 只要努力，就能成功.', examples: ['即使下雨，我也会去。', '无论多忙，他每天都锻炼。', '只要坚持，就有希望。'], quiz: [
    { q: '___ 下雨，我也会去。', options: ['即使', '虽然', '因为', '不但'], answer: '即使' },
    { q: '无论多忙，他 ___ 会给我打电话。', options: ['都', '也', '就', '还'], answer: '都' },
    { q: '只要努力，___ 能成功。', options: ['就', '也', '都', '才'], answer: '就' },
    { q: '___ 你怎么说，我都不会改变主意。', options: ['无论', '虽然', '即使', '因为'], answer: '无论' },
    { q: '即使很困难，我 ___ 不会放弃。', options: ['也', '都', '就', '才'], answer: '也' },
    { q: '只有认真准备，___ 能取得好成绩。', options: ['才', '就', '也', '都'], answer: '才' }
  ] }
];
