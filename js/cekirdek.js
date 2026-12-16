/* DÜŞEŞ · çekirdek
   Her sayfada çalışan ortak sistemler: depo, Türkçe arama, İstanbul saati,
   ses, bildirim, paneller, skor kâğıdı, yardım kartı, kısayollar, kenar notları. */
(function () {
  'use strict';
  const D = window.DUSES = window.DUSES || {};

  /* ---------- Kısa yollar ---------- */
  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => Array.from(k.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  D.$ = $; D.$$ = $$; D.esc = esc;

  // Sitenin kökü bu dosyanın bir üst klasörüdür; 404 sayfası hangi derinlikte açılırsa açılsın bağlantılar doğru gider
  const KOK = new URL('../', (document.currentScript && document.currentScript.src) || location.href).href;
  D.kok = (yol = '') => new URL(yol, KOK).href;

  const hareketSorgusu = window.matchMedia('(prefers-reduced-motion: reduce)');
  D.azHareket = () => hareketSorgusu.matches;

  /* ---------- Depo: yalnızca bu tarayıcıda, sunucuya hiçbir şey gitmez ---------- */
  D.depo = {
    oku(anahtar, varsayilan) {
      try {
        const v = localStorage.getItem('duses:' + anahtar);
        return v === null ? varsayilan : JSON.parse(v);
      } catch (e) { return varsayilan; }
    },
    yaz(anahtar, deger) {
      try { localStorage.setItem('duses:' + anahtar, JSON.stringify(deger)); return true; } catch (e) { return false; }
    },
    temizle() {
      try { Object.keys(localStorage).filter((k) => k.startsWith('duses:')).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* depo kapalıysa yapacak bir şey yok */ }
    }
  };

  /* ---------- Türkçe arama: "sehir" yazınca "Şehir" de bulunur ---------- */
  const HARF = { 'ç': 'c', 'ğ': 'g', 'ı': 'i', 'ö': 'o', 'ş': 's', 'ü': 'u', 'â': 'a', 'î': 'i', 'û': 'u' };
  const harfNormal = (h) => {
    const k = h.toLocaleLowerCase('tr-TR');
    return (HARF[k] || k).normalize('NFD').replace(/[̀-ͯ]/g, '');
  };
  D.normalize = (s) => Array.from(String(s || '')).map(harfNormal).join('').replace(/\s+/g, ' ').trim();
  // Eşleşen yerleri <mark> ile sarar; normalizasyon harf harf yapıldığı için konumlar korunur.
  D.vurgula = (metin, sorgu) => {
    const q = D.normalize(sorgu);
    if (!q) return esc(metin);
    const harfler = Array.from(String(metin));
    const normal = harfler.map((h) => harfNormal(h).charAt(0) || h).join('');
    const i = normal.indexOf(q);
    if (i < 0) return esc(metin);
    return esc(harfler.slice(0, i).join('')) + '<mark>' + esc(harfler.slice(i, i + q.length).join('')) + '</mark>' + esc(harfler.slice(i + q.length).join(''));
  };

  /* ---------- Tarih: bütün hesaplar Europe/Istanbul saatine göre ---------- */
  const TZ = 'Europe/Istanbul';
  const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const fParca = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  const fHaftaGunu = new Intl.DateTimeFormat('tr-TR', { timeZone: TZ, weekday: 'long' });
  const rtf = new Intl.RelativeTimeFormat('tr', { numeric: 'auto' });
  const iki = (n) => String(n).padStart(2, '0');
  const parcalar = (d) => {
    const o = {};
    fParca.formatToParts(d).forEach((p) => { o[p.type] = p.value; });
    return { yil: +o.year, ay: +o.month, gun: +o.day, saat: +o.hour % 24, dakika: +o.minute };
  };
  D.tarih = {
    TZ, AYLAR, parcalar,
    gunAnahtari(d) { const p = parcalar(d); return `${p.yil}-${iki(p.ay)}-${iki(p.gun)}`; },
    saat(d) { const p = parcalar(d); return `${iki(p.saat)}.${iki(p.dakika)}`; },
    haftaGunu(d) { const g = fHaftaGunu.format(d); return g.charAt(0).toLocaleUpperCase('tr-TR') + g.slice(1); },
    gunAy(d) { const p = parcalar(d); return `${p.gun} ${AYLAR[p.ay - 1]}`; },
    uzun(d) { return `${this.haftaGunu(d)}, ${this.gunAy(d)}`; },
    gunFarki(a, b) {
      const utc = (d) => { const [y, m, g] = this.gunAnahtari(d).split('-').map(Number); return Date.UTC(y, m - 1, g); };
      return Math.round((utc(b) - utc(a)) / 864e5);
    },
    goreli(hedef, simdi) {
      const dk = Math.round((hedef - simdi) / 60000);
      const gun = this.gunFarki(simdi, hedef);
      if (gun === 0) return Math.abs(dk) < 60 ? rtf.format(dk, 'minute') : rtf.format(Math.round(dk / 60), 'hour');
      if (Math.abs(gun) < 14) return rtf.format(gun, 'day');
      if (Math.abs(gun) < 60) return rtf.format(Math.round(gun / 7), 'week');
      return rtf.format(Math.round(gun / 30), 'month');
    }
  };

  /* Zamanda yolculuk (sunum ve test için): ?simdi=2026-12-18T19:00 İstanbul saatiyle okunur. */
  const simdiParam = new URLSearchParams(location.search).get('simdi');
  let zamanFarki = 0;
  if (simdiParam && /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(simdiParam)) {
    const hedef = new Date((simdiParam.length === 10 ? simdiParam + 'T12:00' : simdiParam) + ':00+03:00');
    if (!isNaN(hedef)) zamanFarki = hedef - Date.now();
  }
  D.simdi = () => new Date(Date.now() + zamanFarki);
  D.zamanYolculugu = zamanFarki !== 0 ? simdiParam : null;

  /* ---------- Rastgelelik: tarayıcının kriptografik üreticisi ---------- */
  D.zarAt = () => {
    const a = new Uint32Array(1);
    // 6'ya tam bölünen aralıkta kalarak her yüzün olasılığı eşit tutulur
    const sinir = Math.floor(0xFFFFFFFF / 6) * 6;
    do { crypto.getRandomValues(a); } while (a[0] >= sinir);
    return (a[0] % 6) + 1;
  };

  /* ---------- Ses: dosya yok, hepsi Web Audio ile sentezlenir ---------- */
  let ac = null;
  const sesAcik = () => D.depo.oku('ses', false) === true;
  const baglam = () => {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ac = new AC();
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  };
  const gurultu = (c, sure) => {
    const n = Math.max(1, Math.floor(c.sampleRate * sure));
    const b = c.createBuffer(1, n, c.sampleRate);
    const v = b.getChannelData(0);
    for (let i = 0; i < n; i++) v[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.2);
    return b;
  };
  const tik = (c, t, { frekans = 2400, q = 3, guc = 0.4, sure = 0.05 } = {}) => {
    const k = c.createBufferSource(); k.buffer = gurultu(c, sure);
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = frekans; f.Q.value = q;
    const g = c.createGain(); g.gain.value = guc;
    k.connect(f).connect(g).connect(c.destination);
    k.start(t);
  };
  const ton = (c, t, frekans, sure, guc = 0.12, tip = 'triangle') => {
    const o = c.createOscillator(); o.type = tip; o.frequency.value = frekans;
    const g = c.createGain();
    g.gain.setValueAtTime(guc, t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + sure);
    o.connect(g).connect(c.destination);
    o.start(t); o.stop(t + sure + 0.03);
  };
  D.ses = {
    acik: sesAcik,
    ayarla(v) { D.depo.yaz('ses', !!v); if (v) baglam(); sesDugmesi(); },
    cal(tur, zamanlar) {
      if (!sesAcik()) return;
      const c = baglam(); if (!c) return;
      const t = c.currentTime + 0.01;
      if (tur === 'zar') {
        (zamanlar || [0]).forEach((z, i) => {
          tik(c, t + z, { frekans: 1500 + Math.random() * 1600, q: 2.5, guc: Math.max(0.12, 0.55 - i * 0.12), sure: 0.05 });
          tik(c, t + z + 0.022, { frekans: 3400, q: 4, guc: 0.16, sure: 0.03 });
        });
      } else if (tur === 'kart') {
        const k = c.createBufferSource(); k.buffer = gurultu(c, 0.18);
        const f = c.createBiquadFilter(); f.type = 'lowpass';
        f.frequency.setValueAtTime(6000, t); f.frequency.exponentialRampToValueAtTime(380, t + 0.18);
        const g = c.createGain(); g.gain.value = 0.22;
        k.connect(f).connect(g).connect(c.destination); k.start(t);
      } else if (tur === 'tas') {
        tik(c, t, { frekans: 2300, q: 9, guc: 0.32, sure: 0.035 });
        ton(c, t, 1700, 0.06, 0.04, 'sine');
      } else if (tur === 'kalem') {
        for (let i = 0; i < 6; i++) tik(c, t + i * 0.032, { frekans: 4300 + i * 120, q: 1.4, guc: 0.06, sure: 0.03 });
      } else if (tur === 'duses') {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => ton(c, t + i * 0.09, f, 0.3, 0.11));
      }
    }
  };
  D.titret = (desen) => {
    try { if (navigator.vibrate && !D.azHareket()) navigator.vibrate(desen); } catch (e) { /* desteklenmiyor */ }
  };

  /* ---------- Simgeler (kendi çizimimiz, tek yerde) ---------- */
  const SIMGELER = `<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false">
<symbol id="i-piyon" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><circle cx="12" cy="6" r="3"/><path d="M9.6 9.8h4.8l-.9 2.6c1.9 1.3 3 3.6 3.2 6.4H7.3c.2-2.8 1.3-5.1 3.2-6.4z"/><path d="M5.5 18.8h13v2.4h-13z"/></g></symbol>
<symbol id="i-kum" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12M6 21h12"/><path d="M7.5 3c0 4.5 4.5 6 4.5 9s-4.5 4.5-4.5 9M16.5 3c0 4.5-4.5 6-4.5 9s4.5 4.5 4.5 9"/><path d="M9.8 18.6h4.4"/></g></symbol>
<symbol id="i-konum" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0113 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></g></symbol>
<symbol id="i-takvim" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4M8 13.5h2M14 13.5h2M8 17h2"/></g></symbol>
<symbol id="i-saat" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></g></symbol>
<symbol id="i-ayrac" viewBox="0 0 24 24"><path d="M6.5 3.5h11v17l-5.5-4-5.5 4z" style="fill:var(--ayrac-dolgu,none)" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></symbol>
<symbol id="i-ses" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11"/></g></symbol>
<symbol id="i-sessiz" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></g></symbol>
<symbol id="i-kapat" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></symbol>
<symbol id="i-ok" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-indir" viewBox="0 0 24 24"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-bag" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/></g></symbol>
<symbol id="i-ara" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/></g></symbol>
<symbol id="i-tik" viewBox="0 0 24 24"><path d="M3.5 13.5c2.2 1.3 3.8 3 5.2 5.2C11.6 12.4 15 8 20.5 4.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-carpi" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></symbol>
<symbol id="i-yildiz" viewBox="0 0 24 24"><path d="M12 3.5l2.4 5.3 5.6.6-4.2 3.8 1.2 5.6L12 16l-5 2.8 1.2-5.6L4 9.4l5.6-.6z" fill="currentColor"/></symbol>
<symbol id="i-ileri" viewBox="0 0 24 24"><path d="M8 5l10 7-10 7z" fill="currentColor"/></symbol>
<symbol id="i-soru" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8.5 9a3.5 3.5 0 117 0c0 2.5-3.5 2.8-3.5 5.5"/><circle cx="12" cy="18.5" r=".6" fill="currentColor"/></g></symbol>
</svg>`;
  D.simge = (ad, sinif = '') => `<svg class="${sinif}" aria-hidden="true" focusable="false"><use href="#i-${ad}"></use></svg>`;

  /* ---------- Maskot: Zarif, köşesi kırık bir zar ---------- */
  D.maskot = (ifade = 'normal', ekSinif = '') => `<svg class="maskot ${ekSinif}" data-ifade="${ifade}" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
<ellipse cx="58" cy="111" rx="38" ry="5" fill="#1A1714" opacity=".16"/>
<g class="kollar" fill="none" stroke="#1A1714" stroke-width="3" stroke-linecap="round"><path d="M19 74c-9-3-14-13-12-24"/><circle cx="7" cy="47" r="3.6" fill="#FAF6EE"/><path d="M97 68c10-5 14-15 11-26"/><circle cx="108" cy="40" r="3.6" fill="#FAF6EE"/></g>
<g stroke="#1A1714" stroke-width="3" stroke-linejoin="round"><path d="M22 38 37 24h61L84 38z" fill="#EDE2CC"/><path d="M84 38l14-14v64l-14 15z" fill="#DCCDB1"/><path d="M30 38h42c7 0 12 5 12 12v40l-9 13H30c-7 0-12-5-12-12V50c0-7 5-12 12-12z" fill="#FAF6EE"/></g>
<g fill="#1A1714"><ellipse cx="50" cy="31" rx="4.2" ry="2.3"/><ellipse cx="73" cy="31" rx="4.2" ry="2.3"/><ellipse cx="91" cy="44" rx="2.1" ry="3.3"/><ellipse cx="91" cy="64" rx="2.1" ry="3.3"/><ellipse cx="91" cy="84" rx="2.1" ry="3.3"/></g>
<g fill="#B3261E" opacity=".28"><ellipse cx="31" cy="78" rx="5" ry="3"/><ellipse cx="71" cy="78" rx="5" ry="3"/></g>
<g class="ifade ifade--normal"><g class="goz-kirp" fill="#1A1714"><circle cx="40" cy="65" r="4.8"/><circle cx="62" cy="65" r="4.8"/></g><g fill="#FAF6EE"><circle cx="41.6" cy="63.4" r="1.4"/><circle cx="63.6" cy="63.4" r="1.4"/></g><path d="M44 81q7 6 14 0" fill="none" stroke="#1A1714" stroke-width="3" stroke-linecap="round"/></g>
<g class="ifade ifade--mutlu" fill="none" stroke="#1A1714" stroke-width="3.4" stroke-linecap="round"><path d="M34 67q6-8 12 0M56 67q6-8 12 0"/><path d="M41 77q10 15 20 0z" fill="#1A1714" stroke-width="2.6" stroke-linejoin="round"/><ellipse cx="51" cy="84.5" rx="4" ry="2" fill="#B3261E" stroke="none"/></g>
<g class="ifade ifade--uykulu" fill="none" stroke="#1A1714" stroke-width="3" stroke-linecap="round"><path d="M34 64q6 5 12 0M56 64q6 5 12 0"/><circle cx="51" cy="82" r="2.8"/><circle cx="103" cy="18" r="2.2" stroke-width="2"/><circle cx="109" cy="9" r="3.2" stroke-width="2"/></g>
<g class="ifade ifade--saskin"><circle cx="40" cy="64" r="5.4" fill="#1A1714"/><circle cx="62" cy="66" r="3.6" fill="#1A1714"/><g fill="none" stroke="#1A1714" stroke-width="3" stroke-linecap="round"><path d="M56 55q5-4 11-1"/><path d="M42 83q3-3 6 0t6 0 6 0"/><path d="M101 9c3-6 13-5 12 2-1 4-7 5-7 10"/></g><circle cx="106" cy="27" r="2.2" fill="#1A1714"/></g>
</svg>`;

  /* ---------- Bildirim (kısa kâğıt notu) ---------- */
  let bildirimKutusu = null;
  D.bildir = (html, sure = 3400) => {
    if (!bildirimKutusu) return;
    const b = document.createElement('div');
    b.className = 'bildirim';
    b.innerHTML = html;
    bildirimKutusu.append(b);
    setTimeout(() => { b.setAttribute('data-gidiyor', ''); setTimeout(() => b.remove(), 260); }, sure);
  };

  /* ---------- Paneller (native <dialog>: odak hapsi ve Esc tarayıcıdan) ---------- */
  D.panelOlustur = (id, baslik, sinif = '') => {
    let d = document.getElementById(id);
    if (d) return d;
    d = document.createElement('dialog');
    d.id = id;
    d.className = 'panel ' + sinif;
    d.setAttribute('aria-labelledby', id + '-baslik');
    d.innerHTML = `<div class="panel__bas"><h2 class="panel__baslik" id="${id}-baslik">${baslik}</h2><button class="arac panel__kapat" type="button" data-kapat>${D.simge('kapat')}<span class="gorunmez">Kapat</span></button></div><div class="panel__govde"></div>`;
    document.body.append(d);
    return d;
  };
  D.panelAc = (d) => { if (!d.open) d.showModal(); };
  document.addEventListener('click', (e) => {
    const kapat = e.target.closest('[data-kapat]');
    if (kapat) { const d = kapat.closest('dialog'); if (d) d.close(); return; }
    // Perdeye (dialog dışına) tıklanınca kapanır
    if (e.target instanceof HTMLDialogElement && e.target.open) {
      const r = e.target.getBoundingClientRect();
      const disarida = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      if (disarida && e.clientX !== 0) e.target.close();
    }
  });

  /* ---------- Skor kâğıdı: ziyaretçinin izi (yalnızca bu cihazda) ---------- */
  const GOREVLER = [
    { id: 'zar', ad: 'İlk zarını at', ipucu: 'Masa sayfasında; ya da herhangi bir sayfada Z tuşu.' },
    { id: 'duses', ad: 'Düşeş at', ipucu: 'İki zar da altı. Otuz altıda bir ihtimal.' },
    { id: 'oyun', ad: 'Dolaptan bir oyun aç', ipucu: 'Dolapta bir kutuya dokun.' },
    { id: 'ayrac', ad: 'Bir oyuna ayraç koy', ipucu: 'Beğendiğin oyunu işaretle, sonra kolayca bul.' },
    { id: 'takvim', ad: 'Bir buluşmayı takvimine ekle', ipucu: '.ics dosyası ya da Google Takvim.' },
    { id: 'not', ad: 'Bir kenar notu aç', ipucu: 'Sarı çizili terimlere dokun.' },
    { id: 'yardim', ad: 'Yardım kartını aç', ipucu: '? tuşu ya da üstteki ? düğmesi.' },
    { id: 'parca', ad: 'Kayıp parçayı bul', ipucu: 'Her dolapta bir parça eksiktir. Sayfaların en dibine bak.' }
  ];
  const GIZLI_GOREV = { id: 'tavlaci', ad: 'Tavlacı: zarın adını yazdın', ipucu: 'Gizli görev.' };
  const skorDurumu = () => { const s = D.depo.oku('skor', {}); return s && typeof s === 'object' ? s : {}; };
  const skorSayisi = () => { const s = skorDurumu(); return GOREVLER.filter((g) => s[g.id]).length; };

  function skorSayaci(zipla) {
    $$('[data-skor-sayi]').forEach((el) => {
      el.textContent = `${skorSayisi()}/${GOREVLER.length}`;
      if (zipla && !D.azHareket()) { el.classList.remove('zipla'); void el.offsetWidth; el.classList.add('zipla'); }
    });
  }

  function skorPaneliCiz() {
    const d = document.getElementById('skor-paneli');
    if (!d) return;
    const s = skorDurumu();
    const satirlar = GOREVLER.concat(s.tavlaci ? [GIZLI_GOREV] : []).map((g, i) => {
      const tamam = !!s[g.id];
      return `<tr data-tamam="${tamam}"><th scope="row"><span class="skor__no">${i + 1}</span>${esc(g.ad)}<span class="skor__ipucu">${esc(g.ipucu)}</span></th><td>${tamam ? D.simge('tik', 'skor__tik') + '<span class="gorunmez">Tamam</span>' : '<span class="skor__bos" aria-hidden="true"></span><span class="gorunmez">Henüz değil</span>'}</td></tr>`;
    }).join('');
    const sayi = skorSayisi();
    const hepsi = sayi === GOREVLER.length;
    d.querySelector('.panel__govde').innerHTML = `
      <p class="ikincil">Sitede keşfettiklerin buraya işlenir. Hiçbir şey kilitli değil; kâğıt yalnızca bu tarayıcıda durur, sunucuya gitmez.</p>
      <table class="skor"><thead><tr><th scope="col">Görev</th><th scope="col">Durum</th></tr></thead><tbody>${satirlar}</tbody>
      <tfoot><tr><th scope="row">Toplam</th><td><span class="skor__toplam">${sayi}</span><span class="ikincil"> / ${GOREVLER.length}</span></td></tr></tfoot></table>
      ${hepsi ? `<div class="skor__bitti">${D.maskot('mutlu')}<p><strong>Kural kitabını bitirdin.</strong> Masaya geldiğinde bu kâğıdı gösterebilirsin; kimse inanmazsa zar at.</p></div>` : ''}
      <div class="dugme-sirasi"><button class="dugme dugme--ince" type="button" data-skor-sil>Kâğıdı sil</button><span class="kucuk ikincil" data-skor-sil-not></span></div>`;
  }

  D.skor = {
    gorevler: GOREVLER,
    tamamMi: (id) => !!skorDurumu()[id],
    isaretle(id) {
      const s = skorDurumu();
      if (s[id]) return false;
      s[id] = Date.now();
      D.depo.yaz('skor', s);
      const g = GOREVLER.concat([GIZLI_GOREV]).find((x) => x.id === id);
      skorSayaci(true);
      skorPaneliCiz();
      D.ses.cal('kalem');
      if (g) D.bildir(`${D.simge('tik', 'bildirim__tik')}<span>Skor kâğıdı: ${esc(g.ad)}</span>`);
      if (skorSayisi() === GOREVLER.length && id !== 'tavlaci') {
        setTimeout(() => D.bildir('<span class="el-yazisi">Hepsi tamam!</span><span>Skor kâğıdın doldu.</span>', 4200), 900);
      }
      return true;
    },
    ac() {
      const d = D.panelOlustur('skor-paneli', 'Skor kâğıdı', 'panel--skor');
      skorPaneliCiz();
      D.panelAc(d);
    }
  };
  document.addEventListener('click', (e) => {
    const sil = e.target.closest('[data-skor-sil]');
    if (!sil) return;
    if (sil.dataset.onay !== '1') {
      sil.dataset.onay = '1';
      sil.textContent = 'Emin misin? Bir daha bas';
      const not = $('[data-skor-sil-not]'); if (not) not.textContent = 'Ayraçlar da silinir.';
      setTimeout(() => { if (sil.isConnected) { sil.dataset.onay = ''; sil.textContent = 'Kâğıdı sil'; } }, 4000);
      return;
    }
    D.depo.yaz('skor', {});
    D.depo.yaz('ayraclar', []);
    skorSayaci(false);
    skorPaneliCiz();
    $$('[data-kayip-parca]').forEach((p) => { p.hidden = false; p.removeAttribute('data-bulundu'); });
    document.dispatchEvent(new CustomEvent('duses:ayraclar'));
    D.bildir('Kâğıt silindi. Yeni oyun.');
  });

  /* ---------- Yardım kartı (oyuncu yardım kartı) ---------- */
  D.yardimAc = () => {
    const d = D.panelOlustur('yardim-karti', 'Oyuncu yardım kartı', 'panel--yardim');
    d.querySelector('.panel__govde').innerHTML = `
      <div class="yardim">
        <section><h3 class="baslik-3">Kısayollar</h3>
          <dl class="kisayollar">
            <div><dt><kbd>?</kbd></dt><dd>Bu kart</dd></div>
            <div><dt><kbd>Z</kbd></dt><dd>Zarı at (her sayfadan masaya götürür)</dd></div>
            <div><dt><kbd>/</kbd></dt><dd>Dolapta ara</dd></div>
            <div><dt><kbd>S</kbd></dt><dd>Skor kâğıdı</dd></div>
            <div><dt><kbd>M</kbd></dt><dd>Sesi aç ya da kapat</dd></div>
            <div><dt><kbd>1</kbd>–<kbd>4</kbd></dt><dd>Masa, Dolap, Takvim, Katıl</dd></div>
            <div><dt><kbd>Esc</kbd></dt><dd>Açık paneli kapat</dd></div>
          </dl>
          <p class="kucuk ikincil">Bir kutuya yazı yazarken kısayollar çalışmaz.</p>
        </section>
        <section><h3 class="baslik-3">Masada</h3>
          <ul class="yardim__liste">
            <li>Zarları parmağınla ya da fareyle tutup fırlatabilirsin. Düğme de aynı işi yapar.</li>
            <li>Telefonda “Telefonu sallayarak at” anahtarını açarsan sallamak yeter.</li>
            <li>Tavlacılar bilir: zarın adını klavyeyle yazarsan zar o gelir. Hile sayılır, skor kâğıdına da öyle yazılır.</li>
          </ul>
        </section>
        <section><h3 class="baslik-3">Ana sayfa durumu</h3>
          <p class="kucuk">Ana sayfa takvime göre kendini değiştirir. Sunumda denemek için:</p>
          <p class="dugme-sirasi kucuk"><a href="${D.kok('index.html?durum=BU_AKSAM')}">Bu akşam</a><a href="${D.kok('index.html?durum=BU_HAFTA')}">Bu hafta</a><a href="${D.kok('index.html?durum=SAKIN')}">Sakin</a><a href="${D.kok('index.html?durum=VERI_YOK')}">Veri yok</a><a href="${D.kok('index.html')}">Gerçek durum</a></p>
          <p class="kucuk ikincil">Zamanda yolculuk: adresin sonuna <code>?simdi=2026-12-18T19:00</code> ekle.</p>
        </section>
        <section><h3 class="baslik-3">Verilerin</h3>
          <p class="kucuk">Ayraçlar, ses tercihi ve skor kâğıdı yalnızca bu tarayıcıda durur. Hiçbir yere gönderilmez, takip yapılmaz.</p>
          <button class="dugme dugme--ince" type="button" data-veri-sil>Bu tarayıcıdaki Düşeş verilerini sil</button>
        </section>
      </div>`;
    D.panelAc(d);
    D.skor.isaretle('yardim');
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-veri-sil]');
    if (!b) return;
    if (b.dataset.onay !== '1') { b.dataset.onay = '1'; b.textContent = 'Emin misin? Bir daha bas'; return; }
    D.depo.temizle();
    skorSayaci(false);
    sesDugmesi();
    document.dispatchEvent(new CustomEvent('duses:ayraclar'));
    b.textContent = 'Silindi';
    b.disabled = true;
    D.bildir('Bu tarayıcıdaki bütün Düşeş verileri silindi.');
  });

  /* ---------- Ses düğmesi ---------- */
  function sesDugmesi() {
    $$('[data-ses]').forEach((b) => {
      const acik = sesAcik();
      b.setAttribute('aria-pressed', String(acik));
      const use = b.querySelector('use');
      if (use) use.setAttribute('href', acik ? '#i-ses' : '#i-sessiz');
      b.title = acik ? 'Ses açık (M)' : 'Ses kapalı (M)';
    });
  }
  const sesDegistir = () => {
    D.ses.ayarla(!sesAcik());
    D.ses.cal('tas');
    D.bildir(sesAcik() ? 'Ses açık: zar, kart ve kalem sesleri.' : 'Ses kapalı.', 2200);
  };

  /* ---------- Kenar notları ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('.terim[aria-controls]');
    if (!t) return;
    const not = document.getElementById(t.getAttribute('aria-controls'));
    if (!not) return;
    const ac = t.getAttribute('aria-expanded') !== 'true';
    t.setAttribute('aria-expanded', String(ac));
    not.hidden = !ac;
    if (ac) { D.ses.cal('kart'); D.skor.isaretle('not'); }
  });

  /* ---------- Kayıp parça ---------- */
  document.addEventListener('click', (e) => {
    const p = e.target.closest('[data-kayip-parca]');
    if (!p) return;
    p.setAttribute('data-bulundu', '');
    D.ses.cal('tas');
    D.titret([12, 40, 12]);
    D.skor.isaretle('parca');
    D.bildir('<span class="el-yazisi">Buldun!</span><span>Kayıp parça kutusuna döndü.</span>');
    setTimeout(() => { p.hidden = true; }, D.azHareket() ? 0 : 700);
  });

  /* ---------- Tavla çağrıları: zarın adını yaz, zar o gelsin ---------- */
  const CAGRILAR = [
    { soz: 'hepyek', ad: 'Hepyek', zar: [1, 1] },
    { soz: 'dubara', ad: 'Dubara', zar: [2, 2] },
    { soz: 'duse', ad: 'Düse', zar: [3, 3] },
    { soz: 'dortcihar', ad: 'Dört cihar', zar: [4, 4] },
    { soz: 'dubes', ad: 'Dübeş', zar: [5, 5] },
    { soz: 'duses', ad: 'Düşeş', zar: [6, 6] },
    { soz: 'sesbes', ad: 'Şeşbeş', zar: [6, 5] }
  ].sort((a, b) => b.soz.length - a.soz.length);
  let tampon = '';
  let tamponSaati = null;
  function tavlaDinle(tus) {
    if (tus.length !== 1) return;
    const h = D.normalize(tus);
    if (!/^[a-z]$/.test(h)) return;
    tampon = (tampon + h).slice(-12);
    clearTimeout(tamponSaati);
    tamponSaati = setTimeout(() => {
      const c = CAGRILAR.find((x) => tampon.endsWith(x.soz));
      tampon = '';
      if (!c) return;
      $$('dialog[open]').forEach((d) => d.close());
      D.skor.isaretle('tavlaci');
      if (typeof D.masaZarAt === 'function') {
        D.masaZarAt({ zorla: c.zar, cagri: c.ad });
      } else {
        D.bildir(`<span class="el-yazisi">${esc(c.ad)}!</span><span>Zarlar masada seni bekliyor.</span>`);
        setTimeout(() => { location.href = D.kok(`index.html?cagri=${encodeURIComponent(c.soz)}#masa`); }, 900);
      }
    }, 550);
  }
  D.cagriBul = (soz) => CAGRILAR.find((c) => c.soz === soz) || null;

  /* ---------- Kısayollar ---------- */
  let sonTus = 0;
  const yaziyor = (t) => t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  const SAYFALAR = { 1: 'index.html', 2: 'dolap.html', 3: 'takvim.html', 4: 'katil.html' };
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    if (yaziyor(e.target)) return;
    const simdi = performance.now();
    const taze = simdi - sonTus > 700;
    sonTus = simdi;
    tavlaDinle(e.key);
    const panelAcik = !!document.querySelector('dialog[open]');
    const k = e.key;
    if (k === '?') { e.preventDefault(); D.yardimAc(); return; }
    if (panelAcik) return;
    if (k === '/') {
      e.preventDefault();
      const arama = $('[data-arama]');
      if (arama) arama.focus(); else location.href = D.kok('dolap.html?ara=1');
      return;
    }
    if (/^[1-4]$/.test(k) && taze) { location.href = D.kok(SAYFALAR[k]); return; }
    if (!taze) return;
    const kk = k.toLocaleLowerCase('tr-TR');
    if (kk === 's') { D.skor.ac(); }
    else if (kk === 'm') { sesDegistir(); }
    else if (kk === 'z') {
      if (typeof D.masaZarAt === 'function') { e.preventDefault(); D.masaZarAt({ kaynak: 'klavye' }); }
      else location.href = D.kok('index.html?at=1#masa');
    }
  });

  /* ---------- Başlangıç ---------- */
  function basla() {
    document.body.insertAdjacentHTML('afterbegin', SIMGELER);
    bildirimKutusu = document.createElement('div');
    bildirimKutusu.className = 'bildirimler';
    bildirimKutusu.setAttribute('role', 'status');
    bildirimKutusu.setAttribute('aria-live', 'polite');
    document.body.append(bildirimKutusu);

    $$('[data-skor-ac]').forEach((b) => b.addEventListener('click', () => D.skor.ac()));
    $$('[data-yardim-ac]').forEach((b) => b.addEventListener('click', () => D.yardimAc()));
    $$('[data-ses]').forEach((b) => b.addEventListener('click', sesDegistir));
    skorSayaci(false);
    sesDugmesi();
    if (D.skor.tamamMi('parca')) $$('[data-kayip-parca]').forEach((p) => { p.hidden = true; });

    // Kulüp bilgisi boşlukları: veri gelince tek yerden dolar
    $$('[data-kulup-alan]').forEach((el) => {
      const deger = D.kulup && D.kulup[el.dataset.kulupAlan];
      if (deger) { el.textContent = deger; el.classList.remove('bosluk'); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
})();
