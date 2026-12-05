{
  const { lager, trygg, stokk, brikke } = Pause;
  const el = document.getElementById('spill');
  const valg = { runder: 2, sekunder: 60, av: [], ...lager.hent('mimelek.valg', {}) };
  const temaer = () => Object.keys(MIME);
  const valgte = () => temaer().filter(t => !valg.av.includes(t));
  let spillere, ord, tur, antallTurer, poeng, fikk, gjeldende, sett, slutt = 0;

  // ---------- Oppsett ----------
  const gruppe = (tittel, felt, muligheter) => `<fieldset><legend>${tittel}</legend><div class="valg">${muligheter.map(([verdi, tekst]) =>
    `<button data-felt="${felt}" data-verdi='${JSON.stringify(verdi)}' aria-pressed="${felt === 'tema' ? !valg.av.includes(verdi) : valg[felt] === verdi}">${trygg(tekst)}</button>`).join('')}</div></fieldset>`;

  function tegnValg(side) {
    side.innerHTML = `<h2>Valg</h2>
      ${gruppe('Runder', 'runder', [[1, '1'], [2, '2'], [3, '3']])}
      ${gruppe('Tid per ord', 'sekunder', [[45, '45 sek'], [60, '60 sek'], [90, '90 sek']])}
      ${temaer().length
        ? gruppe(`Temaer (${valgte().flatMap(t => MIME[t]).length} ord)`, 'tema', temaer().map(t => [t, t]))
        : '<p>Ingen temaer ennå. Legg dem til i spill/mimelek/temaer.js.</p>'}`;
    return valgte().length ? '' : 'Velg minst ett tema';
  }

  let oppdater;
  const oppsett = () => {
    slutt = 0;
    oppdater = Pause.startside(el, {
      navn: 'Mimeleken', min: 3, innhold: tegnValg, start, tilbake: '../../spicy-hell.html',
      tekst: '18+',
    });
  };

  // ---------- Spillet ----------
  function start() {
    spillere = stokk(Pause.spillere());
    ord = [];
    tur = 0;
    antallTurer = spillere.length * valg.runder;
    poeng = {};
    nyTur();
  }

  function trekkOrd() {
    if (!ord.length) ord = stokk(valgte().flatMap(t => MIME[t].map(o => ({ ord: o, tema: t }))));
    return ord.pop();
  }

  const mimer = () => spillere[tur % spillere.length];
  const andre = () => spillere.filter(s => s !== mimer());
  const avslutt = '<button class="tilbake" data-gjor="avslutt">Avslutt</button>';

  function nyTur() {
    gjeldende = trekkOrd();
    sett = false;
    slutt = 0;
    vis(skjermer.ord());
  }

  const skjermer = {
    ord: () => `${avslutt}<p>Tur ${tur + 1} av ${antallTurer}</p><h1 tabindex="-1">Gi telefonen til ${trygg(mimer().navn)}</h1>
      <button class="ordkort hemmelig" data-gjor="se">${sett
        ? `<span>${trygg(gjeldende.tema)}</span><b>${trygg(gjeldende.ord)}</b>`
        : '<span>Trykk for å se</span>'}</button>
      ${sett ? '<button class="knapp" data-gjor="bytt">Nytt ord</button>' : ''}
      <button class="knapp stor" data-gjor="mim" ${sett ? '' : 'disabled'}>Skjul og start klokka</button>`,
    mim: () => `${avslutt}<p>${trygg(mimer().navn)}</p><div class="klokke" role="timer"></div>
      <h1 tabindex="-1">Hvem gjettet det?</h1>
      <div class="hvemdet ${andre().length === 4 ? 'fire' : ''}">${andre().map(s => `<button data-id="${s.id}">${brikke(s.farge)}${trygg(s.navn)}</button>`).join('')}</div>
      <button class="knapp" data-gjor="ingen">Ingen klarte det</button>`,
    svar(hvem) {
      const siste = tur === antallTurer - 1;
      return `<p>Ordet var</p><h1 tabindex="-1" class="glitch fasit" data-glitch="${trygg(gjeldende.ord)}">${trygg(gjeldende.ord)}</h1>
        <p>${hvem ? `${trygg(hvem.navn)} gjettet det. ${trygg(mimer().navn)} og ${trygg(hvem.navn)} får 1 poeng.` : 'Ingen klarte det denne gangen.'}</p>
        ${Pause.tavle(spillere, poeng, fikk)}
        <button class="knapp stor" data-gjor="${siste ? 'ferdig' : 'neste'}">${siste ? 'Se hvem som vant' : 'Neste'}</button>`;
    },
    ferdig() {
      const best = Math.max(...spillere.map(s => poeng[s.id] || 0));
      const vinnere = spillere.filter(s => (poeng[s.id] || 0) === best).map(s => trygg(s.navn));
      return `<h1 tabindex="-1">${vinnere.join(' og ')} ${vinnere.length > 1 ? 'deler seieren' : 'vant'}!</h1>
        ${Pause.tavle(spillere, poeng)}
        <button class="knapp stor" data-gjor="start">Spill igjen</button><button class="knapp" data-gjor="oppsett">Endre oppsett</button>`;
    },
  };

  function vis(html) {
    el.innerHTML = `<div class="runde">${html}</div>`;
    scrollTo(0, 0);
    el.querySelector('h1').focus({ preventScroll: true });
    tikk();
  }

  function gjettet(id) {
    slutt = 0;
    const hvem = andre().find(s => s.id === id);
    fikk = {};
    if (hvem) for (const s of [mimer(), hvem]) { fikk[s.id] = 1; poeng[s.id] = (poeng[s.id] || 0) + 1; }
    vis(skjermer.svar(hvem));
  }

  // Klokka. Når tiden er ute, kan dere fortsatt trykke på den som rakk å gjette.
  function tikk() {
    const klokke = el.querySelector('.klokke');
    if (!klokke || !slutt) return;
    const s = Math.max(0, Math.ceil((slutt - Date.now()) / 1000));
    const tekst = s ? String(s) : 'Tiden er ute!';
    if (klokke.textContent === tekst) return;
    if (!s && klokke.textContent) navigator.vibrate?.([200, 100, 200]);
    klokke.textContent = tekst;
    klokke.classList.toggle('ute', !s);
  }
  setInterval(tikk, 200);

  el.addEventListener('click', e => {
    const knapp = e.target.closest('button');
    if (!knapp) return;
    const { gjor, felt, verdi, id } = knapp.dataset;
    if (felt) {
      const v = JSON.parse(verdi);
      if (felt !== 'tema') valg[felt] = v;
      else valg.av = valg.av.includes(v) ? valg.av.filter(t => t !== v) : [...valg.av, v];
      lager.sett('mimelek.valg', valg);
      oppdater();
      [...el.querySelectorAll(`[data-felt="${felt}"]`)].find(b => b.dataset.verdi === verdi)?.focus();
      return;
    }
    if (id) return gjettet(id);
    if (gjor === 'avslutt' && !confirm('Vil dere avslutte spillet?')) return;
    ({
      se() { sett = !sett; vis(skjermer.ord()); },
      bytt() { gjeldende = trekkOrd(); vis(skjermer.ord()); },
      mim() { slutt = Date.now() + valg.sekunder * 1000; vis(skjermer.mim()); },
      ingen: () => gjettet(null),
      neste() { tur++; nyTur(); },
      ferdig: () => vis(skjermer.ferdig()),
      start,
      oppsett,
      avslutt: oppsett,
    })[gjor]?.();
  });

  oppsett();
}
