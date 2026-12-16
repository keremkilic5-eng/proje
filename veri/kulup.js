/* Kulüp bilgileri: sitedeki bütün kulüp bilgisi bu tek dosyadan gelir.
   null olan alanlar arayüzde "kulüp ekleyecek" boşluğu olarak görünür.
   Bilinmeyen bilgi uydurulmaz; gerçek bilgi gelince yalnızca burası değişir. */
window.DUSES = window.DUSES || {};

window.DUSES.kulup = {
  ad: 'DÜŞEŞ',
  adNotu: 'Önerilen ad. Kulüp onaylayınca değişebilir.',
  tamAd: 'Işık Üniversitesi Oyun Kulübü',
  universite: 'Işık Üniversitesi',
  surum: '0.9',

  yer: null,        // Toplantı yeri ve tarifi, ör. "Şile Kampüsü, ... binası, ... odası"
  ritim: null,      // Düzenli buluşma, ör. "Her perşembe 18.30"
  eposta: null,     // İletişim e-postası
  uyelik: null,     // Nasıl üye olunur? (form mu, grup mu, gelip oturmak mı?)
  sosyal: [],       // Yalnızca gerçek bağlantılar: { ad: 'Instagram', url: 'https://...' }

  // Sakin dönemler: ana sayfa bu tarihlerde "sakin" moda geçer (tarihler dahil).
  sakinDonemler: [
    { ad: 'Final haftaları', baslangic: '2027-01-04', bitis: '2027-01-17', demo: true }
  ]
};
