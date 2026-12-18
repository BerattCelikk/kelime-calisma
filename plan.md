# Plan — Yedek Bütünlüğü (SHA-256)

## Yapılanlar
- `assets/js/core.js`: Saf JS SHA-256 eklendi (`sha256`, `backupHash` ve takma adlar).
- `assets/js/app.js`: Yedek payload'ına `hash` alanı eklendi; `parseBackup` hash'i döndürüyor.
- İçe aktarma sırasında hash doğrulaması: hash varsa ve uyuşmuyorsa kullanıcı uyarılır; içe aktarmaya yine izin verilir.
- Ayarlar → Yedekleme bölümünde son yedeğin kısaltılmış hash'i gösterilir.

## Kalan (isteğe bağlı)
- Hash'i yedek dosya adında da kullanmak.

## Kontroller
- `npm run check` ve `npm test` geçti (22 test, 0 hata).
- SHA-256 çıktısı Node `crypto` ile karşılaştırıldı; tüm durumlarda eşleşti.