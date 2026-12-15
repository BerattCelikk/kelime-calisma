# Kelime — İngilizce & Almanca Kelime Çalışması

Telefon için tasarlanmış, tek sayfalık kelime çalışma sitesi. GitHub Pages'te doğrudan çalışır; sunucu veya veritabanı gerekmez. İnternete bağlanmadan da açılabilir (service worker + tarayıcı kaydı).

## Özellikler

- **İngilizce:** B1 (189 kelime), B2 (207 kelime), C1 (245 kelime), IELTS akademik (228 kelime), IELTS+ ileri akademik (567 kelime), deyimsel fiiller (187), bağlantı kalıpları (72), deyimler (136)
- **Almanca:** A1 (382 kelime), A2 (521 kelime), B1 (475 kelime), B2 (267 kelime), önekli fiiller (50), günlük kalıplar (88) — isimler `der / die / das` artikeliyle ve renk kodlu
- **Toplam:** 3614 kelime
- **Soru türleri (ana sayfadan seçilir):**
  - **Anlamı seç:** Kelime görünür, Türkçe anlam için 4 şık.
  - **Ters çevir:** Türkçe anlam görünür, yabancı kelime için 4 şık.
  - **Yazarak:** Kelime görünür, Türkçe anlamı yazılır. Küçük/büyük harf, boşluk ve noktalama fark etmez. Tek harflik küçük yazım hatası da doğru sayılır ve doğrusu gösterilir.
  - **Dinleyerek:** Kelime sesli okunur, Türkçe anlamı seçilir (tarayıcı konuşma sentezi varsa).
  - **Dinleyip yaz:** Kelime sesli okunur, duyulan kelime yazılır. Küçük/büyük harf ve tek harflik yazım hatası hoş görülür. Almanca isimlerde artikel yazılmasa da doğru sayılır. (Tarayıcı konuşma sentezi varsa.)
  - **Karışık türler:** Her soru bu türlerden rastgele biriyle gelir.
- **Günün kelimesi:** Ana sayfada seçili dilin tüm seviyelerinden o güne özel bir kelime, Türkçe anlamı ve telaffuzu görünür. Aynı gün içinde hep aynı kelime gelir.
- **Karma Çalış:** Seçili dilin tüm seviyelerinden 15 soru
- **Deneme sınavı:** Seçili dilin tüm seviyelerinden 20 soru, karışık türler, geçen süre sayaçlı. Sonuç ekranında puan, süre ve yanlışlar görünür.
- **Kelime kartları:** 20 kartlık hızlı tekrar. Önce kelime görünür; “Cevabı Göster” deyince Türkçe anlamı açılır. “Biliyorum / Bilmiyorum” seçimi aralıklı tekrara işlenir.
- **Aralıklı tekrar:** Doğru bilinen kelime 1, 3, 7, 14, 30, 60 gün aralıklarla tekrar takvimine girer. Zamanı gelen kelimeler seviye kartında “Tekrar zamanı” olarak görünür ve tura öncelikli girer.
- **Günlük hedef:** Ayarlardan 10 / 20 / 30 / 50 soru seçilir. Ana sayfada ilerleme çubuğu gösterilir. Hedefe ulaşılan ardışık günler "günlük seri" olarak sayılır; istatistiklerde en uzun seri de görünür.
- **Kelime listesi:** Her seviyenin tüm kelimeleri, Türkçe anlamlarıyla, anlık arama ve durum filtresiyle (Tümü / Yeni / Öğrenilen / Yanlışlar / Favoriler). Satırdaki yıldız düğmesi kelimeyi favorilere ekler ya da çıkarır. Favori kelimeler varsa “Favorileri çalış” düğmesi çıkar. Uzun listeler 60 kelimelik bölümlerle yüklenir; “Daha fazla göster” düğmesi sonraki bölümü açar.
- **Bilmiyorum:** Testte "Bilmiyorum, cevabı göster" düğmesi doğru cevabı gösterir ve kelimeyi tekrar listesine ekler.
- **İstatistikler:** Öğrenilen yüzdesi, bugün tekrar edilecek kelime sayısı, doğru cevap oranı, son 7 günün soru grafiği, zayıf ve güçlü kelimeler. “Zayıf kelimeleri çalış” düğmesi en çok yanlış yapılan kelimelerle tur başlatır. Yanlış bilinen kelime varsa aynı düğme ana sayfada da çıkar.
- **Telaffuz:** Kelime kartındaki hoparlör düğmesi ve listedeki satırlar kelimeyi sesli okur (İngilizce `en-US`, Almanca `de-DE`)
- **Yedekleme:** Ayarlardan ilerleme JSON dosyası olarak indirilir ve geri yüklenir. Tüm ilerleme sıfırlanabilir.
- **Güncelleme bildirimi:** Yeni sürüm yayına girince uygulama “Yeni sürüm hazır · Yenile” çubuğu gösterir.
- **Görünüm:** Ayarlardan Sistem / Açık / Koyu tema ve Normal / Büyük yazı boyutu seçilir. “Sistem” telefonun açık/koyu ayarını izler.
- **Ses hızı:** Ayarlardan Yavaş / Normal / Hızlı okuma hızı seçilir.
- **Yazdırma:** Kelime listesindeki “Yazdır” düğmesi tüm listeyi yazıcıya uygun sade görünümle açar.
- **Mobil:** 320 px'e kadar dar ekranlarda taşma olmadan çalışır. “Ana ekrana ekle” ile uygulama gibi açılabilir (manifest + service worker).

Cihazlar arası otomatik eşitleme için sunucu hesabı gerekir. Şimdilik yedek dosyası ile taşınır.

## Yerel çalıştırma

Klasörde basit bir sunucu başlatın:

```bash
python3 -m http.server 8080
```

Telefonda aynı ağdan `http://<bilgisayarın-ip-adresi>:8080` adresini açın. Bilgisayarda `http://localhost:8080` yeterlidir.

## Kod denetimi

Node 18+ ile bağımlılık gerekmeden:

```bash
node tools/check-vocab.mjs    # kelime dosyalarını denetler (tekrar, boş anlam, artikel, 4 şık)
node tools/bump-version.mjs   # sw.js önbellek sürümünü artırır (v2 -> v3)
```

Kelime dosyalarını değiştirdikten sonra `check-vocab.mjs` çalıştırın ve `bump-version.mjs` ile sürümü artırın. Böylece telefonda yeni içerik görünür ve kullanıcı güncelleme bildirimi alır.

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
| `en-ielts.js` | IELTS akademik |
| `en-ielts2.js` | IELTS+ ileri akademik |
| `en-phrasal.js` | Deyimsel fiiller (phrasal verbs) |
| `en-phrases.js` | Bağlantı kalıpları |
| `en-idioms.js` | İngilizce deyimler |
| `de-a1.js` | Almanca A1 |
| `de-a2.js` | Almanca A2 |
| `de-b1.js` | Almanca B1 |
| `de-b2.js` | Almanca B2 |
| `de-verbs.js` | Almanca önekli fiiller |
| `de-phrases.js` | Almanca günlük kalıplar |

Her satır bir kelimedir:

```js
{ w: "abandon", tr: "terk etmek", p: "f" },
```

- `w`: kelime (Almanca isimlerde artikel dahil: `"die Zeit"`)
- `tr`: Türkçe karşılık. Aynı seviyede her anlam farklı olmalı; yoksa 4 şıklı soruda iki doğru cevap görünebilir. `check-vocab.mjs` bunu denetler.
- `p` (isteğe bağlı): `f` fiil, `i` isim, `s` sıfat, `z` zarf

Yeni bir seviye eklemek için `assets/data/` altına dosyayı koyun, `index.html` içe aktarmalarına ekleyin ve `assets/js/app.js` içindeki `LEVELS` listesine satır ekleyin. `sw.js` içindeki listede de dosyayı ekleyin ve sürümü artırın.

## Veri kaynakları

Kelimeler ve anlamlar; Oxford 5000 (B2/C1), Coxhead Akademik Kelime Listesi (IELTS ve IELTS+), Goethe-Institut A1/A2/B1 kelime listeleri ve IELTS akademik konu başlıkları (çevre, eğitim, sağlık, teknoloji, ekonomi, şehir) esas alınarak derlenmiştir. Türkçe karşılıklar tek tek elden yazılmıştır.

## Klasör yapısı

```
index.html
manifest.webmanifest
sw.js
robots.txt
sitemap.xml
tools/
  check-vocab.mjs      veri denetçisi
  bump-version.mjs     service worker sürüm artırıcı
assets/
  css/style.css
  js/app.js
  data/*.js
  icon.svg, icon-192.png, icon-512.png, icon-180.png, icon-maskable-512.png
```
