# Kelime — İngilizce & Almanca Kelime Çalışması

Telefon için tasarlanmış, tek sayfalık kelime çalışma sitesi. GitHub Pages'te doğrudan çalışır; sunucu veya veritabanı gerekmez. İnternete bağlanmadan da açılabilir (service worker + tarayıcı kaydı).

## Özellikler

- **İngilizce:** B2 (120 kelime), C1 (115 kelime), IELTS akademik (107 kelime)
- **Almanca:** A1 (202 kelime), A2 (234 kelime), B1 (233 kelime) — isimler `der / die / das` artikeliyle ve renk kodlu
- **Test:** Kelime görünür, Türkçe anlam için 4 şık. Doğru yeşil, yanlış kırmızı gösterilir, sonra otomatik olarak sonraki soruya geçer.
- **Karma Çalış:** Seçili dilin tüm seviyelerinden 15 soru
- **Tekrar sistemi:** Yanlış bilinen kelimeler “tekrar listesine” eklenir ve sonraki turlarda öne çıkar. Sonuç ekranından yalnızca yanlışları tekrar edebilirsin.
- **Kelime listesi:** Her seviyenin tüm kelimeleri, Türkçe anlamlarıyla ve anlık arama ile
- **Telaffuz:** Kelime kartındaki hoparlör düğmesi ve listedeki satırlar kelimeyi sesli okur (tarayıcının konuşma sentezi ile; İngilizce `en-US`, Almanca `de-DE`)
- **İlerleme:** Öğrenilen kelimeler, yanlışlar, günlük soru sayısı ve son seçilen dil cihazda (`localStorage`) saklanır.
- **Mobil:** 320 px'e kadar dar ekranlarda taşma olmadan çalışır. Açık/koyu tema sistemi otomatik izler. “Ana ekrana ekle” ile uygulama gibi açılabilir (manifest + service worker).

## Yerel çalıştırma

Klasörde basit bir sunucu başlatın:

```bash
python3 -m http.server 8080
```

Telefonda aynı ağdan `http://<bilgisayarın-ip-adresi>:8080` adresini açın. Bilgisayarda `http://localhost:8080` yeterlidir.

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

## Yeni kelime ekleme

Kelime dosyaları `assets/data/` klasöründedir:

| Dosya | Seviye |
| --- | --- |
| `en-b2.js` | İngilizce B2 |
| `en-c1.js` | İngilizce C1 |
| `en-ielts.js` | IELTS akademik |
| `de-a1.js` | Almanca A1 |
| `de-a2.js` | Almanca A2 |
| `de-b1.js` | Almanca B1 |

Her satır bir kelimedir:

```js
{ w: "abandon", tr: "terk etmek", p: "f" },
```

- `w`: kelime (Almanca isimlerde artikel dahil: `"die Zeit"`)
- `tr`: Türkçe karşılık. Aynı seviyede her anlam farklı olmalı; yoksa 4 şıklı soruda iki doğru cevap görünebilir.
- `p` (isteğe bağlı): `f` fiil, `i` isim, `s` sıfat, `z` zarf

Yeni bir seviye eklemek için `assets/data/` altına dosyayı koyun, `index.html` içe aktarmalarına ekleyin ve `assets/js/app.js` içindeki `LEVELS` listesine satır ekleyin. Dosyaları güncelledikten sonra `sw.js` içindeki `VERSION` değerini artırın (ör. `'v1'` → `'v2'`) ki telefonda önbellek yenilensin.

## Veri kaynakları

Kelimeler ve anlamlar; Oxford 5000 (B2/C1), Coxhead Akademik Kelime Listesi (IELTS), Goethe-Institut A1/A2/B1 kelime listeleri ve IELTS akademik konu başlıkları (çevre, eğitim, sağlık, teknoloji, ekonomi, şehir) esas alınarak derlenmiştir. Türkçe karşılıklar tek tek elden yazılmıştır.

## Klasör yapısı

```
index.html
manifest.webmanifest
sw.js
assets/
  css/style.css
  js/app.js
  data/*.js
  icon.svg, icon-192.png, icon-512.png, icon-180.png, icon-maskable-512.png
```
