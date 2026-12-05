/* Felles verktøy for alle spill. Alt ligger i det globale objektet Pause. */
const Pause = (() => {
  const PREFIKS = 'pauseaktiviteter.';

  // Lagring på telefonen. Tåler at nettleseren har slått lagring av.
  const lager = {
    hent(navn, ellers) {
      try { return JSON.parse(localStorage.getItem(PREFIKS + navn)) ?? ellers; } catch { return ellers; }
    },
    sett(navn, verdi) {
      try { localStorage.setItem(PREFIKS + navn, JSON.stringify(verdi)); } catch { /* spillet virker uten */ }
    },
  };

  // Gjør navn og annen fri tekst trygg å sette inn i HTML.
  const trygg = tekst => String(tekst).replace(/[&<>"']/g, t => `&#${t.charCodeAt(0)};`);

  const trekk = liste => liste[Math.floor(Math.random() * liste.length)];

  function stokk(liste) {
    const kopi = [...liste];
    for (let i = kopi.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [kopi[i], kopi[j]] = [kopi[j], kopi[i]];
    }
    return kopi;
  }

  // Spillbrikken. forkledd: true gir briller og bart.
  const FARGER = ['#e8bfd1', '#a76d99', '#b3a6d9', '#d9a0d0', '#8f7fb8', '#d09bbb',
    '#8f6299', '#d8cdee', '#c27fa0', '#a08bb0', '#f3d6e2', '#7d72b0'];
  function brikke(farge, { forkledd = false } = {}) {
    const ansikt = forkledd
      ? `<path d="M31 28c5 0 7 9 1 9s-6-9-1-9z" fill="#a76d99" stroke="#2f2a44" stroke-width="2"/>
         <g fill="#fff" stroke="#2f2a44" stroke-width="3"><circle cx="22" cy="25" r="7"/><circle cx="41" cy="25" r="7"/></g>
         <path d="M29 25h5" stroke="#2f2a44" stroke-width="3"/><circle cx="24" cy="25" r="2.5"/><circle cx="43" cy="25" r="2.5"/>
         <path d="M32 38c-4-4-9-2-14 2 4 3 11 4 14 1 3 3 10 2 14-1-5-4-10-6-14-2z"/>`
      : '<circle cx="24" cy="26" r="3"/><circle cx="39" cy="26" r="3"/>';
    return `<svg viewBox="0 0 64 96" fill="#2f2a44" aria-hidden="true"><g stroke="#2f2a44" stroke-width="3" stroke-linejoin="round" fill="${farge}">
      <path d="M6 92c0-9 7-13 11-23 3-8 5-16 5-24h20c0 8 2 16 5 24 4 10 11 14 11 23z"/><circle cx="32" cy="27" r="23"/></g>${ansikt}</svg>`;
  }

  // Spillerne deles mellom alle spill, så navnene skrives bare én gang.
  const nySpiller = liste => {
    const ledig = FARGER.findIndex(f => !liste.some(s => s.farge === f));
    const nr = [...Array(99).keys()].map(i => `Spiller ${i + 1}`).find(n => !liste.some(s => s.navn === n));
    return { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), navn: nr, farge: FARGER[Math.max(0, ledig)] };
  };
  let liste = lager.hent('spillere', null);
  if (!Array.isArray(liste) || !liste.length) {
    liste = [];
    for (let i = 0; i < 4; i++) liste.push(nySpiller(liste));
  }
  // Bytter ut farger som ikke lenger finnes i paletten.
  for (const s of liste) if (!FARGER.includes(s.farge)) s.farge = nySpiller(liste).farge;
  const lagre = () => lager.sett('spillere', liste);
  lagre();

  // Tegner en redigerbar spillerliste i elementet. vedEndring kalles når noen kommer til eller går ut.
  function spillerliste(el, { maks = FARGER.length, vedEndring = () => {} } = {}) {
    const tegn = () => {
      el.innerHTML = `<ul class="spillere">${liste.map((s, i) => `<li>${brikke(s.farge)}
        <input id="spiller-${i}" data-i="${i}" maxlength="16" autocomplete="off" aria-label="Navn på spiller ${i + 1}" value="${trygg(s.navn)}">
        <button type="button" data-fjern="${i}" aria-label="Fjern ${trygg(s.navn)}" ${liste.length < 2 ? 'disabled' : ''}>×</button></li>`).join('')}</ul>
        <form class="navnefelt"><div class="navnefelt-skygge"></div>
          <button aria-label="Legg til spiller"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg></button>
          <input id="ny-spiller" maxlength="16" autocomplete="off" enterkeyhint="done" aria-label="Navn på ny spiller" placeholder="${liste.length < maks ? 'Skriv navn' : 'Fullt'}"></form>`;
    };
    // Vent til trykket er ferdig, ellers mister feltet markeringen igjen.
    el.addEventListener('focusin', e => { if (e.target.matches('input')) setTimeout(() => e.target.select()); });
    el.oninput = e => { if (!e.target.dataset.i) return; liste[e.target.dataset.i].navn = e.target.value; lagre(); };
    el.onchange = e => { // tomt navn får et standardnavn
      if (!e.target.dataset.i) return;
      const s = liste[e.target.dataset.i];
      s.navn = s.navn.trim() || nySpiller(liste).navn;
      e.target.value = s.navn;
      lagre();
    };
    el.onkeydown = e => { if (e.key === 'Enter' && e.target.dataset.i) e.target.blur(); };
    el.onclick = e => {
      const knapp = e.target.closest('[data-fjern]');
      if (!knapp) return;
      liste.splice(knapp.dataset.fjern, 1);
      lagre(); tegn(); vedEndring();
    };
    el.onsubmit = e => {
      e.preventDefault();
      const navn = el.querySelector('#ny-spiller').value.trim();
      // Et nytt navn tar først plassen til "Spiller 1" og de andre som ikke har fått navn.
      const ledig = navn && liste.find(s => /^Spiller [0-9]+$/.test(s.navn));
      if (ledig) ledig.navn = navn;
      else if (liste.length < maks) liste.push({ ...nySpiller(liste), ...(navn && { navn }) });
      else return;
      lagre(); tegn(); vedEndring();
      el.querySelector('#ny-spiller').focus(); // klar for neste navn
    };
    tegn();
  }

  // Viser lasteskjermen til arbeidet er ferdig, og minst så mange millisekunder.
  async function laster(arbeid, minst = 0) {
    const el = document.createElement('div');
    el.className = 'laster';
    el.setAttribute('role', 'status');
    el.innerHTML = '<div class="glitch" data-glitch="Laster...">Laster...</div>';
    document.body.append(el);
    try {
      return (await Promise.all([arbeid, new Promise(r => setTimeout(r, minst))]))[0];
    } finally {
      el.remove();
    }
  }

  // Startsiden til et spill: tittel, spillere, regler og startknapp.
  // innhold(element) kan tegne egne valg i stedet for reglene, og gi tilbake en tekst hvis noe mangler.
  function startside(el, { navn, tekst, regler = [], min = 2, innhold, start, tilbake = '../../index.html' }) {
    el.innerHTML = `<a class="tilbake" href="${tilbake}">Alle spill</a>
      <header class="hode"><div><h1 tabindex="-1">${navn}</h1><p>${tekst}</p></div><img src="ikon.svg" alt=""></header>
      <div class="oppsett"><section><h2>Spillere</h2><div class="hvem"></div></section>
      <section class="regler"><h2>Slik spiller dere</h2><ol>${regler.map(r => `<li>${r}</li>`).join('')}</ol></section>
      <button class="knapp stor start"></button></div>`;
    const knapp = el.querySelector('.start');
    const oppdater = () => {
      const feil = innhold?.(el.querySelector('.regler')) || '';
      const mangler = liste.length < min ? `Dere må være minst ${min}` : feil;
      knapp.disabled = !!mangler;
      knapp.textContent = mangler || 'Start spillet';
    };
    knapp.onclick = async () => {
      knapp.disabled = true;
      await laster(null, 1200);
      start();
    };
    spillerliste(el.querySelector('.hvem'), { vedEndring: oppdater });
    oppdater();
    return oppdater;
  }

  // Poengtavle, sortert med flest poeng først. poeng og fikk er { spillerId: tall }.
  const tavle = (spillere, poeng, fikk = {}) => `<ul class="poeng" aria-label="Poeng">${[...spillere]
    .sort((a, b) => (poeng[b.id] || 0) - (poeng[a.id] || 0))
    .map(s => `<li>${brikke(s.farge)}<span>${trygg(s.navn)}</span><span class="pluss">${fikk[s.id] ? `+${fikk[s.id]}` : ''}</span><b>${poeng[s.id] || 0}</b></li>`).join('')}</ul>`;

  // Tilbakeknappen kan vise en gammel kopi av siden. Last på nytt så spillerne stemmer.
  addEventListener('pageshow', e => { if (e.persisted) location.reload(); });

  return { lager, trygg, trekk, stokk, brikke, spillerliste, startside, tavle, laster, spillere: () => liste.map(s => ({ ...s })) };
})();
