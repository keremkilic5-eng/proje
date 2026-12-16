/* Etkinlikler. Saatler Europe/Istanbul (+03:00) ile yazılır.
   "yaklaşan / bugün / geçti" saklanmaz, her açılışta hesaplanır.
   Yalnızca iptal ve erteleme elle girilir: durum: 'iptal' | 'ertelendi'.
   Bu kayıtlar kulüp takvimi gelene kadar örnektir (demo: true). */
window.DUSES = window.DUSES || {};

window.DUSES.etkinlikler = [
  {
    id: 'tanisma-masasi', ad: 'Tanışma masası', tur: 'tanisma',
    baslangic: '2026-10-08T18:30:00+03:00', bitis: '2026-10-08T21:00:00+03:00',
    yer: { ad: 'Kulüp odası', tarif: null },
    aciklama: 'Dönemin ilk masası. Kimin hangi oyunu bildiğini öğrenmek için kısa oyunlar: Pişti, Blöf, İsim Şehir Hayvan.',
    demo: true
  },
  {
    id: 'vampir-koylu-gecesi', ad: 'Vampir Köylü gecesi', tur: 'oyun-gecesi',
    baslangic: '2026-10-22T18:30:00+03:00', bitis: '2026-10-22T21:30:00+03:00',
    yer: { ad: 'Kulüp odası', tarif: null },
    aciklama: 'En az yedi kişi gerekiyor; kalabalık ne kadar büyükse köy o kadar şüpheci. Anlatıcı için gönüllü aranıyor.',
    demo: true
  },
  {
    id: 'mangala-atolyesi', ad: 'Mangala ve Dokuz Taş atölyesi', tur: 'atolye',
    baslangic: '2026-11-05T17:00:00+03:00', bitis: '2026-11-05T19:00:00+03:00',
    yer: { ad: 'Kulüp odası', tarif: null },
    aciklama: 'İki eski oyun, iki kısa kural anlatımı. Sonra herkes birbirini yenmeye çalışır.',
    demo: true
  },
  {
    id: 'okey-on-eleme', ad: 'Okey turnuvası: ön eleme', tur: 'turnuva',
    baslangic: '2026-11-19T18:00:00+03:00', bitis: '2026-11-19T21:30:00+03:00',
    yer: { ad: 'Kulüp odası', tarif: null },
    aciklama: 'Dört kişilik masalar, iki tur. Her masadan en yüksek puanı alan iki kişi finale kalır.',
    demo: true
  },
  {
    id: 'persembe-masasi-3-aralik', ad: 'Perşembe masası', tur: 'oyun-gecesi',
    baslangic: '2026-12-03T18:30:00+03:00', bitis: '2026-12-03T21:30:00+03:00',
    yer: { ad: 'Kulüp odası', tarif: null },
    aciklama: 'Haftalık buluşma. Dolaptan ne çıkarsa.',
    demo: true
  },
  {
    id: 'persembe-masasi-10-aralik', ad: 'Perşembe masası', tur: 'oyun-gecesi',
    baslangic: '2026-12-10T18:30:00+03:00', bitis: '2026-12-10T21:30:00+03:00',
    yer: { ad: 'Kulüp odası', tarif: null },
    aciklama: 'Haftalık buluşma.',
    durum: 'iptal', durumNotu: 'Bu hafta masa kurulmadı.',
    demo: true
  },
  {
    id: 'donem-sonu-masasi', ad: 'Dönem sonu masası', tur: 'oyun-gecesi',
    baslangic: '2026-12-18T18:00:00+03:00', bitis: '2026-12-18T22:00:00+03:00',
    yer: { ad: 'Kulüp odası', tarif: null },
    aciklama: 'Finallerden önceki son masa. Kısa oyunlar ağırlıkta; saat 22.00’de kutular kapanır ve parçalar sayılır.',
    demo: true
  },
  {
    id: 'okey-final', ad: 'Okey turnuvası: final', tur: 'turnuva',
    baslangic: '2026-12-24T18:00:00+03:00', bitis: '2026-12-24T21:30:00+03:00',
    yer: { ad: 'Kulüp odası', tarif: null },
    aciklama: 'Ön elemeyi geçen sekiz kişi, iki masa, tek kazanan.',
    durum: 'ertelendi', durumNotu: 'Yeni tarih takvime girilecek.',
    demo: true
  },
  {
    id: 'bahar-acilis-masasi', ad: 'Bahar dönemi açılış masası', tur: 'tanisma',
    baslangic: '2027-02-18T18:30:00+03:00', bitis: '2027-02-18T21:30:00+03:00',
    yer: { ad: 'Kulüp odası', tarif: null },
    aciklama: 'Yeni dönemin ilk masası. Yeni gelenler için kısa kural anlatımları, eskiler için rövanş.',
    demo: true
  }
];

window.DUSES.etkinlikTurleri = {
  'oyun-gecesi': 'Oyun gecesi',
  'turnuva': 'Turnuva',
  'atolye': 'Atölye',
  'tanisma': 'Tanışma',
  'diger': 'Diğer'
};
