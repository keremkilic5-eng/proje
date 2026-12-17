# PROJE.md — Oyun Kulübü Sitesi

Ajan: Önce `AGENTS.md` dosyasını oku. Yapım planındaki adımları sırayla, her seferinde yalnızca bir tane yap.

## Fikir

Işık Üniversitesi oyun kulübünün sitesi, oyun hamurundan yapılmış küçük bir retro uzay evreninde açılan kısa bir film gibi çalışır. Ziyaretçi kaydırdıkça kulübün dünyasının ışıkları yanar, kulübü tanır, Bug Avı'nı oynar ve kulübe katılır.

## Kimin için

Kulübe katılmayı düşünen Işık Üniversitesi öğrencileri ve kulübün etkinliklerini merak edenler.

## His

Gece, sıcak, oyuncu, el yapımı. Karanlık bir sinema salonunda oyuncak bir evrenin ışıklarının yanması.

## İmza etkileşimi

**Bug Avı:** Oyun hamurundan bir böcek 30 saniye boyunca ekranda rastgele yerlere atlar; ziyaretçi tıkladıkça puan toplar, süre bitince puanı ve en iyi puanı görür. Bilgisayar tarihindeki ilk "bug"ın gerçek bir güve olmasına (1947, Harvard Mark II) selam verir.

**Oyun salonu:** Bug Avı'ndan sağa kaydırınca iki böcek oyunu daha gelir:
- **Böcek İstilası:** Uğur böceği alttan kendiliğinden ateş eder; arı, böcek, sinek ve karınca sürüsü yana kayıp aşağı iner. Telefonda uğur böceği başparmakla tutulup kaydırılır, bilgisayarda fareyi kendiliğinden izler. Tepeden arada bir 1947'nin güvesi geçer.
- **Ateşböceği:** Ateşböceği kanat çırparak sarkan kabloların ve zar kulelerinin arasından geçer.

## Bölümler

1. **Açılış (film):** Tam ekran, kaydırdıkça ileri-geri oynayan açılış videosu. Üzerinde sırayla üç kısa yazı belirip kaybolur: kulübün adı, tanıtım cümlesi ve sona doğru kısa bir kapanış cümlesi. Altta "Filmi geç" düğmesi.
2. **Kulüp:** Çok büyük bir başlık, en fazla iki cümle, yanında Tıkır.
3. **Oyun geceleri:** Ekrana sabitlenen bölümde üç sahne sırayla değişir (kart-1, kart-2, kart-3). Her sahnede büyük görsel, kısa başlık, tek cümle. Yandaki noktalar tıklanınca o sahneye gidilir.
4. **Takvim:** Ay görünümü; türlerin biçimleri (turnuva kare, masa oyunu daire, game jam üçgen) hem lejant hem süzgeç; bir güne basınca o günün buluşması listede vurgulanır; "Takvimime ekle" (.ics dosyası). Program kullanıcının onayıyla planlandı; sayfada "Program kesinleşmedi" notuyla işaretli, yerlerin ayrıca duyurulacağı yazılı.
5. **Oyun salonu:** Gece görselinin önünde, yatay kaydırılan üç oyun makinesi: Bug Avı, Böcek İstilası, Ateşböceği. Sıradaki makinenin kenarı görünür.
6. **Katıl:** KATIL harfleri hamur gibi düşer, sürüklenip fırlatılabilir; altında sıradaki buluşma ("kesinleşmedi" sözüyle) ve "Takvimime ekle". İletişim bağlantıları bilgi gelince eklenecek.
7. **Alt bilgi:** Kulübün adı, Işık Üniversitesi ve "Bu sitedeki görseller yapay zekâ ile üretildi." notu.

## Diğer etkileşimler

- Üstte 4 px sarı ilerleme çubuğu; sağ altta küçük Tıkır kaydırdıkça hafifçe sallanır, sayfanın sonunda bir kez zıplar. Filmde ve kulüp bölümünde büyük Tıkır sahnede olduğu için, takvim ve oyun salonunda da düğmeleri örtmesin diye aşağı çekilir.
- Tıkır her tıklamaya küçük bir tepki verir ("Tık.", "Tık tık."); üçüncü tıklamada bir tur döner ve kısa bir mesaj üç saniye görünür.
- Site tarzında, Tıkır'lı bir 404 sayfası.
- Sabit, sade menü: Kulüp, Oyun geceleri, Takvim, Oyunlar, Katıl. Menüden bölümlere yumuşak geçiş; ekrandaki bölümün bağlantısının altında sarı çizgi.
- Oyunlarda varsayılanı kapalı bir ses düğmesi; oyunlar ekrandan çıkınca, başka oyuna ya da sekmeye geçince duraklar.

## Görsel dil

- Tarz: Sinematik / 3D. Siyah zemin, kırık beyaz yazı, dev başlıklar, az metin.
- Görsel stili (her görsel promptunun sonundaki stil cümlesi): **"Oyun hamurundan stop motion sahne; parmak izi dokusu, canlı kırmızı, sarı, mavi, düz stüdyo ışığı."**
- Konu: oyun hamurundan retro bilim kurgu oyun evreni.
- Renkler ve yazı tipleri: `AGENTS.md` içinde.

## Üretilecek görseller

Görseller Google Flow'da (Image modu) üretilir; promptlar `PROMPTLAR.md` içinde. Hepsi `resimler/` ve `videolar/` klasörlerine şu adlarla kaydedilir:

| Dosya | Oran | Sitedeki işlevi ve yeri |
|---|---|---|
| `resimler/maskot` | 1:1 | Tıkır: Kulüp bölümü, sağ alt köşe, 404 sayfası, favicon |
| `resimler/kapak` | 16:9 | Açılış videosunun ilk karesi ve posteri; hareket azaltmada açılış görseli; paylaşım kartının kaynağı |
| `resimler/kapak-gece` | 16:9 | Bug Avı bölümünün arka planı |
| `resimler/kart-1` | 1:1 | Oyun geceleri, sahne 1: turnuva |
| `resimler/kart-2` | 1:1 | Oyun geceleri, sahne 2: masa oyunu gecesi |
| `resimler/kart-3` | 1:1 | Oyun geceleri, sahne 3: game jam |
| `resimler/bocek` | 1:1 | Bug Avı'ndaki böcek; Böcek İstilası'nda ikinci sıra |
| `resimler/ugur.webp` | şeffaf | Böcek İstilası: oyuncunun uğur böceği |
| `resimler/ari.webp`, `sinek.webp`, `karinca.webp` | şeffaf | Böcek İstilası: sürüdeki böcekler |
| `resimler/guve.webp` | şeffaf | Böcek İstilası: tepeden geçen 1947 güvesi |
| `resimler/atesbocegi.webp` | şeffaf | Ateşböceği oyunu |
| `videolar/video.mp4` | 16:9, 8 sn | Kaydırmalı açılış videosu |

Uzantılar indirildiği gibi kalır; ajan önce klasörü listeleyip gerçek adları kullanır.

Oyun karakterleri Flow'da düz krom yeşili zemin üzerinde üretildi; zemin tarayıcıda kesildi, her biri 192 px'lik şeffaf WebP oldu. Asılları `yedek/` klasöründe.

## Teknolojiler

- **GSAP + ScrollTrigger:** Açılış videosunu kaydırmaya bağlar, bölümleri belirtir, Oyun geceleri sahnelerini sabitler.
- **Matter.js:** KATIL harflerine fizik verir; ziyaretçi harfleri tutup fırlatabilir.
- **three.js 0.187.0:** Filmden sonraki 3B gezegen tahtası: yol, piyon Tıkır, durakların hamur nesneleri, değişen ışık, kaydırmayla ilerleyen kamera.
- **Tarayıcının kendi araçları (kütüphane değil):** Böcek İstilası ve Ateşböceği canvas'a çizilir; oyun sesleri Web Audio ile sentezlenir, ses dosyası yok. Kaydırma tarayıcının kendi kaydırmasıdır.
- **Not (17 Aralık):** Lenis ilk sürümde vardı; three.js eklenince kütüphane sayısı üçte kalsın diye kullanıcının seçimiyle çıkarıldı.

---

## Yapım planı

Her adım tek bir iş yapar. İlk üç adım bitince site en küçük çalışan hâliyle hazırdır.

- [x] **Adım 1: Yeni iskelet, görseller ve renkler (Hafta 9 ve 10)**
  - Klasörü listele. Eski `index.html`, `style.css`, `script.js` ve eski sayfaları `eski/` klasörüne taşı (silme). `resimler/` ve `videolar/` klasörlerine dokunma.
  - Yeni `index.html`, `style.css`, `script.js` yaz. `<html lang="tr">`, tek `h1` (kulübün adı), başlıklar sırayla iner.
  - Bölümleri yukarıdaki sırayla kur; her bölüm en az ekran yüksekliğinde, siyah zemin, dev başlık, az yazı. Görselleri yerlerine koy, her birine içeriği anlatan bir `alt` metni yaz. Tıkır'ı Kulüp bölümünde başlığın yanına yerleştir.
  - Kapak görselinden üç ana renk seç, `AGENTS.md`'deki hex kodlarını ve CSS değişkenlerini bunlara göre güncelle; kontrastı kontrol et.
  - Maskotu favicon yap. Sabit menüyü ve alt bilgideki yapay zekâ notunu ekle.
  - Yazıları yazmadan önce bana şunları sor ve yalnızca cevaplarımı kullan: kulübün adı, tek cümlelik tanımı, ne zaman ve nerede buluşulduğu, üç etkinlik türü için birer cümle, iletişim bağlantıları (Instagram, Discord, e-posta vb.).
  - Bu adımda animasyon ve kütüphane yok.

- [x] **Adım 2: Kaydırdıkça oynayan açılış videosu (Hafta 8 ve 10)**
  - Not: Bu bilgisayarda ffmpeg yok. Geri sarmada her atlama 90 ms'ye kadar sürdüğü için video tarayıcıda 90 kareye ayrıldı (`kareler/`, toplam 4,1 MB); geniş ekranda kareler tuvale çizilir, kareler yüklenemezse `video.currentTime` yöntemi devreye girer.
  - Video akıcı değilse önce şu komutu öner, onayımla çalıştır: `ffmpeg -i videolar/video.mp4 -vf scale=1280:-2 -g 1 -crf 26 -an -movflags +faststart videolar/video-akici.mp4` (dosya 20 MB'ı aşarsa `-crf 30`). Varsa `video-akici.mp4` kullanılır.
  - Açılış bölümü `400vh`; içinde `position: sticky; top: 0; height: 100vh` kapsayıcı; video `object-fit: cover` ile kaplar.
  - `<video>`: `muted`, `playsinline`, `preload="auto"`, `poster` kapak görseli; `autoplay` ve `loop` yok.
  - GSAP 3.15 ve ScrollTrigger jsDelivr'den eklenir, `gsap.registerPlugin(ScrollTrigger)`.
  - `readyState >= 1` ise hemen, değilse `loadedmetadata` sonrasında ScrollTrigger kur: trigger açılış bölümü, `start: "top top"`, `end: "bottom bottom"`, `scrub: true`, `onUpdate` içinde `video.currentTime = self.progress * video.duration`. `pin` kullanılmaz.
  - Video üzerinde üç yazı sırayla belirip kaybolur (kulüp adı → tek cümle → "kaydır").
  - Lenis'i ekle ve ScrollTrigger ile eşle (`lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t * 1000))`, `gsap.ticker.lagSmoothing(0)`).
  - 768 px'in altında kaydırmaya bağlama yok: video sessiz, döngüde kendiliğinden oynar.
  - `prefers-reduced-motion: reduce` ise video yerine yalnızca kapak görseli, Lenis başlamaz.
  - Kontrol: aşağı kaydırınca video ileri, yukarı kaydırınca geri gider.

- [x] **Adım 3: İmza etkileşimi, Bug Avı (Hafta 7, "Böceği yakala")**
  - Oyun alanı, Bug Avı bölümünde `kapak-gece` görselinin önünde, kenarları belli bir "ekran" gibi durur.
  - "Başla" düğmesi (en az 44 px). Basınca 30 saniyelik sayaç başlar.
  - `resimler/bocek` görseli her saniye oyun alanında rastgele bir yere atlar (alanın dışına taşmaz). Böceğe tıklanınca/dokununca puan 1 artar, böcek hemen başka yere atlar ve kısa bir "ezilme" tepkisi verir.
  - Puan ve kalan süre Space Mono ile, sarı renkte görünür.
  - Süre bitince puan gösterilir; en iyi puan `localStorage`'da saklanır ve "En iyi" olarak yazılır; "Tekrar oyna" düğmesi çıkar.
  - Böcek bir `<button>`'dur, `alt` metni ve klavye odağı vardır.
  - Hareket azaltmada böcek animasyonsuz yer değiştirir; oyun yine oynanır.
  - Kodun her bölümü Türkçe yorumla açıklanır.

- [x] **Adım 4: Sinematik hareket, sabitlenen sahneler, ilerleme çubuğu (Hafta 9 tarz 08 ve Hafta 10 hızlı bitirenler 1–2)**
  - Bütün bölüm başlıkları ve görselleri kaydırdıkça yumuşakça belirir (opacity 0 → 1, aşağıdan hafifçe yukarı). Yazılar, görseller ve bölüm sırası değişmez; yalnızca görünüm değişir.
  - Oyun geceleri bölümü ekrana sabitlenir (`pin`); üç sahne sırayla değişir: görsel solarak gider, yenisi büyüyerek gelir, metin aşağıdan kayar. Yanda hangi sahnede olunduğunu gösteren üç nokta.
  - Dar ekranda (768 px altı) ve hareket azaltmada sabitleme yok: üç sahne alt alta normal bloklar olur.
  - Üstte 4 px sarı ilerleme çubuğu. Sağ altta küçük Tıkır kaydırdıkça hafifçe sallanır, sayfanın sonunda bir kez zıplar.
  - Açılış videosunun çalışma biçimine dokunma.

- [x] **Adım 5: Katıl bölümü, maskot sürprizi, 404 (Hafta 12 Matter.js ve Hafta 11 hızlı bitirenler)**
  - Not: İletişim bağlantısı verilmediği için Katıl bölümünde bağlantı yok; uydurulmadı. Bilgi gelince harflerin altına eklenecek. Harfleri sürükleme Matter'ın faresi yerine pointer olaylarıyla yapıldı, bu yüzden tekerlek dinleyicisi hiç eklenmiyor. Ek: alan odaktayken ok tuşlarıyla Tıkır sürülür (bruno-simon.com esinlemesi).
  - Matter.js jsDelivr'den eklenir. Katıl bölümü ekrana girince (bir kez) K-A-T-I-L harfleri yukarıdan düşer, birbirine çarpar, zemine oturur. Harfler HTML'dir (Bricolage Grotesque, kalın, kırmızı/sarı/mavi), Matter.js cisimlerinin konumunu takip eder. Fareyle ve dokunarak tutulup fırlatılabilir. Matter'ın fare tekerleği dinleyicisini kaldır ki sayfa kaydırması bozulmasın. Pencere boyutu değişince duvarlar güncellenir.
  - Hareket azaltmada harfler düşmez, sabit durur.
  - Harflerin altında iletişim bağlantıları (Adım 1'de verdiğim bilgilerle), büyük ve kolay tıklanır.
  - Tıkır'a (köşedeki ya da Kulüp bölümündeki) üç kez tıklanınca bir tur döner, kısa bir mesaj belirir ve üç saniye sonra kaybolur. Mesaj metnini bana sor. Hareket azaltmada dönme yok, yalnızca mesaj.
  - Klasörün köküne `404.html`: site tarzında, Tıkır'lı, "Aradığınız sayfa burada değil." cümlesi ve ana sayfaya bağlantı. Yollar tam site adresiyle yazılır (adresi bana sor).

- [x] **Adım 6: Oyun salonu, takvim ve kullanılabilirlik (17 Aralık; kullanıcının isteği ve `ELESTIRI.md`)**
  - Not: Site artık üç oyunlu bir oyun salonu ve süzülebilen bir takvim içeriyor, Katıl bölümü sıradaki buluşmaya bağlanıyor. Masaüstünde (1536×730) ve 390 px görünümde tarayıcıda denendi, konsolda hata yok. Gerçek telefonda başparmakla sürme denenmedi.
  - Bug Avı bölümü "Oyun salonu" oldu: üç makine yatay kaydırılır (sekmeler, oklar, parmakla kaydırma, ok tuşları). Ayrılınan oyun duraklar.
  - Böcek İstilası (canvas): uğur böceği bilgisayarda fareyi kendiliğinden izler, telefonda başparmakla tutulup kaydırılır, klavyede sol ve sağ ok; ateş kendiliğinden. Dört sıra böcek, zar kalkanlar, güve bonusu, üç can, dalgalar, en iyi puan.
  - Ateşböceği (canvas): dokun, tıkla ya da boşluk; kablolar ve zar kuleleri arasından geçiş, en iyi puan.
  - Takvim: ay görünümü, tür süzgeci, gün seçimi, sıradaki buluşma ve kalan süre, .ics dosyası. Program kullanıcının onayıyla planlandı ve "Kesinleşmedi" diye işaretli.
  - `ELESTIRI.md` iyileştirmeleri: "Filmi geç" ve film çizgisi, tıklanan sahne noktaları, menüde etkin bölüm, Tıkır'ın her tıklamaya tepkisi, telefon menüsünde odak yönetimi, oyunlarda duraklatma, varsayılanı kapalı ses.
  - Hareket azaltmada Böcek İstilası'nın sürüsü adım adım ilerler, parçacık ve sarsıntı yok. Ateşböceği'nde yıldızlar ve ışık durur; oyunun sürekli kaydığı başlamadan söylenir.

- [x] **Adım 7: Sanat yönetimi ve sadeleştirme (17 Aralık; kullanıcının "art director" promptu)**
  - Not: Arayüz katmanındaki bilgi taşımayan bütün yazılar ve süsler kaldırıldı; anlam kırmızı-sarı-mavi ve kare-daire-üçgen sistemine taşındı. Masaüstünde (1536×730), 900 px ve 390 px'te tarayıcıda denendi: yatay taşma yok, dokunma alanları en az 44 px, konsolda hata yok.
  - Yön: Bauhaus oyuncak kutusu. Üç ana renk, üç ana biçim, her birinin tek görevi: kırmızı eylem, sarı "şimdi, burada", mavi üçlünün işaret rengi; turnuva kırmızı kare, masa oyunu mavi daire, game jam sarı üçgen. Yeni bölüm ya da özellik eklenmez.
  - Kaldırılanlar: köşe etiketleri (bölüm adı ve yüzde), açılıştaki üst etiket, "Aşağı kaydır" yazısı, "Kaydır" ve film çizgisi, sahne sayaçları, takvimdeki sıradaki buluşma şeridi ve kalan süre, satırlardaki "Kesinleşmedi" rozetleri, liste başlığı, "Bütün ayı göster", "Hepsi" düğmesi, oyun salonu açıklaması, sekme numaraları ve sekmelerdeki en iyi puan, iki oyunun açıklama paragrafı, oklar ve "1 / 3" sayacı, oyunlardaki kullanım talimatları, Katıl'daki "Takvimde gör", alt bilgideki "Başa dön", 404'teki "Hata 404", başlıklardaki harf çözülmesi, ekran tarama çizgileri, büyük harfli etiketler.
  - Yazı: dört boy; sözcükler Bricolage Grotesque, sayılar ve veriler Space Mono. Tek üzerine gelme dili (krem), tek odak (3 px sarı), tek seçili hâli (sarı).
  - Yazısız anlaşılsın diye: sıradaki makinenin kenarı görünür ve tıklanınca o makineye geçilir; Ateşböceği ilk dokunuşa kadar yerinde süzülür; Katıl'daki klavye ipucu yalnızca alan klavyeyle odaklanınca görünür.

- [x] **Adım 8: Son kontrol ve yayın (17 Aralık; Hafta 10, 11 ve 12 ile karşılaştırma)**
  - Not: Filmin üzerine Hafta 10'un istediği üçüncü yazı geri geldi ve sabitlenen her sahne bir ekranlık kaydırma sürüyor. Dizüstü genişliğinde sekmelerin yanlış oyunu açması ve "Başla"ya klavyeyle basınca başka oyuna atlaması düzeltildi; hareket azaltma da tarayıcıda denendi.

## Yapım planı 2: Oynanan bir tahta evreni (17 Aralık; kullanıcının "Creative Developer" promptu)

Bu plan ilkini iptal etmez, genişletir. Açılış filmi, takvim programı, üç oyun ve kayıt anahtarları olduğu gibi kalır. Her adım tarayıcıda sınanır; çalışmayan adım işaretlenmez, eksiği yazılır.

- [x] **Adım 9: Denetim**
  - `AGENTS.md`, `PROJE.md`, `ELESTIRI.md`, `README.md`, `PROMPTLAR.md` ve bütün kod okundu; klasör listelendi; site 1536×730 ve 390 px'te açıldı.
- [x] **Adım 10: AGENTS.md ve GitHub taraması**
  - Not: KARAR 1 (three.js 0.187.0, import map) ve KARAR 2 (uydurma Instagram) `AGENTS.md`'ye yazıldı. Kütüphane üçte kalsın diye Lenis kullanıcının seçimiyle çıkarıldı. GitHub'da (`keremkilic5-eng`, 1 açık ve 4 özel depo, kuruluş yok, kod araması) Floralis, Hive ve "lamp" bulunamadı; Üyelerin masasından bu yüzden bekliyor.
- [x] **Adım 11: Tanı**
  - Not: `ELESTIRI.md` 10. ve 11. bölüm: dokuz madde ([N] ya da [Ö]) ve iki referanstan üçer teknik, nerede kullanıldıklarıyla.
- [x] **Adım 12: Görsel yön ve 3B tahta**
  - Yön ve bölüm bölüm sanat yönetimi `ELESTIRI.md` 12. ve 13. bölümde.
  - three.js tembel yüklenir. Filmin son karesinden başlayan gezegen tahtası: hamur taşlarından yol, piyon Tıkır, yıldızlar, sis, duraktan durağa değişen ışık, kaydırmayla ilerleyen kamera.
  - Kademeler (güçlü, telefon, 2.5B), bağlam kaybı, ekrandan çıkınca ve sekme gizlenince durma.
  - Not: Tarayıcıda denendi. Film sürerken hiçbir şey çizilmiyor; tahta filmin son karesinden devralıyor. Güçlü kademe 1536×730'da durak başına 11–35, telefon kademesi 390 px'te 9–19 çizim çağrısı. Bağlam kaybı ve hareket azaltma 2.5B sürüme geçiyor. Yavaş cihaz ölçümü tarayıcının kendi kare sınırına göre yapılıyor (ilk sürüm 40 kare/sn'de kilitli bir tarayıcıda yanlış alarm verdi, düzeltildi).
- [x] **Adım 13: Gezegen haritası (menü)**
  - Menü düğmesi hamur bir zar ("Menü"). Açılınca kamera tahtanın üstüne kalkar; duraklar yol üstünde bağlantı, etkin durakta sarı piyon (`aria-current="location"`), ziyaret edilenlerde damga, bulunan sırlar küçük işaret.
  - Masaüstünde yazılı bağlantılar üst şeritte kalır. Telefonda alttan açılan panel: dışına dokununca, aşağı kaydırınca, Esc'yle, geri hareketiyle kapanır.
  - Not: Bağlantı, Esc, dışarı tıklama, tarayıcının geri düğmesi, telefonda aşağı çekme ve dışarı dokunma denendi; hepsinde odak Menü düğmesine ya da gidilen bölüme geçiyor, sayfa yeri korunuyor. Telefonda durak başına 52 px. Komşu durak adları çakışınca taşın öbür yanına geçiyor; harita açıkken sayfanın yazıları çekiliyor.
- [x] **Adım 14: Sıra sende**
  - Tıkır ve beş hamur nesne (masa oyunu, oyun kolu, kupa, bilgisayar, ? kutusu). Her biri kulübün bir yanını tek cümleyle söyler; Tıkır bakar, alır, ekranı değişir.
  - "Masada sana hangi rol düşüyor?": nesne seçerek üç soru, sonuç Tıkır'ın ekranında; rol tarayıcıda saklanır, değiştirilebilir, silinebilir.
  - Sonda Instagram (uydurma profil Tıkır'ın ekranında), sıradaki buluşma için "Takvimime ekle" ve takvime bağlantı.
  - Not: Nesne seçme, ? kutusundaki 1947 güvesi, üç soruluk bulmaca, Katıl'daki selam, role uyan gecenin yanması, "Rolünü değiştir" ve "Rolü unut", Tıkır'ın ekranındaki profil 3B'de ve 2.5B'de denendi. Son seçilen nesne sonuçta yere konuyor, böylece rol ekranda okunuyor.
- [x] **Adım 15: Oyun geceleri**
  - Turnuva: ziyaretçinin üç oyundaki en iyi puanları, Tıkır ve hamur böceklerle eşleşmeler, kazanınca kupa ve hamur konfeti; kupa her zaman kaldırılıp bırakılabilir.
  - Masa oyunu gecesi: yuvarlak masa, atılan zar, ilerleyen piyon, çevrilen kartlar; şansa bağlı olmayan "hepsini aç" yolu.
  - Game jam: monitörde bu sitenin gerçek oyun kodu, "Derle" tuşu, parça parça kurulan ateşböceği, birkaç saniyelik oynanabilir ilk sürüm, "Oyna".
  - Not: Kupa tıklayınca kalkıp kürsüye düşüyor; şampiyonluk geçici puanlarla denendi, sonra kayıtlar eski hâline getirildi (İstila'daki 2000 puan kullanıcınındır). Zar sürükleyip fırlatma ve klavye, piyonun kart karesinde kartı açması, "Hepsini aç/kapat", Derle, mini oyun (boşluk tuşuyla) ve "Oyna" denendi. Turnuvada Tıkır kürsünün yanına, masada ve game jam'de sahnenin kenarına alındı; kırmızı lamba kupanın rengini bozmasın diye kısıldı.
- [x] **Adım 16: Üyelerin masasından** (REVIZYON R7 ile; aşağıda)
  - Bekliyor: oyunlar GitHub'da bulunamadı. Bağlantılar gelince doğrulanıp (oynanır mı, kaç kişilik, köken) eklenecek; doğrulanmamış oyun eklenmez. Arama tablosu `README.md`'de.
- [x] **Adım 17: Bütünlük**
  - Takvim, Oyun salonu ve Katıl aynı tahtanın durakları olur; çalışan özellikleri korunur. Katıl'da Tıkır seçilen rolü selamlar.
  - Üç-beş sır (? kutusundaki güve, Konami dizisi, Tıkır'a çarpan harf, Tıkır'ın üçüncü tıklaması); haritada işaret olurlar.
  - Not: Dört sır da tarayıcıda bulundu ve haritada işaret oldu. Tıkır'ın konuşma kutusu Takvim'den sonra ekran dışına düşüyordu; düzeltildi.
- [x] **Adım 18: Masaüstü ve telefon iyileştirme**
  - Not: 900 px'te sağ kenara taşan bir 3B düğme sayfayı yana kaydırıyordu (`main` yanlardan kırpıldı); kareye yakın ekranlarda kamera ekran oranına göre geri çekiliyor. Game jam monitörü her karede baştan yazılmıyor (29'dan 45 kare/sn'ye).
- [x] **Adım 19: Bütün etkileşimlerin, bağlantıların ve oyunların sınanması** (1536×730, 1920×1080, 900 ve 390 px; fare, dokunma, klavye; hareket azaltma; ekran okuyucu yoklaması)
  - Not: Sonuç tablosu `README.md`'de. Yatay kaydırma yok, 390 px'te 44 px'ten küçük hedef yok, konsolda hata ve 404 yok, her "Oyna" kendi makinesini açıyor. Ekran okuyucu yoklaması Chrome'un erişilebilirlik ağacıyla yapıldı; 3B düğmelerin adsız kaldığı bulundu ve düzeltildi. Yapılamayanlar: gerçek ekran okuyucu (NVDA, TalkBack), gerçek Android telefon, bu bilgisayarda 60 kare/sn (tarayıcı 3B'siz de 55'te kalıyor). Dokunma olayları tarayıcıda üretilerek denendi.
- [x] **Adım 20: Konsol ve yayındaki adres** (kullanıcı yayınladıktan sonra; Lighthouse ölçümünü kullanıcı yapar)
  - Not (17 Aralık gecesi, commit 5f523b8): Yayındaki adres yeni sürümü veriyor, 3B tahta çalışıyor, konsolda hata yok. Sergi denetimi linki, paylaşım kartını ve raporu buldu. Lighthouse ölçümü kullanıcıda.

## Yapım planı 3: REVIZYON (17 Aralık akşamı; kullanıcının `REVIZYON.md` dosyası)

Adımların ayrıntısı ve işaretleri `REVIZYON.md`'de; sınama tablosu `README.md`'de. Adım 16 bu turda R7 ile karşılandı (Floralis Deco ve Hive).

- [x] **R1:** Rol, "Sana uyan gece", Kulüp'teki takvim/Instagram, "Filmi geç", jam imzası ve footer kaldırıldı; zarlar gerçek zar oldu.
- [x] **R2:** Düz nesneler ve böcek görselleri kaldırıldı; geceleri Flow görselleri taşıyor (3B'de çerçeveli panolar).
- [x] **R3:** "Kesinleşmedi" etiketleri kaldırıldı; tarihler kullanıcının kararıyla kurgu olarak kaldı.
- [x] **R4:** KATIL üstündeki boşluk yok, harfler her genişlikte sırayla, "Kulübe katıl" bağlantısı, boş alt metin yok.
- [x] **R5:** Salonda yalnızca seçili makine, taşma yok, böcek 72/56 px.
- [x] **R6:** Böcek İstilası baştan yazıldı (6 tür, 15 dalga, turlar, telefon düğmeleri).
- [ ] **R7:** Üyelerin oyunları haritası çalışıyor. Eksik: `resimler/harita.jpg` (Flow'da üretildi, klasöre indirilmesi kullanıcının onayını bekliyor); o gelene kadar harita düz hamur mavisi.
- [x] **R8:** Bütün başlıklar dev ölçüde, bölüm başına en çok iki cümle, film yazıları gölgeli.

---

## Yayına hazırlık (Hafta 11)

Yapım planı bittikten sonra, sırayla:

1. **Yayına al:** GitHub'da herkese açık depo, Upload files, Commit changes, Settings > Pages > `main`. `eski/` klasörünü yükleme. Ölçümler yalnızca yayındaki adreste yapılır.
2. **Ölç:** DevTools telefon görünümü (Ctrl+Shift+M) ve Lighthouse mobil: Performans, Erişilebilirlik, En iyi uygulamalar, SEO puanlarını not et.
3. **İyileştir (ajana):** 390 px'te yatay kaydırma yok, yazılar en az 16 px, menü küçük ekranda kullanılabilir, düğme ve bağlantılar en az 44 px; görseller en çok 1600 px genişlikte, JPG kalite 82 (yerleşik araçlarla: PowerShell System.Drawing ya da sips), asıl dosyalar `yedek/` klasörüne; kod, `AGENTS.md` ve favicon yolları güncellenir; her `img`'de `width` ve `height`, ilk ekran dışındakilerde `loading="lazy"`; bir `title` ve 150 karakteri geçmeyen `meta description`; alt metinler içeriği anlatır, tek `h1`. Kaydırmalı video bölümüne dokunulmaz.
4. **Paylaşım kartı:** Kapaktan ortadan kırpılmış 1200×630, 300 KB'tan küçük `resimler/paylasim.jpg`. `head`'in başına `og:title`, en fazla 80 karakterlik `og:description`, `og:url` (adresi bana sor), `og:image` (https ile başlayan tam adres), `og:type` = website, `twitter:card` = summary_large_image.
5. **Güncelle ve sına:** Dosyaları yeniden yükle, Ctrl+F5, Lighthouse'u tekrar çalıştır (en az bir puan yükselmeli), linki WhatsApp'ta kendine gönder (kart çıkmazsa sonuna `?v=2`).
6. **Tasarım eleştirisi (Hafta 12, Seviye 5):** Ekran görüntüleriyle ChatGPT ya da Gemini'ye ayrı bir sohbette sanat yönetmeni eleştirisi yaptır. En önemli beş sorundan seçtiklerini ajana tek tek uygulat.

## Yayın öncesi kontrol (Hafta 12, Seviye 6)

- [x] Yeni bir ziyaretçi ilk ekranda sitenin bir oyun kulübü olduğunu anlıyor.
- [x] Bug Avı çalışıyor ve hatırlanıyor.
- [x] Bütün görseller aynı hamur evreninden ve hepsi benim ürettiklerim.
- [x] Yazılar arka planın üstünde rahat okunuyor.
- [x] Pencere telefon genişliğine daraltılarak denendi.
- [x] Bütün düğmeler ve bağlantılar çalışıyor.
- [x] Animasyonlar yormuyor; hareket azaltmada duruyorlar.
- [ ] Görseller ve video gereğinden büyük değil; Lighthouse ile kontrol edildi.
- [ ] GSAP, Matter.js ve three.js'in sitede ne yaptığını birer cümleyle söyleyebiliyorum.
- [ ] Bir arkadaşım siteyi kullandı ve geri bildirim verdi.
- [x] Link gizli pencerede açılıyor, paylaşım kartı var, proje sergiye eklendi.
  - Sergiye 17 Aralık 22.01'de eklendi (erken teslim). Sergi denetimi: "Link çalışıyor", "Paylaşım kartı bulundu", "Rapor bulundu". Sunum 18 Aralık Cuma, sıra 13.

## Rapor (Hafta 12, Seviye 7)

Ajan, yayından sonra deponun köküne `README.md` yazar; bilmediği her şeyi bana sorar, hiçbir yer boş ya da "[BURAYI SİZ YAZIN]" olarak kalmaz. Bölümler: Başlık, Link, Hazırlayan · Fikir · İmza etkileşimi · Görsel dil (tarz, hex renkler, yazı tipleri, görsellerin Flow'da nasıl üretildiği) · Teknolojiler ve kütüphaneler · Yapay zekâ ile nasıl çalıştım (araçlar, en işe yarayan üç prompt, ajanın bir hatası ve düzeltmem, en önemli tasarım değişikliği, kabul etmediğim bir öneri) · Zorluklar ve öğrendiklerim · Kaynaklar ve lisanslar (GSAP, three.js, Matter.js, Google Fonts, Google Flow).

## Sonra

Şimdilik yapılmayacaklar; zaman kalırsa buradan alınır:

- Tıkır'ın kısa bir videosu (Flow, Video > Frames, maskot görseliyle) ve Kulüp bölümünde kullanılması.
- Açılış videosunu kare dizisine çevirip canvas'ta oynatmak (Hafta 10 hızlı bitirenler 4). Yapıldı, Adım 2'deki nota bak.
- Turnuva sonuçları için ikinci sayfa ve sayfalar arası view transition (Hafta 11).
- Gerçek program, yerler ve iletişim bağlantıları gelince takvimin ve Katıl bölümünün güncellenmesi.
- Oyunların gerçek telefonda bir arkadaşla denenmesi (başparmakla sürme, oyun zorluğu).
