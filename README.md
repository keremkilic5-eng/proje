# Oyun Gezegeni

**Link:** https://keremkilic5-eng.github.io/proje/

**Hazırlayan:** Kerem (GitHub: keremkilic5-eng) · YÖBİ2213 Web Tasarımı ve Programlama, Işık Üniversitesi

## Fikir

Işık Üniversitesi oyun kulübünün tek sayfalık sitesi, oyun hamurundan yapılmış küçük bir retro uzay evreninde açılan kısa bir film gibi çalışır. Ziyaretçi kaydırdıkça gezegende akşam geceye döner, oyun makinelerinin ışıkları yanar. Sonra kulübü, üç oyun gecesini ve Bug Avı'nı görür, en sonda da KATIL harflerini eliyle fırlatır. Maskot Tıkır, eski bir televizyon kafalı hamur robottur ve sayfa boyunca köşede durur.

Etkinlik saati, yer ya da iletişim bilgisi verilmediği için sitede bu bilgiler yok; uydurulmadı.

## İmza etkileşimi

**Bug Avı** (Hafta 7 "Böceği yakala"): Oyun hamurundan bir böcek 30 saniye boyunca oyun salonu ekranında her saniye rastgele bir yere atlar. Böceğe tıklayınca ya da dokununca puan 1 artar, böcek ezilip başka yere sıçrar. Süre bitince puan ve tarayıcıda saklanan en iyi puan görünür, "Tekrar oyna" çıkar. Böcek bir `<button>` olduğu için klavyeyle de yakalanır. Bilgisayar tarihine "ilk gerçek bug" olarak geçen güveye (1947, Harvard Mark II) selam verir.

Diğer etkileşimler:

- Kaydırmaya bağlı açılış filmi ve üç yazı.
- Ekrana sabitlenen üç sahne.
- Kaydırma yüzdesini gösteren sarı çubuk ve sol kenardaki dikey bölüm etiketi.
- Köşedeki Tıkır: kaydırınca sallanır, sayfa sonunda zıplar, üç tıklamada döner ve konuşur.
- Matter.js ile düşen KATIL harfleri ve ok tuşlarıyla sürülen Tıkır.
- Tıkır'lı 404 sayfası.

## Görsel dil

- **Tarz:** Sinematik / 3D (Hafta 9, tarz 08). Siyaha yakın zemin, kırık beyaz yazı, dev başlıklar, bölüm başına en çok iki cümle. İlham: igloo.inc (kaydırınca ilerleyen film, köşe etiketleri, harflerin karışık işaretlerden yerine oturması) ve bruno-simon.com (elle itilip fırlatılan dünya, klavyeyle sürülen karakter).
- **Renkler** (`resimler/kapak.jpg` görselinden ölçüldü):

  | Değişken | Hex | Görev |
  |---|---|---|
  | `--zemin` | `#0B0E14` | arka plan |
  | `--yazi` | `#F4EFE6` | metin (zeminde 17:1) |
  | `--kirmizi` | `#BC3A33` | vurgu, düğmeler |
  | `--sari` | `#F0C030` | puan, ilerleme çubuğu, etiketler |
  | `--mavi` | `#3D8CC4` | bağlantılar, ikinci vurgu |

- **Yazı tipleri:** Bricolage Grotesque (başlık 800, gövde 400) ve Space Mono (sayaç, puan, etiketler). İkisi de Google Fonts'tan geliyor ve Türkçe harfleri destekliyor.
- **Görseller Google Flow'da üretildi:**
  - Image modu, Nano Banana 3, kredisiz. Önce maskot (Tıkır) üretildi.
  - Diğer görsellere maskot "İsteme ekle" ile eklendi, böylece her sahnede aynı robot var. Gece görseli, kapak görseli eklenip yalnızca ışığı değiştirilerek üretildi.
  - Her promptun sonunda aynı stil cümlesi var: "Oyun hamurundan stop motion sahne; parmak izi dokusu, canlı kırmızı, sarı, mavi, düz stüdyo ışığı."
  - Görsellerde yazı, harf ve rakam yok.
- **Açılış videosu:**
  - Flow'da kapak görseli başlangıç karesi yapılarak Veo 3.1 Lite ile üretildi: 16:9, 720p, 8 saniye, 10 kredi.
  - Geri sararken takılmasın diye tarayıcıda 90 kareye ayrıldı (`kareler/`), geniş ekranda tuvale çiziliyor.
- **Görsel işleme:**
  - JPG'ler PowerShell System.Drawing ile kalite 82'ye indirildi; asıl dosyalar `yedek/` klasöründe.
  - Tıkır ile böceğin arka planı kesildi ve şeffaf WebP olarak kaydedildi: Tıkır 442 KB'tan 18 KB'a, böcek 64 KB'tan 7 KB'a indi.
  - Paylaşım kartı (`resimler/paylasim.jpg`) kapaktan ortadan kırpılmış 1200×630 bir görsel.

## Teknolojiler ve kütüphaneler

- **HTML, CSS, JavaScript**: `index.html`, `style.css`, `script.js`, `404.html`. Derleme adımı yok.
- **GSAP 3.15 + ScrollTrigger**:
  - açılış filmini kaydırmaya bağlar ve üç yazıyı sırayla gösterir;
  - başlıkları ve görselleri belirtir;
  - "Oyun geceleri" bölümünü sabitleyip sahneleri değiştirir;
  - ilerleme çubuğunu ve köşe etiketlerini günceller.
- **Lenis**: Kaydırmayı yumuşatır ve ScrollTrigger ile aynı saatte çalışır. Hareket azaltmayı seçenlerde başlamaz.
- **Matter.js 0.20.0**: KATIL harflerini ve Tıkır'ı fizik cisimlerine çevirir. Harfler düşer, çarpışır, tutulup fırlatılır. Sürükleme pointer olaylarıyla yapıldığı için sayfa kaydırması bozulmaz.
- **Düz JavaScript**: Bug Avı, Tıkır sürprizi, dar ekran menüsü.
- **Hareket azaltma** (`prefers-reduced-motion: reduce`) seçiliyse:
  - Lenis başlamaz;
  - açılışta yalnızca kapak görseli durur;
  - bölümler hemen görünür;
  - böcek animasyonsuz yer değiştirir;
  - harfler sabit durur.
- **Dar ekran** (768 px altı): Video kendi kendine döngüde oynar, sahneler alt alta dizilir, menü açılır panele dönüşür.

## Yapay zekâ ile nasıl çalıştım

- **Araçlar:** Google Flow (görseller ve video) ve Claude Code. Claude Code kodu yazdı, Flow'u tarayıcıda kullandı, her adımı tarayıcıda açıp sınadı.
- **Yöntem:** `AGENTS.md` kuralları ve `PROJE.md` yapım planı izlendi. Her seferinde tek adım yapıldı, adım tarayıcıda çalışınca işaretlendi.
- **En işe yarayan üç prompt:**
  1. **Maskot promptu:** Tıkır'ın kafasını, gövde renklerini, anteni ve göğsündeki oyun kolunu tek tek tarif ediyor. Bu yüzden sonraki bütün görsellerde aynı robot çıktı.
  2. **Gece görseli** ("Ekteki sahnenin aynısı: aynı açı, aynı kompozisyon… Yalnızca ışık değişsin"): Kapağın birebir gece hâlini verdi, Bug Avı'nın arka planı oldu.
  3. **Video promptu:** Konu, Eylem, Stil, Kamera ve Ses başlıklarıyla yazıldı. Tek çekimde akşamdan geceye dönen, makine ekranları sırayla yanan bir film çıktı.
- **Ajanın bir hatası ve düzeltmesi:** KATIL harflerinin ilk sürümünde sert fırlatılan bir harf duvarın üstünden aşıp alandan sonsuza kadar kayboldu. Tarayıcıda sınarken fark edildi. Düzeltme:
  - çok yukarıda görünmez bir tavan eklendi;
  - cisimlerin hızı sınırlandı;
  - alandan düşen olursa yukarıdan geri bırakılıyor.
- **En önemli tasarım değişikliği:** Açılış videosu doğrudan sarılınca, geri kaydırmada her atlama 90 ms'ye kadar sürüyordu. Video 90 kareye ayrılıp tuvale çizilince film iki yönde de akıcı oldu.
- **Kabul edilmeyen bir öneri:** Flow'un video için varsayılan önerisi Omni 1.2 Flash ve 360p idi. Bunun yerine ders dosyasındaki Veo 3.1 Lite ve 720p seçildi. `PROJE.md`'deki ffmpeg komutu da bu bilgisayarda ffmpeg olmadığı için kullanılmadı; yerine kare dizisi yöntemi uygulandı.

## Zorluklar ve öğrendiklerim

- **Kaydırmayla sarılan video:** Akıcılık videonun anahtar karelerine bağlı; az anahtar kareli videoda geri sarma takılıyor. Kare dizisi bunu çözüyor ama sayfaya yaklaşık 4 MB ekliyor. Bu yüzden kareler yalnızca geniş ekranda yükleniyor, telefonda video kendisi oynuyor.
- **Sabitlenen bölüm:** ScrollTrigger sabitlenen bölümden sonra gelen tetikleyicileri doğru yerde başlatsın diye tetikleyiciler sayfa sırasına göre dizildi (`ScrollTrigger.sort()`).
- **Fizik:** Harflerin okunur bir kelime olarak düşmesi için düşme yüksekliği ve açısı ayarlandı. İlk sürümde harfler yan yatıp ters dönüyordu.
- **Sabit üst şerit:** Dev başlıkların üstünde okunur kalsın diye filmde altındaki görüntünün tersi renkte görünüyor, filmden sonra koyu zemin alıyor.

## Kaynaklar ve lisanslar

- [GSAP 3.15 ve ScrollTrigger](https://gsap.com/): GreenSock, ücretsiz standart GSAP lisansı. jsDelivr üzerinden.
- [Lenis](https://github.com/darkroomengineering/lenis): darkroom.engineering, MIT lisansı. jsDelivr üzerinden.
- [Matter.js 0.20.0](https://brm.io/matter-js/): Liam Brummitt, MIT lisansı. jsDelivr üzerinden.
- [Google Fonts](https://fonts.google.com/): Bricolage Grotesque ve Space Mono, SIL Open Font License 1.1.
- [Google Flow](https://flow.google.com/): Bütün görseller (Nano Banana 3) ve açılış videosu (Veo 3.1 Lite) bu proje için üretildi. Stok fotoğraf, logo ve gerçek insan yüzü kullanılmadı.
- Ders içeriği: [web.meozkan.com](https://web.meozkan.com/), YÖBİ2213, hafta 7–12.
