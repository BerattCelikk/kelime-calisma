# Kelime — İngilizce, Almanca, Çince & Korece Kelime Çalışması https://groups.google.com/g/odak-kutuphane-test

Telefon için tasarlanmış, tek sayfalık kelime çalışma sitesi. GitHub Pages'te doğrudan çalışır; sunucu veya veritabanı gerekmez. İnternete bağlanmadan da açılabilir (service worker + tarayıcı kaydı).

## Özellikler

- **İngilizce:** B1 (214 kelime), B2 (228 kelime), C1 (253 kelime), C2 (100 kelime), IELTS akademik (227 kelime), IELTS+ ileri akademik (587 kelime), iş İngilizcesi (106 kelime), eşdizimler (100 kelime), deyimsel fiiller (193), bağlantı kalıpları (74), deyimler (136)
- **Almanca:** A1 (387 kelime), A2 (543 kelime), B1 (694 kelime), B2 (291 kelime), C1 (314 kelime), iş Almancası (100 kelime), önekli fiiller (125), günlük kalıplar (102) — isimler `der / die / das` artikeliyle ve renk kodlu
- **Çince:** A1 (347 kelime), A2 (277 kelime), B1 (311 kelime), B2 (348 kelime), C1 (142 kelime), iş Çincesi (128 kelime), fiil birleşimleri (104), günlük kalıplar (92) — pinyin (`py`) dahil ve kelime kartlarında gösterilir
- **Korece:** A1 (239 kelime), A2 (200 kelime), B1 (319 kelime), B2 (255 kelime), C1 (158 kelime), iş Korecesi (142 kelime), fiil birleşimleri (112), günlük kalıplar (81) — romanizasyon (`rom`) dahil ve kelime kartlarında gösterilir
- **Toplam:** 8029 kelime
- **Soru türleri (ana sayfadan seçilir):**
  - **Anlamı seç:** Kelime görünür, Türkçe anlam için 4 şık.
  - **Ters çevir:** Türkçe anlam görünür, yabancı kelime için 4 şık.
  - **Yazarak:** Kelime görünür, Türkçe anlamı yazılır. Küçük/büyük harf, boşluk ve noktalama fark etmez. Tek harflik küçük yazım hatası da doğru sayılır ve doğrusu gösterilir. Parantezli açıklamalar ve virgülle ayrılmış eş anlamlılar da kabul edilir; çok uzun ifadeler yazarak sorulmaz.
  - **Ters yazarak:** Türkçe anlam görünür, yabancı kelime yazılır. Küçük/büyük harf fark etmez. Tek harflik yazım hatası hoş görülür; Almanca isimlerde artikel yazılmasa da doğru sayılır. Çok uzun ifadeler bu türde sorulmaz.
  - **Dinleyerek:** Kelime sesli okunur, Türkçe anlamı seçilir (tarayıcı konuşma sentezi varsa).
  - **Dinleyip yaz:** Kelime sesli okunur, duyulan kelime yazılır. Küçük/büyük harf ve tek harflik yazım hatası hoş görülür. Almanca isimlerde artikel yazılmasa da doğru sayılır. (Tarayıcı konuşma sentezi varsa.)
  - **Karışık türler:** Her soru bu türlerden rastgele biriyle gelir. Uzun ifadelerde yazarak/ters yazarak/dinleyip yazarak yerine uygun tür seçilir.
  - **Örnek cümle:** Kayıtta `ex` alanı olan kelimelerde (şu an İngilizce B1 dosyasının tamamında; Almanca C1, Almanca önekli fiiller; Almanca/Çince/Korece A1–B2 dosyalarının her birinde 30 kelimede; Çince/Korece C1 dosyalarında ve Almanca/Çince/Korece iş, kalıp ve fiil dosyalarının her birinde 10 kelimede) kelime listesinde, cevaptan sonra ve kelime kartında örnek cümle görünür. İsteğe bağlı `exTr` alanı varsa örnek cümlenin altında Türkçe çevirisi de gösterilir (şu an İngilizce B1 dosyasındaki 214 örnekte ve Almanca, Çince ve Korece A1 dosyalarındaki 60 örnekte dolu).
- **Günün kelimesi:** Ana sayfada seçili dilin tüm seviyelerinden o güne özel bir kelime, Türkçe anlamı ve telaffuzu görünür. Kelimenin örnek cümlesi varsa o da gösterilir. Aynı gün içinde hep aynı kelime gelir.
- **Karma Çalış:** Seçili dilin tüm seviyelerinden 15 soru
- **Deneme sınavı:** Seçili dilin tüm seviyelerinden 20 soru, karışık türler, geçen süre sayaçlı. Sonuç ekranında puan, süre ve yanlışlar görünür.
- **Kelime kartları:** 20 kartlık hızlı tekrar. Önce kelime görünür; “Cevabı Göster” deyince Türkçe anlamı açılır. “Biliyorum / Bilmiyorum” seçimi aralıklı tekrara işlenir.
- **Aralıklı tekrar:** Doğru bilinen kelime 1, 3, 7, 14, 30, 60 gün aralıklarla tekrar takvimine girer. 3. kutuya ulaşan (3 kez doğru bilinen) kelime “öğrenildi” sayılır; aradaki kelimeler “öğreniliyor” olarak gösterilir. Zamanı gelen kelimeler seviye kartında “Tekrar zamanı” olarak görünür ve tura öncelikli girer.
- **Günlük hedef:** Ayarlardan 10 / 20 / 30 / 50 soru/kart seçilir. Test soruları ve kelime kartları günlük sayaca eklenir. Ana sayfada ilerleme çubuğu gösterilir. Hedefe ulaşılan ardışık günler "günlük seri" olarak sayılır; istatistiklerde en uzun seri de görünür. Gece yarısı geçince sayaç otomatik olarak yeni güne sıfırlanır.
- **Kelime listesi:** Her seviyenin tüm kelimeleri, Türkçe anlamlarıyla, anlık arama (Türkçe karakterler sadeleştirilerek: `öğretmen` ↔ `ogretmen`; arama örnek cümlelerde ve çevirilerinde de bakılır) ve durum filtresiyle (Tümü / Yeni / Öğreniliyor / Öğrenilen / Yanlışlar / Favoriler). Satırdaki yıldız düğmesi kelimeyi favorilere ekler ya da çıkarır. Favori kelimeler varsa “Favorileri çalış” düğmesi çıkar. Uzun listeler 60 kelimelik bölümlerle yüklenir; “Daha fazla göster” düğmesi sonraki bölümü açar.
- **Bilmiyorum:** Testte "Bilmiyorum, cevabı göster" düğmesi doğru cevabı gösterir ve kelimeyi tekrar listesine ekler.
- **İstatistikler:** Öğrenilen yüzdesi, bugün tekrar edilecek kelime sayısı, doğru cevap oranı, son 7 günün soru/kart grafiği, zayıf ve güçlü kelimeler. “Zayıf kelimeleri çalış” düğmesi en çok yanlış yapılan kelimelerle tur başlatır. Yanlış bilinen kelime varsa aynı düğme ana sayfada da çıkar. Gramer, boşluk doldurma ve speaking ilerlemesi de kaydedilir: çözülen soru/cümle sayısı, doğru yüzdesi, boşluk doldurma seviyeleri ve zayıf gramer konuları istatistikte görünür. Gramer ve boşluk doldurma soruları günlük hedef sayacına eklenir.
- **Telaffuz:** Kelime kartındaki hoparlör düğmesi ve listedeki satırlar kelimeyi sesli okur (İngilizce `en-US`, Almanca `de-DE`, Çince `zh-CN`, Korece `ko-KR`). iOS'ta dinleme sorularının sesi için ilk dokunuş gerekebilir; Ayarlar → Ses bölümündeki “Sesi test et” düğmesi sesi açar.
- **Cihaz başına ilerleme:** Giriş ve hesap yoktur. İlerleme, aralıklı tekrar kayıtları, istatistikler, favoriler ve ayarlar her cihazın/tarayıcının kendi `localStorage` alanında tutulur; cihazlar birbirinin verisini görmez. Başka bir cihaza taşımak için yedek kullanılır.
- **Yedekleme:** Ayarlardan ilerleme JSON dosyası olarak indirilir, panoya kopyalanır veya yapıştırılan metinden geri yüklenir. İndirilen dosyanın adı gün ve doğrulama kodunun ilk 8 hanesini içerir: `kelime-yedek-YYYY-MM-DD-<hash>.json`. İçe aktarmadan önce yedekteki kelime sayısı ve tarih gösterilir. Yedekte doğrulama kodu (hash) varsa veriyle karşılaştırılır; uyuşmuyorsa bozulma veya değişiklik uyarısı verilir, yüklemeye yine izin verilir. Son yedeğin kısaltılmış doğrulama kodu Ayarlar’daki Yedekleme bölümünde görünür. OpenAI API anahtarı yedeğe dahil edilmez; yalnızca cihazda kalır.
- **Yedek hatırlatıcısı:** İlerleme varken yedek alınmadıysa veya son yedek 14 günü geçtiyse ana sayfada “Yedek zamanı” uyarısı çıkar; “Sonra” ile 7 gün ertelenebilir. Ayarlarda son yedek tarihi görünür.
- **Telefona ekleme:** iPhone ve Android için ana ekrana ekleme adımları; Android’de tarayıcı izin verirse doğrudan “Uygulamayı yükle” düğmesi. Ana ekran uygulaması tam ekran ve çevrimdışı açılır. Manifest kısayolları: Karma Çalış, Kelime Kartları, Tekrar Zamanı.
- **Tur içi tekrar:** Yanlış cevaplanan kelime aynı turun sonuna “Tekrar” etiketiyle eklenir ve bir kez daha sorulur (deneme sınavı hariç). Tur içinde tekrar edilip doğru bilinen kelime, sonuçtaki tekrar listesinden çıkar.
- **Günlük seri ve hatırlatma:** Ana sayfada ve İstatistiklerde günlük hedef serisi görünür. Ayarlardan hatırlatma açılıp saat seçilebilir; o saatte günlük hedef tamamlanmadıysa uygulama içi uyarı ve izin verildiyse sistem bildirimi gösterilir. Hatırlatma yalnızca cihazda çalışır; arka planda kapalı uygulamaya zamanlanmış bildirim gönderilmez, en geç uygulamayı açtığında hatırlatılır.
- **Gramer:** Bölümün üstündeki İngilizce / Almanca / Çince / Korece düğmeleriyle dil seçilir; bölüm açılırken ana sayfadaki dile göre başlar. Konu listesinden bir konuya dokununca hiç bilmeyene göre yazılmış 5-6 kaydırmalı ders kartı açılır: “Başlangıç” kartı konuyu ve günlük kullanım amacını anlatır, “Kural” kartı yapıyı adım adım verir, “Örnekler” kartı çeviri ve kısa notlarla cümleleri gösterir, “Dikkat” kartı sık yapılan hataları söyler, “Özet” kartı akılda kalacakları toplar. Kartlar Geri/İleri, noktalar, dokunarak kaydırma veya klavye oklarıyla ilerler; son karttan “Mini Teste Başla” ile mini test açılır. Okuma ilerlemesi kalıcıdır: konu kartında “Ders henüz okunmadı”, “3/6 kart” veya “Ders okundu ✓” durumu görünür; konuya dönünce kaldığın karttan devam eder, son karttaki “Baştan Oku” düğmesi 1. karta döndürür. Ana sayfada ve İstatistiklerde “okunan ders / toplam ders” sayacı yer alır. Almanca derslerinde artikeller ve fiil çekimleri, Çince derslerinde pinyin, Korece derslerinde romanizasyon da gösterilir. İngilizce: A1’den C2’ye seviye etiketli 22 konu (Verb to be, Present Simple, Past Continuous, Future Forms, Conditionals, Passive, Inversion, Participle Clauses vb.). Almanca: A1’den C1’e 17 Almanca konu (Şimdiki zaman: düzenli fiiller, sein ve haben; soru cümleleri: evet/hayır ve W-Fragen; karşılaştırma: Komparativ ve Superlativ; zaman ifadeleri: Uhrzeit, am, um, im; Artikel, Nominativ/Akkusativ, Dativ, Genitiv, Präsens ve ayrılabilen fiiller, Perfekt, Modalverben, Satzstellung, Nebensätze, Adjektivdeklination, Konjunktiv II, Passiv, Konnektoren). Çince: A1’den C1’e 17 Çince konu (sayılar ve sınıflayıcılar, zaman ifadeleri, 是 cümlesi ve 的 tamlaması, 有/在, soru kalıpları, modaller 会/能/想/要, şimdiki zaman 在/正在, 了/过, 着, 把, 被, karşılaştırma, 是…的, sonuç tamamlayıcıları, yön tamamlayıcıları, bağlaçlar ve ileri bağlaçlar). Korece: A1’den C1’e 17 Korece konu (kişi zamirleri ve işaret kelimeleri, sayılar ve saat, temel cümle sırası ve ekler, 이에요/예요, yer ekleri, 하다 fiilleri ve olumsuzluk, düzensiz fiiller, yetenek ve rica, geçmiş zaman ve bağlaçlar, nazik dil, karşılaştırma, neden-sonuç ve koşul, gelecek ve niyet, sıfat-fiiller, ileri kalıplar, dolaylı anlatım, resmî bağlaçlar). Her konuda Türkçe kural anlatımı, yabancı dilde örnek cümleler ve 6 soruluk, cevap sonrası anında geri bildirim veren mini test bulunur (İngilizce toplam 132 soru, Almanca toplam 102 Almanca soru, Çince toplam 102 Çince soru, Korece toplam 102 Korece soru).
- **Speaking:** Part 1, Part 2 ve Part 3 olarak gruplanmış 37 IELTS konuşma konusu (Eylül–Aralık 2026'da adayların bildirdiği güncel konular dahil), Almanca A1-C1 için 15 Almanca konuşma konusu, Çince A1-C1 için 15 Çince konuşma konusu ve Korece A1-C1 için 15 Korece konuşma konusu (üç dilde de kendini tanıtma, aile ve günlük rutin gibi kolay konular dahil). Dil, bölümün üstünden seçilir. Sorular sesli okunabilir; cevap yazılabilir veya destekleyen tarayıcılarda mikrofonla dikte edilebilir. Ayarlarda OpenAI API anahtarı varsa İngilizce cevap 0-9 bandında, Almanca cevap A1-C1, Çince ve Korece cevap A1-C1 seviyesiyle puanlanır ve Türkçe geri bildirim verilir.
- **Boşluk Doldur:** İngilizce A1, A2, B1, B2 ve C1 seviyelerinde 122 cümle; Almanca A1, A2, B1, B2 ve C1 seviyelerinde 100 Almanca cümle; Çince A1, A2, B1, B2 ve C1 seviyelerinde 100 Çince cümle; Korece A1, A2, B1, B2 ve C1 seviyelerinde 100 Korece cümle. Dil (İngilizce / Almanca / Çince / Korece) ve seviye filtresiyle rastgele sıralanan 15 cümlelik tur; cümledeki boşluğa uygun kelimeyi 4 seçenek arasından seçme, anında geri bildirim ve tur sonunda puan.
- **Bölüm geçişi:** Sol üstteki yeşil **K** düğmesine dokununca Kelime (K), Gramer (G), Speaking (S) ve Boşluk Doldur (B) arasında geçiş yapılan bölüm paneli açılır.
- **Kalıcı depolama:** Ayarlardan tarayıcıdan kalıcı depolama istenir; durum “açık/kapalı” olarak gösterilir. Desteklenmeyen tarayıcılarda yedek almak önerilir.
- **Güncelleme:** Yeni sürüm yayına girince uygulama bir sonraki açılışta kendini otomatik günceller. Ayarlar’daki **Güncelleme** bölümünden güncelleme elle denetlenebilir; yeni sürüm hazırsa “Güncelle” düğmesiyle hemen yenilenir.
- **Görünüm:** Ayarlardan Sistem / Açık / Koyu tema ve Normal / Büyük yazı boyutu seçilir. “Sistem” telefonun açık/koyu ayarını izler.
- **Ses hızı:** Ayarlardan Yavaş / Normal / Hızlı okuma hızı seçilir.
- **Yazdırma:** Kelime listesindeki “Yazdır” düğmesi tüm listeyi yazıcıya uygun sade görünümle açar.
- **Mobil:** 320 px'e kadar dar ekranlarda taşma olmadan çalışır. “Ana ekrana ekle” ile uygulama gibi açılabilir (manifest + service worker).

Cihazlar arası otomatik eşitleme yoktur; her cihaz kendi ilerlemesini tutar. Taşımak için yedek dosyası kullanılır.

## Yerel çalıştırma

Klasörde basit bir sunucu başlatın:

```bash
python3 -m http.server 8080
```

Telefonda aynı ağdan `http://<bilgisayarın-ip-adresi>:8080` adresini açın. Bilgisayarda `http://localhost:8080` yeterlidir.

## Kod denetimi

Node 18+ ile bağımlılık gerekmeden:

```bash
node tools/check-vocab.mjs    # kelime dosyalarını denetler (tekrar, boş anlam, artikel, p, 4 şık, çapraz tekrar)
node tools/check-content.mjs  # gramer ve boşluk doldurma sorularını denetler (4 benzersiz şık, cevap, tekrar)
node tools/verify-meta.mjs    # README/index/manifest sayıları, ikonlar ve kısayolları denetler
node --test tests/*.test.mjs  # saf mantık testleri (cevap eşleştirme, SRS, soru üretimi, DB normalizasyonu)
node tools/bump-version.mjs   # sw.js önbellek sürümünü artırır ve sitemap lastmod tarihini günceller
```

Kelime dosyalarını değiştirdikten sonra `check-vocab.mjs` ve `verify-meta.mjs` çalıştırın, testleri geçirin ve `bump-version.mjs` ile sürümü artırın. Böylece telefonda yeni içerik görünür ve kullanıcı güncelleme bildirimi alır.

## GitHub Pages'e yükleme

Seçenek 1 — kullanıcı sitesi:

1. GitHub'da `<kullanıcı-adı>.github.io` adında herkese açık bir depo oluşturun.
2. Bu klasörü o depoya gönderin (aşağıdaki komutlarda `KULLANICI` ve `DEPO` yerine kendi bilgilerinizi yazın):

```bash
git remote add origin https://github.com/KULLANICI/DEPO.git
git branch -M main
git push -u origin main
```

3. Site birkaç dakika içinde `https://KULLANICI.github.io/DEPO/` adresinde yayında olur. (Depo adı `KULLANICI.github.io` ise adres `https://KULLANICI.github.io/` olur.)

Seçenek 2 — mevcut bir depo: Depoyu `main` dalına gönderdikten sonra **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save** seçin.

Site kök dizinden (klasör yapısı korunarak) yayınladığı için tüm yollar göreli çalışır; alt dizinde de sorunsuz açılır.

`index.html` içindeki `canonical`, `og:url` ve `og:image` adresleri, `sitemap.xml` ve `robots.txt` bu sitenin adresine göre yazılmıştır. Depo adı veya alan adı değişirse bu adresleri güncelleyin.

## Yeni kelime ekleme

Kelime dosyaları `assets/data/` klasöründedir:

| Dosya | Seviye |
| --- | --- |
| `en-b1.js` | İngilizce B1 |
| `en-b2.js` | İngilizce B2 |
| `en-c1.js` | İngilizce C1 |
| `en-c2.js` | İngilizce C2 |
| `en-ielts.js` | IELTS akademik |
| `en-ielts2.js` | IELTS+ ileri akademik |
| `en-business.js` | İş İngilizcesi |
| `en-collocations.js` | İngilizce eşdizimler |
| `en-phrasal.js` | Deyimsel fiiller (phrasal verbs) |
| `en-phrases.js` | Bağlantı kalıpları |
| `en-idioms.js` | İngilizce deyimler |
| `de-a1.js` | Almanca A1 |
| `de-a2.js` | Almanca A2 |
| `de-b1.js` | Almanca B1 |
| `de-b2.js` | Almanca B2 |
| `de-c1.js` | Almanca C1 |
| `de-business.js` | İş Almancası |
| `de-verbs.js` | Almanca önekli fiiller |
| `de-phrases.js` | Almanca günlük kalıplar |
| `zh-a1.js` | Çince A1 |
| `zh-a2.js` | Çince A2 |
| `zh-b1.js` | Çince B1 |
| `zh-b2.js` | Çince B2 |
| `zh-c1.js` | Çince C1 |
| `zh-business.js` | İş Çincesi |
| `zh-verbs.js` | Çince fiil birleşimleri (sonuç ve yön tamamlayıcıları) |
| `zh-phrases.js` | Çince günlük kalıplar |
| `ko-a1.js` | Korece A1 |
| `ko-a2.js` | Korece A2 |
| `ko-b1.js` | Korece B1 |
| `ko-b2.js` | Korece B2 |
| `ko-c1.js` | Korece C1 |
| `ko-business.js` | İş Korecesi |
| `ko-verbs.js` | Korece fiil birleşimleri |
| `ko-phrases.js` | Korece günlük kalıplar |

Her satır bir kelimedir:

```js
{ w: "abandon", tr: "terk etmek", p: "f" },
```

- `w`: kelime (Almanca isimlerde artikel dahil: `"die Zeit"`; Çince dosyalarda karakterler: `"时间"`; Korece dosyalarda Hangul: `"시간"`)
- `py`: Çince dosyalarda pinyin (ör. `"shíjiān"`). Zorunludur; `check-vocab.mjs` ve testler denetler.
- `rom`: Korece dosyalarda romanizasyon (ör. `"sigan"`). Zorunludur; yalnızca küçük Latin harfleri, rakam, boşluk ve `?-!.,/` işaretlerini içerebilir; `check-vocab.mjs` ve testler denetler.
- `tr`: Türkçe karşılık. Aynı seviyede her anlam farklı olmalı; yoksa 4 şıklı soruda iki doğru cevap görünebilir. `check-vocab.mjs` bunu denetler.
- `p`: kelime türü — `f` fiil, `i` isim, `s` sıfat, `z` zarf; Çince ek türler: `d` kalıp/ifade, `l` bağlaç/edat, `m` ölçü sözcüğü. Deyim ve kalıp dosyaları (`en-idioms`, `de-phrases`) dışında zorunludur; Almanca isimler `der / die / das` artikelini içerir.
- `ex` (isteğe bağlı): örnek cümle. Boş olamaz; `check-vocab.mjs` denetler. Şu an İngilizce B1 (`en-b1.js`), Almanca C1 (`de-c1.js`) ve Almanca önekli fiiller (`de-verbs.js`) dosyalarının tamamında; Almanca, Çince ve Korece A1–B2 dosyalarının her birinde 30 kelimede; Çince ve Korece C1 dosyaları ile Almanca/Çince/Korece iş, kalıp ve fiil dosyalarının her birinde 10 kelimede doludur.
- `exTr` (isteğe bağlı): `ex` cümlesinin Türkçe çevirisi. Boş olamaz ve yalnızca `ex` varken kullanılır; `check-vocab.mjs` denetler. Kelime listesinde, günün kelimesinde, cevaptan sonra ve kelime kartında cümlenin altında gösterilir. Şu an İngilizce B1 dosyasındaki 214 örnekte ve Almanca, Çince ve Korece A1 dosyalarındaki 60 örnekte doludur.

Veri dosyaları tembel yüklenir: açılışta yalnızca etkin dilin dosyaları yüklenir (`assets/js/app.js` içindeki `DATA_FILES` listesi), dil değiştirilince diğer dilin dosyaları gelir. Çevrimdışı önbellek (`sw.js`) tüm dosyaları yine saklar.

Yeni bir seviye eklemek için `assets/data/` altına dosyayı koyun, `assets/js/app.js` içindeki `LEVELS` ve `DATA_FILES` listelerine satır ekleyin. `sw.js` içindeki listede de dosyayı ekleyin ve sürümü artırın.

## Veri kaynakları

Kelimeler ve anlamlar; Oxford 5000 (B2/C1), Coxhead Akademik Kelime Listesi (IELTS ve IELTS+), Goethe-Institut A1/A2/B1 kelime listeleri, Çince için HSK seviye kelime listeleri (A1-C1 kapsamı), Korece için TOPIK seviye kelime listeleri (A1-C1 kapsamı) ve IELTS akademik konu başlıkları (çevre, eğitim, sağlık, teknoloji, ekonomi, şehir) esas alınarak derlenmiştir. Türkçe karşılıklar tek tek elden yazılmıştır.

## Klasör yapısı

```
index.html
manifest.webmanifest
sw.js
robots.txt
sitemap.xml
package.json
tools/
  check-vocab.mjs      veri denetçisi
  check-content.mjs    gramer/boşluk soruları ve ayrıntılı ders kartları denetçisi
  verify-meta.mjs      README/index/manifest sayı denetçisi
  bump-version.mjs     service worker sürüm artırıcı + sitemap lastmod
tests/
  core.test.mjs        saf mantık, cevap eşleştirme, soru üretimi
  srs.test.mjs         aralıklı tekrar, seri, günlük sayaç
  data.test.mjs        kelime verileri + tüm seviyelerde soru üretimi
  quiz-content.test.mjs gramer konuları + boşluk doldurma soruları
.github/workflows/check.yml   otomatik denetim ve testler
assets/
  css/style.css
  js/core.js           DOM'dan bağımsız saf yardımcılar
  js/app.js
  js/grammar-topics.js gramer konuları ve mini testler (İngilizce)
  js/grammar-topics-de.js Almanca gramer konuları ve mini testler (A1-C1)
  js/grammar-topics-zh.js Çince gramer konuları ve mini testler (A1-C1)
  js/grammar-topics-ko.js Korece gramer konuları ve mini testler (A1-C1)
  js/grammar-lessons-en.js İngilizce konular için ayrıntılı anlatım kartları
  js/grammar-lessons-de.js Almanca konular için ayrıntılı anlatım kartları
  js/grammar-lessons-zh.js Çince konular için ayrıntılı anlatım kartları
  js/grammar-lessons-ko.js Korece konular için ayrıntılı anlatım kartları
  js/speaking-topics.js IELTS Speaking konuları
  js/speaking-topics-de.js Almanca konuşma konuları (A1-C1)
  js/speaking-topics-zh.js Çince konuşma konuları (A1-C1)
  js/speaking-topics-ko.js Korece konuşma konuları (A1-C1)
  js/cloze-questions.js boşluk doldurma soruları (İngilizce)
  js/cloze-questions-de.js Almanca boşluk doldurma soruları (A1-C1)
  js/cloze-questions-zh.js Çince boşluk doldurma soruları (A1-C1)
  js/cloze-questions-ko.js Korece boşluk doldurma soruları (A1-C1)
  data/*.js
  icon.svg, icon-192.png, icon-512.png, icon-180.png, icon-maskable-512.png
```

## Cihaz başına veri

Giriş ekranı ve hesap sistemi yoktur. Uygulama açılır açılmaz ana sayfa gelir. Tüm ilerleme `kelime.v2` anahtarıyla tarayıcının `localStorage` alanında tutulur. `localStorage` cihaza ve tarayıcıya özel olduğu için telefon, tablet ve bilgisayar birbirinin ilerlemesini görmez; her cihaz sıfırdan başlar. Başka cihaza taşımak için Ayarlar → Yedekleme bölümünden yedek indirilip, panoya kopyalanıp veya metin olarak yapıştırılıp diğer cihazda içe aktarılır. Yedek alınmadıysa veya son yedek 14 günü geçtiyse ana sayfada hatırlatıcı çıkar. Tarayıcı verileri temizlenirse ilerleme de silinir; kalıcı depolama izni bu riski azaltır ama garanti etmez. Eski hesap sürümünden gelen ilerleme, ilk açılışta otomatik olarak bu cihazın yerel kaydına taşınır.
