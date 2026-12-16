# Düşeş · Işık Üniversitesi Oyun Kulübü

**Kararsız oyun masaları için iki zarla oyun seçen, kural kitabı gibi okunan bir oyun kulübü sitesi.**

- Canlı site: https://keremkilic5-eng.github.io/proje/
- Depo: https://github.com/keremkilic5-eng/proje
- Ders: YÖBİ2213 Web Tasarımı ve Programlama, final projesi
- Hazırlayan: keremkilic5-eng

![Düşeş paylaşım kartı: büyük DÜŞEŞ yazısı, yeşil çuha üstünde iki altı gelmiş zar ve maskot Zarif](resimler/paylasim.jpg)

> Kulüp adı (“Düşeş”) tasarım sırasında önerilen addır. Etkinlik ve oyun kayıtları örnek veridir; sitede “Örnek veri” damgasıyla gösterilir. Bu site Işık Üniversitesinin resmi sitesi değildir.

---

## Fikir

Oyun kulüplerinde en uzun süren oyun çoğu zaman masaya hiç gelmez: “Ne oynasak?” tartışması. Yeni gelen biri için ikinci soru da hazırdır: “Ne zaman, nerede toplanıyorsunuz?”

Düşeş bu iki soruyu cevaplayan bir kural kitabı gibi tasarlandı:

- **Bölüm numaraları zar yüzleri** (1 Masa, 2 Dolap, 3 Takvim, 4 Katıl), kenar notları, bir **errata** sayfası ve bir **kurulum** diyagramı var.
- Ad tavladan geliyor: **düşeş**, iki zarın da altı gelmesi. Otuz altıda bir ihtimal; sitede de bir ödül anı.
- Hedef kitle: kulübe hiç gelmemiş öğrenci (tek ekranda “sıradaki masa ne zaman”) ve düzenli üye (dolap, takvim, hızlı karar).

Ana sayfa **yaşayan bir sayfa**: takvime bakıp kendini dört durumdan birine çevirir. Bu akşam masa varsa saat kocaman ve kırmızı yazar, sayaç geri sayar; hafta içinde varsa sıradaki masayı gösterir; sınav döneminde “Masa sakin” der ve maskot uyur; takvim boşsa uydurma tarih göstermez.

## İmza etkileşimi: “Ne oynasak?” zar masası

1. **Masayı kur.** Kaç kişi olduğunuzu piyonlara dokunarak ya da +/− ile seçin (her piyon bir oyuncu), vaktinizi ve “kafaların ne durumda” olduğunu okey taşı gibi düğmelerden seçin.
2. **Deste incelir.** Her seçimde uyan oyun sayısı değişir; kart alanındaki deste o kadar kalın olur ve sayaç yazar. Hiç oyun kalmazsa site neyi gevşetirseniz kaç oyun açılacağını söyler.
3. **Zarı at.** Dört yolu var: düğme, <kbd>Z</kbd> tuşu, zarları tutup yeşil çuhaya **fırlatmak** (Pointer Events) ya da telefonda **sallamak** (DeviceMotion; açıkça açılan bir anahtarla).
4. **Kart açılır.** İki zarın 36 sonucu, uyan oyunlara eşlenir: `((zar1 − 1) × 6 + (zar2 − 1)) mod uyan oyun sayısı`. Yani seçim açıklanabilir: aynı zarlar aynı masada aynı oyunu seçer. Kart desteden dönerek düşer.
5. **Düşeş anı.** 6-6 gelirse çuhaya kırmızı bir **DÜŞEŞ** damgası vurulur, maskot kollarını kaldırır, ses açıksa kısa bir fanfar çalar ve skor kâğıdına işlenir. Hepyek (1-1) ve aynı oyunun üst üste gelmesi kuru bir notla karşılanır.

Erişilebilirlik: zar sonucu ekran okuyucuya tek cümleyle duyurulur; hareket azaltma tercihinde zarlar yuvarlanmadan yerine konur; sürükleme isteğe bağlıdır, her şey düğme ve klavyeyle yapılabilir; zarlar kriptografik rastgele sayıyla ve eşit olasılıkla atılır.

### Diğer etkileşimler

| Etkileşim | Nerede | Ne yapar |
|---|---|---|
| Yaşayan durum kartı | Ana sayfa | BU_AKSAM / BU_HAFTA / SAKIN / VERI_YOK; geri sayım; `?durum=` ve `?simdi=` ile sunumda denenebilir |
| Skor kâğıdı | Her sayfa, <kbd>S</kbd> | Siteyi keşfettikçe dolan 8 görev (ilk zar, düşeş, ayraç, takvim, kenar notu, kayıp parça…) ve bir gizli görev |
| Oyuncu yardım kartı | <kbd>?</kbd> | Kısayollar, ana sayfa durumlarının test bağlantıları, verileri silme düğmesi |
| Tavla çağrıları | Klavye | “hepyek”, “dubara”, “düşeş”, “şeşbeş” yazınca zar o gelir; hile olarak işaretlenir |
| Kenar notları | Masa kuralları | Altı çizili terimler kitabın kenarına not açar |
| Kayıp parça | Her sayfanın dibi | Altbilgide saklı sarı bir piyon; bulunca kutusuna uçar |
| Dolap süzgeçleri | Dolap | Türkçe harf duyarsız arama (“sehir” → “Şehir”), kişi/süre/ağırlık/tür, ayraçlar; bütün durum adres çubuğunda, bağlantı paylaşılabilir |
| Kural kartı | Dolap | `?oyun=` ile açılır, geri tuşu kapatır, odak kutuya döner |
| Tur sayacı | Takvim | Her buluşma bir tur; piyon sıradakinin üstünde bekler; kartta ← → ile turlar arası gezinti |
| Takvime ekle | Takvim, ana sayfa | `.ics` dosyası (UTC, hatırlatmalı) ya da Google Takvim; dönemin hepsi tek dosya |
| Haber listesi formu | Katıl | Alan alan doğrulama, Türkçe mesajlar, hata özeti, e-posta yazım önerisi (gmial → gmail), dürüst prototip sonucu, hata durumunu deneme düğmesi |
| Ses | <kbd>M</kbd> | Zar, kart, taş ve kalem sesleri Web Audio ile üretilir; kapalı başlar, tercih hatırlanır |
| 404 | Her yanlış adres | “Kayıp parça no. 404”: şaşkın maskot ve dönüş yolları |

## Görsel dil

**Tarz cümlesi (bütün görseller için):** Kâğıt üstüne mürekkeple çizilmiş, kalın konturlu, düz renkli bir kural kitabı çizimi; yalnızca dokunulabilen oyun nesneleri gölge atar.

Bu cümle arayüzün de kuralı: **kâğıt düzdür, oyun nesnesi gölge atar.** Gölge yalnızca dokunulabilen şeylerde (düğme, taş, kutu, zar) var; düz metin ve bilgi kutuları gölgesiz. Gölge, “buna dokunabilirsin” işaretidir.

| Rol | Renk | Kullanım |
|---|---|---|
| Kâğıt | `#F2EBDD` | Zemin |
| Mürekkep | `#1A1714` | Metin, kontur (kâğıtta kontrast 15.05:1) |
| Kırmızı | `#B3261E` | Eylem, bugün, damgalar (5.51:1) |
| Mavi | `#1F4A94` | Çapraz bağlantılar, bilgi (7.18:1) |
| Sarı | `#E7A51C` | Vurgu kalemi, arama eşleşmesi (üstünde mürekkep 8.33:1) |
| Çuha yeşili | `#1E5440` | Yalnızca zar tepsisi |

Üç ana renk (kırmızı, mavi, sarı) okey taşlarından geliyor; çuha yeşili yalnızca oyun masasında.

**Yazı:** Archivo değişken yazı tipi: başlıklarda dar ve siyah (genişlik 62, ağırlık 900), metinde normal genişlik. Caveat: kenara kurşun kalemle düşülmüş notlar. Anybody de denendi; Türkçe “ı/i” testinde elendi.

**Maskot:** Zarif, alt köşesi kırık fildişi bir zar. Dört hâli var: normal (göz kırpar), mutlu (düşeşte kollarını kaldırır), uykulu (sakin dönem), şaşkın (boş durumlar ve 404).

**Kendi görsellerimiz** (`resimler/`, hepsi yapay zekâ ile kod olarak üretildi: SVG ve canvas):

| Dosya | Ne |
|---|---|
| `logo-zarlar.svg` | İki zar, düşeş |
| `favicon.svg` | Zarif'in küçük hâli |
| `maskot.svg`, `maskot-saskin.svg` | Maskot |
| `kurulum.svg` | Yukarıdan oyun masası, numaralı kurulum işaretleri |
| `dolap.svg` | Kapakları açık oyun dolabı |
| `paylasim.jpg` | 1200 × 630 paylaşım kartı (yaklaşık 100 KB) |
| `apple-touch-icon.png` | 180 × 180 ana ekran simgesi |

Stok fotoğraf, internetten görsel, gerçek yüz, marka ya da logo yok. Simgeler (piyon, kum saati, ayraç…) de kendi çizimimiz; hazır simge kütüphanesi kullanılmadı.

## Teknolojiler ve kütüphaneler

- **HTML, CSS, JavaScript.** Derleme adımı yok; dosyalar olduğu gibi yayınlanır.
- **Kütüphane: 0 / 3.** Her şey tarayıcının kendi araçlarıyla yapıldı:
  Web Animations API (zar zıplaması, kart dönüşü), Pointer Events (zarı fırlatma), DeviceMotion (sallama), Web Audio (sesler), Vibration, Clipboard, View Transitions (sayfalar arası geçiş), `<dialog>` (paneller), History API (süzgeç durumu adres çubuğunda), Intl (`DateTimeFormat` ile İstanbul saati, `RelativeTimeFormat` ile “öbür gün”, `Collator` ile Türkçe sıralama), `crypto.getRandomValues` (adil zar), localStorage (ayraçlar, skor, ses tercihi).

```
proje/
├── index.html        Masa: durum kartı, zar masası, sıradaki turlar, seçki, masa kuralları
├── dolap.html        Oyun arşivi, süzgeçler, kural kartı
├── takvim.html       Tur sayacı, sıradaki ve oynanan turlar, takvime ekleme
├── katil.html        Kurulum, haber listesi formu, errata, iletişim
├── 404.html          Kayıp parça (mutlak /proje/ yolları)
├── css/              sistem.css (tasarım dizgesi), sayfalar.css (sayfa düzenleri)
├── js/               cekirdek.js, bilesenler.js, masa.js, dolap.js, takvim.js, katil.js
├── veri/             kulup.js, oyunlar.js, etkinlikler.js (kulüp bilgisi buradan değişir)
├── resimler/         kendi görsellerimiz
├── docs/             süreç belgeleri
└── sketches/         geliştirme sayfaları (yazı testi, 390 px testi, görsel üretici)
```

**Çalıştırma:** `index.html` dosyasını tarayıcıda açmak yeter. Bir yerel sunucuyla (`python -m http.server` gibi) açmak 404 sayfasını da dener.

**Yayın (GitHub Pages):**
1. GitHub'da `proje` adlı herkese açık bir depo aç.
2. Bu klasördeki dosyaları deponun köküne yükle (`index.html` en üstte olmalı).
3. Settings → Pages → Source: “Deploy from a branch”, Branch: `main`, klasör: `/ (root)`.
4. Bir iki dakika sonra site `https://<kullanıcı-adı>.github.io/proje/` adresinde açılır. Gizli sekmede açılıp açılmadığını dene.

**Kulüp bilgisi gelince:** `veri/kulup.js` (ad, yer, ritim, e-posta, üyelik), `veri/oyunlar.js` ve `veri/etkinlikler.js` değişir; kayıtlardaki `demo: true` kaldırılınca damgalar kendiliğinden kaybolur. Doldurulacak sorular `HAM_MADDE.md` dosyasında.

## Yapay zekâ ile nasıl çalıştım

Bu projeyi yapay zekâ ile, Claude Code (Anthropic) kullanarak yaptım.

1. **Bağlam.** Yapay zekâya proje brifini (`BRIEF.md`) ve ders sitesindeki haftaları okuttum; final için gereken maddeleri (9. hafta görsel dil ve maskot, 11. hafta kalite kontrolü, 12. hafta teslim listesi) çıkardı.
2. **Kararlar.** Yaratıcı kararları ona bıraktım: kulüp adı, kural kitabı konsepti, zar masası, renkler. Her kararın gerekçesi `docs/PROJECT_LOG.md` içinde.
3. **Önce dene, sonra karar ver.** Yazı tipleri Türkçe bir test cümlesiyle tarayıcıda karşılaştırıldı; renk çiftlerinin kontrastı tarayıcıda hesaplandı (hepsi en az 4.5:1).
4. **Kod ve görsel.** Sayfalar, betikler ve bütün görseller (SVG çizimler, canvas ile üretilen paylaşım kartı) yapay zekâyla yazıldı.
5. **Test.** Her adımdan sonra site Chrome'da açıldı: masaüstü, 390 px telefon genişliği, klavyeyle gezinti, konsol hataları. Bulunan hatalar `docs/QA_REPORT.md` içinde.
6. **Sınır.** Yapay zekâ kulübü tanımıyor. Kulübün gerçek bilgileri (yer, gün, oyun dolabı, iç şakalar) uydurulmadı; boş alanlar kesik çizgili kutuyla, örnek kayıtlar damgayla gösterildi.

## Zorluklar ve öğrendiklerim

- **Türkçe büyük harf.** `text-transform: uppercase` sayfanın dili `tr` olduğunda “i”yi doğru biçimde “İ” yapıyor. İlk seçilen yazı tipi (Anybody) küçük ı/i harflerini yanlış çizdiği için elendi.
- **Mobil menü başlığa yapıştı.** Üst bardaki `backdrop-filter`, içindeki `position: fixed` menünün kapsayıcısı oluyor; alttaki ıstaka menüsü ekranın dibine değil başlığa yapıştı. Mobilde bulanıklığı kapatınca düzeldi.
- **Canvas yazı genişliği.** Paylaşım kartında `ctx.font` her atandığında `fontStretch` sıfırlanıyordu; dar başlık geniş çıktı. Genişliği font satırının içine yazınca düzeldi.
- **Konsoldaki görünmez hata.** Tarayıcı sayfa geçişini atladığında yakalanmamış bir hata bırakıyordu. Betikler ertelemeli yüklendiği için geç kalıyorlardı; `<head>` içine küçük bir satır koymak gerekti.
- **Saat dilimi.** “Bu akşam” hesabı ziyaretçinin bilgisayar saatine değil İstanbul saatine göre yapılıyor (`Intl`); takvim dosyası ise UTC yazıyor ki her telefonda doğru saate düşsün.
- **Adil zar.** `Math.random()` yerine kriptografik üretici; 6'ya tam bölünmeyen aralık atılarak her yüzün olasılığı eşit tutuldu.
- **Uydurmamak.** En zor tasarım kararı boş bırakmaktı: kulübün yeri ve iletişim bilgisi gelene kadar site tahmin yürütmüyor.

## Kaynaklar ve lisanslar

- **Yazı tipleri:** [Archivo](https://fonts.google.com/specimen/Archivo) (Omnibus-Type) ve [Caveat](https://fonts.google.com/specimen/Caveat) (Impallari Type), ikisi de SIL Open Font License 1.1; Google Fonts üzerinden.
- **Simgeler ve görseller:** Kendi çizimimiz (yapay zekâ ile kod olarak üretildi). Hazır simge ya da görsel kullanılmadı.
- **Sesler:** Ses dosyası yok; tarayıcıda Web Audio ile anlık üretiliyor.
- **Brif:** `BRIEF.md` (oyun kulübü yaratıcı brifi). **Ders:** web.meozkan.com, YÖBİ2213.
- **Oyunlar:** Dolaptaki oyunlar halk oyunları ve geleneksel oyunlardır; kısa açıklamalar bu proje için yazıldı.

## Sergi için

- **Tek cümle:** Kararsız oyun masaları için iki zarla oyun seçen, kural kitabı gibi okunan bir oyun kulübü sitesi.
- **Ziyaretçi sorusu:** Zar gerçekten rastgele mi, yoksa site hep aynı oyunu mu seçiyor?
- **Kısa cevap:** Rastgele: zarlar tarayıcının kriptografik üreticisiyle atılıyor ve 36 sonucun her biri uyan oyunlardan birine eşleniyor. Klavyeden “düşeş” yazarsan zar hileli gelir; skor kâğıdı onu da hile diye yazar.
