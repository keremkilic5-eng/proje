/* Oyun dolabı. Oyunların kuralları ve süreleri gerçektir; kulübe özel alanlar
   (dolapta, kulupNotu) kulüp listesi gelene kadar örnektir: demo: true kayıtlar
   arayüzde ÖRNEK damgasıyla görünür.
   tur: 'tahta' | 'kart' | 'tas' | 'sosyal' | 'parti' | 'kagit-kalem'
   agirlik: 1 (hafif) ... 5 (ağır)  ·  sure: dakika  ·  oyuncu.en: en iyi oyuncu sayıları */
window.DUSES = window.DUSES || {};

window.DUSES.turler = {
  'tahta':       { ad: 'Tahta oyunu',    renk: 'kirmizi' },
  'kart':        { ad: 'Kart oyunu',     renk: 'mavi' },
  'tas':         { ad: 'Taş oyunu',      renk: 'sari' },
  'sosyal':      { ad: 'Sosyal çıkarım', renk: 'murekkep' },
  'parti':       { ad: 'Parti oyunu',    renk: 'kirmizi' },
  'kagit-kalem': { ad: 'Kâğıt kalem',    renk: 'mavi' }
};

window.DUSES.oyunlar = [
  {
    id: 'tavla', ad: 'Tavla', tur: 'tahta',
    oyuncu: { min: 2, max: 2 }, sure: { min: 10, max: 30 }, agirlik: 2,
    etiketler: ['zar', 'klasik', 'iki kişilik'],
    kisa: 'Zar şansla başlar, pul hesabıyla biter.',
    aciklama: 'İki oyuncu, on beşer pul, iki zar. Pullarını tahtanın öbür ucuna taşıyıp ilk toplayan kazanır. Zar herkese eşit davranır; fark, gelen zarla ne yaptığında çıkar. Rakip tek pul toplayamadan oyun biterse mars olur ve puan ikiye katlanır.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: 'okey', ad: 'Okey', tur: 'tas',
    oyuncu: { min: 4, max: 4 }, sure: { min: 30, max: 60 }, agirlik: 2,
    etiketler: ['ıstaka', 'per', 'klasik'],
    kisa: 'Yüz altı taş, dört kişi, bir ıstaka dolusu sabır.',
    aciklama: 'Herkes on dört taşla başlar; sırası gelen bir taş çeker, bir taş atar. Aynı renkte sıralı ya da aynı sayıda farklı renkli taşlardan perler kurulur. Göstergenin bir fazlası okeydir ve her taşın yerine geçer. Elini ilk bitiren masayı kazanır.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: '101-okey', ad: '101 Okey', tur: 'tas',
    oyuncu: { min: 4, max: 4 }, sure: { min: 45, max: 90 }, agirlik: 3,
    etiketler: ['ıstaka', 'puan hesabı', 'skor kâğıdı'],
    kisa: 'Okeyin hesaplı kuzeni: elini açmak için 101 sayı lazım.',
    aciklama: 'Okey taşlarıyla oynanır ama işin içine puan girer. Elini açmak için perlerinin toplamı en az 101 olmalı; açtıktan sonra başkalarının perlerine de taş işleyebilirsin. Elde kalan her taş cezaya yazılır. Skor kâğıdı ve sakin bir hesapçı şart.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: 'batak', ad: 'Batak', tur: 'kart',
    oyuncu: { min: 4, max: 4 }, sure: { min: 30, max: 60 }, agirlik: 3,
    etiketler: ['koz', 'ihale', '52 kart'],
    kisa: 'İhaleyi alan kozu söyler, sözünü tutamayan batar.',
    aciklama: 'Dört kişi, 52 kartlık deste. İhaleli batakta her el başında kaç el alacağını söylersin; en yüksek teklifi veren kozu seçer. Söylediğin kadar el alırsan yazarsın, alamazsan batarsın. Kâğıt saymayı sevenlerin oyunu.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: 'king', ad: 'King', tur: 'kart',
    oyuncu: { min: 4, max: 4 }, sure: { min: 60, max: 90 }, agirlik: 3,
    etiketler: ['ceza', 'koz', 'uzun akşam'],
    kisa: 'Yirmi el: önce cezadan kaç, sonra kozla topla.',
    aciklama: 'Dört kişiyle 52 kartla oynanır. Sırası gelen oyuncu ya bir ceza (el almaz, kupa almaz, kız almaz, rıfkı, son iki) ya da koz seçer. Cezalarda kaçmak, kozlarda toplamak gerekir. Bir oyun yirmi el sürer; kısa bir akşam için uzun bir oyun.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: 'pisti', ad: 'Pişti', tur: 'kart',
    oyuncu: { min: 2, max: 4 }, sure: { min: 15, max: 30 }, agirlik: 1,
    etiketler: ['hızlı', 'öğrenmesi kolay', '52 kart'],
    kisa: 'Yerdeki tek kâğıdı aynısıyla al: pişti.',
    aciklama: 'Ortadaki kâğıdın aynısını ya da bir vale atarsan yerdeki yığını toplarsın. Yerde tek kâğıt varken aynısıyla alırsan bu bir piştidir ve fazladan puan getirir. Kuralı bir dakikada anlatılır, rövanşı hemen istenir.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: 'blof', ad: 'Blöf', tur: 'kart',
    oyuncu: { min: 3, max: 8 }, sure: { min: 15, max: 30 }, agirlik: 1,
    etiketler: ['yalan', 'kalabalık', 'öğrenmesi kolay'],
    kisa: 'Kartlarını kapalı at, sayısını söyle. Yalan mı, değil mi?',
    aciklama: 'Herkes sırayla kartlarını kapalı atar ve ne attığını söyler. İnanmayan "yalan" der, kartlar açılır; yanılan ortadaki yığını alır. Elindeki kartları ilk bitiren kazanır. Poker suratı olmayanlar için iyi bir antrenman.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: 'satranc', ad: 'Satranç', tur: 'tahta',
    oyuncu: { min: 2, max: 2 }, sure: { min: 10, max: 90 }, agirlik: 4,
    etiketler: ['strateji', 'şanssız', 'iki kişilik'],
    kisa: 'Altmış dört kare, sıfır şans.',
    aciklama: 'İki oyuncu, on altışar taş. Amaç rakibin şahını kaçamayacağı biçimde tehdit etmek: mat. Zarı, kartı, gizli bilgisi yoktur; ne olduysa hamlelerden olmuştur. Satranç saatiyle oynanan beş ya da on dakikalık oyunlar bir akşama birkaç kez sığar.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: 'go', ad: 'Go', tur: 'tahta',
    oyuncu: { min: 2, max: 2 }, sure: { min: 20, max: 120 }, agirlik: 5,
    etiketler: ['strateji', 'alan', 'iki kişilik'],
    kisa: 'Kuralı beş dakikada öğrenilir, gerisi bir ömür sürer.',
    aciklama: 'Siyah ve beyaz taşlar sırayla çizgilerin kesiştiği noktalara konur; etrafı tamamen çevrilen taşlar tahtadan alınır. Oyunun sonunda daha çok alan çeviren kazanır. 19×19 tahtada uzun sürer; yeni başlayanlar 9×9 tahtada yirmi dakikada bir oyun bitirebilir.',
    kulupNotu: null, dolapta: false, demo: true
  },
  {
    id: 'turk-damasi', ad: 'Türk Daması', tur: 'tahta',
    oyuncu: { min: 2, max: 2 }, sure: { min: 15, max: 40 }, agirlik: 2,
    etiketler: ['klasik', 'zorunlu alma', 'iki kişilik'],
    kisa: 'Taşlar çapraz değil düz gider. Ve almak zorunludur.',
    aciklama: 'Sekize sekiz tahtada on altışar taşla oynanır. Taşlar ileri ve yana birer kare gider, rakip taşın üstünden atlayarak alır. Alma zorunludur; birden fazla yol varsa en çok taş alan seçilir. Son sıraya ulaşan taş dama olur ve uzun gider.',
    kulupNotu: null, dolapta: false, demo: true
  },
  {
    id: 'mangala', ad: 'Mangala', tur: 'tahta',
    oyuncu: { min: 2, max: 2 }, sure: { min: 10, max: 20 }, agirlik: 2,
    etiketler: ['geleneksel', 'hesap', 'iki kişilik'],
    kisa: 'On iki kuyu, iki hazine, kırk sekiz taş.',
    aciklama: 'Her oyuncunun önünde altı kuyu ve bir hazine var. Bir kuyudaki taşları alıp saat yönünün tersine birer birer dağıtırsın. Son taş kendi hazinene düşerse bir daha oynarsın; rakibin kuyusundaki taşları çift sayıya tamamlarsan onları alırsın. Hazinesinde en çok taş olan kazanır.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: 'dokuz-tas', ad: 'Dokuz Taş', tur: 'tahta',
    oyuncu: { min: 2, max: 2 }, sure: { min: 10, max: 20 }, agirlik: 2,
    etiketler: ['geleneksel', 'üçleme', 'iki kişilik'],
    kisa: 'Üç taşı yan yana diz, rakibinden bir taş al.',
    aciklama: 'İç içe üç kareden oluşan tahtada iki oyuncu dokuzar taşla oynar. Önce taşlar boş noktalara sırayla konur, sonra yürütülür. Bir çizgi üzerinde üç taşını yan yana getiren rakibinden bir taş alır. İki taşa düşen ya da hareket edemeyen kaybeder.',
    kulupNotu: null, dolapta: false, demo: true
  },
  {
    id: 'kizma-birader', ad: 'Kızma Birader', tur: 'tahta',
    oyuncu: { min: 2, max: 4 }, sure: { min: 30, max: 45 }, agirlik: 1,
    etiketler: ['zar', 'piyon', 'öğrenmesi kolay'],
    kisa: 'Altı atmadan çıkamazsın, kızmak da yasak.',
    aciklama: 'Herkesin dört piyonu var; amaç hepsini tahtayı dolaştırıp eve sokmak. Piyonu başlangıçtan çıkarmak için altı atmak gerekir. Bir rakibin üstüne gelirsen onu başlangıca geri yollarsın. Oyunun adı bir rica: kızma.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: 'domino', ad: 'Domino', tur: 'tas',
    oyuncu: { min: 2, max: 4 }, sure: { min: 15, max: 30 }, agirlik: 1,
    etiketler: ['eşleştirme', 'hızlı', 'öğrenmesi kolay'],
    kisa: 'Uçları eşleştir, elindekini ilk bitiren kazanır.',
    aciklama: 'Yirmi sekiz taşlık setle oynanır; her taşın iki ucunda sıfırdan altıya kadar nokta vardır. Sırası gelen, masadaki zincirin açık uçlarından birine aynı sayılı bir taş ekler. Eli ilk bitiren ya da oyun kilitlendiğinde elinde en az sayı kalan kazanır.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: 'vampir-koylu', ad: 'Vampir Köylü', tur: 'sosyal',
    oyuncu: { min: 7, max: 20, en: [10, 11, 12] }, sure: { min: 30, max: 60 }, agirlik: 2,
    etiketler: ['gizli rol', 'anlatıcı', 'kalabalık'],
    kisa: 'Gece vampirler seçer, gündüz köy oylar.',
    aciklama: 'Bir anlatıcı rolleri gizlice dağıtır. Gece herkes gözünü kapar; vampirler bir kurban seçer. Gündüz köy tartışır ve şüphelendiği birini oylamayla oyundan çıkarır. Vampirler azınlıktadır ama birbirini tanır; köylüler kalabalıktır ama kimin kim olduğunu bilmez.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: 'sessiz-sinema', ad: 'Sessiz Sinema', tur: 'parti',
    oyuncu: { min: 4, max: 20, en: [6, 7, 8, 9, 10] }, sure: { min: 20, max: 60 }, agirlik: 1,
    etiketler: ['takım', 'pandomim', 'kalabalık'],
    kisa: 'Bir film adı, iki takım, sıfır kelime.',
    aciklama: 'Takımlardan biri, karşı takımdan bir oyuncuya bir film adı fısıldar. O oyuncu konuşmadan, yalnızca hareketlerle kendi takımına adı anlatır. Kelime sayısı parmakla, hece sayısı kola vurarak gösterilir. Süre dolmadan bilen takım puanı alır.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: 'isim-sehir', ad: 'İsim Şehir Hayvan', tur: 'kagit-kalem',
    oyuncu: { min: 2, max: 10, en: [4, 5, 6] }, sure: { min: 15, max: 30 }, agirlik: 1,
    etiketler: ['harf', 'hız', 'kelime'],
    kisa: 'Bir harf, beş sütun, bir "dur" sesi.',
    aciklama: 'Biri içinden alfabeyi sayar, öbürü "dur" der; çıkan harfle isim, şehir, hayvan, bitki ve eşya yazılır. İlk bitiren "dur" der, kalemler bırakılır. Kimsenin yazmadığı cevap 10, ortak cevap 5 puan alır. Ğ çıkarsa harf yeniden çekilir.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: 'amiral-batti', ad: 'Amiral Battı', tur: 'kagit-kalem',
    oyuncu: { min: 2, max: 2 }, sure: { min: 15, max: 30 }, agirlik: 1,
    etiketler: ['koordinat', 'tahmin', 'iki kişilik'],
    kisa: 'Kareli kâğıt, gizli filo, "B5" diye bağıran iki kişi.',
    aciklama: 'İki oyuncu kareli kâğıda gemilerini birbirine göstermeden yerleştirir. Sırayla bir koordinat söylenir: ıska, isabet ya da batırma. Rakibin bütün filosunu ilk batıran kazanır. Kalem ve kâğıt dışında hiçbir şey gerekmez.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: 'noktalar-kutular', ad: 'Noktalar ve Kutular', tur: 'kagit-kalem',
    oyuncu: { min: 2, max: 4 }, sure: { min: 5, max: 15 }, agirlik: 1,
    etiketler: ['çizgi', 'hızlı', 'ders arası'],
    kisa: 'Noktaları birleştir; kareyi kapatan bir daha oynar.',
    aciklama: 'Kâğıda bir nokta ızgarası çizilir. Sırayla iki komşu nokta arasına bir çizgi çekilir. Bir karenin dördüncü kenarını çizen, kareye adının baş harfini yazar ve bir hamle daha yapar. Izgara dolunca en çok karesi olan kazanır. Ders arasına sığar.',
    kulupNotu: null, dolapta: true, demo: true
  },
  {
    id: 'adam-asmaca', ad: 'Adam Asmaca', tur: 'kagit-kalem',
    oyuncu: { min: 2, max: 8 }, sure: { min: 5, max: 15 }, agirlik: 1,
    etiketler: ['kelime', 'harf', 'hızlı'],
    kisa: 'Harf tahmin et, çizim bitmeden kelimeyi bul.',
    aciklama: 'Biri bir kelime seçip harf sayısı kadar çizgi çizer. Ötekiler harf tahmin eder; her yanlış tahminde çizime bir parça eklenir. Çizim tamamlanmadan kelimeyi bulan kazanır; bulamazlarsa kelimeyi seçen.',
    kulupNotu: null, dolapta: true, demo: true
  }
];
