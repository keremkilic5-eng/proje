/* DÜŞEŞ · Dolap (Bölüm 2)
   Süzgeçler adres çubuğunda yaşar: bağlantıyı paylaşan, aynı rafı görür.
   Kutuya dokununca kural kartı açılır (?oyun=…); geri tuşu kartı kapatır. */
(function () {
  'use strict';
  const D = window.DUSES;
  const { $, $$, esc } = D;
  const form = $('[data-suzgecler]');
  if (!form) return;

  const ara = $('[data-arama]', form);
  const araTemizle = $('[data-arama-temizle]', form);
  const kisiGirdi = $('[data-kisi]', form);
  const kisiTemizle = $('[data-kisi-temizle]', form);
  const dolapta = $('[data-dolapta]', form);
  const ayracli = $('[data-ayracli]', form);
  const siralaSec = $('[data-sirala]');
  const kutular = $('[data-kutular]');
  const bos = $('[data-bos]');
  const sayi = $('[data-sonuc-sayi]');
  const duyuru = $('[data-sonuc-duyuru]');
  const etkin = $('[data-etkin]');
  const suzgecAc = $('[data-suzgec-ac]');

  /* Tür taşları veriden çizilir */
  $('[data-turler]', form).innerHTML = Object.entries(D.turler)
    .map(([id, t]) => `<label class="tas"><input type="checkbox" name="tur" value="${esc(id)}"><span class="tas__yuz">${esc(t.ad)}</span></label>`).join('');

  /* Kutu içeriği: sayılar veriden */
  const ist = $('[data-istatistik]');
  if (ist) {
    ist.innerHTML = `<li><b>${D.oyunlar.length}</b> oyun</li><li><b>${Object.keys(D.turler).length}</b> tür</li><li><b>${D.oyunlar.filter((o) => o.dolapta).length}</b> tanesi dolapta</li>`;
  }

  const durum = { q: '', kisi: 0, sure: 0, agirliklar: [], turler: [], dolap: false, ayrac: false, sirala: 'ad' };
  const AGIRLIK_ADI = { hafif: 'Hafif', orta: 'Orta', agir: 'Ağır' };
  const SIRALAR = ['ad', 'sure', 'hafif', 'kalabalik'];

  /* ---------- Adres ⇄ durum ⇄ form ---------- */
  function adrestenOku() {
    const p = new URLSearchParams(location.search);
    const liste = (ad) => p.getAll(ad).flatMap((v) => v.split(',')).map((v) => v.trim()).filter(Boolean);
    durum.q = (p.get('q') || '').slice(0, 60);
    const k = parseInt(p.get('kisi'), 10);
    durum.kisi = k >= 1 && k <= 20 ? k : 0;
    const s = Number(p.get('sure'));
    durum.sure = [15, 30, 45, 60, 90].includes(s) ? s : 0;
    durum.agirliklar = liste('agirlik').filter((a) => AGIRLIK_ADI[a]);
    durum.turler = liste('tur').filter((t) => D.turler[t]);
    durum.dolap = p.get('dolap') === '1';
    durum.ayrac = p.get('ayrac') === '1';
    durum.sirala = SIRALAR.includes(p.get('sirala')) ? p.get('sirala') : 'ad';
    return p.get('oyun');
  }
  function adres(oyun) {
    const p = new URLSearchParams();
    if (durum.q) p.set('q', durum.q);
    if (durum.kisi) p.set('kisi', durum.kisi);
    if (durum.sure) p.set('sure', durum.sure);
    if (durum.agirliklar.length) p.set('agirlik', durum.agirliklar.join(','));
    if (durum.turler.length) p.set('tur', durum.turler.join(','));
    if (durum.dolap) p.set('dolap', '1');
    if (durum.ayrac) p.set('ayrac', '1');
    if (durum.sirala !== 'ad') p.set('sirala', durum.sirala);
    if (oyun) p.set('oyun', oyun);
    const s = p.toString();
    return location.pathname + (s ? '?' + s : '');
  }
  function formaYaz() {
    ara.value = durum.q;
    kisiGirdi.value = durum.kisi || '';
    $$('input[name="sure"]', form).forEach((i) => { i.checked = Number(i.value) === durum.sure; });
    $$('input[name="agirlik"]', form).forEach((i) => { i.checked = durum.agirliklar.includes(i.value); });
    $$('input[name="tur"]', form).forEach((i) => { i.checked = durum.turler.includes(i.value); });
    dolapta.checked = durum.dolap;
    ayracli.checked = durum.ayrac;
    siralaSec.value = durum.sirala;
  }
  function formdanOku() {
    durum.q = ara.value.trim().slice(0, 60);
    const k = parseInt(kisiGirdi.value, 10);
    durum.kisi = k >= 1 ? Math.min(20, k) : 0;
    durum.sure = Number((form.querySelector('input[name="sure"]:checked') || {}).value || 0);
    durum.agirliklar = $$('input[name="agirlik"]:checked', form).map((i) => i.value);
    durum.turler = $$('input[name="tur"]:checked', form).map((i) => i.value);
    durum.dolap = dolapta.checked;
    durum.ayrac = ayracli.checked;
    durum.sirala = siralaSec.value;
  }

  /* ---------- Süz ve sırala ---------- */
  const uyanlar = (d) => D.oyunlar.filter((o) => D.oyunUyar(o, { kisi: d.kisi, sure: d.sure, agirliklar: d.agirliklar, turler: d.turler, dolap: d.dolap, ayrac: d.ayrac, q: d.q }));
  const ada = (a, b) => D.siralayici.compare(a.ad, b.ad);
  const SIRALAYICI = {
    ad: ada,
    sure: (a, b) => D.ortalamaSure(a) - D.ortalamaSure(b) || ada(a, b),
    hafif: (a, b) => a.agirlik - b.agirlik || ada(a, b),
    kalabalik: (a, b) => b.oyuncu.max - a.oyuncu.max || ada(a, b)
  };

  /* Etkin süzgeçler: her biri tek dokunuşla kalkar */
  function etkinler() {
    const l = [];
    if (durum.q) l.push({ ad: `Arama: “${durum.q}”`, kaldir: (d) => { d.q = ''; } });
    if (durum.kisi) l.push({ ad: `${durum.kisi} kişi`, kaldir: (d) => { d.kisi = 0; } });
    if (durum.sure) l.push({ ad: `En çok ${durum.sure} dk`, kaldir: (d) => { d.sure = 0; } });
    durum.agirliklar.forEach((a) => l.push({ ad: AGIRLIK_ADI[a], kaldir: (d) => { d.agirliklar = d.agirliklar.filter((x) => x !== a); } }));
    durum.turler.forEach((t) => l.push({ ad: D.turler[t].ad, kaldir: (d) => { d.turler = d.turler.filter((x) => x !== t); } }));
    if (durum.dolap) l.push({ ad: 'Yalnızca dolapta', kaldir: (d) => { d.dolap = false; } });
    if (durum.ayrac) l.push({ ad: 'Yalnızca ayraçlılar', kaldir: (d) => { d.ayrac = false; } });
    return l;
  }
  const kopya = () => ({ ...durum, agirliklar: durum.agirliklar.slice(), turler: durum.turler.slice() });

  let duyuruSaati = null;
  let sonSayi = -1;
  function ciz({ adresiYaz = true } = {}) {
    const liste = uyanlar(durum).sort(SIRALAYICI[durum.sirala]);
    kutular.innerHTML = liste.map((o) => D.oyunKutusu(o, { sorgu: durum.q, baslikSeviyesi: 3 })).join('');
    kutular.hidden = !liste.length;
    sayi.innerHTML = `<b>${liste.length}</b> oyun${liste.length !== D.oyunlar.length ? ` <span class="ikincil">/ ${D.oyunlar.length}</span>` : ''}`;

    const e = etkinler();
    etkin.innerHTML = e.map((s, i) => `<button class="etkin-suzgec" type="button" data-kaldir="${i}">${esc(s.ad)}${D.simge('kapat')}<span class="gorunmez"> süzgecini kaldır</span></button>`).join('')
      + (e.length > 1 ? '<button class="dugme dugme--metin kucuk" type="button" data-hepsini-kaldir>Hepsini kaldır</button>' : '');
    $$('[data-kaldir]', etkin).forEach((b) => b.addEventListener('click', () => {
      e[Number(b.dataset.kaldir)].kaldir(durum);
      formaYaz(); ciz();
      (etkin.querySelector('[data-kaldir]') || ara).focus();
    }));
    const hepsi = $('[data-hepsini-kaldir]', etkin);
    if (hepsi) hepsi.addEventListener('click', sifirla);

    suzgecAc.querySelector('[data-suzgec-sayi]').textContent = e.length ? ` (${e.length})` : '';
    // "Zar at" bağlantısı aynı masayı kurar: kişi, süre ve tek seçili ağırlık zarlara taşınır
    const masaya = $('[data-masaya]');
    if (masaya) {
      const p = new URLSearchParams();
      if (durum.kisi) p.set('kisi', durum.kisi);
      if (durum.sure) p.set('sure', durum.sure);
      if (durum.agirliklar.length === 1) p.set('agirlik', durum.agirliklar[0]);
      masaya.href = 'index.html' + (p.toString() ? '?' + p : '') + '#masa';
    }
    araTemizle.hidden = !durum.q;
    kisiTemizle.hidden = !durum.kisi;
    $$('[data-kisi-degis]', form).forEach((b) => { b.disabled = (b.dataset.kisiDegis === '-1' && !durum.kisi) || (b.dataset.kisiDegis === '1' && durum.kisi >= 20); });

    bos.hidden = liste.length > 0;
    if (!liste.length) bosCiz(e);

    if (adresiYaz) history.replaceState(history.state, '', adres(acikOyun));
    if (liste.length !== sonSayi) {
      sonSayi = liste.length;
      clearTimeout(duyuruSaati);
      duyuruSaati = setTimeout(() => { duyuru.textContent = liste.length ? `${liste.length} oyun listeleniyor.` : 'Bu süzgeçlere uyan oyun yok.'; }, 700);
    }
  }

  /* Boş raf: neden boş olduğunu ve neyi gevşetirsen ne kadar dolacağını söyler */
  function bosCiz(e) {
    const oneriler = e.map((s, i) => {
      const d = kopya(); s.kaldir(d);
      return { i, ad: s.ad, n: uyanlar(d).length };
    }).filter((o) => o.n > 0).sort((a, b) => b.n - a.n).slice(0, 3);
    const yalnizAyrac = durum.ayrac && !D.ayraclar.liste().length;
    bos.innerHTML = `${D.maskot('saskin')}
      <div class="bos-durum__metin">
        <h3 class="baslik-3">Bu rafta kutu kalmadı.</h3>
        <p>${yalnizAyrac ? 'Henüz hiçbir oyuna ayraç koymadın. Beğendiğin kutunun sağındaki ayraca dokun.' : 'Seçtiğin süzgeçlerin hepsine birden uyan oyun dolapta yok. Birini gevşetince raf yeniden dolar:'}</p>
        ${oneriler.length ? `<div class="dugme-sirasi">${oneriler.map((o) => `<button class="dugme dugme--ince" type="button" data-gevset="${o.i}">“${esc(o.ad)}” kalksın <span class="ikincil">(+${o.n})</span></button>`).join('')}</div>` : ''}
        <p class="kucuk ikincil">Ya da <a href="index.html#masa">masaya dön</a>, kararı zara bırak.</p>
      </div>`;
    $$('[data-gevset]', bos).forEach((b) => b.addEventListener('click', () => {
      e[Number(b.dataset.gevset)].kaldir(durum);
      formaYaz(); ciz();
      ara.focus();
    }));
  }

  function sifirla() {
    Object.assign(durum, { q: '', kisi: 0, sure: 0, agirliklar: [], turler: [], dolap: false, ayrac: false, sirala: 'ad' });
    formaYaz(); ciz();
    ara.focus();
  }

  /* ---------- Etkileşimler ---------- */
  let araSaati = null;
  ara.addEventListener('input', () => { clearTimeout(araSaati); araSaati = setTimeout(() => { formdanOku(); ciz(); }, 120); });
  ara.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); const ilk = $('[data-oyun-ac]', kutular); if (ilk) ilk.focus(); }
  });
  araTemizle.addEventListener('click', () => { ara.value = ''; formdanOku(); ciz(); ara.focus(); });
  form.addEventListener('change', (e) => {
    if (e.target === ara) return;
    if (e.target.matches('input[type="radio"], input[type="checkbox"]')) D.ses.cal('tas');
    formdanOku(); ciz();
  });
  siralaSec.addEventListener('change', () => { formdanOku(); ciz(); });
  form.addEventListener('submit', (e) => { e.preventDefault(); formdanOku(); ciz(); });
  form.addEventListener('reset', (e) => { e.preventDefault(); sifirla(); });
  kisiGirdi.addEventListener('input', () => { formdanOku(); ciz(); });
  $$('[data-kisi-degis]', form).forEach((b) => b.addEventListener('click', () => {
    const fark = Number(b.dataset.kisiDegis);
    kisiGirdi.value = durum.kisi + fark >= 1 ? Math.min(20, durum.kisi + fark) : '';
    D.ses.cal('tas');
    formdanOku(); ciz();
  }));
  kisiTemizle.addEventListener('click', () => { kisiGirdi.value = ''; formdanOku(); ciz(); kisiGirdi.focus(); });

  suzgecAc.addEventListener('click', () => {
    const acik = suzgecAc.getAttribute('aria-expanded') === 'true';
    suzgecAc.setAttribute('aria-expanded', String(!acik));
    if (acik) form.setAttribute('data-kapali', ''); else { form.removeAttribute('data-kapali'); ara.focus(); }
  });

  document.addEventListener('duses:ayraclar', () => {
    if (durum.ayrac) ciz({ adresiYaz: false });
    $$('[data-ayrac-metin]').forEach((m) => { m.textContent = D.ayraclar.var(m.dataset.ayracMetin) ? 'Ayraçlı' : 'Ayraç koy'; });
  });

  /* ---------- Kural kartı (oyun ayrıntısı) ---------- */
  let acikOyun = null;
  // "En iyi" oyuncu sayısı veride dizi: [10, 11, 12] → "10–12"
  const enIyi = (o) => {
    const en = [].concat(o.oyuncu.en || []).filter((n) => Number.isFinite(n)).sort((a, b) => a - b);
    if (!en.length) return '';
    return en.length === 1 ? String(en[0]) : `${en[0]}–${en[en.length - 1]}`;
  };
  function kartHTML(o) {
    const tur = D.turler[o.tur] || { ad: o.tur };
    const benzer = D.oyunlar.filter((x) => x.tur === o.tur && x.id !== o.id).sort(ada);
    const ayracli = D.ayraclar.var(o.id);
    return `<article class="oyun-sayfasi" aria-labelledby="oyun-adi">
      <div class="etkinlik__ust"><span class="etiket-tur">${esc(tur.ad)}</span>${D.ornekDamgasi(o, 'Örnek veri')}</div>
      <h3 class="oyun-sayfasi__ad" id="oyun-adi">${esc(o.ad)}</h3>
      <p class="oyun-sayfasi__kisa">${esc(o.kisa)}</p>
      <dl class="yan-yuz">
        <div><dt>Oyuncu</dt><dd>${D.simge('piyon')}${D.oyuncuMetni(o)}${enIyi(o) ? `<span class="yan-yuz__not">En iyisi ${enIyi(o)} kişi</span>` : ''}</dd></div>
        <div><dt>Süre</dt><dd>${D.simge('kum')}${D.sureMetni(o)}</dd></div>
        <div><dt>Ağırlık</dt><dd>${D.yuzHTML(o.agirlik)}${D.agirlikAdi(o.agirlik)}<span class="gorunmez">, ${o.agirlik} / 5</span></dd></div>
        <div><dt>Dolapta</dt><dd>${o.dolapta ? 'Var' : 'Yok, getiren olursa'}</dd></div>
      </dl>
      <p>${esc(o.aciklama)}</p>
      ${o.etiketler.length ? `<ul class="etiketler" aria-label="Etiketler">${o.etiketler.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      <p>${o.kulupNotu ? esc(o.kulupNotu) : '<span class="bosluk">Kulüp notu: masada nasıl oynandığını kulüp ekleyecek</span>'}</p>
      <div class="dugme-sirasi">
        <button class="dugme dugme--ince" type="button" data-ayrac="${esc(o.id)}" aria-pressed="${ayracli}">${D.simge('ayrac')}<span data-ayrac-metin="${esc(o.id)}">${ayracli ? 'Ayraçlı' : 'Ayraç koy'}</span></button>
        <button class="dugme dugme--ince" type="button" data-kopyala="dolap.html?oyun=${encodeURIComponent(o.id)}">${D.simge('bag')}<span>Bağlantıyı kopyala</span></button>
      </div>
      ${benzer.length ? `<section aria-labelledby="benzer-baslik"><h4 class="ust-yazi" id="benzer-baslik">Aynı raftan</h4><p class="benzerler">${benzer.map((b) => `<a href="dolap.html?oyun=${encodeURIComponent(b.id)}" data-oyun-ac="${esc(b.id)}">${esc(b.ad)}</a>`).join('')}</p></section>` : ''}
    </article>`;
  }
  const panel = D.panelOlustur('oyun-paneli', 'Kural kartı', 'panel--oyun');
  let gecmisteVar = false;
  function oyunAc(id, { gecmiseYaz = true } = {}) {
    const o = D.oyunlar.find((x) => x.id === id);
    if (!o) return false;
    acikOyun = id;
    panel.querySelector('.panel__govde').innerHTML = kartHTML(o);
    panel.querySelector('.panel__govde').scrollTop = 0;
    if (gecmiseYaz) {
      if (panel.open) history.replaceState({ oyun: id }, '', adres(id));
      else { history.pushState({ oyun: id }, '', adres(id)); gecmisteVar = true; }
    }
    document.title = `${o.ad} · Dolap · Düşeş`;
    D.panelAc(panel);
    D.ses.cal('kart');
    D.skor.isaretle('oyun');
    return true;
  }
  panel.addEventListener('close', () => {
    if (!acikOyun) return;
    const id = acikOyun;
    acikOyun = null;
    document.title = 'Dolap · Düşeş';
    if (gecmisteVar) { gecmisteVar = false; history.back(); } else history.replaceState(null, '', adres());
    // Odak, açılan kutunun bağlantısına geri döner
    const bag = kutular.querySelector(`[data-oyun-ac="${CSS.escape(id)}"]`);
    if (bag) bag.focus();
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-oyun-ac]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (oyunAc(a.dataset.oyunAc)) e.preventDefault();
  });
  window.addEventListener('popstate', () => {
    const onceki = adres();
    const oyun = adrestenOku();
    // Yalnızca süzgeçler değiştiyse yeniden çiz; yoksa odak yerinde kalsın
    if (adres() !== onceki) { formaYaz(); ciz({ adresiYaz: false }); }
    if (oyun) { if (oyunAc(oyun, { gecmiseYaz: false })) return; }
    if (panel.open) { acikOyun = null; gecmisteVar = false; panel.close(); document.title = 'Dolap · Düşeş'; }
  });

  /* ---------- Başlat ---------- */
  const ilkOyun = adrestenOku();
  formaYaz();
  ciz();
  if (ilkOyun) oyunAc(ilkOyun, { gecmiseYaz: false }) && (acikOyun = ilkOyun);
  if (new URLSearchParams(location.search).get('ara') === '1') {
    history.replaceState(null, '', adres());
    form.removeAttribute('data-kapali');
    suzgecAc.setAttribute('aria-expanded', 'true');
    ara.focus();
  }
})();
