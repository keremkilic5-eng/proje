# PROMPTLAR.md — Flow görselleri, video ve ajan promptları

Sıra: önce görseller ve video (Flow), sonra ajan (Antigravity). `AGENTS.md` ve `PROJE.md` site klasörünün en üstüne konur.

---

## 0. Hazırlık

1. Site klasöründe `eski/resimler` klasörü aç, eski görselleri oraya taşı. (Yeni görseller aynı adlarla gelecek.)
2. `AGENTS.md`, `PROJE.md` ve bu dosyayı site klasörünün en üstüne koy.

---

## 1. Görseller (Google Flow, Image modu)

- flow.google.com → model menüsünden **Image** seç (Video seçili kalırsa kredi gider). Ücretsiz hesapta günde 20 Nano Banana Pro görseli.
- **Önce maskotu** üret. Sonraki her görselde maskot görselinin üstünde **More > Add to Prompt** ile maskotu ekle ki Tıkır hep aynı kalsın.
- Her promptun sonunda aynı stil cümlesi ve "yazı, harf, rakam olmasın" var; silme.
- Beğendiğini `resimler/` klasörüne aşağıdaki adla kaydet, uzantıya dokunma.

### 1.1 `maskot` — 1:1

> Tıkır adında küçük, tombul bir retro robot, tam boy, karşıdan, tam ortada. Kafası eski tüplü bir televizyon; ekranında hamurdan iki yuvarlak göz ve küçük bir gülümseme. Tepesinde ucu sarı toplu tek anten. Mavi gövde, kırmızı kollar, kısa kalın bacaklar, göğsünde kırmızı düğmeli küçük bir oyun kolu. Düz, simsiyah arka plan, yumuşak tek gölge. Yazı, harf, rakam olmasın. Oyun hamurundan stop motion sahne; parmak izi dokusu, canlı kırmızı, sarı, mavi, düz stüdyo ışığı.

### 1.2 `kapak` — 16:9 (maskotu ekle)

> Ekteki robot, oyun hamurundan küçük bir gezegenin yüzeyinde, sağ ön planda, arkası bize dönük, geniş bir manzaraya bakıyor. Alacakaranlık. Manzarada üç ayrıntı: uzakta kraterlerin arasında duran iki eski oyun salonu makinesi, ekranları sönük; yerde kaya gibi duran dev zarlar ve piyonlar; gökyüzünde oyun kolu biçiminde küçük bir uzay gemisi. Görüntünün sol yarısı geniş, boş, koyu lacivert gökyüzü. 1970'ler bilim kurgu havası, alçak kamera, geniş açı. Zarların yüzlerinde yalnızca nokta olsun. Yazı, harf, rakam olmasın. Oyun hamurundan stop motion sahne; parmak izi dokusu, canlı kırmızı, sarı, mavi, düz stüdyo ışığı.

### 1.3 `kapak-gece` — 16:9 (kapak görselini ekle)

> Ekteki sahnenin aynısı: aynı açı, aynı kompozisyon, aynı nesneler, aynı yerde. Yalnızca ışık değişsin: gece olmuş, gökyüzü siyaha yakın ve küçük yıldızlarla dolu; oyun makinelerinin ekranları kırmızı, sarı ve mavi ışık saçıyor, ışık hamur zemine yansıyor. Yazı, harf, rakam olmasın. Oyun hamurundan stop motion sahne; parmak izi dokusu, canlı kırmızı, sarı, mavi, düz stüdyo ışığı.

### 1.4 `kart-1` — 1:1, turnuva (maskotu ekle)

> Ekteki robot, iki eski oyun salonu makinesinin arasında, hamurdan bir kupayı iki eliyle başının üstüne kaldırıyor; havada küçük hamur konfetiler. Makine ekranlarında yalnızca renkli ışık. Basit sahne, tek ana nesne kupa. Koyu, neredeyse siyah fon, göz hizasında kamera, üstte boşluk. Yazı, harf, rakam olmasın. Oyun hamurundan stop motion sahne; parmak izi dokusu, canlı kırmızı, sarı, mavi, düz stüdyo ışığı.

### 1.5 `kart-2` — 1:1, masa oyunu gecesi (maskotu ekle)

> Ekteki robot, alçak yuvarlak bir masada; önünde hamurdan büyük bir zar, birkaç piyon ve yüzü dönük kartlar. Robot zarı atmak üzere. Zarın yüzlerinde yalnızca nokta, kartların üstünde hiçbir şey yok. Tek ana nesne zar. Koyu, neredeyse siyah fon, hafif yukarıdan kamera. Yazı, harf, rakam olmasın. Oyun hamurundan stop motion sahne; parmak izi dokusu, canlı kırmızı, sarı, mavi, düz stüdyo ışığı.

### 1.6 `kart-3` — 1:1, game jam (maskotu ekle)

> Ekteki robot, elinde küçük bir tornavidayla, hamurdan minik bir oyun salonu makinesini kuruyor; etrafta kıvrık kablolar ve vidalar. Minik makinenin ekranı yalnızca renkli ışık. Tek ana nesne minik makine. Koyu, neredeyse siyah fon, yakın plan. Yazı, harf, rakam olmasın. Oyun hamurundan stop motion sahne; parmak izi dokusu, canlı kırmızı, sarı, mavi, düz stüdyo ışığı.

### 1.7 `bocek` — 1:1, Bug Avı'nın böceği

> Oyun hamurundan küçük, sevimli bir uzay böceği: kırmızı yuvarlak kabuk, sarı benekler, iki mavi anten, altı kısa bacak, iri iki göz. Yukarıdan hafif açıyla, tam ortada, tek başına. Düz, simsiyah arka plan, gölge yok. Yazı, harf, rakam olmasın. Oyun hamurundan stop motion sahne; parmak izi dokusu, canlı kırmızı, sarı, mavi, düz stüdyo ışığı.

**Kontrol:** Yedi görselin hepsinde Tıkır aynı mı, renkler aynı üç renk mi, hiçbir yerde yazı ya da harf var mı? Yazı çıktıysa yeniden üret.

---

## 2. Açılış videosu (Google Flow, Video)

- **Video > Frames**, start frame: `kapak`. Model **Veo 3.1 Lite**, oran **16:9**, süre **8 sn**, çıktı sayısı **1**. Bir video 10 kredi; ücretsiz hesapta günde 50 kredi. Başarısız olursa kredi bir saat içinde döner; abonesiz hesaplar 17.00–20.00 arası üretemeyebilir.
- İndir, `videolar/video.mp4` adıyla kaydet.

> Konu: oyun hamurundan küçük bir gezegende, arkası dönük duran küçük robot. Eylem: alacakaranlık yavaşça geceye döner, gökyüzünde yıldızlar belirir, uzaktaki iki oyun makinesinin ekranları sırayla kırmızı, sarı ve mavi yanar, oyun kolu biçimindeki uzay gemisi yavaşça süzülür. Stil: oyun hamurundan stop motion, parmak izi dokusu, canlı kırmızı, sarı, mavi. Kamera: tek çekim, robotun arkasından makinelere doğru çok yavaş ilerler, kesme yok. Ses: yok. Görüntüde yazı, harf, rakam olmasın.

---

## 3. Ajan promptları (Antigravity)

### 3.1 Başlangıç — bir kez

```
Bu klasörün en üstünde AGENTS.md ve PROJE.md var. İkisini baştan sona oku. Mevcut siteyi beğenmiyorum; site PROJE.md'deki plana göre baştan kurulacak. Şimdi hiçbir dosyayı değiştirme. Bana yalnızca şunları ver: klasördeki dosyaların listesi, planın kendi cümlelerinle beş maddelik özeti ve görsel/video dosyalarından eksik olanlar. Sonra Adım 1 için gereken bilgileri bana bir seferde tek soru sorarak sor.
```

### 3.2 Her adım — Adım 1'den 5'e kadar aynı prompt, beş kez

```
AGENTS.md kurallarına uy. PROJE.md'de yapılmamış ilk adımı yap, yalnızca onu. Bitince adımın başına [x] koy, ne değiştiğini iki cümleyle yaz ve sayfayı tarayıcıda aç. Çalışmıyorsa [x] koyma, eksiği yaz.
```

Her adımdan sonra: sayfayı yenile, telefon genişliğinde dene, istediğin gibi değilse değişikliği kabul etme ve promptu düzelt (Hafta 8, "Ajan çalışırken").

### 3.3 Bir şey bozulursa

```
Bir şey bozuldu. Tarayıcı konsolundaki kırmızı hata aşağıda. Hatanın nedenini tek cümleyle açıkla ve yalnızca onu düzelt; başka hiçbir şeyi değiştirme.

(konsoldaki hatayı buraya yapıştır)
```

### 3.4 Yayına hazırlık ve rapor

```
AGENTS.md kurallarına uy. PROJE.md'deki "Yayına hazırlık" bölümünün 3. maddesini (İyileştir) uygula, yalnızca onu. Kaydırmalı video bölümüne dokunma. Her değişikliğin nedenini tek cümleyle yaz.
```

```
AGENTS.md kurallarına uy. PROJE.md'deki "Yayına hazırlık" bölümünün 4. maddesini (Paylaşım kartı) uygula. Önce sitenin yayın adresini sor.
```

```
AGENTS.md kurallarına uy. PROJE.md'deki "Rapor" bölümüne göre README.md yaz. Bilmediğin her şeyi bana tek tek sor; hiçbir bölüm boş kalmasın.
```

### 3.5 Tasarım eleştirisi — ChatGPT ya da Gemini'de, ayrı sohbette, ekran görüntüleriyle

```
Deneyimli bir sanat yönetmeni gibi davran ve övme. Ekteki ekran görüntüleri bir üniversite oyun kulübünün sinematik sitesine ait; tarz siyah zemin, dev başlıklar, oyun hamurundan retro bilim kurgu görseller. Hiyerarşi, yazı tipleri, boşluklar, renk uyumu, kompozisyon, özgünlük ve kullanım kolaylığını değerlendir. Yapay zekâ çıktısı gibi görünen yerleri söyle. En önemli beş sorunu sırala; her biri için çözüm ve bir kodlama ajanına verilecek ayrı, kısa bir prompt yaz. Tarzı ve görsel kimliği koru.
```

Çıkan promptlardan beğendiklerini Antigravity'ye **tek tek** ver.

---

## 4. Tahta nesnelerinin düz görselleri (Google Flow, Image modu)

3B kurulamayan ziyaretçi (hareket azaltma, WebGL'siz ya da zayıf cihaz) Sıra sende'deki beş nesneyi, turnuvadaki kupayı, masadaki zarı, piyonu ve kart sırtını şimdilik CSS ile çizilmiş düz biçimler olarak görüyor. Bu görseller gelince o biçimlerin yerine geçer; 3B tahtadaki hamur modellerle aynı renkte oldukları için iki sürüm aynı hikâyeyi anlatır.

- **Image** modu, oran **1:1**. Maskot eklenmez.
- Zemin düz **krom yeşili**: nesnelerin koyu yerleri zeminle karışmasın, zemin tarayıcıda temiz kesilsin (Bug Avı böceklerinde olduğu gibi).
- Günlük hak az harcansın diye dört nesne tek görselde 2×2 dizilir; sekiz nesne iki görselde biter.
- Kesim: zemin tarayıcıda kesilir, her nesne ayrı şeffaf WebP olur. Kupa 512 px, diğerleri 256 px. Asılları `yedek/` klasörüne.
- Dosya adları: `resimler/nesne-kutu.webp`, `resimler/nesne-kol.webp`, `resimler/kupa.webp` (hem Sıra sende'de hem turnuva kürsüsünde), `resimler/nesne-bilgisayar.webp`, `resimler/nesne-soru.webp`, `resimler/zar.webp`, `resimler/piyon.webp`, `resimler/kart-sirt.webp`.

### 4.1 `nesneler-1` — 1:1, 2×2

> Oyun hamurundan dört küçük nesne, 2×2 düzende; her biri kendi çeyreğinin tam ortasında, birbirine değmeden, aralarında bol boşluk. Sol üstte kırmızı, yassı bir masa oyunu kutusu; kapağında sarı bir daire ve mavi bir üçgen kabartması. Sağ üstte gri, retro bir oyun kolu; solunda koyu bir artı tuşu, sağında iki kırmızı düğme. Sol altta sarı, iki kulplu, kısa ayaklı bir kupa. Sağ altta krem renkli, köşeleri yuvarlak eski bir bilgisayar ekranı; koyu ekranında yalnızca sarı bir oynat üçgeni. Hepsi hafif yukarıdan, aynı ölçekte, aynı ışıkta. Düz, tek renk krom yeşili arka plan; gölge yok, nesnelerde yeşil yansıma yok. Yazı, harf, rakam olmasın. Oyun hamurundan stop motion sahne; parmak izi dokusu, canlı kırmızı, sarı, mavi, düz stüdyo ışığı.

### 4.2 `nesneler-2` — 1:1, 2×2

> Oyun hamurundan dört küçük nesne, 2×2 düzende; her biri kendi çeyreğinin tam ortasında, birbirine değmeden, aralarında bol boşluk. Sol üstte mavi, küp biçiminde bir gizem kutusu; ön yüzünde krem hamurdan kıvrık bir soru işareti biçimi. Sağ üstte krem renkli, köşeleri yuvarlak bir zar; yüzlerinde yalnızca koyu, yuvarlak noktalar. Sol altta sarı, tepesi yuvarlak klasik bir oyun piyonu. Sağ altta dik duran dikdörtgen bir oyun kartı, arka yüzü bize dönük; lacivert zeminin ortasında büyük mavi bir daire. Hepsi hafif yukarıdan, aynı ölçekte, aynı ışıkta. Düz, tek renk krom yeşili arka plan; gölge yok, nesnelerde yeşil yansıma yok. Soru işareti biçimi dışında yazı, harf, rakam olmasın. Oyun hamurundan stop motion sahne; parmak izi dokusu, canlı kırmızı, sarı, mavi, düz stüdyo ışığı.

**Kontrol:** Renkler yalnızca kırmızı, sarı, mavi, krem ve gri mi; zarda rakam, kartta yazı var mı; nesneler çeyreklerin kenarına değiyor mu? Değiyorsa kesim zorlaşır, yeniden üret.

### 4.3 Ajana — görseller gelince

```
AGENTS.md kurallarına uy. resimler/ klasörüne PROMPTLAR.md 4. bölümdeki sekiz görsel geldi. Yalnızca 2.5B sürümde (html.uc yokken) Sıra sende nesnelerinin, turnuva kupasının, masadaki zarın, piyonun ve kart sırtının CSS biçimlerini bu görsellerle değiştir. 3B sürüme, düğmelerin adlarına ve davranışına dokunma. Her img'de width ve height olsun, alt boş kalsın (ad düğmede yazılı). Bitince 1536 px ve 390 px'te, hareket azaltma açıkken de dene.
```
