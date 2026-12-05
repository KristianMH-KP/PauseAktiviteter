{
  const { lager, trygg, stokk, brikke } = Pause;
  const el = document.getElementById('spill');
  const valg = { antall: 3, ...lager.hent('hvem-skrev.valg', {}) };
  let spillere, sporsmal, nr, svar, skriver, visning, gjett, poeng, fikk;

  // ---------- Oppsett ----------
  const gruppe = (tittel, felt, muligheter) => `<fieldset><legend>${tittel}</legend><div class="valg">${muligheter.map(([verdi, tekst]) =>
    `<button data-felt="${felt}" data-verdi="${verdi}" aria-pressed="${valg[felt] === verdi}">${tekst}</button>`).join('')}</div></fieldset>`;

  let oppdater;
  const oppsett = () => {
    oppdater = Pause.startside(el, {
      navn: 'Hvem skrev det?', min: 3, start, tilbake: '../../spicy-hell.html',
      tekst: '18+. Alle svarer anonymt på samme spørsmål. Gjett hvem som skrev hva.',
      innhold: side => {
        side.innerHTML = `<h2>Slik spiller dere</h2><ol>
          <li>Telefonen går rundt. Alle skriver et svar på spørsmålet uten at de andre ser.</li>
          <li>Svarene leses opp ett og ett. Alle velger hvem de tror skrev det, også den som skrev det.</li>
          <li>Gjetter du riktig, får du 1 poeng. Den som skrev, får 1 poeng for hver som gjettet feil.</li></ol>
          ${gruppe('Antall spørsmål', 'antall', [[3, '3'], [5, '5'], [8, '8']])}`;
        return '';
      },
    });
  };

  // ---------- Spillet ----------
  function start() {
    spillere = Pause.spillere();
    sporsmal = stokk(SPORSMAL).slice(0, valg.antall);
    nr = 0;
    poeng = {};
    nyttSporsmal();
  }

  function nyttSporsmal() {
    svar = [];
    skriver = 0;
    vis(skjermer.sporsmal());
  }

  const avslutt = '<button class="tilbake" data-gjor="avslutt">Avslutt</button>';
  const navn = id => trygg(spillere.find(s => s.id === id).navn);

  const skjermer = {
    sporsmal: () => `${avslutt}<p>Spørsmål ${nr + 1} av ${sporsmal.length}</p><h1 tabindex="-1" class="oppgave">${trygg(sporsmal[nr])}</h1>
      <button class="knapp stor" data-gjor="skriv">Gi telefonen til ${trygg(spillere[0].navn)}</button>`,
    skriv: () => `${avslutt}<h1 tabindex="-1">Bare for ${trygg(spillere[skriver].navn)}</h1>
      <p class="sporsmalet">${trygg(sporsmal[nr])}</p>
      <form id="svar"><label for="svartekst" class="skjult">Svaret ditt</label>
      <textarea id="svartekst" maxlength="200" rows="4" placeholder="Skriv svaret ditt" required></textarea>
      <button class="knapp stor" disabled>${skriver === spillere.length - 1 ? 'Lagre og les opp svarene' : `Lagre og gi til ${trygg(spillere[skriver + 1].navn)}`}</button></form>`,
    gjett() {
      const a = svar[visning], mangler = spillere.filter(s => !gjett[s.id]).length;
      return `${avslutt}<p>Svar ${visning + 1} av ${svar.length}</p><p class="sporsmalet">${trygg(sporsmal[nr])}</p>
        <div class="ordkort svaret">${trygg(a.tekst)}</div>
        <h1 tabindex="-1" class="gjett-tittel">Hvem skrev det?</h1>
        <ul class="gjett">${spillere.map(s => `<li>${brikke(s.farge)}<label for="gjett-${s.id}">${trygg(s.navn)}</label>
          <select id="gjett-${s.id}" data-id="${s.id}"><option value="">Velg</option>${spillere.map(m =>
            `<option value="${m.id}" ${gjett[s.id] === m.id ? 'selected' : ''}>${trygg(m.navn)}</option>`).join('')}</select></li>`).join('')}</ul>
        <button class="knapp stor" data-gjor="avslor" ${mangler ? 'disabled' : ''}>${mangler ? `${mangler} har ikke valgt` : 'Avslør'}</button>`;
    },
    fasit() {
      const a = svar[visning], lurt = spillere.filter(s => s.id !== a.id && gjett[s.id] !== a.id).length;
      const siste = visning === svar.length - 1, sisteSporsmal = nr === sporsmal.length - 1;
      return `<p class="sporsmalet">«${trygg(a.tekst)}»</p><p>ble skrevet av</p>
        <h1 tabindex="-1" class="glitch fasit" data-glitch="${navn(a.id)}">${navn(a.id)}</h1>
        <p>${lurt ? `${navn(a.id)} lurte ${lurt} ${lurt === 1 ? 'spiller' : 'spillere'}.` : 'Alle gjennomskuet det.'}</p>
        ${Pause.tavle(spillere, poeng, fikk)}
        <button class="knapp stor" data-gjor="${!siste ? 'nesteSvar' : sisteSporsmal ? 'ferdig' : 'nesteSporsmal'}">${!siste ? 'Neste svar' : sisteSporsmal ? 'Se hvem som vant' : 'Neste spørsmål'}</button>`;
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
  }

  function nesteSvar() {
    gjett = {};
    vis(skjermer.gjett());
  }

  function avslor() {
    const a = svar[visning];
    fikk = {};
    for (const s of spillere) {
      if (s.id === a.id) continue; // den som skrev, gjetter bare for å skjule seg
      if (gjett[s.id] === a.id) fikk[s.id] = (fikk[s.id] || 0) + 1;
      else fikk[a.id] = (fikk[a.id] || 0) + 1;
    }
    for (const id in fikk) poeng[id] = (poeng[id] || 0) + fikk[id];
    vis(skjermer.fasit());
  }

  // ---------- Hendelser ----------
  el.addEventListener('input', e => {
    if (e.target.id === 'svartekst') el.querySelector('#svar button').disabled = !e.target.value.trim();
  });

  el.addEventListener('change', e => {
    const { id } = e.target.dataset;
    if (!id) return;
    gjett[id] = e.target.value;
    const mangler = spillere.filter(s => !gjett[s.id]).length;
    const knapp = el.querySelector('[data-gjor=avslor]');
    knapp.disabled = !!mangler;
    knapp.textContent = mangler ? `${mangler} har ikke valgt` : 'Avslør';
  });

  el.addEventListener('submit', e => {
    e.preventDefault();
    const tekst = el.querySelector('#svartekst').value.trim();
    if (!tekst) return;
    svar.push({ id: spillere[skriver].id, tekst });
    if (++skriver < spillere.length) return vis(skjermer.skriv()); // skjemaet tegnes på nytt, så svaret forsvinner
    svar = stokk(svar);
    visning = 0;
    nesteSvar();
  });

  el.addEventListener('click', e => {
    const knapp = e.target.closest('button');
    if (!knapp || knapp.closest('#svar')) return;
    const { gjor, felt, verdi } = knapp.dataset;
    if (felt) {
      valg[felt] = Number(verdi);
      lager.sett('hvem-skrev.valg', valg);
      oppdater();
      el.querySelector(`[data-felt="${felt}"][data-verdi="${verdi}"]`)?.focus();
      return;
    }
    if (gjor === 'avslutt' && !confirm('Vil dere avslutte spillet?')) return;
    ({
      skriv: () => vis(skjermer.skriv()),
      avslor,
      nesteSvar() { visning++; nesteSvar(); },
      nesteSporsmal() { nr++; nyttSporsmal(); },
      ferdig: () => vis(skjermer.ferdig()),
      start,
      oppsett,
      avslutt: oppsett,
    })[gjor]?.();
  });

  oppsett();
}
