# AGENTS.md · Bu projede çalışan yapay zekâ için kurallar

## Proje
Düşeş: Işık Üniversitesi oyun kulübü için bir prototip site. Kural kitabı gibi okunur; imza etkileşimi “Ne oynasak?” zar masası. Ayrıntılar: `README.md`, `PROJE.md`, `BRIEF.md`, `docs/`.

## Tarz
- Tarz cümlesi: kâğıt üstüne mürekkeple çizilmiş, kalın konturlu, düz renkli kural kitabı çizimi; yalnızca dokunulabilen oyun nesneleri gölge atar.
- Ses: kısa cümleler, kuru ve zeki mizah, kural kitabı netliği. Ünlem az.
- Saat biçimi “18.30” (nokta). Tarih biçimi “Cuma, 18 Aralık”.
- TDK yazımı: kurum adlarına kesme işareti yok (“Işık Üniversitesinin”); sayılara ve özel adlara var (“22.00’de”, “Vampir Köylü’de”).

## Renkler
| Ad | Hex | Rol |
|---|---|---|
| kagit | `#F2EBDD` | zemin |
| kagit-koyu | `#E6DCC8` | ikinci zemin |
| kagit-acik | `#FAF6EE` | kart zemini |
| murekkep | `#1A1714` | metin, kontur |
| murekkep-2 | `#574F45` | ikincil metin |
| kirmizi | `#B3261E` | eylem, bugün, damga |
| kirmizi-koyu | `#8F1D16` | basılı kırmızı |
| mavi | `#1F4A94` | çapraz bağlantı, bilgi |
| sari | `#E7A51C` | vurgu, arama eşleşmesi |
| cuha | `#1E5440` | yalnızca zar tepsisi |

Yeni renk ekleme. Metin kontrastı en az 4.5:1.

## Yazı tipleri
- Archivo (değişken; genişlik 62–100, ağırlık 400–900): başlıklar dar ve 900, metin normal genişlik.
- Caveat 600: yalnızca kalem notları (geri sayım, deste sayısı, kenar yazıları).

## Teknolojiler
- HTML, CSS, vanilla JavaScript; derleme adımı yok, betikler `defer` ile ve `window.DUSES` ad alanında.
- Kütüphane yok. Gerekirse en fazla üç ve README'ye gerekçesiyle yazılır.
- Veri `veri/` içinde; görünüm `js/bilesenler.js` içinde.

## Yasaklar
- Stok fotoğraf, internetten görsel, gerçek yüz, marka ya da logo kullanma. Emoji ve hazır simge kullanma.
- Kulüp hakkında bilgi uydurma: yer, gün, e-posta, sosyal medya, üye sözü. Bilinmeyen alan `.bosluk` ile boş gösterilir; örnek kayıt `demo: true` taşır ve damgalanır.
- `alert()`, `confirm()`, `prompt()` kullanma; onay iki adımlı ve sayfa içinde.
- Yalnızca renge dayanan bilgi verme; her durumun bir de yazısı ya da simgesi olsun.
- Kişisel veriyi saklama ya da gönderme; form prototiptir ve bunu açıkça söyler.

## Her değişiklikte
1. Siteyi tarayıcıda aç: masaüstü ve 390 px; konsolda hata olmasın.
2. Klavyeyle dene: odak görünür mü, Esc panelleri kapatıyor mu?
3. Hareket azaltma açıkken de çalışıyor mu?
4. `docs/STATE.md` ve `docs/PROJECT_LOG.md` dosyalarını güncelle; bulunan sorunları `docs/QA_REPORT.md` dosyasına yaz.
