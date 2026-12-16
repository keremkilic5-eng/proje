# Final sunumu · 5 dakika

**Hazırlık:** Siteyi önceden aç. Sunum 18 Aralık'taysa ana sayfa kendiliğinden “Bu akşam” durumunda olacak (örnek takvimdeki “Dönem sonu masası” o gün 18.00'de). Başka bir gün sunuyorsan adresin sonuna `?simdi=2026-12-18T19:00` ekle. Ses için <kbd>M</kbd>.

## 0:00–0:40 · Problem
“Oyun kulübünde en uzun süren oyun masaya hiç gelmez: ‘Ne oynasak?’ tartışması. Yeni gelen için ikinci soru da hazır: ‘Ne zaman toplanıyorsunuz?’ Düşeş bu iki soruyu cevaplıyor.”

## 0:40–1:30 · Konsept ve görsel dil
- Site bir kural kitabı: bölüm numaraları zar yüzleri, kenar notları, errata, kurulum diyagramı.
- Ad: düşeş, tavlada iki altı. Önerilen ad; kulüp değiştirebilir.
- Renkler okey taşlarından; tek kural: kâğıt düzdür, oyun nesnesi gölge atar. Gölge görüyorsan dokunabilirsin.
- Maskot Zarif: köşesi kırık zar. (Durum kartında “Bu akşam” damgasını göster.)

## 1:30–3:15 · Canlı demo: zar masası
1. Piyonlara dokun: “Beş kişiyiz.” Vakti 45 dakika yap: deste inceliyor, sayaç değişiyor.
2. Zarı tutup çuhaya fırlat. Kart desteden düşer.
3. “Seçim rastgele ama açıklanabilir: 36 sonuç, uyan oyunlara eşleniyor.”
4. Klavyeden “düşeş” yaz: damga, maskot kollarını kaldırır. “Hile yaptım; skor kâğıdı da bunu biliyor.” (S ile skor kâğıdını aç.)

## 3:15–4:15 · Kısa tur
- Dolap: “sehir” ara, Şehir'i bulur; bir kutuya dokun, kural kartı; geri tuşu kapatır.
- Takvim: tur sayacı, piyon sıradaki turda; “Takvime ekle”.
- Katıl: formu boş gönder, hata özeti; errata: “Sitenin eksikleri saklanmıyor.”
- Altbilgideki kayıp parçayı bul.

## 4:15–5:00 · Teknik ve dürüstlük
- Kütüphane yok: Web Animations, Pointer Events, Web Audio, Intl, `<dialog>`.
- Bütün görseller yapay zekâyla kod olarak üretildi; stok yok, yüz yok, marka yok.
- Kulüp bilgisi uydurulmadı: örnek kayıtlar damgalı, bilinmeyen alanlar boş.
- Kapanış: “Kararı zara bırakın, masaya oturun.”

## Muhtemel sorular
- **Zar gerçekten rastgele mi?** Kriptografik üretici, her yüz eşit olasılıkta. Yalnızca tavla çağrısı yazınca hileli.
- **Gerçek kulüp kullanabilir mi?** Evet: `veri/` içindeki üç dosya ve `HAM_MADDE.md` doldurulunca damgalar kalkar.
- **Neden kütüphane yok?** İhtiyaç olmadı; tarayıcının kendi araçları yetti, site hızlı ve derlemesiz.
