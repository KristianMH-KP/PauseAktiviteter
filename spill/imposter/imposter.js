{
  const { lager, trygg, trekk, stokk, brikke } = Pause;
  const el = document.getElementById('spill');
  const MIN = 3;

  // ---------- Innstillinger ----------
  const valg = { antall: 1, hint: true, minutter: 3, kategorier: Object.keys(ORD), ...lager.hent('imposter.valg', {}) };
  valg.kategorier = valg.kategorier.filter(k => ORD[k]);
  const maksImpostere = () => Math.max(1, Math.min(3, Math.floor((Pause.spillere().length - 1) / 2)));

  // ---------- Runden ----------
  // Ligger i sessionStorage, så runden overlever at telefonen laster siden på nytt.
  const RUNDE = 'pauseaktiviteter.imposter.runde';
  let r = null;
  try { r = JSON.parse(sessionStorage.getItem(RUNDE)); } catch { /* start på nytt */ }
  const husk = () => { try { sessionStorage.setItem(RUNDE, JSON.stringify(r)); } catch { /* går fint */ } };

  function nyRunde() {
    const spillere = Pause.spillere();
    const brukt = lager.hent('imposter.brukt', []);
    const alle = valg.kategorier.flatMap(kategori => ORD[kategori].map(ord => ({ ord, kategori })));
    let mulige = alle.filter(o => !brukt.includes(o.ord));
    if (!mulige.length) mulige = alle; // alt er brukt, begynn på nytt
    const { ord, kategori } = trekk(mulige);
    lager.sett('imposter.brukt', mulige === alle ? [ord] : [...brukt, ord]);
    r = {
      fase: 'kort', nr: 0, ord, kategori, spillere,
      hint: valg.hint, minutter: valg.minutter,
      impostere: stokk(spillere).slice(0, Math.min(valg.antall, maksImpostere())).map(s => s.id),
      starter: trekk(spillere).id,
      mistenkt: [],
    };
  }

  function avslutt(imposterVant) {
    const poeng = lager.hent('imposter.poeng', {});
    r.fikk = {};
    for (const { id } of r.spillere) {
      const imposter = r.impostere.includes(id);
      r.fikk[id] = imposter === imposterVant ? (imposter ? 2 : 1) : 0;
      poeng[id] = (poeng[id] || 0) + r.fikk[id];
    }
    lager.sett('imposter.poeng', poeng);
    r.imposterVant = imposterVant;
    r.fase = 'resultat';
  }

  // ---------- Skjermer ----------
  const navn = id => trygg(r.spillere.find(s => s.id === id).navn);
  const flere = () => r.impostere.length > 1;
  const avbryt = '<button class="tilbake" data-gjor="avbryt">Avbryt runden</button>';
  const avslort = () => `<div class="avslort">${r.impostere.map(id =>
    `<div>${brikke(r.spillere.find(s => s.id === id).farge, { forkledd: true })}${navn(id)}</div>`).join('')}</div>`;
  let apent = false; // om kortet vises akkurat nå. Lagres aldri.

  const skjermer = {
    kort() {
      const s = r.spillere[r.nr], siste = r.nr === r.spillere.length - 1;
      const imposter = r.impostere.includes(s.id);
      const innhold = !apent
        ? `${brikke(s.farge)}<span>Trykk for å se kortet ditt</span>`
        : imposter
          ? `<span>Du er</span><strong>Imposter</strong><span>${r.hint ? `Kategori: ${r.kategori}` : 'Lat som du kan ordet'}</span>`
          : `<span>Ordet er</span><strong lang="nb">${r.ord}</strong><span>Kategori: ${r.kategori}</span>`;
      return `${avbryt}<h1 tabindex="-1">${trygg(s.navn)}</h1>
        <p>${apent ? 'Husk det, og skjul kortet før du gir telefonen videre.' : 'Ta telefonen. Pass på at ingen andre ser skjermen.'}</p>
        <button class="kort ${apent ? 'apent' : ''}" data-gjor="vis" ${apent ? 'disabled' : ''}>${innhold}</button>
        <button class="knapp stor" data-gjor="videre" ${apent ? '' : 'disabled'}>${siste ? 'Skjul kortet og start' : 'Skjul og gi videre'}</button>`;
    },
    prat: () => `${avbryt}<h1 tabindex="-1">${navn(r.starter)} begynner</h1>
      <p>Gå rundt i ringen. Si ett ord hver som passer til det hemmelige ordet, men ikke gjør det for lett for ${flere() ? 'imposterne' : 'imposteren'}.</p>
      ${r.slutt ? '<div class="klokke" role="timer"></div>' : ''}
      <button class="knapp stor" data-gjor="stem">Klare til å stemme</button>`,
    stem() {
      const mangler = r.impostere.length - r.mistenkt.length;
      return `${avbryt}<h1 tabindex="-1">Hvem er ${flere() ? 'imposterne' : 'imposteren'}?</h1>
        <p>Tell til tre og pek samtidig. Velg ${flere() ? `de ${r.impostere.length}` : 'den'} som fikk flest stemmer.</p>
        <div class="hvemdet ${r.spillere.length === 4 ? 'fire' : ''}">${r.spillere.map(s => `<button data-mistenk="${s.id}" aria-pressed="${r.mistenkt.includes(s.id)}">${brikke(s.farge)}${trygg(s.navn)}</button>`).join('')}</div>
        <button class="knapp stor" data-gjor="avslor" ${mangler ? 'disabled' : ''}>${mangler ? `Velg ${mangler} ${r.mistenkt.length ? 'til' : flere() ? 'spillere' : 'spiller'}` : 'Avslør'}</button>`;
    },
    gjett: () => `<h1 tabindex="-1">Dere fant ${flere() ? 'imposterne' : 'imposteren'}!</h1>${avslort()}
      <p>Siste sjanse: ${flere() ? 'Imposterne' : 'Imposteren'} får gjette det hemmelige ordet én gang. Var det riktig?</p>
      <div class="to"><button class="knapp" data-gjor="riktig">Ja, riktig</button><button class="knapp" data-gjor="feil">Nei, feil</button></div>`,
    resultat() {
      const poeng = lager.hent('imposter.poeng', {});
      const tavle = [...r.spillere].sort((a, b) => (poeng[b.id] || 0) - (poeng[a.id] || 0));
      const vinner = r.imposterVant ? (flere() ? 'Imposterne vant' : 'Imposteren vant') : 'Gruppa vant';
      return `<h1 tabindex="-1">${vinner}!</h1>${avslort()}<p>Ordet var <b>${r.ord}</b>.</p>
        <button class="knapp stor" data-gjor="start">Ny runde</button>
        <ul class="poeng" aria-label="Poeng">${tavle.map(s => `<li>${brikke(s.farge)}<span>${trygg(s.navn)}</span>
          <span class="pluss">${r.fikk[s.id] ? `+${r.fikk[s.id]}` : ''}</span><b>${poeng[s.id] || 0}</b></li>`).join('')}</ul>
        <div class="to"><button class="knapp" data-gjor="avbryt">Endre oppsett</button><button class="knapp" data-gjor="nullstill">Nullstill poeng</button></div>`;
    },
  };

  // ---------- Oppsett ----------
  const gruppe = (tittel, felt, muligheter) => `<fieldset><legend>${tittel}</legend><div class="valg">${muligheter.map(([verdi, tekst]) =>
    `<button data-felt="${felt}" data-verdi='${JSON.stringify(verdi)}' aria-pressed="${felt === 'kategorier' ? valg.kategorier.includes(verdi) : valg[felt] === verdi}">${tekst}</button>`).join('')}</div></fieldset>`;

  function tegnValg() {
    const antall = Pause.spillere().length, maks = maksImpostere();
    valg.antall = Math.min(valg.antall, maks);
    const mangler = antall < MIN ? `Dere må være minst ${MIN}` : !valg.kategorier.length ? 'Velg minst én kategori' : '';
    document.getElementById('valg').innerHTML = `<h2>Regler</h2>
      ${gruppe(maks > 1 ? 'Antall impostere' : 'Antall impostere (to er mulig fra fem spillere)', 'antall', [1, 2, 3].slice(0, maks).map(n => [n, n]))}
      ${gruppe('Får imposteren vite kategorien?', 'hint', [[true, 'Ja'], [false, 'Nei']])}
      ${gruppe('Tid til å prate', 'minutter', [[0, 'Ingen grense'], [2, '2 min'], [3, '3 min'], [5, '5 min']])}
      ${gruppe('Kategorier', 'kategorier', Object.keys(ORD).map(k => [k, k]))}`;
    const start = document.querySelector('.start');
    start.disabled = !!mangler;
    start.textContent = mangler || 'Start spillet';
  }

  function tegnOppsett() {
    el.innerHTML = `<a class="tilbake" href="../../index.html">Alle spill</a>
      <header class="hode"><div><h1 tabindex="-1">Imposter</h1>
      <p>Alle får samme hemmelige ord, unntatt imposteren. Finn ut hvem som bløffer.</p></div><img src="ikon.svg" alt=""></header>
      <div class="oppsett"><section><h2>Spillere</h2><div id="spillere"></div></section><section id="valg"></section>
      <button class="knapp stor start" data-gjor="start"></button></div>`;
    Pause.spillerliste(document.getElementById('spillere'), { vedEndring: tegnValg });
    tegnValg();
  }

  function tegn() {
    if (r) el.innerHTML = `<div class="runde">${skjermer[r.fase]()}</div>`;
    else tegnOppsett();
    husk();
    tikk();
  }

  // ---------- Klokke ----------
  function tikk() {
    const klokke = el.querySelector('.klokke');
    if (!klokke) return;
    const s = Math.max(0, Math.ceil((r.slutt - Date.now()) / 1000));
    const tekst = s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : 'Tiden er ute!';
    if (klokke.textContent === tekst) return;
    if (!s && klokke.textContent) navigator.vibrate?.([200, 100, 200]);
    klokke.textContent = tekst;
    klokke.classList.toggle('ute', !s);
  }
  setInterval(tikk, 250);

  // ---------- Knapper ----------
  const handlinger = {
    start: nyRunde,
    avbryt() { r = null; },
    vis() { apent = true; },
    videre() {
      apent = false;
      if (++r.nr < r.spillere.length) return;
      r.fase = 'prat';
      r.slutt = r.minutter ? Date.now() + r.minutter * 60000 : 0;
    },
    stem() { r.fase = 'stem'; },
    avslor() {
      if (r.impostere.every(id => r.mistenkt.includes(id))) r.fase = 'gjett';
      else avslutt(true);
    },
    riktig() { avslutt(true); },
    feil() { avslutt(false); },
    nullstill() { lager.sett('imposter.poeng', {}); r.fikk = {}; },
  };

  el.addEventListener('click', e => {
    const knapp = e.target.closest('button');
    if (!knapp) return;
    const { gjor, felt, verdi, mistenk } = knapp.dataset;
    if (gjor) {
      if (gjor === 'avbryt') {
        if (r.fase !== 'resultat' && !confirm('Vil dere avbryte runden?')) return;
        apent = false;
      }
      handlinger[gjor]();
      tegn();
      scrollTo(0, 0);
      el.querySelector('h1').focus({ preventScroll: true });
    } else if (felt) {
      const v = JSON.parse(verdi);
      if (felt !== 'kategorier') valg[felt] = v;
      else valg.kategorier = valg.kategorier.includes(v) ? valg.kategorier.filter(k => k !== v) : [...valg.kategorier, v];
      lager.sett('imposter.valg', valg);
      tegnValg();
      [...el.querySelectorAll(`[data-felt="${felt}"]`)].find(b => b.dataset.verdi === verdi)?.focus();
    } else if (mistenk) {
      if (r.mistenkt.includes(mistenk)) r.mistenkt = r.mistenkt.filter(id => id !== mistenk);
      else r.mistenkt = [...r.mistenkt, mistenk].slice(-r.impostere.length); // den eldste ryker når det er fullt
      tegn();
      el.querySelector(`[data-mistenk="${mistenk}"]`).focus();
    }
  });

  tegn();
}
