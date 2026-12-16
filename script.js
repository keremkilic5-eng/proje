// Dar ekranda menüyü aç-kapa; bir bağlantı seçilince ya da Esc'e basılınca kapanır
const menuDugmesi = document.querySelector('.menu-ac');
const menu = document.querySelector('.menu');

function menuyuAyarla(acik) {
  menu.classList.toggle('acik', acik);
  menu.parentElement.classList.toggle('menu-acik', acik);
  menuDugmesi.setAttribute('aria-expanded', String(acik));
  menuDugmesi.textContent = acik ? 'Kapat' : 'Menü';
}
menuDugmesi.addEventListener('click', () => menuyuAyarla(!menu.classList.contains('acik')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) menuyuAyarla(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') menuyuAyarla(false); });

// Hareket tercihi: azaltma seçiliyse hiçbir şey hareket etmez
const hareketAzalt = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

// Sayfa içi bağlantılar: Lenis varsa bölüme yumuşak geçiş, odak da hedefe taşınır
document.querySelectorAll('a[href^="#"]').forEach((baglanti) => {
  baglanti.addEventListener('click', (e) => {
    const hedef = document.querySelector(baglanti.getAttribute('href'));
    if (!hedef || !lenis) return;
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

    // Üç yazı sırayla: kulüp adı, tek cümle, kaydırma çağrısı
    gsap.timeline({ scrollTrigger: { trigger: acilis, start: 'top top', end: 'bottom bottom', scrub: true } })
      .to('.acilis__ilk', { autoAlpha: 0, y: -60, duration: 1 }, 2)
      .fromTo('.acilis__tanim', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1 }, 3)
      .to('.acilis__tanim', { autoAlpha: 0, y: -60, duration: 1 }, 5.5)
      .fromTo('.acilis__kaydir', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1 }, 6.5)
      .to({}, { duration: 1.5 });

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

// Bug Avı (Hafta 7 "Böceği yakala"): 30 saniyede yakalanan her böcek 1 puan, en iyi puan tarayıcıda saklanır
const alan = document.querySelector('.ekran__alan');
const bocek = document.querySelector('.bocek');
const perde = document.querySelector('.ekran__perde');
const perdeYazi = document.querySelector('.ekran__yazi');
const baslaDugmesi = document.querySelector('.oyun-basla');
const sureYazi = document.querySelector('.oyun-sure');
const puanYazi = document.querySelector('.oyun-puan');
const enIyiYazi = document.querySelector('.oyun-eniyi');
const OYUN_SURESI = 30;
const KAYIT_ANAHTARI = 'oyunGezegeni.bugAvi.enIyi';
let puan = 0;
let kalan = 0;
let sayac = null;

// En iyi puanı okur ve yazar (gizli pencerede localStorage kapalı olabilir)
function enIyiOku() { try { return Number(localStorage.getItem(KAYIT_ANAHTARI)) || 0; } catch { return 0; } }
function enIyiKaydet(deger) { try { localStorage.setItem(KAYIT_ANAHTARI, String(deger)); } catch { /* kayıt yapılamazsa oyun yine sürer */ } }
enIyiYazi.textContent = enIyiOku();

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
  if (kalan <= 0) return;
  puan += 1;
  puanYazi.textContent = puan;
  ezilmeGoster();
  bocegiAtlat();
}
bocek.addEventListener('pointerdown', (e) => { e.preventDefault(); yakala(); });
bocek.addEventListener('click', (e) => { if (e.detail === 0) yakala(); });

// Oyunu başlatır: 30 saniyelik sayaç, böcek her saniye atlar
function oyunuBaslat() {
  puan = 0;
  kalan = OYUN_SURESI;
  puanYazi.textContent = puan;
  sureYazi.textContent = kalan;
  perde.hidden = true;
  bocek.hidden = false;
  bocegiAtlat();
  bocek.focus({ preventScroll: true });
  clearInterval(sayac);
  sayac = setInterval(() => {
    kalan -= 1;
    sureYazi.textContent = kalan;
    if (kalan <= 0) oyunuBitir();
    else bocegiAtlat();
  }, 1000);
}

// Süre bitince puan ve en iyi puan gösterilir, "Tekrar oyna" çıkar
function oyunuBitir() {
  clearInterval(sayac);
  bocek.hidden = true;
  const eskiEnIyi = enIyiOku();
  const rekor = puan > eskiEnIyi;
  if (rekor) enIyiKaydet(puan);
  enIyiYazi.textContent = Math.max(puan, eskiEnIyi);
  perdeYazi.textContent = `Süre doldu: ${puan} böcek yakaladın. ` + (rekor ? 'Yeni rekor!' : `En iyi: ${eskiEnIyi}.`);
  baslaDugmesi.textContent = 'Tekrar oyna';
  perde.hidden = false;
  baslaDugmesi.focus({ preventScroll: true });
}
baslaDugmesi.addEventListener('click', oyunuBaslat);

// İlerleme çubuğu ve köşe etiketleri: sayfanın yüzde kaçı geçti, hangi bölümdesin
const hudBolum = document.querySelector('.hud__bolum');
const hudYuzde = document.querySelector('.hud__yuzde');
gsap.to('.ilerleme', {
  scaleX: 1, ease: 'none',
  scrollTrigger: {
    start: 0, end: 'max', scrub: true,
    onUpdate: (self) => { hudYuzde.textContent = '%' + String(Math.round(self.progress * 100)).padStart(3, '0'); }
  }
});
document.querySelectorAll('[data-hud]').forEach((bolum) => {
  ScrollTrigger.create({
    trigger: bolum, start: 'top center', end: 'bottom center',
    onToggle: (self) => { if (self.isActive) hudBolum.textContent = bolum.dataset.hud; }
  });
});

// Film bitince üst şerit koyu zemin alır
const ustSerit = document.querySelector('.ust');
ScrollTrigger.create({
  trigger: acilis, start: 'bottom top+=60',
  onEnter: () => ustSerit.classList.add('dolu'),
  onLeaveBack: () => ustSerit.classList.remove('dolu')
});

// Başlık harfleri karışık işaretlerden yerine oturur (igloo.inc'ten esinlenen çözülme)
const ISARETLER = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ0123456789#%&+=<>/';
function harfleriCoz(baslik) {
  const asil = baslik.textContent;
  baslik.setAttribute('aria-label', asil);
  const ilerleme = { oran: 0 };
  gsap.to(ilerleme, {
    oran: 1, duration: .9, ease: 'power2.out',
    onUpdate: () => {
      const oturan = Math.floor(ilerleme.oran * asil.length);
      baslik.textContent = [...asil].map((harf, i) =>
        i < oturan || harf === ' ' ? harf : ISARETLER[Math.floor(Math.random() * ISARETLER.length)]
      ).join('');
    },
    onComplete: () => { baslik.textContent = asil; baslik.removeAttribute('aria-label'); }
  });
}

// Bölüm başlıkları ve görseller kaydırdıkça aşağıdan yumuşakça belirir; hareket azaltmada hemen görünür
mm.add('(prefers-reduced-motion: no-preference)', () => {
  gsap.utils.toArray('.bolum .dev').forEach((baslik) => {
    gsap.from(baslik, {
      autoAlpha: 0, y: 50, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: baslik, start: 'top 85%', onEnter: () => harfleriCoz(baslik) }
    });
  });
  gsap.utils.toArray('.giris, .kulup__tikir, .ekran, .katil__yazi').forEach((oge) => {
    gsap.from(oge, { autoAlpha: 0, y: 40, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: oge, start: 'top 88%' } });
  });
});

// Dar ekranda sahneler alt alta, her biri kendi sırası gelince belirir
mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
  gsap.utils.toArray('.sahne__resim, .sahne__metin').forEach((oge) => {
    gsap.from(oge, { autoAlpha: 0, y: 40, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: oge, start: 'top 88%' } });
  });
});

// Oyun geceleri: geniş ekranda bölüm sabitlenir, üç sahne sırayla değişir, yandaki nokta sahneyi gösterir
mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
  const bolum = document.querySelector('.geceler');
  const sahneler = gsap.utils.toArray('.sahne');
  const noktalar = gsap.utils.toArray('.noktalar li');
  bolum.classList.add('sabit');

  const resimler = sahneler.map((s) => s.querySelector('.sahne__resim'));
  const metinler = sahneler.map((s) => s.querySelector('.sahne__metin'));
  gsap.set(resimler.slice(1), { autoAlpha: 0, scale: .8 });
  gsap.set(metinler.slice(1), { autoAlpha: 0, y: 80 });

  const noktayiYak = (sira) => noktalar.forEach((n, i) => n.classList.toggle('etkin', i === sira));
  noktayiYak(0);

  const akis = gsap.timeline({
    scrollTrigger: { trigger: bolum, pin: true, start: 'top top', end: '+=220%', scrub: 1 },
    onUpdate: () => {
      const t = akis.time();
      noktayiYak(t < akis.labels.sahne2 ? 0 : t < akis.labels.sahne3 ? 1 : 2);
    }
  });
  akis.to({}, { duration: .5 });
  for (let i = 1; i < sahneler.length; i++) {
    akis.to(resimler[i - 1], { autoAlpha: 0, duration: 1 })
      .to(metinler[i - 1], { autoAlpha: 0, y: -60, duration: .5 }, '<')
      .addLabel(`sahne${i + 1}`, '<.5')
      .to(resimler[i], { autoAlpha: 1, scale: 1, duration: 1 }, '<.3')
      .to(metinler[i], { autoAlpha: 1, y: 0, duration: .7 }, '<.3')
      .to({}, { duration: .6 });
  }

  ScrollTrigger.sort();
  return () => bolum.classList.remove('sabit');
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

// Tıkır sürprizi: köşedeki Tıkır'a üç kez tıklanınca bir tur döner, mesaj üç saniye görünür
const tikirDugmesi = document.querySelector('.tikir');
const tikirMesaji = document.querySelector('.tikir__mesaj');
let tiklamaSayisi = 0;
let tiklamaZamani = 0;
let mesajSayaci = null;
tikirDugmesi.addEventListener('click', () => {
  const simdi = Date.now();
  tiklamaSayisi = simdi - tiklamaZamani < 1200 ? tiklamaSayisi + 1 : 1;
  tiklamaZamani = simdi;
  if (tiklamaSayisi < 3) return;
  tiklamaSayisi = 0;
  if (!hareketAzalt) gsap.fromTo(tikirDugmesi, { rotation: 0 }, { rotation: 360, duration: .8, ease: 'back.inOut(1.6)' });
  tikirMesaji.textContent = 'Tıkır tıkır çalışıyorum.';
  clearTimeout(mesajSayaci);
  mesajSayaci = setTimeout(() => { tikirMesaji.textContent = ''; }, 3000);
});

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
