/* DÜŞEŞ · Masa (ana sayfa)
   1) Yaşayan durum kartı: takvime göre BU_AKSAM / BU_HAFTA / SAKIN / VERI_YOK
   2) İmza etkileşim: "Ne oynasak?" zar masası
   3) Sıradaki turlar ve haftanın dolap seçkisi */
(function () {
  'use strict';
  const D = window.DUSES;
  const { $, $$, esc } = D;
  const form = $('[data-masa-form]');
  if (!form) return;

  /* =====================================================================
     1. Yaşayan durum kartı
     ===================================================================== */
  const DURUMLAR = ['BU_AKSAM', 'BU_HAFTA', 'SAKIN', 'VERI_YOK'];
  const DURUM_ADI = { BU_AKSAM: 'Bu akşam', BU_HAFTA: 'Bu hafta', SAKIN: 'Sakin', VERI_YOK: 'Veri yok' };
  const kart = $('[data-durum-karti]');

  function gecerliEtkinlikler() {
    return D.siraliEtkinlikler().filter((e) => e.durum !== 'iptal' && e.durum !== 'ertelendi');
  }
  function sakinDonem(simdi) {
    const g = D.tarih.gunAnahtari(simdi);
    return (D.kulup.sakinDonemler || []).find((d) => g >= d.baslangic && g <= d.bitis) || null;
  }
  function gercekDurum(simdi) {
    if (!D.siraliEtkinlikler().length) return { kod: 'VERI_YOK' };
    const liste = gecerliEtkinlikler();
    const bugun = D.tarih.gunAnahtari(simdi);
    const buAksam = liste.find((e) => D.tarih.gunAnahtari(new Date(e.baslangic)) === bugun && new Date(e.bitis) > simdi);
    if (buAksam) return { kod: 'BU_AKSAM', etkinlik: buAksam };
    const sonraki = liste.find((e) => new Date(e.baslangic) > simdi) || null;
    if (sonraki && new Date(sonraki.baslangic) - simdi <= 7 * 864e5) return { kod: 'BU_HAFTA', etkinlik: sonraki };
    return { kod: 'SAKIN', etkinlik: sonraki, sakin: sakinDonem(simdi) };
  }
  function zorlanmis(kod, gercek, simdi) {
    const liste = gecerliEtkinlikler();
    const sonraki = liste.find((e) => new Date(e.baslangic) > simdi) || liste[liste.length - 1] || null;
    if (kod === 'VERI_YOK') return { kod };
    if (kod === 'SAKIN') return { kod, etkinlik: gercek.etkinlik || sonraki, sakin: sakinDonem(simdi) || (D.kulup.sakinDonemler || [])[0] || null };
    return { kod, etkinlik: gercek.etkinlik || sonraki };
  }

  function geriSayim(e, simdi) {
    const bas = new Date(e.baslangic);
    const bit = new Date(e.bitis);
    if (simdi >= bas && simdi < bit) return `Masa kurulu. Bitiş: ${D.tarih.saat(bit)}.`;
    const dk = Math.max(0, Math.round((bas - simdi) / 60000));
    const s = Math.floor(dk / 60);
    const d = dk % 60;
    if (D.tarih.gunFarki(simdi, bas) === 0) return `Başlamasına ${s ? `${s} saat ` : ''}${d} dakika var.`;
    return `${D.tarih.goreli(bas, simdi).replace(/^./, (h) => h.toLocaleUpperCase('tr-TR'))}.`;
  }

  let sonDurumAnahtari = '';
  function durumCiz() {
    const simdi = D.simdi();
    const gercek = gercekDurum(simdi);
    const p = (D.url ? null : null) || new URLSearchParams(location.search).get('durum');
    const zorla = p && DURUMLAR.includes(p.toUpperCase()) ? p.toUpperCase() : null;
    const d = zorla ? zorlanmis(zorla, gercek, simdi) : gercek;
    const e = d.etkinlik || null;
    const anahtar = `${d.kod}|${e ? e.id : ''}|${zorla}`;

    // Aynı durumdaysak yalnızca geri sayımı güncelle (odak kaybolmasın)
    if (anahtar === sonDurumAnahtari) {
      const g = $('[data-geri-sayim]', kart);
      if (g && e) g.textContent = geriSayim(e, simdi);
      return d;
    }
    sonDurumAnahtari = anahtar;
    kart.dataset.kod = d.kod;

    let test = '';
    if (zorla || D.zamanYolculugu) {
      const parcalar = [];
      if (zorla) parcalar.push(`Durum elle seçildi: <b>${DURUM_ADI[zorla]}</b>. Takvime göre gerçek durum: ${DURUM_ADI[gercek.kod]}.`);
      if (D.zamanYolculugu) parcalar.push(`Saat ${esc(D.tarih.uzun(simdi))} ${D.tarih.saat(simdi)} olarak ayarlı.`);
      test = `<p class="test-seridi"><span class="damga damga--mavi">Test</span><span>${parcalar.join(' ')}</span><a href="index.html">Gerçek duruma dön</a></p>`;
    }

    let govde = '';
    if (d.kod === 'BU_AKSAM' && e) {
      const bas = new Date(e.baslangic);
      govde = `
        <div class="durum-karti__ust"><span class="damga damga--buyuk" id="durum-baslik">Bu akşam</span>${D.ornekDamgasi(e, 'Örnek veri')}</div>
        <p class="durum-karti__buyuk"><small>${esc(D.tarih.uzun(bas))}</small>${D.tarih.saat(bas)}</p>
        <h2 class="durum-karti__ad">${esc(e.ad)}</h2>
        <p class="durum-karti__satir"><span class="bilgi">${D.simge('saat')}${D.etkinlikSaatleri(e)}</span><span class="bilgi">${D.simge('konum')}${esc(e.yer.ad)}</span></p>
        <p class="durum-karti__geri" data-geri-sayim>${esc(geriSayim(e, simdi))}</p>
        <div class="dugme-sirasi">${D.takvimDugmeleri(e)}<a class="capraz" href="takvim.html?etkinlik=${encodeURIComponent(e.id)}">Ayrıntı ve yol tarifi</a></div>`;
    } else if (d.kod === 'BU_HAFTA' && e) {
      const bas = new Date(e.baslangic);
      govde = `
        <div class="durum-karti__ust"><p class="ust-yazi" id="durum-baslik">Sıradaki masa</p>${D.ornekDamgasi(e, 'Örnek veri')}</div>
        <p class="durum-karti__buyuk durum-karti__buyuk--orta"><small data-geri-sayim>${esc(geriSayim(e, simdi))}</small>${esc(D.tarih.haftaGunu(bas))} ${esc(D.tarih.gunAy(bas))}</p>
        <h2 class="durum-karti__ad">${esc(e.ad)}</h2>
        <p class="durum-karti__satir"><span class="bilgi">${D.simge('saat')}${D.etkinlikSaatleri(e)}</span><span class="bilgi">${D.simge('konum')}${esc(e.yer.ad)}</span></p>
        <div class="dugme-sirasi">${D.takvimDugmeleri(e)}<a class="capraz" href="takvim.html?etkinlik=${encodeURIComponent(e.id)}">Ayrıntı</a></div>`;
    } else if (d.kod === 'SAKIN') {
      const bas = e ? new Date(e.baslangic) : null;
      govde = `
        <div class="durum-karti__ust"><p class="ust-yazi" id="durum-baslik">Masa sakin</p>${d.sakin ? `<span class="damga damga--koyu">${esc(d.sakin.ad)}</span>` : ''}</div>
        <p class="durum-karti__buyuk durum-karti__buyuk--orta"><small>${d.sakin ? 'Sınav dönemi' : 'Bu hafta buluşma yok'}</small>Kutular dolapta.</p>
        <p>${e ? `Sıradaki masa ${esc(D.tarih.uzun(bas))}, ${esc(D.tarih.goreli(bas, simdi))}. ` : 'Takvimde yeni bir buluşma yok. '}Bu arada dolaba göz at ya da zar atıp bir sonraki oyunu şimdiden seç.</p>
        <div class="dugme-sirasi"><a class="dugme dugme--ince" href="dolap.html">Dolaba göz at</a>${e ? `<a class="capraz" href="takvim.html?etkinlik=${encodeURIComponent(e.id)}">Sıradaki masa</a>` : ''}</div>`;
    } else {
      govde = `
        <div class="durum-karti__ust"><p class="ust-yazi" id="durum-baslik">Takvim</p></div>
        <p class="durum-karti__buyuk durum-karti__buyuk--orta"><small>Henüz değil</small>Takvim boş.</p>
        <p>Takvim henüz girilmedi. Kulüp ilk buluşmayı eklediğinde burada yazacak; uydurma bir tarih göstermiyoruz.</p>
        <div class="dugme-sirasi"><a class="dugme dugme--ince" href="dolap.html">Dolaba göz at</a></div>`;
    }
    kart.innerHTML = test + govde;
    maskotVarsayilani = d.kod === 'SAKIN' ? 'uykulu' : d.kod === 'VERI_YOK' ? 'saskin' : 'normal';
    if (!atildiMi) maskotGoster(maskotVarsayilani);
    return d;
  }

  /* =====================================================================
     2. Zar masası
     ===================================================================== */
  const kisiGirdi = $('[data-kisi]', form);
  const piyonlar = $('[data-piyonlar]');
  const tepsi = $('[data-tepsi]');
  const deste = $('[data-deste]');
  const sonucKutusu = $('[data-sonuc]');
  const atDugmesi = $('[data-zar-at]');
  const uyanMetni = $('[data-uyan]');
  const uyanBag = $('[data-uyan-bag]');
  const duyuru = $('[data-zar-duyuru]');
  const maskotYeri = $('[data-masa-maskot]');
  const RENKLER = ['kirmizi', 'mavi', 'sari', 'murekkep'];
  const PIYON_YERI = 12;
  const PIYON = '<svg viewBox="0 0 24 34" aria-hidden="true"><path class="govde" stroke-width="1.6" stroke-linejoin="round" d="M12 2.2a4.3 4.3 0 0 1 3.1 7.3l-.6 1.2c2.9 2.1 4.6 6.4 4.8 13.8H4.7c.2-7.4 1.9-11.7 4.8-13.8l-.6-1.2A4.3 4.3 0 0 1 12 2.2zM3.2 26.4h17.6c.8 0 1.4.6 1.4 1.4v1.8c0 .8-.6 1.4-1.4 1.4H3.2c-.8 0-1.4-.6-1.4-1.4v-1.8c0-.8.6-1.4 1.4-1.4z"/></svg>';

  let maskotVarsayilani = 'normal';
  let maskotSaati = null;
  let atildiMi = false;
  function maskotGoster(ifade, sure) {
    maskotYeri.innerHTML = D.maskot(ifade);
    clearTimeout(maskotSaati);
    if (sure) maskotSaati = setTimeout(() => maskotGoster(maskotVarsayilani === 'uykulu' && atildiMi ? 'normal' : maskotVarsayilani), sure);
  }

  /* ----- Ayarlar ----- */
  const kayit = D.depo.oku('masa', null);
  if (kayit && typeof kayit === 'object') {
    if (kayit.kisi) kisiGirdi.value = Math.min(20, Math.max(1, kayit.kisi));
    const s = form.querySelector(`input[name="sure"][value="${kayit.sure}"]`); if (s) s.checked = true;
    const a = form.querySelector(`input[name="agirlik"][value="${kayit.agirlik || ''}"]`); if (a) a.checked = true;
  }
  // Dolaptan "Zar at" ile gelindiyse oradaki süzgeçler masayı kurar
  const up = new URLSearchParams(location.search);
  const k0 = parseInt(up.get('kisi'), 10);
  if (k0 >= 1 && k0 <= 20) kisiGirdi.value = k0;
  if (up.has('sure')) { const s = form.querySelector(`input[name="sure"][value="${CSS.escape(up.get('sure'))}"]`); if (s) s.checked = true; }
  if (up.has('agirlik')) { const a = form.querySelector(`input[name="agirlik"][value="${CSS.escape(up.get('agirlik'))}"]`); if (a) a.checked = true; }
  const kisiSayisi = () => Math.min(20, Math.max(1, parseInt(kisiGirdi.value, 10) || 1));
  function ayarlar() {
    return {
      kisi: kisiSayisi(),
      sure: Number((form.querySelector('input[name="sure"]:checked') || {}).value || 0),
      agirlik: (form.querySelector('input[name="agirlik"]:checked') || {}).value || ''
    };
  }
  const uyanlar = (a) => D.oyunlar
    .filter((o) => D.oyunUyar(o, { kisi: a.kisi, sure: a.sure, agirliklar: a.agirlik ? [a.agirlik] : [] }))
    .sort((x, y) => D.siralayici.compare(x.ad, y.ad));
  const dolapAdresi = (a) => {
    const p = new URLSearchParams();
    p.set('kisi', a.kisi);
    if (a.sure) p.set('sure', a.sure);
    if (a.agirlik) p.set('agirlik', a.agirlik);
    return 'dolap.html?' + p.toString();
  };

  /* ----- Piyonlar: her biri bir oyuncu ----- */
  let oncekiKisi = 0;
  function piyonlariCiz() {
    const n = kisiSayisi();
    let html = '';
    for (let i = 0; i < PIYON_YERI; i++) {
      const dolu = i < n;
      const yeni = dolu && i >= oncekiKisi && oncekiKisi > 0;
      html += `<span class="piyon" data-i="${i}" data-renk="${RENKLER[i % 4]}"${dolu ? ' data-dolu' : ''}${yeni ? ' data-yeni' : ''} title="${i + 1} kişi">${PIYON}</span>`;
    }
    if (n > PIYON_YERI) html += `<span class="piyonlar__fazla">+${n - PIYON_YERI}</span>`;
    piyonlar.innerHTML = html;
    oncekiKisi = n;
    $$('[data-kisi-degis]', form).forEach((b) => { b.disabled = (b.dataset.kisiDegis === '-1' && n <= 1) || (b.dataset.kisiDegis === '1' && n >= 20); });
  }
  piyonlar.addEventListener('click', (e) => {
    const p = e.target.closest('.piyon');
    if (!p) return;
    const i = Number(p.dataset.i);
    const n = kisiSayisi();
    kisiGirdi.value = i === n - 1 && n > 1 ? i : i + 1;
    D.ses.cal('tas');
    guncelle();
  });
  $$('[data-kisi-degis]', form).forEach((b) => b.addEventListener('click', () => {
    kisiGirdi.value = Math.min(20, Math.max(1, kisiSayisi() + Number(b.dataset.kisiDegis)));
    D.ses.cal('tas');
    guncelle();
  }));
  kisiGirdi.addEventListener('change', () => { kisiGirdi.value = kisiSayisi(); guncelle(); });
  kisiGirdi.addEventListener('input', () => { if (kisiGirdi.value !== '') guncelle(); });
  form.addEventListener('change', (e) => { if (e.target.name === 'sure' || e.target.name === 'agirlik') { D.ses.cal('tas'); guncelle(); } });
  form.addEventListener('submit', (e) => { e.preventDefault(); zarAt({ kaynak: 'form' }); });

  /* ----- Deste: uyan oyun sayısı kadar kart ----- */
  function desteyiCiz(n) {
    const g = Math.min(n, 14);
    let html = '';
    for (let i = 0; i < g; i++) {
      const aci = ((i * 37) % 7) - 3;
      html += `<span class="deste__kart kart-arkasi" style="transform:translate(${-i * 1.6}px, ${-i * 1.6}px) rotate(${aci * 0.6}deg);z-index:${i}"></span>`;
    }
    html += `<span class="deste__sayi">${n}</span>`;
    deste.innerHTML = html;
  }

  function guncelle() {
    const a = ayarlar();
    piyonlariCiz();
    const liste = uyanlar(a);
    desteyiCiz(liste.length);
    uyanMetni.innerHTML = liste.length
      ? `Bu masaya uyan <b>${liste.length}</b> oyun var.`
      : 'Bu masaya uyan oyun <b>yok</b>. Bir ayarı gevşet.';
    uyanBag.href = dolapAdresi(a);
    uyanBag.hidden = !liste.length;
    D.depo.yaz('masa', a);
  }

  /* ----- Zarlar ----- */
  const YUZ_SINIF = { 1: 'on', 2: 'ust', 3: 'sag', 4: 'sol', 5: 'alt', 6: 'arka' };
  const YUZ_ACI = { 1: [0, 0], 2: [-90, 0], 3: [0, -90], 4: [0, 90], 5: [90, 0], 6: [0, 180] };
  const zarlar = [0, 1].map((i) => {
    const yer = document.createElement('div');
    yer.className = 'zar-yer';
    yer.dataset.zar = i;
    let yuzler = '';
    for (let n = 1; n <= 6; n++) yuzler += `<span class="zar__yuz zar__yuz--${YUZ_SINIF[n]}">${D.yuzHTML(n)}</span>`;
    yer.innerHTML = `<div class="zar-golge"></div><div class="zar">${yuzler}</div>`;
    tepsi.append(yer);
    return { yer, kup: yer.querySelector('.zar'), golge: yer.querySelector('.zar-golge'), x: 0, y: 0, rx: 0, ry: 180, rz: i ? 12 : -8, deger: 6 };
  });
  const boyut = () => zarlar[0].yer.offsetWidth || 64;
  const rot = (z) => `rotateZ(${z.rz}deg) rotateX(${z.rx}deg) rotateY(${z.ry}deg)`;
  const yerlestir = (z, olcek = 1) => { z.yer.style.transform = `translate(${z.x}px, ${z.y}px) scale(${olcek})`; };
  function baslangicKonumu() {
    const W = tepsi.clientWidth, H = tepsi.clientHeight, S = boyut();
    zarlar[0].x = W * 0.36 - S / 2; zarlar[0].y = H * 0.48 - S / 2;
    zarlar[1].x = W * 0.62 - S / 2; zarlar[1].y = H * 0.40 - S / 2;
    zarlar.forEach((z) => { yerlestir(z); z.kup.style.transform = rot(z); });
  }
  function sinirla() {
    const W = tepsi.clientWidth, H = tepsi.clientHeight, S = boyut(), m = 12;
    zarlar.forEach((z) => { z.x = Math.min(Math.max(m, z.x), W - S - m); z.y = Math.min(Math.max(m, z.y), H - S - m); yerlestir(z); });
  }
  let boyutSaati;
  window.addEventListener('resize', () => { clearTimeout(boyutSaati); boyutSaati = setTimeout(sinirla, 120); });

  function sonKonumlar(firlatma) {
    const W = tepsi.clientWidth, H = tepsi.clientHeight, S = boyut(), m = 14;
    const rastgele = () => ({ x: m + Math.random() * (W - S - 2 * m), y: m + Math.random() * (H - S - 2 * m) });
    let a, b, deneme = 0;
    do {
      if (firlatma) {
        const k = 260;
        a = { x: Math.min(Math.max(m, firlatma.x + firlatma.vx * k), W - S - m), y: Math.min(Math.max(m, firlatma.y + firlatma.vy * k), H - S - m) };
        b = { x: Math.min(Math.max(m, a.x + (Math.random() - 0.5) * S * 3), W - S - m), y: Math.min(Math.max(m, a.y + (Math.random() - 0.5) * S * 2.4), H - S - m) };
      } else { a = rastgele(); b = rastgele(); }
      deneme++;
    } while (Math.hypot(a.x - b.x, a.y - b.y) < S * 1.35 && deneme < 40);
    return [a, b];
  }

  function yolKareleri(bas, son, sure) {
    const OFSET = [0, 0.26, 0.42, 0.58, 0.7, 0.82, 1];
    const ILERLEME = [0, 0.5, 0.66, 0.8, 0.88, 0.96, 1];
    const YUKSEK = [1, 0, 0.42, 0, 0.15, 0, 0];
    const egri = (i) => (i >= OFSET.length - 1 ? 'linear' : YUKSEK[i + 1] < YUKSEK[i] ? 'cubic-bezier(.55,0,1,.45)' : YUKSEK[i + 1] > YUKSEK[i] ? 'cubic-bezier(0,.55,.45,1)' : 'cubic-bezier(.2,.7,.3,1)');
    const dx = son.x - bas.x, dy = son.y - bas.y;
    const uzunluk = Math.hypot(dx, dy) || 1;
    const nx = -dy / uzunluk, ny = dx / uzunluk;
    const bukul = (Math.random() - 0.5) * uzunluk * 0.3;
    const yer = OFSET.map((o, i) => {
      const t = ILERLEME[i];
      const b = Math.sin(Math.PI * t) * bukul;
      return { offset: o, easing: egri(i), transform: `translate(${bas.x + dx * t + nx * b}px, ${bas.y + dy * t + ny * b}px) scale(${1 + YUKSEK[i] * 0.55})` };
    });
    const golge = OFSET.map((o, i) => ({ offset: o, easing: egri(i), opacity: 0.55 - YUKSEK[i] * 0.3, transform: `translate(${4 + YUKSEK[i] * 26}px, ${7 + YUKSEK[i] * 36}px) scale(${1 + YUKSEK[i] * 0.3})` }));
    return { yer, golge, carpismalar: [OFSET[1], OFSET[3], OFSET[5]].map((o) => (o * sure) / 1000) };
  }

  function canlandir(degerler, firlatma) {
    const hedefler = sonKonumlar(firlatma);
    const S = boyut();
    const W = tepsi.clientWidth, H = tepsi.clientHeight;
    const sure = 1150;
    const sozler = [];
    const carpismaZamanlari = [];
    zarlar.forEach((z, i) => {
      const [bx, by] = YUZ_ACI[degerler[i]];
      const isaret = () => (Math.random() < 0.5 ? -1 : 1);
      const hedefRot = { rx: bx + 360 * (2 + Math.floor(Math.random() * 2)) * isaret(), ry: by + 360 * (1 + Math.floor(Math.random() * 2)) * isaret(), rz: Math.round((Math.random() - 0.5) * 60) };
      const son = hedefler[i];
      let bas;
      if (firlatma) bas = i === firlatma.i ? { x: z.x, y: z.y } : { x: z.x, y: z.y };
      else bas = { x: W - S * (i ? 1.9 : 0.8) + Math.random() * 16, y: H + S * (i ? 0.05 : 0.3) };
      const gecikme = i * 70;
      if (D.azHareket()) {
        z.x = son.x; z.y = son.y; z.rx = bx; z.ry = by; z.rz = hedefRot.rz; z.deger = degerler[i];
        yerlestir(z); z.kup.style.transform = rot(z);
        return;
      }
      const k = yolKareleri(bas, son, sure);
      if (i === 0) carpismaZamanlari.push(...k.carpismalar);
      const a1 = z.yer.animate(k.yer, { duration: sure, delay: gecikme, fill: 'both' });
      z.golge.animate(k.golge, { duration: sure, delay: gecikme, fill: 'both' });
      const a2 = z.kup.animate([{ transform: rot(z) }, { transform: `rotateZ(${hedefRot.rz}deg) rotateX(${hedefRot.rx}deg) rotateY(${hedefRot.ry}deg)` }], { duration: sure * 0.92, delay: gecikme, easing: 'cubic-bezier(.15,.55,.25,1)', fill: 'both' });
      sozler.push(Promise.all([a1.finished, a2.finished]).then(() => {
        z.x = son.x; z.y = son.y; z.rx = bx; z.ry = by; z.rz = hedefRot.rz; z.deger = degerler[i];
        yerlestir(z); z.kup.style.transform = rot(z);
        z.golge.style.transform = ''; z.golge.style.opacity = '';
        z.yer.getAnimations().concat(z.kup.getAnimations(), z.golge.getAnimations()).forEach((an) => an.cancel());
      }).catch(() => {}));
    });
    if (!D.azHareket()) {
      D.ses.cal('zar', carpismaZamanlari.concat(carpismaZamanlari.map((t) => t + 0.07)).sort());
      carpismaZamanlari.forEach((t, i) => setTimeout(() => D.titret(i ? 8 : 16), t * 1000));
    } else {
      D.ses.cal('zar', [0]);
    }
    return Promise.all(sozler);
  }

  /* ----- Atış ----- */
  let atiliyor = false;
  let sonOyun = null;
  async function zarAt({ zorla = null, cagri = null, firlatma = null } = {}) {
    if (atiliyor) return;
    atiliyor = true;
    atildiMi = true;
    atDugmesi.setAttribute('aria-disabled', 'true');
    tepsi.setAttribute('data-atildi', '');
    maskotGoster('saskin');
    const degerler = zorla || [D.zarAt(), D.zarAt()];
    await canlandir(degerler, firlatma);
    atiliyor = false;
    atDugmesi.removeAttribute('aria-disabled');
    sonucuGoster(degerler, { cagri, hile: !!zorla });
    D.skor.isaretle('zar');
  }
  D.masaZarAt = (secenek = {}) => {
    // Tepsi ekranda değilse önce tepsiyi ortala; zarın düştüğü yer görünmeli
    const r = tepsi.getBoundingClientRect();
    if (r.top < 60 || r.bottom > window.innerHeight) {
      tepsi.scrollIntoView({ behavior: D.azHareket() ? 'auto' : 'smooth', block: 'center' });
    }
    zarAt(secenek);
  };

  function gevsetmeOnerileri(a) {
    const oneriler = [];
    if (a.agirlik) {
      const n = uyanlar({ ...a, agirlik: '' }).length;
      if (n) oneriler.push({ metin: `Ağırlık fark etmesin`, n, uygula: () => { form.querySelector('input[name="agirlik"][value=""]').checked = true; } });
    }
    const sureler = [15, 30, 45, 60, 90, 0];
    if (a.sure) {
      const sonraki = sureler.slice(sureler.indexOf(a.sure) + 1).find((s) => uyanlar({ ...a, sure: s }).length);
      if (sonraki !== undefined) {
        const n = uyanlar({ ...a, sure: sonraki }).length;
        oneriler.push({ metin: sonraki ? `Vakti ${sonraki} dakikaya çıkar` : 'Süre fark etmesin', n, uygula: () => { form.querySelector(`input[name="sure"][value="${sonraki}"]`).checked = true; } });
      }
    }
    for (let fark = 1; fark < 20; fark++) {
      const aday = [a.kisi - fark, a.kisi + fark].find((k) => k >= 1 && k <= 20 && uyanlar({ ...a, kisi: k }).length);
      if (aday) {
        const n = uyanlar({ ...a, kisi: aday }).length;
        oneriler.push({ metin: `${aday} kişi olun`, n, uygula: () => { kisiGirdi.value = aday; } });
        break;
      }
    }
    return oneriler;
  }

  function sonucuGoster([a, b], { cagri, hile }) {
    const ay = ayarlar();
    const liste = uyanlar(ay);
    const duses = a === 6 && b === 6;
    if (!liste.length) {
      const oneriler = gevsetmeOnerileri(ay);
      sonucKutusu.innerHTML = `<div class="sonuc-bos">${D.maskot('saskin')}<p><strong>Bu masaya uyan oyun dolapta yok.</strong> Zar ${a} ve ${b} geldi ama seçecek kart kalmadı.</p>
        <div class="dugme-sirasi">${oneriler.map((o, i) => `<button class="dugme dugme--ince" type="button" data-gevset="${i}">${esc(o.metin)} (+${o.n})</button>`).join('')}</div></div>`;
      $$('[data-gevset]', sonucKutusu).forEach((btn) => btn.addEventListener('click', () => { oneriler[Number(btn.dataset.gevset)].uygula(); guncelle(); sonucKutusu.innerHTML = ''; atDugmesi.focus(); }));
      duyuru.textContent = `Zarlar ${a} ve ${b}. Bu ayarlara uyan oyun yok. Gevşetme önerileri listelendi.`;
      maskotGoster('saskin', 2400);
      return;
    }
    const sira = ((a - 1) * 6 + (b - 1)) % liste.length;
    const o = liste[sira];
    const tur = D.turler[o.tur] || { ad: '' };
    let not = '';
    if (hile) not = `${cagri || 'Hileli zar'}! Zar emrine amade. Skor kâğıdına hile olarak yazıldı.`;
    else if (duses) not = 'Düşeş! Bu akşamın oyununu sen seçtin.';
    else if (a === 1 && b === 1) not = 'Hepyek. Zar küçük geldi, oyun değil.';
    else if (sonOyun === o.id) not = 'Zar ısrar ediyor.';
    sonOyun = o.id;
    sonucKutusu.innerHTML = `<article class="sonuc-karti" aria-labelledby="sonuc-adi">
      <div class="sonuc-karti__ic">
        <div class="sonuc-karti__on">
          ${D.ornekDamgasi(o)}
          <p class="sonuc-karti__zar">${D.yuzHTML(a)}${D.yuzHTML(b)}<span>${a} ve ${b} geldi</span></p>
          <p class="etiket-tur">${esc(tur.ad)} · ${liste.length} oyundan ${sira + 1}.</p>
          <h3 class="sonuc-karti__ad" id="sonuc-adi"><a href="dolap.html?oyun=${encodeURIComponent(o.id)}">${esc(o.ad)}</a></h3>
          <p class="kucuk">${esc(o.kisa)}</p>
          <p class="bilgiler kucuk">${D.oyunBilgileri(o)}</p>
          ${not ? `<p class="sonuc-karti__not">${esc(not)}</p>` : ''}
          <div class="dugme-sirasi"><a class="dugme dugme--ince" href="dolap.html?oyun=${encodeURIComponent(o.id)}">Kuralı oku</a><button class="kutu__ayrac" type="button" data-ayrac="${esc(o.id)}" aria-pressed="${D.ayraclar.var(o.id)}" title="Ayraç koy">${D.simge('ayrac')}<span class="gorunmez">${esc(o.ad)} için ayraç</span></button></div>
        </div>
        <div class="sonuc-karti__arka kart-arkasi" aria-hidden="true"></div>
      </div>
    </article>`;
    if (!D.azHareket()) {
      $('.sonuc-karti__ic', sonucKutusu).animate([
        { transform: 'translate(40px, 30px) rotateY(180deg) rotateZ(8deg)', opacity: 0.4 },
        { transform: 'translate(0, -10px) rotateY(60deg) rotateZ(2deg)', opacity: 1, offset: 0.6 },
        { transform: 'translate(0, 0) rotateY(0deg) rotateZ(0deg)', opacity: 1 }
      ], { duration: 620, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
    D.ses.cal('kart');
    duyuru.textContent = `Zarlar ${a} ve ${b}. ${duses ? 'Düşeş! ' : ''}Önerimiz: ${o.ad}. ${D.oyuncuMetni(o)} kişi, ${D.sureMetni(o)}.`;
    if (duses) {
      dusesKutla(hile);
      if (!hile) D.skor.isaretle('duses');
    } else {
      maskotGoster(a === 1 && b === 1 ? 'saskin' : 'normal', 1600);
    }
  }

  function dusesKutla(hile) {
    D.ses.cal('duses');
    D.titret([30, 60, 30, 60, 90]);
    maskotGoster('mutlu', 3400);
    const d = document.createElement('div');
    d.className = 'duses-damgasi';
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = `Düşeş<small>${hile ? 'hileli ama geçerli' : 'otuz altıda bir'}</small>`;
    tepsi.append(d);
    if (!D.azHareket()) {
      d.animate([
        { transform: 'translate(-50%, -50%) rotate(-9deg) scale(2.4)', opacity: 0 },
        { transform: 'translate(-50%, -50%) rotate(-9deg) scale(.94)', opacity: 1, offset: 0.55 },
        { transform: 'translate(-50%, -50%) rotate(-9deg) scale(1)', opacity: 1 }
      ], { duration: 520, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
    setTimeout(() => {
      if (D.azHareket()) { d.remove(); return; }
      d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).finished.then(() => d.remove());
    }, 2600);
  }

  atDugmesi.addEventListener('click', () => { if (atDugmesi.getAttribute('aria-disabled') !== 'true') zarAt(); });

  /* ----- Zarı tut ve fırlat (sürükleme isteğe bağlı; düğme her zaman var) ----- */
  let tutulan = null;
  tepsi.addEventListener('pointerdown', (e) => {
    const yer = e.target.closest('.zar-yer');
    if (!yer || atiliyor) return;
    e.preventDefault();
    const z = zarlar[Number(yer.dataset.zar)];
    const r = tepsi.getBoundingClientRect();
    yer.setPointerCapture(e.pointerId);
    tutulan = { z, id: e.pointerId, dx: e.clientX - r.left - z.x, dy: e.clientY - r.top - z.y, ornek: [{ x: e.clientX, y: e.clientY, t: performance.now() }], hareket: 0 };
    yer.setAttribute('data-tutuluyor', '');
    yerlestir(z, 1.12);
  });
  tepsi.addEventListener('pointermove', (e) => {
    if (!tutulan || e.pointerId !== tutulan.id) return;
    const r = tepsi.getBoundingClientRect();
    const S = boyut(), m = 6;
    const z = tutulan.z;
    const yeniX = Math.min(Math.max(m, e.clientX - r.left - tutulan.dx), r.width - S - m);
    const yeniY = Math.min(Math.max(m, e.clientY - r.top - tutulan.dy), r.height - S - m);
    tutulan.hareket += Math.hypot(yeniX - z.x, yeniY - z.y);
    z.x = yeniX; z.y = yeniY;
    yerlestir(z, 1.12);
    tutulan.ornek.push({ x: e.clientX, y: e.clientY, t: performance.now() });
    if (tutulan.ornek.length > 6) tutulan.ornek.shift();
  });
  const birak = (e) => {
    if (!tutulan || e.pointerId !== tutulan.id) return;
    const { z, ornek, hareket } = tutulan;
    z.yer.removeAttribute('data-tutuluyor');
    tutulan = null;
    yerlestir(z, 1);
    const ilk = ornek[0], son = ornek[ornek.length - 1];
    const dt = Math.max(16, son.t - ilk.t);
    const vx = (son.x - ilk.x) / dt, vy = (son.y - ilk.y) / dt;
    if (Math.hypot(vx, vy) > 0.35) zarAt({ firlatma: { i: Number(z.yer.dataset.zar), x: z.x, y: z.y, vx, vy } });
    else if (hareket < 6) zarAt();
  };
  tepsi.addEventListener('pointerup', birak);
  tepsi.addEventListener('pointercancel', birak);
  tepsi.addEventListener('click', (e) => { if (!e.target.closest('.zar-yer') && !atiliyor && !e.target.closest('.duses-damgasi')) zarAt(); });

  /* ----- Telefonu sallayarak at ----- */
  const sallaKutusu = $('[data-salla-kutusu]');
  const sallaGirdi = $('[data-salla]');
  let sonG = null, sarsinti = 0, sarsintiSaati = 0, sonAtis = 0;
  const salla = (e) => {
    const a = e.accelerationIncludingGravity;
    if (!a || a.x == null) return;
    const g = Math.hypot(a.x, a.y, a.z);
    if (sonG !== null && Math.abs(g - sonG) > 13) {
      const t = performance.now();
      sarsinti = t - sarsintiSaati < 600 ? sarsinti + 1 : 1;
      sarsintiSaati = t;
      if (sarsinti >= 2 && t - sonAtis > 1600 && !atiliyor) { sonAtis = t; sarsinti = 0; zarAt(); }
    }
    sonG = g;
  };
  if ('DeviceMotionEvent' in window && window.matchMedia('(pointer: coarse)').matches) {
    sallaKutusu.hidden = false;
    sallaGirdi.addEventListener('change', async () => {
      if (sallaGirdi.checked) {
        if (typeof DeviceMotionEvent.requestPermission === 'function') {
          try {
            if (await DeviceMotionEvent.requestPermission() !== 'granted') throw new Error('izin yok');
          } catch (err) {
            sallaGirdi.checked = false;
            D.bildir('Hareket sensörü izni verilmedi. Düğmeyle atmaya devam.');
            return;
          }
        }
        window.addEventListener('devicemotion', salla);
        D.bildir('Telefonu salla: zarlar atılır.');
      } else {
        window.removeEventListener('devicemotion', salla);
      }
    });
  }

  /* =====================================================================
     3. Sıradaki turlar ve haftanın seçkisi
     ===================================================================== */
  function yaklasanlariCiz() {
    const yer = $('[data-yaklasanlar]');
    if (!yer) return;
    const simdi = D.simdi();
    const liste = D.siraliEtkinlikler().filter((e) => new Date(e.bitis) > simdi).slice(0, 3);
    yer.innerHTML = liste.length
      ? liste.map((e) => D.etkinlikSatiri(e, { simdi, baslikSeviyesi: 3 })).join('')
      : '<li class="kucuk ikincil">Takvimde yaklaşan buluşma yok. Kulüp yeni tarih girince burada görünür.</li>';
  }
  function seckiyiCiz() {
    const yer = $('[data-secki]');
    if (!yer) return;
    const secki = D.karistir(D.oyunlar, D.haftaNumarasi(D.simdi())).slice(0, 6);
    yer.innerHTML = secki.map((o) => D.oyunKutusu(o, { baslikSeviyesi: 3 })).join('');
  }

  /* ----- Başlat ----- */
  function basla() {
    durumCiz();
    baslangicKonumu();
    guncelle();
    yaklasanlariCiz();
    seckiyiCiz();
    atDugmesi.disabled = false;
    sonucKutusu.innerHTML = '';
    setInterval(() => { durumCiz(); }, 30000);

    const p = new URLSearchParams(location.search);
    const cagri = p.get('cagri') && D.cagriBul(p.get('cagri'));
    if (p.get('at') === '1' || cagri) {
      p.delete('at'); p.delete('cagri');
      history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '') + location.hash);
      setTimeout(() => D.masaZarAt(cagri ? { zorla: cagri.zar, cagri: cagri.ad } : {}), 500);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
})();
