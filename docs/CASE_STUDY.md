# CASE_STUDY · Düşeş

**Problem.** Kulübe yeni gelen “ne zaman, nerede?” diye sorar; masaya oturanlar “ne oynasak?” diye. İkisi de sitenin ilk ekranında cevaplanmalı.

**Ham madde.** `HAM_MADDE.md` boş geldi. Bu yüzden kulübe dair hiçbir gerçek bilgi uydurulmadı: ad önerildi, kayıtlar örnek ve damgalı, yer ve iletişim kesik çizgili boşluk. Bu kısıt tasarımın parçası oldu (errata sayfası, “Örnek veri” damgaları, durum kartının VERI_YOK hâli).

**Konsept.** Kulübün kural kitabı. Kutudan çıkan kitapçığın dili (bölüm, kurulum, kenar notu, errata) navigasyonu ve metin tonunu belirledi.

**Sanat yönetimi.** Kalın mürekkep kontur, düz renk, okey taşlarından üç renk; gölge yalnızca dokunulabilen nesnelerde. Maskot Zarif köşesi kırık bir zar. Ayrıntı: `ART_DIRECTION.md`, `DESIGN_SYSTEM.md`.

**Akışlar.**
1. Yeni öğrenci: ana sayfa durum kartı → takvime ekle → Katıl'da kurulum.
2. Masadaki grup: zar masası → kart → kural kartı.
3. Düzenli üye: dolapta süz → ayraç → takvim.

**İmza etkileşim.** Kişi, vakit ve ağırlık seçilir; uyan oyunlar deste olur; iki zar 36 sonuçla bir oyunu seçer; düşeş ödül anıdır. Ayrıntı: `UX_SPEC.md`.

**Teknik yaklaşım.** Derlemesiz HTML, CSS ve JavaScript; kütüphane yok. Durumlar saklanmaz, saate bakılarak hesaplanır; süzgeçler adres çubuğunda yaşar; tarihler İstanbul saatine göre. Ayrıntı: `CONTENT_MODEL.md`.

**Test bulguları.** 17 sorun bulundu; 16'sı düzeltildi, biri yalnızca geliştirme sayfasında kısmen duruyor. En önemlisi mobilde menünün başlığa yapışmasıydı. Ayrıntı: `QA_REPORT.md`.

**Ne öğrendik.** Boş bırakmak da bir tasarım kararı. Tarayıcının kendi araçları (Web Animations, `<dialog>`, Intl) bir kütüphanenin işini görüyor. Türkçe metin, yazı tipi seçiminden büyük harf kuralına kadar her katmanda test istiyor.

**Bir dahaki sefere.** Kulüpten ham maddeyi ilk hafta almak; gerçek bir telefonda ve ekran okuyucuyla erkenden denemek; formu gerçek bir servise bağlamak (kulübün onayıyla).
