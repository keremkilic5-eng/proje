/* DÜŞEŞ · ortak bileşenler
   Oyun kutusu, etkinlik satırı, durum etiketi, ayraçlar ve takvime ekleme.
   Veri veri/ klasöründen gelir; burada yalnızca görünüme çevrilir. */
(function () {
  'use strict';
  const D = window.DUSES;
  const esc = D.esc;
  const tr = new Intl.Collator('tr', { sensitivity: 'base' });
  D.siralayici = tr;

  /* ---------- Damga ---------- */
  D.damga = (metin, sinif = '') => `<span class="damga ${sinif}">${esc(metin)}</span>`;
  D.ornekDamgasi = (kayit, metin = 'Örnek') => (kayit && kayit.demo ? `<span class="damga" title="Örnek veri: kulüp gerçek bilgiyi girince değişecek">${esc(metin)}</span>` : '');

  /* ---------- Ayraçlar (favoriler) ---------- */
  D.ayraclar = {
    liste() { const a = D.depo.oku('ayraclar', []); return Array.isArray(a) ? a : []; },
    var(id) { return this.liste().includes(id); },
    degistir(id) {
      const l = this.liste();
      const i = l.indexOf(id);
      if (i >= 0) l.splice(i, 1); else l.push(id);
      D.depo.yaz('ayraclar', l);
      document.dispatchEvent(new CustomEvent('duses:ayraclar'));
      return i < 0;
    }
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ayrac]');
    if (!b) return;
    e.preventDefault();
    const id = b.dataset.ayrac;
    const oyun = D.oyunlar.find((o) => o.id === id);
    const kondu = D.ayraclar.degistir(id);
    D.ses.cal('kart');
    D.titret(10);
    if (kondu) {
      D.skor.isaretle('ayrac');
      D.bildir(`${D.simge('ayrac', 'bildirim__tik')}<span>${esc(oyun ? oyun.ad : 'Oyun')} ayraçlandı. Dolapta “Ayraçlılar” ile bulursun.</span>`, 2600);
    }
  });
  document.addEventListener('duses:ayraclar', () => {
    D.$$('[data-ayrac]').forEach((b) => {
      const v = D.ayraclar.var(b.dataset.ayrac);
      b.setAttribute('aria-pressed', String(v));
    });
  });

  /* ---------- Oyun bilgileri (kutu yan yüzü dili) ---------- */
  D.oyuncuMetni = (o) => (o.oyuncu.min === o.oyuncu.max ? `${o.oyuncu.min}` : `${o.oyuncu.min}–${o.oyuncu.max}`);
  D.sureMetni = (o) => (o.sure.min === o.sure.max ? `${o.sure.min} dk` : `${o.sure.min}–${o.sure.max} dk`);
  D.agirlikAdi = (n) => (n <= 2 ? 'Hafif' : n === 3 ? 'Orta' : 'Ağır');
  D.yuzHTML = (n) => `<span class="yuz" data-n="${n}" aria-hidden="true">${'<i></i>'.repeat(n)}</span>`;
  D.oyunBilgileri = (o) => `
    <span class="bilgi">${D.simge('piyon')}${D.oyuncuMetni(o)}<span class="gorunmez"> oyuncu</span></span>
    <span class="bilgi">${D.simge('kum')}${D.sureMetni(o)}</span>
    <span class="bilgi" title="Ağırlık ${o.agirlik} / 5">${D.yuzHTML(o.agirlik)}<span class="bilgi__etiket">${D.agirlikAdi(o.agirlik)}</span><span class="gorunmez">, ağırlık ${o.agirlik} / 5</span></span>`;

  /* ---------- Uyum kuralı: masa ve dolap aynı kuralı kullanır ----------
     Süre: oyunun ortalama süresi (en kısa ve en uzun hâlinin ortası) vakte sığmalı. */
  D.agirlikSinifi = (n) => (n <= 2 ? 'hafif' : n === 3 ? 'orta' : 'agir');
  D.ortalamaSure = (o) => (o.sure.min + o.sure.max) / 2;
  D.oyunUyar = (o, { kisi = 0, sure = 0, agirliklar = [], turler = [], dolap = false, ayrac = false, q = '' } = {}) => {
    if (kisi && (kisi < o.oyuncu.min || kisi > o.oyuncu.max)) return false;
    if (sure && D.ortalamaSure(o) > sure) return false;
    if (agirliklar.length && !agirliklar.includes(D.agirlikSinifi(o.agirlik))) return false;
    if (turler.length && !turler.includes(o.tur)) return false;
    if (dolap && !o.dolapta) return false;
    if (ayrac && !D.ayraclar.var(o.id)) return false;
    if (q) {
      const metin = D.normalize([o.ad, o.kisa, (D.turler[o.tur] || {}).ad, o.etiketler.join(' ')].join(' '));
      if (!D.normalize(q).split(' ').every((parca) => metin.includes(parca))) return false;
    }
    return true;
  };

  // Kutuların dizilişi "kontrollü kaos": her kutunun kayması adından hesaplanır, her açılışta aynıdır.
  const hash = (s) => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };

  D.oyunKutusu = (o, { sorgu = '', baslikSeviyesi = 3 } = {}) => {
    const tur = D.turler[o.tur] || { ad: o.tur, renk: 'murekkep' };
    const h = hash(o.id);
    const kayma = (h % 5) * 0.8;
    const kaymaSag = ((h >> 4) % 4) * 0.9;
    const ayracli = D.ayraclar.var(o.id);
    const hTag = 'h' + baslikSeviyesi;
    return `<li class="kutu-yeri" style="--kayma:${kayma}%;--kayma-sag:${kaymaSag}%">
      <article class="kutu" data-renk="${tur.renk}" style="--kalinlik:${o.agirlik}">
        <span class="kutu__bant" aria-hidden="true"></span>
        <div class="kutu__govde">
          <${hTag} class="kutu__ad"><a href="dolap.html?oyun=${encodeURIComponent(o.id)}" data-oyun-ac="${esc(o.id)}">${D.vurgula(o.ad, sorgu)}</a></${hTag}>
          <p class="kutu__kisa">${esc(o.kisa)}</p>
        </div>
        <div class="kutu__sag">
          <span class="bilgiler">${D.oyunBilgileri(o)}</span>
          <span class="kutu__tur">${esc(tur.ad)}</span>
        </div>
        <button class="kutu__ayrac" type="button" data-ayrac="${esc(o.id)}" aria-pressed="${ayracli}" title="Ayraç koy">${D.simge('ayrac')}<span class="gorunmez">${esc(o.ad)} için ayraç</span></button>
      </article>
    </li>`;
  };

  /* ---------- Haftanın seçkisi: her pazartesi değişen, herkes için aynı sıra ---------- */
  D.haftaNumarasi = (d) => {
    // 1 Ocak 1970 perşembeydi; +3 ile haftalar pazartesi başlar
    const [y, m, g] = D.tarih.gunAnahtari(d).split('-').map(Number);
    return Math.floor((Date.UTC(y, m - 1, g) / 864e5 + 3) / 7);
  };
  D.karistir = (dizi, tohum) => {
    let s = tohum >>> 0;
    const rnd = () => { s += 0x6D2B79F5; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const a = dizi.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  /* ---------- Etkinlik durumu: saklanmaz, her seferinde hesaplanır ---------- */
  const DURUM_ADI = { bugun: 'Bugün', suruyor: 'Şu an masada', yarin: 'Yarın', yaklasan: 'Yaklaşan', gecti: 'Geçti', iptal: 'İptal', ertelendi: 'Ertelendi' };
  const DURUM_SIMGE = { bugun: 'yildiz', suruyor: 'ileri', yarin: 'saat', yaklasan: 'takvim', gecti: 'tik', iptal: 'carpi', ertelendi: 'soru' };
  D.etkinlikDurumu = (e, simdi = D.simdi()) => {
    if (e.durum === 'iptal' || e.durum === 'ertelendi') return e.durum;
    const bas = new Date(e.baslangic);
    const bit = new Date(e.bitis);
    if (simdi >= bit) return 'gecti';
    if (simdi >= bas) return 'suruyor';
    const fark = D.tarih.gunFarki(simdi, bas);
    if (fark === 0) return 'bugun';
    if (fark === 1) return 'yarin';
    return 'yaklasan';
  };
  D.durumEtiketi = (kod) => `<span class="durum-etiketi" data-durum="${kod}">${D.simge(DURUM_SIMGE[kod] || 'takvim')}${DURUM_ADI[kod] || kod}</span>`;
  D.etkinlikSaatleri = (e) => `${D.tarih.saat(new Date(e.baslangic))}–${D.tarih.saat(new Date(e.bitis))}`;
  D.siraliEtkinlikler = () => (D.etkinlikler || []).slice().sort((a, b) => new Date(a.baslangic) - new Date(b.baslangic));

  D.takvimDugmeleri = (e, { ince = true } = {}) => {
    if (e.durum === 'iptal') return '';
    const s = ince ? ' dugme--ince' : '';
    return `<button class="dugme${s}" type="button" data-ics="${esc(e.id)}">${D.simge('indir')}<span>Takvime ekle</span><span class="gorunmez"> (${esc(e.ad)}, .ics dosyası)</span></button>
      <a class="dugme${s}" href="${esc(D.googleTakvim(e))}" target="_blank" rel="noopener" data-google="${esc(e.id)}">Google Takvim<span class="gorunmez"> (${esc(e.ad)}, yeni sekmede)</span></a>`;
  };

  D.etkinlikSatiri = (e, { simdi = D.simdi(), baslikSeviyesi = 3, turNo = null } = {}) => {
    const bas = new Date(e.baslangic);
    const p = D.tarih.parcalar(bas);
    const durum = D.etkinlikDurumu(e, simdi);
    const hTag = 'h' + baslikSeviyesi;
    const gecmis = durum === 'gecti';
    return `<li class="etkinlik" id="e-${esc(e.id)}" data-durum="${durum}">
      <p class="etkinlik__tarih" aria-hidden="true"><span class="etkinlik__gun">${p.gun}</span><span class="etkinlik__ay">${D.tarih.AYLAR[p.ay - 1]}</span><span class="etkinlik__hafta">${D.tarih.haftaGunu(bas)}</span></p>
      <div class="etkinlik__govde">
        <div class="etkinlik__ust">${D.durumEtiketi(durum)}<span class="etiket-tur">${esc((D.etkinlikTurleri || {})[e.tur] || '')}${turNo ? ` · Tur ${turNo}` : ''}</span></div>
        <${hTag} class="etkinlik__ad"><a href="takvim.html?etkinlik=${encodeURIComponent(e.id)}" data-etkinlik-ac="${esc(e.id)}">${esc(e.ad)}</a></${hTag}>
        <p class="bilgiler kucuk"><span class="gorunmez">${esc(D.tarih.uzun(bas))}, </span><span class="bilgi">${D.simge('saat')}${D.etkinlikSaatleri(e)}</span><span class="bilgi">${D.simge('konum')}${esc(e.yer && e.yer.ad ? e.yer.ad : 'Yer duyurulacak')}</span>${!gecmis && durum !== 'iptal' && durum !== 'ertelendi' ? `<span class="bilgi ikincil">${esc(D.tarih.goreli(bas, simdi))}</span>` : ''}</p>
        ${e.durumNotu ? `<p class="kucuk ikincil">${esc(e.durumNotu)}</p>` : ''}
      </div>
      ${!gecmis && durum !== 'iptal' && durum !== 'ertelendi' ? `<div class="etkinlik__eylemler">${D.takvimDugmeleri(e)}</div>` : ''}
    </li>`;
  };

  /* ---------- Takvime ekle: .ics (UTC saatiyle) ve Google Takvim ---------- */
  const utc = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const icsMetin = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  const katla = (satir) => {
    // RFC 5545: satırlar 75 baytı geçmez; devam satırı bir boşlukla başlar
    const enc = new TextEncoder();
    const parcalar = [];
    let parca = '';
    let bayt = 0;
    for (const h of satir) {
      const b = enc.encode(h).length;
      if (bayt + b > (parcalar.length ? 74 : 75)) { parcalar.push(parca); parca = ''; bayt = 0; }
      parca += h; bayt += b;
    }
    parcalar.push(parca);
    return parcalar.join('\r\n ');
  };
  const aciklamaMetni = (e) => `${e.aciklama || ''}${e.demo ? ' (Örnek etkinlik: kulüp takvimi gelince güncellenecek.)' : ''}\n${location.origin}${location.pathname.replace(/[^/]*$/, '')}takvim.html?etkinlik=${e.id}`;
  const vevent = (e) => [
    'BEGIN:VEVENT',
    `UID:${e.id}@duses-oyun-kulubu`,
    `DTSTAMP:${utc(new Date().toISOString())}`,
    `DTSTART:${utc(e.baslangic)}`,
    `DTEND:${utc(e.bitis)}`,
    `SUMMARY:${icsMetin(`${e.ad} · Düşeş`)}`,
    `DESCRIPTION:${icsMetin(aciklamaMetni(e))}`,
    `LOCATION:${icsMetin(e.yer && e.yer.ad ? e.yer.ad : '')}`,
    `STATUS:${e.durum === 'iptal' ? 'CANCELLED' : 'CONFIRMED'}`,
    'BEGIN:VALARM', 'TRIGGER:-PT1H', 'ACTION:DISPLAY', `DESCRIPTION:${icsMetin(e.ad)}`, 'END:VALARM',
    'END:VEVENT'
  ];
  D.icsTakvim = (liste, takvimAdi) => {
    const satirlar = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Duses Oyun Kulubu//Takvim//TR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
    if (takvimAdi) satirlar.push(`X-WR-CALNAME:${icsMetin(takvimAdi)}`, `X-WR-TIMEZONE:${D.tarih.TZ}`);
    liste.forEach((e) => satirlar.push(...vevent(e)));
    satirlar.push('END:VCALENDAR');
    return satirlar.map(katla).join('\r\n') + '\r\n';
  };
  D.ics = (e) => D.icsTakvim([e]);
  D.googleTakvim = (e) => {
    const p = new URLSearchParams({
      action: 'TEMPLATE',
      text: `${e.ad} · Düşeş`,
      dates: `${utc(e.baslangic)}/${utc(e.bitis)}`,
      details: aciklamaMetni(e),
      location: e.yer && e.yer.ad ? e.yer.ad : '',
      ctz: D.tarih.TZ
    });
    return 'https://calendar.google.com/calendar/render?' + p.toString();
  };
  D.icsDosyasi = (metin, dosyaAdi) => {
    const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (ios) {
      // iOS Safari veri adresini doğrudan "Takvime Ekle" ekranında açar
      location.href = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(metin);
    } else {
      const url = URL.createObjectURL(new Blob([metin], { type: 'text/calendar;charset=utf-8' }));
      const a = document.createElement('a');
      a.href = url; a.download = dosyaAdi;
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    }
    D.skor.isaretle('takvim');
  };
  D.icsIndir = (e) => {
    D.icsDosyasi(D.ics(e), `duses-${e.id}.ics`);
    D.bildir(`${D.simge('takvim', 'bildirim__tik')}<span>${esc(e.ad)} için takvim dosyası hazır. Açınca takvimine eklenir.</span>`);
  };

  /* ---------- Bağlantıyı kopyala ---------- */
  D.kopyala = async (metin, mesaj = 'Bağlantı kopyalandı.') => {
    try {
      await navigator.clipboard.writeText(metin);
      D.ses.cal('kalem');
      D.bildir(`${D.simge('bag', 'bildirim__tik')}<span>${esc(mesaj)}</span>`, 2400);
    } catch (err) {
      D.bildir('Kopyalanamadı. Adres çubuğundan kopyalayabilirsin.');
    }
  };
  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-kopyala]');
    if (!b) return;
    D.kopyala(new URL(b.dataset.kopyala, location.href).href);
  });
  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-ics]');
    if (b) {
      const e = (D.etkinlikler || []).find((x) => x.id === b.dataset.ics);
      if (e) D.icsIndir(e);
      return;
    }
    const g = ev.target.closest('[data-google]');
    if (g) D.skor.isaretle('takvim');
  });
})();
