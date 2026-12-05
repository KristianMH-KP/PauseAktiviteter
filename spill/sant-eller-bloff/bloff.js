/* Temaene i Sant eller bløff. Én linje per tema. */
const TEMAER = `Det ekleste du har spist
Den mest pinlige gangen du var full
Den verste daten du har vært på
Gangen du nesten ble tatt av politiet
Det verste du har gjort mot en eks
Den ekleste do-opplevelsen din
Gangen du løy deg ut av noe stort
Det mest ulovlige du har sluppet unna med
Det verste nachspielet du har vært på
Den største løgnen du har fortalt foreldrene dine
Gangen du våknet et sted du ikke kjente igjen
Det mest pinlige som har skjedd foran crushen din
Den verste jobben du har hatt
Gangen du ble kastet ut av et sted
Det rareste du har gjort for penger
Den dummeste måten du har skadet deg på
Gangen du sendte noe til feil person
Det slemmeste du har sagt om noen som hørte det
Den mest kleine familiemiddagen
Gangen du kastet opp på feil sted
Det verste du har gjort på ferie
Den største hevnen du har tatt
Det dummeste du har stjålet
Gangen du ble avslørt i en løgn
Den rareste personen du har kysset
Det mest pinlige på mobilen din akkurat nå
Gangen du ble dumpet på verst mulig måte
Det ekleste du har funnet i en seng
Den verste dagen-derpå du har hatt
Det dummeste du har gjort for å imponere noen
Det kleineste møtet med en lærer utenfor skolen
Det verste du har gjort på en fest
Gangen du skyldte på noen andre
Det ekleste du har sett på bussen eller toget
Den dummeste grunnen til at du har grått`.split('\n');

{
  const { trygg, stokk, trekk, brikke } = Pause;
  const el = document.getElementById('spill');
  const POENG_FORTELLER = 3;
  let spillere, nr, tema, sant, stemmer, poeng, fikk, sett;

  const oppsett = () => Pause.startside(el, {
    navn: 'Sant eller bløff', min: 3, start, tilbake: '../../spicy-hell.html',
    tekst: '18+. Fortell den villeste historien du har. Er den sann, eller diktet du den opp?',
    regler: [
      'Telefonen sier i hemmelighet om historien din skal være sann eller en bløff.',
      'Fortell en historie om temaet. Jo villere, jo bedre.',
      'De andre stemmer samtidig: sant eller bløff?',
      `Tar flertallet feil, får du ${POENG_FORTELLER} poeng. Alle som gjetter riktig, får 1 poeng.`,
    ],
  });

  function start() {
    spillere = stokk(Pause.spillere());
    nr = 0;
    poeng = {};
    nyForteller();
  }

  function nyForteller() {
    tema = trekk(TEMAER);
    sant = Math.random() < 0.5;
    stemmer = {};
    sett = false;
    vis(skjermer.tema());
  }

  const forteller = () => spillere[nr];
  const andre = () => spillere.filter(s => s !== forteller());
  const avslutt = '<button class="tilbake" data-gjor="avslutt">Avslutt</button>';

  const skjermer = {
    tema: () => `${avslutt}<p>Tema for ${trygg(forteller().navn)}</p><h1 tabindex="-1" class="oppgave">${tema}</h1>
      <button class="knapp stor" data-gjor="hemmelig">Gi telefonen til ${trygg(forteller().navn)}</button>
      <button class="knapp" data-gjor="nytt">Nytt tema</button>`,
    hemmelig: () => `${avslutt}<h1 tabindex="-1">Bare for ${trygg(forteller().navn)}</h1>
      <button class="ordkort hemmelig" data-gjor="se" aria-live="polite">${sett
        ? `<span>Historien din skal være</span><b>${sant ? 'Sann' : 'Bløff'}</b><span>${sant ? 'Fortell noe som faktisk har skjedd.' : 'Dikt opp noe som høres ekte ut.'}</span>`
        : '<span>Trykk for å se</span>'}</button>
      <button class="knapp stor" data-gjor="fortell" ${sett ? '' : 'disabled'}>Skjul og fortell</button>`,
    fortell: () => `${avslutt}<p>${trygg(forteller().navn)} forteller</p><h1 tabindex="-1" class="oppgave">${tema}</h1>
      <p>Når historien er ferdig: tell til tre, og alle viser tommel opp for sant eller ned for bløff.</p>
      <button class="knapp stor" data-gjor="stem">Til avstemning</button>`,
    stem() {
      const mangler = andre().filter(s => !(s.id in stemmer)).length;
      return `${avslutt}<h1 tabindex="-1">Hva stemte dere?</h1>
        <ul class="stemmer">${andre().map(s => `<li>${brikke(s.farge)}<span>${trygg(s.navn)}</span>
          <button data-id="${s.id}" data-svar="1" aria-pressed="${stemmer[s.id] === true}">Sant</button>
          <button data-id="${s.id}" data-svar="0" aria-pressed="${stemmer[s.id] === false}">Bløff</button></li>`).join('')}</ul>
        <button class="knapp stor" data-gjor="avslor" ${mangler ? 'disabled' : ''}>${mangler ? `${mangler} har ikke stemt` : 'Avslør'}</button>`;
    },
    svar() {
      const siste = nr === spillere.length - 1;
      const feil = andre().filter(s => stemmer[s.id] !== sant).length;
      return `<p>${trygg(forteller().navn)} sin historie var</p>
        <h1 tabindex="-1" class="glitch fasit" data-glitch="${sant ? 'Sann' : 'Bløff'}">${sant ? 'Sann' : 'Bløff'}</h1>
        <p>${feil} av ${andre().length} tok feil. ${feil > andre().length / 2 ? `${trygg(forteller().navn)} lurte flertallet!` : 'Flertallet gjennomskuet det.'}</p>
        ${Pause.tavle(spillere, poeng, fikk)}
        <button class="knapp stor" data-gjor="${siste ? 'ferdig' : 'neste'}">${siste ? 'Se hvem som vant' : 'Neste forteller'}</button>`;
    },
    ferdig() {
      const best = Math.max(...spillere.map(s => poeng[s.id] || 0));
      const vinnere = spillere.filter(s => (poeng[s.id] || 0) === best).map(s => trygg(s.navn));
      return `<h1 tabindex="-1">${vinnere.join(' og ')} ${vinnere.length > 1 ? 'deler seieren' : 'vant'}!</h1>
        ${Pause.tavle(spillere, poeng)}
        <button class="knapp stor" data-gjor="start">Spill igjen</button><button class="knapp" data-gjor="oppsett">Endre spillere</button>`;
    },
  };

  function vis(html) {
    el.innerHTML = `<div class="runde">${html}</div>`;
    scrollTo(0, 0);
    el.querySelector('h1').focus({ preventScroll: true });
  }

  function avslor() {
    const feil = andre().filter(s => stemmer[s.id] !== sant).length;
    fikk = {};
    if (feil > andre().length / 2) fikk[forteller().id] = POENG_FORTELLER;
    for (const s of andre()) if (stemmer[s.id] === sant) fikk[s.id] = 1;
    for (const id in fikk) poeng[id] = (poeng[id] || 0) + fikk[id];
  }

  el.addEventListener('click', e => {
    const knapp = e.target.closest('button');
    if (!knapp) return;
    const { gjor, id, svar } = knapp.dataset;
    if (id) {
      stemmer[id] = svar === '1';
      vis(skjermer.stem());
      el.querySelector(`[data-id="${id}"][data-svar="${svar}"]`).focus();
      return;
    }
    if (gjor === 'avslutt' && !confirm('Vil dere avslutte spillet?')) return;
    ({
      nytt() { tema = trekk(TEMAER.filter(t => t !== tema)); vis(skjermer.tema()); },
      hemmelig: () => vis(skjermer.hemmelig()),
      se() { sett = !sett; vis(skjermer.hemmelig()); },
      fortell: () => vis(skjermer.fortell()),
      stem: () => vis(skjermer.stem()),
      avslor() { avslor(); vis(skjermer.svar()); },
      neste() { nr++; nyForteller(); },
      ferdig: () => vis(skjermer.ferdig()),
      start,
      oppsett,
      avslutt: oppsett,
    })[gjor]?.();
  });

  oppsett();
}
