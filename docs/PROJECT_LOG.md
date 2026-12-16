# PROJECT_LOG · Kararlar ve gerekçeleri

Brif 12 haftalık bir süreç anlatıyor; ders sitesindeki duyuru üzerine yalnızca final için gereken işler yapıldı (9. hafta görsel dil ve maskot, 11. hafta kalite kontrolü, 12. hafta teslim listesi). Haftalar sıkıştırıldı.

## 16 Aralık 2026

**Yığın.** Makinede Node, git ve Python yok. Bu yüzden derleme adımı olmayan düz HTML, CSS ve JavaScript seçildi. Betikler modül değil, `defer` ile yüklenen klasik dosyalar: site çift tıklayıp `file://` ile açıldığında da çalışıyor. Brifteki Astro/TypeScript önerisinin yerine geçen bu seçim, yayını da basitleştiriyor (GitHub Pages dosyaları olduğu gibi sunar).

**Ad: Düşeş.** Brifte kulüp adı `[KULÜP ADI]` olarak açık bırakılmıştı. Tavlada iki altı; Türkçe, kısa, söylemesi keyifli ve zar masasıyla doğrudan bağlı. Önerilen ad olarak işaretlendi ve tek dosyadan (`veri/kulup.js`) değişiyor. Ham madde: yok (HAM_MADDE boş), bu yüzden “önerilen” etiketi.

**Konsept: kural kitabı.** Oyun kulübünün en tanıdık nesnesi kutunun içinden çıkan kural kitapçığı. Bölüm numaraları, kenar notları, errata ve kurulum diyagramı bu metafordan geliyor; site “kulübün kural kitabı” olarak kendini tanıtıyor.

**İmza etkileşim: zar masası.** Kulüpteki en tekrar eden sorun “ne oynasak?”. Zar hem çözüm hem gösteri: seçim açıklanabilir (36 sonuç uyan oyunlara eşleniyor) ve ödül anı (düşeş) kulübün adıyla aynı.

**Yazı tipi.** Türkçe test cümlesiyle (ı, İ, ş, ğ, ç, ö, ü) Archivo, Anybody ve diğer adaylar tarayıcıda karşılaştırıldı. Anybody küçük ı/i harflerinde sorunlu olduğu için elendi. Archivo'nun genişlik ekseni tek ailede hem dar başlık hem rahat metin sağladı.

**Renk.** Üç ana renk okey taşlarından (kırmızı, mavi, sarı). Bütün metin çiftlerinin kontrastı tarayıcıda hesaplandı; en düşük çift 4.80:1 (kırmızı / koyu kâğıt). Anlamlar sabit: kırmızı eylem ve bugün, mavi çapraz bağlantı, sarı vurgu, yeşil yalnızca masa.

**Gölge ilkesi.** “Kâğıt düzdür, oyun nesnesi gölge atar.” Gölge yalnızca dokunulabilen şeylerde; bu, ayrı bir “tıklanabilir” işaretine gerek bırakmıyor.

## 17 Aralık 2026

**Damgalar.** İlk sürümde her oyun kutusunda ve her etkinlik satırında “Örnek” damgası vardı; liste gürültülü oldu. Damga liste başlığına taşındı, ayrıntı kartlarında kaldı.

**Mobil menü.** Alttaki ıstaka menüsü başlığın içine çıkıyordu (başlıktaki `backdrop-filter` sabit konumun kapsayıcısı oluyor). Mobilde bulanıklık kapatıldı.

**Sayfa geçişleri.** View Transitions tarayıcı tarafından atlandığında konsola yakalanmamış hata düşüyordu; `<head>` içine erken bir yakalayıcı eklendi.

**404.** GitHub Pages 404 sayfasını her derinlikte gösterdiği için yollar mutlak (`/proje/...`); kısayollar da sitenin kökünü betiğin kendi adresinden hesaplıyor.

**Dolap ↔ masa.** Masadaki ayarlar dolaba (`?kisi=4&sure=60`), dolaptaki süzgeçler “Zar at” bağlantısıyla masaya taşınıyor: iki sayfa aynı masayı paylaşıyor.
