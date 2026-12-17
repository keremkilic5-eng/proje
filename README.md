# Oyun Gezegeni

**Link:** https://keremkilic5-eng.github.io/proje/

**Hazırlayan:** Kerem (GitHub: keremkilic5-eng) · YÖBİ2213 Web Tasarımı ve Programlama, Işık Üniversitesi

## Fikir

Işık Üniversitesi oyun kulübünün tek sayfalık sitesi, oyun hamurundan yapılmış küçük bir retro uzay evreninde açılan kısa bir film gibi çalışır. Ziyaretçi kaydırdıkça gezegende akşam geceye döner, oyun makinelerinin ışıkları yanar. Sonra kulübü, üç oyun gecesini, takvimi ve üç makineli oyun salonunu görür, en sonda da KATIL harflerini eliyle fırlatır. Maskot Tıkır, eski bir televizyon kafalı hamur robottur: filmde ve kulüp bölümünde sahnededir, sonra küçük hâli köşeden eşlik eder.

Takvimdeki buluşmalar planlanan bir programdır: takvimde "Program kesinleşmedi" notuyla, Katıl bölümünde "kesinleşmedi" sözüyle işaretli; yerlerin ayrıca duyurulacağı yazılı. İletişim bilgisi verilmediği için sitede yok; uydurulmadı.

## İmza etkileşimi

**Bug Avı** (Hafta 7 "Böceği yakala"): Oyun hamurundan bir böcek 30 saniye boyunca oyun salonu ekranında her saniye rastgele bir yere atlar. Böceğe tıklayınca ya da dokununca puan 1 artar, böcek ezilip başka yere sıçrar. Süre bitince puan ve tarayıcıda saklanan en iyi puan görünür, "Tekrar oyna" çıkar. Böcek bir `<button>` olduğu için klavyeyle de yakalanır. Bilgisayar tarihine "ilk gerçek bug" olarak geçen güveye (1947, Harvard Mark II) selam verir.

**Oyun salonu:** Bug Avı'ndan sağa kaydırınca (ya da sekmeyle, kenarda görünen sıradaki makineye tıklayarak, ok tuşlarıyla) iki böcek oyunu daha gelir. İkisi de canvas'a çizilir, en iyi puanları tarayıcıda saklanır, ekrandan çıkınca duraklar.
- **Böcek İstilası:** Klasik yukarıdan inen sürü oyunu, ama uzaylılar yerine hamur böcekler: arı 30, böcek 20, sinek 20, karınca 10 puan. Uğur böceği kendiliğinden ateş eder. Bilgisayarda fareyi izler, telefonda başparmakla tutulup kaydırılır (parmağın altında kalmasın diye göreli sürükleme). Zar kalkanlar her isabette parça parça kopar, tepeden geçen 1947 güvesi 100 puan.
- **Ateşböceği:** Dokun, tıkla ya da boşluk: ateşböceği kanat çırpar, sarkan kabloların ve zar kulelerinin arasından geçer. Geçtikçe aralık daralır, hız artar. "Başla"dan sonra ateşböceği ilk dokunuşa kadar yerinde süzülür; oyuncu ne yapacağını yazı okumadan bulur.

Diğer etkileşimler:

- Kaydırmaya bağlı açılış filmi ve üzerinde sırayla beliren üç yazı; "Filmi geç" düğmesi.
- Ekrana sabitlenen üç sahne; yandaki noktalar tıklanınca o sahneye gider.
- Takvim: ay görünümü; kare, daire ve üçgen hem lejant hem tür süzgeci; bir güne basınca o günün buluşması listede vurgulanır; "Takvimime ekle" ile .ics dosyası.
- Kaydırma oranını gösteren sarı çizgi ve menüde etkin bölüm.
- Köşedeki Tıkır: kaydırınca sallanır, sayfa sonunda zıplar, her tıklamaya tepki verir, üçüncüde döner ve konuşur.
- Matter.js ile düşen KATIL harfleri ve ok tuşlarıyla sürülen Tıkır; altında sıradaki buluşma ve "Takvimime ekle".
- Varsayılanı kapalı, tarayıcıda sentezlenen oyun sesleri.
- Tıkır'lı 404 sayfası.

## Görsel dil

- **Tarz:** Sinematik / 3D (Hafta 9, tarz 08). Siyaha yakın zemin, kırık beyaz yazı, dev başlıklar, bölüm başına en çok iki cümle. İlham: igloo.inc (kaydırınca ilerleyen film, sabitlenen sahneler) ve bruno-simon.com (elle itilip fırlatılan dünya, klavyeyle sürülen karakter).
- **Neden bu tarz:** Bir oyun kulübü okunmaktan çok oynanmak ister. Oyun hamuru oyuncak hissi verir, koyu zemin de görselleri ve oyun ekranlarını öne çıkarır.
- **Sanat yönetimi: Bauhaus oyuncak kutusu.** Üç ana renk ve üç ana biçim; her birinin tek görevi var. Turnuva kırmızı kare, masa oyunu mavi daire (yuvarlak masa), game jam sarı üçgen. Bu biçimler sahne başlıklarında, takvimde ve Katıl bölümünde aynı anlamı taşır. Bilgi taşımayan yazılar (köşe etiketleri, sayaçlar, üst etiketler, rozetler, kullanım talimatları) kaldırıldı; anlam renk ve biçimle verilir.
- **Renkler** (`resimler/kapak.jpg` görselinden ölçüldü):

  | Değişken | Hex | Görev |
  |---|---|---|
  | `--zemin` | `#0B0E14` | arka plan |
  | `--yazi` | `#F4EFE6` | metin (zeminde 17:1), üzerine gelme hâli |
  | `--kirmizi` | `#BC3A33` | eylem: birincil düğmeler; turnuva karesi |
  | `--sari` | `#F0C030` | "şimdi, burada": seçili, etkin, odak, ilerleme, puan, bugün; game jam üçgeni |
  | `--mavi` | `#3D8CC4` | üçlünün işaret rengi: masa oyunu dairesi, harfler |

- **Yazı tipleri:** Bricolage Grotesque bütün sözcüklerde (başlık 800, gövde 400), Space Mono yalnızca sayılarda ve verilerde (puan, süre, takvim günleri, saatler). Dört yazı boyu: anıt başlık, bölüm başlığı, öncü cümle, metin. İkisi de Google Fonts'tan geliyor ve Türkçe harfleri destekliyor.
- **Görseller Google Flow'da üretildi:**
  - Image modu, Nano Banana 3, kredisiz. Önce maskot (Tıkır) üretildi.
  - Diğer görsellere maskot "İsteme ekle" ile eklendi, böylece her sahnede aynı robot var. Gece görseli, kapak görseli eklenip yalnızca ışığı değiştirilerek üretildi.
  - Her promptun sonunda aynı stil cümlesi var: "Oyun hamurundan stop motion sahne; parmak izi dokusu, canlı kırmızı, sarı, mavi, düz stüdyo ışığı."
  - Görsellerde yazı, harf ve rakam yok.
  - Örnek bir prompt, maskot için (hepsi `PROMPTLAR.md` dosyasında):

    > Tıkır adında küçük, tombul bir retro robot, tam boy, karşıdan, tam ortada. Kafası eski tüplü bir televizyon; ekranında hamurdan iki yuvarlak göz ve küçük bir gülümseme. Tepesinde ucu sarı toplu tek anten. Mavi gövde, kırmızı kollar, kısa kalın bacaklar, göğsünde kırmızı düğmeli küçük bir oyun kolu. Düz, simsiyah arka plan, yumuşak tek gölge. Yazı, harf, rakam olmasın. Oyun hamurundan stop motion sahne; parmak izi dokusu, canlı kırmızı, sarı, mavi, düz stüdyo ışığı.
- **Açılış videosu:**
  - Flow'da kapak görseli başlangıç karesi yapılarak Veo 3.1 Lite ile üretildi: 16:9, 720p, 8 saniye, 10 kredi.
  - Geri sararken takılmasın diye tarayıcıda 90 kareye ayrıldı (`kareler/`), geniş ekranda tuvale çiziliyor.
- **Görsel işleme:**
  - JPG'ler PowerShell System.Drawing ile kalite 82'ye indirildi; asıl dosyalar `yedek/` klasöründe.
  - Tıkır ile böceğin arka planı kesildi ve şeffaf WebP olarak kaydedildi: Tıkır 442 KB'tan 18 KB'a, böcek 64 KB'tan 7 KB'a indi.
  - Oyun karakterleri (uğur böceği, arı, sinek, karınca, güve, ateşböceği) Flow'da düz krom yeşili zemin üzerinde üretildi. Uğur böceğinin ve karıncanın siyah yerleri olduğu için siyah değil yeşil zemin seçildi. Dört böcek tek görselde 2×2 dizilip üretildi, sonra ayrıldı; böylece günlük hak az harcandı. Zemin tarayıcıda kesildi, her biri 192 px'lik şeffaf WebP oldu (7–11 KB). Asılları `yedek/` klasöründe.
  - Paylaşım kartı (`resimler/paylasim.jpg`) kapaktan ortadan kırpılmış 1200×630 bir görsel.

## Teknolojiler ve kütüphaneler

- **HTML, CSS, JavaScript**: `index.html`, `style.css`, `script.js`, `404.html`. Derleme adımı yok.
- **GSAP 3.15 + ScrollTrigger**:
  - açılış filmini kaydırmaya bağlar ve üç yazıyı sırayla gösterir;
  - başlıkları ve görselleri belirtir;
  - "Oyun geceleri" bölümünü sabitleyip sahneleri değiştirir;
  - ilerleme çizgisini ve menüdeki etkin bölümü günceller.
- **Lenis**: Kaydırmayı yumuşatır ve ScrollTrigger ile aynı saatte çalışır. Hareket azaltmayı seçenlerde başlamaz.
- **Matter.js 0.20.0**: KATIL harflerini ve Tıkır'ı fizik cisimlerine çevirir. Harfler düşer, çarpışır, tutulup fırlatılır. Sürükleme pointer olaylarıyla yapıldığı için sayfa kaydırması bozulmaz.
- **Düz JavaScript**: Bug Avı, Böcek İstilası ve Ateşböceği (canvas), oyun salonu, takvim ve .ics dosyası, Tıkır sürprizi, dar ekran menüsü.
- **Web Audio**: Oyun sesleri tarayıcıda sentezlenir; ses dosyası yok, düğmeye basılmadan çalmaz.
- **Hareket azaltma** (`prefers-reduced-motion: reduce`) seçiliyse:
  - Lenis başlamaz;
  - açılışta yalnızca kapak görseli durur;
  - bölümler hemen görünür;
  - böcek animasyonsuz yer değiştirir;
  - Böcek İstilası'nın sürüsü adım adım ilerler, parçacık ve sarsıntı yok; Ateşböceği'nde arka plan durur ve oyunun kaydığı başlamadan söylenir;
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
- **İkinci bir hata:** Başlıkların harf çözülmesi art arda iki kez tetiklenince, ikinci sefer yarım kalmış karışık yazıyı asıl yazı sanıyor ve başlık "Oyun salon5" gibi bozuk kalıyordu. Asıl yazı ilk seferde saklanarak düzeltildi. Bu efekt sonra sanat yönetimi turunda tamamen kaldırıldı: başlıklar artık yalnızca belirerek geliyor.
- **İlk hâlden son hâle en önemli tasarım değişikliği:** Sadeleştirme. İlk hâlde arayüz katmanı (köşe etiketleri, sayaçlar, açıklama yazıları, rozetler, üç ayrı makine değiştirme yolu) görsellerle yarışıyordu. Tek bir yön seçildi (Bauhaus) ve her öge için "Bunu silersem ziyaretçi gerçek bir bilgi kaybeder mi?" diye soruldu. Bir eylem yazısız anlaşılmaz olunca yazı geri eklenmedi; tasarım değiştirildi.
- **Kabul edilmeyen bir öneri:** Flow'un video için varsayılan önerisi Omni 1.2 Flash ve 360p idi. Film tam ekran oynadığı için 360p bulanık kalırdı; bunun yerine ders dosyasındaki Veo 3.1 Lite ve 720p seçildi.

## Zorluklar ve öğrendiklerim

- **Kaydırmayla sarılan video:** Akıcılık videonun anahtar karelerine bağlı; az anahtar kareli videoda geri sarma takılıyor. Kare dizisi bunu çözüyor ama sayfaya yaklaşık 4 MB ekliyor. Bu yüzden kareler yalnızca geniş ekranda yükleniyor, telefonda video kendisi oynuyor.
- **Sabitlenen bölüm:** ScrollTrigger sabitlenen bölümden sonra gelen tetikleyicileri doğru yerde başlatsın diye tetikleyiciler sayfa sırasına göre dizildi (`ScrollTrigger.sort()`).
- **Fizik:** Harflerin okunur bir kelime olarak düşmesi için düşme yüksekliği ve açısı ayarlandı. İlk sürümde harfler yan yatıp ters dönüyordu.
- **Sabit üst şerit:** Dev başlıkların üstünde okunur kalsın diye filmde altındaki görüntünün tersi renkte görünüyor, filmden sonra koyu zemin alıyor.
- **Kaydırılan makineler ve oyun:** Yatay kaydırma sayfayı aşağı kaydırmasın diye yatay tekerlek olayları rayda durduruluyor. Oyun sürerken alanda `touch-action: none` var; böylece uğur böceğini sürükleyen başparmak makineyi ya da sayfayı kaydırmıyor.
- **Yazısız yön gösterme:** Oklar ve "1 / 3" sayacı kaldırılınca sağda başka makine olduğu anlaşılsın diye sıradaki makinenin kenarı soluk hâlde görünür bırakıldı. Seçili olmayan makine `inert` olduğu için tıklamayı kendisi almıyor; tıklanan noktanın hangi makinenin üstüne düştüğü ölçülerek o makineye geçiliyor.

## Kaynaklar ve lisanslar

- [GSAP 3.15 ve ScrollTrigger](https://gsap.com/): GreenSock, ücretsiz standart GSAP lisansı. jsDelivr üzerinden.
- [Lenis](https://github.com/darkroomengineering/lenis): darkroom.engineering, MIT lisansı. jsDelivr üzerinden.
- [Matter.js 0.20.0](https://brm.io/matter-js/): Liam Brummitt, MIT lisansı. jsDelivr üzerinden.
- [Google Fonts](https://fonts.google.com/): Bricolage Grotesque ve Space Mono, SIL Open Font License 1.1.
- [Google Flow](https://flow.google.com/): Bütün görseller ve oyun karakterleri (Nano Banana 3) ve açılış videosu (Veo 3.1 Lite) bu proje için üretildi. Stok fotoğraf, logo ve gerçek insan yüzü kullanılmadı.
- Ders içeriği: [web.meozkan.com](https://web.meozkan.com/), YÖBİ2213, hafta 7–12.
