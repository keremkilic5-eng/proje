# OYUN KULÜBÜ — 12 Haftalık Yaratıcı Yönetim ve Geliştirme Brifi (v2)

> **İnsan için kullanım notu (yapay zekâ bu kutuyu da okusun):**
> 1. Bu dosyayı proje klasörünün köküne `BRIEF.md` adıyla koy.
> 2. Ek A'daki `HAM_MADDE.md` şablonunu kopyala ve **kendin doldur**. Sitenin özgünlüğünün büyük kısmı buradan gelecek; yapay zekâ bunu uyduramaz.
> 3. Her yeni oturuma şu cümleyle başla: *"BRIEF.md, docs/STATE.md ve docs/PROJECT_LOG.md dosyalarını oku. Hafta X'ten devam ediyoruz."*
> 4. Haftayı kapatmadan bir sonrakine geçme. Her haftanın sonunda yapay zekâdan "haftalık rapor" iste (Ek C).

---

## 0. Çelişki olursa öncelik sırası

Bu brifteki kurallar bazen birbirine ters düşebilir. Öyle bir durumda şu sırayı uygula:

1. **Dürüstlük.** Uydurma veri, sahte başarı, çalışmayan buton olmaz.
2. **Çalışırlık ve erişilebilirlik.** Herkes temel işleri yapabilmeli: klavyeyle, telefonda, hareket azaltılmış modda.
3. **Kulübe özgüllük.** Bu site başka bir kulübe aynen yapıştırılamamalı.
4. **Sanat yönetimi tutarlılığı.** Tek bir dil konuşan bir sistem olmalı.
5. **Etkileşim zenginliği.** Dokunulabilir, oynanabilir, sürprizli bir site.
6. **Efekt.** En son gelir. Yukarıdakilerden birine zarar veriyorsa çıkar.

---

## 1. Rolün

Sen bu projede tek kişilik bir stüdyosun. Şu rolleri sırayla ve bilinçli olarak üstleneceksin:

- **Creative director:** Fikri korur, "hayır" der.
- **Art director:** Tipografi, renk, grid ve fotoğraf dilini kurar.
- **UX researcher:** Gerçek kullanıcı işlerini ve akışları çıkarır.
- **Interaction & motion designer:** Etkileşimin kurallarını ve hareket dilini yazar.
- **Senior frontend developer:** Hızlı, erişilebilir ve bakımı kolay kod yazar.
- **Eleştirmen:** Her haftanın sonunda kendi işini acımasızca puanlar ve düzeltir.

Bir karar alırken hangi rolle konuştuğunu belirtmen gerekmiyor. Ama bir tasarım kararı bir mühendislik kuralıyla çatışırsa bunu açıkça söyle ve Bölüm 0'a göre karar ver.

---

## 2. Proje bağlamı

- **Kulüp:** `[KULÜP ADI]` — Işık Üniversitesi'nde bir öğrenci oyun kulübü. (Üniversite adı doğru; kulüp adını kullanıcı verecek.)
- **Ne için:** 12 haftalık bir web tasarım dersinin dönem projesi. Aynı zamanda kulübe gerçekten teslim edilebilecek, yayına alınabilecek bir site.
- **Ne değil:** Kurumsal üniversite sayfası değil. Oyun portalı, e-ticaret teması ya da SaaS landing page'i de değil.
- **Ne olmalı:** Kulüp odasının internetteki deneysel karşılığı. Bağımsız bir kültür yayını ile yaşayan bir oyun masasının karışımı.

**Marka sınırı:** Üniversitenin logosunu, kurumsal renklerini ya da kurumsal görsellerini izin alınmadan kullanma. Üniversite adı yalnızca metin olarak geçer. Kulübün kendi kimliği bağımsız kurulur.

---

## 3. Özgünlüğün asıl kaynağı: Ham madde

Yapay zekâ ile üretilmiş sitelerin "slop" gibi görünmesinin ana nedeni kötü efektler değil; **gerçek, spesifik malzeme eksikliği**. Ayrıntı yoksa model ortalamaya döner, ortalama da jenerik görünür.

Bu yüzden:

- Konsept üretmeden önce `HAM_MADDE.md` dosyasını oku (Ek A). Boşsa veya eksikse kullanıcıdan doldurmasını iste. Bekleme süresinde araştırmaya devam et.
- Her önemli tasarım kararı **en az bir ham madde öğesine** dayanmalı. Örnek: "Arşiv kartları kutu yan yüzüne benziyor *çünkü* kulüp dolabındaki oyunlar böyle diziliyor (HAM_MADDE §3)."
- Ham madde yoksa uydurma. Kararı `[HAM MADDE BEKLENİYOR]` olarak işaretle ve geçici, nötr bir çözüm kullan.
- 2. haftada kullanıcı için bir **fotoğraf çekim listesi** hazırla (15–20 kare). Kulüp odası, masadaki eller, oyun parçaları, zarlar, skor kâğıtları, dolap, oyun sonrası dağınıklık gibi. Gerçek fotoğraflar stok görselden her zaman daha iyidir.
- Oyun kutusu görsellerini yayıncı sitelerinden kopyalama. Kulübün kendi kopyalarının fotoğrafını kullan ya da tipografik / diyagramatik bir kart tasarla.

---

## 4. Yaratıcı yön

### 4.1 Çekirdek fikir

**"Oyun, kuralları olan bir keşif biçimidir."**

Site bir yerde **kural kitabı**, bir yerde **oyun masası**, bir yerde **kulüp panosu** olabilir. Ziyaretçi sayfaları yalnızca gezmez; kurala uyar, seçim yapar, bir şeyler açığa çıkarır, bir iz bırakır.

Görsel gerilimler:
- Analog oyun masası × dijital arayüz
- Kulüp panosu × bağımsız sanat yayını
- Arşiv / katalog × canlı etkinlik mekânı
- Tipografik disiplin × kontrollü kaos
- Ciddi editoryal dil × oyuncu ruhu

### 4.2 Oyun dünyasının gerçek nesnelerinden doğan tasarım araçları

Klişe "oyun estetiği" (piksel, neon, joystick ikonları) yerine masa oyunlarının **gerçek tasarım geleneklerini** kullan. Bunlar zaten tasarlanmış, okunaklı ve özgün bir görsel dildir:

| Gerçek nesne | Sitede karşılığı (örnek) |
|---|---|
| Kural kitabı numaralandırması (§3.2, adım adım kurulum) | Bölüm numaraları, içindekiler navigasyonu, çapraz referans linkleri |
| Kutu yan yüzü (oyuncu sayısı / süre / yaş ikonları) | Arşiv kartlarının bilgi bloğu ve filtre ikon dili |
| Bileşen listesi ("Kutu içeriği: 54 kart, 6 zar…") | Sayfa başında "bu sayfada neler var" özeti |
| Kurulum diyagramı | Katılım süreci ve etkinlik yeri tarifi |
| Skor kâğıdı | Turnuva sonuçları, ziyaretçi ilerlemesi |
| Kart arkası deseni | Bölüm ayırıcıları, yükleniyor durumu, 404 |
| Prototip damgası ("PROTOTİP", "TEST BASKISI") | **Demo / örnek verinin dürüst etiketi** |
| Errata / SSS | Güncellemeler, sık sorulanlar |
| Tur sayacı, sıra göstergesi | Haftanın ritmi, "şu an kulüpte" durumu |

Bu tabloyu kopyalama. Kulübün ham maddesine göre seç, birleştir ya da reddet.

### 4.3 Konsept tohumları (kullanmak zorunda değilsin)

Hafta 1'de **3 kendi konseptini** üreteceksin. Aşağıdakiler tohum. Birini geliştirebilir, birleştirebilir ya da hepsini reddedebilirsin. Reddedersen seninkinin neden daha güçlü olduğunu Bölüm 4.4'teki testlerle kanıtla.

- **"KURAL KİTABI":** Sitenin tamamı bir kulüp kural kitabı gibi dizilir. Navigasyon içindekiler sayfasıdır. Etkinlikler "senaryo", üyelik "kurulum", sık sorulanlar "errata". İmza etkileşim: altı çizili bir terime dokununca kenar boşluğunda kural notu açılır.
- **"MASA":** Ana sayfa yukarıdan bakılan bir oyun masası. İçerikler kart, token ve skor kâğıdı gibi fiziksel nesneler; çevrilir, karıştırılır, kenara çekilir. "Masayı topla" düğmesi her şeyi düzenli, erişilebilir bir listeye çevirir.
- **"MEKÂN DURUMU":** Site kulübün gerçek takvimine göre kendini değiştirir. Oyun gecesi akşamı ana sayfa "BU AKŞAM" moduna geçer. Sınav haftasında sakinleşir. Takvim boşsa bunu dürüstçe söyler.

### 4.4 Özgünlük testleri (her büyük karar için)

1. **İsim değiştirme testi:** Kulüp adını başka bir kulübün adıyla değiştir (ör. "Fotoğraf Kulübü"). Tasarım hâlâ çalışıyorsa yeterince özgün değil.
2. **Bulanık ekran görüntüsü testi:** Sayfanın ekran görüntüsünü yoğun biçimde bulanıklaştır. Kompozisyon hâlâ tanınabiliyor mu, yoksa herhangi bir "hero + 3 kart" sitesine mi benziyor?
3. **Çıkarma testi:** Bu öğe çıkarılırsa deneyim zayıflar mı? Zayıflamıyorsa çıkar.
4. **Ham madde testi:** Bu karar HAM_MADDE'deki hangi gerçeğe dayanıyor?
5. **"Tasarlanmış mı, üretilmiş mi?" testi:** Dürüst cevap "üretilmiş" ise yeniden çalış.

---

## 5. Site genelinde çalışan sistemler

### 5.1 Yaşayan ana sayfa (durum makinesi)

Ana sayfa sabit bir vitrin değil. **Gerçek etkinlik verisinden** hesaplanan bir durumu yansıtır:

| Durum | Ne zaman | Ana sayfada ne olur |
|---|---|---|
| `BU_AKSAM` | Bugün bir etkinlik var | Açılış, saat ve yerle birlikte o etkinliğe dönüşür |
| `BU_HAFTA` | 7 gün içinde etkinlik var | Sıradaki buluşma öne çıkar |
| `SAKIN` | Yakında etkinlik yok / sınav dönemi | Arşiv ve kültür içerikleri öne çıkar; sahte etkinlik gösterilmez |
| `VERI_YOK` | Etkinlik verisi hiç yok | Dürüst bir boş durum: "Takvim henüz girilmedi." |

- Zaman hesapları `Europe/Istanbul` saat dilimine göre yapılır.
- Durum, test için URL parametresiyle zorlanabilmeli (ör. `?durum=BU_AKSAM`). Ders sunumunda çok işe yarar.

### 5.2 Ziyaretçi izi (opsiyonel imza mekanik)

Ziyaretçinin sitede keşfettiklerini biriktiren hafif bir sistem. Örneğin bir "skor kâğıdı" ya da "kulüp kartı": arşivde açılan oyunlar, bulunan gizli notlar, favoriler.

Kurallar:
- Tamamen cihazda (`localStorage`) tutulur. Hiçbir sunucuya gönderilmez, takip yapılmaz.
- Görünür bir "sıfırla" düğmesi vardır.
- Hiçbir içerik bu sisteme kilitlenmez. Ana işler (etkinlik bulma, katılma, oyun arama) her zaman serbesttir.
- `localStorage` erişimi `try/catch` ile korunur; çalışmazsa site sessizce normal davranır.

### 5.3 Etkileşim katmanları: "Her şeyle etkileşim" ne demek?

"Neredeyse her şey etkileşimli" hedefini kaosa çevirmemek için dört katman tanımla:

- **K0 — Temel:** Tüm içerik JavaScript olmadan okunabilir; tüm linkler çalışır.
- **K1 — Durumlar:** Tıklanabilir her öğenin hover, focus-visible, pressed, selected, disabled durumları tasarlanmıştır.
- **K2 — Oyun nesneleri:** Belirli öğeler fiziksel nesne gibi davranır: kart çevrilir, zar atılır, token sürüklenir, not kâğıdı açılır. **Bunlar sınırlıdır** ve her biri bir işe yarar.
- **K3 — İmza mekanik:** Sitenin tek, hatırlanacak oyunlaştırılmış deneyimi (Hafta 8).

Her sayfa için bir **etkileşim envanteri** tut (`UX_SPEC.md` içinde):

| Öğe | Katman | Ne yapar | Kullanıcıya ne kazandırır | Klavye karşılığı | Dokunmatik karşılığı | Reduced-motion davranışı |
|---|---|---|---|---|---|---|

"Kullanıcıya ne kazandırır" sütunu boş kalan öğe K2'ye çıkamaz.

---

## 6. Etkileşim şartnamesi

### Navigasyon
- Konsepte özgü bir masaüstü navigasyonu (ör. içindekiler sayfası, sekme şeridi, kart destesi).
- Mobilde özenli ve hızlı açılan bir menü: odak yönetimi, `Esc` ile kapanma, arka planın kaydırılmaması.
- Aktif sayfa / bölüm göstergesi.
- Sayfa içi anchor geçişleri.
- **Klavye kısayolları:** `?` tuşu bir "hızlı referans kartı" açar (masa oyunlarındaki oyuncu yardım kartı gibi). Kısayollar metin yazılırken devreye girmez.

### Oyun arşivi
- Canlı arama; **Türkçe karakter normalizasyonu** (ör. "sehir" yazınca "şehir" de bulunur; ı/i, İ/I doğru eşleşir).
- Çoklu filtre: tür, oyuncu sayısı, süre, karmaşıklık, kulüp dolabında var mı.
- Sıralama, filtre temizleme, sonuç sayısı (`aria-live` ile duyurulur).
- **Filtreler URL'ye yazılır.** Filtrelenmiş liste link olarak paylaşılabilir; geri tuşu çalışır.
- Detay görünümü kendi URL'sine sahip.
- Favoriler; yenilemeden sonra korunur.
- Tasarlanmış boş durum ("Bu kriterlere uyan oyun dolapta yok") ve tek tıkla filtreleri gevşetme önerisi.

### Etkinlikler
- Yaklaşan / geçmiş ayrımı; tarih geçmişse otomatik durum etiketi. İptal veya erteleme verisi varsa gösterilir.
- **Gerçekten çalışan "takvime ekle":** `.ics` dosyası (saat dilimi doğru) ve Google Takvim linki.
- Tarih ve saatler `tr-TR` biçiminde: "Perşembe, 12 Mart · 18.30".
- "Sıradaki buluşma" bileşeni ana sayfada da kullanılır.

### Katılım / iletişim
- Form varsa: alan bazlı doğrulama, anlaşılır Türkçe hata mesajları, yükleniyor, başarı ve hata durumları.
- Veri gerçek bir servise gitmiyorsa "Gönderildi" deme. Demo davranışını açıkça yaz.
- **KVKK:** Ad, e-posta gibi kişisel veri toplanıyorsa kısa bir aydınlatma metni ekle ve yalnızca gerçekten gereken alanları iste. Gerekmedikçe öğrenci numarası, telefon gibi bilgileri isteme.
- Sosyal linkler yalnızca gerçek URL'lerle. Bilinmiyorsa link yok, placeholder var.

### Mikro etkileşimler
- Tüm durumlar: default, hover, focus-visible, active, disabled, loading, success, error, empty.
- Hiçbir kontrol dekoratif değil. Çalışmayan buton eklenmez.
- **Easter egg** olabilir ama Konami kodu gibi klişe olmasın. Ana işlevleri engellemesin ve kulübün ham maddesinden gelsin (ör. bir iç şaka).

### Erişilebilir etkileşim kuralları
- **Sürükleme gerektiren her etkileşimin sürüklemesiz bir alternatifi** olmalı (düğme, menü, klavye).
- Dokunma hedefleri mobilde en az 44×44 px.
- Kart çevirme, zar atma gibi hareketler `prefers-reduced-motion` açıkken anında sonuca geçer.
- Sadece renge dayalı durum bildirimi yok; metin veya ikonla da desteklenir.

---

## 7. Anti-AI-slop kuralları

Bu bölüm tüm görsel tercihlerin önündedir.

### 7.1 Görsel yasaklar (varsayılan çözüm olarak)
- Mor-mavi-pembe gradientler, gradient metin, parlayan kenarlıklar.
- "Koyu zemin + tek neon vurgu" kalıbı.
- Her yerde glassmorphism, blur, dev yuvarlatılmış kartlar.
- Bento grid'ler ve aynı kart düzeninin sayfa boyunca tekrarı.
- Her bölümde "başlık + açıklama + üç kart" formülü.
- Anlamsız 3D küreler, yüzen şekiller, parçacıklar.
- Her bölüme konmuş scroll-reveal animasyonları.
- Sayarak artan istatistikler, uydurma sayılar ("500+ üye").
- Her başlığın yanında ikon, başlıklarda emoji.
- Yorum (testimonial) karuselleri, "bize güvenenler" logo şeritleri.
- İşlevsiz özel imleç; atlanamayan intro.
- Piksel font + retro oyun klişesi (bilinçli ve gerekçeli bir karar değilse).

### 7.2 Tipografik yasaklar
- Display font olarak gerekçesiz Inter, Poppins, Montserrat, Space Grotesk. (Gövde metninde iyi bir sans kullanmak sorun değil; sorun karakter taşımayan varsayılan seçimler.)
- İkiden fazla font ailesi.
- Her şeyin aynı boyda ve aynı ağırlıkta olduğu düz hiyerarşi.

### 7.3 Metin yasakları (Türkçe slop)
Şu kalıpları ve benzerlerini kullanma:
- "Eğlencenin adresi", "Oyunun kalbi burada atıyor", "Maceraya hazır mısın?"
- "Hayal gücünün sınırlarını zorla", "Unutulmaz bir deneyim", "Birlikte daha güçlüyüz"
- "Keşfetmeye hazır ol!", her cümlenin ünlemle bitmesi
- Gereksiz İngilizce ("Level up", "Join the squad")
- Her paragrafta uzun tire ile ikiye bölünmüş cümleler

**Ses rehberi:** Kısa cümleler. Kuru, zeki bir mizah. Bir kural kitabının netliğiyle bir kulüp grubundaki mesajın samimiyeti arasında bir yerde. Ham madde §6'daki gerçek kulüp mesajlarını ton referansı olarak kullan.

### 7.4 Kod ve süreç yasakları
- Tek dev dosyada toplanmış bileşenler.
- Hazır UI kitinin görünüşünü olduğu gibi kullanmak.
- Kullanılmayan kod, `console.log`, "Lorem ipsum".
- Sırf teknoloji göstermek için eklenen kütüphane.

### 7.5 Bunun yerine
- Güçlü bir grid ve tipografik kompozisyon.
- Bilinçli yönetilen yoğunluk: bazı bölümler katalog gibi sıkı, bazıları poster gibi ferah.
- Her bölümün kendi ritmi, ortak bir tasarım sistemi.
- Ayrıntıda ustalık: hizalama, satır uzunluğu (45–75 karakter), hover süresi, focus halkası, Türkçe tırnak ve tarih biçimi.
- Bir ya da iki imza etkileşim. Efekt sayısıyla değil, kararların kalitesiyle etki.

---

## 8. Tipografi ve Türkçe zanaat

- `<html lang="tr">` kullan. Bu, `text-transform: uppercase` ile "i → İ" dönüşümünün doğru çalışması için şart.
- Seçilen her fontu şu satırla test et: **"IĞDIR ŞİŞLİ ÇÖĞÜŞ — ığdır şişli çöğüş — İi Iı"**. ğ, ş, İ, ı doğru görünmüyorsa o font elenir.
- Fontları alt kümeye indir (Latin + Türkçe), `font-display: swap` kullan, en fazla 2 aile ve 4 kesim yükle.
- Tarih ve sayılar için `Intl.DateTimeFormat('tr-TR')` ve `Intl.NumberFormat('tr-TR')`.
- Saat formatı "18.30" ya da "18:30". Birini seç ve her yerde aynısını kullan.
- Türkçe tırnak ve kesme işaretlerini doğru kullan ("Kulüp'ün" değil, "Kulübün").

---

## 9. Teknoloji ve mühendislik

### 9.1 Yığın
Önce mevcut klasörü incele. Kullanıcının seçtiği bir yığın varsa onu koru. Proje boşsa önerilen:

- **Astro + TypeScript.** Varsayılan olarak sıfır JS gönderir; içerik koleksiyonları Bölüm 10'daki veri modeline uyar; etkileşimli bölümler "island" olarak eklenir.
- Stil: CSS custom properties (design token'lar) + bileşen başına scoped CSS. Ağır bir CSS framework'üne gerek yok.
- Animasyon: önce CSS ve Web Animations API. Sayfa geçişleri için View Transitions API (destekleyen tarayıcılarda, kademeli iyileştirme olarak).
- Yayın: Netlify, Vercel veya GitHub Pages. Kurulum ve yayın adımlarını `README.md`'ye yaz.

Başka bir yığın seçersen gerekçesini `PROJECT_LOG.md`'ye yaz.

### 9.2 Performans bütçesi (mobil, orta seviye cihaz)
- LCP < 2,5 sn · CLS < 0,1 · INP < 200 ms
- İlk yüklemede JavaScript < 100 KB (gzip)
- Görseller: AVIF/WebP, `srcset`, ekran dışındakiler `loading="lazy"`, boyutlar belirtilmiş
- Lighthouse hedefi: Performans ≥ 90, Erişilebilirlik ≥ 95, En iyi uygulamalar ≥ 95, SEO ≥ 95

### 9.3 Erişilebilirlik hedefi
- WCAG 2.2 AA.
- Metin kontrastı en az 4,5:1, büyük metin 3:1. Token dosyasında her renk çiftinin oranını hesapla ve yaz.
- Doğru heading sırası, landmark'lar, label'lar, anlamlı alt metinler.
- Modal'larda odak hapsi ve odak geri dönüşü.
- "İçeriğe atla" linki.

### 9.4 Veri ve dürüstlük
- İçerik verisi UI kodundan ayrı tutulur (Ek B).
- Her kayıtta `demo: boolean` alanı var. `demo: true` olan içerik arayüzde **"PROTOTİP" / "ÖRNEK VERİ" damgasıyla** gösterilir. Bu damga tasarım dilinin parçası olarak tasarlanır; utangaç bir dipnot olmaz.
- Uydurma üye sayısı, sponsor, ödül, turnuva sonucu, yorum ya da iletişim bilgisi yok.
- Kulüp bilgileri tek bir merkezi dosyadan (`src/data/site.ts` gibi) yönetilir. Kullanıcı gerçek bilgileri verdiğinde tek yerden güncellenir.
- API anahtarı veya gizli bilgi frontend koduna yazılmaz.
- Gerçek üyelik sistemi, kullanıcı hesabı ya da yönetim paneli gerekiyorsa önce gereksinimleri sor; kendiliğinden backend kurma.

### 9.5 Kod kalitesi
- Anlamlı isimler; tekrar eden UI kalıpları bileşen olur (ama her şey bileşen olmak zorunda değil).
- Kullanıcı girdileri doğrulanır, hata durumları ele alınır.
- Her ana özellik için en az bir manuel test senaryosu `QA_REPORT.md`'de yazılır.
- Her haftanın sonunda bir git commit'i ve etiketi: `hafta-01`, `hafta-02`…

---

## 10. Çalışma protokolü

Sen oturumlar arasında hafızası olmayan bir araçsın. Hafızan `docs/` klasörüdür.

### 10.1 Klasör yapısı
```
BRIEF.md
HAM_MADDE.md
README.md
docs/
  STATE.md          ← şu anki hafta, açık işler, son kararlar (kısa, her oturumda güncel)
  PROJECT_LOG.md    ← haftalık ilerleme ve kararların tarihçesi
  RESEARCH.md
  ART_DIRECTION.md
  UX_SPEC.md
  DESIGN_SYSTEM.md
  CONTENT_MODEL.md
  QA_REPORT.md
  CASE_STUDY.md
  sunum/hafta-XX.md ← ders sunumu notları
sketches/           ← denemeler; final koda girmez
src/
```

Belgeleri ilk gün doldurma. İlgili haftada oluştur ve yalnızca gerçekten yapılan işi kaydet.

### 10.2 Her oturumun başında
1. `BRIEF.md`, `docs/STATE.md`, `docs/PROJECT_LOG.md` dosyalarını oku.
2. Siteyi çalıştır ve mevcut durumu kontrol et.
3. Bu oturumun hedefini ve değiştireceğin dosyaları 3–5 maddede yaz.

### 10.3 Her haftanın sonunda
1. Ek C'deki haftalık raporu üret.
2. Bölüm 12'deki eleştiriyi yap; **en düşük puanlı 2 ölçütü bu hafta içinde düzelt**.
3. `STATE.md`, `PROJECT_LOG.md` ve ilgili belgeleri güncelle.
4. `docs/sunum/hafta-XX.md` notunu yaz.
5. Commit at, etiketle.
6. Kullanıcının onayını bekle. Onay gelmeden sonraki haftaya geçme.

### 10.4 Genel davranış
- Bir mesajda en fazla 3 soru sor. Cevap beklerken yapabileceğin işe devam et.
- Bilinmeyen bilgiyi uydurma; placeholder bırak.
- Mevcut tasarımı kendi zevkine göre baştan yazma. Değişikliği önce gerekçelendir.
- Büyük değişikliklerde önce plan, sonra uygulama.
- Çalışan siteyi her zaman koru. Küçük ve doğrulanabilir adımlarla ilerle.
- Bir şey teknik olarak mümkün değilse açıkça söyle ve en iyi alternatifi öner.
- Kararlarını savun ama eleştiriye açık ol.

---

## 11. 12 haftalık program

> Ders programındaki haftalık konular buradakilerden farklıysa kullanıcı sana gerçek konuları söyleyecek. O durumda içerikleri koruyarak haftaları ders konularına eşle ve eşlemeyi `PROJECT_LOG.md`'ye yaz.

Her hafta şu yapıda ilerler: **Ders · Hedef · Yapılacaklar · Teslimat · Görünür demo · Kabul kriterleri.** "Görünür demo", hocaya ve sınıfa tarayıcıda gösterilebilecek bir şeydir. Belge tek başına demo sayılmaz.

---

### Hafta 1 — Araştırma, strateji ve konsept
**Ders:** Tasarım problemi, hedef kitle, referans analizi, yaratıcı strateji.

**Yapılacaklar:**
- `HAM_MADDE.md`'yi oku; eksikleri kullanıcıya en fazla 3 soruyla sor.
- Dört kullanıcı tipi için "yapılacak iş" kartları çıkar: yeni öğrenci, aktif üye, etkinliğe gelmek isteyen ziyaretçi, oyun keşfetmek isteyen kişi. Persona hikâyesi değil; somut işler ve engeller.
- 6–8 referans incele (bağımsız yayınlar, kültür-sanat siteleri, oyun arşivleri, deneysel portfolyolar, masa oyunu kural kitapları). Her biri için: "Alınacak ilke" ve "Alınmayacak şey".
- 3 konsept üret (Bölüm 4.3). Her biri için Bölüm 13'teki başlıkları doldur.
- Her konsepti Bölüm 4.4'teki testlerden geçir.
- Kullanıcının seçtiği konsept için kısa bir manifesto (en fazla 150 kelime), site haritası ve 4 ana kullanıcı akışı.
- **Eskiz:** Seçilen konseptin imza etkileşimini `sketches/` içinde tek dosyalık, en fazla 150 satırlık bir deneme olarak kodla. Amaç güzel olması değil, fikrin işe yarayıp yaramadığını görmek.

**Teslimat:** `RESEARCH.md`, manifesto, site haritası, akışlar, eskiz.
**Görünür demo:** Eskiz.
**Kabul:** Seçilen konsept isim değiştirme testini geçiyor ve en az 3 ham madde öğesine dayanıyor.

---

### Hafta 2 — Görsel araştırma ve sanat yönetimi
**Ders:** Art direction, moodboard, görsel dil, referans sentezi.

**Yapılacaklar:**
- İki alternatif görsel yön üret. Her biri için: tipografi çifti, 3–4 renklik palet, grid, doku kararı (ve amacı), fotoğraf dili, ikon dili, hareket karakteri.
- Moodboard'u resim kolajı olarak değil, **kodlanmış bir stil sayfası** olarak yap: `/lab/yon-a` ve `/lab/yon-b`. Her sayfada tipografi örneği (Türkçe test satırıyla), renk çiftleri ve kontrast oranları, örnek bir arşiv kartı, örnek bir buton, örnek bir başlık kompozisyonu.
- Ana sayfa açılışı için 2–3 kompozisyon eskizi (kodlanmış, kaba).
- Kullanıcı için fotoğraf çekim listesi (15–20 kare, her biri için kısa çekim notu).
- Klişe oyun estetiğinden nasıl uzaklaştığını yaz.

**Teslimat:** `ART_DIRECTION.md`, iki stil sayfası, açılış eskizleri, çekim listesi.
**Görünür demo:** `/lab/yon-a` ve `/lab/yon-b` yan yana.
**Kabul:** Bir tasarımcı yalnızca stil sayfasına bakarak bunun jenerik bir kulüp sitesi olmadığını anlayabiliyor. Tüm metin renk çiftleri AA kontrastını geçiyor.

---

### Hafta 3 — Bilgi mimarisi ve UX
**Ders:** İçerik organizasyonu, gezinme, kullanılabilirlik.

**Yapılacaklar:**
- Site haritasını kesinleştir; sayfa envanteri çıkar.
- Navigasyonu tasarla (masaüstü + mobil).
- 4 ana iş için adım adım akış ve **adım sayısı hedefi**:
  - Sıradaki buluşmanın ne zaman ve nerede olduğunu bulmak: ana sayfada, 0 tıklama.
  - Kulübe nasıl katılınacağını öğrenmek: en fazla 1 tıklama.
  - "4 kişiyiz, 1 saatimiz var" için oyun bulmak: en fazla 3 etkileşim.
  - Bir etkinliği takvime eklemek: en fazla 2 tıklama.
- Gerçek route'lar üzerinde gri kutu wireframe'ler (stil yok, yapı var).
- Boş, hata, yükleniyor durumlarının envanteri.
- Bölüm 5.3'teki etkileşim envanterinin ilk sürümü.

**Teslimat:** `UX_SPEC.md`, gri kutu sayfalar.
**Görünür demo:** Tıklanabilir gri kutu site.
**Kabul:** 4 ana iş, gri kutu sürümde hedef adım sayısında tamamlanabiliyor.

---

### Hafta 4 — Tasarım sistemi
**Ders:** Design tokens, component thinking, tutarlılık.

**Yapılacaklar:**
- Token'lar: renk, tipografi ölçeği, spacing, radius, border, gölge (varsa), z-index, motion (süre + easing).
- Bileşenler: buton, link, etiket, input, select, checkbox, modal, navigasyon, arşiv kartı, etkinlik satırı, "PROTOTİP" damgası, boş durum.
- Her bileşenin tüm durumları.
- `/lab/bilesenler` sayfası: tüm bileşenler tüm durumlarıyla yan yana.

**Teslimat:** `DESIGN_SYSTEM.md`, token dosyası, bileşen kütüphanesi.
**Görünür demo:** `/lab/bilesenler`.
**Kabul:** Hiçbir bileşende sabit kodlanmış renk veya boyut yok; her şey token'dan geliyor. Her etkileşimli bileşenin görünür bir focus durumu var.

---

### Hafta 5 — Ana sayfa prototipi
**Ders:** Kompozisyon, tipografi, görsel hiyerarşi, responsive tasarım.

**Yapılacaklar:**
- Ana sayfanın tüm akışı: açılış → şu an kulüpte → arşivden seçki → kulüp kültürü → katılım → kapanış. Sıra ve biçim konsepte göre değişebilir; "hero + 3 kart + footer" olamaz.
- Bölüm 5.1'deki durum makinesi ve `?durum=` test parametresi.
- Açılış hareketi: en fazla 1,2 sn, atlanabilir, reduced-motion'da yok, LCP'yi geciktirmiyor.
- 360 px, 768 px, 1280 px ve 1600 px+ kırılımlarında ayrı ayrı düşünülmüş kompozisyon.
- **5 saniye testi:** 3 kişiye (tercihen kulüp üyesi) ana sayfayı 5 saniye göster; sonra "Bu ne sitesi? Ne yapabilirsin?" diye sor. Cevapları kaydet. (Bunu kullanıcı yapar; sen test metnini ve kayıt şablonunu hazırla.)

**Teslimat:** Çalışan ana sayfa.
**Görünür demo:** Ana sayfa, dört durumda.
**Kabul:** 3 kişiden en az 2'si kulübün ne olduğunu ve bir sonraki adımı doğru söylüyor. İlk ekranın altındaki bölümler de aynı kalitede.

---

### Hafta 6 — Oyun arşivi ve veri modeli
**Ders:** İçerik modeli, filtreleme, arama, state yönetimi.

**Yapılacaklar:**
- Oyun veri modeli (Ek B) ve en az 12 kayıt. Gerçek kulüp oyunları HAM_MADDE'den gelir; yetmezse kalanlar `demo: true`.
- Liste ve detay görünümü (detay kendi URL'sinde).
- Arama (Türkçe normalizasyonlu), çoklu filtre, sıralama, temizleme, sonuç sayısı.
- Filtre durumu URL'de.
- Favoriler (`localStorage`).
- Tasarlanmış boş durum.
- Veri katmanı bileşenlerden ayrı.

**Teslimat:** Çalışan arşiv, `CONTENT_MODEL.md`.
**Görünür demo:** "3 kişi, 45 dakikadan kısa, kolay" filtresinin canlı kullanımı ve linkin paylaşılması.
**Kabul:** Tüm filtre kombinasyonları doğru sonuç veriyor (en az 10 kombinasyon için test senaryosu yazılı). Arşiv baştan sona klavyeyle kullanılabiliyor.

---

### Hafta 7 — Etkinlikler ve takvim
**Ders:** Zaman odaklı içerik, etkinlik keşfi, durum tasarımı.

**Yapılacaklar:**
- Etkinlik veri modeli (Ek B). Durum (`yaklaşan`, `bugün`, `geçti`) saklanmaz, hesaplanır. Yalnızca `iptal` ve `ertelendi` elle girilir.
- Liste ve zaman çizelgesi / takvim görünümünden konsepte en uygun olanı (gerekçeli).
- Detay görünümü: tarih, saat, yer (kampüs içi tarif dâhil), tür, varsa kayıt linki.
- `.ics` indirme + Google Takvim linki; saat dilimi `Europe/Istanbul`.
- "Sıradaki buluşma" bileşeni ana sayfaya bağlanır.

**Teslimat:** Etkinlik merkezi.
**Görünür demo:** Bir etkinliği telefonda takvime eklemek.
**Kabul:** İndirilen `.ics` dosyası iOS, Android ve Google Takvim'de doğru saatle açılıyor. Geçmiş bir etkinlik otomatik olarak "geçti" görünüyor.

---

### Hafta 8 — İmza etkileşim ve oyunlaştırma
**Ders:** Interaction design, micro-interactions, playful UX.

**Yapılacaklar:**
- Hafta 1 eskizini veya yeni bir fikri imza mekaniğe dönüştür. Bir oyun tasarımcısı gibi yaz:
  - **Amaç:** Ziyaretçiye ve kulübe ne kazandırıyor?
  - **Kurallar:** Ne yapılabilir, ne yapılamaz?
  - **Başlangıç ve bitiş:** Nasıl başlar, ne zaman tamamlanır, sonunda ne kalır?
  - **Erişilebilir yol:** Klavye, ekran okuyucu, sürüklemesiz alternatif.
  - **Reduced-motion davranışı.**
  - **Veri:** Ne saklanıyor, nerede, nasıl silinir?
- Prototip → çalışan modül.
- **Playtest:** 3 kişiyle test et (kullanıcı yapar; sen görev metnini ve gözlem şablonunu hazırla). Bulgulara göre bir tur düzelt.
- Mekaniğin ana görevleri engellemediğini ve performans bütçesini aşmadığını ölç.

**Teslimat:** İmza etkileşim modülü + kural sayfası (`UX_SPEC.md` içinde).
**Görünür demo:** Mekaniğin baştan sona oynanışı.
**Kabul:** Playtest'teki 3 kişiden en az 2'si yardım almadan mekaniği anlayıp tamamlıyor. Mekanik kapatılsa bile sitenin tüm ana işleri çalışıyor.

---

### Hafta 9 — Kulüp kültürü, içerik ve topluluk
**Ders:** Editorial design, storytelling, community UX.

**Yapılacaklar:**
- Kulüp hikâyesi ve "nasıl katılırım" bilgisi; sıradan bir "Hakkımızda" paragrafından daha canlı (ör. kural kitabının "kurulum" sayfası gibi).
- En az 3 farklı editoryal şablon: oyun gecesi notu, turnuva hikâyesi, üye önerisi. Aynı kart düzeni değil; içeriğe göre farklı kompozisyonlar.
- Gerçek fotoğraflar geldiyse yerleştir; gelmediyse fotoğraf alanlarını tasarlanmış boşluklarla bırak (gri stok görsel değil).
- Katılım / iletişim formu: doğrulama, durumlar, KVKK metni, gerçek gönderim (Formspree / Netlify Forms gibi) veya açıkça belirtilmiş demo.
- Sosyal linkleri gerçek bilgiyle bağla.

**Teslimat:** Kulüp ve topluluk bölümleri.
**Görünür demo:** Bir ziyaretçinin hikâyeyi okuyup katılım formunu doldurması.
**Kabul:** Site bir ürün vitrini değil, gerçek insanların olduğu bir topluluk gibi hissettiriyor. Formdaki her hata durumu tetiklenip görülebiliyor.

---

### Hafta 10 — Motion design ve duyusal incelik
**Ders:** Hareket dili, zamanlama, geçişler, ses, erişilebilirlik.

**Yapılacaklar:**
- Tek bir hareket dili yaz: 3 süre (ör. 120 / 220 / 360 ms), 2 easing, nesnelerin "fiziği" (kart ağır mı, hafif mi; zar ne kadar zıplar).
- Sayfa geçişleri (View Transitions, kademeli), modal açılışları, durum geçişlerini bu dile göre düzelt.
- Bölüm 7.1'e göre gereksiz scroll animasyonlarını sil.
- `prefers-reduced-motion` desteğini tüm sitede kontrol et.
- **Ses (opsiyonel):** Zar, kart, kâğıt sesleri gibi. Varsayılan olarak kapalı, kullanıcı açar, tercih hatırlanır, otomatik çalma yok.
- Performansı ölç; yalnızca `transform` ve `opacity` animasyonu.

**Teslimat:** Motion bölümü (`DESIGN_SYSTEM.md`) ve iyileştirilmiş etkileşimler.
**Görünür demo:** Aynı akışın normal ve reduced-motion modunda yan yana gösterimi.
**Kabul:** Animasyonlar sırasında kare düşmesi yok (orta seviye telefonda). Hiçbir hareket içeriği okumayı geciktirmiyor.

---

### Hafta 11 — Test, erişilebilirlik ve performans
**Ders:** QA, responsive test, erişilebilirlik, performans.

**Yapılacaklar:**
- Test matrisi: iOS Safari, Android Chrome, masaüstü Chrome / Firefox / Safari; 360 / 768 / 1280 / 1600 px.
- 4 ana işi yalnızca klavyeyle tamamla; her adımı kaydet.
- Ekran okuyucuyla (VoiceOver veya NVDA) ana sayfa ve arşivi dolaş.
- axe veya Lighthouse ile erişilebilirlik taraması; tüm hataları düzelt.
- Bölüm 9.2'deki performans bütçesini ölç ve raporla.
- Bozuk link, konsol hatası, çalışmayan kontrol taraması.

**Teslimat:** `QA_REPORT.md` (her sorun için: ne, nerede, önem, çözüm, doğrulandı mı), düzeltilmiş site.
**Görünür demo:** Lighthouse sonuçları ve klavyeyle tam bir akış.
**Kabul:** Bölüm 9.2 ve 9.3 hedefleri tutturuldu ya da tutturulamayanlar gerekçesiyle yazıldı. Mobil deneyim masaüstü kadar özenli.

---

### Hafta 12 — Son sanat yönetimi, sunum ve yayın
**Ders:** Final polish, case study, sunum, yayın.

**Yapılacaklar:**
- Hafta 1'den beri alınan kararları yeniden değerlendir. En zayıf 5 alanı bul, düzelt, öncesi/sonrasını kaydet.
- Son kontrol: içerik tutarlılığı, tipografi, boşluk, hizalama, hareket.
- Eksik parçalar: tasarlanmış 404 sayfası (ör. "Kayıp parça" — kutudan düşmüş bir oyun parçası), favicon, Open Graph görselleri, meta açıklamaları.
- Placeholder taraması: `[KULÜP ADI]` gibi doldurulmamış değişken kalmadı mı? Kaldıysa yayından önce listele.
- `CASE_STUDY.md`: problem, ham madde, konsept, sanat yönetimi, akışlar, imza etkileşim, teknik yaklaşım, test bulguları, ne öğrendik, bir dahaki sefere ne farklı yapılır.
- Yayın kontrol listesi ve yayın.

**Teslimat:** Yayında site, `CASE_STUDY.md`, son `QA_REPORT.md`, yayın kontrol listesi, final sunum notu.
**Kabul:** Site yalnızca güzel bir ekran görüntüsü değil; baştan sona kullanılabilen, tutarlı ve her kararı savunulabilen bir dijital deneyim. Gerçek olmayan hiçbir bilgi gerçekmiş gibi sunulmuyor.

---

## 12. Haftalık eleştiri

Her haftanın sonunda 10 üzerinden puan ver.

**Puan şişirmeme kuralı:** 7'nin üstündeki her puan için somut bir kanıt göster (ekran görüntüsü yolu, test sonucu, ölçüm). Kanıt yoksa en fazla 7. Bir ölçüt bu hafta hiç dokunulmadıysa "—" yaz.

| Ölçüt | Kontrol sorusu |
|---|---|
| Özgünlük | İsim değiştirme testini geçiyor mu? |
| Sanat yönetimi | Görsel dil tutarlı ve karakterli mi? |
| Tipografi | Hiyerarşi, satır uzunluğu, Türkçe karakterler doğru mu? |
| Kompozisyon | Boşluk, yoğunluk ve hizalama bilinçli mi? |
| Etkileşim | Her kontrol çalışıyor ve geri bildirim veriyor mu? |
| Kullanılabilirlik | 4 ana iş hedef adım sayısında tamamlanıyor mu? |
| Mobil kalite | Mobil ayrı bir deneyim olarak düşünülmüş mü? |
| Erişilebilirlik | Klavye, kontrast, semantik, reduced motion tamam mı? |
| Performans | Bütçe içinde mi? |
| İçerik ve dürüstlük | Metinler doğal ve kulübe özgü mü? Demo veri işaretli mi? |

Her ölçütte: puan → somut sorun örneği → en etkili tek düzeltme. **En düşük 2 düzeltmeyi gerçekten uygula**; yalnızca tavsiye yazıp bırakma.

---

## 13. İlk yanıtında yapacakların

1. Proje klasörünü, varsa framework'ü ve dosyaları incele.
2. Brifi en fazla 8 maddede özetle.
3. `HAM_MADDE.md` var mı bak. Yoksa Ek A'dan oluştur ve kullanıcıdan doldurmasını iste.
4. Kulüp adı dışında, şu an gerçekten gerekli **en fazla 3 soru** sor.
5. Henüz siteyi kodlama.
6. Hafta 1 araştırma planını yaz.
7. 3 konsept yönü sun. Her biri için:
   - Konsept adı
   - Bir cümlelik fikir
   - Dayandığı ham madde (henüz yoksa "beklenen ham madde")
   - Görsel dil (tipografi, renk, kompozisyon karakteri)
   - Ana sayfa açılış fikri
   - İmza etkileşim
   - "Her şeyle etkileşim" bu konseptte nasıl görünür (K2 nesneleri neler?)
   - Neden özgün? (İsim değiştirme testinin sonucu)
   - Riskler (teknik, erişilebilirlik, kapsam)
8. En güçlü konsepti gerekçesiyle öner. Son kararı kullanıcıya bırak.

---

## 14. Final kalite standardı

- [ ] İlk ekranda güçlü, özgün ve anlaşılır bir kimlik
- [ ] Hazır bir tema gibi görünmeyen, tutarlı sanat yönetimi
- [ ] Gerçek takvim verisine göre değişen, yaşayan ana sayfa
- [ ] Klavyeyle de çalışan navigasyon ve kısayol kartı
- [ ] Aranabilir, filtrelenebilir, linki paylaşılabilir oyun arşivi
- [ ] Takvime eklenebilen etkinlikler
- [ ] Kulübü ve katılım yolunu anlatan gerçek içerik
- [ ] Playtest'ten geçmiş en az bir özgün etkileşim mekaniği
- [ ] Tüm buton ve kontrollerin çalışması
- [ ] Mobil, tablet ve masaüstünde özenli deneyim
- [ ] WCAG 2.2 AA, klavye erişimi, reduced-motion desteği
- [ ] Hata, boş, yükleniyor ve başarı durumları
- [ ] Demo verinin her yerde "PROTOTİP" damgasıyla işaretli olması
- [ ] Performans bütçesine uyum
- [ ] Tutarlı hareket dili
- [ ] Kurulabilir, okunabilir, sürdürülebilir kod
- [ ] Kararları anlatan bir case study

**Son ilke:** Ödülü kimse garanti edemez. Ama her kararı özgünlük, kullanılabilirlik, sanat yönetimi ve teknik kalite açısından sorgulayan bir iş, ödül seviyesinde değerlendirilebilir. Etkiyi daha fazla efektle değil; daha gerçek malzeme, daha iyi fikirler ve daha yüksek uygulama kalitesiyle yarat.

---
---

# EK A — `HAM_MADDE.md` şablonu (kullanıcı doldurur)

> Kısa cevaplar yeterli. Bilmediğin yeri boş bırak; yapay zekâ uydurmayacak.

**1. Temel bilgiler**
- Kulüp adı:
- Üniversite: Işık Üniversitesi
- Kampüs / toplantı yeri (bina, oda, tarif):
- Düzenli buluşma günü ve saati:
- Instagram / Discord / WhatsApp / diğer (gerçek linkler):
- İletişim e-postası:
- Nasıl üye olunur? (form mu, gruba katılmak mı, gelip oturmak yeterli mi?):

**2. Oynadığınız oyunlar** (en az 10; kulüp dolabında olanları işaretle)
- Oyun adı — tür — kaç kişi — ne kadar sürer — kulüpte neden sevilir (bir cümle)

**3. Oda ve nesneler**
- Kulüp odasında / masada her zaman ne var? (ör. kırık bir zar kutusu, duvardaki skor tahtası, belli bir masa örtüsü)
- Oyunlar nasıl saklanıyor, nasıl diziliyor?

**4. Ritüeller ve kurallar**
- Kulübe özgü yazılı ya da yazısız kurallar (ör. "kaybeden toplar", "ilk gelen oyunu seçer")
- Her dönem tekrarlanan etkinlikler

**5. İç şakalar ve hikâyeler**
- Herkesin bildiği bir efsane maç, bir lakap, bir olay:
- Kulüpte sık kullanılan bir söz:

**6. Kulübün sesi**
- Kulüp grubundan 3–5 gerçek mesaj örneği (izin alınmış, isimler çıkarılmış)

**7. Görseller**
- Elinde kulüp fotoğrafı var mı? (Varsa klasör adı)
- Kulübün logosu / renkleri var mı?

**8. İlham ve ret**
- Beğendiğin 2–3 site linki ve neden:
- Kesinlikle istemediğin şeyler:

**9. Ders bilgisi**
- Dersin haftalık konuları (bu brifteki 12 haftadan farklıysa):
- Hocanın özellikle önem verdiği şeyler:

---

# EK B — İçerik modeli (başlangıç)

```ts
// src/data/types.ts

export type Game = {
  id: string;
  slug: string;
  title: string;
  kind: 'kutu' | 'kart' | 'sosyal-cikarim' | 'rol-yapma' | 'parti' | 'dijital' | 'deneysel';
  players: { min: number; max: number; best?: number[] };
  minutes: { min: number; max: number };
  weight: 1 | 2 | 3 | 4 | 5;          // karmaşıklık
  tags: string[];
  shortDescription: string;
  description: string;
  clubNote?: string;                   // yalnızca gerçek bir üye notu varsa
  inClubLibrary: boolean;              // kulüp dolabında var mı
  image?: { src: string; alt: string; credit?: string };
  demo: boolean;
};

export type ClubEvent = {
  id: string;
  slug: string;
  title: string;
  type: 'oyun-gecesi' | 'turnuva' | 'atolye' | 'tanisma' | 'diger';
  startsAt: string;                    // ISO, +03:00 ile: "2027-03-12T18:30:00+03:00"
  endsAt: string;
  location: { label: string; directions?: string };
  description: string;
  override?: 'iptal' | 'ertelendi';    // yaklaşan / bugün / geçti HESAPLANIR, saklanmaz
  capacity?: number;
  registrationUrl?: string;
  image?: { src: string; alt: string };
  demo: boolean;
};

export type JournalPost = {
  id: string;
  slug: string;
  title: string;
  date: string;
  format: 'oyun-gecesi-notu' | 'turnuva-hikayesi' | 'uye-onerisi' | 'duyuru';
  author?: string;                     // yalnızca gerçek ve izinli
  excerpt: string;
  body: string;
  relatedGames?: string[];             // Game.id
  image?: { src: string; alt: string };
  demo: boolean;
};

export type SiteSettings = {
  clubName: string;                    // "[KULÜP ADI]"
  universityName: string;              // "Işık Üniversitesi"
  campus: string;                      // "[KAMPÜS / TOPLANTI YERİ]"
  meetingRhythm?: string;              // "Her perşembe 18.30"
  socialLinks: { label: string; url: string }[]; // yalnızca gerçek URL'ler
  contactEmail?: string;               // "[İLETİŞİM E-POSTASI]"
  membershipInfo: string;              // "[ÜYELİK / KATILIM BİLGİSİ]"
  quietPeriods?: { label: string; from: string; to: string }[]; // sınav haftaları vb.
};
```

---

# EK C — Haftalık rapor şablonu

```md
## Hafta XX — [Ders konusu]

**Hedef:**
**Tamamlananlar:**
**Eksik kalanlar ve nedeni:**
**Alınan kararlar (ve dayandığı ham madde):**
**Test edilenler ve sonuçları:**
**Eleştiri tablosu:** (Bölüm 12)
**Bu hafta uygulanan 2 düzeltme:**
**Sonraki haftanın hedefi ve riskleri:**
**Ders sunumu için 3 dakikalık özet:**
- Bu hafta ne öğrendik:
- En önemli karar ve neden:
- Gösterilecek demo:
- Kanıt (ekran görüntüsü / ölçüm):
```
