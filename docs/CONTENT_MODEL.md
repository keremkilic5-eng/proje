# CONTENT_MODEL · Veri yapısı

Bütün içerik `veri/` klasöründe, `window.DUSES` ad alanında. Brifteki Ek B modelinin Türkçe karşılığı; derleme adımı olmadığı için TypeScript yerine düz JavaScript nesneleri.

## Kulüp (`veri/kulup.js` → `DUSES.kulup`)
| Alan | Tür | Şu an |
|---|---|---|
| `ad` | metin | “DÜŞEŞ” (önerilen) |
| `adNotu` | metin | Önerilen ad olduğu notu |
| `tamAd`, `universite` | metin | Işık Üniversitesi Oyun Kulübü |
| `yer`, `ritim`, `eposta`, `uyelik` | metin ya da `null` | `null`: sitede kesik çizgili boşluk |
| `sosyal` | `{ ad, url }[]` | boş; yalnızca gerçek bağlantılar |
| `sakinDonemler` | `{ ad, baslangic, bitis, demo }[]` | Final haftaları (örnek) |

HTML'deki `data-kulup-alan="eposta"` gibi alanlar bu nesneden dolar; değer `null` ise boşluk kalır.

## Oyun (`veri/oyunlar.js` → `DUSES.oyunlar`)
```js
{
  id: 'vampir-koylu',          // adres: dolap.html?oyun=vampir-koylu
  ad: 'Vampir Köylü',
  tur: 'sosyal',               // DUSES.turler anahtarı
  oyuncu: { min: 7, max: 20, en: [10, 11, 12] },  // en: isteğe bağlı, en iyi sayılar
  sure: { min: 30, max: 60 },  // dakika
  agirlik: 2,                  // 1–5; 1–2 hafif, 3 orta, 4–5 ağır
  etiketler: ['gizli rol', 'anlatıcı', 'kalabalık'],
  kisa: 'Gece vampirler seçer, gündüz köy oylar.',
  aciklama: 'Kısa kural özeti',
  kulupNotu: null,             // yalnızca gerçek üye notu
  dolapta: true,               // kulüp dolabında var mı
  demo: true                   // örnek kayıt: damgalanır
}
```
Türler (`DUSES.turler`): tahta, kart, taş, sosyal çıkarım, parti, kâğıt kalem; her birinin bir bant rengi var.

**Uyum kuralı** (masa ve dolap aynı işlevi kullanır, `D.oyunUyar`): kişi sayısı aralıkta olmalı; oyunun ortalama süresi (en kısa ve en uzun hâlinin ortası) seçilen vakte sığmalı; ağırlık sınıfı seçilenlerden biri olmalı.

## Etkinlik (`veri/etkinlikler.js` → `DUSES.etkinlikler`)
```js
{
  id: 'donem-sonu-masasi',
  ad: 'Dönem sonu masası',
  tur: 'oyun-gecesi',          // oyun-gecesi | turnuva | atolye | tanisma | diger
  baslangic: '2026-12-18T18:00:00+03:00',
  bitis: '2026-12-18T22:00:00+03:00',
  yer: { ad: 'Kulüp odası', tarif: null },
  aciklama: '…',
  durum: 'iptal' | 'ertelendi', // isteğe bağlı; yalnızca istisnalar saklanır
  durumNotu: '…',
  demo: true
}
```
**Hesaplanan durum** (saklanmaz, `D.etkinlikDurumu`): bugün, şu an masada, yarın, yaklaşan, geçti. Bütün hesaplar `Europe/Istanbul` saatine göre.

## Tarayıcıda saklananlar (yalnızca bu cihaz, `duses:` önekiyle)
| Anahtar | Ne |
|---|---|
| `skor` | Tamamlanan görevler ve zamanları |
| `ayraclar` | Ayraçlı oyun kimlikleri |
| `masa` | Son masa ayarı (kişi, süre, ağırlık) |
| `ses` | Ses tercihi |
Form verisi saklanmaz. Yardım kartındaki düğme hepsini siler.
