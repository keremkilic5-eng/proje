# AGENTS.md — Oyun Kulübü Sitesi

Bu dosya, bu klasörde çalışan her yapay zekâ ajanının uyacağı kurallardır. Her istekten önce bu dosyayı ve `PROJE.md` dosyasını oku. Bu dosya klasörün en üstünde durur, adı tam olarak `AGENTS.md`dir.

## Proje

Işık Üniversitesi'ndeki oyun kulübünün tek sayfalık, sinematik sitesi. Site bir film gibi açılır, kaydırdıkça ilerler, az yazı kullanır ve ziyaretçinin arkadaşına anlatacağı bir imza oyunu vardır: **Bug Avı**.

Bu site bitmiş, yayında duran gerçek bir kulüp sitesidir. Sayfada, kodda, yorumlarda, `title` ve meta etiketlerinde "prototip", "demo", "taslak", "örnek", "deneme", "test", "yakında", "lorem ipsum", "placeholder", "TODO", "[BURAYI SİZ YAZIN]" gibi bitmemişlik bildiren hiçbir kelime geçmez. Bilmediğin bir bilgi varsa uydurma, kullanıcıya sor.

## Tarz: Sinematik / 3D (Hafta 9, tarz 08)

- Zemin siyaha yakın, yazı kırık beyaz.
- Her bölüm en az ekran yüksekliğindedir (`min-height: 100vh`, mobilde `100svh`).
- Dev başlık (masaüstünde `clamp(4rem, 12vw, 11rem)` civarı) yalnızca başlığın kendisinin odak olduğu yerdedir: açılış ve Katıl. Etkileşimli sahnelerde odak sahnedir; başlık `clamp(3rem, 7vw, 7rem)` ya da daha küçüktür. Metin çok az: bölüm başına en fazla iki kısa cümle.
- Başlık ve görseller kaydırdıkça yumuşakça belirir (GSAP + ScrollTrigger).
- Görsel dünya: **oyun hamurundan, retro bilim kurgu temalı bir oyun evreni**. Filmden sonra site, bu gezegenin üstünde **oynanan bir oyun tahtasıdır**: her bölüm tahtada bir duraktır, kaydırdıkça Tıkır yol boyunca ilerler (ayrıntı: `ELESTIRI.md` 12. bölüm). Bütün görseller `resimler/` ve `videolar/` klasöründen gelir; 3B nesneler three.js ile basit şekillerden kodda kurulur.
- Maskot: **Tıkır**, oyun hamurundan küçük retro robot. Sitede tekrar tekrar görünür (köşede, oyunda, 404'te, favicon'da, 3B tahtada piyon ve ev sahibi olarak).

## Renkler

En çok üç ana renk + iki nötr. 1. adımda `resimler/kapak.jpg` görselinden ölçüldü (Tıkır'ın kolları, anten topu, gövdesi ve alacakaranlık göğü), koyu zeminde okunacak kadar açıldı.

- `--zemin: #0B0E14` (nötr, arka plan; kapaktaki gece göğünün lacivert tonu, siyaha yakın)
- `--yazi: #F4EFE6` (nötr, metin; zeminde kontrast 17:1)
- `--kirmizi: #BC3A33` (hamur kırmızısı, vurgu ve düğmeler; düğmede kırık beyaz yazıyla 4,8:1)
- `--sari: #F0C030` (hamur sarısı, puan, ilerleme çubuğu; zeminde 11,5:1)
- `--mavi: #3D8CC4` (hamur mavisi, bağlantılar, ikinci vurgu; zeminde 5,3:1)

Bütün renkler CSS değişkeni olarak `:root` içinde tanımlanır; kodda başka hex kodu yazılmaz. Kontrast yetersizse palet bozulmadan düzeltilir.

## Yazı tipleri (Google Fonts, Türkçe harfli)

- Başlıklar ve gövde: **Bricolage Grotesque** (kalın başlık 700–800, gövde 400).
- Oyun sayacı, puan ve küçük etiketler: **Space Mono**.
- Gövde yazısı en az 16 px. Başka yazı tipi eklenmez.

## Teknolojiler (en çok üç kütüphane, hepsi jsDelivr CDN)

1. **GSAP 3.15 + ScrollTrigger**: açılış videosunu kaydırmaya bağlar, bölümleri belirtir, sahneleri sabitler.
   `https://cdn.jsdelivr.net/npm/gsap@3.15/dist/gsap.min.js`
   `https://cdn.jsdelivr.net/npm/gsap@3.15/dist/ScrollTrigger.min.js`
2. **Matter.js 0.20.0**: "Katıl" bölümünde KATIL harflerini sürüklenip fırlatılabilen cisimlere çevirir.
   `https://cdn.jsdelivr.net/npm/matter-js@0.20.0/build/matter.min.js`
3. **three.js 0.187.0**: filmden sonraki 3B gezegen tahtası. `index.html`'deki import map ile ES modülü olarak, film kullanılabilir olduktan sonra `script.js` içinden `import('three')` ile yüklenir. Yalnızca çekirdek ve iki ek: `RoundedBoxGeometry`, `BufferGeometryUtils`.
   `https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.min.js`
   `https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.core.min.js` (import map, küçültülmüş modülün istediği `three.core.js`'i buna yönlendirir)
   `https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/geometries/RoundedBoxGeometry.js`
   `https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/utils/BufferGeometryUtils.js`

**17 Aralık 2026 kararı:** Kullanıcı gerçek 3B istedi (KARAR 1 = B); bu yüzden three.js eklendi ve "three.js kullanılmaz" kuralı kaldırıldı. Kütüphane sayısı dörde (GSAP + ScrollTrigger, Lenis, Matter.js, three.js) çıkacaktı. Dersin "en çok üç kütüphane" kuralı için kullanıcı aynı gün Lenis'in çıkarılmasını seçti; sayfa artık tarayıcının kendi kaydırmasıyla kayar, ScrollTrigger Lenis olmadan da çalışır. Sitede yine üç kütüphane var.

Oyun salonundaki üç oyun (Bug Avı, Böcek İstilası, Ateşböceği) düz JavaScript'tir; Böcek İstilası ve Ateşböceği tarayıcının kendi canvas'ına çizilir, sesler Web Audio ile sentezlenir (ses dosyası yok). Bunların dışında kütüphane, framework, React, React Three Fiber, Vite, npm, derleme adımı kullanılmaz. Dosyalar yalnızca `index.html`, `style.css`, `script.js`, `404.html` ve klasörlerdir; her yeni parça `script.js` içinde Türkçe yorumla başlayan kendi bloğundadır.

## 3B dünya (three.js) kuralları

- Hiçbir 3B şey ilk ekranı ve filmi bekletmez: three.js film kullanılabilir olduktan sonra, boşta ya da filmin sonuna yaklaşınca yüklenir.
- Modeller indirilmez: Tıkır, tahta, zar, piyon, kupa, tezgâh, makineler basit şekillerden (yuvarlak kutu, kapsül, küre, silindir) kodda kurulur. Malzeme hamurdur: yüksek pürüzlülük, tarayıcıda çizilen küçük parmak izi dokusu. Renkler çalışırken `:root`'taki beş değişkenden okunur; kodda yeni hex kodu yazılmaz.
- Ziyaretçinin kullanabildiği her 3B nesnenin aynı işi yapan, odaklanabilen bir HTML `<button>`'ı vardır (klavye ve ekran okuyucu).
- Kademeler: güçlü cihazda tam sahne (piksel oranı en çok 2); telefonda sade sahne (en çok 1,5, gerçek zamanlı gölge yok). WebGL yoksa, bağlam kaybolursa, cihaz zayıfsa ya da hareket azaltma seçiliyse 3B kurulmaz: aynı içerik ve aynı eylemler 2.5B sürümde (HTML, CSS, görseller) çalışır.
- Tuval ekranda değilken ya da sekme gizliyken çizim tamamen durur; kullanılmayan geometri, malzeme ve dokular bırakılır (`dispose`).
- Bütçe: telefonda görünüm başına 30'dan az çizim çağrısı; masaüstünde 60, orta bir Android telefonda 30 kare/sn üstü.

## Dosya ve yol kuralları (Hafta 9)

- `index.html` klasörün en üstündedir.
- Yollar görelidir (`resimler/kapak.jpg`); `C:\` ya da `/` ile başlayan yol yazılmaz. (Tek istisna: `404.html` ve `og:image` tam site adresini kullanır.)
- Koddaki dosya adları gerçek dosya adlarıyla, büyük küçük harf dahil, birebir aynıdır. İşe başlamadan önce klasörü listele ve gerçek adları kullan.
- Dosya ve klasör adlarında boşluk ve Türkçe karakter yoktur.

## Yasaklar

- Emoji yok. Hazır ikon seti yok (Font Awesome, Material Icons vb.). Gerekirse çok basit bir şekil CSS ile çizilir.
- Hazır/stok fotoğraf, logo, gerçek insan yüzü yok. Görseller yalnızca `resimler/` ve `videolar/` klasöründen.
- Görsel içine yazı yazdırılmaz; bütün yazılar HTML'dedir.
- Yapay zekâ sitesi görünümü yok: mor-mavi geçişli arka planlar, geçişli (gradient) yazılar, buzlu cam kartlar, her yerde yuvarlak köşeli gölgeli kartlar, ikonlu üçlü "özellik" kartları, "Hoş geldiniz", "Keşfedin", "Maceraya hazır mısın?", "eşsiz deneyim", "bir sonraki seviyeye taşı" gibi kalıp cümleler kullanılmaz.
- Kullanıcının söylemediği etkinlik, tarih, kişi, sayı, ödül uydurulmaz. İki istisna var, ikisi de kullanıcının açık isteğiyle (17 Aralık 2026):
  1. Takvim bölümündeki planlanan program sayfada "Kesinleşmedi" diye işaretlidir. Bu listeye yeni etkinlik eklenmez; gerçek program gelince liste onunla değiştirilir.
  2. Kulübün Instagram hesabı (`@oyungezegeni.isik`) bu ders projesi için uydurulmuştur, gerçek değildir. Hesap `script.js`'teki tek `INSTAGRAM` sabitinde durur; gerçek hesap gelince yalnızca o satır değişir. Sayfaya hiçbir zaman gerçek bir `instagram.com/...` adresi konmaz (o ad bir yabancıya ait olabilir), Instagram logosu ve marka renkleri kullanılmaz. Hesaba basınca Tıkır ekranında küçük bir "profil" gösterir: ad ve kulübün kendi görsellerinden üç-dört gönderi; takipçi, beğeni, yorum, tarih yok. `README.md` hesabın uydurma olduğunu açıkça söyler.
- Skor tabloları, eşleşmeler ve şampiyonlar yalnızca ziyaretçinin kendi oyunlarını ya da açıkça oyun dünyasına ait karakterleri (Tıkır, hamur böcekler) gösterir; gerçek turnuva sonucu, kazanan, katılımcı sayısı uydurulmaz.
- Üye projesi, oyun ya da oynanabilir bağlantı uydurulmaz. Kullanıcının masa oyunları (Floralis, Hive, 9 Tile Panic uyarlaması) 17 Aralık 2026'da GitHub hesabında bulunamadı; bağlantıları gelene kadar sitede yer almazlar.
- Telefon numarası, ev adresi, öğrenci numarası, doğum tarihi yazılmaz.
- Kullanıcı açıkça istemedikçe kaydırmalı video bölümünün çalışma biçimi değiştirilmez.

## Her değişiklikte

1. Yalnızca istenen işi yap; istenmeyen hiçbir şeyi değiştirme.
2. Telefon genişliğinde (390 px) yatay kaydırma olmasın; dokunma alanları en az 44 px.
3. `prefers-reduced-motion: reduce` seçiliyse hiçbir şey hareket etmez: video yerine kapak görseli durur, bölümler hemen görünür, 3B dünya kurulmaz (2.5B sürüm), oyunda böcek animasyonsuz yer değiştirir, Matter.js harfleri sabit durur, zar ve kupa sonuçları animasyonsuz gelir.
4. Kodu kısa tut, her bölümün başına Türkçe bir yorum satırı yaz.
5. Terminal komutu çalıştırmadan önce komutu ve ne yapacağını açıkla, onay bekle.
6. Bitince sayfayı tarayıcıda aç, ne değiştiğini iki cümleyle yaz.
7. `PROJE.md`'deki adımı tamamladıysan başına `[x]` koy; çalışmıyorsa koyma, eksiği yaz.
