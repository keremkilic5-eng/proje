# AGENTS.md — Oyun Kulübü Sitesi

Bu dosya, bu klasörde çalışan her yapay zekâ ajanının uyacağı kurallardır. Her istekten önce bu dosyayı ve `PROJE.md` dosyasını oku. Bu dosya klasörün en üstünde durur, adı tam olarak `AGENTS.md`dir.

## Proje

Işık Üniversitesi'ndeki oyun kulübünün tek sayfalık, sinematik sitesi. Site bir film gibi açılır, kaydırdıkça ilerler, az yazı kullanır ve ziyaretçinin arkadaşına anlatacağı bir imza oyunu vardır: **Bug Avı**.

Bu site bitmiş, yayında duran gerçek bir kulüp sitesidir. Sayfada, kodda, yorumlarda, `title` ve meta etiketlerinde "prototip", "demo", "taslak", "örnek", "deneme", "test", "yakında", "lorem ipsum", "placeholder", "TODO", "[BURAYI SİZ YAZIN]" gibi bitmemişlik bildiren hiçbir kelime geçmez. Bilmediğin bir bilgi varsa uydurma, kullanıcıya sor.

## Tarz: Sinematik / 3D (Hafta 9, tarz 08)

- Zemin siyaha yakın, yazı kırık beyaz.
- Her bölüm en az ekran yüksekliğindedir (`min-height: 100vh`, mobilde `100svh`).
- Başlıklar çok büyük (masaüstünde `clamp(4rem, 12vw, 11rem)` civarı), metin çok az: bölüm başına en fazla iki kısa cümle.
- Başlık ve görseller kaydırdıkça yumuşakça belirir (GSAP + ScrollTrigger).
- Görsel dünya: **oyun hamurundan, retro bilim kurgu temalı bir oyun evreni**. Bütün görseller `resimler/` ve `videolar/` klasöründen gelir.
- Maskot: **Tıkır**, oyun hamurundan küçük retro robot. Sitede tekrar tekrar görünür (köşede, oyunda, 404'te, favicon'da).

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
2. **Lenis**: sayfa kaydırmasını yumuşatır; hareketi azaltmayı seçenlerde hiç başlatılmaz.
   `https://cdn.jsdelivr.net/npm/lenis@1/dist/lenis.min.js`
3. **Matter.js**: "Katıl" bölümünde KATIL harflerini sürüklenip fırlatılabilen cisimlere çevirir.
   `https://cdn.jsdelivr.net/npm/matter-js@0.20.0/build/matter.min.js`

Oyun salonundaki üç oyun (Bug Avı, Böcek İstilası, Ateşböceği) düz JavaScript'tir; Böcek İstilası ve Ateşböceği tarayıcının kendi canvas'ına çizilir, sesler Web Audio ile sentezlenir (ses dosyası yok). Bunların dışında kütüphane, framework, React, Vite, npm, derleme adımı, three.js kullanılmaz. Dosyalar yalnızca `index.html`, `style.css`, `script.js`, `404.html` ve klasörlerdir.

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
- Kullanıcının söylemediği etkinlik, tarih, kişi, sayı, ödül uydurulmaz. Tek istisna: Takvim bölümündeki planlanan program kullanıcının açık onayıyla (17 Aralık 2026) yazıldı ve sayfada "Kesinleşmedi" diye işaretlidir. Bu listeye yeni etkinlik eklenmez; gerçek program gelince liste onunla değiştirilir.
- Telefon numarası, ev adresi, öğrenci numarası, doğum tarihi yazılmaz.
- Kullanıcı açıkça istemedikçe kaydırmalı video bölümünün çalışma biçimi değiştirilmez.

## Her değişiklikte

1. Yalnızca istenen işi yap; istenmeyen hiçbir şeyi değiştirme.
2. Telefon genişliğinde (390 px) yatay kaydırma olmasın; dokunma alanları en az 44 px.
3. `prefers-reduced-motion: reduce` seçiliyse hiçbir şey hareket etmez: Lenis başlamaz, video yerine kapak görseli durur, bölümler hemen görünür, oyunda böcek animasyonsuz yer değiştirir, Matter.js harfleri sabit durur.
4. Kodu kısa tut, her bölümün başına Türkçe bir yorum satırı yaz.
5. Terminal komutu çalıştırmadan önce komutu ve ne yapacağını açıkla, onay bekle.
6. Bitince sayfayı tarayıcıda aç, ne değiştiğini iki cümleyle yaz.
7. `PROJE.md`'deki adımı tamamladıysan başına `[x]` koy; çalışmıyorsa koyma, eksiği yaz.
