/* DÜŞEŞ · Katıl (Bölüm 4)
   Haber listesi formu: alan alan doğrulama, Türkçe hata mesajları, hata özeti,
   e-posta yazım önerisi ve dürüst bir prototip sonucu (hiçbir yere gönderilmez). */
(function () {
  'use strict';
  const D = window.DUSES;
  const { $, $$, esc } = D;
  const form = $('[data-katil-form]');
  if (!form) return;

  const ozet = $('[data-hata-ozeti]', form);
  const sonuc = $('[data-form-sonuc]', form);
  const gonder = $('[data-gonder]', form);
  const gonderYazi = $('.dugme__yazi', gonder);
  const hataDugmesi = $('[data-hata-dene]', form);
  const sayac = $('[data-sayac]', form);
  const notAlani = $('#not', form);
  const oneri = $('[data-oneri]', form);

  $('[data-tur-secimi]', form).innerHTML = Object.entries(D.turler)
    .map(([id, t]) => `<label class="tas"><input type="checkbox" name="turler" value="${esc(id)}"><span class="tas__yuz">${esc(t.ad)}</span></label>`).join('');

  /* ---------- Alanlar ve kuralları ---------- */
  const EPOSTA = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;
  const alanlar = [
    { el: $('#ad'), hata: $('#ad-hata'), kontrol: (el) => {
      const v = el.value.trim();
      if (!v) return 'Adını yaz; masada sana nasıl seslenelim?';
      if (v.length < 2) return 'Ad en az iki harf olmalı.';
      return '';
    } },
    { el: $('#eposta'), hata: $('#eposta-hata'), kontrol: (el) => {
      const v = el.value.trim();
      if (!v) return 'E-posta adresini yaz; masa haberleri oraya gidecek.';
      if (!v.includes('@')) return 'E-postada @ işareti eksik. Örnek: ad@ornek.com';
      if (!EPOSTA.test(v)) return 'Bu bir e-posta adresine benzemiyor. @ işaretinden sonra alan adı olmalı: ornek.com gibi.';
      return '';
    } },
    { el: $('#onay'), hata: $('#onay-hata'), kontrol: (el) => (el.checked ? '' : 'Devam etmek için onay kutusunu işaretle.') }
  ];
  const goster = (a, mesaj) => {
    a.hata.textContent = mesaj;
    a.hata.hidden = !mesaj;
    if (mesaj) a.el.setAttribute('aria-invalid', 'true'); else a.el.removeAttribute('aria-invalid');
  };
  alanlar.forEach((a) => {
    // İlk yazışta bağırmaz: alan bırakılınca kontrol eder, hata varsa yazdıkça düzelir
    a.el.addEventListener('blur', () => { if (a.el.value.trim() || a.dokunuldu) { a.dokunuldu = true; goster(a, a.kontrol(a.el)); } });
    a.el.addEventListener(a.el.type === 'checkbox' ? 'change' : 'input', () => {
      if (a.el.getAttribute('aria-invalid') === 'true' || a.el.type === 'checkbox') goster(a, a.dokunuldu ? a.kontrol(a.el) : '');
    });
  });

  /* ---------- E-posta yazım önerisi: gmial.com → gmail.com ---------- */
  const ALANLAR = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com', 'icloud.com', 'yandex.com', 'live.com'];
  const mesafe = (a, b) => {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  };
  const eposta = $('#eposta');
  eposta.addEventListener('blur', () => {
    const v = eposta.value.trim().toLowerCase();
    const i = v.lastIndexOf('@');
    oneri.hidden = true;
    if (i < 1) return;
    const alan = v.slice(i + 1);
    if (!alan || ALANLAR.includes(alan)) return;
    const aday = ALANLAR.map((x) => ({ x, m: mesafe(alan, x) })).sort((p, q) => p.m - q.m)[0];
    if (aday && aday.m > 0 && aday.m <= 2) {
      const duzgun = v.slice(0, i + 1) + aday.x;
      oneri.innerHTML = `<span><b>${esc(alan)}</b> yerine <b>${esc(aday.x)}</b> mi demek istedin?</span> <button class="dugme dugme--metin kucuk" type="button" data-oneri-kabul>Evet, düzelt</button>`;
      oneri.hidden = false;
      $('[data-oneri-kabul]', oneri).addEventListener('click', () => {
        eposta.value = duzgun;
        oneri.hidden = true;
        goster(alanlar[1], alanlar[1].kontrol(eposta));
        eposta.focus();
        D.ses.cal('kalem');
      });
    }
  });

  /* ---------- Karakter sayacı ---------- */
  const say = () => {
    const n = notAlani.value.length;
    sayac.textContent = `${n} / 300`;
    sayac.setAttribute('aria-live', n >= 260 ? 'polite' : 'off');
    sayac.style.color = n >= 280 ? 'var(--kirmizi)' : '';
  };
  notAlani.addEventListener('input', say);

  /* ---------- Hata durumunu dene ---------- */
  let hataVer = false;
  hataDugmesi.addEventListener('click', () => {
    hataVer = !hataVer;
    hataDugmesi.setAttribute('aria-pressed', String(hataVer));
    hataDugmesi.textContent = hataVer ? 'Sonraki gönderim hata verecek' : 'Gönderim hatasını dene';
  });

  /* ---------- Gönder ---------- */
  const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
  let gonderiliyor = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (gonderiliyor) return;
    const hatalar = alanlar.map((a) => { a.dokunuldu = true; const m = a.kontrol(a.el); goster(a, m); return m ? { a, m } : null; }).filter(Boolean);
    if (hatalar.length) {
      ozet.innerHTML = `<h3 class="baslik-3">Formda ${hatalar.length} eksik var</h3><ul>${hatalar.map((h) => `<li><a href="#${h.a.el.id}" data-alana-git="${h.a.el.id}">${esc(h.m)}</a></li>`).join('')}</ul>`;
      ozet.hidden = false;
      sonuc.innerHTML = '';
      ozet.focus();
      D.titret([20, 40, 20]);
      return;
    }
    ozet.hidden = true;
    gonderiliyor = true;
    gonder.dataset.yukleniyor = 'true';
    gonder.setAttribute('aria-disabled', 'true');
    gonderYazi.textContent = 'Deftere yazılıyor';
    sonuc.innerHTML = '';
    await bekle(D.azHareket() ? 300 : 1000);
    gonderiliyor = false;
    delete gonder.dataset.yukleniyor;
    gonder.removeAttribute('aria-disabled');
    gonderYazi.textContent = 'Deftere yaz';

    if (hataVer) {
      hataVer = false;
      hataDugmesi.setAttribute('aria-pressed', 'false');
      hataDugmesi.textContent = 'Gönderim hatasını dene';
      sonuc.innerHTML = `<div class="form-sonuc" data-tur="hata" tabindex="-1">
        <h3 class="baslik-3">Bağlantı koptu, form gitmedi.</h3>
        <p>Yazdıkların yerinde duruyor; hiçbirini yeniden yazman gerekmiyor. Biraz sonra tekrar dene.</p>
        <div class="dugme-sirasi"><button class="dugme" type="submit">Tekrar dene</button></div>
      </div>`;
      $('.form-sonuc', sonuc).focus();
      return;
    }

    const v = (id) => ($('#' + id, form).value || '').trim();
    const turler = $$('input[name="turler"]:checked', form).map((i) => D.turler[i.value].ad);
    const simdi = D.simdi();
    sonuc.innerHTML = `<div class="form-sonuc" tabindex="-1">
      <div class="dugme-sirasi">${D.maskot('mutlu')}<h3 class="baslik-3">Deftere yazıldı, postaya verilmedi.</h3></div>
      <p>Bu bir prototip: bilgilerin hiçbir yere gönderilmedi ve kaydedilmedi. Kulüp gerçek listeyi bağladığında aynı form, adını kulübün duyuru listesine ekleyecek. Deftere düşecek satır şöyle görünürdü:</p>
      <div class="defter">
        <p class="defter__baslik">Kulüp defteri · ${esc(D.tarih.uzun(simdi))} ${D.tarih.saat(simdi)}</p>
        <dl>
          <dt>Ad</dt><dd>${esc(v('ad'))}</dd>
          <dt>E-posta</dt><dd>${esc(v('eposta'))}</dd>
          <dt>Bölüm</dt><dd>${esc(v('bolum') || '–')}</dd>
          <dt>Türler</dt><dd>${esc(turler.join(', ') || '–')}</dd>
          <dt>Not</dt><dd>${esc(v('not') || '–')}</dd>
        </dl>
      </div>
      <div class="dugme-sirasi"><button class="dugme dugme--ince" type="button" data-form-temizle>Formu temizle</button><a class="capraz" href="takvim.html">Sıradaki masaya bak</a></div>
    </div>`;
    D.ses.cal('kalem');
    $('.form-sonuc', sonuc).focus();
  });

  form.addEventListener('click', (e) => {
    const git = e.target.closest('[data-alana-git]');
    if (git) { e.preventDefault(); const el = document.getElementById(git.dataset.alanaGit); el.focus(); el.scrollIntoView({ block: 'center', behavior: D.azHareket() ? 'auto' : 'smooth' }); return; }
    if (e.target.closest('[data-form-temizle]')) {
      form.reset();
      alanlar.forEach((a) => { a.dokunuldu = false; goster(a, ''); });
      oneri.hidden = true;
      sonuc.innerHTML = '';
      say();
      $('#ad').focus();
    }
  });

  /* Kenar notundan ya da altbilgiden #errata ile gelindiyse ilk maddeyi aç */
  if (location.hash === '#errata') { const ilk = $('#errata details'); if (ilk) ilk.open = true; }
})();
