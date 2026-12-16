# STATE · Şu anki durum

**Tarih:** 17 Aralık 2026 · **Sürüm:** 0.9 (prototip) · **Aşama:** final teslimi (erken teslim 17 Aralık 23.59, sunum 18 Aralık)

## Hazır olanlar
- Beş sayfa: Masa, Dolap, Takvim, Katıl, 404.
- İmza etkileşim (zar masası) ve diğer etkileşimler: durum kartı, skor kâğıdı, yardım kartı, kısayollar, tavla çağrıları, kenar notları, kayıp parça, ses, süzgeçler, kural kartı, tur sayacı, takvime ekleme, form.
- Sekiz kendi görselimiz (`resimler/`), paylaşım kartı, favicon, ana ekran simgesi.
- Belgeler: README (rapor), PROJE, AGENTS, HAM_MADDE şablonu, `docs/`.

## Açık işler
- GitHub'da `proje` deposu ve GitHub Pages yayını (kullanıcı onayıyla).
- Sergiye kayıt (web.meozkan.com/sergi): proje adı, site bağlantısı, depo bağlantısı, tek cümle, ziyaretçi sorusu.
- Yayından sonra gizli sekmede deneme ve paylaşım kartı önizlemesi.
- `HAM_MADDE.md` kulüp tarafından doldurulunca veri dosyalarının güncellenmesi.

## Son test (17 Aralık, 00.30)
Beş sayfa masaüstünde ve 390 px'te denendi; konsolda hata yok. Form başarı, hata ve tekrar deneme yolları; tur kartında ok tuşları; skor kâğıdı ve yardım kartı çalışıyor. Ayrıntı: `QA_REPORT.md`.

## Son kararlar
- Kütüphane yok; derleme adımı yok (makinede Node yok, dosyalar doğrudan yayınlanır).
- Örnek kayıtlar tek tek değil, liste başlığında bir damgayla işaretlenir (gürültü azaltıldı); ayrıntı kartlarında damga yine var.
- Sunum günü (18 Aralık) ana sayfa kendiliğinden “Bu akşam” durumuna geçer; örnek takvimdeki “Dönem sonu masası” o gün 18.00'de.
