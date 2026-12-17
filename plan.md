# Plan — Yedek Bütünlüğü (SHA-256)

## Yapılanlar
- `assets/js/core.js`: Saf JS SHA-256 eklendi (`sha256`, `backupHash` ve takma adlar).
- `assets/js/app.js`: Yedek payload'ına `hash` alanı eklendi; `parseBackup` hash'i döndürüyor.
- Service worker önbellek sürümü v15 → v16.

## Öneriler (sonraki adımlar)
1. İçe aktarma sırasında hash doğrulaması: hash varsa ve uyuşmuyorsa kullanıcıyı uyar; yine de içe aktarmaya izin ver.
2. Ayarlar ekranında yedeğin kısaltılmış hash'ini göster.
3. Hash'i yedek dosya adında da kullan (isteğe bağlı).

## Kontroller
- `npm run check` ve `npm test` geçti (22 test, 0 hata).
- SHA-256 çıktısı Node `crypto` ile karşılaştırıldı; tüm durumlarda eşleşti.