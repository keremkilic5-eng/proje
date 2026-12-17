# ELESTIRI.md — Tasarım ve kullanılabilirlik eleştirisi (Hafta 12, Seviye 5)

Değişiklikten önce yazıldı (17 Aralık 2026). Site masaüstünde (1536×730) ve 390 px telefon görünümünde baştan sona kaydırıldı, kodu satır satır okundu. Her madde şunu söyler: sorun ne, neden sorun, ziyaretçiyi nasıl etkiliyor, bir tasarımcı ne yapardı, öncelik. **[N]** nesnel kullanılabilirlik sorunu, **[Ö]** öznel estetik tercih.

## 1. Kritik

**K1. Katıl bölümü çıkmaz sokak. [N]**
- Sorun: Bölümün adı "Katıl", ama katılmanın hiçbir yolu yok: bağlantı, tarih, yer ya da sonraki adım yok. Harfler oynanıyor, sonra sayfa bitiyor.
- Neden: Sitenin hedef kitlesi (PROJE.md: "kulübe katılmayı düşünen öğrenciler") asıl işini tamamlayamıyor. Nielsen 3 (kullanıcı denetimi) ve "görev tamamlama" ilkesi.
- Etkisi: En güçlü çağrı boşa düşüyor; ziyaretçi eğlenip bir şey yapmadan çıkıyor.
- Tasarımcı ne yapardı: Bölüme somut bir sonraki adım koyar: "Sıradaki buluşma" kartı, takvime bağlantı, takvimine ekle düğmesi. İletişim bağlantıları gelince aynı yere eklenir. Bilgi uydurulmaz.

**K2. Etkinlik bilgisi hiç yok. [N]**
- Sorun: Kitlenin ikinci yarısı "etkinlikleri merak edenler", ama sitede tek bir tarih yok.
- Neden: Bilgi kokusu (information scent) kopuk: "Oyun geceleri" bölümü etkinlik türlerini anlatıyor ama "ne zaman?" sorusunu cevapsız bırakıyor.
- Tasarımcı ne yapardı: Ay görünümlü, türe göre süzülebilen, sıradaki etkinliği öne çıkaran bir takvim. Kesinleşmemiş tarihler açıkça işaretlenir.

## 2. Yüksek

**Y1. Açılış filminin uzunluğu belirsiz, atlanamıyor. [N]**
- Sorun: Masaüstünde film 400vh (yaklaşık dört ekran). Kaydırma çağrısı ancak filmin sonunda çıkıyor; ilk ekranda "aşağı kaydır" ipucu yok. Filmi geçmenin tek yolu klavyedeki "İçeriğe geç" bağlantısı.
- Neden: Nielsen 1 (sistem durumunun görünürlüğü) ve 3 (kullanıcı denetimi ve özgürlüğü). Siteye ikinci kez gelen biri her seferinde filmi izlemek zorunda.
- Tasarımcı ne yapardı: İlk kareden itibaren küçük bir kaydırma göstergesi ve "Filmi geç" düğmesi. Filmin kendisi değişmez (AGENTS.md kuralı).

**Y2. Bug Avı ekranı dizüstü ekranına sığmıyor. [N]**
- Sorun: 730 px yüksekliğinde bölüm 1058 px; başlık ve paragraf görünürken oyun alanının alt kısmı ekran dışında. "Başla"ya basan ziyaretçi böceğin bir kısmını göremeyebiliyor.
- Neden: Fitts yasası ve görünürlük: hedef görünmüyorsa vurulamaz.
- Tasarımcı ne yapardı: Oyun dolabının yüksekliğini ekran yüksekliğine bağlar, başlığı bu bölümde küçültür, oyun başlarken dolabı ekrana ortalar.

**Y3. Sahte düğme: Oyun geceleri noktaları. [N]**
- Sorun: Sağdaki üç nokta düğme gibi görünüyor ama tıklanmıyor, 12 px boyunda ve ekran okuyucudan gizli.
- Neden: Gösterge (signifier) ile işlev uyuşmuyor; ziyaretçi tıklar, bir şey olmaz (Nielsen 4, tutarlılık).
- Tasarımcı ne yapardı: Noktaları 44 px dokunma alanlı gerçek düğmeler yapar, tıklanınca o sahneye gider.

**Y4. Menü nerede olduğunu söylemiyor. [N]**
- Sorun: Menüde etkin bölüm işaretlenmiyor. Bölüm adı yalnızca sol kenarda dikey, 16 px, kolay kaçan HUD'da.
- Neden: Nielsen 1, "hatırlamak yerine tanıma".
- Tasarımcı ne yapardı: Etkin bağlantıyı görsel olarak işaretler ve `aria-current` verir.

**Y5. Başlık, maskotla çarpışıyor. [Ö, okunurluğu etkiliyor]**
- Sorun: 1536 px'te "Gezegeni" kelimesi Tıkır'ın koluna değiyor.
- Neden: Gestalt figür-zemin: iki odak noktası üst üste binince ikisi de zayıflıyor.
- Tasarımcı ne yapardı: Başlığın en büyük boyunu biraz küçültür, sol yarıda tutar.

## 3. Orta

**O1. Telefonda gereksiz ve örten şeyler. [N]**
- Katıl ipucu telefonda "klavyede ok tuşlarıyla" diyor; dokunmatik cihazda anlamsız bilgi (bilişsel yük).
- Köşedeki Tıkır telefonda ipucu yazısının ve oyun alanının köşesini örtüyor.
- Çözüm: İpucu cihaza göre değişir (`hover` ve `pointer` sorgusu). Köşe Tıkır'ı oyun ve takvim bölümlerinde çekilir.

**O2. Tıkır'ın sürprizi ilk iki tıklamada tepki vermiyor. [N]**
- Sorun: Üç tıklama gerekiyor ama birinci ve ikinci tıklama hiçbir şey yapmıyor; "bozuk mu?" hissi.
- Çözüm: Her tıklamaya küçük bir tepki ("Tık.", "Tık tık.") verir, üçüncüde sürpriz gelir. Nielsen 1 (geri bildirim).

**O3. Telefon menüsünde odak yönetimi yok. [N]**
- Menü açılınca odak içeri girmiyor, Esc ile kapanınca düğmeye dönmüyor, arkadaki sayfa kayıyor.
- Çözüm: Açılınca ilk bağlantıya odak, kapanınca düğmeye dönüş, açıkken kaydırma durur.

**O4. Oyun yarıda bırakılınca ne olduğu belirsiz. [N]**
- Bug Avı sürerken sayfa kaydırılırsa sayaç arkada akmaya devam ediyor; dönen ziyaretçi bitmiş bir oyun buluyor.
- Çözüm: Oyun alanı ekrandan çıkınca ya da başka sekmeye geçilince oyun duraklar, "Devam et" düğmesi çıkar.

**O5. Ses ve "oyun hissi" eksik. [Ö]**
- bruno-simon.com'un etkisinin yarısı sestir. Sitede hiç ses yok.
- Çözüm: Kendiliğinden çalmayan, varsayılanı kapalı bir ses düğmesi; açılırsa oyunlarda kısa, sentezlenmiş sesler (dosya yok).

## 4. Düşük

**D1.** `canonical` bağlantısı yok (SEO). Eklenebilir.
**D2.** Düğmelerde basılma (`:active`) durumu yok; dokunmatik ekranda basıldığı hissedilmiyor.
**D3.** "Sıra sende." başlığı bölümün ne olduğunu söylemiyor. **[Ö]** Tarzın parçası (az yazı, dev başlık); menüde "Kulüp" yazdığı için korunuyor.

## 5. Bilerek dokunulmayanlar

- **Açılış videosunun `preload="auto"` ayarı.** Masaüstünde kareler kullanıldığı hâlde video da inmeye başlıyor (yaklaşık 2,9 MB'a kadar boşa indirme). AGENTS.md "kaydırmalı video bölümünün çalışma biçimi değiştirilmez" diyor ve PROJE.md Adım 2 `preload="auto"` istiyor. Bu yüzden öneri olarak bırakıldı, kullanıcı onaylarsa `preload="none"` yapılabilir.
- **Mix-blend-mode'lu üst şerit.** Filmin orta tonlarında kontrast düşebiliyor, ama film bitince şerit koyu zemin alıyor; yalnızca film boyunca geçerli, kabul edilebilir.

## 6. Güçlü yanlar (korunacak)

- Görsel kimlik özgün ve tutarlı: hamur evreni, tek maskot, üç renk. Yapay zekâ şablonu gibi değil.
- Renk kontrastları AA'yı geçiyor (metin 17:1, mavi bağlantı 5,3:1, kırmızı düğme 4,8:1).
- Hareket azaltma her bölümde düşünülmüş; atlama bağlantısı, odak çerçevesi, tek `h1`, sıralı başlıklar var.

## 7. Tasarım yönü (değişiklikler buna uyar)

- **Kimlik korunur:** siyah zemin, kırık beyaz yazı, kırmızı-sarı-mavi; Bricolage Grotesque + Space Mono; hamur görselleri. Yeni renk, yeni yazı tipi, yeni kütüphane yok.
- **Yazı ölçeği:** Dev başlık `clamp(3rem, 12vw, 11rem)` yalnızca anlatı bölümlerinde. Araç bölümlerinde (oyun salonu, takvim) başlık `clamp(3rem, 7vw, 7rem)`: içerik ekrana sığsın diye. Gövde en az 18 px, etiketler 16 px Space Mono.
- **Boşluk:** Yatay kenar tek değişken (`--kenar`); bileşen içi boşluklar 0,5 / 0,75 / 1 / 1,5 / 2 rem.
- **Bileşenler:**
  - Birincil düğme kırmızı dolgu.
  - İkincil düğme kırık beyaz çerçeve.
  - Seçim düğmeleri (sekme, süzgeç) Space Mono, seçilince sarı.
  - Hepsinde hover, odak, basılma durumu; en az 44 px.
  - Kart yok; bilgi çizgiler ve hizayla ayrılır (gölgeli yuvarlak kart yasağı).
- **Hareketin amacı:**
  - Hareket yalnızca durum değişimini anlatır (giriş, sahne değişimi, puan, isabet).
  - Kendiliğinden başlayan döngüsel hareket yok; oyunlar ancak "Başla" ile hareket eder.
  - Hareket azaltmada geçişler anında olur.

## 8. Uygulananlar (17 Aralık 2026, aynı gün)

Masaüstünde (1536×730) ve 390 px görünümde tarayıcıda denendi; konsolda hata yok.

| Madde | Durum | Ne yapıldı |
|---|---|---|
| K1 | Yapıldı | Katıl'da sıradaki buluşma, "Takvimde gör", "Takvimime ekle". İletişim bağlantıları bilgi gelmediği için hâlâ yok. |
| K2 | Yapıldı | Takvim bölümü: ay görünümü, tür süzgeci, gün seçimi, sıradaki buluşma ve kalan süre, .ics. Program "Kesinleşmedi" diye işaretli. |
| Y1 | Yapıldı | Film çizgisi ve "Filmi geç". Filmin kendisi değişmedi. |
| Y2 | Yapıldı | Oyun salonu 730 px'lik ekrana tam sığıyor; oyun başlarken makine ekrana ortalanıyor. |
| Y3 | Yapıldı | Noktalar 44 px'lik gerçek düğme, tıklanınca o sahneye gidiyor, etkin olan `aria-current="step"`. |
| Y4 | Yapıldı | Menüde etkin bölüm sarı ve altı çizili, `aria-current` ile. |
| Y5 | Yapıldı | Başlık küçüldü, metin bloğu sola alındı; Tıkır'a değmiyor. |
| O1 | Yapıldı | İpucu cihaza göre değişiyor; köşe Tıkır'ı takvim ve oyun salonunda çekiliyor. |
| O2 | Yapıldı | "Tık.", "Tık tık.", üçüncüde sürpriz. |
| O3 | Yapıldı | Menü açılınca odak ilk bağlantıda, Esc ile düğmeye dönüş, arkadaki sayfa kaymıyor. |
| O4 | Yapıldı | Üç oyun da ekrandan çıkınca, başka oyuna ya da sekmeye geçince, P ya da Esc ile duraklıyor; "Devam et" kaldığı yerden sürüyor. |
| O5 | Yapıldı | Varsayılanı kapalı ses düğmesi, seçim tarayıcıda saklanıyor. |
| D1, D2 | Yapıldı | `canonical` bağlantısı; düğmelerde basılma durumu. |
| D3 | Korundu | Öznel; tarzın parçası. |

Uygulama sırasında bulunup düzeltilenler:
- Başlık çözülmesi art arda tetiklenince başlık bozuk kalıyordu ("Oyun salon5"); asıl yazı artık ilk seferde saklanıyor.
- Bug Avı böceğinin görselinde geniş şeffaf kenar vardı, sürüde küçük görünüyordu; görsellerin dolu kısmı ölçülüp kırpılıyor.
- Takvimdeki "Takvimde göster", takvim henüz belirmeden basılınca odağı taşıyamıyordu; belirme hemen bitiriliyor.
- Takvim dosyasında Türkçe harfli uzun satırlar 75 baytı geçebiliyordu; satırlar bayta göre bölünüyor.
- Böcek İstilası ilk dalgada fazla bombalıydı; bomba aralığı açıldı.

Kalan zayıflıklar:
- Takvim gerçek bir program değil; gerçek tarihler ve yerler gelince değiştirilmeli.
- İletişim bağlantıları yok; Katıl bölümü hâlâ bir kanala bağlanmıyor.
- Böcek İstilası ve Ateşböceği klavyeyle oynanıyor ama ekran okuyucuyla oynanamıyor; Bug Avı oynanıyor.
- Başparmakla sürme gerçek telefonda denenmedi (bilgisayarda fare, klavye ve 390 px görünüm denendi).
- Video `preload="auto"` önerisi (5. bölüm) beklemede; Lighthouse ölçümü yayındaki adreste yapılmalı.

## 9. Sanat yönetimi turu (17 Aralık 2026)

Site tek bir görsel eser gibi değerlendirildi. 7. bölümdeki tasarım yönünün yerini bu bölüm alır.

**Denetim (değişiklikten önce):**
- **Tanınır kimlik:** Görsellerde var (hamur dünyası, Tıkır, KATIL harfleri). Arayüz katmanında yok: oyun HUD'u, büyük harfli mono etiketler, rozetler, sayaçlar. Bu katman başka bir sitenin dilinden geliyordu.
- **Tasarlanmış mı, toplanmış mı:** Toplanmış. Makine değiştirmenin üç yolu vardı (sekme, ok, kaydırma) ve hepsinin yanında yazı (numara, "1 / 3", "Sağa kaydır"). Her oyunda iki katman talimat, takvimde her satırda aynı rozet vardı.
- **Dikkat için yarışanlar:** Açılışta üst etiket, "Kaydır" çubuğu ve çizgisi, köşedeki yüzde, köşe Tıkır'ı filmin kendi Tıkır'ının yanında. Sarı her şey için kullanılıyordu, bu yüzden hiçbir şeyi işaret etmiyordu.
- **Akılda kalan:** Film, Tıkır, fırlatılan harfler, oyunlar. Arayüz değil.
- **Renk ve biçim:** Üç ana renk vardı ama görevleri yoktu. Tür işaretleri (kare, daire, üçgen) renkle tutarsız eşleşmişti.

**Yön:** Bauhaus oyuncak kutusu. Kulüp bir oyuncak kutusu gibi kurulur: üç ana renk ve üç ana biçim, her birinin tek görevi. Kırmızı eylem, sarı "şimdi, burada", mavi üçlünün işaret rengi. Turnuva kırmızı kare, masa oyunu mavi daire, game jam sarı üçgen (Kandinsky'nin eşleşmesi).

**Kural:** Her öge için "Bunu silersem ziyaretçi gerçek bir bilgi kaybeder mi?" diye soruldu. Kalanlar: menü, kısa düğme yazıları, durum ve sonuç mesajları, "Program kesinleşmedi" notu, yapay zekâ notu, alt metinler ve ekran okuyucu adları. Bir eylem yazısız anlaşılmaz olunca yazı geri eklenmedi, tasarım değiştirildi (sıradaki makinenin görünen kenarı, ilk dokunuşu bekleyen ateşböceği).

**Kalan zayıflıklar:**
- Ses düğmesinin açık hâli yalnızca sarı dolgu ile gösteriliyor; ses çalınca anlaşılıyor ama ilk bakışta "Ses" yazısı ne durumda olduğunu söylemiyor.
- Böcek İstilası'nda dokunmatik kullanıcıyı başparmak izi, fare kullanıcısını imleci izleyen uğur böceği yönlendiriyor; ilk kez oynayan biri ateşin kendiliğinden olduğunu ancak oynayınca görüyor.

## 10. Oyun tahtası evreni: tanı (17 Aralık 2026, kod değişmeden önce)

Site 1536×730 ve 390 px'te baştan sona kaydırıldı; igloo.inc ve bruno-simon.com tarayıcıda açılıp incelendi. **[N]** nesnel kullanılabilirlik sorunu, **[Ö]** öznel estetik tercih.

- **T1. Dünya filmle bitiyor. [Ö]** Film bir yer; film bitince site dev başlıklı siyah bölümler yığınına dönüyor. Bölümden bölüme geçiş yeni bir bloğun belirmesi, kameranın yol alması değil. Igloo'da ziyaretçi dünyadan hiç çıkmaz: her bölüm aynı ortamda bir yerdir.
- **T2. Işığın hikâyesi duruyor. [Ö]** Akşamdan geceye geçiş filmde oluyor, sonra ışık hiç değişmiyor. Zamanın akışı sayfanın geri kalanında yok.
- **T3. Ziyaretçi çoğunlukla izliyor. [N]** Denetim yalnızca oyun makinelerinde ve KATIL harflerinde ele veriliyor. Kulüp ve Oyun geceleri bölümlerinde dokunulacak bir şey yok; ziyaretçinin eli boşta (Nielsen 3, kullanıcı denetimi).
- **T4. "Sıra sende" ziyaretçiye sıra vermiyor. [N]** Başlık "sıra sende" diyor ama bölümde yapılacak bir şey yok; yalnızca kulübün herkese açık olduğu söyleniyor. Ziyaretçiyi kişisel olarak çağıran bir bağ (rolü, ona uyan gece) ve somut bir sonraki adım yok.
- **T5. Üç oyun gecesi aynı kalıpta. [Ö, ayırt etmeyi etkiliyor]** Turnuva, Masa oyunu gecesi ve Game jam aynı düzende üç slayt: görsel, başlık, cümle. Her gecenin kendi fiili (yarışmak, zar atmak, kurmak) deneyime dönüşmüyor; görseller farklı, etkileşim aynı: hiçbiri.
- **T6. Menü yalnızca sayfada gezdiriyor. [N]** Menü doğru çalışıyor (etkin bölüm, odak yönetimi) ama keşif hissinin parçası değil: ziyaretçiye nerede olduğunu, nereleri gördüğünü dünyanın diliyle söylemiyor.
- **T7. Tıkır dekor gibi. [Ö]** Kulüp bölümünde büyük bir resim; bakmıyor, tepki vermiyor. Köşedeki küçük Tıkır'ın tepkileri (Tık., dönüş) iyi ama tek başına kalıyor.
- **T8. Katıl ile Sıra sende birbirini tekrar edebilir. [N]** İkisi de "gel" diyor. Biri davet ve kişisel bağ, öteki son eylem olmalı; aksi hâlde ikinci çağrı birincinin tekrarı olur.
- **T9. Bütün başlıklar aynı ağırlıkta. [Ö]** "Sıra sende." ve "Oyun geceleri" dev boyda; etkileşimli bir sahnede dev başlık odak noktasıyla yarışır.

**Igloo'nun dersi:** kalabalık olmadan atmosfer. Her görünümde tek odak, az söz; işi ışık ve derinlik yapar, arayüz yazısı küçük ve sakindir.
**Bruno Simon'ın dersi:** içeriği göstermek değil, denetimi vermek. Sayfa oynanan bir şeydir; merak, sırlarla ödüllendirilir.

## 11. Referanslardan alınan teknikler

**igloo.inc** (incelendi: açılışta tel kafes bir iglo ve onu saran numaralı çizgiler, sonra sisli karlı arazide tek iglo; köşelerde küçük mono yazılar; ses varsayılan kapalı):
1. **Tek odak, atmosferik derinlik.** Her durakta tek hamur nesnesi (kupa, yuvarlak masa, tezgâh); arkası sisle zemine karışır. *Nerede:* 3B tahtanın bütün durakları.
2. **Kaydırma kamera yolculuğudur.** Bölümler blok gibi belirmez; kamera tahta yolu boyunca bir duraktan ötekine kayar, durakta durur. *Nerede:* filmin bittiği yerden Katıl'a kadar.
3. **Nesnenin üstünde sakin veri çizgisi.** Igloo'nun bloklarını bağlayan numaralı çizgi gibi: haritada duraklar tahta yoluyla bağlanır, sayılar yalnızca Space Mono'dur. *Nerede:* Gezegen haritası, Turnuva eşleşmeleri.

**bruno-simon.com** (incelendi: ışıklı bir halkayla açılan oyuncak diorama, avatar olarak kırmızı araba, sahnenin içine çizilmiş "tıkla" oku):
1. **Avatar ziyaretçinin piyonudur.** Tıkır tahtadaki piyondur; kaydırdıkça yol boyunca taş taş zıplar, her durakta ev sahibidir. *Nerede:* 3B tahta, Sıra sende, Katıl.
2. **Her şey fizikseldir.** Zar atılır ve yuvarlanır, kupa kaldırılıp bırakılır, harfler fırlatılır; tepki elle dokunulmuş gibidir. *Nerede:* Masa oyunu gecesi, Turnuva, Katıl.
3. **İpucu dünyanın içindedir, merak ödüllendirilir.** Talimat yazısı yerine Tıkır'ın ekranı soruyu sorar; ? kutusu, Konami dizisi, Tıkır'a çarpan harf gibi sırlar haritada küçük işaret olur. *Nerede:* Sıra sende, harita, Katıl.

İki sitenin kodu, markası, düzeni ve varlıkları kopyalanmadı; yalnızca ilkeleri alındı.

## 12. Yön: oynanan bir tahta evreni

- **Omurga.** Gezegen bir oyun tahtasıdır. Filmden sonraki her bölüm tahtada bir duraktır: Sıra sende → Oyun geceleri (arena, masa, atölye) → Takvim → Oyun salonu → Katıl. Durakları hamur taşlarından bir yol bağlar; kaydırdıkça Tıkır bu yolda taş taş ilerler. Aynı yol ilerleme çizgisinin, haritanın ve yolculuk hissinin kaynağıdır. Üyelerin masasından durağı yok: kulüp üyelerinin masa oyunları bulunamadı, uydurulmadı.
- **Işık.** Film akşamdan geceye götürür; gece sürer ve sabaha varır. Sıra sende yıldızlı gece (soğuk mavi), Turnuva arena ışığı (kırmızı), Masa sıcak lamba (sarı), Jam ekran ışığı (mavi), Takvim gecenin en sakin saati, Oyun salonu makine ışıltısı, Katıl şafak (ufukta sarı). Bir oyun gecesi sabaha kadar sürer; son davet sabah yapılır. Yeni renk yok: ışık beş değişkenden okunur.
- **Kamera dili.** Tek yükseklik, tek ışık yönü: hafif yukarıdan (yaklaşık 25°), dar açı (minyatür hissi). Duraklar arasında kamera yavaş ve yumuşak kayar (pan, dolly, hafif eğim); durakta durur. Harita açılınca kamera tahtanın üstüne kalkar.
- **Hareket ölçeği.** Durum değişimleri 200–600 ms, tek eğri (`power3.out`); kamera 900–1400 ms. Hareket azaltmada hepsi anında.
- **Yazı.** Dev başlık yalnızca başlığın odak olduğu yerde (açılış, Katıl). Etkileşimli duraklarda başlık `clamp(3rem, 7vw, 7rem)` ya da daha küçük; bir durakta en çok bir başlık ve bir cümle. Sözcükler Bricolage, sayılar Space Mono.
- **Malzeme.** Her şey hamur: yüksek pürüzlülük, tarayıcıda çizilen parmak izi dokusu, nesnenin altında yumuşak gölge.
- **2.5B sürüm.** WebGL olmayan ya da zayıf cihazlarda ve hareket azaltmada aynı içerik, aynı eylemler. Nesneler Bauhaus biçimleriyle (kare, daire, üçgen) çizilir; Tıkır kesik görseliyle ve kendi ekranıyla kalır.

## 13. Bölüm bölüm sanat yönetimi

Her satır: hiyerarşi ve odak · malzeme ve ışık · etkileşim · sonraki bölüme geçiş.

- **Filmden dünyaya.** Film değişmez. Son karedeki gece, 3B dünyada aynı kompozisyonla sürer: sağ önde sırtı dönük Tıkır, uzakta mavi ışıklı makineler. Film perdesi yukarı kayarken altında dünya açılır.
- **Sıra sende.** Odak Tıkır; önünde yerde beş hamur nesne (masa oyunu kutusu, oyun kolu, kupa, bilgisayar, ? kutusu). Başlık küçük ve solda, ekranda en çok iki cümle. Yıldızlı gece; tek sıcak ışık Tıkır'ın ekranı. Nesneye dokununca Tıkır bakar, alır, ekranı değişir; üç seçimlik rol testi. Tıkır yola çıkar, kamera arenaya kayar.
- **Turnuva (kırmızı kare).** Odak kırmızı kare kürsüdeki sarı kupa. Yukarıdan tek arena ışığı. Fiil: kaldır, yarış. Eşleşmeler solda, sayılar Space Mono. Kamera masaya iner.
- **Masa oyunu gecesi (mavi daire).** Odak hafif yukarıdan görülen yuvarlak masa ve zar. Masanın üstünde sıcak sarı lamba. Fiil: at, çevir; yüzü kapalı kartlar masanın yanında. Kamera tezgâha döner.
- **Game jam (sarı üçgen).** Odak monitör; ekranında bu sitenin gerçek oyun kodu akar. Ekrandan gelen soğuk ışık, sarı üçgen tezgâh. Fiil: kur; büyük kırmızı "Derle" tuşu. Kamera yükselir, takvime gider.
- **Takvim.** Araç bölümü, odak takvimin kendisi. Dünya geride kısılır: kamera yüksekte, ışık en sakin. Kamera makinelerin ışığına doğru iner.
- **Oyun salonu.** Odak seçili makine; arkada üç makinenin ışıltısı. Mevcut düzen korunur. Yol sona yaklaşır, ufuk aydınlanır.
- **Katıl.** Odak KATIL harfleri (dev başlık burada kalır); şafak ışığı. Tek eylem: sıradaki buluşmayı takvime eklemek; rol seçildiyse Tıkır o rolü selamlar.
- **Gezegen haritası.** Odak tahtanın tamamı; Tıkır'ın piyonu "buradasın" (sarı). Duraklar yolun üstünde; ziyaret edilenlerde küçük hamur damga, bulunan sırlar küçük işaret. Sayaç, rozet, yüzde yok.
