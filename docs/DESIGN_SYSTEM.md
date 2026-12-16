# DESIGN_SYSTEM · Tasarım dizgesi

Kaynak: `css/sistem.css` (tokenlar ve bileşenler), `css/sayfalar.css` (sayfa düzenleri).

## İlke
**Kâğıt düzdür, oyun nesnesi gölge atar.** Gölge yalnızca dokunulabilen şeylerde: düğme, taş, oyun kutusu, zar, kart. Bilgi kutuları ve metin gölgesiz.

## Renk ve kontrast (tarayıcıda hesaplandı)
| Çift | Oran | Sonuç |
|---|---|---|
| Mürekkep `#1A1714` / kâğıt `#F2EBDD` | 15.05:1 | AAA |
| İkincil mürekkep `#574F45` / kâğıt | 6.78:1 | AA |
| İkincil mürekkep / koyu kâğıt `#E6DCC8` | 5.92:1 | AA |
| İkincil mürekkep / açık kâğıt `#FAF6EE` | 7.47:1 | AAA |
| Kırmızı `#B3261E` / kâğıt | 5.51:1 | AA |
| Kırmızı / açık kâğıt | 6.06:1 | AA |
| Kırmızı / koyu kâğıt | 4.80:1 | AA |
| Koyu kırmızı `#8F1D16` / açık kâğıt | 8.27:1 | AAA |
| Mavi `#1F4A94` / kâğıt | 7.18:1 | AAA |
| Mavi / koyu kâğıt | 6.26:1 | AA |
| Mürekkep / sarı `#E7A51C` | 8.33:1 | AAA |
| Kâğıt / çuha `#1E5440` | 7.38:1 | AAA |

Renk anlamları sabit: kırmızı = eylem, bugün, damga; mavi = çapraz bağlantı, bilgi; sarı = vurgu kalemi, arama eşleşmesi; yeşil = yalnızca zar tepsisi.

## Yazı
| Token | Değer | Kullanım |
|---|---|---|
| `--fs-dev` | clamp(4.5rem … 13rem) | Sayfa adı (Düşeş, Dolap…) |
| `--fs-1` | clamp(2.5rem … 5rem) | Bölüm başlığı |
| `--fs-2` | clamp(1.9rem … 3rem) | Alt başlık |
| `--fs-3` | clamp(1.35rem … 1.75rem) | Kart başlığı |
| `--fs-govde` | 1.0625rem (17 px) | Metin |
| `--fs-kucuk` | .875rem | Dipnot, ipucu |
| `--fs-etiket` | .78rem | Büyük harfli etiketler |

Başlıklar Archivo genişlik 62, ağırlık 900, büyük harf. Metin Archivo normal genişlik. Kalem notu Caveat 600.

## Boşluk, köşe, gölge, hareket
- Boşluk: `--b-1` .25rem … `--b-9` 7rem (4 px tabanlı, büyüdükçe açılan dizi).
- Köşe: taş 7 px, kart 12 px.
- Gölge: `--golge-nesne` (yerde duran nesne), `--golge-havada` (kaldırılmış / seçili nesne).
- Süre: 120 / 220 / 360 ms. Eğri: `--egri` (yumuşak), `--egri-yay` (nesneler için hafif yaylanma).
- Hareket azaltma: bütün animasyon ve geçişler kapanır; zar animasyonsuz yerine konur.

## Bileşenler
| Bileşen | Sınıf | Not |
|---|---|---|
| Düğme | `.dugme` (`--ana`, `--ince`, `--metin`, `--buyuk`) | En az 44 px; yükleniyor durumu `data-yukleniyor` |
| Taş seçici | `.tas` + `.tas__yuz` | Okey taşı; seçili taş kalkar, altı kırmızı |
| Adımlayıcı | `.adimlayici` | −, sayı, + |
| Anahtar | `.anahtar` | Gerçek checkbox üstünde |
| Zar yüzü | `.yuz[data-n]` | Bölüm numaraları ve ağırlık göstergesi |
| Damga | `.damga` (`--mavi`, `--koyu`, `--buyuk`) | Örnek veri, taslak, bu akşam |
| Boşluk | `.bosluk` | Kulüpten gelecek bilgi; kesik çizgili |
| Kenar notu | `.terim` + `.kenar-notu` | `aria-expanded`, `aria-controls` |
| Panel | `.panel` (`<dialog>`) | Telefonda alttan açılan sayfa |
| Bildirim | `.bildirim` | Kısa kâğıt notu, `role="status"` |
| Oyun kutusu | `.kutu` | Yan yüz; kalınlık oyunun ağırlığı kadar |
| Etkinlik satırı | `.etkinlik` | Fikstür satırı; durum etiketi yazı ve simgeyle |
| Maskot | `.maskot[data-ifade]` | normal, mutlu, uykulu, şaşkın |
