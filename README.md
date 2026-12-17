# Oyun Gezegeni

**Link:** https://keremkilic5-eng.github.io/proje/

**Hazırlayan:** Kerem (GitHub: keremkilic5-eng) · YÖBİ2213 Web Tasarımı ve Programlama, Işık Üniversitesi

## Fikir

Işık Üniversitesi oyun kulübünün tek sayfalık sitesi, oyun hamurundan yapılmış küçük bir retro uzay evreninde açılan kısa bir film gibi başlar. Ziyaretçi kaydırdıkça gezegende akşam geceye döner, oyun makinelerinin ışıkları yanar. Film bitince site aynı gezegenin üstünde oynanan bir oyun tahtasına dönüşür: her bölüm tahtada bir duraktır, kaydırdıkça maskot Tıkır hamur taşlarından yolda duraktan durağa yürür. Ziyaretçi sırayla kulübü (Sıra sende), üç oyun gecesini, takvimi ve üç makineli oyun salonunu görür; en sonda KATIL harflerini eliyle fırlatır. Tıkır eski bir televizyon kafalı hamur robottur: tahtada hem piyon hem ev sahibidir, ekranındaki yüzle tepki verir.

**Takvim kurgudur.** Kulüp bu ders projesi için tasarlandı; takvimdeki buluşmaların tarihleri ve saatleri uydurmadır. Kullanıcının kararıyla sayfada ayrıca etiketlenmez, bu not yalnızca burada durur. Telefon, e-posta gibi iletişim bilgisi verilmediği için sitede yok. "Kulübe katıl" bağlantısı dışarıdaki bir forma değil takvime götürür, çünkü gerçek bir başvuru adresi yok.

**Üyelerin oyunları** haritasındaki iki bağlantı (Floralis Deco, Hive) kullanıcının verdiği gerçek oyunlardır. Yapan üyenin adı verilmediği için kartlarda "Bir kulüp üyesinin oyunu" yazar.

## İmza etkileşimi

**Bug Avı** (Hafta 7 "Böceği yakala"): Oyun hamurundan bir böcek 30 saniye boyunca oyun salonu ekranında her saniye rastgele bir yere atlar. Böceğe tıklayınca ya da dokununca puan 1 artar, böcek ezilip başka yere sıçrar. Süre bitince puan ve tarayıcıda saklanan en iyi puan görünür, "Tekrar oyna" çıkar. Böcek bir `<button>` olduğu için klavyeyle de yakalanır. Bilgisayar tarihine "ilk gerçek bug" olarak geçen güveye (1947, Harvard Mark II) selam verir.

**Oyun salonu:** Sekmelerle (ya da ok tuşlarıyla) iki böcek oyunu daha seçilir; ekranda yalnızca seçili makine görünür. İkisi de canvas'a çizilir, en iyi puanları tarayıcıda saklanır, ekrandan çıkınca ya da sekme gizlenince duraklar.
- **Böcek İstilası:** Hamur böceklerden oluşan sürü 15 dalga halinde gelir. Altı tür var, her birinin kendi hareketi ve mermisi: karınca (düz top, 10), arı (titreyerek uçar, iğne, 20), ateşböceği (oyuncuya nişan alan ışık, 25), örümcek (üçlü yelpaze, 30), güve (dalgalanarak uçar, kıvrılan toz, 20), bombacı uğur böceği (yolda üçe bölünen bomba, 40). Her dalgada sürü büyür ve türler karışır; "Dalga N" yazısı 1,5 saniye görünür, sonra sürü tepeden iner. 15. dalgadan sonra yeni tur başlar: hız, ateş sıklığı ve mermi hızı her turda 1,15 katına çıkar (en çok 2 kat), puan sıfırlanmaz. Oklar ya da fare ile oynanır, uğur böceği kendiliğinden ateş eder, P duraklatır; telefonda alttaki "Sol" ve "Sağ" düğmeleri basılı tutulur. Zar kalkanlar her isabette parça parça kopar.
- **Ateşböceği:** Dokun, tıkla ya da boşluk: ateşböceği kanat çırpar, sarkan kabloların ve zar kulelerinin arasından geçer. Geçtikçe aralık daralır, hız artar. "Başla"dan sonra ateşböceği ilk dokunuşa kadar yerinde süzülür; oyuncu ne yapacağını yazı okumadan bulur.

Diğer etkileşimler:

- Kaydırmaya bağlı açılış filmi ve üzerinde sırayla beliren üç yazı (geçişlerde de okunsun diye gölgeli).
- **3B gezegen tahtası** (three.js): filmin son karesinden başlayan hamur tahta. Kaydırınca kamera yol boyunca ilerler, ışık ve gök duraktan durağa değişir. Tahtadaki her nesnenin aynı işi yapan, odaklanabilen bir HTML düğmesi var.
- **Gezegen haritası (menü):** Menü düğmesi hamur bir zar. Açılınca kamera tahtanın üstüne kalkar; duraklar yolun üstündedir, Tıkır'ın durduğu durakta sarı piyon, gezilen duraklarda damga, bulunan sırlar küçük işaret olarak görünür. Telefonda alttan açılan panel; dışına dokununca, aşağı çekince, Esc ya da geri hareketiyle kapanır.
- **Sıra sende:** Dev başlık, iki cümle ve televizyon kafalı Tıkır; ekranındaki yüz sahneye göre değişir.
- **Oyun geceleri:** Her gecenin ana öğesi Flow'da üretilmiş kendi görselidir (`kart-1`, `kart-2`, `kart-3`); 3B tahtada çerçeveli panolar olarak durur.
  - **Turnuva:** Ziyaretçinin üç oyundaki en iyi puanları hamur böceklere ve Tıkır'a karşı eşleşme olarak görünür; oyunun adına basınca o oyun açılır.
  - **Masa oyunu gecesi:** Panonun yanında gerçek bir zar: kare yüz, 3×3 düzende noktalar; basınca kısa bir dönüşle 1–6 arası rastgele bir yüze düşer (hareket azaltmada dönmeden değişir).
  - **Game jam:** Monitörde bu sitenin gerçek Ateşböceği kodu kayar. Kırmızı "Derle" tuşuna basınca birkaç saniyelik oynanabilir ilk sürüm monitörde açılır, "Oyna" salondaki makineye götürür.
- **Üyelerin oyunları:** CSS ile kurulmuş eğik bir gezegen haritası (kütüphane yok). Sürükleyince döner ve eğilir, bırakınca yavaşça durur, boştayken çok yavaş döner. Hamur iğneler gerçek bağlantılardır, yeni sekmede açılır; üstüne gelince ya da klavyeyle odaklanınca iğne yükselir, kart açılır. Altında aynı bağlantıların düz listesi var.
- Takvim: ay görünümü; kare, daire ve üçgen hem lejant hem tür süzgeci; "Takvimime ekle" ile .ics dosyası.
- Kaydırma oranını gösteren sarı çizgi ve menüde etkin bölüm.
- Tıkır her tıklamaya tepki verir, üçüncüde döner ve konuşur.
- Üç sır: Konami dizisi, Tıkır'ın üçüncü tıklaması ve Katıl'da Tıkır'a hızla çarpan bir harf. Bulunanlar haritada işaret olur.
- Matter.js ile düşen KATIL harfleri ve ok tuşlarıyla sürülen Tıkır; altında sıradaki buluşma ve "Takvimime ekle".
- Varsayılanı kapalı, tarayıcıda sentezlenen oyun sesleri.
- Tıkır'lı 404 sayfası.

## 17 Aralık: oynanan tahta evreni (ne değişti)

Bu tur, kullanıcının "Creative Developer" promptuyla yapıldı. Film, takvim programı, üç oyun ve kayıt anahtarları olduğu gibi kaldı.

- Filmden sonraki bölümler 3B bir oyun tahtasının durakları oldu (three.js 0.187.0). Modeller indirilmedi; her şey basit şekillerden kodda kuruldu.
- Menü "Gezegen haritası"na dönüştü; masaüstünde yazılı bağlantılar üst şeritte kaldı.
- Kulüp bölümü "Sıra sende" oldu: beş nesne, rol bulmacası, Tıkır'ın televizyon ekranı, uydurma Instagram profili.
- Üç oyun gecesi oynanır sahnelere dönüştü: turnuva eşleşmeleri ve kupa, zar atılan masa, derlenen game jam oyunu.
- Etkileşimli sahnelerde başlıklar küçüldü; dev başlık yalnızca açılışta ve Katıl'da.
- Kütüphane sayısı üçte kalsın diye Lenis çıkarıldı.
- 3B kurulamayan her durumda (WebGL yok, cihaz zayıf, bağlam kayboldu, hareket azaltma) aynı içerik ve eylemler 2.5B sürümde (HTML, CSS, görseller) çalışır.

## 17 Aralık akşamı: REVIZYON (ne değişti)

- **Kaldırılanlar:** rol bulmacası, "Sana uyan gece", Kulüp'teki takvim ve Instagram bağlantıları (Instagram tamamen çıktı), "Filmi geç" düğmesi, jam bölümündeki imza satırı ve sayfa altı (footer). Yapay zekâ ile üretilen görsellerin notu artık bu dosyada duruyor.
- **Zarlar** (menü ve masa) gerçek zar gibi: kare, kırık beyaz yüz, eşit koyu noktalar, 3×3 düzen.
- **Emoji görünümlü düz nesneler** kaldırıldı; oyun gecelerinin ana öğesi Flow görselleri.
- **Takvim:** "Kesinleşmedi" etiketleri kaldırıldı (kullanıcının kararı; takvim kurgudur).
- **Katıl:** KATIL harflerinin üstündeki boşluk gitti; harfler her genişlikte ve pencere boyutu değişince de K-A-T-I-L sırasıyla düşer; altında "Kulübe katıl" bağlantısı var.
- **Oyun salonu:** seçili olmayan makineler görünmez, sağ kenardan taşma yok; Bug Avı böceği masaüstünde en az 72, telefonda en az 56 px.
- **Böcek İstilası** baştan yazıldı (yukarıda).
- **Yeni bölüm:** Üyelerin oyunları haritası, menüde "Harita".
- **Bütün bölüm başlıkları** dev ölçüde; bölüm başına en çok iki kısa cümle.

## 17 Aralık gecesi: çıkarma turu (ne değişti)

Kullanıcının "Art of Subtraction" promptuyla yapıldı: yeni özellik eklenmedi, her öğe "gerekli mi?" diye soruldu. Ziyaretçiye ne yapacağı söylenmez; nesneler tepkileriyle kendini anlatır, ayrıntı ilgi gösterilince açılır.

- **Film:** ikinci yazı tek satıra indi: "Turnuva. Masa. Game jam." (üç yazı kuralı korunuyor; videonun çalışması değişmedi).
- **İlerleme çizgisi:** üstündeki durak çentikleri kaldırıldı; çizgi tek başına yeterli.
- **Turnuva:** her satırdaki ayrı "Oyna" düğmesi kalktı; oyunun adı düğmenin kendisi, üstüne gelince sarıya döner ve hafifçe kayar.
- **Game jam:** salondaki üç oyunu tekrar eden düğmeler kaldırıldı; tek oyun yolu "Derle" ve monitör. Pano masanın arkasından yanına alındı, görseli monitör kapatmıyor.
- **Tıkır:** gece duraklarında kameraya poz vermiyor, o gecenin panosuna dönüp bakıyor; ziyaretçi onun omzunun üstünden görür (kapaktaki gibi). Gökteki gemi artık sürekli sallanmıyor.
- **Takvim:** açıklama ve "Takvimime ekle" fareyle bakanlar için yalnızca sıradaki, seçilen ya da üstüne gelinen buluşmada görünür (yer ayrılı kalır, liste kaymaz; klavyeyle gelince açılır; dokunmatikte hepsi görünür). Panel daha koyu, arkadaki tahta okumayı bozmuyor.
- **Oyun salonu:** 1947 güvesi notu her zaman görünen bir paragraf değil; ilk Bug Avı oyununun sonunda bir kez söylenir. Sekmeler oyun ekranının üst kenarıyla hizalandı.
- **Üyelerin oyunları:** "İğneye bas…" yönergesi ve kartlardaki "Bir kulüp üyesinin oyunu" satırı kaldırıldı (başlık bunu zaten söylüyor). Fareli geniş ekranda iğneler bağlantının kendisi; düz liste yalnızca telefonda görünür.
## 17 Aralık gece yarısı: duraklarda Tıkır'ın oyuncakları (ne değişti)

Kullanıcı, 3B tahtadaki durakların sıkıcı kaldığını, her durakta Tıkır'ın dokunabileceği şeyler olmasını istedi; yazılara ve düğmelere dokunulmadı.

- **Sıra sende:** Tıkır'ın önüne beş hamur alet geri geldi (oyun kutusu, oyun kolu, kupa, bilgisayar, soru kutusu). Basınca Tıkır aleti eline alır ve onun durağına yürür: oyun kolu oyun salonuna, kupa turnuvaya, kutu masa gecesine, bilgisayar game jam'e, soru kutusu takvime. Kulübe dönünce aleti yerine koyar.
- **Turnuva:** Görselli pano yerine üç basamaklı hamur kürsü. 1. basamakta Bug Avı'nın böceği, 2.'de Böcek İstilası'nın kare kare böceği, 3.'de Ateşböceği; basınca o oyun açılır.
- **Masa oyunu gecesi:** Yuvarlak masada üç kapalı kart ve zar. Her kart takvimdeki bir masa oyunu gecesidir; çevrilince yüzünde günü, saati ve adı görünür, Tıkır da tarihi söyler.
- **Game jam:** Pano kalktı. Derle'ye basınca Tıkır kollarını kaldırıp tezahürat eder; derlenen ateşböceği tezgâhın üstünde uçar, Tıkır gözüyle izler.
- **Takvim ve oyun salonu:** Listede bir buluşmanın üstüne gelince Tıkır o günün taşına zıplar; salonda seçilen makineye döner.
- Görünmez dokunma alanları yalnızca 3B dünyada vardır; 2.5B sürüm (hareket azaltma, WebGL yok) eskisi gibi görselleri gösterir. Telefonda çizim çağrısı 16–19 (sınır 30).

## Görsel dil

- **Tarz:** Sinematik / 3D (Hafta 9, tarz 08). Siyaha yakın zemin, kırık beyaz yazı, bölüm başına en çok iki cümle. İlham: igloo.inc (kaydırınca ilerleyen film, sabitlenen sahneler) ve bruno-simon.com (elle itilip fırlatılan dünya, klavyeyle sürülen karakter, gezilebilen 3B dünya).
- **Neden bu tarz:** Bir oyun kulübü okunmaktan çok oynanmak ister. Oyun hamuru oyuncak hissi verir, koyu zemin de görselleri ve oyun ekranlarını öne çıkarır. Tahta fikri sayfanın kendisini bir oyuna çevirir: kaydırmak, piyonu ilerletmektir.
- **Sanat yönetimi: Bauhaus oyuncak kutusu.** Üç ana renk ve üç ana biçim; her birinin tek görevi var. Turnuva kırmızı kare, masa oyunu mavi daire (yuvarlak masa), game jam sarı üçgen. Bu biçimler sahne başlıklarında, takvimde, haritada ve Katıl bölümünde aynı anlamı taşır. Bilgi taşımayan yazılar kaldırıldı; anlam renk ve biçimle verilir.
- **3B tahta:** Tıkır, taşlar, zar, gece panolarının çerçeveleri, tezgâh ve makineler yuvarlak kutu, kapsül, küre ve silindirlerden kuruldu. Malzeme yüksek pürüzlü hamur, üstünde tarayıcıda çizilen küçük parmak izi dokusu var; renkler çalışırken CSS'teki beş değişkenden okunur. Işık duraktan durağa değişir: kulüpte sıcak sarı, turnuvada kırmızı, masada sarı, game jam'de mavi, Katıl'da şafak.
- **Renkler** (`resimler/kapak.jpg` görselinden ölçüldü):

  | Değişken | Hex | Görev |
  |---|---|---|
  | `--zemin` | `#0B0E14` | arka plan |
  | `--yazi` | `#F4EFE6` | metin (zeminde 17:1), üzerine gelme hâli |
  | `--kirmizi` | `#BC3A33` | eylem: birincil düğmeler; turnuva karesi |
  | `--sari` | `#F0C030` | "şimdi, burada": seçili, etkin, odak, ilerleme, puan, bugün; game jam üçgeni |
  | `--mavi` | `#3D8CC4` | üçlünün işaret rengi: masa oyunu dairesi, harfler |

- **Yazı tipleri:** Bricolage Grotesque bütün sözcüklerde (başlık 800, gövde 400), Space Mono yalnızca sayılarda ve verilerde (puan, süre, takvim günleri, saatler, monitördeki kod). Dört yazı boyu: anıt başlık, bölüm başlığı, öncü cümle, metin. İkisi de Google Fonts'tan geliyor ve Türkçe harfleri destekliyor.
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
  - ilerleme çizgisini, menüdeki etkin bölümü ve tahtadaki durağı günceller; 3B dünya da GSAP'in tek saatiyle çizilir.
- **three.js 0.187.0**: filmden sonraki 3B gezegen tahtası. `index.html`'deki import map ile ES modülü olarak gelir; yalnızca çekirdek, `RoundedBoxGeometry` ve `BufferGeometryUtils` kullanılır. Film başlamadan yüklenmez: sayfa yüklendikten sonra boşta ya da film yarıyı geçince gelir.
  - Kademeler: güçlü cihazda tam sahne (gölgeli, piksel oranı en çok 2); telefonda sade sahne (gölgesiz, en çok 1,5); WebGL yoksa, cihaz zayıfsa ya da hareket azaltma seçiliyse 2.5B sürüm.
  - İlk karelerde hız ölçülür; sahne yavaşsa önce çözünürlük düşer, o da yetmezse sayfa 2.5B'ye geçer. Bağlam kaybolursa da 2.5B'ye geçilir, bütün geometri, malzeme ve dokular bırakılır.
  - Film sürerken (tuval henüz görünmezken) ya da sekme gizliyken çizim durur.
- **Matter.js 0.20.0**: KATIL harflerini ve Tıkır'ı fizik cisimlerine çevirir. Harfler düşer, çarpışır, tutulup fırlatılır. Sürükleme pointer olaylarıyla yapıldığı için sayfa kaydırması bozulmaz.
- **Lenis çıkarıldı (17 Aralık):** Dersin "en çok üç kütüphane" kuralı için three.js eklenirken Lenis kaldırıldı; sayfa artık tarayıcının kendi kaydırmasıyla kayar.
- **Düz JavaScript**: Bug Avı, Böcek İstilası ve Ateşböceği (canvas), oyun salonu, takvim ve .ics dosyası, Tıkır'ın ekranı (küçük bir canvas), zar, gezegen haritası ve üyelerin oyunları haritası (CSS 3B, sürükleme ve atalet).
- **Web Audio**: Oyun sesleri tarayıcıda sentezlenir; ses dosyası yok, düğmeye basılmadan çalmaz.
- **Hareket azaltma** (`prefers-reduced-motion: reduce`) seçiliyse:
  - 3B dünya kurulmaz; aynı içerik 2.5B sürümde;
  - açılışta yalnızca kapak görseli durur;
  - bölümler hemen görünür, oyun geceleri alt alta dizilir;
  - böcek animasyonsuz yer değiştirir;
  - Böcek İstilası'nın sürüsü adım adım ilerler, parçacık ve sarsıntı yok; Ateşböceği'nde arka plan durur ve oyunun kaydığı başlamadan söylenir;
  - zar sonucu dönmeden gelir; üye haritası eğik ama sabit durur, iğneler yine tıklanır;
  - harfler sabit durur.
- **Dar ekran** (768 px altı): Video kendi kendine döngüde oynar, oyun geceleri alt alta dizilir, harita alttan açılan panele dönüşür.

## Ölçümler ve sınama (17 Aralık, yerel sunucu)

**Çizim çağrıları** (durak başına; masaüstü gölgeli, gölge geçişi dahil; telefon gölgesiz, piksel oranı 1,25):

| Durak | Masaüstü 1920×1080 | Telefon 390×690 |
|---|---|---|
| Filmden tahtaya geçiş | 29 | 14 |
| Sıra sende | 35 | 19 |
| Turnuva | 28 | 16 |
| Masa oyunu gecesi | 21 | 14 |
| Game jam | 31 | 19 |
| Takvim | 23 | 12 |
| Oyun salonu | 20 | 14 |
| Katıl | 11 | 9 |

Telefonda bütün duraklar 30 çizim çağrısı bütçesinin altında. Üçgen sayısı telefonda 84–90 bin, masaüstünde gölgeyle 150 bin civarı.

**Kare hızı** (bu bilgisayar: tümleşik Intel UHD grafik, 1536×730):
- Tarayıcı 3B olmadan saniyede yaklaşık 55 kare veriyor (ortanca kare 18 ms).
- 3B tahtada ortalama 45–49 kare/sn ölçüldü; ortanca kare yine 18 ms, ara sıra 36 ms'lik kareler var. Kalite testi bu bilgisayarda piksel oranını 1,25'ten 1'e indirdi.
- Game jam durağı ilk ölçümde 29 kare/sn'deydi: monitördeki kod her karede baştan yazılıyor, dokusu her karede yeniden yükleniyordu. Kod bir kez ayrı bir tuvale yazılıp monitöre yalnızca kaydıkça kopyalanınca 45 kare/sn'ye çıktı.
- Oturumun başında bilgisayarın belleği azken tarayıcı, üstünde hiçbir şey çizilmeyen 404 sayfasında bile 38–42 karede kalıyordu.
- Masaüstünde 60 kare/sn bu bilgisayarda doğrulanamadı; daha güçlü bir bilgisayarda Chrome DevTools > Performance ile bakılmalı.

**Boyutlar** (GitHub Pages dosyaları gzip ile gönderir):
- `script.js` yaklaşık 187 KB (gzip yaklaşık 61 KB). Bunun 3B bölümü yaklaşık 59 KB (gzip 20 KB), geri kalanı 128 KB (gzip 42 KB).
- three.js jsDelivr'den gelir, yalnızca 3B kurulacaksa ve filmden sonra: `three.module.min.js` ve `three.core.min.js`, açılmış hâlleri toplam yaklaşık 795 KB.
- `style.css` 49 KB (gzip 13 KB), `index.html` 26 KB (gzip 6 KB).
- Görseller: film kareleri 90 WebP, 4,2 MB (yalnızca geniş ekranda; bu turda değişmedi). Açılışta gelen diğer görseller yaklaşık 180 KB. Bu turda yeni görsel eklenmedi.

**Sınama:**

| Koşul | Sonuç |
|---|---|
| 1536×730, fare ve klavye | Bütün duraklar, harita (bağlantılar, Esc, dışarı tıklama, geri), Sıra sende, Derle ve mini oyun, "Oyna" düğmeleri ve sırlar çalıştı. Konsolda hata yok. |
| 1920×1080 | Düzen ve kadraj doğru, yatay taşma yok. Yavaş grafik işlemcide kalite testi piksel oranını 1'e indirdi. |
| 900 px | Sağ kenardaki bir 3B düğme sayfayı yana taşırıyor, kenardaki nesneler kesiliyordu; ikisi de düzeltildi. |
| 390 px, dokunma | Alttan açılan harita (durak başına 52 px), aşağı çekince ve dışarı dokununca kapanma, yatay kaydırma yok, 44 px'ten küçük hedef yok. Dokunma olayları tarayıcıda üretilerek denendi. |
| Hareket azaltma | 3B kurulmuyor, geceler alt alta, zar sonucu anında geliyor, hata yok. (REVIZYON sonrası bu satır tarayıcıda yeniden denenmedi; kod yolları gözden geçirildi.) |
| WebGL bağlamı kaybı | Sayfa aynı içerik ve eylemlerle 2.5B'ye dönüyor. |
| Ekran okuyucu yoklaması | Chrome'un erişilebilirlik ağacında: harita "Gezegen haritası" adlı bir diyalog, duraklar "Film, gezildi" gibi okunuyor, etkin durak `aria-current="location"`; Sıra sende sonucu, turnuva, masa ve jam durumları canlı bölgede duyuruluyor; oyun salonunda sekmeler, "Başla" ve "Ses" adlarıyla okunuyor. Bu yoklamada 3B düğmelerin adlarının boş kaldığı bulundu ve düzeltildi (aşağıda). Gerçek bir ekran okuyucuyla (NVDA, TalkBack) denenmedi. |

**REVIZYON sınaması (17 Aralık akşamı, yerel sunucu):**

| Koşul | Sonuç |
|---|---|
| 1536×730 | Gece panoları ve zar kadrajı ayarlandı; zar 1–6 arası rastgele düşüyor, durum yazısı duyuruluyor. Oyun salonunda yalnızca seçili makine görünüyor, yatay taşma yok. Böcek İstilası başlıyor, "Dalga 1" yazısından sonra sürü iniyor. Üye haritası sürükleyince dönüyor, bırakınca yavaşlıyor, iğne üstünde kart açılıyor. KATIL harfleri sırayla, üstünde boşluk yok. |
| 390 px | Yatay kaydırma yok; 44 px'ten küçük hedef yok (Hive bağlantısı 42 px'ti, düzeltildi). Salon sekmeleri tek satırda, "Sol"/"Sağ" düğmeleri 56 px ve uğur böceğini yürütüyor. Harita 40° eğik, kendiliğinden dönmüyor. 3B tahtada 10 çizim çağrısı. |
| 390 → 700 → 390 px | KATIL harfleri her genişlikte K-A-T-I-L sırasında yeniden kuruluyor. |
| 768–1023 px | Menüdeki altı bağlantı ve zar tek satıra sığıyor. |
| Android telefon | Elde yoktu, denenemedi. |
| Lighthouse | Yayından sonra yayındaki adreste çalıştırılacak. |

## Masa oyunları: doğrulama

Kerem'in GitHub'daki masa oyunları sitede bir "üyelerin masası" olarak yer alacaktı. 17 Aralık 2026'da `keremkilic5-eng` hesabının bütün depoları (1 açık, 4 özel), kuruluşlar (yok) ve GitHub kod araması tarandı; üçü de bulunamadı. Doğrulanmamış oyun sitede yer almaz; bağlantılar gelince denenip eklenecek.

| Oyun | Oynanabilir adres | Kaynak | Köken (kullanıcının söylediği) | Oyuncu sayısı | Nasıl denendi | Tarih | Sitede |
|---|---|---|---|---|---|---|---|
| Floralis | bulunamadı | bulunamadı | Kerem'in oyunu | bilinmiyor | GitHub'da arandı | 17.12.2026 | yok |
| Hive uyarlaması | bulunamadı | bulunamadı | Uyarlama · Orijinal oyun: Hive (John Yianni) | bilinmiyor | GitHub'da arandı | 17.12.2026 | yok |
| 9 Tile Panic uyarlaması ("lamp") | bulunamadı | bulunamadı | Uyarlama · Orijinal oyun: 9 Tile Panic (Oink Games) | bilinmiyor | GitHub'da arandı | 17.12.2026 | yok |

## Yapay zekâ ile nasıl çalıştım

- **Araçlar:** Google Flow (görseller ve video) ve Claude Code. Claude Code kodu yazdı, Flow'u tarayıcıda kullandı, her adımı tarayıcıda açıp sınadı.
- **Yöntem:** `AGENTS.md` kuralları ve `PROJE.md` yapım planı izlendi. Her seferinde tek adım yapıldı, adım tarayıcıda çalışınca işaretlendi.
- **En işe yarayan promptlar:**
  1. **Maskot promptu:** Tıkır'ın kafasını, gövde renklerini, anteni ve göğsündeki oyun kolunu tek tek tarif ediyor. Bu yüzden sonraki bütün görsellerde aynı robot çıktı.
  2. **Gece görseli** ("Ekteki sahnenin aynısı: aynı açı, aynı kompozisyon… Yalnızca ışık değişsin"): Kapağın birebir gece hâlini verdi, Bug Avı'nın arka planı oldu.
  3. **Video promptu:** Konu, Eylem, Stil, Kamera ve Ses başlıklarıyla yazıldı. Tek çekimde akşamdan geceye dönen, makine ekranları sırayla yanan bir film çıktı.
  4. **Tahta evreni promptu** (17 Aralık, "Creative Developer"): Önce korunacakları tek tek sayıyor (film, takvim, üç oyun ve kayıt anahtarları), sonra iki kararı açıkça veriyor (three.js ve uydurma Instagram), her bölüm için hedefi ve bir sınama tablosu istiyor. Korunacaklar listesi sayesinde büyük değişiklikte çalışan hiçbir şey bozulmadı.
- **Ajanın bir hatası ve düzeltmesi:** KATIL harflerinin ilk sürümünde sert fırlatılan bir harf duvarın üstünden aşıp alandan sonsuza kadar kayboldu. Tarayıcıda sınarken fark edildi. Düzeltme:
  - çok yukarıda görünmez bir tavan eklendi;
  - cisimlerin hızı sınırlandı;
  - alandan düşen olursa yukarıdan geri bırakılıyor.
- **İkinci bir hata:** Başlıkların harf çözülmesi art arda iki kez tetiklenince, ikinci sefer yarım kalmış karışık yazıyı asıl yazı sanıyor ve başlık "Oyun salon5" gibi bozuk kalıyordu. Asıl yazı ilk seferde saklanarak düzeltildi. Bu efekt sonra sanat yönetimi turunda tamamen kaldırıldı: başlıklar artık yalnızca belirerek geliyor.
- **Tahta turundaki hata: yanlış "yavaş cihaz" alarmı.** 3B dünya, yavaş cihazda kendini kapatsın diye ilk 60 karenin süresini ölçüyordu. Bu bilgisayarda ölçüm sahneyi yavaş sanıp 3B'yi kapattı. Tarayıcıda ölçerek nedeni bulundu: sahne hiç çizilmeden, gölgesiz ya da düşük çözünürlükte de aynı 40 kare/sn çıkıyordu; boş 404 sayfası bile 38 kare/sn'de kalıyordu. Yavaş olan sahne değil, tarayıcının kendi sınırıydı. Düzeltme: sahne kurulmadan önce boş karenin süresi ölçülüyor (ortanca alınıyor, yükleme sırasındaki birkaç uzun kare tabanı şişirmesin); sahne ancak bu tabanın 1,3 katından da yavaşsa önce çözünürlük düşüyor, o da yetmezse 2.5B'ye geçiliyor.
- **Son sınamada bulunan iki hata daha:**
  - 3B düğmelerin görünümü `visibility: hidden` ile saklanırken ekran okuyucunun okuduğu gizli adları da saklanmıştı; "Zarı at", "Kupayı kaldır" gibi düğmeler 3B'de adsız kalıyordu. Erişilebilirlik ağacına bakınca fark edildi; artık yalnızca görünüm saklanıyor.
  - Tıkır'ın konuşma kutusu, tahtadaki Tıkır ekrandan çıkınca (Takvim'den sonra) sayfanın en altına düşüyordu; Katıl'daki harf sırrının mesajı görünmüyordu. Kutu o duraklarda köşedeki yerine dönüyor.
- **İlk hâlden son hâle en önemli tasarım değişikliği:** Sadeleştirme. İlk hâlde arayüz katmanı (köşe etiketleri, sayaçlar, açıklama yazıları, rozetler, üç ayrı makine değiştirme yolu) görsellerle yarışıyordu. Tek bir yön seçildi (Bauhaus) ve her öge için "Bunu silersem ziyaretçi gerçek bir bilgi kaybeder mi?" diye soruldu. Bir eylem yazısız anlaşılmaz olunca yazı geri eklenmedi; tasarım değiştirildi. Son turda aynı fikir bir adım ileri gitti: bölümler okunan kutular olmaktan çıkıp oynanan bir tahtanın durakları oldu.
- **Kabul edilmeyen bir öneri:** Flow'un video için varsayılan önerisi Omni 1.2 Flash ve 360p idi. Film tam ekran oynadığı için 360p bulanık kalırdı; bunun yerine ders dosyasındaki Veo 3.1 Lite ve 720p seçildi.

## Zorluklar ve öğrendiklerim

- **Kaydırmayla sarılan video:** Akıcılık videonun anahtar karelerine bağlı; az anahtar kareli videoda geri sarma takılıyor. Kare dizisi bunu çözüyor ama sayfaya yaklaşık 4 MB ekliyor. Bu yüzden kareler yalnızca geniş ekranda yükleniyor, telefonda video kendisi oynuyor.
- **Sabitlenen bölüm:** ScrollTrigger sabitlenen bölümden sonra gelen tetikleyicileri doğru yerde başlatsın diye tetikleyiciler sayfa sırasına göre dizildi (`ScrollTrigger.sort()`).
- **Fizik:** Harflerin okunur bir kelime olarak düşmesi için düşme yüksekliği ve açısı ayarlandı. İlk sürümde harfler yan yatıp ters dönüyordu.
- **Sabit üst şerit:** Dev başlıkların üstünde okunur kalsın diye filmde altındaki görüntünün tersi renkte görünüyor, filmden sonra koyu zemin alıyor.
- **Kaydırılan makineler ve oyun:** Yatay kaydırma sayfayı aşağı kaydırmasın diye yatay tekerlek olayları rayda durduruluyor. Oyun sürerken alanda `touch-action: none` var; böylece uğur böceğini sürükleyen başparmak makineyi ya da sayfayı kaydırmıyor.
- **Yazısız yön gösterme:** Oklar ve "1 / 3" sayacı kaldırılınca sağda başka makine olduğu anlaşılsın diye sıradaki makinenin kenarı soluk hâlde görünür bırakıldı. Seçili olmayan makine `inert` olduğu için tıklamayı kendisi almıyor; tıklanan noktanın hangi makinenin üstüne düştüğü ölçülerek o makineye geçiliyor.
- **3B nesnelerin HTML düğmeleri:** Her 3B nesnenin üstünde görünmez, odaklanabilen bir düğme var ve her karede nesnenin ekrandaki yerine taşınıyor. İlk sürümde düğmeler `position: fixed` idi; ama sabitlenen bölüm dönüştürüldüğü için içindeki "fixed" ekrana değil bölüme göre konumlandı ve düğmeler nesnelerden kaydı. Düğmeler sahnenin kutusuna göre `absolute` yapıldı. Ekran kenarına taşan bir düğme sayfayı yana kaydırmasın diye de `main` yanlardan `overflow-x: clip` ile kırpıldı.
- **Kadraj:** Kamera duraklarına ilk yerleştirildiğinde Tıkır turnuvada kürsünün önüne geçiyor, masada ekranın kenarında kesiliyor, game jam'de yazıların üstüne biniyordu. Her durakta ekran görüntüsü alınarak Tıkır sahnenin yanına alındı. Kareye yakın ekranlarda (tablet, 900 px) kamera ekran oranına göre kademeli olarak geri çekiliyor.

## Kaynaklar ve lisanslar

- [GSAP 3.15 ve ScrollTrigger](https://gsap.com/): GreenSock, ücretsiz standart GSAP lisansı. jsDelivr üzerinden.
- [three.js 0.187.0](https://threejs.org/): three.js yazarları, MIT lisansı. jsDelivr üzerinden; çekirdek, `RoundedBoxGeometry` ve `BufferGeometryUtils`.
- [Matter.js 0.20.0](https://brm.io/matter-js/): Liam Brummitt, MIT lisansı. jsDelivr üzerinden.
- [Google Fonts](https://fonts.google.com/): Bricolage Grotesque ve Space Mono, SIL Open Font License 1.1.
- [Google Flow](https://flow.google.com/): Bütün görseller ve oyun karakterleri (Nano Banana 3) ve açılış videosu (Veo 3.1 Lite) bu proje için üretildi. Stok fotoğraf, logo ve gerçek insan yüzü kullanılmadı.
- Lenis (darkroom.engineering, MIT) önceki sürümlerde kullanıldı, 17 Aralık'ta çıkarıldı.
- Ders içeriği: [web.meozkan.com](https://web.meozkan.com/), YÖBİ2213, hafta 7–12.
