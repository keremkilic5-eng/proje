// Hareket tercihi ve ortak renkler: azaltma seçiliyse hiçbir şey kendiliğinden hareket etmez; renkler CSS'teki :root'tan okunur
const hareketAzalt = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const kokStil = getComputedStyle(document.documentElement);
const RENK = Object.fromEntries(['zemin', 'yazi', 'kirmizi', 'sari', 'mavi'].map((ad) => [ad, kokStil.getPropertyValue('--' + ad).trim()]));
const saydam = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${a})`; };
const sinirla = (deger, en, ust) => Math.max(en, Math.min(ust, deger));
gsap.registerPlugin(ScrollTrigger);
// Kütüphaneler geldiyse sayfa "script ile" düzenine geçer; gelmediyse görseller ve bağlantılar düz HTML olarak kalır
const kok = document.documentElement;
kok.classList.add('js');
const mm = gsap.matchMedia();
const masaustu = () => window.innerWidth >= 768;
// İki rengi sRGB'de karıştırır (CSS color-mix gibi); yeni renk kodu yazmadan ara tonlar :root'taki beş renkten çıkar
function renkKar(a, b, t) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const c = (s) => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t);
  return `rgb(${c(16)}, ${c(8)}, ${c(0)})`;
}

// Bloklar arası ortak durum: bir blok olayı bildirir, sonra kurulan bloklar dinler.
// UC, 3B dünya hazır olunca dolar; 2.5B mantık 3B'ye yalnızca UC?.… ile seslenir, 3B de bu durumları her karede okur.
const DURUM = { gece: 0, durak: 0, u: 0, harita: false, geceZamani: null, rolGecesi: -1 };
const kancalar = {};
const dinle = (ad, f) => { (kancalar[ad] ||= []).push(f); };
const bildir = (ad, ...veri) => (kancalar[ad] || []).forEach((f) => f(...veri));
let UC = null;
const ucAcik = () => kok.classList.contains('uc');

// Tarayıcı kaydı: gizli pencerede kapalı olabilir, o zaman oyunlar ve ayarlar kayıtsız sürer
function kayitOku(anahtar) { try { return Number(localStorage.getItem(anahtar)) || 0; } catch { return 0; } }
function kayitYaz(anahtar, deger) { try { localStorage.setItem(anahtar, String(deger)); } catch { /* kayıt yapılamazsa da sürer */ } }
function kayitMetin(anahtar) { try { return localStorage.getItem(anahtar); } catch { return null; } }
function kayitSil(anahtar) { try { localStorage.removeItem(anahtar); } catch { /* kayıt yoksa da sürer */ } }
function kayitListe(anahtar) {
  try { const l = JSON.parse(localStorage.getItem(anahtar) || '[]'); return Array.isArray(l) ? l : []; } catch { return []; }
}
function listeyeEkle(anahtar, deger) {
  const l = kayitListe(anahtar);
  if (l.includes(deger)) return false;
  l.push(deger);
  kayitYaz(anahtar, JSON.stringify(l));
  return true;
}

// Bir yere kaydırır: tarayıcının kendi yumuşak kaydırmasıyla; hareket azaltmada doğrudan atlar
function kaydir(hedef, ayar = {}) {
  const y = (typeof hedef === 'number' ? hedef : hedef.getBoundingClientRect().top + window.scrollY) + (ayar.offset || 0);
  window.scrollTo({ top: Math.max(0, Math.round(y)), behavior: hareketAzalt || ayar.aninda ? 'auto' : 'smooth' });
}

// Sayfa içi bağlantılar (üst şerit, harita, "Filmi geç", atlama bağlantısı): bölümün tahtadaki durağına gidilir, odak hedefe taşınır
function bolumeGit(hedef) {
  kaydir(durakYeri(hedef));
  if (!hedef.hasAttribute('tabindex')) hedef.setAttribute('tabindex', '-1');
  hedef.focus({ preventScroll: true });
}
document.addEventListener('click', (e) => {
  const baglanti = e.target.closest('a[href^="#"]');
  if (!baglanti || baglanti.dataset.git) return;
  const hedef = document.querySelector(baglanti.getAttribute('href'));
  if (!hedef) return;
  e.preventDefault();
  bolumeGit(hedef);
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
const menuBaglantilari = [...document.querySelectorAll('.menu a')];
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
  gsap.utils.toArray('.giris, .kulup__soz, .kulup__dugmeler, .kulup__cagri, .takvim__duzen, .katil__sirada').forEach((oge) => {
    gsap.from(oge, { autoAlpha: 0, y: 40, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: oge, start: 'top 88%' } });
  });
});

// Dar ekranda sahneler alt alta, her biri kendi sırası gelince belirir
mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
  gsap.utils.toArray('.sahne__metin').forEach((oge) => {
    gsap.from(oge, { autoAlpha: 0, y: 40, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: oge, start: 'top 88%' } });
  });
});

// Oyun geceleri: geniş ekranda bölüm sabitlenir, üç sahne (üç durak) sırayla değişir; yandaki noktalar sahneyi gösterir ve tıklanınca o sahneye gider
const geceler = document.querySelector('.geceler');
const geceSahneleri = gsap.utils.toArray('.sahne');
const geceNoktalari = gsap.utils.toArray('.noktalar button');
const GECE_ZAMANLARI = [.3, 1.55, 2.6];
function geceyiIsaretle(sira) {
  geceSahneleri.forEach((s, i) => s.classList.toggle('etkin', i === sira));
  geceNoktalari.forEach((n, i) => { if (i === sira) n.setAttribute('aria-current', 'step'); else n.removeAttribute('aria-current'); });
  if (sira === DURUM.gece) return;
  DURUM.gece = sira;
  bildir('gece', sira);
}
geceyiIsaretle(0);
mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
  geceler.classList.add('sabit');
  const odaklar = geceSahneleri.map((s) => s.querySelector('.sahne__odak'));
  const metinler = geceSahneleri.map((s) => s.querySelector('.sahne__metin'));
  gsap.set(odaklar.slice(1), { autoAlpha: 0 });
  gsap.set(metinler.slice(1), { autoAlpha: 0, y: 80 });

  // Her sahne bir ekranlık kaydırma sürer: üç sahne, üç ekran; geçişler ekran sınırlarında olur
  const akis = gsap.timeline({
    scrollTrigger: { trigger: geceler, pin: true, start: 'top top', end: '+=300%', scrub: 1 },
    onUpdate: () => {
      const t = akis.time();
      geceyiIsaretle(t < akis.labels.sahne2 ? 0 : t < akis.labels.sahne3 ? 1 : 2);
    }
  });
  for (let i = 1; i < geceSahneleri.length; i++) {
    akis.to(odaklar[i - 1], { autoAlpha: 0, duration: .4 }, i - .25)
      .to(metinler[i - 1], { autoAlpha: 0, y: -60, duration: .25 }, i - .25)
      .addLabel(`sahne${i + 1}`, i)
      .to(odaklar[i], { autoAlpha: 1, duration: .4 }, i - .05)
      .to(metinler[i], { autoAlpha: 1, y: 0, duration: .35 }, i);
  }
  akis.to({}, { duration: 1 }, geceSahneleri.length - 1);

  // Sahnenin tam göründüğü kaydırma noktası: noktalar, harita ve 3B kamera bunu kullanır
  DURUM.geceZamani = (i) => {
    const st = akis.scrollTrigger;
    return st.start + (st.end - st.start) * (GECE_ZAMANLARI[i] / akis.duration());
  };
  const tiklamalar = geceNoktalari.map((nokta, i) => {
    const git = () => kaydir(DURUM.geceZamani(i));
    nokta.addEventListener('click', git);
    return git;
  });

  ScrollTrigger.sort();
  return () => {
    geceler.classList.remove('sabit');
    DURUM.geceZamani = null;
    geceNoktalari.forEach((n, i) => n.removeEventListener('click', tiklamalar[i]));
  };
});
// Sahneler alt alta dururken (dar ekran, hareket azaltma) etkin sahne ekranın ortasındakidir
const geceGozcusu = new IntersectionObserver((girdiler) => {
  if (geceler.classList.contains('sabit')) return;
  girdiler.forEach((g) => { if (g.isIntersecting) geceyiIsaretle(geceSahneleri.indexOf(g.target)); });
}, { rootMargin: '-45% 0px -45% 0px' });
geceSahneleri.forEach((s) => geceGozcusu.observe(s));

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
  // 3B dünyada düğme görünmez; tepkiyi tahtadaki Tıkır verir
  if (UC) UC.tikirTepki(tiklamaSayisi);
  const donen = UC || hareketAzalt ? null : tikirDugmesi;
  if (tiklamaSayisi < 3) {
    tikirMesaji.textContent = TIK_YAZILARI[tiklamaSayisi - 1];
    if (donen) gsap.fromTo(donen, { rotation: 0 }, { rotation: tiklamaSayisi === 1 ? -12 : 12, duration: .12, yoyo: true, repeat: 1, ease: 'power1.out' });
    mesajSayaci = setTimeout(() => { tikirMesaji.textContent = ''; }, 1200);
    return;
  }
  tiklamaSayisi = 0;
  if (donen) gsap.fromTo(donen, { rotation: 0 }, { rotation: 360, duration: .8, ease: 'back.inOut(1.6)' });
  tikirMesaji.textContent = 'Tıkır tıkır çalışıyorum.';
  mesajSayaci = setTimeout(() => { tikirMesaji.textContent = ''; }, 3000);
  sirBul('tikir');
});
// Kısa bir Tıkır mesajı (sırlar ve sürprizler için): köşedeki konuşma kutusunda üç saniye durur
function tikirDesin(metin) {
  clearTimeout(mesajSayaci);
  tikirMesaji.textContent = metin;
  mesajSayaci = setTimeout(() => { tikirMesaji.textContent = ''; }, 3200);
}

// Köşe Tıkır'ı aşağı çekilir: filmde, kulüpte ve Katıl'da canlı Tıkır sahnededir, takvimde ve oyun salonunda düğmeleri örtmez.
// Ekranda tek Tıkır olur; büyük Tıkır kaybolunca küçüğü köşeden çıkar, sayfanın sonunda da vedalaşmaya gelir.
// 3B dünyada bu düğme tahtadaki Tıkır'ın üstüne taşınır; görünürlüğünü 3B döngüsü belirler.
const tikiriCekenler = new Set();
const tikiriAyarla = () => {
  if (ucAcik()) return;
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
  if (r.top < 80 || r.bottom > window.innerHeight) kaydir(oge, { offset: -Math.round(window.innerHeight / 3) });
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
  kaydir(window.scrollY + r.top - Math.max(ust, (window.innerHeight - r.height) / 2));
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

// Görseller oyun salonu ya da game jam sahnesi yaklaşınca bir kez yüklenir; gelince bekleyen makineler ilk karelerini çizer
let resimlerIstendi = false;
function resimleriYukle() {
  if (resimlerIstendi) return;
  resimlerIstendi = true;
  RESIM_ADLARI.forEach((ad) => {
    const r = new Image();
    r.onload = () => { r.kirp = kirpKutusu(r); oyunlar.forEach((o) => o.onizle && o.onizle()); bildir('resim', ad); };
    r.src = `resimler/${ad}.webp`;
    RESIM[ad] = r;
  });
}
const resimGozcusu = new IntersectionObserver((girdiler) => {
  if (!girdiler.some((g) => g.isIntersecting)) return;
  resimGozcusu.disconnect();
  resimleriYukle();
}, { rootMargin: '1200px 0px' });
resimGozcusu.observe(salon);
resimGozcusu.observe(document.getElementById('gece-jam'));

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

  // Sır: fırlatılan bir harf Tıkır'a hızla çarparsa (ilk düşüşten sonra)
  const kurulma = performance.now();
  Events.on(motor, 'collisionStart', (olay) => {
    if (performance.now() - kurulma < 2500) return;
    for (const { bodyA, bodyB } of olay.pairs) {
      const diger = bodyA === tikir ? bodyB : bodyB === tikir ? bodyA : null;
      if (!diger || diger.isStatic) continue;
      if (Math.hypot(diger.velocity.x - tikir.velocity.x, diger.velocity.y - tikir.velocity.y) > 11 && sirBul('harf')) {
        tikirDesin('Ah! Harf tam isabet.');
      }
    }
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

// Tahta: filmden sonraki sekiz durak. Her durağın kaydırma noktası ölçülür; harita, ilerleme çentikleri, 3B kamera ve Tıkır bunu kullanır
const DURAKLAR = [
  { ad: 'giris', oge: '#acilis' },
  { ad: 'kulup', oge: '#kulup' },
  { ad: 'turnuva', oge: '#gece-turnuva', gece: 0 },
  { ad: 'masa', oge: '#gece-masa', gece: 1 },
  { ad: 'jam', oge: '#gece-jam', gece: 2 },
  { ad: 'takvim', oge: '#takvim' },
  { ad: 'oyunlar', oge: '#oyunlar' },
  { ad: 'katil', oge: '#katil' }
].map((d) => ({ ...d, el: document.querySelector(d.oge) }));
const durakNoktalari = DURAKLAR.map(() => 0);
const centikler = document.querySelector('.ilerleme__duraklar');
const belgeUstu = (oge) => oge.getBoundingClientRect().top + window.scrollY;
const ustBosluk = () => (masaustu() ? 0 : document.querySelector('.ust').offsetHeight);
let durakBasladi = false;

function tahtayiOlc() {
  const H = window.innerHeight;
  durakNoktalari[0] = Math.max(0, belgeUstu(acilis) + acilis.offsetHeight - H);
  DURAKLAR.forEach((d, i) => {
    if (!i) return;
    if (d.gece !== undefined && DURUM.geceZamani) { durakNoktalari[i] = DURUM.geceZamani(d.gece); return; }
    // Telefonda durak, sahnenin ekranın biraz altında ortalandığı yerdir; geniş ekranda bölümün başı
    const odak = masaustu() ? null : d.el.querySelector('.odak');
    if (odak) { const r = odak.getBoundingClientRect(); durakNoktalari[i] = r.top + window.scrollY + r.height / 2 - H * .6; }
    else durakNoktalari[i] = belgeUstu(d.el);
  });
  for (let i = 1; i < durakNoktalari.length; i++) durakNoktalari[i] = Math.max(durakNoktalari[i], durakNoktalari[i - 1] + 1);
  const enCok = ScrollTrigger.maxScroll(window) || 1;
  centikler.innerHTML = durakNoktalari.slice(1).map((y) => `<i style="left:${Math.min(100, y / enCok * 100).toFixed(2)}%"></i>`).join('');
  durakGuncelle();
  bildir('olcu');
}
// Bağlantıların gittiği yer: bölümün başı; sabitlenen gecelerde sahnenin tam göründüğü an
function durakYeri(hedef) {
  if (hedef === acilis) return 0;
  if (hedef === geceler) return DURUM.geceZamani ? DURUM.geceZamani(0) : belgeUstu(geceler) - ustBosluk();
  const d = DURAKLAR.find((x) => x.el === hedef);
  if (d && d.gece !== undefined && DURUM.geceZamani) return DURUM.geceZamani(d.gece);
  return belgeUstu(hedef) - ustBosluk();
}
// Tahtadaki ilerleme: duraklarda 0, 1, 2…; her durakta kısa bir bekleme, aradaki yol yumuşak
function tahtaIlerlemesi(y = window.scrollY) {
  const P = durakNoktalari;
  if (y <= P[0]) return 0;
  for (let i = 0; i < P.length - 1; i++) {
    if (y < P[i + 1]) {
      const g = sinirla(((y - P[i]) / (P[i + 1] - P[i]) - .2) / .6, 0, 1);
      return i + g * g * (3 - 2 * g);
    }
  }
  return P.length - 1;
}
// Tıkır'ın durduğu durak değişince gezilenlere eklenir (harita damgası)
function durakGuncelle() {
  DURUM.u = tahtaIlerlemesi();
  const i = Math.round(DURUM.u);
  if (i === DURUM.durak && durakBasladi) return;
  durakBasladi = true;
  DURUM.durak = i;
  listeyeEkle('oyunGezegeni.ziyaret', DURAKLAR[i].ad);
  bildir('durak', i);
}
ScrollTrigger.create({ start: 0, end: 'max', onUpdate: durakGuncelle });
ScrollTrigger.addEventListener('refresh', tahtayiOlc);

// Gezegen haritası: zar biçimli "Menü" düğmesi tahtanın tamamını açar. Duraklar yol üstünde; Tıkır'ın durduğu durakta sarı piyon,
// gezilenlerde damga, bulunan sırlar küçük işaret. Telefonda alttan açılan panel: dışarı dokununca, aşağı çekince, Esc ya da geri ile kapanır.
const harita = document.getElementById('harita');
const haritaKutusu = harita.querySelector('.harita__kutu');
const haritaDugmesi = document.querySelector('.harita-ac');
const haritaNav = harita.querySelector('.harita__nav');
const haritaDuraklari = [...harita.querySelectorAll('.harita__duraklar li')];
const haritaYolu = harita.querySelector('.harita__yol');
const SIR_ADLARI = { guve: 'kutudaki güve', konami: 'gizli kod', tikir: "Tıkır'ın turu", harf: 'isabetli harf' };
const haritaDisi = () => [document.querySelector('main'), document.querySelector('.alt'), document.querySelector('.ust'), tikirDugmesi, tikirMesaji];
let haritaGecmisi = false;
let haritaSonra = null;

function haritayiDoldur() {
  const gezilen = kayitListe('oyunGezegeni.ziyaret');
  const sirlar = kayitListe('oyunGezegeni.sirlar');
  haritaDuraklari.forEach((li, i) => {
    const a = li.querySelector('a');
    const gezildi = gezilen.includes(DURAKLAR[i].ad);
    li.toggleAttribute('data-gezildi', gezildi);
    li.style.setProperty('--sira', i);
    if (i === DURUM.durak) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    li.querySelector('.harita__durum').textContent = gezildi && i !== DURUM.durak ? ', gezildi' : '';
  });
  harita.querySelectorAll('[data-sir]').forEach((s) => { s.hidden = !sirlar.includes(s.dataset.sir); });
  const bulunan = sirlar.filter((s) => SIR_ADLARI[s]).map((s) => SIR_ADLARI[s]);
  harita.querySelector('.harita__sirlar').textContent = bulunan.length ? `Bulduğun sırlar: ${bulunan.join(', ')}.` : '';
}
// Durak taşlarını yerleştirir (0–1, haritanın kutusuna göre). Adlar sırayla taşın altına ve üstüne konur;
// bir ad başka bir taşa, piyona ya da ada çarpıyorsa taşın öbür yanına geçer
function haritaYerlestir(noktalar) {
  haritaDuraklari.forEach((li, i) => {
    const p = noktalar[i];
    li.style.setProperty('--x', sinirla(p.x, .06, .94).toFixed(4));
    li.style.setProperty('--y', sinirla(p.y, .14, .86).toFixed(4));
    li.classList.toggle('ust-ad', i % 2 === 1);
  });
  const carpar = (a, b) => a.left - 6 < b.right && b.left - 6 < a.right && a.top - 6 < b.bottom && b.top - 6 < a.bottom;
  const taslar = haritaDuraklari.map((li) => {
    const r = li.querySelector('.harita__isaret').getBoundingClientRect();
    return { left: r.left, right: r.right, bottom: r.bottom, top: r.top - (li.querySelector('[aria-current]') ? 30 : 0) };
  });
  const adlar = [];
  haritaDuraklari.forEach((li, i) => {
    const olc = () => {
      const r = li.querySelector('.harita__durak-ad').getBoundingClientRect();
      return [r, taslar.filter((t, j) => j !== i && carpar(r, t)).length + adlar.filter((a) => carpar(r, a)).length];
    };
    let [ad, carpma] = olc();
    if (carpma) {
      li.classList.toggle('ust-ad');
      const [ad2, carpma2] = olc();
      if (carpma2 < carpma) ad = ad2; else li.classList.toggle('ust-ad');
    }
    adlar.push(ad);
  });
}
// 2.5B haritada taşlar çizili yolun üstüne eşit aralıkla dizilir
function haritaYerleri2B() {
  const uzunluk = haritaYolu.getTotalLength();
  return haritaDuraklari.map((_, i) => {
    const p = haritaYolu.getPointAtLength(uzunluk * i / (haritaDuraklari.length - 1));
    return { x: p.x / 1000, y: p.y / 600 };
  });
}
function haritayiAc() {
  if (DURUM.harita) return;
  DURUM.harita = true;
  haritayiDoldur();
  harita.hidden = false;
  haritaDugmesi.setAttribute('aria-expanded', 'true');
  kok.classList.add('kilitli', 'harita-acik');
  haritaDisi().forEach((o) => { o.inert = true; });
  if (masaustu()) {
    if (UC) {
      const nav = haritaNav.getBoundingClientRect();
      haritaYerlestir(UC.harita(true).map((p) => ({ x: (p.x - nav.left) / nav.width, y: (p.y - nav.top) / nav.height })));
    } else haritaYerlestir(haritaYerleri2B());
  } else if (UC) UC.harita(true);
  bildir('harita', true);
  history.scrollRestoration = 'manual';
  history.pushState({ harita: true }, '');
  haritaGecmisi = true;
  (harita.querySelector('[aria-current="location"]') || harita.querySelector('.harita__duraklar a')).focus({ preventScroll: true });
}
function haritayiKapat(sonra = null) {
  if (!DURUM.harita) return;
  haritaSonra = sonra;
  if (!haritaGecmisi) { haritayiBitir(); return; }
  haritaGecmisi = false;
  history.back();
  setTimeout(haritayiBitir, 400);
}
function haritayiBitir() {
  if (!DURUM.harita) return;
  DURUM.harita = false;
  harita.hidden = true;
  haritaKutusu.style.translate = '';
  haritaDugmesi.setAttribute('aria-expanded', 'false');
  kok.classList.remove('kilitli', 'harita-acik');
  haritaDisi().forEach((o) => { o.inert = false; });
  if (UC) UC.harita(false);
  bildir('harita', false);
  const sonra = haritaSonra;
  haritaSonra = null;
  if (sonra) sonra(); else haritaDugmesi.focus({ preventScroll: true });
  setTimeout(() => { history.scrollRestoration = 'auto'; }, 100);
}
window.addEventListener('popstate', () => { if (DURUM.harita) { haritaGecmisi = false; haritayiBitir(); } });
haritaDugmesi.addEventListener('click', () => (DURUM.harita ? haritayiKapat() : haritayiAc()));
harita.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (a) {
    e.preventDefault();
    e.stopPropagation();
    const hedef = document.querySelector(a.getAttribute('href'));
    haritayiKapat(() => bolumeGit(hedef));
    return;
  }
  if (e.target.closest('.harita__kapat')) { haritayiKapat(); return; }
  const disarida = masaustu() ? !e.target.closest('a, button, h2') : !haritaKutusu.contains(e.target);
  if (disarida) haritayiKapat();
});
// Klavye: Esc kapatır; Tab haritanın içinde döner
harita.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { e.preventDefault(); haritayiKapat(); return; }
  if (e.key !== 'Tab') return;
  const odaklar = [...haritaKutusu.querySelectorAll('a, button')];
  const ilk = odaklar[0], son = odaklar[odaklar.length - 1];
  if (e.shiftKey && document.activeElement === ilk) { e.preventDefault(); son.focus(); }
  else if (!e.shiftKey && document.activeElement === son) { e.preventDefault(); ilk.focus(); }
});
// Telefonda panel aşağı çekilince kapanır
let haritaCekme = null;
haritaKutusu.addEventListener('touchstart', (e) => {
  if (masaustu() || haritaKutusu.scrollTop > 0) return;
  haritaCekme = { y: e.touches[0].clientY, dy: 0 };
}, { passive: true });
haritaKutusu.addEventListener('touchmove', (e) => {
  if (!haritaCekme) return;
  haritaCekme.dy = Math.max(0, e.touches[0].clientY - haritaCekme.y);
  haritaKutusu.style.translate = `0 ${haritaCekme.dy}px`;
}, { passive: true });
const haritaCekmeBitti = () => {
  if (!haritaCekme) return;
  const dy = haritaCekme.dy;
  haritaCekme = null;
  if (dy > 90) haritayiKapat(); else haritaKutusu.style.translate = '';
};
haritaKutusu.addEventListener('touchend', haritaCekmeBitti);
haritaKutusu.addEventListener('touchcancel', haritaCekmeBitti);

// Kulübün Instagram hesabı: bu ders projesi için uyduruldu (README'de yazılı), gerçek bir adrese bağlanmaz.
// Gerçek hesap gelince yalnızca bu satır değişir.
const INSTAGRAM = { kullanici: 'oyungezegeni.isik', adres: null };

// Tıkır'ın televizyonu: yüz ifadeleri, soru, rol ve kulübün hesabı aynı küçük tuvale çizilir; 3B dünyada bu tuval Tıkır'ın ekranıdır
const TV = (() => {
  const tv = document.querySelector('.tv');
  const k = tv.getContext('2d');
  const W = tv.width, H = tv.height;
  let durum = { tur: 'yuz', ifade: 'mutlu' };
  const bakis = { x: 0, y: 0 };
  let ekran = renkKar(RENK.yazi, RENK.zemin, .48);
  let kirp = 1;
  const resimler = {};

  // Ekran rengi Tıkır görselinin kendi ekranından ölçülür; 2.5B sürümde tuval görselin ekranıyla kaynaşır
  const olcuResmi = new Image();
  olcuResmi.src = 'resimler/maskot-kesik.webp';
  olcuResmi.decode().then(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const kk = c.getContext('2d', { willReadFrequently: true });
    kk.drawImage(olcuResmi, 0, 0, 64, 64);
    const d = kk.getImageData(26, 21, 11, 8).data;
    const t = [0, 0, 0];
    for (let i = 0; i < d.length; i += 4) { t[0] += d[i]; t[1] += d[i + 1]; t[2] += d[i + 2]; }
    const n = d.length / 4;
    ekran = `rgb(${Math.round(t[0] / n)}, ${Math.round(t[1] / n)}, ${Math.round(t[2] / n)})`;
    ciz();
  }).catch(() => {});

  const daire = (x, y, r) => { k.beginPath(); k.arc(x, y, r, 0, Math.PI * 2); k.fill(); };
  const yay = (x, y, r, a0, a1) => { k.beginPath(); k.arc(x, y, r, a0, a1); k.stroke(); };
  const cizgi = (x0, y0, x1, y1) => { k.beginPath(); k.moveTo(x0, y0); k.lineTo(x1, y1); k.stroke(); };

  function yuz(ifade) {
    const cx = W / 2 + bakis.x * 26, cy = H / 2 + bakis.y * 14;
    const gx = 58, gy = cy - 22, ay = cy + 42;
    k.fillStyle = k.strokeStyle = RENK.zemin;
    k.lineWidth = 12;
    k.lineCap = k.lineJoin = 'round';
    const gozler = (f) => { f(cx - gx, gy, -1); f(cx + gx, gy, 1); };
    if (ifade === 'mutlu' || ifade === 'merakli' || ifade === 'saskin') {
      gozler((x, y, yon) => {
        const r = ifade === 'saskin' ? 22 : ifade === 'merakli' && yon > 0 ? 22 : 17;
        k.save(); k.translate(x, y); k.scale(1, Math.max(.12, kirp)); daire(0, 0, r); k.restore();
      });
      if (ifade === 'merakli') cizgi(cx + gx - 22, gy - 42, cx + gx + 20, gy - 50);
    } else if (ifade === 'gururlu') gozler((x, y) => yay(x, y + 10, 17, Math.PI * 1.1, Math.PI * 1.9));
    else if (ifade === 'sersem') {
      k.lineWidth = 9;
      gozler((x, y) => { cizgi(x - 14, y - 14, x + 14, y + 14); cizgi(x + 14, y - 14, x - 14, y + 14); });
      k.lineWidth = 12;
    } else if (ifade === 'uykulu') gozler((x, y) => cizgi(x - 17, y + 4, x + 17, y + 4));

    if (ifade === 'mutlu') yay(cx, ay - 24, 30, Math.PI * .15, Math.PI * .85);
    else if (ifade === 'gururlu') { k.beginPath(); k.arc(cx, ay - 24, 34, Math.PI * .1, Math.PI * .9); k.closePath(); k.fill(); }
    else if (ifade === 'merakli') daire(cx + 10, ay, 9);
    else if (ifade === 'saskin') { k.lineWidth = 10; k.beginPath(); k.ellipse(cx, ay + 2, 13, 17, 0, 0, Math.PI * 2); k.stroke(); }
    else if (ifade === 'sersem') {
      k.beginPath();
      for (let i = 0; i <= 6; i++) { const x = cx - 36 + i * 12, y = ay + (i % 2 ? -7 : 7); if (i) k.lineTo(x, y); else k.moveTo(x, y); }
      k.stroke();
    } else if (ifade === 'uykulu') {
      cizgi(cx - 14, ay, cx + 14, ay);
      k.font = '700 30px "Space Mono", monospace';
      k.fillText('z', cx + 92, cy - 50);
      k.font = '700 22px "Space Mono", monospace';
      k.fillText('z', cx + 116, cy - 76);
    }
  }
  // Kelimeleri satırlara böler
  function sar(metin, en) {
    const satirlar = [];
    let satir = '';
    metin.split(' ').forEach((s) => {
      const uzun = satir ? `${satir} ${s}` : s;
      if (k.measureText(uzun).width > en && satir) { satirlar.push(satir); satir = s; } else satir = uzun;
    });
    satirlar.push(satir);
    return satirlar;
  }
  // Sözcükler Bricolage, sayılar Space Mono (sitenin yazı kuralı)
  function yazi(ust, metin, boy, mono = false) {
    const yaziTipi = mono ? `700 ${boy}px "Space Mono", monospace` : `800 ${boy}px "Bricolage Grotesque", sans-serif`;
    k.fillStyle = RENK.zemin;
    k.textAlign = 'center';
    k.textBaseline = 'middle';
    k.font = yaziTipi;
    const satirlar = sar(metin, W - 44);
    const sh = boy * 1.04, ustBoy = ust ? 34 : 0;
    let y = (H - satirlar.length * sh - ustBoy) / 2;
    if (ust) {
      k.font = '700 18px "Space Mono", monospace';
      k.fillText(ust, W / 2, y + 12);
      y += ustBoy;
      k.font = yaziTipi;
    }
    satirlar.forEach((s, i) => k.fillText(s, W / 2, y + sh * (i + .5)));
    k.textAlign = 'left';
    k.textBaseline = 'alphabetic';
  }
  // Hesap "profili": elle çizilmiş fotoğraf makinesi, kullanıcı adı ve kulübün kendi görsellerinden dört kare; sayı, tarih yok
  const PROFIL = ['kart-1.jpg', 'kart-2.jpg', 'kart-3.jpg', 'kapak-gece.jpg'];
  function profil() {
    k.strokeStyle = k.fillStyle = RENK.zemin;
    k.lineWidth = 4;
    k.beginPath();
    if (k.roundRect) k.roundRect(24, 16, 30, 24, 6); else k.rect(24, 16, 30, 24);
    k.stroke();
    k.beginPath(); k.arc(39, 28, 6, 0, Math.PI * 2); k.stroke();
    k.font = '700 19px "Space Mono", monospace';
    k.textBaseline = 'middle';
    k.fillText('@' + INSTAGRAM.kullanici, 64, 29);
    k.textBaseline = 'alphabetic';
    const w = 128, h = 82, x0 = (W - w * 2 - 10) / 2, y0 = 54;
    PROFIL.forEach((ad, i) => {
      const x = x0 + (i % 2) * (w + 10), y = y0 + Math.floor(i / 2) * (h + 10);
      const r = resimler[ad];
      if (r && r.complete && r.naturalWidth) {
        const oran = Math.max(w / r.naturalWidth, h / r.naturalHeight);
        const sw = w / oran, sh = h / oran;
        k.drawImage(r, (r.naturalWidth - sw) / 2, (r.naturalHeight - sh) / 2, sw, sh, x, y, w, h);
      } else {
        k.globalAlpha = .25;
        k.fillRect(x, y, w, h);
        k.globalAlpha = 1;
      }
    });
  }
  function profilResimleri() {
    PROFIL.forEach((ad) => {
      if (resimler[ad]) return;
      const r = new Image();
      r.onload = () => { if (durum.tur === 'profil') ciz(); };
      r.src = 'resimler/' + ad;
      resimler[ad] = r;
    });
  }
  function ciz() {
    k.fillStyle = ekran;
    k.fillRect(0, 0, W, H);
    if (durum.tur === 'yuz') yuz(durum.ifade);
    else if (durum.tur === 'soru') yazi('Soru', durum.metin, 34);
    else if (durum.tur === 'rol') yazi('Rolün', durum.metin, 40);
    else if (durum.tur === 'yazi') yazi('', durum.metin, durum.boy || 64, durum.mono);
    else if (durum.tur === 'profil') profil();
    bildir('tv');
  }
  // Ara sıra göz kırpar (hareket azaltmada kırpmaz)
  function kirpmaKur() {
    if (hareketAzalt) return;
    setTimeout(() => {
      if (durum.tur === 'yuz' && ['mutlu', 'merakli', 'saskin'].includes(durum.ifade)) {
        kirp = .1;
        ciz();
        setTimeout(() => { kirp = 1; ciz(); }, 130);
      }
      kirpmaKur();
    }, 2800 + Math.random() * 2600);
  }
  ciz();
  kirpmaKur();
  document.fonts.ready.then(ciz);
  return {
    tuval: tv,
    get durum() { return durum; },
    goster(yeni) { durum = yeni; if (yeni.tur === 'profil') profilResimleri(); ciz(); },
    bak(x, y = 0) {
      if (bakis.x === x && bakis.y === y) return;
      bakis.x = x;
      bakis.y = y;
      if (durum.tur === 'yuz') ciz();
    }
  };
})();

// Sıra sende: Tıkır'ın önündeki beş hamur nesne. Basınca Tıkır nesneye bakar, eline alır, ekranındaki ifade değişir; cümle kulübün kendi bilgisidir.
// "Rolünü bul" üç soruda üç nesne seçtirir; çıkan rol tarayıcıda saklanır, Katıl ve oyun geceleri ona göre selam verir.
const NESNELER = {
  kutu: { soz: 'Masa oyunu gecesi: kutular açılır, kurallar baştan anlatılır; ilk kez gelen de oynar.', ifade: 'mutlu', puan: { strateji: 2, hikaye: 1 } },
  kol: { soz: 'Oyun salonunda üç makine seni bekliyor: Bug Avı, Böcek İstilası ve Ateşböceği.', ifade: 'merakli', puan: { sampiyon: 2, kaos: 1 } },
  kupa: { soz: 'Turnuva: son tura kadar kupayı kimin kaldıracağı belli olmaz.', ifade: 'gururlu', puan: { sampiyon: 2, strateji: 1 } },
  bilgisayar: { soz: 'Game jam: sıfırdan bir oyun, tek oturuşta.', ifade: 'merakli', puan: { gelistirici: 3 } },
  soru: { soz: "Kutudan bir güve çıktı: 1947'de Harvard Mark II'nin rölesinde bulunan, tarihin ilk gerçek bug'ı.", ifade: 'saskin', puan: { kaos: 2, hikaye: 2 } }
};
const SORULAR = ['Masaya ilk ne koyarsın?', 'Hangisi olmadan oynamazsın?', 'Gecenin sonunda elinde ne kalsın?'];
const ROLLER = {
  strateji: { ad: 'Stratejist', gece: 0, soz: 'Üç hamle sonrasını şimdiden görüyorsun; senin yerin turnuva masası.' },
  sampiyon: { ad: 'Turnuva şampiyonu', gece: 0, soz: 'Kupayı kaldırmadan masadan kalkmıyorsun; turnuva seni bekliyor.' },
  kaos: { ad: 'Kaos yaratıcısı', gece: 1, soz: 'Kuralları ilk sen esnetiyorsun, en çok da sen güldürüyorsun; masa oyunu gecesi tam sana göre.' },
  hikaye: { ad: 'Hikâye anlatıcısı', gece: 1, soz: 'Her zar atışından bir hikâye çıkarıyorsun; masa oyunu gecesinde herkes seni dinler.' },
  gelistirici: { ad: 'Oyun geliştirici', gece: 2, soz: "Oynarken bile kodunu düşünüyorsun; game jam'de fikir senden." }
};
const GECE_TURLERI = ['turnuva', 'masa', 'jam'];
const kulup = document.getElementById('kulup');
const kulupSoz = document.getElementById('kulup-soz');
const ILK_SOZ = kulupSoz.textContent;
const nesneDugmeleri = [...kulup.querySelectorAll('.nesne')];
const rolDugmesi = kulup.querySelector('.rol-dugme');
const rolUnut = kulup.querySelector('.rol-unut');
const kulupGece = kulup.querySelector('.kulup__gece');
const kulupEkle = kulup.querySelector('.kulup__ekle');
const instagramDugmesi = kulup.querySelector('.instagram');
const tikirKutusu = kulup.querySelector('.kulup__tikir-kutu');
const guveResmi = kulup.querySelector('.guve-ucan');
const katilYazi = document.querySelector('.katil__yazi');
const KULUP = { elde: null, bakis: null, yakin: false, guve: 0 };
let bulmaca = null;

const soyle = (metin) => { kulupSoz.textContent = metin; };
const nesneYonu = (ad) => (Object.keys(NESNELER).indexOf(ad) - 2) / 2;

// Elde tutulan nesne düğmesi basılı görünür; 2.5B sürümde nesne Tıkır'ın sağ eline taşınır
function nesneleriGoster() {
  nesneDugmeleri.forEach((d) => {
    const elde = KULUP.elde === d.dataset.nesne;
    d.setAttribute('aria-pressed', String(elde));
    d.classList.toggle('elde', elde && !ucAcik());
    if (elde && !ucAcik()) {
      const t = tikirKutusu.getBoundingClientRect(), b = d.parentElement.getBoundingClientRect();
      d.style.setProperty('--el-x', `${(t.left + t.width * .76 - (b.left + b.width / 2)).toFixed(0)}px`);
      d.style.setProperty('--el-y', `${(t.top + t.height * .62 - (b.top + b.height / 2)).toFixed(0)}px`);
    }
  });
}
// Tıkır nesneye bakar: ekranındaki gözler ve başı o yöne döner
function bak(ad) {
  KULUP.bakis = ad;
  const x = ad ? nesneYonu(ad) : 0;
  TV.bak(x, ad ? .6 : 0);
  if (!hareketAzalt) tikirKutusu.style.rotate = `${(x * 4).toFixed(1)}deg`;
}
function nesneyeBas(ad) {
  if (KULUP.yakin) profiliKapat(false);
  const birak = KULUP.elde === ad && !bulmaca;
  KULUP.elde = birak ? null : ad;
  nesneleriGoster();
  bak(KULUP.elde);
  if (ad === 'soru' && !birak) guveyiUcur();
  if (bulmaca) { bulmacaSecimi(ad); return; }
  if (ad !== 'soru' || birak) TV.goster({ tur: 'yuz', ifade: birak ? 'mutlu' : NESNELER[ad].ifade });
  soyle(birak ? ILK_SOZ : NESNELER[ad].soz);
}
nesneDugmeleri.forEach((d) => {
  const ad = d.dataset.nesne;
  d.setAttribute('aria-pressed', 'false');
  d.addEventListener('pointerenter', () => bak(ad));
  d.addEventListener('focus', () => bak(ad));
  d.addEventListener('pointerleave', () => bak(KULUP.elde));
  d.addEventListener('blur', () => bak(KULUP.elde));
  d.addEventListener('click', () => nesneyeBas(ad));
});

// Sır: soru işaretli kutudan 1947'nin güvesi uçar
function guveyiUcur() {
  KULUP.guve = performance.now();
  sirBul('guve');
  if (!bulmaca) {
    TV.goster({ tur: 'yazi', metin: '1947', boy: 76, mono: true });
    setTimeout(() => { if (TV.durum.tur === 'yazi') TV.goster({ tur: 'yuz', ifade: 'saskin' }); }, 1600);
  }
  if (ucAcik()) return;
  const kutu = nesneDugmeleri.find((d) => d.dataset.nesne === 'soru').getBoundingClientRect();
  const sahne = guveResmi.parentElement.getBoundingClientRect();
  const x0 = kutu.left + kutu.width / 2 - sahne.left - 36, y0 = kutu.top - sahne.top - 50;
  guveResmi.hidden = false;
  gsap.killTweensOf(guveResmi);
  if (hareketAzalt) {
    gsap.set(guveResmi, { left: 0, top: 0, x: x0, y: y0 - 30, autoAlpha: 1 });
    setTimeout(() => { guveResmi.hidden = true; }, 1800);
    return;
  }
  gsap.timeline({ onComplete: () => { guveResmi.hidden = true; } })
    .set(guveResmi, { left: 0, top: 0, x: x0, y: y0, rotation: -10, autoAlpha: 1, scale: .6 })
    .to(guveResmi, { x: x0 - 30, y: y0 - 110, scale: 1, rotation: 8, duration: .6, ease: 'power2.out' })
    .to(guveResmi, { x: x0 + 30, y: y0 - 210, rotation: -6, duration: .5, ease: 'sine.inOut' })
    .to(guveResmi, { x: x0 + 170, y: y0 - 420, autoAlpha: 0, duration: .8, ease: 'power1.in' });
}

// "Rolünü bul": üç soru, üç nesne; en çok puanı alan rol (eşitlikte son seçimin en çok puan verdiği)
function bulmacayiBaslat() {
  bulmaca = { sira: 0, secimler: [] };
  if (KULUP.yakin) profiliKapat(false);
  KULUP.elde = null;
  nesneleriGoster();
  rolDugmesi.textContent = 'Vazgeç';
  rolUnut.hidden = true;
  soruyuSor();
  nesneDugmeleri[0].focus({ preventScroll: true });
}
function soruyuSor() {
  const soru = SORULAR[bulmaca.sira];
  TV.goster({ tur: 'soru', metin: soru });
  soyle(`${soru} Önündeki nesnelerden birine bas.`);
}
function bulmacaSecimi(ad) {
  bulmaca.secimler.push(ad);
  bulmaca.sira++;
  TV.goster({ tur: 'yuz', ifade: NESNELER[ad].ifade });
  if (bulmaca.sira < SORULAR.length) {
    setTimeout(() => { if (bulmaca) soruyuSor(); }, hareketAzalt ? 0 : 450);
    return;
  }
  const puan = {};
  bulmaca.secimler.forEach((s) => Object.entries(NESNELER[s].puan).forEach(([r, p]) => { puan[r] = (puan[r] || 0) + p; }));
  const enYuksek = Math.max(...Object.values(puan));
  const son = NESNELER[ad].puan;
  const rol = Object.keys(puan).filter((r) => puan[r] === enYuksek).sort((a, b) => (son[b] || 0) - (son[a] || 0))[0];
  bulmaca = null;
  kayitYaz('oyunGezegeni.rol', rol);
  rolGoster(true);
}
// Rol: düğmeler, kulübün çağrısı (rolüne uyan sıradaki gece), Katıl'daki selam ve rolün gecesini önce yakan nokta
function rolGoster(yeni = false) {
  const rol = ROLLER[kayitMetin('oyunGezegeni.rol')];
  DURUM.rolGecesi = rol ? rol.gece : -1;
  geceNoktalari.forEach((n, i) => n.classList.toggle('rol-isik', !!rol && i === rol.gece));
  rolDugmesi.textContent = rol ? 'Rolünü değiştir' : 'Rolünü bul';
  rolUnut.hidden = !rol;
  const uygun = rol && ETKINLIKLER.find((e) => e.tur === GECE_TURLERI[rol.gece] && etkinlikDurumu(e) !== 'gecti');
  const hedef = uygun || siradaki();
  kulupEkle.hidden = !hedef;
  if (hedef) kulupEkle.dataset.ics = hedef.id;
  kulupGece.hidden = !uygun;
  if (uygun) {
    const p = parca(uygun.bas);
    kulupGece.innerHTML = `<span class="isaret isaret--${uygun.tur}" aria-hidden="true"></span><span>Sana uyan gece: ${kacis(uygun.ad)}, <time datetime="${uygun.bas}">${p.g} ${AYLAR[p.a]}</time> (kesinleşmedi)</span>`;
  }
  katilYazi.textContent = rol ? `Masada bir ${rol.ad} eksikti. Bir oyun da sen getir.` : 'Bir oyun da sen getir.';
  if (yeni && rol) {
    // Tıkır son seçimi yere koyar ve yüzünü döner: rol ekranında okunur
    KULUP.elde = null;
    nesneleriGoster();
    bak(null);
    TV.goster({ tur: 'rol', metin: rol.ad });
    soyle(`Masada senin rolün: ${rol.ad}. ${rol.soz}`);
  }
}
rolDugmesi.addEventListener('click', () => {
  if (!bulmaca) { bulmacayiBaslat(); return; }
  bulmaca = null;
  rolGoster();
  TV.goster({ tur: 'yuz', ifade: 'mutlu' });
  soyle(ILK_SOZ);
});
rolUnut.addEventListener('click', () => {
  kayitSil('oyunGezegeni.rol');
  rolGoster();
  TV.goster({ tur: 'yuz', ifade: 'mutlu' });
  soyle('Rolün silindi; istediğin zaman yeniden bulabilirsin.');
  rolDugmesi.focus();
});

// Instagram düğmesi: Tıkır öne eğilir, ekranında kulübün hesabı görünür; yeniden basınca yüzüne döner
function profiliAc() {
  KULUP.yakin = true;
  KULUP.elde = null;
  nesneleriGoster();
  bak(null);
  instagramDugmesi.setAttribute('aria-pressed', 'true');
  tikirKutusu.classList.add('yakin');
  TV.goster({ tur: 'profil' });
  soyle(`Kulübün hesabı @${INSTAGRAM.kullanici}: kareler Tıkır'ın ekranında.`);
}
function profiliKapat(sozuDondur = true) {
  KULUP.yakin = false;
  instagramDugmesi.setAttribute('aria-pressed', 'false');
  tikirKutusu.classList.remove('yakin');
  TV.goster({ tur: 'yuz', ifade: 'mutlu' });
  if (sozuDondur) soyle(ILK_SOZ);
}
instagramDugmesi.addEventListener('click', () => (KULUP.yakin ? profiliKapat() : profiliAc()));
// Tıkır kulüpten ayrılınca elindekini yerine koyar
dinle('durak', (i) => {
  if (i === 1) return;
  if (KULUP.elde) { KULUP.elde = null; nesneleriGoster(); bak(null); }
  if (KULUP.yakin) profiliKapat(false);
});
rolGoster();

// Turnuva: ziyaretçinin oyun salonundaki en iyi puanları, Tıkır ve hamur böceklerin sabit puanlarıyla eşleşir.
// Üçünü de geçince kupa ışıldar, hamur konfeti patlar. Kupa her zaman tutulup kaldırılabilir; bırakınca kürsüye düşer.
const RAKIPLER = {
  bugAvi: { anahtar: 'oyunGezegeni.bugAvi.enIyi', hedef: 15 },
  istila: { anahtar: 'oyunGezegeni.istila.enIyi', hedef: 500 },
  ates: { anahtar: 'oyunGezegeni.ates.enIyi', hedef: 10 }
};
const TURNUVA = { kupaY: 0, konfeti: 0, sampiyon: false };
const turnuvaSahnesi = document.getElementById('gece-turnuva');
const turnuvaDurumu = document.getElementById('turnuva-durum');
const kupaDugmesi = turnuvaSahnesi.querySelector('.kupa');
const konfetiKutusu = turnuvaSahnesi.querySelector('.konfeti');
const KUPA_PX = 150;
let kupaHiz = 0, kupaTutma = null, kupaDonguVar = false;

function turnuvayiGuncelle(kutla = false) {
  let kazanilan = 0;
  turnuvaSahnesi.querySelectorAll('.eslesme').forEach((satir) => {
    const r = RAKIPLER[satir.dataset.oyun];
    const kazandi = kayitOku(r.anahtar) >= r.hedef;
    satir.classList.toggle('eslesme--kazandi', kazandi);
    if (kazandi) kazanilan++;
  });
  TURNUVA.sampiyon = kazanilan === 3;
  kupaDugmesi.classList.toggle('parlak', TURNUVA.sampiyon);
  if (kutla && TURNUVA.sampiyon && !kayitOku('oyunGezegeni.sampiyon')) {
    kayitYaz('oyunGezegeni.sampiyon', 1);
    turnuvaDurumu.textContent = 'Üç eşleşmeyi de kazandın: kupa senin.';
    TV.goster({ tur: 'yuz', ifade: 'gururlu' });
    konfetiPatlat();
  }
}
function konfetiPatlat() {
  TURNUVA.konfeti = performance.now();
  if (ucAcik()) return;
  konfetiKutusu.innerHTML = '<i></i>'.repeat(32);
  const parcalar = [...konfetiKutusu.children];
  if (hareketAzalt) {
    parcalar.forEach((p) => gsap.set(p, { x: gsap.utils.random(-180, 180), y: gsap.utils.random(-170, 150), rotation: gsap.utils.random(0, 360) }));
    return;
  }
  parcalar.forEach((p) => {
    gsap.timeline()
      .fromTo(p, { x: 0, y: 0, rotation: 0, autoAlpha: 1 }, { x: gsap.utils.random(-240, 240), y: gsap.utils.random(-280, -90), rotation: gsap.utils.random(-300, 300), duration: .55, ease: 'power3.out' })
      .to(p, { y: `+=${gsap.utils.random(300, 460)}`, rotation: `+=${gsap.utils.random(-200, 200)}`, autoAlpha: 0, duration: 1.4, ease: 'power1.in' });
  });
}
function kupaCiz() {
  if (!ucAcik()) kupaDugmesi.style.translate = `0 ${(-TURNUVA.kupaY * KUPA_PX).toFixed(1)}px`;
}
// Kupanın tek eksenli fiziği: tutulmuyorsa yerçekimiyle düşer, kürsüde iki kez seker
function kupaDongusu() {
  if (kupaDonguVar) return;
  kupaDonguVar = true;
  let onceki = performance.now();
  const adim = (t) => {
    const dt = Math.min(.033, (t - onceki) / 1000);
    onceki = t;
    if (!kupaTutma) {
      kupaHiz -= 9.8 * dt;
      TURNUVA.kupaY += kupaHiz * dt;
      if (TURNUVA.kupaY <= 0) {
        TURNUVA.kupaY = 0;
        kupaHiz = -kupaHiz * .35;
        if (kupaHiz < .6) kupaHiz = 0; else Ses.cal(260, .05, 'triangle', .03);
      }
    }
    kupaCiz();
    if (kupaTutma || TURNUVA.kupaY > 0 || kupaHiz > 0) requestAnimationFrame(adim);
    else kupaDonguVar = false;
  };
  requestAnimationFrame(adim);
}
// Klavye ya da kısa dokunuş: kupa kalkar, 700 ms havada kalır, sonra düşer
function kupaKaldir() {
  turnuvaDurumu.textContent = TURNUVA.sampiyon ? 'Kupa senin; havaya kaldırdın.' : 'Kupayı kaldırdın; bırakınca kürsüye düşer.';
  if (hareketAzalt) {
    TURNUVA.kupaY = 1;
    kupaCiz();
    setTimeout(() => { TURNUVA.kupaY = 0; kupaCiz(); }, 700);
    return;
  }
  kupaTutma = { klavye: true };
  kupaHiz = 0;
  kupaDongusu();
  gsap.to(TURNUVA, {
    kupaY: 1, duration: .3, ease: 'power2.out',
    onComplete: () => setTimeout(() => { if (kupaTutma && kupaTutma.klavye) kupaTutma = null; }, 700)
  });
}
kupaDugmesi.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  kupaDugmesi.setPointerCapture(e.pointerId);
  gsap.killTweensOf(TURNUVA);
  kupaTutma = { y: e.clientY, k: TURNUVA.kupaY, hareket: 0 };
  kupaHiz = 0;
  if (!hareketAzalt) kupaDongusu();
});
kupaDugmesi.addEventListener('pointermove', (e) => {
  if (!kupaTutma || kupaTutma.y === undefined) return;
  const dy = kupaTutma.y - e.clientY;
  kupaTutma.hareket = Math.max(kupaTutma.hareket, Math.abs(dy));
  TURNUVA.kupaY = sinirla(kupaTutma.k + dy / KUPA_PX, 0, 1.3);
  if (hareketAzalt) kupaCiz();
});
const kupaBirak = () => {
  if (!kupaTutma || kupaTutma.y === undefined) return;
  const tik = kupaTutma.hareket < 5;
  kupaTutma = null;
  if (tik) { kupaKaldir(); return; }
  if (hareketAzalt) { TURNUVA.kupaY = 0; kupaCiz(); }
};
kupaDugmesi.addEventListener('pointerup', kupaBirak);
kupaDugmesi.addEventListener('pointercancel', kupaBirak);
kupaDugmesi.addEventListener('click', (e) => { if (e.detail === 0) kupaKaldir(); });
dinle('durak', (i) => { if (i === 2) turnuvayiGuncelle(true); });
dinle('gece', (i) => { if (i === 0 && geceler.classList.contains('sabit') && DURUM.durak === 2) turnuvayiGuncelle(true); });
turnuvayiGuncelle();

// Oyuna git: turnuva ve game jam'deki düğmeler oyun salonundaki makineyi seçer, oraya götürür, odağı "Başla"ya verir
document.addEventListener('click', (e) => {
  const d = e.target.closest('[data-makine]');
  if (!d) return;
  const i = Number(d.dataset.makine);
  makineyeGit(i);
  kaydir(durakYeri(salon));
  makineler[i].querySelector('.oyun-basla').focus({ preventScroll: true });
});

// Masa oyunu gecesi: zarı tut, fırlat; piyon masanın çevresindeki sekiz karede ilerler, kart karesine gelince o kart çevrilir.
// Kartlar takvimdeki masa oyunu geceleridir: üzerine gelince kalkar, basınca (Enter, boşluk) çevrilir, "Hepsini aç" hepsini çevirir.
const MASA = { zar: { x: 0, y: .2, vx: 0, vy: 0, h: 0, vh: 0, deger: 5, yuz: 5, yol: 0, aci: 0, yon: 1, donuyor: false, tutuldu: false }, piyon: 0, piyonOnceki: 0, piyonZamani: 0 };
const MASA_KARESI = 8;
const KART_KARELERI = { 2: 0, 5: 1, 7: 2 };
const ZAR_NOKTALARI = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const masaSahnesi = document.getElementById('gece-masa');
const masaOgesi = masaSahnesi.querySelector('.masa');
const piyonOgesi = masaSahnesi.querySelector('.masa__piyon');
const zarDugmesi = masaSahnesi.querySelector('.zar');
const zarYuzu = zarDugmesi.querySelector('.zar__yuz');
const kartListesi = masaSahnesi.querySelector('.kartlar');
const hepsiDugmesi = masaSahnesi.querySelector('.kartlar__hepsi');
const masaDurumu = document.getElementById('masa-durum');
const kareAcisi = (i) => Math.PI / 2 - i * (Math.PI * 2 / MASA_KARESI);
let masaMesgul = false, masaDonguVar = false, zarIzleri = [];

const masaGeceleri = ETKINLIKLER.filter((e) => e.tur === 'masa');
kartListesi.innerHTML = masaGeceleri.map((e, i) => {
  const p = parca(e.bas);
  return `<li class="kart"><div class="kart__ic">
    <button class="kart__sirt" type="button" aria-label="${i + 1}. kartı çevir"></button>
    <div class="kart__yuz" tabindex="-1" inert>
      <b>${kacis(e.ad)}</b>
      <time datetime="${e.bas}">${p.g} ${AYLAR[p.a]}</time>
      <span>Kesinleşmedi</span>
      <button class="secim" type="button" data-git="${e.id}">Takvimde gör</button>
    </div></div></li>`;
}).join('');
const kartlar = [...kartListesi.children];
function kartiCevir(kart, acik) {
  kart.classList.toggle('acik', acik);
  kart.querySelector('.kart__sirt').inert = acik;
  kart.querySelector('.kart__yuz').inert = !acik;
  hepsiDugmesi.textContent = kartlar.every((k) => k.classList.contains('acik')) ? 'Hepsini kapat' : 'Hepsini aç';
}
kartListesi.addEventListener('click', (e) => {
  const sirt = e.target.closest('.kart__sirt');
  if (!sirt) return;
  const kart = sirt.closest('.kart');
  kartiCevir(kart, true);
  kart.querySelector('.kart__yuz').focus({ preventScroll: true });
});
hepsiDugmesi.addEventListener('click', () => {
  const ac = kartlar.some((k) => !k.classList.contains('acik'));
  kartlar.forEach((k) => kartiCevir(k, ac));
});

// Masanın sekiz karesi (2.5B); 3B'de aynı açılarla masanın kenarında durur
masaOgesi.insertAdjacentHTML('afterbegin', Array.from({ length: MASA_KARESI }, (_, i) => {
  const a = kareAcisi(i);
  return `<span class="masa__alan${KART_KARELERI[i] !== undefined ? ' masa__alan--kart' : ''}" style="left:${(50 + Math.cos(a) * 40).toFixed(1)}%;top:${(50 + Math.sin(a) * 38).toFixed(1)}%"></span>`;
}).join(''));
zarYuzu.innerHTML = '<i></i>'.repeat(9);
function piyonCiz() {
  const a = kareAcisi(MASA.piyon);
  piyonOgesi.style.left = `${(50 + Math.cos(a) * 40).toFixed(1)}%`;
  piyonOgesi.style.top = `${(50 + Math.sin(a) * 38).toFixed(1)}%`;
}
function zarCiz() {
  const z = MASA.zar;
  if (!ucAcik()) {
    zarDugmesi.style.translate = `${(z.x * masaOgesi.offsetWidth * .4).toFixed(1)}px ${(z.y * masaOgesi.offsetHeight * .38 - z.h * 70).toFixed(1)}px`;
    zarDugmesi.style.rotate = `${z.aci.toFixed(1)}deg`;
  }
  if (zarYuzu.dataset.deger !== String(z.yuz)) {
    zarYuzu.dataset.deger = z.yuz;
    [...zarYuzu.children].forEach((n, i) => n.classList.toggle('var', ZAR_NOKTALARI[z.yuz].includes(i)));
  }
}
// Zarın fiziği masanın birim dairesinde: sürtünme, zıplama, kenardan sekme; yuvarlandıkça görünen yüz değişir
function zarAdimi(dt) {
  const z = MASA.zar;
  if (z.tutuldu || !z.donuyor) return;
  z.x += z.vx * dt;
  z.y += z.vy * dt;
  z.vh -= 14 * dt;
  z.h += z.vh * dt;
  if (z.h <= 0) { z.h = 0; z.vh = z.vh < -1.2 ? -z.vh * .38 : 0; }
  const hiz = Math.hypot(z.vx, z.vy);
  if (hiz > 0 && z.h === 0) {
    const yeni = Math.max(0, hiz - 2.2 * dt);
    z.vx *= yeni / hiz;
    z.vy *= yeni / hiz;
  }
  const d = Math.hypot(z.x, z.y), R = .84;
  if (d > R) {
    const nx = z.x / d, ny = z.y / d;
    z.x = nx * R;
    z.y = ny * R;
    const vn = z.vx * nx + z.vy * ny;
    if (vn > 0) { z.vx -= 1.7 * vn * nx; z.vy -= 1.7 * vn * ny; Ses.cal(220, .05, 'triangle', .03); }
  }
  z.aci += hiz * dt * 260 * z.yon;
  z.yol += hiz * dt;
  if (z.yol > .2) { z.yol = 0; z.yuz = 1 + ((Math.random() * 6) | 0); }
  if (hiz < .04 && z.h === 0 && z.vh === 0) {
    z.vx = z.vy = 0;
    z.donuyor = false;
    z.yuz = z.deger;
    zarDurdu();
  }
}
function masaDongusu() {
  if (masaDonguVar) return;
  masaDonguVar = true;
  let onceki = performance.now();
  const adim = (t) => {
    const dt = Math.min(.033, (t - onceki) / 1000);
    onceki = t;
    zarAdimi(dt);
    zarCiz();
    if (MASA.zar.donuyor || MASA.zar.tutuldu) requestAnimationFrame(adim);
    else masaDonguVar = false;
  };
  requestAnimationFrame(adim);
}
function zarAt(vx, vy) {
  const z = MASA.zar;
  let hiz = Math.hypot(vx, vy);
  if (hiz < .8) {
    const a = Math.random() * Math.PI * 2;
    hiz = 2.4 + Math.random() * 1.2;
    vx = Math.cos(a) * hiz;
    vy = Math.sin(a) * hiz;
  } else if (hiz > 4.5) { vx *= 4.5 / hiz; vy *= 4.5 / hiz; }
  Object.assign(z, { vx, vy, vh: 2.6, h: Math.max(z.h, .05), deger: 1 + ((Math.random() * 6) | 0), yon: Math.random() < .5 ? -1 : 1, donuyor: true, tutuldu: false });
  masaMesgul = true;
  masaDurumu.textContent = '';
  Ses.cal(330, .06, 'square', .03);
  if (hareketAzalt) {
    Object.assign(z, { x: sinirla(z.x + vx * .15, -.6, .6), y: sinirla(z.y + vy * .15, -.6, .6), h: 0, vh: 0, vx: 0, vy: 0, donuyor: false, yuz: z.deger });
    zarCiz();
    zarDurdu();
    return;
  }
  masaDongusu();
}
// Zar durunca piyon o kadar kare ilerler; her adımda küçük bir sıçrama
function zarDurdu() {
  const adim = MASA.zar.deger;
  if (hareketAzalt) {
    MASA.piyonOnceki = MASA.piyon;
    MASA.piyon = (MASA.piyon + adim) % MASA_KARESI;
    MASA.piyonZamani = 0;
    piyonCiz();
    piyonVardi(adim);
    return;
  }
  let kalan = adim;
  const yuru = () => {
    MASA.piyonOnceki = MASA.piyon;
    MASA.piyon = (MASA.piyon + 1) % MASA_KARESI;
    MASA.piyonZamani = performance.now();
    piyonCiz();
    Ses.cal(600 + (adim - kalan) * 40, .04, 'square', .02);
    if (--kalan > 0) setTimeout(yuru, 250);
    else setTimeout(() => piyonVardi(adim), 300);
  };
  setTimeout(yuru, 200);
}
function piyonVardi(adim) {
  masaMesgul = false;
  const kart = KART_KARELERI[MASA.piyon];
  if (kart !== undefined && kartlar[kart]) {
    kartiCevir(kartlar[kart], true);
    masaDurumu.textContent = `Zar: ${adim}. Piyon kart karesinde; açılan kart: ${masaGeceleri[kart].ad}.`;
  } else masaDurumu.textContent = `Zar: ${adim}. Piyon ${adim} kare ilerledi.`;
}
// Zarı tutup sürükleyince masada gezer; bırakınca son hareketin hızıyla fırlar. Kısa dokunuş ve klavye rastgele atar.
function masaNoktasi(e) {
  if (UC) { const p = UC.masaNoktasi(e.clientX, e.clientY); if (p) return p; }
  const r = masaOgesi.getBoundingClientRect();
  return { x: (e.clientX - (r.left + r.width / 2)) / (r.width * .4), y: (e.clientY - (r.top + r.height / 2)) / (r.height * .38) };
}
zarDugmesi.addEventListener('pointerdown', (e) => {
  if (masaMesgul) return;
  e.preventDefault();
  zarDugmesi.setPointerCapture(e.pointerId);
  Object.assign(MASA.zar, { tutuldu: true, donuyor: false, h: .3, vh: 0 });
  zarIzleri = [{ t: e.timeStamp, ...masaNoktasi(e) }];
  zarIzleri[0].x = MASA.zar.x;
  zarIzleri[0].y = MASA.zar.y;
  masaDongusu();
});
zarDugmesi.addEventListener('pointermove', (e) => {
  const z = MASA.zar;
  if (!z.tutuldu) return;
  const p = masaNoktasi(e);
  const d = Math.hypot(p.x, p.y);
  if (d > .84) { p.x *= .84 / d; p.y *= .84 / d; }
  z.x = p.x;
  z.y = p.y;
  zarIzleri.push({ t: e.timeStamp, x: p.x, y: p.y });
  if (zarIzleri.length > 6) zarIzleri.shift();
});
const zarBirak = () => {
  const z = MASA.zar;
  if (!z.tutuldu) return;
  z.tutuldu = false;
  const ilk = zarIzleri[0], son = zarIzleri[zarIzleri.length - 1];
  const sure = Math.max(16, son.t - ilk.t) / 1000;
  zarAt((son.x - ilk.x) / sure, (son.y - ilk.y) / sure);
};
zarDugmesi.addEventListener('pointerup', zarBirak);
zarDugmesi.addEventListener('pointercancel', zarBirak);
zarDugmesi.addEventListener('click', (e) => { if (e.detail === 0 && !masaMesgul) zarAt(0, 0); });
piyonCiz();
zarCiz();

// Game jam: monitörde bu sitenin gerçek oyun kodu (Ateşböceği'nin güncelleme döngüsü) kayar. Derle'ye basınca küçük Tıkır'lar
// ateşböceğini parça parça kurar; sekiz saniye monitörde oynanır, sonra "Oyna" oyun salonundaki asıl makineye götürür.
const JAM = { asama: 'kod', t0: 0, basildi: 0 };
const jamSahnesi = document.getElementById('gece-jam');
const jamTuvali = jamSahnesi.querySelector('.jam__tuval');
const jamKalem = jamTuvali.getContext('2d');
const jamEkran = jamSahnesi.querySelector('.jam__ekran');
const jamEkranAdi = jamSahnesi.querySelector('.jam__ekran-ad');
const derleDugmesi = jamSahnesi.querySelector('.derle');
const jamOyna = jamSahnesi.querySelector('.jam__oyna');
const jamParcalari = [...jamSahnesi.querySelectorAll('.jam__parca')];
const jamBotlari = [...jamSahnesi.querySelectorAll('.jam__bot')];
const jamDurumu = document.getElementById('jam-durum');
const JW = jamTuvali.width, JH = jamTuvali.height, SATIR = 21;
const MINI = { y: 0, vy: 0, engeller: [], sayac: 0, sure: 0, carpma: 0 };
let kodKayma = 0, jamRaf = 0, jamGorunur = false, jamOnceki = 0;

// Kod, Ateşböceği oyununun kendi kaynağından alınır: atesKur içindeki guncelle işlevi, yorumlarıyla birlikte
const KOD = (() => {
  const metin = atesKur.toString();
  const bas = metin.indexOf('function guncelle(s, dt)');
  if (bas < 0) return [];
  let derinlik = 0, son = bas;
  for (let i = metin.indexOf('{', bas); i < metin.length; i++) {
    if (metin[i] === '{') derinlik++;
    else if (metin[i] === '}' && --derinlik === 0) { son = i + 1; break; }
  }
  const satirlar = metin.slice(bas, son).split('\n');
  const girinti = Math.min(...satirlar.slice(1).filter((s) => s.trim()).map((s) => s.length - s.trimStart().length));
  return satirlar.map((s, i) => (i ? s.slice(girinti) : s));
})();
// Sözdizimi renkleri paletten: anahtar sözcük mavi, sayı sarı, çağrılan işlev kırmızı, yorum soluk
const KOD_PARCALARI = KOD.map((satir) => [...satir.matchAll(/(\/\/.*$)|\b(function|const|let|if|else|return|for|of)\b|(\.?\b\d+(?:\.\d+)?)|([A-Za-z_$][\w$]*)(?=\()|([A-Za-z_$][\w$]*|\s+|[^\w\s$])/g)]
  .map((m) => [m[0], m[1] ? saydam(RENK.yazi, .45) : m[2] ? RENK.mavi : m[3] ? RENK.sari : m[4] ? RENK.kirmizi : RENK.yazi]));

// Kodun bütün satırları bir kez ayrı bir tuvale yazılır; monitöre her seferinde yalnızca kayan dilimi kopyalanır.
// Space Mono henüz yüklenmemişse yedek yazı tipiyle yazılan kopya, yazı tipi gelince bir kez yenilenir
const KOD_YAZI = '400 15px "Space Mono", monospace';
const kodYazisiHazir = () => document.fonts.check(KOD_YAZI, 'aığ');
let kodOnbellek = null;
function kodOnbellegi() {
  const c = document.createElement('canvas');
  c.width = JW;
  c.height = (KOD_PARCALARI.length + 3) * SATIR;
  c.tam = kodYazisiHazir();
  const k = c.getContext('2d');
  k.font = KOD_YAZI;
  k.textBaseline = 'top';
  const harf = k.measureText('M').width;
  KOD_PARCALARI.forEach((parcalar, i) => {
    const y = 14 + i * SATIR;
    k.fillStyle = saydam(RENK.yazi, .35);
    k.fillText(String(i + 1).padStart(2, ' '), 10, y);
    let x = 46;
    parcalar.forEach(([p, renk]) => { k.fillStyle = renk; k.fillText(p, x, y); x += p.length * harf; });
  });
  return c;
}
function kodCiz(vurgu = -1) {
  const k = jamKalem;
  k.fillStyle = RENK.zemin;
  k.fillRect(0, 0, JW, JH);
  if (!KOD_PARCALARI.length) return;
  if (!kodOnbellek || (!kodOnbellek.tam && kodYazisiHazir())) kodOnbellek = kodOnbellegi();
  const toplam = kodOnbellek.height;
  const kayma = Math.round(kodKayma) % toplam;
  if (vurgu >= 0) {
    k.fillStyle = saydam(RENK.sari, .22);
    for (const tekrar of [0, toplam]) k.fillRect(0, 11 + vurgu * SATIR - kayma + tekrar, JW, SATIR);
  }
  k.drawImage(kodOnbellek, 0, -kayma);
  k.drawImage(kodOnbellek, 0, toplam - kayma);
}
// Kod saniyede 16 piksel kayar: tuval (ve 3B'deki dokusu) yalnızca kayma bir piksel ilerleyince yenilenir
let jamSon = '';
function jamDongusu(t) {
  const dt = Math.min(.05, (t - jamOnceki) / 1000);
  jamOnceki = t;
  if (JAM.asama === 'kod') {
    if (!hareketAzalt) kodKayma += 16 * dt;
    const anahtar = `kod${Math.round(kodKayma)}`;
    if (anahtar !== jamSon) { jamSon = anahtar; kodCiz(); bildir('jam'); }
  } else {
    jamSon = '';
    if (JAM.asama === 'derleniyor') {
      kodKayma += 260 * dt;
      kodCiz(Math.floor((t - JAM.t0) / 80) % Math.max(1, KOD_PARCALARI.length));
    } else if (JAM.asama === 'oyun') miniOyun(dt);
    bildir('jam');
  }
  const etkin = jamGorunur && (!geceler.classList.contains('sabit') || DURUM.gece === 2);
  if (etkin && !(hareketAzalt && JAM.asama === 'kod') && JAM.asama !== 'hazir') jamRaf = requestAnimationFrame(jamDongusu);
  else jamRaf = 0;
}
function jamBaslat() {
  if (jamRaf) return;
  jamOnceki = performance.now();
  jamRaf = requestAnimationFrame(jamDongusu);
}
new IntersectionObserver(([g]) => { jamGorunur = g.isIntersecting; if (jamGorunur) jamBaslat(); }).observe(jamSahnesi);
dinle('gece', (i) => { if (i === 2) jamBaslat(); });

// Parçalar tezgâhta dağınık durur; Derle'de sırayla yerine gider (2.5B)
const PARCA_DAGINIK = [[-150, 4], [-72, 12], [74, 12], [150, 4]];
const parcalariDagit = () => jamParcalari.forEach((p, i) => gsap.set(p, { x: PARCA_DAGINIK[i][0] * Math.min(1, window.innerWidth / 900), y: PARCA_DAGINIK[i][1] }));
parcalariDagit();
derleDugmesi.addEventListener('click', () => {
  if (JAM.asama === 'derleniyor' || JAM.asama === 'oyun') return;
  JAM.asama = 'derleniyor';
  JAM.t0 = JAM.basildi = performance.now();
  derleDugmesi.setAttribute('aria-disabled', 'true');
  jamOyna.hidden = true;
  jamDurumu.textContent = "Derleniyor: küçük Tıkır'lar ateşböceğini parça parça kuruyor.";
  Ses.cal(180, .12, 'square', .04, 120);
  resimleriYukle();
  if (hareketAzalt) gsap.set(jamParcalari, { x: 0, y: 0 });
  else {
    parcalariDagit();
    gsap.to(jamParcalari, { x: 0, y: 0, duration: .55, stagger: .45, ease: 'back.out(1.6)' });
    gsap.fromTo(jamBotlari, { y: 0 }, { y: -12, duration: .18, yoyo: true, repeat: 11, stagger: .08, ease: 'power1.out' });
  }
  setTimeout(miniOyunuBaslat, hareketAzalt ? 300 : 2400);
  jamBaslat();
});
function miniOyunuBaslat() {
  JAM.asama = 'oyun';
  JAM.t0 = performance.now();
  Object.assign(MINI, { y: JH * .45, vy: 0, engeller: [], sayac: .6, sure: 8, carpma: 0 });
  jamEkran.setAttribute('aria-disabled', 'false');
  jamEkranAdi.textContent = 'Monitör: ateşböceği kanat çırpsın';
  jamDurumu.textContent = 'Ateşböceği monitörde: kanat çırpmak için monitöre bas ya da boşluk tuşuna dokun.';
  // Ziyaretçi hâlâ bu sahnedeyse odak monitöre geçer (boşluk tuşu kanat çırpsın); başka yere gittiyse odak yerinde kalır
  if (jamSahnesi.contains(document.activeElement)) jamEkran.focus({ preventScroll: true });
  jamBaslat();
}
// Sekiz saniyelik küçük uçuş: çarpınca ceza yok, ateşböceği seker ve ekran bir an kırmızı yanar
function miniOyun(dt) {
  const m = MINI, ax = JW * .28;
  m.sure -= dt;
  m.vy += JH * 2.2 * dt;
  m.y += m.vy * dt;
  if (m.y > JH - 22) { m.y = JH - 22; m.vy = -JH * .5; }
  if (m.y < 22) { m.y = 22; m.vy = 0; }
  m.sayac -= dt;
  if (m.sayac <= 0) {
    m.sayac = 1.3;
    const bosluk = JH * .42, merkez = 40 + bosluk / 2 + Math.random() * (JH - bosluk - 80);
    m.engeller.push({ x: JW + 20, ust: merkez - bosluk / 2, alt: merkez + bosluk / 2, renk: ['kirmizi', 'mavi', 'sari'][(Math.random() * 3) | 0] });
  }
  m.engeller.forEach((e) => {
    e.x -= JW * .32 * dt;
    if (!m.carpma && Math.abs(e.x + 14 - ax) < 24 && (m.y < e.ust + 8 || m.y > e.alt - 8)) {
      m.carpma = .3;
      m.vy = m.y < e.ust + 8 ? JH * .4 : -JH * .6;
      Ses.cal(120, .1, 'sawtooth', .03);
    }
  });
  m.engeller = m.engeller.filter((e) => e.x > -40);
  m.carpma = Math.max(0, m.carpma - dt);
  const k = jamKalem;
  k.fillStyle = RENK.zemin;
  k.fillRect(0, 0, JW, JH);
  if (m.carpma) { k.fillStyle = saydam(RENK.kirmizi, m.carpma); k.fillRect(0, 0, JW, JH); }
  m.engeller.forEach((e) => {
    k.fillStyle = RENK[e.renk];
    k.fillRect(e.x, 0, 28, e.ust);
    k.fillStyle = RENK.yazi;
    k.fillRect(e.x, e.alt, 28, JH - e.alt);
  });
  k.fillStyle = saydam(RENK.sari, .3);
  k.beginPath(); k.arc(ax - 10, m.y + 4, 30, 0, Math.PI * 2); k.fill();
  if (hazir(RESIM.atesbocegi)) {
    k.save(); k.translate(ax, m.y); k.rotate(sinirla(m.vy / (JH * 1.6), -.45, .7)); resimCiz(k, RESIM.atesbocegi, 56); k.restore();
  } else { k.fillStyle = RENK.sari; k.beginPath(); k.arc(ax, m.y, 14, 0, Math.PI * 2); k.fill(); }
  k.fillStyle = RENK.sari;
  k.fillRect(0, 0, JW * Math.max(0, m.sure / 8), 4);
  if (m.sure <= 0) jamHazir();
}
function jamKanat() {
  if (JAM.asama !== 'oyun') return;
  MINI.vy = -JH * .62;
  Ses.cal(520, .06, 'triangle', .03, 240);
}
jamEkran.addEventListener('pointerdown', (e) => { if (JAM.asama === 'oyun') { e.preventDefault(); jamKanat(); } });
jamEkran.addEventListener('keydown', (e) => {
  if (JAM.asama === 'oyun' && [' ', 'Enter', 'ArrowUp'].includes(e.key)) { e.preventDefault(); jamKanat(); }
});
function jamHazir() {
  JAM.asama = 'hazir';
  JAM.t0 = performance.now();
  jamEkran.setAttribute('aria-disabled', 'true');
  jamEkranAdi.textContent = 'Monitör: Ateşböceği derlendi';
  derleDugmesi.setAttribute('aria-disabled', 'false');
  jamOyna.hidden = false;
  jamDurumu.textContent = 'Ateşböceği derlendi; asıl oyun salonda seni bekliyor.';
  if (document.activeElement === jamEkran) jamOyna.focus({ preventScroll: true });
  const k = jamKalem;
  k.fillStyle = RENK.zemin;
  k.fillRect(0, 0, JW, JH);
  if (hazir(RESIM.atesbocegi)) { k.save(); k.translate(JW / 2, JH * .42); resimCiz(k, RESIM.atesbocegi, 150); k.restore(); }
  k.fillStyle = RENK.yazi;
  k.textAlign = 'center';
  k.font = '800 32px "Bricolage Grotesque", sans-serif';
  k.fillText('Ateşböceği hazır', JW / 2, JH * .8);
  k.textAlign = 'left';
  bildir('jam');
}
jamEkran.setAttribute('aria-disabled', 'true');
kodCiz();
document.fonts.ready.then(() => { if (JAM.asama === 'kod') { kodCiz(); bildir('jam'); } });

// Sırlar: dört küçük sürpriz (kutudaki güve, gizli kod, Tıkır'ın turu, isabetli harf). Bulununca tarayıcıda saklanır,
// haritada ilgili durağın yanında küçük bir işaret olur; sayı, rozet ya da yüzde yok.
function sirBul(ad) {
  if (!listeyeEkle('oyunGezegeni.sirlar', ad)) return false;
  bildir('sir', ad);
  return true;
}
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiSira = 0;
document.addEventListener('keydown', (e) => {
  if (e.target.closest && e.target.closest('.ekran__alan, .dunya')) return;
  const tus = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  konamiSira = tus === KONAMI[konamiSira] ? konamiSira + 1 : tus === KONAMI[0] ? 1 : 0;
  if (konamiSira < KONAMI.length) return;
  konamiSira = 0;
  sirBul('konami');
  DURUM.konami = performance.now();
  tikirDesin('Yukarı, yukarı, aşağı, aşağı: gizli kod çalıştı.');
  TV.goster({ tur: 'yuz', ifade: 'sersem' });
  setTimeout(() => { if (TV.durum.tur === 'yuz') TV.goster({ tur: 'yuz', ifade: 'gururlu' }); }, 1400);
  if (!UC && !hareketAzalt) gsap.fromTo('.kulup__tikir, .tikir img', { rotation: 0 }, { rotation: 360, duration: .9, ease: 'back.inOut(1.4)' });
});

// Boşta kalınca Tıkır uyuklar (ekranında uykulu yüz); ilk dokunuşta, tuşta ya da kaydırmada uyanır
let bostaSayaci = 0, sonUyanma = 0;
function uyandir() {
  const simdi = performance.now();
  if (simdi - sonUyanma < 400) return;
  sonUyanma = simdi;
  if (TV.durum.tur === 'yuz' && TV.durum.ifade === 'uykulu') TV.goster({ tur: 'yuz', ifade: 'mutlu' });
  clearTimeout(bostaSayaci);
  bostaSayaci = setTimeout(() => { if (TV.durum.tur === 'yuz') TV.goster({ tur: 'yuz', ifade: 'uykulu' }); }, 25000);
}
['pointermove', 'pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((t) => window.addEventListener(t, uyandir, { passive: true }));
uyandir();

// İmleç: ince işaretçili cihazlarda nesneler imlece doğru hafifçe eğilir; 3B dünya da aynı değeri okur (hareket azaltmada yok)
const IMLEC = { x: 0, y: 0 };
if (!hareketAzalt && window.matchMedia('(pointer: fine)').matches) {
  let egimKaresi = 0, sonOlay = null;
  window.addEventListener('pointermove', (e) => {
    IMLEC.x = e.clientX / window.innerWidth * 2 - 1;
    IMLEC.y = e.clientY / window.innerHeight * 2 - 1;
    sonOlay = e;
    if (ucAcik() || egimKaresi || DURUM.durak !== 1) return;
    egimKaresi = requestAnimationFrame(() => {
      egimKaresi = 0;
      nesneDugmeleri.forEach((d) => {
        const r = d.getBoundingClientRect();
        d.firstElementChild.style.rotate = `${sinirla((sonOlay.clientX - (r.left + r.width / 2)) / 40, -10, 10).toFixed(1)}deg`;
      });
    });
  }, { passive: true });
}

// 3B gezegen tahtası (three.js 0.187): filmden sonra bölümlerin arkasındaki sabit tuvalde, oyun hamurundan bir oyun tahtası.
// Kaydırma kamerayı yol boyunca durak durak taşır, Tıkır piyon olup yürür; ışık durakla değişir, sonda şafak söker.
// Hareket azaltmada, WebGL 2 yoksa ya da cihaz zayıfsa kurulmaz; kare hızı düşük kalırsa ya da bağlam kaybolursa kaldırılır.
// Her durumda aynı içerik ve aynı eylemler 2.5B sürümde (HTML, CSS, görseller) çalışır.
let ucKaldir = null;
function ucKademesi() {
  if (hareketAzalt) return null;
  if ((navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2)) return null;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return null;
    const birak = gl.getExtension('WEBGL_lose_context');
    if (birak) birak.loseContext();
  } catch { return null; }
  return window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768 ? 'orta' : 'yuksek';
}
const UC_KADEME = ucKademesi();
if (UC_KADEME) {
  // Film kullanılabilir olduktan sonra yüklenir: sayfa yüklenip tarayıcı boşa çıkınca ya da film yarıyı geçince
  let istendi = false;
  const yukle = () => {
    if (istendi) return;
    istendi = true;
    ucKur(UC_KADEME).catch(() => { if (ucKaldir) ucKaldir(); });
  };
  const bosta = () => ('requestIdleCallback' in window ? requestIdleCallback(yukle, { timeout: 3000 }) : setTimeout(yukle, 1200));
  if (document.readyState === 'complete') bosta(); else window.addEventListener('load', bosta, { once: true });
  ScrollTrigger.create({ trigger: acilis, start: 'top top', end: 'bottom bottom', onUpdate: (s) => { if (s.progress > .5) yukle(); } });
}

async function ucKur(kademe) {
  const [THREE, { RoundedBoxGeometry }, { mergeGeometries }] = await Promise.all([
    import('three'),
    import('three/addons/geometries/RoundedBoxGeometry.js'),
    import('three/addons/utils/BufferGeometryUtils.js')
  ]);
  const yuksek = kademe === 'yuksek';
  // Taban: tarayıcının bu cihazda 3B olmadan verdiği kare süresi. Bazı ekranlar ve pil tasarrufu kare hızını kendiliğinden
  // 30–40'a sınırlar; 3B'nin yavaş olup olmadığı bu tabana göre ölçülür. Ortanca alınır (yükleme sırasındaki birkaç uzun kare
  // tabanı şişirmesin) ve en çok 34 ms sayılır (taban ne olursa olsun 3B'den saniyede 20 kareden fazlası beklenir)
  const tabanKare = await new Promise((r) => {
    const araliklar = [];
    let onceki = 0;
    const f = (t) => {
      if (onceki) araliklar.push(t - onceki);
      onceki = t;
      if (araliklar.length < 30) requestAnimationFrame(f);
      else r(Math.min(araliklar.sort((a, b) => a - b)[15], 34));
    };
    requestAnimationFrame(f);
  });
  const tuval3 = document.querySelector('.dunya3b');
  const renderer = new THREE.WebGLRenderer({ canvas: tuval3, antialias: yuksek, powerPreference: 'high-performance' });
  let oran = Math.min(window.devicePixelRatio || 1, yuksek ? 2 : 1.5);
  renderer.setPixelRatio(oran);
  renderer.shadowMap.enabled = yuksek;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const sahne = new THREE.Scene();
  const kamera = new THREE.PerspectiveCamera(38, 1, .1, 160);
  const yumusak = THREE.MathUtils.smoothstep;
  const aciFarki = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
  const Y = new THREE.Vector3(0, 1, 0);
  let aktif = true;

  // Renkler: :root'taki beş renk ve onların sRGB karışımları (CSS color-mix gibi); kodda yeni renk kodu yok
  const rgb = (ad) => { const n = parseInt(RENK[ad].slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
  const K = (...ciftler) => {
    const s = [0, 0, 0];
    ciftler.forEach(([ad, w]) => rgb(ad).forEach((v, i) => { s[i] += v * w; }));
    return new THREE.Color().setRGB(s[0], s[1], s[2], THREE.SRGBColorSpace);
  };
  const C = {
    zemin: K(['zemin', 1]), yazi: K(['yazi', 1]), kirmizi: K(['kirmizi', 1]), sari: K(['sari', 1]), mavi: K(['mavi', 1]),
    gri: K(['mavi', .36], ['zemin', .36], ['yazi', .28]),
    toprak: K(['zemin', .5], ['mavi', .32], ['yazi', .18]),
    toprakKoyu: K(['zemin', .68], ['mavi', .26], ['yazi', .06]),
    tas: K(['yazi', .8], ['zemin', .2]),
    gecmis: K(['yazi', .42], ['zemin', .4], ['mavi', .18]),
    kece: K(['mavi', .45], ['zemin', .55]),
    makine: K(['zemin', .66], ['mavi', .2], ['yazi', .14]),
    beyaz: new THREE.Color(1, 1, 1)
  };

  // Hamur dokusu: tarayıcıda çizilen küçük parmak izleri ve benekler; yüzeye kabartma olarak uygulanır
  function parmakIzi() {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const k = c.getContext('2d');
    k.fillStyle = renkKar(RENK.zemin, RENK.yazi, .5);
    k.fillRect(0, 0, 256, 256);
    for (let n = 0; n < 4; n++) {
      k.save();
      k.translate(30 + Math.random() * 196, 30 + Math.random() * 196);
      k.rotate(Math.random() * Math.PI);
      for (let r = 3; r < 58; r += 3.4) {
        k.beginPath();
        for (let a = 0; a <= Math.PI * 2 + .2; a += .16) {
          const rr = r + Math.sin(a * 3 + r * .7) * .9;
          if (a) k.lineTo(Math.cos(a) * rr * 1.3, Math.sin(a) * rr); else k.moveTo(Math.cos(a) * rr * 1.3, Math.sin(a) * rr);
        }
        k.strokeStyle = saydam(RENK.yazi, (.08 + Math.random() * .1).toFixed(2));
        k.lineWidth = 1.3;
        k.stroke();
      }
      k.restore();
    }
    for (let i = 0; i < 1400; i++) {
      k.fillStyle = saydam(RENK.zemin, (Math.random() * .14).toFixed(2));
      k.fillRect(Math.random() * 256, Math.random() * 256, 1.6, 1.6);
    }
    const d = new THREE.CanvasTexture(c);
    d.wrapS = d.wrapT = THREE.RepeatWrapping;
    d.repeat.set(3, 3);
    return d;
  }
  const iz = parmakIzi();
  const hamur = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .82, metalness: 0, bumpMap: iz, bumpScale: 1.2 });
  const gokHamur = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, metalness: 0, fog: false, side: THREE.DoubleSide });
  const parlak = new THREE.MeshBasicMaterial({ vertexColors: true });
  const kupaMalzeme = hamur.clone();
  kupaMalzeme.emissive = C.sari.clone();
  kupaMalzeme.emissiveIntensity = 0;

  // Şekil yardımcıları: her parça renklenir, yerine konur, sonra tek çizimde birleşir
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
  // yerlestir yalnızca taşır, döndürür, boyutlar; koy ayrıca parçayı tek renge boyar (renkli hazır parçalar yerlestir ile konur)
  function yerlestir(g, p = [0, 0, 0], r = [0, 0, 0], s = 1) {
    _m.compose(_p.set(p[0], p[1], p[2]), _q.setFromEuler(_e.set(r[0], r[1], r[2])), typeof s === 'number' ? _s.setScalar(s) : _s.set(s[0], s[1], s[2]));
    return g.applyMatrix4(_m);
  }
  function koy(geo, renk, p, r, s) {
    const g = geo.index ? geo.toNonIndexed() : geo;
    if (g !== geo) geo.dispose();
    const n = g.attributes.position.count, d = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { d[i * 3] = renk.r; d[i * 3 + 1] = renk.g; d[i * 3 + 2] = renk.b; }
    g.setAttribute('color', new THREE.BufferAttribute(d, 3));
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    return yerlestir(g, p, r, s);
  }
  const birlestir = (parcalar) => { const g = mergeGeometries(parcalar, false); parcalar.forEach((p) => p.dispose()); return g; };
  const kutu = (w, h, d, r = .05, seg = 2) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2, h / 2, d / 2) * .98);
  const kure = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b);
  const silindir = (ru, ra, h, n = 18) => new THREE.CylinderGeometry(ru, ra, h, n);
  const kapsul = (r, l) => new THREE.CapsuleGeometry(r, l, 4, 10);
  const simit = (R0, r, yay = Math.PI * 2, n = 24) => new THREE.TorusGeometry(R0, r, 8, n, yay);
  const torna = (noktalar, n = 20) => new THREE.LatheGeometry(noktalar.map(([x, y]) => new THREE.Vector2(x, y)), n);
  function mesh(geo, malzeme = hamur, golge = true) {
    const m = new THREE.Mesh(geo, malzeme);
    m.castShadow = golge && yuksek;
    m.receiveShadow = yuksek;
    return m;
  }
  function yuvarlakDortgen(w, h, r) {
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    const g = new THREE.ShapeGeometry(s, 4);
    const uv = g.attributes.uv, p = g.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) - x) / w, (p.getY(i) - y) / h);
    return g;
  }
  const kupaGeo = (s) => birlestir([
    koy(torna([[0, 0], [.2, 0], [.2, .05], [.07, .08], [.05, .22], [.07, .27], [.2, .34], [.25, .55], [.23, .57], [0, .57]], 22), C.sari, [0, 0, 0], [0, 0, 0], s),
    koy(simit(.09, .026, Math.PI, 10), C.sari, [-.24 * s, .44 * s, 0], [0, 0, Math.PI / 2], s),
    koy(simit(.09, .026, Math.PI, 10), C.sari, [.24 * s, .44 * s, 0], [0, 0, -Math.PI / 2], s)
  ]);
  // Zar: krem küp, yüzlerinde hamur noktalar; 1 üstte, 2 önde, 3 sağda, 4 solda, 5 arkada, 6 altta
  const ZAR_YUZLERI = { 1: [0, 1, 0], 2: [0, 0, 1], 3: [1, 0, 0], 4: [-1, 0, 0], 5: [0, 0, -1], 6: [0, -1, 0] };
  function zarGeo(boy, renk = C.yazi) {
    const yarim = boy / 2, a = boy * .23;
    const NOK = { 1: [[0, 0]], 2: [[-a, -a], [a, a]], 3: [[-a, -a], [0, 0], [a, a]], 4: [[-a, -a], [a, -a], [-a, a], [a, a]], 5: [[-a, -a], [a, -a], [0, 0], [-a, a], [a, a]], 6: [[-a, -a * 1.1], [a, -a * 1.1], [-a, 0], [a, 0], [-a, a * 1.1], [a, a * 1.1]] };
    const p = [koy(kutu(boy, boy, boy, boy * .2, 3), renk)];
    Object.entries(ZAR_YUZLERI).forEach(([deger, n]) => NOK[deger].forEach(([u, v]) => {
      const konum = n[1] ? [u, n[1] * yarim, v] : n[0] ? [n[0] * yarim, u, v] : [u, v, n[2] * yarim];
      p.push(koy(kure(boy * .09, 8, 6), C.zemin, konum, [0, 0, 0], [n[0] ? .45 : 1, n[1] ? .45 : 1, n[2] ? .45 : 1]));
    }));
    return birlestir(p);
  }
  const piyonGeo = (renk, s = 1) => birlestir([
    koy(torna([[0, 0], [.1, 0], [.1, .03], [.05, .06], [.035, .17], [0, .17]], 16), renk, [0, 0, 0], [0, 0, 0], s),
    koy(kure(.055, 12, 8), renk, [0, .2 * s, 0], [0, 0, 0], s)
  ]);

  // Durakların yerleri: Tıkır'ın durduğu kare (x, z) ve sahnelerin merkezleri
  // Tıkır her sahnenin yanında durur (önünde değil): kamera sahneyi ve onu birlikte görür
  const DUR = [[2.4, 3.2], [0, 0], [-4.9, -6.4], [.3, -12.2], [6.25, -18.0], null, [-1.5, -29.6], [1.5, -38.2]];
  const M = { turnuva: [-6.6, -7.6], masa: [-2.0, -13.2], jam: [4.4, -18.9], takvim: [0, -25.6], salon: [-3.9, -32.8], katil: [1.5, -38.9] };
  // Takvim karesi: bu ayın günleri yedi sütunlu taşlar; Tıkır bugünün taşında durur
  const [ty, ta, tg] = bugun.split('-').map(Number);
  const ayBasi = haftaGunu(ty, ta - 1, 1);
  const aydakiGun = new Date(Date.UTC(ty, ta, 0)).getUTCDate();
  const satirSayisi = Math.ceil((ayBasi + aydakiGun) / 7);
  const ARALIK = .95;
  const gunYeri = (g) => { const i = ayBasi + g - 1; return [M.takvim[0] + (i % 7 - 3) * ARALIK, M.takvim[1] - (satirSayisi / 2 - .5 - Math.floor(i / 7)) * ARALIK]; };
  DUR[5] = gunYeri(tg);
  const IZGARA = { x0: M.takvim[0] - 3.5 * ARALIK, x1: M.takvim[0] + 3.5 * ARALIK, z0: M.takvim[1] - satirSayisi / 2 * ARALIK, z1: M.takvim[1] + satirSayisi / 2 * ARALIK };

  // Yol: duraklardan geçen yumuşak eğri; taşlar eşit aralıkla dizilir, her durak bir taşın tam ortasıdır
  const YOL = [
    [...DUR[0], 0], [2.6, 1.1], [1.2, -.25], [...DUR[1], 1], [-2.2, -1.6], [-4.0, -3.9], [...DUR[2], 2], [-3.9, -9.6], [-1.0, -10.7], [...DUR[3], 3],
    [2.8, -14.6], [...DUR[4], 4], [6.0, -21.0], [3.3, -22.9], [...DUR[5], 5], [-1.0, -27.7], [...DUR[6], 6], [.2, -33.6], [...DUR[7], 7]
  ];
  const yol = new THREE.CatmullRomCurve3(YOL.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
  const BOLUM = 40;
  yol.arcLengthDivisions = (YOL.length - 1) * BOLUM;
  const uzunluklar = yol.getLengths(yol.arcLengthDivisions);
  const YOL_L = uzunluklar[uzunluklar.length - 1];
  const DUR_S = [];
  YOL.forEach((n, j) => { if (n[2] !== undefined) DUR_S[n[2]] = uzunluklar[j * BOLUM]; });
  const ADIM = [];
  const taslar = [];
  for (let i = 0; i < 7; i++) {
    const L = DUR_S[i + 1] - DUR_S[i], n = Math.max(1, Math.round(L / .82));
    ADIM[i] = L / n;
    for (let k = 1; k < n; k++) taslar.push(DUR_S[i] + k * ADIM[i]);
  }
  const kulupEvleri = {};
  ['kutu', 'kol', 'kupa', 'bilgisayar', 'soru'].forEach((ad, i) => {
    const a = (i - 2) * Math.PI / 6;
    kulupEvleri[ad] = new THREE.Vector3(DUR[1][0] + Math.sin(a) * 1.45, 0, DUR[1][1] + Math.cos(a) * 1.45);
  });
  const engelde = (x, z) => (x > IZGARA.x0 - .2 && x < IZGARA.x1 + .2 && z > IZGARA.z0 - .2 && z < IZGARA.z1 + .2)
    || Object.values(kulupEvleri).some((v) => Math.hypot(v.x - x, v.z - z) < .55)
    || Math.hypot(x - M.masa[0], z - M.masa[1]) < 1.9;

  // Zemin: gezegenin hamur toprağı; yolun ve sahnelerin çevresi düz, uzakta tümsekler.
  // Düzlemin noktaları ortada sık (yol boyunca), kenarlara doğru seyrek: az üçgenle hem yakın hem uzak düzgün görünür
  const yolDizisi = yol.getSpacedPoints(160);
  function zeminYap() {
    const g = new THREE.PlaneGeometry(2, 2, 64, 96);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position, uv = g.attributes.uv, n = p.count;
    const renkler = new Float32Array(n * 3), c = new THREE.Color();
    const ac = (t, a, b) => Math.sign(t) * (a * Math.abs(t) + b * Math.abs(t) ** 4);
    for (let i = 0; i < n; i++) {
      const x = ac(p.getX(i), 12, 140), z = -17 + ac(p.getZ(i), 30, 120);
      let yakin = Infinity;
      for (const q of yolDizisi) { const d = (q.x - x) ** 2 + (q.z - z) ** 2; if (d < yakin) yakin = d; }
      const etki = yumusak(Math.sqrt(yakin), 4, 12);
      p.setXYZ(i, x, (Math.sin(x * .45) * Math.cos(z * .38) + Math.sin(x * .13 + z * .21) * 1.6) * .35 * etki - .02, z);
      c.copy(C.toprak).lerp(C.toprakKoyu, (Math.sin(x * .9 + z * .7) * .5 + .5) * .35 + etki * .25);
      renkler.set([c.r, c.g, c.b], i * 3);
      uv.setXY(i, x * .5, z * .5);
    }
    g.setAttribute('color', new THREE.BufferAttribute(renkler, 3));
    g.computeVertexNormals();
    const m = mesh(g, hamur, false);
    m.receiveShadow = yuksek;
    return m;
  }
  sahne.add(zeminYap());

  // Yol taşları: tek çizimde (InstancedMesh); çoğu krem, her dördüncüsü kırmızı, sarı ya da mavi
  const tasKonum = taslar.map((s) => { const v = yol.getPointAt(s / YOL_L); const t = yol.getTangentAt(s / YOL_L); return { v, yon: Math.atan2(t.x, t.z) }; }).filter(({ v }) => !engelde(v.x, v.z));
  const yolTaslari = new THREE.InstancedMesh(koy(kutu(.64, .12, .64, .05), C.beyaz, [0, .06, 0]), hamur, tasKonum.length);
  const vurguRenkleri = [C.kirmizi, C.sari, C.mavi];
  tasKonum.forEach(({ v, yon }, i) => {
    _m.compose(v, _q.setFromAxisAngle(Y, yon), _s.setScalar(1));
    yolTaslari.setMatrixAt(i, _m);
    yolTaslari.setColorAt(i, i % 4 === 3 ? vurguRenkleri[(i >> 2) % 3] : C.tas);
  });
  yolTaslari.receiveShadow = yuksek;
  sahne.add(yolTaslari);

  // Sabit parçalar: durak taşları, kürsü, masa, tezgâh, takvim taşları, makineler, bitiş çizgisi, dağınık zar ve piyonlar; hepsi tek çizim
  const statik = [];
  const DURAK_TASI = [
    () => koy(silindir(.5, .52, .12, 28), C.tas), () => koy(silindir(.62, .64, .12, 32), C.tas),
    () => koy(kutu(.95, .12, .95, .05), C.kirmizi), () => koy(silindir(.56, .58, .12, 32), C.mavi),
    () => koy(silindir(.7, .7, .12, 3), C.sari, [0, 0, 0], [0, Math.PI, 0]), null,
    () => koy(silindir(.5, .52, .12, 28), C.tas), () => koy(silindir(.5, .52, .12, 28), C.tas)
  ];
  DUR.forEach(([x, z], i) => { if (DURAK_TASI[i]) statik.push(yerlestir(DURAK_TASI[i](), [x, .06, z])); });
  statik.push(koy(silindir(2.2, 2.25, .03, 48), K(['mavi', .7], ['zemin', .3]), [DUR[1][0], .015, DUR[1][1] + .7]));

  const [tx, tz] = M.turnuva;
  statik.push(
    koy(kutu(1, 1, 1, .08), C.kirmizi, [tx, .5, tz]),
    koy(kutu(.9, .62, .9, .08), C.sari, [tx - 1.0, .31, tz + .1]),
    koy(kutu(.9, .4, .9, .08), C.mavi, [tx + 1.0, .2, tz + .1]),
    koy(simit(2.4, .07, Math.PI * 2, 56), C.kirmizi, [tx, .03, tz + .4], [Math.PI / 2, 0, 0], [1, 1, .4])
  );
  const [mx, mz] = M.masa;
  const MASA_UST = .78, MASA_R = 1.18, KARE_R = 1.32;
  statik.push(
    koy(silindir(1.64, 1.64, .1, 44), C.kece, [mx, .73, mz]),
    koy(simit(1.64, .08, Math.PI * 2, 56), C.mavi, [mx, .77, mz], [Math.PI / 2, 0, 0]),
    koy(silindir(.16, .2, .7, 12), C.gri, [mx, .36, mz]),
    koy(silindir(.72, .8, .06, 28), C.gri, [mx, .03, mz])
  );
  for (let i = 0; i < MASA_KARESI; i++) {
    const a = kareAcisi(i), x = mx + Math.cos(a) * KARE_R, z = mz + Math.sin(a) * KARE_R;
    statik.push(koy(silindir(.17, .17, .03, 18), C.yazi, [x, .79, z]));
    if (KART_KARELERI[i] !== undefined) statik.push(koy(kutu(.22, .03, .3, .012), C.mavi, [x, .815, z], [0, -a, 0]), koy(silindir(.05, .05, .012, 14), C.yazi, [x, .834, z]));
  }
  const [jx, jz] = M.jam;
  statik.push(
    koy(kutu(2.1, .09, 1.0, .04), C.sari, [jx, .74, jz]),
    ...[[-.95, -.4], [.95, -.4], [-.95, .4], [.95, .4]].map(([a, b]) => koy(kutu(.09, .7, .09, .03), C.gri, [jx + a, .35, jz + b])),
    koy(kutu(1.12, .86, .14, .07), C.yazi, [jx + .15, 1.39, jz - .26]),
    koy(kutu(.16, .32, .12, .04), C.gri, [jx + .15, .94, jz - .29]),
    koy(kutu(.5, .04, .3, .02), C.gri, [jx + .15, .8, jz - .26]),
    koy(kutu(.8, .05, .26, .02), C.gri, [jx + .1, .81, jz + .22]),
    koy(silindir(.26, .28, .05, 26), C.yazi, [jx + .8, .81, jz + .15]),
    koy(simit(.36, .035, Math.PI, 14), C.kirmizi, [jx - .7, .03, jz + .75], [Math.PI / 2, 0, .4]),
    koy(simit(.28, .035, Math.PI, 14), C.mavi, [jx + .6, .03, jz + .85], [Math.PI / 2, 0, -.6])
  );
  for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) statik.push(koy(kutu(.06, .03, .055, .01), C.yazi, [jx + .1 - .32 + c * .08, .845, jz + .15 + r * .07]));
  // Takvim taşları: geçmiş günler koyu, buluşma günlerinde türünün biçimi, bugün sarı halka
  for (let g = 1; g <= aydakiGun; g++) {
    const [x, z] = gunYeri(g);
    const anahtar = gunAnahtari(ty, ta - 1, g);
    statik.push(koy(kutu(.84, .1, .84, .05), anahtar < bugun ? C.gecmis : C.tas, [x, .05, z]));
    ETKINLIKLER.filter((e) => e.gunler.includes(anahtar)).forEach((e) => {
      if (e.tur === 'turnuva') statik.push(koy(kutu(.3, .3, .3, .05), C.kirmizi, [x, .26, z]));
      else if (e.tur === 'masa') statik.push(koy(silindir(.18, .18, .14, 22), C.mavi, [x, .17, z]));
      else statik.push(koy(silindir(0, .22, .32, 3), C.sari, [x, .26, z]));
    });
  }
  statik.push(koy(simit(.52, .05, Math.PI * 2, 36), C.sari, [DUR[5][0], .12, DUR[5][1]], [Math.PI / 2, 0, 0]));
  // Oyun salonu: üç makine; tepe tabelaları kırmızı, sarı, mavi
  const [sx, sz] = M.salon;
  const ekranlar = [];
  [C.kirmizi, C.sari, C.mavi].forEach((renk, i) => {
    const x = sx + (i - 1) * 1.3;
    statik.push(
      koy(kutu(1.05, 2.0, .9, .08), C.makine, [x, 1.0, sz]),
      koy(kutu(1.08, .34, .93, .07), renk, [x, 1.92, sz + .02]),
      koy(kutu(.95, .1, .42, .03), C.gri, [x, 1.0, sz + .56], [-.45, 0, 0]),
      koy(silindir(.02, .02, .16, 6), C.zemin, [x - .2, 1.12, sz + .62]),
      koy(kure(.05, 10, 8), C.kirmizi, [x - .2, 1.21, sz + .62]),
      koy(kure(.04, 8, 6), renk, [x + .16, 1.09, sz + .6])
    );
    ekranlar.push(koy(kutu(.8, .6, .04, .03), renk.clone().lerp(C.yazi, .25), [x, 1.47, sz + .45]));
  });
  // Katıl: bitiş çizgisi ve şafakta tepeler
  for (let i = -4; i < 4; i++) statik.push(koy(kutu(.5, .05, .5, .02), i % 2 ? C.yazi : C.zemin, [M.katil[0] + i * .5 + .25, .03, M.katil[1]]));
  [[-14, -62, 9, 'kirmizi'], [7, -70, 12, 'sari'], [24, -58, 8, 'mavi'], [-32, -74, 13, 'mavi'], [-2, -84, 10, 'kirmizi']].forEach(([x, z, r, ad]) => {
    statik.push(koy(kure(r, 22, 12), K([ad, .45], ['zemin', .55]), [x, -r * .25, z], [0, 0, 0], [1, .55, 1]));
  });
  // Filmdeki gibi dağınık dev zarlar, piyonlar ve kraterler
  [[-3.8, 2.4, .7, .4], [6.2, -7.8, .85, 1.1], [-8.2, -17, .75, .7], [6.6, -27.8, .95, 2.2], [-6.8, 1.0, .5, 2.6]].forEach(([x, z, b, d]) => statik.push(yerlestir(zarGeo(b), [x, b / 2 - .04, z], [0, d, 0])));
  [[4.6, 1.8, 'kirmizi'], [-8.4, -11.2, 'mavi'], [8.4, -22.8, 'sari'], [-6.8, -27.4, 'kirmizi'], [5.4, -12.6, 'mavi']].forEach(([x, z, ad]) => statik.push(yerlestir(piyonGeo(C[ad], 3.2), [x, 0, z])));
  [[-6, 5, 2.2], [8, -14, 2.8], [-9.5, -22.5, 2.4], [6, -34.5, 2], [-7.5, -36, 1.6]].forEach(([x, z, r]) => {
    statik.push(koy(simit(r, .32, Math.PI * 2, 30), C.toprak, [x, 0, z], [Math.PI / 2, 0, 0], [1, 1, .45]), koy(silindir(r, r, .02, 30), C.toprakKoyu, [x, .01, z]));
  });
  const sabit = mesh(birlestir(statik), hamur);
  sahne.add(sabit);
  const ekranMesh = mesh(birlestir(ekranlar), parlak, false);
  sahne.add(ekranMesh);

  // Tıkır: kafası tüplü televizyon (ekranı TV tuvali), mavi gövde, göğsünde oyun kolu, kırmızı kollar; altı çizimde
  const tvDoku = new THREE.CanvasTexture(TV.tuval);
  tvDoku.colorSpace = THREE.SRGBColorSpace;
  const tikir = (() => {
    const kok3 = new THREE.Group();
    const govde = mesh(birlestir([
      koy(kutu(.5, .45, .36, .1), C.mavi, [0, .62, 0]),
      koy(kutu(.3, .13, .07, .04), C.gri, [0, .64, .18]),
      koy(kutu(.09, .026, .02, .008), C.zemin, [-.075, .645, .22]),
      koy(kutu(.026, .09, .02, .008), C.zemin, [-.075, .645, .22]),
      koy(kure(.024, 8, 6), C.kirmizi, [.06, .665, .215]),
      koy(kure(.024, 8, 6), C.kirmizi, [.105, .63, .215]),
      koy(silindir(.075, .075, .28, 10), C.gri, [-.13, .27, 0]),
      koy(silindir(.075, .075, .28, 10), C.gri, [.13, .27, 0]),
      koy(kutu(.17, .09, .24, .04), C.kirmizi, [-.13, .045, .03]),
      koy(kutu(.17, .09, .24, .04), C.kirmizi, [.13, .045, .03]),
      koy(silindir(.08, .1, .1, 10), C.gri, [0, .88, 0])
    ]));
    kok3.add(govde);
    const kafa = new THREE.Group();
    kafa.position.set(0, 1.19, 0);
    kok3.add(kafa);
    kafa.add(mesh(birlestir([
      koy(kutu(.68, .52, .5, .11), C.gri),
      koy(kutu(.54, .41, .05, .05), C.yazi, [0, 0, .24]),
      koy(silindir(.05, .05, .06, 12), C.kirmizi, [.355, .09, 0], [0, 0, Math.PI / 2]),
      koy(silindir(.05, .05, .06, 12), C.kirmizi, [.355, -.07, 0], [0, 0, Math.PI / 2]),
      koy(silindir(.016, .016, .28, 6), C.zemin, [.1, .38, 0], [0, 0, -.3]),
      koy(kure(.055, 10, 8), C.sari, [.18, .51, 0])
    ])));
    const ekran = new THREE.Mesh(yuvarlakDortgen(.46, .345, .05), new THREE.MeshBasicMaterial({ map: tvDoku }));
    ekran.position.set(0, 0, .268);
    kafa.add(ekran);
    const kol = (yon) => {
      const omuz = new THREE.Group();
      omuz.position.set(yon * .31, .8, 0);
      omuz.add(mesh(birlestir([koy(kapsul(.065, .24), C.kirmizi, [0, -.17, 0]), koy(kure(.08, 10, 8), C.gri, [0, -.36, 0])])));
      kok3.add(omuz);
      return omuz;
    };
    return { kok: kok3, govde, kafa, ekran, kolSol: kol(-1), kolSag: kol(1) };
  })();
  sahne.add(tikir.kok);

  // Sıra sende: Tıkır'ın önündeki beş hamur nesne (her biri tek çizim)
  const NESNE_GEO = {
    kutu: () => birlestir([koy(kutu(.46, .13, .34, .03), C.kirmizi, [0, .065, 0]), koy(silindir(.07, .07, .014, 18), C.sari, [-.1, .137, -.02]), koy(silindir(.08, .08, .014, 3), C.mavi, [.11, .137, .02], [0, Math.PI / 2, 0])]),
    kol: () => birlestir([koy(kutu(.36, .09, .17, .045), C.gri, [0, .07, 0]), koy(kure(.075, 10, 8), C.gri, [-.15, .06, .06]), koy(kure(.075, 10, 8), C.gri, [.15, .06, .06]), koy(kutu(.1, .022, .03, .008), C.zemin, [-.09, .12, -.01]), koy(kutu(.03, .022, .1, .008), C.zemin, [-.09, .12, -.01]), koy(kure(.024, 8, 6), C.kirmizi, [.07, .12, -.02]), koy(kure(.024, 8, 6), C.kirmizi, [.12, .12, .02])]),
    kupa: () => kupaGeo(.55),
    bilgisayar: () => birlestir([koy(kutu(.38, .28, .22, .04), C.yazi, [0, .2, -.03]), koy(kutu(.3, .2, .02, .02), C.zemin, [0, .21, .085]), koy(silindir(.05, .05, .012, 3), C.sari, [0, .21, .098], [Math.PI / 2, Math.PI / 2, 0]), koy(kutu(.4, .04, .15, .015), C.gri, [0, .02, .15])]),
    soru: () => birlestir([koy(kutu(.3, .3, .3, .04), C.mavi, [0, .15, 0]), koy(simit(.055, .022, Math.PI * 1.5, 14), C.yazi, [0, .2, .152], [0, 0, -Math.PI / 2]), koy(silindir(.022, .022, .05, 8), C.yazi, [0, .12, .152]), koy(kure(.026, 8, 6), C.yazi, [0, .07, .152])])
  };
  const kulupNesneleri = {};
  Object.entries(NESNE_GEO).forEach(([ad, f]) => {
    const n = mesh(f());
    n.position.copy(kulupEvleri[ad]);
    n.userData.yon = Math.atan2(-kulupEvleri[ad].x, 4 - kulupEvleri[ad].z) * .6;
    n.rotation.y = n.userData.yon;
    sahne.add(n);
    kulupNesneleri[ad] = n;
  });
  // Görsel dokular (hamur böcekler, güve): kulübün kendi kesik görselleri
  const yukleyici = new THREE.TextureLoader();
  const resimDokusu = (ad) => { const d = yukleyici.load(`resimler/${ad}.webp`); d.colorSpace = THREE.SRGBColorSpace; return d; };
  const kartvizit = (ad, boy, x, y, z) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: resimDokusu(ad) }));
    s.scale.set(boy, boy, 1);
    s.position.set(x, y, z);
    sahne.add(s);
    return s;
  };
  const guve3B = kartvizit('guve', .45, 0, -5, 0);
  guve3B.visible = false;

  // Turnuva: kürsüde kupa; iki yanda rakipler (karınca ve arı)
  const kupa3B = mesh(kupaGeo(1.3), kupaMalzeme);
  kupa3B.position.set(tx, 1.0, tz);
  sahne.add(kupa3B);
  const rakipler3B = [kartvizit('karinca', .62, tx - 1.0, .62 + .28, tz + .1), kartvizit('ari', .62, tx + 1.0, .4 + .3, tz + .1)];
  const KONFETI = 60;
  const konfetiMesh = new THREE.InstancedMesh(koy(kutu(.07, .025, .05, .01), C.beyaz), hamur, KONFETI);
  konfetiMesh.count = 0;
  konfetiMesh.frustumCulled = false;
  for (let i = 0; i < KONFETI; i++) konfetiMesh.setColorAt(i, [C.kirmizi, C.sari, C.mavi, C.yazi][i % 4]);
  sahne.add(konfetiMesh);
  const konfetiler = Array.from({ length: KONFETI }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Euler(), w: new THREE.Vector3() }));
  let konfetiZamani = -1, sonKonfeti = TURNUVA.konfeti;

  // Masa: zar ve piyon
  const zar3B = mesh(zarGeo(.28));
  sahne.add(zar3B);
  const piyon3B = mesh(piyonGeo(C.sari));
  sahne.add(piyon3B);
  const zarHedefQ = new THREE.Quaternion();
  let zarOturdu = true;

  // Game jam: monitör ekranı (jam tuvali), Derle tuşu, küçük Tıkır'lar ve dört parçalı ateşböceği
  const jamDoku = new THREE.CanvasTexture(jamTuvali);
  jamDoku.colorSpace = THREE.SRGBColorSpace;
  const ekran3B = new THREE.Mesh(yuvarlakDortgen(.94, .7, .04), new THREE.MeshBasicMaterial({ map: jamDoku }));
  ekran3B.position.set(jx + .15, 1.39, jz - .188);
  sahne.add(ekran3B);
  const tus3B = mesh(birlestir([koy(silindir(.17, .19, .1, 26), C.kirmizi)]));
  const TUS_Y = .885;
  tus3B.position.set(jx + .8, TUS_Y, jz + .15);
  sahne.add(tus3B);
  const botGeo = birlestir([
    koy(kutu(.2, .16, .15, .04), C.gri, [0, .27, 0]), koy(kutu(.14, .1, .02, .02), C.yazi, [0, .27, .08]),
    koy(kutu(.15, .13, .11, .04), C.mavi, [0, .11, 0]), koy(kapsul(.022, .06), C.kirmizi, [-.1, .12, 0]), koy(kapsul(.022, .06), C.kirmizi, [.1, .12, 0]),
    koy(kure(.018, 6, 4), C.sari, [.04, .39, 0])
  ]);
  const botlar = new THREE.InstancedMesh(botGeo, hamur, 3);
  botlar.frustumCulled = false;
  sahne.add(botlar);
  const ATES_YER = new THREE.Vector3(jx - .55, 1.02, jz + .1);
  const ates3B = new THREE.Group();
  ates3B.position.copy(ATES_YER);
  sahne.add(ates3B);
  const atesParcalari = [
    [birlestir([koy(kapsul(.075, .16), C.mavi, [0, 0, 0], [0, 0, Math.PI / 2]), koy(kure(.085, 12, 8), C.mavi, [.15, .03, 0]), koy(kure(.03, 8, 6), C.yazi, [.21, .07, .045]), koy(kure(.03, 8, 6), C.yazi, [.21, .07, -.045]), koy(kure(.014, 6, 4), C.zemin, [.236, .075, .05]), koy(kure(.014, 6, 4), C.zemin, [.236, .075, -.05])]), hamur, [-.75, -.2, .25]],
    [birlestir([koy(kure(.15, 12, 8), C.kirmizi, [0, 0, 0], [0, 0, 0], [1, .14, .6])]), hamur, [-.35, -.22, .45], [-.02, .08, .08], [.35, 0, 0]],
    [birlestir([koy(kure(.15, 12, 8), C.kirmizi, [0, 0, 0], [0, 0, 0], [1, .14, .6])]), hamur, [.25, -.22, .45], [-.02, .08, -.08], [-.35, 0, 0]],
    [birlestir([koy(kure(.07, 12, 8), C.sari, [0, 0, 0])]), parlak, [.6, -.22, .3], [-.17, -.01, 0]]
  ].map(([geo, malzeme, dagin, yer = [0, 0, 0], donus = [0, 0, 0]]) => {
    const p = mesh(geo, malzeme);
    p.userData.dagin = new THREE.Vector3(...dagin);
    p.userData.yer = new THREE.Vector3(...yer);
    p.rotation.set(...donus);
    p.position.copy(p.userData.dagin);
    ates3B.add(p);
    return p;
  });
  const BOT_YERLERI = [[-.95, .79, .3], [-.2, .79, .38], [.45, .79, .35]];

  // Rolün gecesini önce yakan halka
  const rolHalkasi = new THREE.Mesh(birlestir([koy(simit(.86, .05, Math.PI * 2, 40), C.sari, [0, 0, 0], [Math.PI / 2, 0, 0])]), parlak);
  rolHalkasi.visible = false;
  sahne.add(rolHalkasi);

  // Gök: kamerayla birlikte gezer (sonsuz uzaklık); yıldızlar, halkalı gezegen, oyun kolu biçimli uzay gemisi, şafak güneşi
  const gok = new THREE.Group();
  sahne.add(gok);
  const yildizlar = (() => {
    const n = 460, p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, e = .04 + Math.random() * 1.3, r = 140;
      p.set([Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const m = new THREE.Points(g, new THREE.PointsMaterial({ color: C.yazi, size: 2, sizeAttenuation: false, fog: false, transparent: true, depthWrite: false }));
    m.frustumCulled = false;
    return m;
  })();
  gok.add(yildizlar);
  const yildizDokusu = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const k = c.getContext('2d');
    k.fillStyle = RENK.sari;
    k.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, r = i % 2 ? 7 : 30;
      k.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r);
    }
    k.fill();
    const d = new THREE.CanvasTexture(c);
    d.colorSpace = THREE.SRGBColorSpace;
    return d;
  })();
  const sariYildizlar = (() => {
    const n = 46, p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = -Math.PI * .95 + Math.random() * Math.PI * .9, e = .12 + Math.random() * .9, r = 138;
      p.set([Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const m = new THREE.Points(g, new THREE.PointsMaterial({ map: yildizDokusu, size: 15, sizeAttenuation: false, fog: false, transparent: true, depthWrite: false }));
    m.frustumCulled = false;
    return m;
  })();
  gok.add(sariYildizlar);
  const gezegen = (() => {
    const g = kure(8, 36, 22).toNonIndexed();
    const p = g.attributes.position, d = new Float32Array(p.count * 3), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const enlem = p.getY(i) / 8;
      c.copy(Math.abs(enlem) < .16 ? C.kirmizi : Math.abs(enlem) < .5 ? C.mavi : K(['mavi', .55], ['yazi', .45]));
      d.set([c.r, c.g, c.b], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(d, 3));
    const halka = koy(new THREE.RingGeometry(10.5, 14, 72, 1), C.sari, [0, 0, 0], [Math.PI / 2, 0, 0]);
    const ince = koy(new THREE.RingGeometry(14.6, 15.4, 72, 1), C.yazi, [0, 0, 0], [Math.PI / 2, 0, 0]);
    const m = mesh(mergeGeometries([g, halka, ince], false), gokHamur, false);
    m.position.set(-58, 26, -86);
    m.rotation.set(.35, 0, .42);
    return m;
  })();
  gok.add(gezegen);
  const gemi = mesh(birlestir([
    koy(kutu(3.4, .9, 1.5, .4), C.gri),
    koy(kure(.95, 16, 12), C.gri, [-1.5, -.25, .2], [0, 0, 0], [1, .8, 1]),
    koy(kure(.95, 16, 12), C.gri, [1.5, -.25, .2], [0, 0, 0], [1, .8, 1]),
    koy(kure(.5, 14, 10), C.mavi, [0, .45, 0], [0, 0, 0], [1, .7, 1]),
    koy(kutu(.5, .14, .14, .05), C.zemin, [-1.0, .48, .3]),
    koy(kutu(.14, .14, .5, .05), C.zemin, [-1.0, .48, .3]),
    koy(kure(.15, 10, 8), C.kirmizi, [.9, .5, .15]),
    koy(kure(.15, 10, 8), C.sari, [1.25, .5, .45])
  ]), gokHamur, false);
  gemi.position.set(36, 17, -82);
  gemi.rotation.set(.25, -.5, .12);
  gok.add(gemi);
  const gunesDiski = new THREE.Mesh(new THREE.CircleGeometry(7, 48), new THREE.MeshBasicMaterial({ color: C.sari, fog: false }));
  gunesDiski.position.set(0, -14, -130);
  gok.add(gunesDiski);

  // Hamur gölgeleri: hareket eden her nesnenin altında yumuşak bir leke (tek çizim)
  const golgeDokusu = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const k = c.getContext('2d');
    const g = k.createRadialGradient(32, 32, 2, 32, 32, 31);
    g.addColorStop(0, saydam(RENK.zemin, .6));
    g.addColorStop(1, saydam(RENK.zemin, 0));
    k.fillStyle = g;
    k.fillRect(0, 0, 64, 64);
    const d = new THREE.CanvasTexture(c);
    d.colorSpace = THREE.SRGBColorSpace;
    return d;
  })();
  const golgeGeo = new THREE.PlaneGeometry(1, 1);
  golgeGeo.rotateX(-Math.PI / 2);
  const GOLGELER = [
    { nesne: tikir.kok, boy: .9, zemin: .125 },
    ...Object.values(kulupNesneleri).map((n) => ({ nesne: n, boy: .55, zemin: .03 })),
    { nesne: zar3B, boy: .42, zemin: MASA_UST + .005 },
    { nesne: piyon3B, boy: .3, zemin: MASA_UST + .03 },
    { nesne: kupa3B, boy: .62, zemin: 1.005 }
  ];
  const golgeMesh = new THREE.InstancedMesh(golgeGeo, new THREE.MeshBasicMaterial({ map: golgeDokusu, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), GOLGELER.length);
  golgeMesh.frustumCulled = false;
  sahne.add(golgeMesh);

  // Uzaktaki küçük nesneler çizilmez: kamera yol boyunca baktığı için çoğu nesne görüş alanında kalır;
  // telefonda çizim çağrısı bütçesi (30'un altı) böyle korunur. Uzaklık kademeye göre değişir
  const UZAK = yuksek ? 22 : 10;
  const kucukler = [...Object.values(kulupNesneleri), kupa3B, ...rakipler3B, zar3B, piyon3B, ekran3B, tus3B, botlar, ates3B];
  kucukler.forEach((o) => { o.userData.merkez = o === botlar ? new THREE.Vector3(jx, .8, jz) : o.position; });

  // Işık: sıcak ana ışık (gölgeli), yarım küre ışığı ve duraktan durağa renk değiştiren bir lamba; gök rengi ve sis birlikte değişir
  const hemi = new THREE.HemisphereLight(K(['mavi', .5], ['yazi', .5]), C.zemin, 1.3);
  const anaIsik = new THREE.DirectionalLight(K(['sari', .4], ['yazi', .6]), 2.2);
  const ANA_YON = new THREE.Vector3(5, 9, 6);
  sahne.add(hemi, anaIsik, anaIsik.target);
  if (yuksek) {
    anaIsik.castShadow = true;
    anaIsik.shadow.mapSize.set(1024, 1024);
    const gk = anaIsik.shadow.camera;
    gk.left = gk.bottom = -6.5;
    gk.right = gk.top = 6.5;
    gk.near = 1;
    gk.far = 30;
    anaIsik.shadow.bias = -.0006;
    anaIsik.shadow.normalBias = .03;
  }
  const lamba = new THREE.PointLight(C.sari, 0, 9, 1.6);
  sahne.add(lamba);
  sahne.background = new THREE.Color();
  sahne.fog = new THREE.Fog(new THREE.Color(), 18, 58);
  const ISIK = [
    { gok: K(['zemin', .94], ['mavi', .06]), hemi: 1.0, ana: 1.5, lamba: null },
    { gok: K(['zemin', .9], ['mavi', .1]), hemi: 1.35, ana: 2.2, lamba: [C.sari, 4, [0, 2.4, 1.8]] },
    { gok: K(['zemin', .84], ['kirmizi', .16]), hemi: 1.1, ana: 2.1, lamba: [C.kirmizi, 14, [tx - .4, 2.2, tz - 1.6]] },
    { gok: K(['zemin', .9], ['sari', .1]), hemi: 1.2, ana: 2.1, lamba: [C.sari, 14, [mx, 2.3, mz + .4]] },
    { gok: K(['zemin', .82], ['mavi', .18]), hemi: 1.1, ana: 1.8, lamba: [C.mavi, 16, [jx + .1, 1.9, jz + 1.1]] },
    { gok: K(['zemin', .92], ['mavi', .08]), hemi: 1.5, ana: 2.2, lamba: null },
    { gok: K(['zemin', .86], ['kirmizi', .07], ['mavi', .07]), hemi: 1.0, ana: 1.5, lamba: [C.mavi, 22, [sx, 2.2, sz + 2]] },
    { gok: K(['zemin', .76], ['sari', .19], ['kirmizi', .05]), hemi: 1.8, ana: 2.6, lamba: null }
  ];

  // Kamera durakları: konum, bakış noktası ve ekrandaki odak (geniş ekran / telefon); yazılar solda, nesne sağda durur
  const KAM = [
    { k: [1.2, 1.65, 8.2], b: [-2.0, 1.45, -22], o: [.5, .5] },
    { k: [.15, 1.62, 4.7], b: [0, .8, .35], o: [.67, .52], m: [.5, .64] },
    { k: [-6.0, 2.1, -2.3], b: [-5.9, 1.0, -7.2], o: [.66, .54], m: [.5, .64] },
    { k: [-1.4, 4.1, -8.9], b: [-1.3, .55, -12.9], o: [.66, .54], m: [.5, .64] },
    { k: [4.6, 2.05, -14.5], b: [5.0, 1.05, -18.7], o: [.64, .54], m: [.5, .64] },
    { k: [0, 8.6, -19.5], b: [0, 0, -25.4], o: [.5, .56] },
    { k: [-.2, 2.1, -26.2], b: [-3.7, 1.35, -32.8], o: [.5, .5] },
    { k: [1.5, 1.6, -33.4], b: [1.5, 2.8, -75], o: [.5, .5] }
  ];
  const kYol = new THREE.CatmullRomCurve3(KAM.map((s) => new THREE.Vector3(...s.k)), false, 'centripetal');
  const bYol = new THREE.CatmullRomCurve3(KAM.map((s) => new THREE.Vector3(...s.b)), false, 'centripetal');
  // Harita: tahtaya tepeden bakış. Yatay ekranda yol soldan sağa (Film solda, Katıl sağda), dikey ekranda aşağıdan yukarı
  const HARITA = {
    yatay: { k: new THREE.Vector3(7, 40, -17.5), b: new THREE.Vector3(-.5, 0, -17.5), ust: new THREE.Vector3(-1, 0, 0) },
    dikey: { k: new THREE.Vector3(-.5, 52, -13.5), b: new THREE.Vector3(-.5, 0, -17.5), ust: new THREE.Vector3(0, 0, -1) }
  };
  const haritaBakisi = () => (dikey ? HARITA.dikey : HARITA.yatay);

  // Ekrandaki karşılıklar: her 3B nesnenin üstüne aynı işi yapan görünmez HTML düğmesi taşınır (klavye ve ekran okuyucu için)
  const CAPALAR = {
    kutu: { nesne: kulupNesneleri.kutu, r: .24, durak: 1, y: .08 },
    kol: { nesne: kulupNesneleri.kol, r: .21, durak: 1, y: .07 },
    kupacik: { nesne: kulupNesneleri.kupa, r: .19, durak: 1, y: .17 },
    bilgisayar: { nesne: kulupNesneleri.bilgisayar, r: .22, durak: 1, y: .18 },
    soru: { nesne: kulupNesneleri.soru, r: .18, durak: 1, y: .15 },
    kupa: { nesne: kupa3B, r: .45, durak: 2, y: .4 },
    zar: { nesne: zar3B, r: .3, durak: 3, y: 0 },
    monitor: { nesne: ekran3B, durak: 4, y: 0, dik: [.94, .7] },
    derle: { nesne: tus3B, r: .26, durak: 4, y: .03 }
  };
  const SICAKLAR = [...document.querySelectorAll('[data-sicak]')].map((el) => ({ el, ad: el.dataset.sicak, kap: el.closest('.odak'), gorunur: null }));
  let vurgu = null;
  SICAKLAR.forEach((s) => {
    s.el.addEventListener('pointerenter', () => { vurgu = s.ad; });
    s.el.addEventListener('pointerleave', () => { if (vurgu === s.ad) vurgu = null; });
    s.el.addEventListener('focus', () => {
      if (!aktif) return;
      vurgu = s.ad;
      const c = CAPALAR[s.ad];
      if (c && !s.gorunur) kaydir(durakNoktalari[c.durak]);
    });
    s.el.addEventListener('blur', () => { if (vurgu === s.ad) vurgu = null; });
  });

  // Boyut: tuval ekranı kaplar; dikey ekranda görüş açısı genişler. Ekran daraldıkça kamera geri çekilir (geniş ekranda 1, kareye yakın ekranda 1,45)
  let cw = 1, ch = 1, dikey = false, geri = 1;
  function boyutla() {
    cw = tuval3.clientWidth || window.innerWidth;
    ch = tuval3.clientHeight || window.innerHeight;
    renderer.setSize(cw, ch, false);
    kamera.aspect = cw / ch;
    dikey = kamera.aspect < 1;
    geri = dikey ? 1.45 : 1 + .45 * sinirla((1.75 - kamera.aspect) / .75, 0, 1);
    kamera.fov = dikey ? 52 : 38;
    kamera.updateProjectionMatrix();
  }
  const boyutGozcusu = new ResizeObserver(() => { if (aktif) boyutla(); });
  boyutGozcusu.observe(tuval3);
  boyutla();

  const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _q2 = new THREE.Quaternion(), _renk = new THREE.Color();
  const kPoz = new THREE.Vector3(), bPoz = new THREE.Vector3(), odakPx = () => ch / 2 / Math.tan(THREE.MathUtils.degToRad(kamera.fov) / 2);
  let u = DURUM.u, haritaAcik = false, haritaT = 0, yakinT = 0, tikirYaw = Math.PI, gizli = false;
  let tepki = { tur: 0, t0: -1e4 }, sonGuve = KULUP.guve, guveZamani = -1;

  function ekranda(nesne, ofset) {
    nesne.getWorldPosition(_a);
    _a.y += ofset;
    const uzak = _a.distanceTo(kamera.position);
    _a.project(kamera);
    return { x: (_a.x * .5 + .5) * cw, y: (-_a.y * .5 + .5) * ch, z: _a.z, uzak };
  }
  function sicaklariGizle() {
    SICAKLAR.forEach((s) => { if (s.gorunur !== false) { s.gorunur = false; s.el.classList.remove('gorunur'); s.el.style.translate = '0px 0px'; } });
    tikirDugmesi.classList.add('cekil');
  }
  function sicaklariYerlestir(durak) {
    const yakin = Math.abs(u - durak) < .3 && haritaT === 0;
    const kutular = new Map(), f = odakPx();
    for (const s of SICAKLAR) {
      const c = CAPALAR[s.ad];
      let gorunur = false;
      if (c && yakin && c.durak === durak) {
        const p = ekranda(c.nesne, c.y);
        if (p.z < 1 && p.x > -40 && p.x < cw + 40 && p.y > -40 && p.y < ch + 40) {
          let kr = kutular.get(s.kap);
          if (!kr) { kr = s.kap.getBoundingClientRect(); kutular.set(s.kap, kr); }
          const w = Math.max(48, c.dik ? c.dik[0] * f / p.uzak : 2 * c.r * f / p.uzak);
          const h = Math.max(48, c.dik ? c.dik[1] * f / p.uzak : w);
          s.el.style.setProperty('--w', `${w.toFixed(0)}px`);
          s.el.style.setProperty('--h', `${h.toFixed(0)}px`);
          s.el.style.translate = `${(p.x - kr.left - w / 2).toFixed(1)}px ${(p.y - kr.top - h / 2).toFixed(1)}px`;
          gorunur = true;
        }
      }
      if (gorunur !== s.gorunur) {
        s.gorunur = gorunur;
        s.el.classList.toggle('gorunur', gorunur);
        if (!gorunur) s.el.style.translate = '0px 0px';
      }
    }
  }
  // Köşedeki Tıkır düğmesi tahtadaki Tıkır'ın başının üstüne gelir; konuşma kutusu başının yanında çıkar
  function tikirDugmesiniYerlestir(durak) {
    let ok = false;
    if (tikir.kok.visible && durak <= 4 && haritaT === 0) {
      const p = ekranda(tikir.kafa, 0);
      const r = Math.max(26, .4 * odakPx() / p.uzak);
      ok = p.z < 1 && p.x > r && p.x < cw - r && p.y > 70 && p.y < ch - r;
      if (ok) {
        tikirDugmesi.style.left = `${(p.x - r).toFixed(1)}px`;
        tikirDugmesi.style.top = `${(p.y - r).toFixed(1)}px`;
        tikirDugmesi.style.width = tikirDugmesi.style.height = `${(2 * r).toFixed(0)}px`;
        Object.assign(tikirMesaji.style, { left: `${Math.min(cw - 290, p.x + r).toFixed(0)}px`, top: `${Math.max(72, p.y - r * 1.9).toFixed(0)}px`, right: 'auto', bottom: 'auto' });
      }
    }
    tikirDugmesi.classList.toggle('cekil', !ok);
    if (!ok && tikirMesaji.style.left) ['left', 'top', 'right', 'bottom'].forEach((y) => { tikirMesaji.style[y] = ''; });
  }

  // Harita açılınca durakların ekrandaki yeri: tepeden bakan kameranın son hâliyle hesaplanır
  function haritaKonumlari() {
    const g = kamera.clone();
    g.clearViewOffset();
    const hb = haritaBakisi();
    g.position.copy(hb.k);
    g.up.copy(hb.ust);
    g.lookAt(hb.b);
    g.updateMatrixWorld();
    g.updateProjectionMatrix();
    return DUR.map(([x, z]) => { _a.set(x, .3, z).project(g); return { x: (_a.x * .5 + .5) * cw, y: (-_a.y * .5 + .5) * ch }; });
  }

  // Konfeti: kupanın çevresinden fışkıran hamur parçaları, yere düşer
  function konfetiBaslat() {
    konfetiZamani = 0;
    konfetiMesh.count = KONFETI;
    konfetiler.forEach((k) => {
      k.p.set(tx, 1.7, tz);
      const a = Math.random() * Math.PI * 2, h = 1.2 + Math.random() * 2.2;
      k.v.set(Math.cos(a) * h, 3 + Math.random() * 3, Math.sin(a) * h + .8);
      k.r.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      k.w.set(Math.random() * 12 - 6, Math.random() * 12 - 6, Math.random() * 12 - 6);
    });
  }
  function konfetiAdimi(dt) {
    if (konfetiZamani < 0) return;
    konfetiZamani += dt;
    konfetiler.forEach((k, i) => {
      if (k.p.y > .04) {
        k.v.y -= 7 * dt;
        k.v.multiplyScalar(1 - 1.2 * dt);
        k.p.addScaledVector(k.v, dt);
        k.r.x += k.w.x * dt; k.r.y += k.w.y * dt; k.r.z += k.w.z * dt;
      } else k.p.y = .04;
      _m.compose(k.p, _q.setFromEuler(k.r), _s.setScalar(1));
      konfetiMesh.setMatrixAt(i, _m);
    });
    konfetiMesh.instanceMatrix.needsUpdate = true;
    if (konfetiZamani > 6) { konfetiZamani = -1; konfetiMesh.count = 0; }
  }

  // Tıkır: yolda taş taş zıplayarak yürür; durakta kameraya, yürürken yola döner; kulüpte nesnelere bakar, eline alır
  function tikirGuncelle(i, f, durak, dt, t) {
    const s = DUR_S[i] + (DUR_S[i + 1] - DUR_S[i]) * f;
    yol.getPointAt(Math.min(1, s / YOL_L), _a);
    const yuruyus = yumusak(Math.min(f, 1 - f), 0, .05);
    const faz = (s - DUR_S[i]) / ADIM[i];
    const simdi = performance.now();
    const konami = DURUM.konami && simdi - DURUM.konami < 1600 ? (simdi - DURUM.konami) / 1600 : -1;
    const hop = Math.abs(Math.sin(faz * Math.PI)) * .17 * yuruyus + (konami >= 0 ? Math.abs(Math.sin(konami * Math.PI * 4)) * .25 : 0);
    tikir.kok.position.set(_a.x, .12 + hop, _a.z);
    yol.getTangentAt(Math.min(1, s / YOL_L), _b);
    const d = f < .5 ? i : i + 1;
    const durakYonu = d === 0 ? Math.PI : Math.atan2(kamera.position.x - DUR[d][0], kamera.position.z - DUR[d][1]);
    const hedef = durakYonu + aciFarki(durakYonu, Math.atan2(_b.x, _b.z)) * yuruyus;
    tikirYaw += aciFarki(tikirYaw, hedef) * (1 - Math.exp(-dt * 9));
    // Tepkiler: ilk iki tıklamada sallanır, üçüncüde bir tur döner; gizli kodda dans eder
    const tt = (simdi - tepki.t0) / 1000;
    let don = 0, sallan = 0;
    if (tepki.tur >= 3 && tt < .8) { const e = tt / .8; don = Math.PI * 2 * e * e * (3 - 2 * e); }
    else if (tepki.tur && tepki.tur < 3 && tt < .4) sallan = Math.sin(tt * 30) * .2 * (1 - tt / .4) * (tepki.tur === 1 ? -1 : 1);
    if (konami >= 0) don = Math.PI * 4 * konami;
    tikir.kok.rotation.set(0, tikirYaw + don, sallan);
    tikir.govde.scale.y = 1 + Math.sin(t * 2.2) * .012;
    // Kollar: yürürken sallanır, nesne tutarken sağ kol öne uzanır, şampiyonlukta ikisi de havada
    const salinim = Math.sin(faz * Math.PI) * .6 * yuruyus;
    const tutuyor = KULUP.elde && durak === 1;
    const sevinc = durak === 2 && TURNUVA.sampiyon && Math.abs(u - 2) < .3;
    const sagHedef = sevinc ? -2.7 + Math.sin(t * 8) * .2 : tutuyor ? -1.25 : -salinim;
    const solHedef = sevinc ? -2.7 - Math.sin(t * 8) * .2 : salinim;
    tikir.kolSag.rotation.x += (sagHedef - tikir.kolSag.rotation.x) * (1 - Math.exp(-dt * 10));
    tikir.kolSol.rotation.x += (solHedef - tikir.kolSol.rotation.x) * (1 - Math.exp(-dt * 10));
    // Baş: kulüpte bakılan nesneye, başka yerde imlece doğru hafifçe döner
    let bakY = IMLEC.x * .35, bakX = IMLEC.y * .12;
    const bakilan = durak === 1 ? KULUP.bakis || KULUP.elde : null;
    if (bakilan && kulupNesneleri[bakilan]) {
      kulupNesneleri[bakilan].getWorldPosition(_c);
      bakY = sinirla(aciFarki(tikirYaw, Math.atan2(_c.x - _a.x, _c.z - _a.z)), -.8, .8);
      bakX = .35;
    }
    tikir.kafa.rotation.y += (bakY - tikir.kafa.rotation.y) * (1 - Math.exp(-dt * 8));
    tikir.kafa.rotation.x += (bakX - tikir.kafa.rotation.x) * (1 - Math.exp(-dt * 8));
    tikir.kok.visible = u < 6.6 || haritaT > 0;
  }

  // Sahnelerin nesneleri: kulüp nesneleri, güve, kupa ve konfeti, zar ve piyon, derleme
  function nesneleriGuncelle(durak, dt, t) {
    const k = 1 - Math.exp(-dt * 10);
    Object.entries(kulupNesneleri).forEach(([ad, n]) => {
      const elde = KULUP.elde === ad && durak === 1;
      if (elde) {
        tikir.kolSag.updateWorldMatrix(true, false);
        _c.set(0, -.44, .1);
        tikir.kolSag.localToWorld(_c);
        _c.y -= .08;
      } else _c.copy(kulupEvleri[ad]);
      n.position.lerp(_c, k);
      const egil = durak === 1 && !elde;
      n.rotation.z += ((egil ? -IMLEC.x * .14 : 0) - n.rotation.z) * k;
      n.rotation.x += ((egil ? IMLEC.y * .1 : 0) - n.rotation.x) * k;
      n.rotation.y += ((elde ? tikirYaw : n.userData.yon) - n.rotation.y) * k;
      const sicakAdi = ad === 'kupa' ? 'kupacik' : ad;
      const olcek = vurgu === sicakAdi ? 1.12 : 1;
      n.scale.setScalar(n.scale.x + (olcek - n.scale.x) * k);
    });
    // Güve: soru kutusundan yükselip göğe uçar
    if (KULUP.guve !== sonGuve) { sonGuve = KULUP.guve; guveZamani = 0; }
    if (guveZamani >= 0) {
      guveZamani += dt;
      const g = guveZamani / 2.4;
      guve3B.visible = g < 1;
      guve3B.position.copy(kulupNesneleri.soru.position).add(_b.set(Math.sin(g * 9) * .3 + g * 1.2, .4 + g * 3.2, Math.cos(g * 7) * .2));
      guve3B.material.opacity = 1 - yumusak(g, .7, 1);
      guve3B.material.transparent = true;
      if (g >= 1) guveZamani = -1;
    }
    // Turnuva
    kupa3B.position.y = 1.0 + TURNUVA.kupaY * .8;
    kupa3B.rotation.y += dt * (TURNUVA.sampiyon ? 1 : .25);
    kupa3B.rotation.z = TURNUVA.kupaY > .02 ? Math.sin(t * 6) * .05 : 0;
    kupaMalzeme.emissiveIntensity = TURNUVA.sampiyon ? .22 + Math.sin(t * 3) * .1 : 0;
    kupa3B.scale.setScalar(kupa3B.scale.x + ((vurgu === 'kupa' ? 1.06 : 1) - kupa3B.scale.x) * k);
    if (TURNUVA.konfeti !== sonKonfeti) { sonKonfeti = TURNUVA.konfeti; konfetiBaslat(); }
    konfetiAdimi(dt);
    // Masa: zar yuvarlanır (hız yönüne dik eksen), durunca çıkan sayı üste gelir; piyon kareden kareye sıçrar
    const z = MASA.zar;
    zar3B.position.set(mx + z.x * MASA_R, MASA_UST + .14 + z.h * .55, mz + z.y * MASA_R);
    if (z.donuyor || z.tutuldu) {
      const hiz = Math.hypot(z.vx, z.vy);
      if (hiz > .01) {
        _b.set(z.vy, 0, -z.vx).normalize();
        zar3B.quaternion.premultiply(_q2.setFromAxisAngle(_b, hiz * MASA_R * dt / .14));
      } else if (z.tutuldu) zar3B.quaternion.premultiply(_q2.setFromAxisAngle(Y, dt * 2));
      zarOturdu = false;
    } else if (!zarOturdu) {
      _b.set(...ZAR_YUZLERI[z.deger]);
      zarHedefQ.setFromUnitVectors(_b, Y).premultiply(_q2.setFromAxisAngle(Y, Math.random() * Math.PI * 2));
      zarOturdu = true;
    }
    if (!z.donuyor && !z.tutuldu) zar3B.quaternion.slerp(zarHedefQ, k);
    zar3B.scale.setScalar(zar3B.scale.x + ((vurgu === 'zar' ? 1.12 : 1) - zar3B.scale.x) * k);
    const pt = MASA.piyonZamani ? Math.min(1, (performance.now() - MASA.piyonZamani) / 230) : 1;
    const a0 = kareAcisi(MASA.piyonOnceki), a = a0 + aciFarki(a0, kareAcisi(MASA.piyon)) * pt;
    piyon3B.position.set(mx + Math.cos(a) * KARE_R, MASA_UST + .02 + Math.sin(pt * Math.PI) * .2, mz + Math.sin(a) * KARE_R);
    // Game jam: tuş basılır, botlar zıplar, parçalar sırayla yerine gider, ateşböceği süzülür
    const bas = JAM.basildi ? Math.max(0, 1 - (performance.now() - JAM.basildi) / 260) : 0;
    tus3B.position.y = TUS_Y - bas * .05;
    tus3B.scale.setScalar(tus3B.scale.x + ((vurgu === 'derle' ? 1.1 : 1) - tus3B.scale.x) * k);
    const kt = JAM.asama === 'derleniyor' ? (performance.now() - JAM.t0) / 2400 : JAM.asama === 'kod' ? 0 : 1;
    atesParcalari.forEach((p, j) => {
      const e = yumusak(sinirla((kt - j * .2) / .3, 0, 1), 0, 1);
      p.position.lerpVectors(p.userData.dagin, p.userData.yer, e);
      p.position.y += Math.sin(e * Math.PI) * .3;
    });
    ates3B.position.y = ATES_YER.y + (JAM.asama === 'oyun' || JAM.asama === 'hazir' ? .2 + Math.sin(t * 3) * .05 : 0);
    ates3B.rotation.y = JAM.asama === 'oyun' ? Math.sin(t * 2) * .4 : 0;
    BOT_YERLERI.forEach(([x, y, zz], j) => {
      const zipla = JAM.asama === 'derleniyor' ? Math.abs(Math.sin(t * 9 + j * 1.3)) * .08 : 0;
      _m.compose(_a.set(jx + x, y + zipla, jz + zz), _q.setFromAxisAngle(Y, (j - 1) * -.5), _s.setScalar(1));
      botlar.setMatrixAt(j, _m);
    });
    botlar.instanceMatrix.needsUpdate = true;
    // Rolünün gecesi: o durağın taşında sarı halka nabız gibi atar
    rolHalkasi.visible = DURUM.rolGecesi >= 0;
    if (rolHalkasi.visible) {
      const [x, zz] = DUR[2 + DURUM.rolGecesi];
      rolHalkasi.position.set(x, .14, zz);
      rolHalkasi.scale.setScalar(1 + Math.sin(t * 3) * .05);
    }
    // Gölgeler
    GOLGELER.forEach(({ nesne, boy, zemin }, j) => {
      nesne.getWorldPosition(_a);
      const yukseklik = Math.max(0, _a.y - zemin);
      const b = nesne.visible ? boy * Math.max(.4, 1 - yukseklik * .5) * nesne.scale.x : 0;
      _m.compose(_b.set(_a.x, zemin + .004, _a.z), _q.identity(), _s.set(b, 1, b));
      golgeMesh.setMatrixAt(j, _m);
    });
    golgeMesh.instanceMatrix.needsUpdate = true;
  }

  // Kare hızı ölçümü: ilk 60 karenin ortalaması yavaşsa önce piksel oranı düşer, yine yavaşsa 3B kaldırılır
  let olcumKare = 0, olcumToplam = 0, olcumBitti = false, olcumSonuc = 0;
  function olcumAdimi(dtMs) {
    // Sekmeden dönüşteki tek uzun kare ölçümü bozmasın
    if (olcumBitti || dtMs > 250) return;
    if (++olcumKare <= 10) return;
    olcumToplam += dtMs;
    if (olcumKare < 70) return;
    olcumSonuc = olcumToplam / 60;
    // Sınır: güçlü cihazda 45, telefonda 30 kare/sn (tarayıcı zaten daha yavaş çiziyorsa onun biraz üstü);
    // çok altındaysa 2.5B sürüm daha iyi bir deneyimdir
    const sinir = Math.max(yuksek ? 22 : 33, tabanKare * 1.3);
    if (olcumSonuc > sinir && oran > 1) {
      oran = 1;
      renderer.setPixelRatio(1);
      boyutla();
      olcumKare = olcumToplam = 0;
      return;
    }
    if (olcumSonuc > sinir * 1.4) { kaldir(); return; }
    olcumBitti = true;
  }

  // Ana döngü: GSAP'ın saatine bağlı tek döngü; filmdeyken ve sekme gizliyken çizim yapılmaz.
  // Bir karede hata çıkarsa 3B kaldırılır, sayfa 2.5B sürümle sürer
  function ucKare(zaman, dtMs) {
    try { kareCiz(zaman, dtMs); } catch (hata) { console.error(hata); kaldir(); }
  }
  function kareCiz(zaman, dtMs) {
    if (!aktif || document.hidden) return;
    const dt = Math.min(dtMs / 1000, .05);
    const filmde = window.scrollY < durakNoktalari[0] - window.innerHeight * .3 && !haritaAcik && haritaT === 0;
    if (filmde) { if (!gizli) { sicaklariGizle(); gizli = true; } return; }
    gizli = false;
    olcumAdimi(dtMs);
    if (!aktif) return;
    const hedefU = tahtaIlerlemesi();
    u += (hedefU - u) * (1 - Math.exp(-dt * 7));
    if (Math.abs(hedefU - u) < 1e-4) u = hedefU;
    const i = Math.min(Math.floor(u), KAM.length - 2), f = u - i, durak = Math.round(u);
    // Kamera
    kYol.getPoint(u / (KAM.length - 1), kPoz);
    bYol.getPoint(u / (KAM.length - 1), bPoz);
    if (geri !== 1) kPoz.sub(bPoz).multiplyScalar(geri).add(bPoz);
    yakinT += ((KULUP.yakin && durak === 1 ? 1 : 0) - yakinT) * (1 - Math.exp(-dt * 5));
    if (yakinT > .001) {
      tikir.ekran.getWorldPosition(_a);
      _b.set(0, 0, dikey ? 1.9 : 1.3 * geri).applyAxisAngle(Y, tikirYaw).add(_a);
      kPoz.lerp(_b, yakinT * .8);
      bPoz.lerp(_a, yakinT * .9);
    }
    const o0 = dikey ? KAM[i].m || KAM[i].o : KAM[i].o, o1 = dikey ? KAM[i + 1].m || KAM[i + 1].o : KAM[i + 1].o;
    let ox = o0[0] + (o1[0] - o0[0]) * f, oy = o0[1] + (o1[1] - o0[1]) * f;
    haritaT = sinirla(haritaT + (haritaAcik ? dt : -dt) / 1.1, 0, 1);
    const h = haritaT * haritaT * (3 - 2 * haritaT);
    kamera.up.copy(Y);
    if (h > 0) {
      const hb = haritaBakisi();
      kPoz.lerp(hb.k, h);
      bPoz.lerp(hb.b, h);
      kamera.up.lerp(hb.ust, h).normalize();
      ox += (.5 - ox) * h;
      oy += (.5 - oy) * h;
    }
    kamera.position.copy(kPoz);
    kamera.lookAt(bPoz);
    kamera.setViewOffset(cw, ch, (.5 - ox) * cw, (.5 - oy) * ch, cw, ch);
    // Işık, gök ve sis
    const L0 = ISIK[i], L1 = ISIK[i + 1];
    _renk.copy(L0.gok).lerp(L1.gok, f);
    sahne.background.copy(_renk);
    sahne.fog.color.copy(_renk);
    hemi.intensity = L0.hemi + (L1.hemi - L0.hemi) * f;
    anaIsik.intensity = L0.ana + (L1.ana - L0.ana) * f;
    anaIsik.target.position.copy(bPoz);
    anaIsik.position.copy(bPoz).add(ANA_YON);
    const l0 = L0.lamba, l1 = L1.lamba;
    const g0 = l0 ? l0[1] * (1 - f) : 0, g1 = l1 ? l1[1] * f : 0;
    lamba.intensity = g0 + g1;
    if (l0 && l1) { lamba.color.copy(l0[0]).lerp(l1[0], f); lamba.position.set(...l0[2]).lerp(_a.set(...l1[2]), f); }
    else if (l0 || l1) { const l = l0 || l1; lamba.color.copy(l[0]); lamba.position.set(...l[2]); }
    const safak = yumusak(u, 5.6, 7);
    gunesDiski.position.y = -14 + safak * 19;
    yildizlar.material.opacity = 1 - safak * .8;
    sariYildizlar.material.opacity = 1 - safak * .7;
    gok.position.copy(kamera.position);
    gezegen.rotation.y += dt * .03;
    gemi.position.y = 17 + Math.sin(zaman * .8) * .6;
    // Tıkır, nesneler, düğmeler
    tikirGuncelle(i, f, durak, dt, zaman);
    nesneleriGuncelle(durak, dt, zaman);
    for (const o of kucukler) o.visible = kamera.position.distanceTo(o.userData.merkez) < UZAK;
    konfetiMesh.visible = konfetiZamani >= 0;
    sicaklariYerlestir(durak);
    tikirDugmesiniYerlestir(durak);
    renderer.render(sahne, kamera);
  }

  // Kaldırma: 3B'den 2.5B'ye dönüş; bütün geometri, malzeme ve dokular bırakılır
  function kaldir() {
    if (!aktif) return;
    aktif = false;
    gsap.ticker.remove(ucKare);
    boyutGozcusu.disconnect();
    kok.classList.remove('uc');
    UC = null;
    ucKaldir = null;
    SICAKLAR.forEach(({ el }) => { el.classList.remove('gorunur'); el.style.translate = ''; el.style.removeProperty('--w'); el.style.removeProperty('--h'); });
    ['left', 'top', 'width', 'height'].forEach((y) => { tikirDugmesi.style[y] = ''; });
    ['left', 'top', 'right', 'bottom'].forEach((y) => { tikirMesaji.style[y] = ''; });
    sahne.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const m = o.material;
      if (m) (Array.isArray(m) ? m : [m]).forEach((x) => { ['map', 'bumpMap'].forEach((d) => { if (x[d]) x[d].dispose(); }); x.dispose(); });
    });
    renderer.dispose();
    renderer.forceContextLoss();
    tikiriAyarla();
    kupaCiz();
    zarCiz();
    nesneleriGoster();
  }
  tuval3.addEventListener('webglcontextlost', (e) => { e.preventDefault(); kaldir(); }, { once: true });
  dinle('tv', () => { if (aktif) tvDoku.needsUpdate = true; });
  dinle('jam', () => { if (aktif) jamDoku.needsUpdate = true; });

  // Hazırlık: gölgelendiriciler önceden derlenir, sonra sayfa 3B düzenine geçer
  kamera.position.set(...KAM[0].k);
  kamera.lookAt(...KAM[0].b);
  await renderer.compileAsync(sahne, kamera);
  if (!aktif) return;
  UC = {
    harita(acik) { haritaAcik = acik; return acik ? haritaKonumlari() : null; },
    masaNoktasi(x, y) {
      const isin = new THREE.Raycaster();
      isin.setFromCamera(new THREE.Vector2(x / cw * 2 - 1, -(y / ch) * 2 + 1), kamera);
      const nokta = isin.ray.intersectPlane(new THREE.Plane(Y, -MASA_UST), new THREE.Vector3());
      return nokta ? { x: (nokta.x - mx) / MASA_R, y: (nokta.z - mz) / MASA_R } : null;
    },
    tikirTepki(n) { tepki = { tur: n, t0: performance.now() }; },
    bilgi: () => ({ kademe, oran, cizim: renderer.info.render.calls, ucgen: renderer.info.render.triangles, ortalamaKare: olcumSonuc, tabanKare })
  };
  ucKaldir = kaldir;
  kok.classList.add('uc');
  zarDugmesi.style.rotate = '';
  tvDoku.needsUpdate = jamDoku.needsUpdate = true;
  nesneleriGoster();
  gsap.ticker.add(ucKare);
}

// Bütün tetikleyiciler sayfadaki sırasına göre dizilir, sabitlenen bölümden sonrakiler doğru yerde başlar
ScrollTrigger.sort();
ScrollTrigger.refresh();
// Sayfa ortadan açıldıysa köşe Tıkır'ı da doğru hâlde başlar
tikiriAyarla();
