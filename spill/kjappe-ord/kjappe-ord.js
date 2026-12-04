{
  const { trygg, stokk } = Pause;
  const el = document.getElementById('spill');
  const SEKUNDER = 60;
  let spillere, ord, nr, poeng, slutt = 0; // slutt = når tiden går ut, 0 når klokka står

  const oppsett = () => Pause.startside(el, {
    navn: 'Kjappe ord', min: 2, start,
    tekst: 'Forklar så mange ord du klarer på ett minutt.',
    regler: [
      'Én spiller har telefonen og forklarer ordet på skjermen.',
      'Du kan ikke si ordet, deler av det eller hva det heter på engelsk.',
      'De andre roper det de tror. Trykk «Riktig» når noen har det.',
      'Alle får ett minutt hver. Den som får forklart flest ord, vinner.',
    ],
  });

  function start() {
    spillere = stokk(Pause.spillere());
    ord = stokk(Object.values(ORD).flat());
    nr = 0;
    poeng = {};
    klar();
  }

  function vis(html) {
    el.innerHTML = `<div class="runde">${html}</div>`;
    scrollTo(0, 0);
    el.querySelector('h1').focus({ preventScroll: true });
  }

  const klar = () => vis(`<button class="tilbake" data-gjor="avslutt">Avslutt</button>
    <h1 tabindex="-1">Gi telefonen til ${trygg(spillere[nr].navn)}</h1>
    <p>Du forklarer, de andre gjetter. Klokka starter når du trykker.</p>
    <button class="knapp stor" data-gjor="kjor">Start klokka</button>`);

  function nesteOrd() {
    if (!ord.length) ord = stokk(Object.values(ORD).flat());
    vis(`<div class="klokke"></div><h1 tabindex="-1" class="ordkort">${ord.pop().ord}</h1>
      <button class="knapp stor" data-gjor="riktig">Riktig</button>
      <button class="knapp" data-gjor="hopp">Hopp over</button>`);
    tikk();
  }

  function ferdig() {
    slutt = 0;
    const s = spillere[nr++], siste = nr === spillere.length;
    vis(`<h1 tabindex="-1">Tiden er ute!</h1><p>${trygg(s.navn)} klarte ${poeng[s.id] || 0} ord.</p>${Pause.tavle(spillere, poeng)}
      <button class="knapp stor" data-gjor="${siste ? 'start' : 'klar'}" disabled>${siste ? 'Spill igjen' : 'Neste spiller'}</button>
      ${siste ? '<button class="knapp" data-gjor="oppsett">Endre spillere</button>' : ''}`);
    navigator.vibrate?.([200, 100, 200]);
    // Litt pause, så et sent trykk på «Riktig» ikke hopper videre.
    const knapp = el.querySelector('.stor');
    setTimeout(() => { knapp.disabled = false; }, 900);
  }

  function tikk() {
    if (!slutt) return;
    const s = Math.ceil((slutt - Date.now()) / 1000);
    if (s <= 0) ferdig(); else el.querySelector('.klokke').textContent = s;
  }
  setInterval(tikk, 200);

  el.addEventListener('click', e => {
    const gjor = e.target.closest('button')?.dataset.gjor;
    if (gjor === 'kjor') { slutt = Date.now() + SEKUNDER * 1000; nesteOrd(); }
    if (gjor === 'riktig') { const { id } = spillere[nr]; poeng[id] = (poeng[id] || 0) + 1; nesteOrd(); }
    if (gjor === 'hopp') nesteOrd();
    if (gjor === 'klar') klar();
    if (gjor === 'start') start();
    if (gjor === 'oppsett' || (gjor === 'avslutt' && confirm('Vil dere avslutte spillet?'))) oppsett();
  });

  oppsett();
}
