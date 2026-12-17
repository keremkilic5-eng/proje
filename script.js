// Hareket tercihi ve ortak renkler: azaltma seçiliyse hiçbir şey kendiliğinden hareket etmez; renkler CSS'teki :root'tan okunur
const hareketAzalt = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const kokStil = getComputedStyle(document.documentElement);
const RENK = Object.fromEntries(['zemin', 'yazi', 'kirmizi', 'sari', 'mavi'].map((ad) => [ad, kokStil.getPropertyValue('--' + ad).trim()]));
const saydam = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${a})`; };
const sinirla = (deger, en, ust) => Math.max(en, Math.min(ust, deger));
gsap.registerPlugin(ScrollTrigger);
const mm = gsap.matchMedia();

// Lenis yumuşak kaydırma, ScrollTrigger ile aynı saatte çalışır
let lenis = null;
if (!hareketAzalt) {
  lenis = new Lenis();
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Bir yere kaydırır: Lenis varsa yumuşak, yoksa doğrudan
function kaydir(hedef, ayar = {}) {
  if (lenis) { lenis.scrollTo(hedef, ayar); return; }
  if (typeof hedef === 'number') window.scrollTo(0, hedef);
  else hedef.scrollIntoView({ block: ayar.blok || 'start' });
}

// Dar ekranda menüyü aç-kapa; açılınca odak ilk bağlantıya gider, Esc ile kapanınca düğmeye döner, arkadaki sayfa kaymaz
const menuDugmesi = document.querySelector('.menu-ac');
const menu = document.querySelector('.menu');

function menuyuAyarla(acik) {
  const onceAcik = menu.classList.contains('acik');
  if (acik === onceAcik) return;
  menu.classList.toggle('acik', acik);
  menu.parentElement.classList.toggle('menu-acik', acik);
  menuDugmesi.setAttribute('aria-expanded', String(acik));
  menuDugmesi.textContent = acik ? 'Kapat' : 'Menü';
  if (lenis) { if (acik) lenis.stop(); else lenis.start(); }
  if (acik) menu.querySelector('a').focus();
}
menuDugmesi.addEventListener('click', () => menuyuAyarla(!menu.classList.contains('acik')));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('acik')) { menuyuAyarla(false); menuDugmesi.focus(); }
});

// Sayfa içi bağlantılar: Lenis varsa bölüme yumuşak geçiş, odak da hedefe taşınır
document.querySelectorAll('a[href^="#"]').forEach((baglanti) => {
  baglanti.addEventListener('click', (e) => {
    const hedef = document.querySelector(baglanti.getAttribute('href'));
    if (!hedef || baglanti.dataset.git) return;
    menuyuAyarla(false);
    if (!lenis) return;
    e.preventDefault();
    lenis.scrollTo(hedef);
    hedef.setAttribute('tabindex', '-1');
    hedef.focus({ preventScroll: true });
  });
});

// Açılış filmi: geniş ekranda kaydırmaya bağlı, dar ekranda kendi döngüsünde, hareket azaltmada yalnızca kapak
const acilis = document.querySelector('.acilis');
const video = document.querySelector('.acilis__video');
const videoKaynagi = video.getAttribute('src');

// Kare dizisi (Hafta 10): videodan çıkarılan 90 kare tuvale çizilir, geri sararken takılma olmaz
const KARE_SAYISI = 90;
const kareYolu = (i) => `kareler/kare-${String(i + 1).padStart(3, '0')}.webp`;
const tuval = document.querySelector('.acilis__tuval');
const kalem = tuval.getContext('2d');
const kareler = [];
let anlikKare = 0;

// Kareyi tuvali dolduracak biçimde çizer; henüz gelmediyse en yakın önceki kareyi kullanır
function kareCiz(i) {
  let k = i;
  while (k > 0 && !(kareler[k] && kareler[k].naturalWidth)) k--;
  const resim = kareler[k];
  if (!resim || !resim.naturalWidth) return;
  const olcek = Math.max(tuval.width / resim.naturalWidth, tuval.height / resim.naturalHeight);
  const w = resim.naturalWidth * olcek, h = resim.naturalHeight * olcek;
  kalem.drawImage(resim, (tuval.width - w) / 2, (tuval.height - h) / 2, w, h);
}
function tuvaliBoyutla() {
  const oran = Math.min(window.devicePixelRatio || 1, 2);
  tuval.width = Math.round(tuval.clientWidth * oran);
  tuval.height = Math.round(tuval.clientHeight * oran);
  kareCiz(anlikKare);
}

if (hareketAzalt) {
  video.removeAttribute('src');
  video.load();
} else {
  mm.add('(min-width: 768px)', () => {
    acilis.classList.add('film');

    // Üç yazı sırayla, her biri kendi aralığında: kulüp adı, tanıtım cümlesi, sona doğru kapanış cümlesi
    gsap.timeline({ scrollTrigger: { trigger: acilis, start: 'top top', end: 'bottom bottom', scrub: true } })
      .to('.acilis__ilk', { autoAlpha: 0, y: -60, duration: 1 }, 2)
      .fromTo('.acilis__tanim', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1 }, 3)
      .to('.acilis__tanim', { autoAlpha: 0, y: -60, duration: 1 }, 5)
      .fromTo('.acilis__son', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1 }, 6)
      .to('.acilis__son', { autoAlpha: 0, y: -60, duration: 1 }, 8.5)
      .to({}, { duration: .5 }, 9.5);

    // Kaydırma oranı kareye çevrilir; pin yok, sahne CSS ile yapışkan
    let tetik = null;
    const kareleriBagla = () => {
      video.removeAttribute('src');
      video.load();
      acilis.classList.add('kareli');
      for (let i = 1; i < KARE_SAYISI; i++) {
        const resim = new Image();
        resim.onload = () => { if (i === anlikKare) kareCiz(i); };
        resim.src = kareYolu(i);
        kareler[i] = resim;
      }
      tuvaliBoyutla();
      tetik = ScrollTrigger.create({
        trigger: acilis, start: 'top top', end: 'bottom bottom', scrub: true,
        onUpdate: (self) => {
          const i = Math.round(self.progress * (KARE_SAYISI - 1));
          if (i !== anlikKare) { anlikKare = i; kareCiz(i); }
        },
        onRefresh: tuvaliBoyutla
      });
    };

    // Kareler yoksa video kendisi sarılır: video.currentTime = ilerleme × süre
    const videoyuBagla = () => {
      const bagla = () => {
        tetik = ScrollTrigger.create({
          trigger: acilis, start: 'top top', end: 'bottom bottom', scrub: true,
          onUpdate: (self) => { video.currentTime = self.progress * (video.duration - 0.05); }
        });
      };
      if (video.readyState >= 1) bagla();
      else video.addEventListener('loadedmetadata', bagla, { once: true });
    };

    const ilkKare = new Image();
    ilkKare.src = kareYolu(0);
    kareler[0] = ilkKare;
    ilkKare.decode().then(kareleriBagla).catch(videoyuBagla);

    return () => {
      acilis.classList.remove('film', 'kareli');
      if (tetik) tetik.kill();
      if (!video.getAttribute('src')) video.src = videoKaynagi;
    };
  });

  mm.add('(max-width: 767px)', () => {
    if (!video.getAttribute('src')) video.src = videoKaynagi;
    video.loop = true;
    video.play().catch(() => {});
    return () => { video.loop = false; video.pause(); };
  });
}

// İlerleme çizgisi: sayfanın ne kadarı geçti
gsap.to('.ilerleme', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

// Menüde etkin bölüm: bölüm ekranın ortasındayken bağlantısının altında sarı çizgi olur
const menuBaglantilari = [...menu.querySelectorAll('a')];
menuBaglantilari.forEach((baglanti) => {
  ScrollTrigger.create({
    trigger: baglanti.getAttribute('href'), start: 'top center', end: 'bottom center',
    onToggle: (self) => {
      if (self.isActive) {
        menuBaglantilari.forEach((b) => b.removeAttribute('aria-current'));
        baglanti.setAttribute('aria-current', 'true');
      } else baglanti.removeAttribute('aria-current');
    }
  });
});

// Film bitince üst şerit koyu zemin alır
const ustSerit = document.querySelector('.ust');
ScrollTrigger.create({
  trigger: acilis, start: 'bottom top+=60',
  onEnter: () => ustSerit.classList.add('dolu'),
  onLeaveBack: () => ustSerit.classList.remove('dolu')
});

// Bölüm başlıkları ve görseller kaydırdıkça aşağıdan yumuşakça belirir; hareket azaltmada hemen görünür
mm.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.utils.toArray('.bolum .dev, .bolum .orta-baslik').forEach((baslik) => {
    gsap.from(baslik, { autoAlpha: 0, y: 50, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: baslik, start: 'top 85%' } });
  });
  gsap.utils.toArray('.giris, .kulup__tikir, .takvim__duzen, .katil__sirada').forEach((oge) => {
    gsap.from(oge, { autoAlpha: 0, y: 40, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: oge, start: 'top 88%' } });
  });
});

// Dar ekranda sahneler alt alta, her biri kendi sırası gelince belirir
mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
  gsap.utils.toArray('.sahne__resim, .sahne__metin').forEach((oge) => {
    gsap.from(oge, { autoAlpha: 0, y: 40, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: oge, start: 'top 88%' } });
  });
});

// Oyun geceleri: geniş ekranda bölüm sabitlenir, üç sahne sırayla değişir; yandaki noktalar sahneyi gösterir ve tıklanınca o sahneye gider
mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
  const bolum = document.querySelector('.geceler');
  const sahneler = gsap.utils.toArray('.sahne');
  const noktalar = gsap.utils.toArray('.noktalar button');
  bolum.classList.add('sabit');

  const resimler = sahneler.map((s) => s.querySelector('.sahne__resim'));
  const metinler = sahneler.map((s) => s.querySelector('.sahne__metin'));
  gsap.set(resimler.slice(1), { autoAlpha: 0, scale: .8 });
  gsap.set(metinler.slice(1), { autoAlpha: 0, y: 80 });

  const noktayiYak = (sira) => noktalar.forEach((n, i) => {
    if (i === sira) n.setAttribute('aria-current', 'step'); else n.removeAttribute('aria-current');
  });
  noktayiYak(0);

  // Her sahne bir ekranlık kaydırma sürer: üç sahne, üç ekran; geçişler ekran sınırlarında olur
  const akis = gsap.timeline({
    scrollTrigger: { trigger: bolum, pin: true, start: 'top top', end: '+=300%', scrub: 1 },
    onUpdate: () => {
      const t = akis.time();
      noktayiYak(t < akis.labels.sahne2 ? 0 : t < akis.labels.sahne3 ? 1 : 2);
    }
  });
  for (let i = 1; i < sahneler.length; i++) {
    akis.to(resimler[i - 1], { autoAlpha: 0, duration: .4 }, i - .25)
      .to(metinler[i - 1], { autoAlpha: 0, y: -60, duration: .25 }, i - .25)
      .addLabel(`sahne${i + 1}`, i)
      .to(resimler[i], { autoAlpha: 1, scale: 1, duration: .4 }, i - .05)
      .to(metinler[i], { autoAlpha: 1, y: 0, duration: .35 }, i);
  }
  akis.to({}, { duration: 1 }, sahneler.length - 1);

  // Nokta tıklanınca sahnenin tam göründüğü kaydırma noktasına gidilir
  const zamanlar = [.3, 1.55, 2.6];
  const tiklamalar = noktalar.map((nokta, i) => {
    const git = () => {
      const st = akis.scrollTrigger;
      kaydir(st.start + (st.end - st.start) * (zamanlar[i] / akis.duration()));
    };
    nokta.addEventListener('click', git);
    return git;
  });

  ScrollTrigger.sort();
  return () => {
    bolum.classList.remove('sabit');
    noktalar.forEach((n, i) => n.removeEventListener('click', tiklamalar[i]));
  };
});

// Köşedeki Tıkır: kaydırma hızıyla hafifçe sallanır, sayfanın sonunda bir kez zıplar
mm.add('(prefers-reduced-motion: no-preference)', () => {
  const tikirResmi = document.querySelector('.tikir img');
  const sallan = gsap.quickTo(tikirResmi, 'rotation', { duration: .6, ease: 'power3.out' });
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => sallan(gsap.utils.clamp(-16, 16, self.getVelocity() / 150))
  });
  const dur = () => sallan(0);
  ScrollTrigger.addEventListener('scrollEnd', dur);

  let zipladi = false;
  ScrollTrigger.create({
    trigger: '.alt', start: 'bottom bottom+=10',
    onEnter: () => {
      if (zipladi) return;
      zipladi = true;
      gsap.to(tikirResmi, { y: -70, duration: .35, ease: 'power2.out', yoyo: true, repeat: 1 });
    }
  });
  return () => ScrollTrigger.removeEventListener('scrollEnd', dur);
});

// Tıkır sürprizi: her tıklamaya küçük bir tepki; üçüncüde bir tur döner, mesaj üç saniye görünür
const tikirDugmesi = document.querySelector('.tikir');
const tikirMesaji = document.querySelector('.tikir__mesaj');
const TIK_YAZILARI = ['Tık.', 'Tık tık.'];
let tiklamaSayisi = 0;
let tiklamaZamani = 0;
let mesajSayaci = null;
tikirDugmesi.addEventListener('click', () => {
  const simdi = Date.now();
  tiklamaSayisi = simdi - tiklamaZamani < 1200 ? tiklamaSayisi + 1 : 1;
  tiklamaZamani = simdi;
  clearTimeout(mesajSayaci);
  if (tiklamaSayisi < 3) {
    tikirMesaji.textContent = TIK_YAZILARI[tiklamaSayisi - 1];
    if (!hareketAzalt) gsap.fromTo(tikirDugmesi, { rotation: 0 }, { rotation: tiklamaSayisi === 1 ? -12 : 12, duration: .12, yoyo: true, repeat: 1, ease: 'power1.out' });
    mesajSayaci = setTimeout(() => { tikirMesaji.textContent = ''; }, 1200);
    return;
  }
  tiklamaSayisi = 0;
  if (!hareketAzalt) gsap.fromTo(tikirDugmesi, { rotation: 0 }, { rotation: 360, duration: .8, ease: 'back.inOut(1.6)' });
  tikirMesaji.textContent = 'Tıkır tıkır çalışıyorum.';
  mesajSayaci = setTimeout(() => { tikirMesaji.textContent = ''; }, 3000);
});

// Köşe Tıkır'ı aşağı çekilir: filmde, kulüpte ve Katıl'da canlı Tıkır sahnededir, takvimde ve oyun salonunda düğmeleri örtmez.
// Ekranda tek Tıkır olur; büyük Tıkır kaybolunca küçüğü köşeden çıkar, sayfanın sonunda da vedalaşmaya gelir.
const tikiriCekenler = new Set();
const tikiriAyarla = () => {
  tikirDugmesi.classList.toggle('cekil', tikiriCekenler.size > 0);
  if (tikiriCekenler.size) tikirMesaji.textContent = '';
};
[['#acilis', 'bottom 25%'], ['#kulup', 'bottom 25%'], ['#takvim', 'bottom 25%'], ['#oyunlar', 'bottom 25%'], ['#katil', 'bottom 75%']].forEach(([secici, son]) => {
  ScrollTrigger.create({
    trigger: secici, start: 'top 75%', end: son,
    onToggle: (self) => {
      if (self.isActive) tikiriCekenler.add(secici); else tikiriCekenler.delete(secici);
      tikiriAyarla();
    }
  });
});

// Tarayıcı kaydı: gizli pencerede kapalı olabilir, o zaman oyunlar ve ayarlar kayıtsız sürer
function kayitOku(anahtar) { try { return Number(localStorage.getItem(anahtar)) || 0; } catch { return 0; } }
function kayitYaz(anahtar, deger) { try { localStorage.setItem(anahtar, String(deger)); } catch { /* kayıt yapılamazsa da sürer */ } }

// Takvim: kullanıcının onayıyla planlanan, henüz kesinleşmemiş program. Saatler İstanbul saatiyle (+03:00) yazılır.
const ETKINLIKLER = [
  { id: 'masa-18-aralik', ad: 'Masa oyunu gecesi', tur: 'masa', bas: '2026-12-18T18:30:00+03:00', bit: '2026-12-18T21:30:00+03:00', not: 'Kutular açılır, kurallar baştan anlatılır; ilk kez gelen de oynar.' },
  { id: 'kis-turnuvasi', ad: 'Kış turnuvası', tur: 'turnuva', bas: '2026-12-26T14:00:00+03:00', bit: '2026-12-26T19:00:00+03:00', not: 'Tek eleme; eşleşmeler o gün kurayla belirlenir.' },
  { id: 'sinav-molasi', ad: 'Sınav molası masası', tur: 'masa', bas: '2027-01-07T17:00:00+03:00', bit: '2027-01-07T19:00:00+03:00', not: 'İki saatlik kısa oyunlar, sonra herkes kitabının başına.' },
  { id: 'kis-game-jam', ad: 'Kış game jam', tur: 'jam', bas: '2027-01-29T18:00:00+03:00', bit: '2027-01-31T18:00:00+03:00', not: '48 saat, tek tema, sıfırdan bir oyun; takımlar ilk akşam kurulur.' },
  { id: 'bahar-acilis', ad: 'Bahar dönemi açılış masası', tur: 'masa', bas: '2027-02-18T18:30:00+03:00', bit: '2027-02-18T21:30:00+03:00', not: 'Yeni dönemin ilk buluşması; yeni gelenlere kısa kural anlatımları.' },
  { id: 'bahar-turnuvasi', ad: 'Bahar turnuvası: ön eleme', tur: 'turnuva', bas: '2027-02-27T13:00:00+03:00', bit: '2027-02-27T18:00:00+03:00', not: 'Dörder kişilik gruplar; her gruptan ikisi finale kalır.' }
];
const TURLER = { turnuva: 'Turnuva', masa: 'Masa oyunu', jam: 'Game jam' };
const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const GUNLER = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];

// Tarih yardımcıları: gün anahtarı "YYYY-AA-GG", haftanın günü pazartesiden başlar
const gunAnahtari = (y, a, g) => `${y}-${String(a + 1).padStart(2, '0')}-${String(g).padStart(2, '0')}`;
const haftaGunu = (y, a, g) => (new Date(Date.UTC(y, a, g)).getUTCDay() + 6) % 7;
function parca(iso) {
  const [y, a, g] = iso.slice(0, 10).split('-').map(Number);
  return { y, a: a - 1, g, saat: iso.slice(11, 16).replace(':', '.'), hafta: haftaGunu(y, a - 1, g), anahtar: iso.slice(0, 10) };
}
const istanbulBugun = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const kacis = (metin) => metin.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
ETKINLIKLER.forEach((e) => {
  const b = parca(e.bas), s = parca(e.bit);
  e.gunler = [];
  for (let t = Date.UTC(b.y, b.a, b.g); t <= Date.UTC(s.y, s.a, s.g); t += 864e5) e.gunler.push(new Date(t).toISOString().slice(0, 10));
});

// Saat yazıları: listede tarih solda durduğu için kısa ("Cuma 18.30–21.30"), Katıl bölümünde tarihle birlikte uzun
function kisaZaman(e) {
  const b = parca(e.bas), s = parca(e.bit);
  if (b.anahtar === s.anahtar) return `${GUNLER[b.hafta]} ${b.saat}–${s.saat}`;
  return `${GUNLER[b.hafta]} ${b.saat} – ${GUNLER[s.hafta]} ${s.saat}`;
}
function uzunZaman(e) {
  const b = parca(e.bas), s = parca(e.bit);
  if (b.anahtar === s.anahtar) return `${GUNLER[b.hafta]}, ${b.g} ${AYLAR[b.a]}, ${b.saat}–${s.saat}`;
  return `${GUNLER[b.hafta]} ${b.g} ${AYLAR[b.a]} ${b.saat} – ${GUNLER[s.hafta]} ${s.g} ${AYLAR[s.a]} ${s.saat}`;
}
function etkinlikDurumu(e, simdi = Date.now()) {
  if (simdi >= Date.parse(e.bit)) return 'gecti';
  return simdi >= Date.parse(e.bas) ? 'suruyor' : 'gelecek';
}
const siradaki = () => ETKINLIKLER.find((e) => etkinlikDurumu(e) !== 'gecti') || null;
// Ay adına yönelme eki: son ünlü kalınsa 'a, inceyse 'e (Ocak'a, Eylül'e)
const ayaGit = (ay) => `${ay}'${/[eiöü][^aeıioöuü]*$/.exec(ay) ? 'e' : 'a'} git`;

// Takvim dosyası (.ics): durum TENTATIVE, yani kesinleşmedi; dosya ziyaretçinin bilgisayarında oluşur
function takvimDosyasi(e) {
  const utc = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const metin = (m) => m.replace(/\\/g, '\\\\').replace(/[,;]/g, (c) => '\\' + c).replace(/\n/g, '\\n');
  // Uzun satır 75 baytı geçmeden bölünür; devam satırı boşlukla başlar (Türkçe harfler iki bayt sayılır)
  const kodlayici = new TextEncoder();
  const katla = (satir) => {
    const parcalar = [];
    let parca = '', bayt = 0;
    for (const harf of satir) {
      const boy = kodlayici.encode(harf).length;
      if (bayt + boy > 73) { parcalar.push(parca); parca = ''; bayt = 1; }
      parca += harf;
      bayt += boy;
    }
    parcalar.push(parca);
    return parcalar.join('\r\n ');
  };
  const satirlar = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Oyun Gezegeni//Takvim//TR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT', `UID:${e.id}@oyun-gezegeni`, `DTSTAMP:${utc(new Date().toISOString())}`,
    `DTSTART:${utc(e.bas)}`, `DTEND:${utc(e.bit)}`,
    `SUMMARY:${metin(e.ad + ' · Oyun Gezegeni')}`,
    `DESCRIPTION:${metin(e.not + '\nTarih kesinleşmedi; yer ayrıca duyurulacak.')}`,
    'STATUS:TENTATIVE', 'URL:https://keremkilic5-eng.github.io/proje/#takvim',
    'END:VEVENT', 'END:VCALENDAR'
  ].map(katla);
  const blob = new Blob([satirlar.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' });
  const baglanti = document.createElement('a');
  baglanti.href = URL.createObjectURL(blob);
  baglanti.download = `oyun-gezegeni-${e.id}.ics`;
  document.body.append(baglanti);
  baglanti.click();
  baglanti.remove();
  setTimeout(() => URL.revokeObjectURL(baglanti.href), 1000);
}

const takvim = document.querySelector('.takvim');
const takvimTablosu = takvim.querySelector('tbody');
const ayAdi = takvim.querySelector('.takvim__ay-adi');
const [ayGeri, ayIleri] = takvim.querySelectorAll('.takvim__ust .ok-dugme');
const suzgecler = [...takvim.querySelectorAll('.suzgec .secim')];
const etkinlikListesi = takvim.querySelector('.etkinlikler');
const bosYazi = takvim.querySelector('.takvim__bos');
const takvimDurumu = document.getElementById('takvim-durum');
const bugun = istanbulBugun();
// tur: null ise bütün türler; gun: seçilen günün buluşmaları listede vurgulanır
const secim = { yil: Number(bugun.slice(0, 4)), ay: Number(bugun.slice(5, 7)) - 1, tur: null, gun: null };
const ayNo = (y, a) => y * 12 + a;
const ilkAy = Math.min(ayNo(secim.yil, secim.ay), ...ETKINLIKLER.map((e) => { const p = parca(e.bas); return ayNo(p.y, p.a); }));
const sonAy = Math.max(ayNo(secim.yil, secim.ay), ...ETKINLIKLER.map((e) => { const p = parca(e.bit); return ayNo(p.y, p.a); }));
const turaUyar = (e) => !secim.tur || e.tur === secim.tur;

// Liste satırı: tarih rakamı solda (sıradaki buluşmanınki sarı), adın önünde türünün biçimi
function etkinlikHTML(e, siradakiId) {
  const b = parca(e.bas), durum = etkinlikDurumu(e);
  const siniflar = ['etkinlik',
    durum === 'gecti' ? 'etkinlik--gecti' : '',
    e.id === siradakiId ? 'etkinlik--siradaki' : '',
    secim.gun && e.gunler.includes(secim.gun) ? 'etkinlik--secili' : ''].filter(Boolean).join(' ');
  const durumYazisi = durum === 'suruyor' ? ', şu an sürüyor' : durum === 'gecti' ? '<span class="gizli">, geçti</span>' : '';
  return `<li class="${siniflar}" id="etkinlik-${e.id}" tabindex="-1">
    <p class="etkinlik__tarih" aria-hidden="true"><b>${b.g}</b>${AYLAR[b.a].slice(0, 3)}</p>
    <h4 class="etkinlik__ad"><span class="isaret isaret--${e.tur}" aria-hidden="true"></span>${kacis(e.ad)}</h4>
    <p class="etkinlik__zaman"><time datetime="${e.bas}"><span class="gizli">${b.g} ${AYLAR[b.a]}, </span>${kisaZaman(e)}</time>${durumYazisi}</p>
    <p class="etkinlik__not">${kacis(e.not)}</p>
    ${durum === 'gecti' ? '' : `<button class="secim" type="button" data-ics="${e.id}">Takvimime ekle</button>`}
  </li>`;
}

// Ay tablosunu ve listeyi seçime (ay, tür, gün) göre yeniden çizer
function takvimiCiz() {
  const { yil, ay } = secim;
  ayAdi.textContent = `${AYLAR[ay]} ${yil}`;
  ayGeri.disabled = ayNo(yil, ay) <= ilkAy;
  ayIleri.disabled = ayNo(yil, ay) >= sonAy;

  const bas = haftaGunu(yil, ay, 1);
  const gunSayisi = new Date(Date.UTC(yil, ay + 1, 0)).getUTCDate();
  const hucreler = Array.from({ length: bas }, () => '<td></td>');
  for (let g = 1; g <= gunSayisi; g++) {
    const anahtar = gunAnahtari(yil, ay, g);
    const olanlar = ETKINLIKLER.filter((e) => turaUyar(e) && e.gunler.includes(anahtar));
    const sinif = ['gun', anahtar < bugun ? 'gun--gecmis' : '', anahtar === bugun ? 'gun--bugun' : ''].filter(Boolean).join(' ');
    const bugunYazi = anahtar === bugun ? ' (bugün)' : '';
    if (olanlar.length) {
      const ad = `${GUNLER[haftaGunu(yil, ay, g)]}, ${g} ${AYLAR[ay]}${bugunYazi}: ${olanlar.map((e) => e.ad).join(', ')}`;
      const isaretler = olanlar.map((e) => `<span class="isaret isaret--${e.tur}"></span>`).join('');
      hucreler.push(`<td><button class="${sinif}" type="button" data-gun="${anahtar}" aria-pressed="${secim.gun === anahtar}" aria-label="${kacis(ad)}">${g}<span class="gun__isaretler" aria-hidden="true">${isaretler}</span></button></td>`);
    } else {
      hucreler.push(`<td><span class="${sinif}">${g}${bugunYazi ? '<span class="gizli">' + bugunYazi + '</span>' : ''}</span></td>`);
    }
  }
  while (hucreler.length % 7) hucreler.push('<td></td>');
  const satirlar = [];
  for (let i = 0; i < hucreler.length; i += 7) satirlar.push(`<tr>${hucreler.slice(i, i + 7).join('')}</tr>`);
  takvimTablosu.innerHTML = satirlar.join('');

  // Liste her zaman ayın bütün buluşmalarını gösterir; seçilen gün yalnızca vurgular
  const ayIlk = gunAnahtari(yil, ay, 1), aySon = gunAnahtari(yil, ay, gunSayisi);
  const gosterilen = ETKINLIKLER.filter((e) => turaUyar(e) && e.gunler.some((a) => a >= ayIlk && a <= aySon));
  const sirada = siradaki();
  etkinlikListesi.innerHTML = gosterilen.map((e) => etkinlikHTML(e, sirada && sirada.id)).join('');
  bosYazi.hidden = gosterilen.length > 0;
  if (!gosterilen.length) {
    const tur = secim.tur ? TURLER[secim.tur].toLocaleLowerCase('tr') : 'buluşma';
    const sonraki = ETKINLIKLER.find((e) => turaUyar(e) && e.gunler[0] > aySon);
    bosYazi.innerHTML = `Bu ay ${tur} yok.` + (sonraki
      ? `<br><button class="secim" type="button" data-git="${sonraki.id}">${ayaGit(AYLAR[parca(sonraki.bas).a])}</button>`
      : '');
  }
  return gosterilen.length;
}

// Listede bir buluşmaya götürür: ekranda değilse kaydırır, odağı ona verir
function etkinligeGotur(oge) {
  // Takvim henüz belirmediyse belirme hemen bitirilir; görünmeyen öge odak alamaz
  gsap.getTweensOf(takvim.querySelector('.takvim__duzen')).forEach((t) => t.progress(1));
  const r = oge.getBoundingClientRect();
  if (r.top < 80 || r.bottom > window.innerHeight) {
    if (lenis) lenis.scrollTo(oge, { offset: -Math.round(window.innerHeight / 3) });
    else oge.scrollIntoView({ block: 'center' });
  }
  oge.focus({ preventScroll: true });
}

// Bir buluşmanın ayını açar, gününü seçer ve ona götürür
function etkinligiGoster(id) {
  const e = ETKINLIKLER.find((x) => x.id === id);
  if (!e) return;
  const p = parca(e.bas);
  secim.yil = p.y; secim.ay = p.a; secim.gun = p.anahtar;
  if (!turaUyar(e)) { secim.tur = null; suzgecleriGoster(); }
  takvimiCiz();
  etkinligeGotur(document.getElementById(`etkinlik-${id}`));
}

ayGeri.addEventListener('click', () => ayDegistir(-1));
ayIleri.addEventListener('click', () => ayDegistir(1));
function ayDegistir(fark) {
  const n = ayNo(secim.yil, secim.ay) + fark;
  secim.yil = Math.floor(n / 12); secim.ay = n % 12; secim.gun = null;
  takvimiCiz();
}

// Biçimler hem lejant hem süzgeçtir: birine basınca yalnızca o tür kalır, yeniden basınca hepsi döner
const suzgecleriGoster = () => suzgecler.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tur === secim.tur)));
suzgecler.forEach((dugme) => {
  dugme.addEventListener('click', () => {
    secim.tur = secim.tur === dugme.dataset.tur ? null : dugme.dataset.tur;
    secim.gun = null;
    suzgecleriGoster();
    const sayi = takvimiCiz();
    takvimDurumu.textContent = `${secim.tur ? TURLER[secim.tur] : 'Bütün türler'}: bu ay ${sayi} buluşma.`;
  });
});

// Gün düğmesi o günün buluşmasını vurgular ve ona götürür; aynı güne yeniden basınca vurgu kalkar
takvimTablosu.addEventListener('click', (e) => {
  const dugme = e.target.closest('button[data-gun]');
  if (!dugme) return;
  const gun = dugme.dataset.gun;
  secim.gun = secim.gun === gun ? null : gun;
  takvimiCiz();
  const secili = secim.gun && etkinlikListesi.querySelector('.etkinlik--secili');
  if (secili) etkinligeGotur(secili);
  else takvimTablosu.querySelector(`[data-gun="${gun}"]`).focus();
});

// Takvime ekle ve "git" düğmeleri: takvim listesinde ve Katıl bölümünde aynı biçimde çalışır
document.addEventListener('click', (olay) => {
  const ekle = olay.target.closest('[data-ics]');
  if (ekle) {
    const e = ETKINLIKLER.find((x) => x.id === ekle.dataset.ics);
    if (!e) return;
    takvimDosyasi(e);
    const eski = ekle.textContent;
    ekle.textContent = 'İndirildi';
    takvimDurumu.textContent = `Takvim dosyası indirildi: ${e.ad}.`;
    setTimeout(() => { ekle.textContent = eski; }, 2000);
    return;
  }
  const git = olay.target.closest('[data-git]');
  if (git) { olay.preventDefault(); etkinligiGoster(git.dataset.git); }
});
takvimiCiz();

// Sıradaki buluşma Katıl bölümünde; dakikada bir yenilenir, takvim listesi de (odak takvimde değilse) güncellenir
const katilSirada = document.querySelector('.katil__sirada');
function siradakiniGoster() {
  const e = siradaki();
  katilSirada.hidden = !e;
  if (!e) return;
  katilSirada.querySelector('.katil__ad').innerHTML = `<span class="isaret isaret--${e.tur}" aria-hidden="true"></span>${kacis(e.ad)}`;
  katilSirada.querySelector('.katil__zaman').textContent = `${uzunZaman(e)} (kesinleşmedi)`;
  katilSirada.querySelector('.katil__ekle').dataset.ics = e.id;
}
siradakiniGoster();
setInterval(() => {
  siradakiniGoster();
  if (!takvim.contains(document.activeElement)) takvimiCiz();
}, 60000);

// Ses: varsayılanı kapalı; açılırsa oyunlarda kısa, tarayıcıda sentezlenen sesler çalar (ses dosyası yok)
const Ses = (() => {
  const ANAHTAR = 'oyunGezegeni.ses';
  let acik = kayitOku(ANAHTAR) === 1;
  let baglam = null;
  const hazirla = () => {
    const Sinif = window.AudioContext || window.webkitAudioContext;
    if (!baglam && Sinif) baglam = new Sinif();
    if (baglam && baglam.state === 'suspended') baglam.resume();
    return baglam;
  };
  function cal(frekans, sure = .08, tip = 'square', guc = .04, kayma = 0) {
    if (!acik) return;
    const b = hazirla();
    if (!b) return;
    const osilator = b.createOscillator(), kazanc = b.createGain(), t = b.currentTime;
    osilator.type = tip;
    osilator.frequency.setValueAtTime(frekans, t);
    if (kayma) osilator.frequency.exponentialRampToValueAtTime(Math.max(30, frekans + kayma), t + sure);
    kazanc.gain.setValueAtTime(guc, t);
    kazanc.gain.exponentialRampToValueAtTime(.0001, t + sure);
    osilator.connect(kazanc).connect(b.destination);
    osilator.start(t);
    osilator.stop(t + sure + .02);
  }
  return {
    cal,
    uyan() { if (acik) hazirla(); },
    get acik() { return acik; },
    ayarla(deger) { acik = deger; kayitYaz(ANAHTAR, deger ? 1 : 0); if (deger) hazirla(); }
  };
})();

// Oyun görselleri (Flow'da üretilen hamur böcekler): oyun salonu yaklaşınca yüklenir
const RESIM = {};
const RESIM_ADLARI = ['ugur', 'ari', 'sinek', 'karinca', 'guve', 'atesbocegi', 'bocek-kesik'];
const hazir = (r) => r && r.complete && r.naturalWidth > 0;
function resimCiz(k, r, boy) {
  const [sx, sy, sw, sh] = r.kirp || [0, 0, r.naturalWidth, r.naturalHeight];
  const oran = sw / sh;
  const w = oran >= 1 ? boy : boy * oran, h = oran >= 1 ? boy / oran : boy;
  k.drawImage(r, sx, sy, sw, sh, -w / 2, -h / 2, w, h);
}
// Görselin saydam kenarları bir kez ölçülür; böcek kendi kutusunu tam doldurur
function kirpKutusu(r) {
  try {
    const c = document.createElement('canvas');
    c.width = r.naturalWidth; c.height = r.naturalHeight;
    const k = c.getContext('2d', { willReadFrequently: true });
    k.drawImage(r, 0, 0);
    const d = k.getImageData(0, 0, c.width, c.height).data;
    let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
    for (let y = 0; y < c.height; y++) {
      for (let x = 0; x < c.width; x++) {
        if (d[(y * c.width + x) * 4 + 3] < 40) continue;
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        y1 = y;
      }
    }
    return x1 > x0 ? [x0, y0, x1 - x0 + 1, y1 - y0 + 1] : null;
  } catch { return null; }
}

// Tuvali kapsayıcısının boyuna ve ekran yoğunluğuna göre ayarlar
function tuvalBoyutla(t) {
  const oran = Math.min(window.devicePixelRatio || 1, 2);
  const W = t.clientWidth, H = t.clientHeight;
  t.width = Math.round(W * oran);
  t.height = Math.round(H * oran);
  const k = t.getContext('2d');
  k.setTransform(oran, 0, 0, oran, 0, 0);
  return { k, W, H };
}

// Oyun başlarken makine ekrana tam sığacak biçimde ortalanır
function ekranaGetir(ekran) {
  const r = ekran.getBoundingClientRect();
  const ust = 72;
  if (r.top >= ust && r.bottom <= window.innerHeight - 8) return;
  const hedef = window.scrollY + r.top - Math.max(ust, (window.innerHeight - r.height) / 2);
  if (lenis) lenis.scrollTo(hedef, { duration: .6 }); else window.scrollTo(0, hedef);
}

// Bug Avı (Hafta 7 "Böceği yakala"): 30 saniyede yakalanan her böcek 1 puan, en iyi puan tarayıcıda saklanır
function bugAviKur(makine) {
  const ekran = makine.querySelector('.ekran');
  const alan = makine.querySelector('.ekran__alan');
  const bocek = makine.querySelector('.bocek');
  const perde = makine.querySelector('.ekran__perde');
  const perdeYazi = makine.querySelector('.ekran__yazi');
  const baslaDugmesi = makine.querySelector('.oyun-basla');
  const sureYazi = makine.querySelector('.oyun-sure');
  const puanYazi = makine.querySelector('.oyun-puan');
  const OYUN_SURESI = 30;
  const KAYIT_ANAHTARI = 'oyunGezegeni.bugAvi.enIyi';
  let puan = 0;
  let kalan = 0;
  let sayac = null;
  let duraklatildi = false;

  const enIyiGoster = (v) => document.querySelectorAll('.oyun-eniyi, [data-eniyi="bugAvi"]').forEach((b) => { b.textContent = v; });
  enIyiGoster(kayitOku(KAYIT_ANAHTARI));

  // Böceği alanın içinde rastgele bir yere atlatır; hareket azaltmada animasyonsuz yer değiştirir
  function bocegiAtlat() {
    const boyut = bocek.offsetWidth;
    const x = Math.random() * (alan.clientWidth - boyut);
    const y = Math.random() * (alan.clientHeight - boyut);
    const aci = hareketAzalt ? 0 : Math.round(Math.random() * 60 - 30);
    bocek.style.transform = `translate(${x}px, ${y}px) rotate(${aci}deg)`;
    if (!hareketAzalt) {
      bocek.firstElementChild.animate(
        [{ transform: 'scale(.3)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1)' }],
        { duration: 260, easing: 'ease-out' }
      );
    }
  }

  // Yakalanan yerde ezilen böcek izi ve +1 yazısı kalır
  function ezilmeGoster() {
    const iz = document.createElement('div');
    iz.className = 'ezilme';
    iz.style.transform = bocek.style.transform;
    iz.innerHTML = '<img src="resimler/bocek-kesik.webp" alt=""><span>+1</span>';
    alan.appendChild(iz);
    if (hareketAzalt) { setTimeout(() => iz.remove(), 500); return; }
    iz.firstElementChild.animate(
      [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.45, .25)', opacity: .9, offset: .3 }, { transform: 'scale(1.6, .15)', opacity: 0 }],
      { duration: 500, easing: 'ease-out', fill: 'forwards' }
    );
    iz.lastElementChild.animate(
      [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-48px)', opacity: 0 }],
      { duration: 650, easing: 'ease-out', fill: 'forwards' }
    ).onfinish = () => iz.remove();
  }

  // Böcek yakalanınca puan artar, böcek hemen başka yere atlar
  function yakala() {
    if (kalan <= 0 || duraklatildi) return;
    puan += 1;
    puanYazi.textContent = puan;
    Ses.cal(880, .07, 'square', .035, 500);
    ezilmeGoster();
    bocegiAtlat();
  }
  bocek.addEventListener('pointerdown', (e) => { e.preventDefault(); yakala(); });
  bocek.addEventListener('click', (e) => { if (e.detail === 0) yakala(); });

  // Saniye sayacı: her saniye süre azalır, böcek atlar
  function sayaciKur() {
    clearInterval(sayac);
    sayac = setInterval(() => {
      kalan -= 1;
      sureYazi.textContent = kalan;
      if (kalan <= 0) oyunuBitir();
      else bocegiAtlat();
    }, 1000);
  }

  // Oyunu başlatır ya da duraklatılmış oyunu sürdürür
  function oyunuBaslat() {
    Ses.uyan();
    if (!duraklatildi) {
      puan = 0;
      kalan = OYUN_SURESI;
      puanYazi.textContent = puan;
      sureYazi.textContent = kalan;
      ekranaGetir(ekran);
    }
    duraklatildi = false;
    perde.hidden = true;
    alan.classList.add('oynuyor');
    bocek.hidden = false;
    bocegiAtlat();
    bocek.focus({ preventScroll: true });
    sayaciKur();
  }

  // Ekrandan çıkınca, başka oyuna geçince ya da sekme gizlenince oyun duraklar
  function durdur() {
    if (kalan <= 0 || duraklatildi || !perde.hidden) return;
    duraklatildi = true;
    clearInterval(sayac);
    const odakIceride = makine.contains(document.activeElement);
    alan.classList.remove('oynuyor');
    bocek.hidden = true;
    perdeYazi.textContent = `Duraklatıldı: ${kalan} saniye kaldı, puan ${puan}.`;
    baslaDugmesi.textContent = 'Devam et';
    perde.hidden = false;
    if (odakIceride) baslaDugmesi.focus({ preventScroll: true });
  }

  // Süre bitince puan ve en iyi puan gösterilir, "Tekrar oyna" çıkar
  function oyunuBitir() {
    clearInterval(sayac);
    kalan = 0;
    alan.classList.remove('oynuyor');
    bocek.hidden = true;
    const eskiEnIyi = kayitOku(KAYIT_ANAHTARI);
    const rekor = puan > eskiEnIyi;
    if (rekor) kayitYaz(KAYIT_ANAHTARI, puan);
    enIyiGoster(Math.max(puan, eskiEnIyi));
    perdeYazi.textContent = `Süre doldu: ${puan} böcek yakaladın. ` + (rekor ? 'Yeni rekor!' : `En iyi: ${eskiEnIyi}.`);
    baslaDugmesi.textContent = 'Tekrar oyna';
    perde.hidden = false;
    baslaDugmesi.focus({ preventScroll: true });
  }
  baslaDugmesi.addEventListener('click', oyunuBaslat);
  alan.addEventListener('keydown', (e) => { if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') durdur(); });
  new IntersectionObserver(([g]) => { if (g.intersectionRatio < .35) durdur(); }, { threshold: [0, .35] }).observe(ekran);
  return { durdur };
}

// Tuvalli oyunların ortak iskeleti: başla, duraklat (P ya da Esc), devam et, bitir, en iyi puan, ekran dışında duraklama
function oyunIskeleti(makine, ayar) {
  const ekran = makine.querySelector('.ekran');
  const alan = makine.querySelector('.ekran__alan');
  const tuval = makine.querySelector('canvas');
  const perde = makine.querySelector('.ekran__perde');
  const yazi = makine.querySelector('.ekran__yazi');
  const dugme = makine.querySelector('.oyun-basla');
  const s = { durum: 'hazir', W: 0, H: 0, k: null, puan: 0 };
  let raf = 0;
  let onceki = 0;

  const enIyiGoster = (v) => {
    document.querySelectorAll(`[data-eniyi="${ayar.ad}"]`).forEach((b) => { b.textContent = v; });
    makine.querySelector('[data-g="eniyi"]').textContent = v;
  };
  enIyiGoster(kayitOku(ayar.anahtar));

  // Boyut değişince tuval yeniden ölçülür; oyun sürüyorsa konumlar orantılı taşınır
  function boyutla() {
    const eskiW = s.W, eskiH = s.H;
    Object.assign(s, tuvalBoyutla(tuval));
    if (!s.W || !s.H) return;
    if (s.durum === 'hazir') ayar.sifirla(s, true);
    else if (eskiW && (eskiW !== s.W || eskiH !== s.H)) ayar.olcekle(s, s.W / eskiW, s.H / eskiH);
    ayar.ciz(s);
  }
  new ResizeObserver(boyutla).observe(tuval);

  function dongu(zaman) {
    if (s.durum !== 'oynuyor') return;
    const dt = Math.min((zaman - onceki) / 1000, 1 / 30);
    onceki = zaman;
    ayar.guncelle(s, dt);
    if (s.durum !== 'oynuyor') return;
    ayar.ciz(s);
    raf = requestAnimationFrame(dongu);
  }
  function calistir() {
    s.durum = 'oynuyor';
    perde.hidden = true;
    alan.classList.add('oynuyor');
    alan.focus({ preventScroll: true });
    onceki = performance.now();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(dongu);
  }
  function perdeyiAc(metin, dugmeYazisi) {
    const odakIceride = makine.contains(document.activeElement);
    alan.classList.remove('oynuyor');
    yazi.textContent = metin;
    dugme.textContent = dugmeYazisi;
    perde.hidden = false;
    if (odakIceride) dugme.focus({ preventScroll: true });
  }
  function durdur() {
    if (s.durum !== 'oynuyor') return;
    s.durum = 'duraklatildi';
    cancelAnimationFrame(raf);
    if (ayar.durunca) ayar.durunca();
    perdeyiAc(`Duraklatıldı. Puan: ${s.puan}.`, 'Devam et');
  }
  function bitir() {
    s.durum = 'bitti';
    cancelAnimationFrame(raf);
    const eski = kayitOku(ayar.anahtar), rekor = s.puan > eski;
    if (rekor) kayitYaz(ayar.anahtar, s.puan);
    enIyiGoster(Math.max(eski, s.puan));
    ayar.ciz(s);
    perdeyiAc(ayar.sonYazi(s, rekor, eski), 'Tekrar oyna');
  }
  dugme.addEventListener('click', () => {
    Ses.uyan();
    if (s.durum === 'duraklatildi') { calistir(); return; }
    s.puan = 0;
    ayar.sifirla(s, false);
    calistir();
    ekranaGetir(ekran);
  });
  alan.addEventListener('keydown', (e) => {
    if (s.durum !== 'oynuyor') return;
    if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') { e.preventDefault(); durdur(); return; }
    ayar.tus(e, s, true);
  });
  // Tuş bırakma yalnızca oyun sürerken işlenir; yoksa "Başla" düğmesinin boşlukla basılması engellenir
  alan.addEventListener('keyup', (e) => { if (s.durum === 'oynuyor') ayar.tus(e, s, false); });
  new IntersectionObserver(([g]) => { if (g.intersectionRatio < .35) durdur(); }, { threshold: [0, .35] }).observe(ekran);
  return { s, tuval, durdur, bitir, onizle: () => { if (s.durum === 'hazir' && s.W) ayar.ciz(s); } };
}

// Böcek İstilası: uğur böceği alttan kendiliğinden ateş eder; arı, böcek, sinek ve karınca sürüsü yana kayıp aşağı iner
function istilaKur(makine) {
  const hud = { puan: makine.querySelector('[data-g="puan"]'), can: makine.querySelector('[data-g="can"]'), dalga: makine.querySelector('[data-g="dalga"]') };
  const TIPLER = [
    { resim: 'ari', puan: 30, renk: 'sari' },
    { resim: 'bocek-kesik', puan: 20, renk: 'kirmizi' },
    { resim: 'sinek', puan: 20, renk: 'mavi' },
    { resim: 'karinca', puan: 10, renk: 'yazi' }
  ];
  const dokunmatik = window.matchMedia('(pointer: coarse)').matches;
  const tuslar = new Set();
  let oy, surum, dusmanlar, mermiler, bombalar, kalkanlar, parcaciklar, yazilar, guve;
  let can = 3, dalga = 1, bombaSayac = 0, guveSayac = 0, dalgaYazisi = 0, sarsinti = 0, zaman = 0, sebep = '';
  let tutan = null, fark = 0;

  const hudYaz = (s) => { hud.puan.textContent = s.puan; hud.can.textContent = can; hud.dalga.textContent = dalga; };

  // Sürü: dar ekranda 6, geniş ekranda 8 sütun; her sıra başka böcek
  function surumKur(W) {
    const sutun = W < 560 ? 6 : 8;
    const eb = sinirla(W * .72 / (sutun * 1.35), 26, 50);
    const ax = eb * 1.35, ay = eb * 1.15, genislik = (sutun - 1) * ax + eb;
    surum = { x: (W - genislik) / 2, y: eb * 1.3 + Math.min(dalga - 1, 4) * eb * .35, yon: 1, eb, ax, ay, birikim: 0 };
    dusmanlar = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < sutun; c++) dusmanlar.push({ c, r, tip: r, canli: true, olum: 0 });
  }
  // Zar kalkanları: 7×7 hücre, köşeler yuvarlak, üç nokta; her isabet bir parça koparır
  function kalkanKur(W) {
    const h = Math.max(4, Math.round(W * .0105));
    const ust = oy.y - oy.b * .6 - h * 7 - 16;
    kalkanlar = [1, 2, 3].map((i) => {
      const hucre = new Uint8Array(49);
      for (let j = 0; j < 49; j++) {
        const x = j % 7, y = (j / 7) | 0;
        hucre[j] = (x === 0 || x === 6) && (y === 0 || y === 6) ? 0 : 1;
      }
      [8, 24, 40].forEach((j) => { hucre[j] = 2; });
      return { x: W * i / 4 - h * 3.5, y: ust, h, hucre };
    });
  }
  function oyuncuKur(s) {
    const b = sinirla(s.W * .085, 38, 58);
    const x = oy ? sinirla(oy.x, b / 2, s.W - b / 2) : s.W / 2;
    oy = { x, hedef: x, y: s.H - b * .6 - (dokunmatik ? 46 : 14), b, korunma: 0, ates: .4 };
  }

  // Mermi ya da bomba kalkana çarptı mı: yol boyunca, geliş yönündeki ilk dolu hücre kopar
  function kalkanaCarp(x, y1, y2) {
    for (const k of kalkanlar) {
      const boy = k.h * 7;
      if (x < k.x || x >= k.x + boy) continue;
      const ust = Math.min(y1, y2), alt = Math.max(y1, y2);
      if (alt < k.y || ust > k.y + boy) continue;
      const sx = Math.floor((x - k.x) / k.h);
      const satirlar = [];
      for (let sy = 0; sy < 7; sy++) { const hy = k.y + sy * k.h; if (hy + k.h >= ust && hy <= alt) satirlar.push(sy); }
      if (y2 < y1) satirlar.reverse();
      for (const sy of satirlar) {
        const j = sy * 7 + sx;
        if (!k.hucre[j]) continue;
        k.hucre[j] = 0;
        const komsu = j + (Math.random() < .5 ? -1 : 1);
        if (Math.random() < .6 && komsu >= 0 && komsu < 49 && ((komsu / 7) | 0) === sy) k.hucre[komsu] = 0;
        return true;
      }
    }
    return false;
  }
  // Kalkanlara inen böcekler değdikleri hücreleri ezer
  function kutuyuSil(x, y, b) {
    for (const k of kalkanlar) {
      if (x + b < k.x || x > k.x + k.h * 7 || y + b < k.y || y > k.y + k.h * 7) continue;
      for (let j = 0; j < 49; j++) {
        const hx = k.x + (j % 7) * k.h, hy = k.y + ((j / 7) | 0) * k.h;
        if (hx + k.h > x && hx < x + b && hy + k.h > y && hy < y + b) k.hucre[j] = 0;
      }
    }
  }
  function patlat(x, y, renk) {
    if (hareketAzalt) return;
    for (let i = 0; i < 10; i++) {
      parcaciklar.push({ x, y, vx: (Math.random() - .5) * 260, vy: (Math.random() - .8) * 220, t: .5, renk });
    }
  }
  const yaziEkle = (x, y, metin) => yazilar.push({ x, y, metin, t: .7 });

  function yeniDalga(s) {
    dalga += 1;
    can = Math.min(5, can + 1);
    surumKur(s.W);
    kalkanKur(s.W);
    mermiler = []; bombalar = [];
    dalgaYazisi = 1.4; bombaSayac = 1.6;
    hudYaz(s);
    Ses.cal(520, .3, 'triangle', .05, 520);
  }
  function vurul(s) {
    can -= 1;
    hudYaz(s);
    Ses.cal(120, .35, 'sawtooth', .06, -70);
    if (!hareketAzalt) sarsinti = .3;
    patlat(oy.x, oy.y, 'kirmizi');
    if (can <= 0) { sebep = 'Uğur böceğinin canı bitti:'; iskelet.bitir(); return; }
    oy.korunma = 1.6;
    bombalar = [];
  }

  function guncelle(s, dt) {
    const { W, H } = s;
    zaman += dt;
    if (sarsinti > 0) sarsinti -= dt;
    if (oy.korunma > 0) oy.korunma -= dt;

    // Uğur böceği: klavyeyle doğrudan, fare ve parmakla hedefe yumuşakça gider
    const yon = (tuslar.has('sag') ? 1 : 0) - (tuslar.has('sol') ? 1 : 0);
    if (yon) {
      oy.x = sinirla(oy.x + yon * W * .8 * dt, oy.b / 2, W - oy.b / 2);
      oy.hedef = oy.x;
    } else {
      oy.hedef = sinirla(oy.hedef, oy.b / 2, W - oy.b / 2);
      oy.x += (oy.hedef - oy.x) * Math.min(1, dt * 18);
    }

    // Kendiliğinden ateş: ekranda en çok üç mermi
    oy.ates -= dt;
    if (oy.ates <= 0 && mermiler.length < 3 && dalgaYazisi <= 0) {
      mermiler.push({ x: oy.x, y: oy.y - oy.b * .45 });
      oy.ates = .3;
      Ses.cal(1500, .04, 'square', .012, -800);
    }

    // Mermiler: kalkan, böcek ve güve
    const mermiAdimi = H * 1.2 * dt;
    for (const m of mermiler) {
      const eskiY = m.y;
      m.y -= mermiAdimi;
      if (kalkanaCarp(m.x, eskiY, m.y)) { m.bitti = true; continue; }
      const p = surum.eb * .12;
      for (const d of dusmanlar) {
        if (!d.canli) continue;
        const x = surum.x + d.c * surum.ax, y = surum.y + d.r * surum.ay;
        if (m.x > x + p && m.x < x + surum.eb - p && m.y < y + surum.eb - p && eskiY > y + p) {
          d.canli = false; d.olum = .22; m.bitti = true;
          s.puan += TIPLER[d.tip].puan;
          hudYaz(s);
          patlat(x + surum.eb / 2, y + surum.eb / 2, TIPLER[d.tip].renk);
          yaziEkle(x + surum.eb / 2, y, '+' + TIPLER[d.tip].puan);
          Ses.cal(240, .12, 'sawtooth', .035, -160);
          break;
        }
      }
      if (m.bitti) continue;
      if (guve && Math.abs(m.x - guve.x) < guve.w * .45 && m.y < guve.y + guve.h * .45 && eskiY > guve.y - guve.h * .45) {
        m.bitti = true;
        s.puan += 100;
        hudYaz(s);
        patlat(guve.x, guve.y, 'yazi');
        yaziEkle(guve.x, guve.y, '+100');
        Ses.cal(660, .25, 'triangle', .05, 600);
        guve = null;
      }
      if (m.y < -20) m.bitti = true;
    }
    mermiler = mermiler.filter((m) => !m.bitti);

    // Sürü: kenara değince yön değiştirir ve bir basamak iner; azaldıkça hızlanır
    const canlilar = dusmanlar.filter((d) => d.canli);
    if (!canlilar.length) {
      if (dalgaYazisi <= 0) yeniDalga(s);
    } else if (dalgaYazisi <= 0) {
      const hiz = W * (.045 + .11 * (1 - canlilar.length / dusmanlar.length)) * (1 + (dalga - 1) * .12);
      let adim = dt;
      if (hareketAzalt) {
        surum.birikim += dt;
        adim = surum.birikim >= .4 ? surum.birikim : 0;
        if (adim) surum.birikim = 0;
      }
      let enSol = Infinity, enSag = -Infinity, enAlt = 0;
      canlilar.forEach((d) => { enSol = Math.min(enSol, d.c); enSag = Math.max(enSag, d.c); enAlt = Math.max(enAlt, d.r); });
      if (adim) {
        surum.x += surum.yon * hiz * adim;
        const sol = surum.x + enSol * surum.ax, sag = surum.x + enSag * surum.ax + surum.eb;
        if (sag > W - 6 && surum.yon > 0) { surum.x -= sag - (W - 6); surum.yon = -1; surum.y += surum.eb * .5; }
        else if (sol < 6 && surum.yon < 0) { surum.x += 6 - sol; surum.yon = 1; surum.y += surum.eb * .5; }
      }
      const altKenar = surum.y + enAlt * surum.ay + surum.eb;
      if (altKenar >= oy.y - oy.b * .45) { sebep = 'Böcekler gezegene indi:'; iskelet.bitir(); return; }
      if (kalkanlar.length && altKenar > kalkanlar[0].y) canlilar.forEach((d) => kutuyuSil(surum.x + d.c * surum.ax, surum.y + d.r * surum.ay, surum.eb));

      // Bomba: rastgele bir sütunun en alttaki böceği bırakır
      bombaSayac -= dt;
      if (bombaSayac <= 0 && bombalar.length < 1 + dalga) {
        const sutunlar = [...new Set(canlilar.map((d) => d.c))];
        const sec = sutunlar[(Math.random() * sutunlar.length) | 0];
        const enAlttaki = canlilar.filter((d) => d.c === sec).reduce((a, d) => (d.r > a.r ? d : a));
        bombalar.push({ x: surum.x + sec * surum.ax + surum.eb / 2, y: surum.y + enAlttaki.r * surum.ay + surum.eb * .9 });
        bombaSayac = (.9 + Math.random() * .9) * Math.max(.45, 1 - (dalga - 1) * .1);
      }
    }

    // Bombalar: kalkan ya da uğur böceği
    const bombaAdimi = H * .42 * (1 + (dalga - 1) * .06) * dt;
    for (const b of bombalar) {
      const eskiY = b.y;
      b.y += bombaAdimi;
      if (kalkanaCarp(b.x, eskiY, b.y)) { b.bitti = true; continue; }
      if (oy.korunma <= 0 && Math.abs(b.x - oy.x) < oy.b * .38 && b.y > oy.y - oy.b * .4 && eskiY < oy.y + oy.b * .4) {
        b.bitti = true;
        vurul(s);
        if (s.durum !== 'oynuyor') return;
        break;
      }
      if (b.y > H + 10) b.bitti = true;
    }
    bombalar = bombalar.filter((b) => !b.bitti);

    // 1947'nin güvesi: arada bir tepeden geçer, vurulursa 100 puan
    guveSayac -= dt;
    if (!guve && guveSayac <= 0 && dalgaYazisi <= 0) {
      const yonu = Math.random() < .5 ? 1 : -1, w = surum.eb * 1.3;
      guve = { x: yonu > 0 ? -w : W + w, y: w * .55, yon: yonu, w, h: w * .75 };
      guveSayac = 14 + Math.random() * 8;
    }
    if (guve) {
      guve.x += guve.yon * W * .16 * dt;
      if (guve.x < -guve.w * 1.5 || guve.x > W + guve.w * 1.5) guve = null;
    }

    // Ezilme, parçacık ve puan yazıları
    dusmanlar.forEach((d) => { if (d.olum > 0) d.olum -= dt; });
    parcaciklar.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 420 * dt; p.t -= dt; });
    parcaciklar = parcaciklar.filter((p) => p.t > 0);
    yazilar.forEach((y) => { y.t -= dt; if (!hareketAzalt) y.y -= 28 * dt; });
    yazilar = yazilar.filter((y) => y.t > 0);
    if (dalgaYazisi > 0) dalgaYazisi -= dt;
  }

  function ciz(s) {
    const { k, W, H } = s;
    if (!k || !oy) return;
    k.clearRect(0, 0, W, H);
    k.save();
    if (sarsinti > 0) k.translate((Math.random() - .5) * 8, (Math.random() - .5) * 8);

    // Dokunmatikte parmak yolu: uğur böceğinin altında ince çizgi ve tutma noktası
    if (dokunmatik) {
      const y = oy.y + oy.b * .6 + 19;
      k.globalAlpha = .3;
      k.fillStyle = RENK.yazi;
      k.fillRect(12, y - 1, W - 24, 2);
      k.beginPath(); k.arc(oy.x, y, 12, 0, Math.PI * 2); k.fill();
      k.globalAlpha = 1;
    }
    // Zar kalkanları
    for (const kl of kalkanlar) {
      for (let j = 0; j < 49; j++) {
        const v = kl.hucre[j];
        if (!v) continue;
        k.fillStyle = v === 2 ? RENK.zemin : RENK.yazi;
        k.fillRect(kl.x + (j % 7) * kl.h, kl.y + ((j / 7) | 0) * kl.h, kl.h + .5, kl.h + .5);
      }
    }
    // Böcekler: yürürken hafifçe sallanır, vurulunca ezilir
    for (const d of dusmanlar) {
      if (!d.canli && d.olum <= 0) continue;
      const r = RESIM[TIPLER[d.tip].resim];
      if (!hazir(r)) continue;
      k.save();
      k.translate(surum.x + d.c * surum.ax + surum.eb / 2, surum.y + d.r * surum.ay + surum.eb / 2);
      if (!d.canli) {
        const o = Math.max(0, d.olum / .22);
        k.globalAlpha = o;
        k.scale(1 + (1 - o) * .4, .15 + o * .85);
      } else if (!hareketAzalt) k.rotate(Math.sin(zaman * 7 + d.c * .9 + d.r * 1.7) * .1);
      resimCiz(k, r, surum.eb);
      k.restore();
    }
    if (guve && hazir(RESIM.guve)) {
      k.save();
      k.translate(guve.x, guve.y);
      if (!hareketAzalt) k.scale(1, .85 + Math.abs(Math.sin(zaman * 10)) * .15);
      resimCiz(k, RESIM.guve, guve.w);
      k.restore();
    }
    // Mermiler (sarı) ve bombalar (mavi damla)
    k.fillStyle = RENK.sari;
    mermiler.forEach((m) => k.fillRect(m.x - 2, m.y - 7, 4, 14));
    k.fillStyle = RENK.mavi;
    bombalar.forEach((b) => { k.beginPath(); k.ellipse(b.x, b.y, 3.5, 7, 0, 0, Math.PI * 2); k.fill(); });
    // Uğur böceği: vurulunca kısa süre yarı saydam
    if (hazir(RESIM.ugur)) {
      k.save();
      if (oy.korunma > 0) k.globalAlpha = hareketAzalt ? .5 : (Math.floor(oy.korunma * 10) % 2 ? .25 : .9);
      k.translate(oy.x, oy.y);
      resimCiz(k, RESIM.ugur, oy.b);
      k.restore();
    }
    parcaciklar.forEach((p) => { k.globalAlpha = Math.min(1, p.t * 2); k.fillStyle = RENK[p.renk]; k.fillRect(p.x - 2, p.y - 2, 4, 4); });
    k.globalAlpha = 1;
    k.textAlign = 'center';
    k.textBaseline = 'middle';
    k.font = '700 16px "Space Mono", monospace';
    k.fillStyle = RENK.sari;
    yazilar.forEach((y) => { k.globalAlpha = Math.min(1, y.t / .35); k.fillText(y.metin, y.x, y.y); });
    k.globalAlpha = 1;
    if (dalgaYazisi > 0) {
      k.font = '700 28px "Space Mono", monospace';
      k.fillStyle = RENK.yazi;
      k.fillText(`DALGA ${dalga}`, W / 2, H * .42);
    }
    k.restore();
  }

  const iskelet = oyunIskeleti(makine, {
    ad: 'istila',
    anahtar: 'oyunGezegeni.istila.enIyi',
    sifirla(s) {
      can = 3; dalga = 1; zaman = 0; sarsinti = 0; dalgaYazisi = 0; sebep = '';
      oy = null;
      oyuncuKur(s);
      surumKur(s.W);
      kalkanKur(s.W);
      mermiler = []; bombalar = []; parcaciklar = []; yazilar = []; guve = null;
      bombaSayac = 1.2; guveSayac = 12 + Math.random() * 8;
      tuslar.clear();
      hudYaz(s);
    },
    olcekle(s, fx, fy) {
      oyuncuKur(s);
      oy.x *= fx; oy.hedef = oy.x;
      surum.x *= fx; surum.y *= fy; surum.eb *= fx; surum.ax *= fx; surum.ay *= fx;
      kalkanKur(s.W);
      mermiler = []; bombalar = [];
      if (guve) { guve.x *= fx; guve.w *= fx; guve.h *= fx; }
    },
    guncelle,
    ciz,
    durunca: () => { tuslar.clear(); tutan = null; },
    tus(e, s, basili) {
      const ad = { ArrowLeft: 'sol', a: 'sol', A: 'sol', ArrowRight: 'sag', d: 'sag', D: 'sag' }[e.key];
      if (!ad) return;
      e.preventDefault();
      if (basili) tuslar.add(ad); else tuslar.delete(ad);
    },
    sonYazi: (s, rekor, eski) => `${sebep} ${s.puan} puan, ${dalga}. dalga. ` + (rekor ? 'Yeni rekor!' : `En iyi: ${eski}.`)
  });

  // Fare: uğur böceği imleci kendiliğinden izler. Parmak: uğur böceği tutulup kaydırılır (parmağın altında kalmasın diye göreli)
  const tuvalX = (e) => e.clientX - iskelet.tuval.getBoundingClientRect().left;
  iskelet.tuval.addEventListener('pointermove', (e) => {
    if (iskelet.s.durum !== 'oynuyor') return;
    if (e.pointerType === 'mouse') oy.hedef = tuvalX(e);
    else if (e.pointerId === tutan) oy.hedef = tuvalX(e) + fark;
  });
  iskelet.tuval.addEventListener('pointerdown', (e) => {
    if (iskelet.s.durum !== 'oynuyor' || e.pointerType === 'mouse') return;
    e.preventDefault();
    tutan = e.pointerId;
    iskelet.tuval.setPointerCapture(e.pointerId);
    fark = oy.x - tuvalX(e);
  });
  const birak = (e) => { if (e.pointerId === tutan) tutan = null; };
  iskelet.tuval.addEventListener('pointerup', birak);
  iskelet.tuval.addEventListener('pointercancel', birak);
  return iskelet;
}

// Ateşböceği: dokun, tıkla ya da boşluğa bas; ateşböceği sarkan kabloların ve zar kulelerinin arasından geçer
function atesKur(makine) {
  const puanYazi = makine.querySelector('[data-g="puan"]');
  const KABLO_RENKLERI = ['kirmizi', 'mavi', 'sari'];
  const NOKTALAR = {
    1: [[.5, .5]], 2: [[.28, .28], [.72, .72]], 3: [[.28, .28], [.5, .5], [.72, .72]],
    4: [[.28, .28], [.72, .28], [.28, .72], [.72, .72]], 5: [[.28, .28], [.72, .28], [.5, .5], [.28, .72], [.72, .72]],
    6: [[.28, .25], [.72, .25], [.28, .5], [.72, .5], [.28, .75], [.72, .75]]
  };
  let ab, engeller = [], sayac = 0, hiz = 0, yildizlar = [], zaman = 0, bekliyor = true;

  function engelEkle(s, x) {
    const { H } = s;
    const bosluk = H * Math.max(.27, .38 - s.puan * .004);
    const pay = 24;
    const merkez = pay + bosluk / 2 + Math.random() * (H - bosluk - pay * 2);
    engeller.push({
      x, w: sinirla(H * .1, 34, 54), ust: merkez - bosluk / 2, alt: merkez + bosluk / 2, gecti: false,
      renk: KABLO_RENKLERI[(Math.random() * 3) | 0],
      zarlar: Array.from({ length: 12 }, () => 1 + ((Math.random() * 6) | 0))
    });
  }
  // Kablo, fiş ve zar kulesi: çarpışma çizimle aynı dikdörtgenlerle denetlenir
  function parcalar(e, H) {
    const fis = e.w * .62, kablo = e.w * .32;
    return [[e.x + (e.w - kablo) / 2, -10, kablo, e.ust - fis + 10], [e.x, e.ust - fis, e.w, fis], [e.x, e.alt, e.w, H - e.alt]];
  }
  function carpar(e, H) {
    return parcalar(e, H).some(([x, y, w, h]) => {
      const px = sinirla(ab.x, x, x + w), py = sinirla(ab.y, y, y + h);
      return (ab.x - px) ** 2 + (ab.y - py) ** 2 < (ab.r * .8) ** 2;
    });
  }
  function kanatCirp(s) {
    if (s.durum !== 'oynuyor') return;
    bekliyor = false;
    ab.vy = -s.H * .78;
    Ses.cal(520, .07, 'triangle', .035, 260);
  }
  function carpti(s) {
    Ses.cal(90, .35, 'sawtooth', .06, -40);
    iskelet.bitir();
  }

  function guncelle(s, dt) {
    const { W, H } = s;
    zaman += dt;
    // İlk kanat çırpışına kadar ateşböceği yerinde süzülür, engel gelmez: oyuncu ilk dokunuşu kendisi bulur
    if (bekliyor) {
      if (!hareketAzalt) ab.y = ab.taban + Math.sin(zaman * 4) * H * .015;
      return;
    }
    ab.vy += H * 2.35 * dt;
    ab.y += ab.vy * dt;
    if (ab.y < ab.r) { ab.y = ab.r; ab.vy = Math.max(0, ab.vy); }
    if (ab.y > H - ab.r * .6) { carpti(s); return; }
    hiz = H * (.48 + Math.min(s.puan, 40) * .007);
    sayac -= dt;
    if (sayac <= 0) { engelEkle(s, W + 10); sayac = Math.max(W * .4, 230) / hiz; }
    for (const e of engeller) {
      e.x -= hiz * dt;
      if (!e.gecti && e.x + e.w < ab.x - ab.r) {
        e.gecti = true;
        s.puan += 1;
        puanYazi.textContent = s.puan;
        Ses.cal(990, .06, 'square', .025);
      }
      if (carpar(e, H)) { carpti(s); return; }
    }
    engeller = engeller.filter((e) => e.x + e.w > -10);
    if (!hareketAzalt) yildizlar.forEach((y) => { y.x -= hiz * .15 * y.z * dt; if (y.x < 0) y.x += W; });
  }

  const yuvarlakKare = (k, x, y, w, h, r) => {
    k.beginPath();
    if (k.roundRect) k.roundRect(x, y, w, h, r); else k.rect(x, y, w, h);
    k.fill();
  };
  function ciz(s) {
    const { k, W, H } = s;
    if (!k || !ab) return;
    k.clearRect(0, 0, W, H);
    // Yıldızlar: kaydıkça hız hissi verir (hareket azaltmada durur)
    k.fillStyle = RENK.yazi;
    yildizlar.forEach((y) => { k.globalAlpha = .2 + y.z * .35; k.fillRect(y.x, y.y, 1 + y.z * 1.5, 1 + y.z * 1.5); });
    k.globalAlpha = 1;
    for (const e of engeller) {
      const fis = e.w * .62, kablo = e.w * .32;
      k.fillStyle = RENK[e.renk];
      k.fillRect(e.x + (e.w - kablo) / 2, 0, kablo, e.ust - fis);
      k.fillStyle = RENK.yazi;
      yuvarlakKare(k, e.x, e.ust - fis, e.w, fis * .72, 6);
      k.fillRect(e.x + e.w * .24, e.ust - fis * .28, e.w * .13, fis * .28);
      k.fillRect(e.x + e.w * .63, e.ust - fis * .28, e.w * .13, fis * .28);
      let i = 0;
      for (let y = e.alt; y < H; y += e.w + 4, i++) {
        k.fillStyle = RENK.yazi;
        yuvarlakKare(k, e.x, y, e.w, e.w, e.w * .18);
        k.fillStyle = RENK.zemin;
        for (const [px, py] of NOKTALAR[e.zarlar[i % e.zarlar.length]]) {
          k.beginPath(); k.arc(e.x + px * e.w, y + py * e.w, e.w * .085, 0, Math.PI * 2); k.fill();
        }
      }
    }
    // Ateşböceği: karnındaki ışık hafifçe nabız gibi atar, düşerken burnu aşağı döner
    const r = ab.r, kx = ab.x - r * .75, ky = ab.y + r * .15;
    const isik = hareketAzalt ? .4 : .32 + Math.sin(zaman * 6) * .12;
    const hale = k.createRadialGradient(kx, ky, 0, kx, ky, r * 2.6);
    hale.addColorStop(0, saydam(RENK.sari, isik));
    hale.addColorStop(1, saydam(RENK.sari, 0));
    k.fillStyle = hale;
    k.beginPath(); k.arc(kx, ky, r * 2.6, 0, Math.PI * 2); k.fill();
    if (hazir(RESIM.atesbocegi)) {
      k.save();
      k.translate(ab.x, ab.y);
      k.rotate(sinirla(ab.vy / (H * 1.6), -.45, .7));
      resimCiz(k, RESIM.atesbocegi, r * 2.7);
      k.restore();
    }
  }

  const iskelet = oyunIskeleti(makine, {
    ad: 'ates',
    anahtar: 'oyunGezegeni.ates.enIyi',
    sifirla(s, onizleme) {
      const { W, H } = s;
      zaman = 0;
      bekliyor = true;
      puanYazi.textContent = 0;
      ab = { x: W * .26, y: H * .45, taban: H * .45, vy: 0, r: sinirla(H * .045, 13, 22) };
      engeller = [];
      sayac = .4;
      hiz = H * .48;
      yildizlar = Array.from({ length: 28 }, () => ({ x: Math.random() * W, y: Math.random() * H, z: .3 + Math.random() * .7 }));
      if (onizleme) engelEkle(s, W * .62);
    },
    olcekle(s, fx, fy) {
      ab.x *= fx; ab.y *= fy; ab.taban *= fy; ab.vy *= fy; ab.r = sinirla(s.H * .045, 13, 22);
      engeller.forEach((e) => { e.x *= fx; e.ust *= fy; e.alt *= fy; e.w = sinirla(s.H * .1, 34, 54); });
      yildizlar.forEach((y) => { y.x *= fx; y.y *= fy; });
    },
    guncelle,
    ciz,
    tus(e, s, basili) {
      if (![' ', 'ArrowUp', 'w', 'W'].includes(e.key)) return;
      e.preventDefault();
      if (basili && !e.repeat) kanatCirp(s);
    },
    sonYazi: (s, rekor, eski) => `Ateşböceği ${s.puan} engel geçti. ` + (rekor ? 'Yeni rekor!' : `En iyi: ${eski}.`)
  });
  iskelet.tuval.addEventListener('pointerdown', (e) => {
    if (iskelet.s.durum !== 'oynuyor') return;
    e.preventDefault();
    kanatCirp(iskelet.s);
  });
  // Hareket azaltmada ekranın sürekli kaydığı önceden söylenir
  if (hareketAzalt) makine.querySelector('.ekran__yazi').textContent = 'Bu oyunda ekran sürekli kayar.';
  return iskelet;
}

// Oyun salonu: sekmeler, yatay kaydırma, kenarda görünen makineye tıklama ve klavye aynı makineyi seçer; ayrılınan oyun duraklar
const salon = document.querySelector('.salon');
const ray = salon.querySelector('.salon__ray');
const makineler = [...ray.children];
const sekmeler = [...salon.querySelectorAll('.sekme')];
const oyunlar = [bugAviKur(makineler[0]), istilaKur(makineler[1]), atesKur(makineler[2])];
let aktifMakine = -1;
let hedefMakine = null;
let hedefSayaci = 0;

function makineyiIsaretle(i) {
  if (i === aktifMakine) return;
  oyunlar.forEach((o, j) => { if (j !== i) o.durdur(); });
  aktifMakine = i;
  sekmeler.forEach((s, j) => { s.setAttribute('aria-selected', String(j === i)); s.tabIndex = j === i ? 0 : -1; });
  makineler.forEach((m, j) => { m.inert = j !== i; });
}
function makineyeGit(i) {
  i = sinirla(i, 0, makineler.length - 1);
  hedefMakine = i;
  clearTimeout(hedefSayaci);
  hedefSayaci = setTimeout(() => { hedefMakine = null; }, 900);
  ray.scrollTo({ left: makineler[i].offsetLeft, behavior: hareketAzalt ? 'auto' : 'smooth' });
  makineyiIsaretle(i);
}
// Elle kaydırınca (parmak, dokunmatik yüzey) en çok görünen makine seçilir
let rayKaresi = 0;
ray.addEventListener('scroll', () => {
  cancelAnimationFrame(rayKaresi);
  rayKaresi = requestAnimationFrame(() => {
    const adim = makineler[1].offsetLeft - makineler[0].offsetLeft;
    const i = Math.round(ray.scrollLeft / adim);
    if (hedefMakine !== null) { if (i === hedefMakine) hedefMakine = null; return; }
    makineyiIsaretle(i);
  });
}, { passive: true });
// Yatay tekerlek ve dokunmatik yüzey kaydırması Lenis'e gitmez, raya kalır
ray.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) e.stopPropagation(); }, { passive: true });
sekmeler.forEach((sekme, i) => {
  sekme.addEventListener('click', () => makineyeGit(i));
  sekme.addEventListener('keydown', (e) => {
    const yon = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let hedef = yon ? (i + yon + sekmeler.length) % sekmeler.length : null;
    if (e.key === 'Home') hedef = 0;
    if (e.key === 'End') hedef = sekmeler.length - 1;
    if (hedef === null) return;
    e.preventDefault();
    sekmeler[hedef].focus();
    makineyeGit(hedef);
  });
});
// Seçili olmayan makine soluk ve "inert"tir, tıklamayı kendisi almaz; tıklanan noktanın hangi makineye düştüğü ölçülür
ray.addEventListener('click', (e) => {
  // Klavyeyle basılan düğmeler (konumu olmayan tıklama) ve seçili makinenin içindeki tıklamalar makine değiştirmez
  if (e.detail === 0 || makineler[aktifMakine].contains(e.target)) return;
  const i = makineler.findIndex((m) => { const r = m.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right; });
  if (i >= 0 && i !== aktifMakine) makineyeGit(i);
});
makineyiIsaretle(0);
document.addEventListener('visibilitychange', () => { if (document.hidden) oyunlar.forEach((o) => o.durdur()); });

// Görseller oyun salonu yaklaşınca yüklenir; gelince bekleyen makineler ilk karelerini çizer
new IntersectionObserver((girdiler, gozcu) => {
  if (!girdiler.some((g) => g.isIntersecting)) return;
  gozcu.disconnect();
  RESIM_ADLARI.forEach((ad) => {
    const r = new Image();
    r.onload = () => { r.kirp = kirpKutusu(r); oyunlar.forEach((o) => o.onizle && o.onizle()); };
    r.src = `resimler/${ad}.webp`;
    RESIM[ad] = r;
  });
}, { rootMargin: '1200px 0px' }).observe(salon);

// Ses düğmesi: açıkken sarı (basılı); hâli ekran okuyucuya da söylenir, seçim tarayıcıda saklanır
const sesDugmesi = salon.querySelector('.ses');
function sesiGoster() { sesDugmesi.setAttribute('aria-pressed', String(Ses.acik)); }
sesDugmesi.addEventListener('click', () => {
  Ses.ayarla(!Ses.acik);
  sesiGoster();
  Ses.cal(660, .1, 'triangle', .04, 220);
});
sesiGoster();

// Katıl: KATIL harfleri Matter.js cisimleri olur; düşer, tutulup fırlatılır, Tıkır ok tuşlarıyla sürülür
const dunya = document.querySelector('.dunya');
const ipucu = document.querySelector('#katil-ipucu');

function dunyayiKur() {
  const { Engine, Runner, Bodies, Body, Composite, Constraint, Events } = Matter;
  const motor = Engine.create();
  const kosucu = Runner.create();
  dunya.classList.add('fizik');
  dunya.setAttribute('tabindex', '0');
  dunya.setAttribute('aria-describedby', 'katil-ipucu');
  ipucu.hidden = false;

  // Duvarlar, zemin ve çok yukarıda görünmez bir tavan: harfler kutudan kaçamaz; pencere değişince yeniden kurulur
  let duvarlar = [];
  let alanW = 0, alanH = 0;
  function duvarlariKur() {
    alanW = dunya.clientWidth;
    alanH = dunya.clientHeight;
    const w = alanW, h = alanH;
    Composite.remove(motor.world, duvarlar);
    duvarlar = [
      Bodies.rectangle(w / 2, h + 100, w + 400, 200, { isStatic: true }),
      Bodies.rectangle(w / 2, -h * 2 - 100, w + 400, 200, { isStatic: true }),
      Bodies.rectangle(-100, -h / 2, 200, h * 5, { isStatic: true }),
      Bodies.rectangle(w + 100, -h / 2, 200, h * 5, { isStatic: true })
    ];
    Composite.add(motor.world, duvarlar);
  }

  // Harfler ve Tıkır: HTML ögesinin ölçüsünde cisimler, kelime düzeninde alanın üstünden sırayla düşer
  const genislik = dunya.clientWidth;
  const ogeler = [...dunya.querySelectorAll('.harf')];
  const bosluk = ogeler[0].offsetHeight * .12;
  const kelimeEni = ogeler.reduce((t, o) => t + o.offsetWidth + bosluk, 0);
  let sira = Math.max(10, (genislik - kelimeEni) / 2 - ogeler[0].offsetHeight * .3);
  const harfler = ogeler.map((oge, i) => {
    const w = oge.offsetWidth, h = oge.offsetHeight;
    const x = sira + w / 2;
    sira += w + bosluk;
    const govde = Bodies.rectangle(x, -h * (.6 + i * .35), w * .9, h * .95, {
      chamfer: { radius: Math.min(w, h) * .12 }, restitution: .15, friction: .6, density: .002
    });
    return { oge, govde, w, h };
  });
  const tikirOgesi = dunya.querySelector('.dunya__tikir');
  const tikirBoyu = tikirOgesi.offsetWidth;
  const tikir = Bodies.rectangle(Math.min(genislik - tikirBoyu * .4, sira + tikirBoyu * .4), -tikirBoyu * 3, tikirBoyu * .5, tikirBoyu * .84, {
    chamfer: { radius: 10 }, restitution: .1, friction: .6, density: .004
  });
  Body.setInertia(tikir, Infinity);
  const cisimler = [...harfler, { oge: tikirOgesi, govde: tikir, w: tikirBoyu, h: tikirBoyu }];
  duvarlariKur();
  Composite.add(motor.world, cisimler.map((c) => c.govde));

  // Her adımda HTML ögeleri cisimlerin konumunu ve açısını alır; kutudan düşen olursa yukarıdan geri bırakılır
  function ciz() {
    cisimler.forEach(({ oge, govde, w, h }) => {
      if (govde.position.y > alanH + 300 || govde.position.x < -150 || govde.position.x > alanW + 150) {
        Body.setPosition(govde, { x: alanW / 2, y: -h });
        Body.setVelocity(govde, { x: 0, y: 0 });
      }
      oge.style.transform = `translate(${govde.position.x - w / 2}px, ${govde.position.y - h / 2}px) rotate(${govde.angle}rad)`;
    });
  }
  Events.on(motor, 'afterUpdate', ciz);
  ciz();

  // Fare ve dokunma: tutulan cisme yay bağlanır, bırakınca hızıyla fırlar.
  // Matter'ın kendi faresi kullanılmadığı için tekerlek dinleyicisi yok, sayfa kaydırması bozulmaz.
  let tutma = null;
  const yerel = (e) => {
    const r = dunya.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  dunya.addEventListener('pointerdown', (e) => {
    const bulunan = cisimler.find((c) => c.oge === e.target);
    if (!bulunan) return;
    e.preventDefault();
    dunya.focus({ preventScroll: true });
    dunya.setPointerCapture(e.pointerId);
    const nokta = yerel(e);
    tutma = Constraint.create({
      pointA: nokta, bodyB: bulunan.govde,
      pointB: { x: nokta.x - bulunan.govde.position.x, y: nokta.y - bulunan.govde.position.y },
      angleB: bulunan.govde.angle, stiffness: .2, damping: .1, length: 0
    });
    Composite.add(motor.world, tutma);
  });
  dunya.addEventListener('pointermove', (e) => { if (tutma) tutma.pointA = yerel(e); });
  const birak = () => { if (tutma) { Composite.remove(motor.world, tutma); tutma = null; } };
  dunya.addEventListener('pointerup', birak);
  dunya.addEventListener('pointercancel', birak);

  // Ok tuşları: alan odaktayken Tıkır sağa sola gider, yukarı okla zıplar
  const basili = new Set();
  dunya.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    basili.add(e.key);
    if (e.key === 'ArrowUp' && !e.repeat && Math.abs(tikir.velocity.y) < .6) Body.setVelocity(tikir, { x: tikir.velocity.x, y: -13 });
  });
  dunya.addEventListener('keyup', (e) => basili.delete(e.key));
  dunya.addEventListener('blur', () => basili.clear());
  Events.on(motor, 'beforeUpdate', () => {
    const yon = (basili.has('ArrowRight') ? 1 : 0) - (basili.has('ArrowLeft') ? 1 : 0);
    if (yon) Body.setVelocity(tikir, { x: yon * 6, y: tikir.velocity.y });
    // Çok sert fırlatılan cismin hızı sınırlanır, duvardan geçmez
    cisimler.forEach(({ govde }) => {
      const hiz = Math.hypot(govde.velocity.x, govde.velocity.y);
      if (hiz > 28) Body.setVelocity(govde, { x: govde.velocity.x * 28 / hiz, y: govde.velocity.y * 28 / hiz });
    });
  });

  // Pencere boyutu değişince duvarlar güncellenir, dışarıda kalan cisim içeri alınır
  window.addEventListener('resize', () => {
    duvarlariKur();
    cisimler.forEach(({ govde }) => {
      if (govde.position.x > alanW - 20) Body.setPosition(govde, { x: alanW - 60, y: govde.position.y });
    });
  });

  // Bölüm ekrandayken çalışır, görünmezken durur
  let calisiyor = false;
  const calistir = (acik) => {
    if (acik === calisiyor) return;
    calisiyor = acik;
    if (acik) Runner.run(kosucu, motor); else Runner.stop(kosucu);
  };
  ScrollTrigger.create({
    trigger: dunya, start: 'top bottom', end: 'bottom top',
    onToggle: (self) => calistir(self.isActive)
  });
  calistir(true);
}

// Harfler bölüm ekrana girince bir kez düşer; hareket azaltmada fizik yok, harfler sabit durur
if (!hareketAzalt && typeof Matter !== 'undefined') {
  ScrollTrigger.create({ trigger: dunya, start: 'top 75%', once: true, onEnter: dunyayiKur });
}

// Bütün tetikleyiciler sayfadaki sırasına göre dizilir, sabitlenen bölümden sonrakiler doğru yerde başlar
ScrollTrigger.sort();
ScrollTrigger.refresh();
// Sayfa ortadan açıldıysa köşe Tıkır'ı da doğru hâlde başlar
tikiriAyarla();
