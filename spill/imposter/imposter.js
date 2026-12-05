{
  const { lager, trygg, trekk, stokk, brikke } = Pause;
  const el = document.getElementById('spill');

  // ---------- Innstillinger ----------
  // Fra Spicy Hell (?spicy) er dette et eget spill: egne temaer fra ord-spicy.js, egne valg og egne poeng.
  const SPICY = new URLSearchParams(location.search).has('spicy');
  const NOKKEL = SPICY ? 'imposter-spicy' : 'imposter';
  const valg = { antall: 1, hjelp: 'hint', minutter: 3, av: [], ...lager.hent(`${NOKKEL}.valg`, {}) };
  const EGNE = 'Egne ord';
  const egneOrd = () => EgneOrd.liste().map(o => ({ ...o, kategori: EGNE }));
  const ordI = tema => (tema === EGNE ? egneOrd() : ORD_SPICY[tema] || ORD[tema]);
  const temaer = () => (SPICY
    ? [...Object.keys(ORD_SPICY), ...Object.keys(ORD).filter(t => t.includes('18+'))]
    : [...(EgneOrd.liste().length ? [EGNE] : []), ...Object.keys(ORD)]);
  const valgteTemaer = () => temaer().filter(t => !valg.av.includes(t)); // nye temaer er på fra start
  const maksImpostere = () => Math.max(1, Math.min(3, Math.floor((Pause.spillere().length - 1) / 2)));

  // ---------- Runden ----------
  // Ligger i sessionStorage, så runden overlever at telefonen laster siden på nytt.
  const RUNDE = `pauseaktiviteter.imposter.runde2${SPICY ? '.spicy' : ''}`; // 18+-runder holdes for seg
  let r = null;
  try { r = JSON.parse(sessionStorage.getItem(RUNDE)); } catch { /* start på nytt */ }
  const husk = () => { try { sessionStorage.setItem(RUNDE, JSON.stringify(r)); } catch { /* går fint */ } };

  function nyRunde() {
    const spillere = Pause.spillere();
    const brukt = lager.hent(`${NOKKEL}.brukt`, []);
    const alle = valgteTemaer().map(ordI);
    const ubrukt = alle.map(liste => liste.filter(o => !brukt.includes(o.ord))).filter(liste => liste.length);
    // Trekk tema først, så små temaer kommer like ofte som store. Er alt brukt, begynner vi på nytt.
    const { ord, hint, kategori } = trekk(trekk(ubrukt.length ? ubrukt : alle));
    lager.sett(`${NOKKEL}.brukt`, ubrukt.length ? [...brukt, ord] : [ord]);
    r = {
      fase: 'bok', nr: 0, ord, hint, kategori, spillere,
      hjelp: valg.hjelp, minutter: valg.minutter,
      impostere: stokk(spillere).slice(0, Math.min(valg.antall, maksImpostere())).map(s => s.id),
      starter: trekk(spillere).id,
      mistenkt: [],
    };
  }

  function avslutt(imposterVant) {
    const poeng = lager.hent(`${NOKKEL}.poeng`, {});
    r.fikk = {};
    for (const { id } of r.spillere) {
      const imposter = r.impostere.includes(id);
      r.fikk[id] = imposter === imposterVant ? (imposter ? 2 : 1) : 0;
      poeng[id] = (poeng[id] || 0) + r.fikk[id];
    }
    lager.sett(`${NOKKEL}.poeng`, poeng);
    r.imposterVant = imposterVant;
    r.fase = 'resultat';
  }

  // ---------- Boka ----------
  // Åpnes og lukkes uten å tegne skjermen på nytt, så permen kan bla. Hemmeligheten finnes bare i siden mens boka er åpen.
  function blaIBoka() {
    const plass = el.querySelector('.bokplass'), knapp = plass.querySelector('.bokknapp');
    const venstre = plass.querySelector('.venstre'), hoyre = plass.querySelector('.hoyre');
    const apen = plass.classList.toggle('apen');
    knapp.setAttribute('aria-expanded', apen);
    if (!apen) {
      knapp.setAttribute('aria-label', 'Åpne boka');
      setTimeout(() => { if (!plass.classList.contains('apen')) hoyre.innerHTML = venstre.innerHTML = ''; }, 700);
      return;
    }
    const s = r.spillere[r.nr], imposter = r.impostere.includes(s.id);
    // --l er lengden på det lengste ordet, så skriften krymper til det får plass.
    const stor = t => `<strong style="--l:${Math.max(7, ...t.split(/[ -]/).map(o => o.length))}">${trygg(t)}</strong>`;
    const side = (topp, midt, bunn, figur = '') => `<span>${topp}</span>${figur}${stor(midt)}<span>${bunn}</span>`;
    const kategori = `Tema: ${r.kategori}`;
    venstre.innerHTML = side('Din rolle', imposter ? 'Imposter' : 'Uskyldig', imposter ? 'Ikke bli avslørt' : 'Finn imposteren',
      brikke(s.farge, { forkledd: imposter }));
    if (!imposter) hoyre.innerHTML = side('Hemmelig ord', r.ord, kategori);
    else if (r.hjelp === 'hint' && r.hint) hoyre.innerHTML = side('Hintord', r.hint, kategori);
    else if (r.hjelp !== 'ingen') hoyre.innerHTML = side('Tema', r.kategori, 'Du får ikke ordet');
    else hoyre.innerHTML = side('Hemmelig ord', 'Ukjent', 'Lat som du kan det');
    knapp.setAttribute('aria-label', `${venstre.innerText}. ${hoyre.innerText}. Lukk boka`);
    el.querySelector('[data-gjor=videre]').disabled = false;
  }

  // ---------- Skjermer ----------
  const navn = id => trygg(r.spillere.find(s => s.id === id).navn);
  const flere = () => r.impostere.length > 1;
  const avbryt = '<button class="tilbake" data-gjor="avbryt">Avbryt runden</button>';
  const avslort = () => `<div class="avslort">${r.impostere.map(id =>
    `<div>${brikke(r.spillere.find(s => s.id === id).farge, { forkledd: true })}${navn(id)}</div>`).join('')}</div>`;

  const skjermer = {
    bok() {
      const s = r.spillere[r.nr];
      return `${avbryt}<h1 tabindex="-1">Gi telefonen til ${trygg(s.navn)}</h1>
        <div class="bokplass" style="--farge:${s.farge}">
          <div class="bok">
            <div class="bokside hoyre"></div>
            <div class="perm">
              <div class="utside"><div class="etikett">${brikke(s.farge)}<b>${trygg(s.navn)}</b>Trykk for å åpne</div></div>
              <div class="bokside venstre"></div>
            </div>
          </div>
          <button class="bokknapp" data-gjor="bok" aria-label="Åpne boka" aria-expanded="false"></button>
        </div>
        <button class="knapp stor" data-gjor="videre" disabled>${r.nr === r.spillere.length - 1 ? 'Lukk boka og start' : 'Lukk boka og gi videre'}</button>`;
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
      const vinner = r.imposterVant ? (flere() ? 'Imposterne vant' : 'Imposteren vant') : 'Gruppa vant';
      return `<h1 tabindex="-1">${vinner}!</h1>${avslort()}<p>Ordet var <b>${trygg(r.ord)}</b>.</p>
        <button class="knapp stor" data-gjor="start">Ny runde</button>
        ${Pause.tavle(r.spillere, lager.hent(`${NOKKEL}.poeng`, {}), r.fikk)}
        <div class="to"><button class="knapp" data-gjor="avbryt">Endre oppsett</button><button class="knapp" data-gjor="nullstill">Nullstill poeng</button></div>`;
    },
  };

  // ---------- Oppsett ----------
  const gruppe = (tittel, felt, muligheter) => `<fieldset><legend>${tittel}</legend><div class="valg">${muligheter.map(([verdi, tekst]) =>
    `<button data-felt="${felt}" data-verdi='${JSON.stringify(verdi)}' aria-pressed="${felt === 'tema' ? !valg.av.includes(verdi) : valg[felt] === verdi}">${tekst}</button>`).join('')}</div></fieldset>`;

  function tegnValg(side) {
    const maks = maksImpostere();
    valg.antall = Math.min(valg.antall, maks);
    side.innerHTML = `<h2>Regler</h2>
      ${gruppe(maks > 1 ? 'Antall impostere' : 'Antall impostere (to er mulig fra fem spillere)', 'antall', [1, 2, 3].slice(0, maks).map(n => [n, n]))}
      ${gruppe('Hva får imposteren vite?', 'hjelp', [['hint', 'Hintord'], ['kategori', 'Bare temaet'], ['ingen', 'Ingenting']])}
      ${gruppe('Tid til å prate', 'minutter', [[0, 'Ingen grense'], [2, '2 min'], [3, '3 min'], [5, '5 min']])}
      ${temaer().length ? gruppe(`Temaer (${valgteTemaer().flatMap(ordI).length} ord)`, 'tema', temaer().map(t => [t, t])) : '<p>Ingen temaer ennå. Legg dem til i felles/ord-spicy.js.</p>'}
      <div class="valg"><button data-alle="1">Velg alle</button><button data-alle="0">Fjern alle</button></div>`;
    return valgteTemaer().length ? '' : 'Velg minst ett tema';
  }

  let oppdaterOppsett;
  function tegnOppsett() {
    oppdaterOppsett = Pause.startside(el, {
      navn: SPICY ? 'Imposter 18+' : 'Imposter', min: 3, innhold: tegnValg,
      ...(SPICY && { tilbake: '../../spicy-hell.html' }),
      tekst: 'Alle får samme hemmelige ord, unntatt imposteren. Finn ut hvem som bløffer.',
      start() { nyRunde(); tegn(); scrollTo(0, 0); },
    });
    if (SPICY) return; // egne ord hører til vanlig Imposter
    const egne = document.createElement('section');
    egne.className = 'egne';
    el.append(egne);
    EgneOrd.vis(egne, () => oppdaterOppsett());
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
    videre() {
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
    nullstill() { lager.sett(`${NOKKEL}.poeng`, {}); r.fikk = {}; },
  };

  el.addEventListener('click', e => {
    const knapp = e.target.closest('button');
    if (!knapp) return;
    const { gjor, felt, verdi, mistenk, alle } = knapp.dataset;
    if (gjor === 'bok') {
      blaIBoka();
    } else if (gjor) {
      if (gjor === 'avbryt' && r.fase !== 'resultat' && !confirm('Vil dere avbryte runden?')) return;
      handlinger[gjor]();
      tegn();
      scrollTo(0, 0);
      el.querySelector('h1').focus({ preventScroll: true });
    } else if (felt) {
      const v = JSON.parse(verdi);
      if (felt !== 'tema') valg[felt] = v;
      else valg.av = valg.av.includes(v) ? valg.av.filter(t => t !== v) : [...valg.av, v];
      lager.sett(`${NOKKEL}.valg`, valg);
      oppdaterOppsett();
      [...el.querySelectorAll(`[data-felt="${felt}"]`)].find(b => b.dataset.verdi === verdi)?.focus();
    } else if (alle) {
      valg.av = alle === '1' ? [] : temaer();
      lager.sett(`${NOKKEL}.valg`, valg);
      oppdaterOppsett();
      el.querySelector(`[data-alle="${alle}"]`).focus();
    } else if (mistenk) {
      if (r.mistenkt.includes(mistenk)) r.mistenkt = r.mistenkt.filter(id => id !== mistenk);
      else r.mistenkt = [...r.mistenkt, mistenk].slice(-r.impostere.length); // den eldste ryker når det er fullt
      tegn();
      el.querySelector(`[data-mistenk="${mistenk}"]`).focus();
    }
  });

  tegn();
}
