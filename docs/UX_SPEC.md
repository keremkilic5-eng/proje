# UX_SPEC · Sayfalar, durumlar ve etkileşim envanteri

## Site haritası
1 Masa (`index.html`) → 2 Dolap (`dolap.html`) → 3 Takvim (`takvim.html`) → 4 Katıl (`katil.html`), ayrıca `404.html`.
Masaüstünde içindekiler üst barda; telefonda alttaki “ıstaka” (dört taş). Her sayfada skor kâğıdı, ses ve yardım kartı düğmeleri.

## Ana sayfa durumları
| Kod | Ne zaman | Ne görünür |
|---|---|---|
| BU_AKSAM | Bugün bitmemiş bir buluşma var | Kırmızı “Bu akşam” damgası, büyük saat, geri sayım, takvime ekle |
| BU_HAFTA | Sıradaki buluşma 7 gün içinde | Göreli zaman (“öbür gün”), tarih, takvime ekle |
| SAKIN | 7 günden uzak ya da sınav dönemi | “Kutular dolapta”, uyuyan maskot, sıradaki masa bağlantısı |
| VERI_YOK | Takvimde hiç kayıt yok | “Takvim boş”; uydurma tarih yok |
Deneme: `?durum=BU_AKSAM` gibi; zaman yolculuğu: `?simdi=2026-12-18T19:00`. Test şeridi gerçek durumu da yazar.

## Etkileşim envanteri

### Masa
| Öğe | Girdi | Geri bildirim | Boş / hata | Erişilebilirlik |
|---|---|---|---|---|
| Kişi | +/−, sayı kutusu, piyona dokunma | Piyonlar dolar; yeni piyon zıplar | 1–20 sınırı; düğmeler sınırda devre dışı | Etiketli sayı kutusu; piyonlar dekoratif |
| Vakit, ağırlık | Taş düğmeler (radyo) | Seçili taş kalkar, altı kırmızı | – | Native radyo, ok tuşları |
| Uyan sayısı | Her değişimde | Deste kalınlaşır, sayaç yazar | “Uyan oyun yok. Bir ayarı gevşet.” | `aria-live="polite"` |
| Zar at | Düğme, Z, sürükle-fırlat, salla | Zıplama, gölge, ses, titreşim, kart dönüşü | Sonuç yoksa gevşetme önerileri (+N) | Sonuç tek cümleyle `aria-live` ile okunur; hareket azaltmada animasyonsuz |
| Düşeş | 6-6 | Damga, mutlu maskot, fanfar, skor | – | Damga dekoratif, duyuruda “Düşeş!” |
| Tavla çağrısı | “hepyek”… yazmak | Zar o gelir, “hileli zar” notu | – | Yazı kutusundayken çalışmaz |

### Dolap
| Öğe | Davranış |
|---|---|
| Arama | Türkçe harf duyarsız, kelime kelime; eşleşme sarı kalemle; Enter ilk sonuca gider; `/` kısayolu |
| Süzgeçler | Kişi, süre, ağırlık, tür, yalnızca dolapta, yalnızca ayraçlılar; hepsi adres çubuğunda |
| Etkin süzgeçler | Her biri tek dokunuşla kalkan çip; “Hepsini kaldır” |
| Boş raf | Şaşkın maskot, neden boş olduğu ve hangi süzgeç kalkarsa kaç oyun açılacağı |
| Kural kartı | `?oyun=` ile açılır, geri tuşu kapatır, odak kutuya döner; bağlantıyı kopyala; aynı raftan oyunlar |
| Ayraç | Kutunun sağında; basılı hâl kırmızı dolgu; `aria-pressed` |

### Takvim
Tur sayacı (oynanan siyah, iptal taralı, ertelenen mavi kesik, bugün kırmızı; piyon sıradakinin üstünde), sıradaki ve oynanan listeler, tur kartı (`?etkinlik=`, ← → ile gezinti), `.ics` ve Google Takvim, dönemin hepsi tek dosya.

### Katıl
Form: blur'da doğrulama, hata varsa yazdıkça düzelir; gönderimde hata özeti odak alır ve alanlara bağlantı verir; e-posta yazım önerisi; karakter sayacı; yükleniyor durumu; başarı (prototip olduğunu söyler) ve hata (“Bağlantı koptu”, yazılanlar korunur) sonuçları. Errata akordeonu, iletişim boşlukları.

### Her sayfada
Skor kâğıdı (S), yardım kartı (?), ses (M), 1–4 sayfalar, Esc panelleri kapatır, kenar notları, kayıp parça, iki adımlı “veriyi sil” onayı. Kısayollar yazı yazarken çalışmaz; harf kısayolları yalnızca “taze” tuşta (önceki tuştan 700 ms sonra) çalışır ki tavla çağrısı yazarken sayfa değişmesin.

## Hareket
- Süreler: 120 / 220 / 360 ms; yaylı eğri yalnızca nesnelerde (taş, kart, maskot).
- Zar: 1150 ms, üç sekme, sekmelerde ses ve titreşim.
- `prefers-reduced-motion: reduce` → animasyonlar kapanır, zarlar doğrudan yerine konur, sayfa geçişi yok.
