/* DÜŞEŞ · Takvim (Bölüm 3)
   Her buluşma bir tur. Durumlar saklanmaz, saate bakılarak hesaplanır.
   Tur kartı ?etkinlik=… ile açılır; ← → tuşları önceki ve sonraki tura geçer. */
(function () {
  'use strict';
  const D = window.DUSES;
  const { $, $$, esc } = D;
  const yol = $('[data-tur-sayaci]');
  if (!yol) return;

  const simdi = D.simdi();
  const turlar = D.siraliEtkinlikler();
  const turNo = (e) => turlar.indexOf(e) + 1;
  const AY_KISA = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  const DURUM_OKUNUR = { bugun: 'bugün', suruyor: 'şu an masada', yarin: 'yarın', yaklasan: 'yaklaşan', gecti: 'oynandı', iptal: 'iptal', ertelendi: 'ertelendi' };
  const PIYON = '<svg class="tur__tas" viewBox="0 0 24 34" aria-hidden="true"><path d="M12 2.2a4.3 4.3 0 0 1 3.1 7.3l-.6 1.2c2.9 2.1 4.6 6.4 4.8 13.8H4.7c.2-7.4 1.9-11.7 4.8-13.8l-.6-1.2A4.3 4.3 0 0 1 12 2.2zM3.2 26.4h17.6c.8 0 1.4.6 1.4 1.4v1.8c0 .8-.6 1.4-1.4 1.4H3.2c-.8 0-1.4-.6-1.4-1.4v-1.8c0-.8.6-1.4 1.4-1.4z" fill="#E7A51C" stroke="#1A1714" stroke-width="1.6" stroke-linejoin="round"/></svg>';

  /* ---------- Dönem özeti ---------- */
  const gecen = turlar.filter((e) => D.etkinlikDurumu(e, simdi) === 'gecti');
  const kalan = turlar.filter((e) => new Date(e.bitis) > simdi && e.durum !== 'iptal');
  $('[data-donem]').innerHTML = `<li><b>${turlar.length}</b> tur</li><li><b>${gecen.length}</b> oynandı</li><li><b>${kalan.length}</b> kaldı</li>`;

  /* ---------- Tur sayacı ---------- */
  const siradaki = turlar.find((e) => ['bugun', 'suruyor', 'yarin', 'yaklasan'].includes(D.etkinlikDurumu(e, simdi)));
  yol.innerHTML = turlar.map((e) => {
    const d = D.etkinlikDurumu(e, simdi);
    const p = D.tarih.parcalar(new Date(e.baslangic));
    return `<li><a class="tur" href="takvim.html?etkinlik=${encodeURIComponent(e.id)}" data-etkinlik-ac="${esc(e.id)}" data-durum="${d}"${e === siradaki ? ' aria-current="step"' : ''}>
      ${e === siradaki ? PIYON : ''}
      <span class="tur__no" aria-hidden="true">${turNo(e)}</span>
      <span class="tur__tarih" aria-hidden="true">${p.gun} ${AY_KISA[p.ay - 1]}</span>
      <span class="gorunmez">Tur ${turNo(e)}: ${esc(e.ad)}, ${esc(D.tarih.uzun(new Date(e.baslangic)))}, ${DURUM_OKUNUR[d]}${e === siradaki ? ', sıradaki tur' : ''}</span>
    </a></li>`;
  }).join('');
  // Piyonun durduğu tur görünür olsun
  const aktif = $('[aria-current="step"]', yol);
  if (aktif) yol.scrollLeft = Math.max(0, aktif.parentElement.offsetLeft - yol.clientWidth / 2 + aktif.offsetWidth / 2);

  /* ---------- Listeler ---------- */
  const yaklasanlar = turlar.filter((e) => new Date(e.bitis) > simdi);
  const gecmisler = turlar.filter((e) => new Date(e.bitis) <= simdi).reverse();
  $('[data-yaklasan]').innerHTML = yaklasanlar.length
    ? yaklasanlar.map((e) => D.etkinlikSatiri(e, { simdi, baslikSeviyesi: 3, turNo: turNo(e) })).join('')
    : `<li class="bos-durum">${D.maskot('uykulu')}<div class="bos-durum__metin"><h3 class="baslik-3">Takvimde yeni tur yok.</h3><p>Kulüp yeni bir buluşma girince burada görünür. Bu arada <a href="dolap.html">dolaba göz at</a>.</p></div></li>`;
  $('[data-gecmis]').innerHTML = gecmisler.length
    ? gecmisler.map((e) => D.etkinlikSatiri(e, { simdi, baslikSeviyesi: 3, turNo: turNo(e) })).join('')
    : '<li class="kucuk ikincil">Henüz oynanmış tur yok. İlk masa kurulunca burada birikecek.</li>';

  /* ---------- Dönemin hepsini takvime ekle ---------- */
  $('[data-ics-hepsi]').addEventListener('click', () => {
    if (!kalan.length) { D.bildir('Takvimde kalan tur yok.'); return; }
    D.icsDosyasi(D.icsTakvim(kalan, 'Düşeş · Oyun Kulübü'), 'duses-donem.ics');
    D.bildir(`${D.simge('takvim', 'bildirim__tik')}<span>${kalan.length} turluk takvim dosyası hazır. Açınca hepsi takvimine eklenir.</span>`);
  });

  /* ---------- Tur kartı ---------- */
  const panel = D.panelOlustur('etkinlik-paneli', 'Tur kartı', 'panel--etkinlik');
  let acik = null;
  let gecmisteVar = false;
  function kartHTML(e) {
    const bas = new Date(e.baslangic);
    const d = D.etkinlikDurumu(e, simdi);
    const i = turlar.indexOf(e);
    const once = turlar[i - 1];
    const sonra = turlar[i + 1];
    const yaklasiyor = !['gecti', 'iptal', 'ertelendi'].includes(d);
    return `<article class="etkinlik-sayfasi" aria-labelledby="etkinlik-adi">
      <div class="etkinlik__ust">${D.durumEtiketi(d)}<span class="etiket-tur">${esc((D.etkinlikTurleri || {})[e.tur] || '')} · Tur ${i + 1} / ${turlar.length}</span>${D.ornekDamgasi(e, 'Örnek veri')}</div>
      <h3 class="baslik-2" id="etkinlik-adi">${esc(e.ad)}</h3>
      <p class="etkinlik-sayfasi__tarih">${esc(D.tarih.uzun(bas))}</p>
      <p class="etkinlik-sayfasi__saat">${D.etkinlikSaatleri(e)}${yaklasiyor ? ` <span class="kucuk ikincil">· ${esc(D.tarih.goreli(bas, simdi))}</span>` : ''}</p>
      ${e.durumNotu ? `<p class="hata-ozeti">${esc(e.durumNotu)}</p>` : ''}
      <p>${esc(e.aciklama || '')}</p>
      <dl class="yan-yuz">
        <div><dt>Yer</dt><dd>${D.simge('konum')}${esc(e.yer && e.yer.ad ? e.yer.ad : 'Duyurulacak')}</dd></div>
        <div><dt>Yol tarifi</dt><dd>${e.yer && e.yer.tarif ? esc(e.yer.tarif) : '<span class="bosluk">Kulüp ekleyecek</span>'}</dd></div>
      </dl>
      <div class="dugme-sirasi">${yaklasiyor ? D.takvimDugmeleri(e) : ''}<button class="dugme dugme--ince" type="button" data-kopyala="takvim.html?etkinlik=${encodeURIComponent(e.id)}">${D.simge('bag')}<span>Bağlantıyı kopyala</span></button></div>
      <nav class="dugme-sirasi" aria-label="Turlar arasında gezin">
        ${once ? `<a class="capraz" href="takvim.html?etkinlik=${encodeURIComponent(once.id)}" data-etkinlik-ac="${esc(once.id)}" data-yon="-1">Önceki tur: ${esc(once.ad)}</a>` : ''}
        ${sonra ? `<a class="capraz" href="takvim.html?etkinlik=${encodeURIComponent(sonra.id)}" data-etkinlik-ac="${esc(sonra.id)}" data-yon="1">Sonraki tur: ${esc(sonra.ad)}</a>` : ''}
      </nav>
      <p class="kucuk ikincil">İpucu: <kbd>←</kbd> ve <kbd>→</kbd> tuşlarıyla turlar arasında gezebilirsin.</p>
    </article>`;
  }
  const adres = (id) => location.pathname + (id ? `?etkinlik=${encodeURIComponent(id)}` : '') + (D.zamanYolculugu ? `${id ? '&' : '?'}simdi=${encodeURIComponent(D.zamanYolculugu)}` : '');
  function ac(id, { gecmiseYaz = true } = {}) {
    const e = turlar.find((x) => x.id === id);
    if (!e) return false;
    acik = id;
    panel.querySelector('.panel__govde').innerHTML = kartHTML(e);
    if (gecmiseYaz) {
      if (panel.open) history.replaceState({ etkinlik: id }, '', adres(id));
      else { history.pushState({ etkinlik: id }, '', adres(id)); gecmisteVar = true; }
    }
    document.title = `${e.ad} · Takvim · Düşeş`;
    D.panelAc(panel);
    D.ses.cal('kart');
    return true;
  }
  panel.addEventListener('close', () => {
    if (!acik) return;
    const id = acik;
    acik = null;
    document.title = 'Takvim · Düşeş';
    if (gecmisteVar) { gecmisteVar = false; history.back(); } else history.replaceState(null, '', adres());
    const bag = document.querySelector(`.fikstur [data-etkinlik-ac="${CSS.escape(id)}"]`) || document.querySelector(`[data-etkinlik-ac="${CSS.escape(id)}"]`);
    if (bag) bag.focus();
  });
  panel.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const hedef = panel.querySelector(`[data-yon="${e.key === 'ArrowLeft' ? -1 : 1}"]`);
    if (hedef) { e.preventDefault(); ac(hedef.dataset.etkinlikAc); }
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-etkinlik-ac]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (ac(a.dataset.etkinlikAc)) e.preventDefault();
  });
  window.addEventListener('popstate', () => {
    const id = new URLSearchParams(location.search).get('etkinlik');
    if (id && ac(id, { gecmiseYaz: false })) return;
    if (panel.open) { acik = null; gecmisteVar = false; panel.close(); document.title = 'Takvim · Düşeş'; }
  });

  const ilk = new URLSearchParams(location.search).get('etkinlik');
  if (ilk) ac(ilk, { gecmiseYaz: false });
})();
