# PROJE.md · Düşeş planı

Beş adımlık plan. Her adımın sonunda site tarayıcıda açılıp denendi.

## 1. Fikir: kimin hangi sorusunu çözüyoruz?

- **Kim:** Işık Üniversitesinde oyun kulübünü merak eden öğrenci ve kulübün düzenli üyesi.
- **Sorular:** “Sıradaki masa ne zaman, nerede?” ve masaya oturunca “Ne oynasak?”
- **Konsept:** Site bir kural kitabı. Bölümler zar yüzleriyle numaralı; kenar notları, errata, kurulum diyagramı.
- **Ad:** Düşeş (tavlada 6-6). Önerilen ad; tek bir veri dosyasından değişir.

## 2. İmza etkileşim: zar masası

- Kişi sayısı (piyonlar), vakit ve ağırlık seçilir; uyan oyun sayısı deste olarak görünür.
- Zar dört yoldan atılır: düğme, Z tuşu, sürükleyip fırlatma, telefonu sallama.
- İki zarın 36 sonucu uyan oyunlara eşlenir; kart desteden dönerek düşer. 6-6 gelirse düşeş damgası.
- Boş sonuçta site neyi gevşetince kaç oyun açılacağını söyler.

## 3. Sayfalar ve içerik

| Bölüm | Sayfa | İçerik |
|---|---|---|
| 1 | Masa (`index.html`) | Yaşayan durum kartı, zar masası, sıradaki turlar, haftanın seçkisi, masa kuralları, kurulum özeti |
| 2 | Dolap (`dolap.html`) | 20 oyun, arama ve süzgeçler, kural kartı, ayraçlar |
| 3 | Takvim (`takvim.html`) | Tur sayacı, sıradaki ve oynanan turlar, takvime ekleme |
| 4 | Katıl (`katil.html`) | Kurulum, haber listesi formu, errata, iletişim |
| – | `404.html` | Kayıp parça |

Bütün kayıtlar `veri/` klasöründe; örnek olanlar `demo: true` ile damgalı.

## 4. Görsel dil

- Tarz cümlesi: kâğıt üstüne mürekkeple çizilmiş, kalın konturlu, düz renkli kural kitabı çizimi; yalnızca dokunulabilen oyun nesneleri gölge atar.
- Üç ana renk okey taşlarından: kırmızı `#B3261E`, mavi `#1F4A94`, sarı `#E7A51C`; mürekkep `#1A1714`, kâğıt `#F2EBDD`, zar tepsisi için çuha `#1E5440`.
- Yazı: Archivo (dar ve kalın başlık, normal metin), Caveat (kalem notu).
- Maskot: Zarif, köşesi kırık zar; dört hâl.
- En az beş kendi görselimiz: logo, favicon, maskot (2), kurulum diyagramı, dolap çizimi, paylaşım kartı, ana ekran simgesi.

## 5. Kalite ve yayın

- 390 px telefon genişliğinde kontrol, metin en az 16 px, dokunma hedefleri en az 44 px.
- Tek `h1`, `lang="tr"`, alt metinler, kontrast en az 4.5:1, klavyeyle gezinti, hareket azaltma.
- Paylaşım kartı (Open Graph, 1200 × 630, 300 KB altı), favicon, 404 sayfası.
- GitHub Pages: depo adı `proje`; bağlantı gizli sekmede denenir.
- README raporu ders şablonundaki başlıklarla; sergiye proje adı, bağlantı, tek cümle ve ziyaretçi sorusu.
