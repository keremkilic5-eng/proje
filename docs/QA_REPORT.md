# QA_REPORT · Kalite kontrolü

Ortam: Windows 11, Chrome (masaüstü), yerel sunucu `localhost:8765`. Telefon görünümü 390 px genişlikte iframe içinde denendi.

## Otomatik kontroller (17 Aralık 2026)
| Kontrol | Masa | Dolap | Takvim | Katıl | 404 |
|---|---|---|---|---|---|
| Tek `h1` | ✓ | ✓ | ✓ | ✓ | ✓ |
| `lang="tr"` | ✓ | ✓ | ✓ | ✓ | ✓ |
| Açıklama 150 karakter altı | 105 | 100 | 93 | 112 | ✓ |
| Alt metni olmayan görsel | 0 | 0 | 0 | 0 | 0 |
| Genişlik ve yükseklik yazılı görseller | ✓ | ✓ | ✓ | ✓ | ✓ |
| Yinelenen `id` | 0 | 0 | 0 | 0 | 0 |
| 44 px altı düğme | 0 | 0 | 0 | 0 | 0 |
| Kırık görsel | 0 | 0 | 0 | 0 | 0 |
| Konsol hatası | 0 | 0 | 0 | 0 | 0 |

Sitenin 24 dosyasının hepsi sunucudan 200 döndü. Gövde metni 17 px; yalnızca etiketler ve dipnotlar daha küçük. Bütün metin renk çiftleri en az 4.5:1 (bkz. `DESIGN_SYSTEM.md`). Paylaşım kartı 1200 × 630, yaklaşık 100 KB.

## Elle test senaryoları
| # | Senaryo | Beklenen | Sonuç |
|---|---|---|---|
| 1 | Masada “Zarı at” | Zarlar yuvarlanır, kart desteden düşer, skor 1 artar, bildirim çıkar | ✓ |
| 2 | Sayfaya tıklayıp “düşeş” yazmak | 6-6 gelir, DÜŞEŞ damgası, mutlu maskot, gizli görev işlenir | ✓ |
| 3 | `?simdi=2026-12-18T19:00` | Durum kartı “Bu akşam”, geri sayım “Masa kurulu. Bitiş: 22.00.”, test şeridi | ✓ |
| 4 | Dolapta `/` tuşu | Arama kutusu odak alır | ✓ (sayfa odaktayken) |
| 5 | Masadan “Hepsini dolapta gör” | Dolap `?kisi=4&sure=60` ile açılır, 10 oyun, iki çip | ✓ |
| 6 | Kutuya dokunup Esc | Kural kartı `?oyun=` ile açılır; Esc kapatır, adres temizlenir, odak kutuya döner | ✓ |
| 7 | Formu boş gönder | Hata özeti odak alır, iki hata, alanlar kırmızı | ✓ |
| 8 | E-postaya `ali@gmial.com` | “gmail.com mi demek istedin?” önerisi | ✓ |
| 9 | `/proje/olmayan/bir/sayfa` | 404 sayfası, stiller ve görseller yüklü, kısayollar kökü buluyor | ✓ |
| 10 | 390 px | Alt ıstaka menü, yapışkan zar düğmesi, tek sütun | ✓ (düzeltmeden sonra) |
| 11 | Skor kâğıdı ve yardım kartı | Panel açılır, Esc ve perde tıklaması kapatır | ✓ |
| 12 | Tur sayacı | Piyon sıradaki turun üstünde, iptal ve ertelenen ayrı işaretli | ✓ (düzeltmeden sonra) |
| 13 | Formu doğru doldurup gönder | Düğme “yükleniyor”, 1 sn sonra “Deftere yazıldı, postaya verilmedi.”, defter satırı, odak sonuçta | ✓ |
| 14 | “Gönderim hatasını dene”, sonra gönder | “Bağlantı koptu, form gitmedi.”; yazılanlar yerinde; “Tekrar dene” başarılı; hata düğmesi kendiliğinden kalkar | ✓ |
| 15 | Tur kartında → ve ← | Sonraki tur `okey-final`, iki kez geri `persembe-masasi-10-aralik`; Esc kapatır, adres temizlenir | ✓ |
| 16 | 390 px Takvim ve Katıl | Yatay taşma yok (kaydırma genişliği = ekran), alt menü yerinde | ✓ |
| 17 | Büyük harfli damgalar | Türkçe noktalı İ: “PROTOTİP”, “BEKLENİYOR” | ✓ |

## Bulunan sorunlar
| Ne | Nerede | Önem | Çözüm | Doğrulandı |
|---|---|---|---|---|
| Alt menü ekranın dibine değil başlığa yapışıyor | 390 px, bütün sayfalar | Yüksek | Başlıktaki `backdrop-filter` sabit konumun kapsayıcısı oluyordu; mobilde kapatıldı | ✓ |
| Sayfa geçişinde konsola yakalanmamış hata | Bütün sayfalar | Orta | `<head>` içinde erken `pagereveal`/`pageswap` yakalayıcısı | ✓ |
| Maskot taş düğmenin üstüne biniyor | Zar masası | Orta | Oyun alanına üst boşluk; maskot kart alanının kenarına taşındı | ✓ |
| Kırmızı düğmede Z tuşu görünmüyor | Zar düğmesi | Düşük | `kbd` zemini şeffaf, renk düğmeden | ✓ |
| “10oyun” bitişik | Uyan sayacı | Düşük | El yazısı rakama iç boşluk | ✓ |
| Örnek damgası kart metninin üstünde | Sonuç kartı | Düşük | Damga kartın kenarına taşındı | ✓ |
| Deste sonuç kartının üstünde | Kart alanı | Düşük | Desteye `z-index: 1` | ✓ |
| Klavyeyle çağrıda sayfa bölüm başına zıplıyor | Zar masası | Orta | Tepsi ekranda değilse yalnızca tepsi ortalanıyor | ✓ |
| Ayraç düğmesi ayrı satıra düşüyor | Dolap kutuları | Orta | Kutu ızgarasına dördüncü sütun | ✓ |
| Her satırda tekrar eden “Örnek” damgası | Dolap, takvim | Düşük | Damga liste başlığına taşındı | ✓ |
| Piyon tur sayacında kesiliyor | Takvim | Düşük | Kaydırma alanına üst boşluk | ✓ |
| “7–20” iki satıra bölünüyor, “en iyisi 10,11,12” | Kural kartı, oyuncu kutusu | Düşük | Dizi “10–12 kişi” olarak alt satırda | ✓ |
| Altbilgideki dev “DÜŞEŞ”in Ş çengelleri kesik (“DÜSES” okunuyor) | Altbilgi, bütün sayfalar | Orta | Yazıya çengel kadar alt boşluk | ✓ |
| Defter satırı sütunları kayık (boşlukla hizalama, eş aralıklı olmayan yazı) | Katıl, başarı sonucu | Düşük | `<pre>` yerine iki sütunlu `<dl>` | ✓ |
| Damgalar telefonda satır boyu uzuyor | 390 px, bölüm başlıkları | Düşük | Tek sütunlu ızgarada `justify-self: start` | ✓ |
| Geliştirme sayfasında sayfa geçişi hatası | `sketches/mobil.html` (yalnızca geliştirme) | Düşük | Erken yakalayıcı eklendi; iframe kaynakları ilk yüklemeden önce veriliyor. Hata ikiden bire indi; bu sayfadan çıkarken tek bir konsol uyarısı hâlâ düşebiliyor. Sitenin beş sayfasında hata yok | Kısmen |
| Paylaşım kartında dar başlık geniş çıkıyor | `sketches/paylasim.html` | Orta | `fontStretch` font satırına yazıldı; genişlik ölçülüp sığdırıldı | ✓ |

## Denenemeyenler (dürüst not)
- **Hareket azaltma** işletim sistemi ayarıyla canlı denenmedi; kod yolu incelendi (`D.azHareket()` her animasyonda kontrol ediliyor, CSS'te genel kapatma var).
- **iPhone:** `.ics` dosyasının doğrudan açılması ve hareket sensörü izni gerçek cihazda denenmedi.
- **Ekran okuyucu** ile tam tur yapılmadı; duyurular `aria-live`, paneller native `<dialog>`.
- **Lighthouse** çalıştırılmadı.
