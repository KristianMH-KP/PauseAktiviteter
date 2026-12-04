/* Egne ord i Imposter. Lagres på telefonen, og på kontoen når noen er logget inn. */
const EgneOrd = (() => {
  const { lager, trygg } = Pause;
  const sted = () => `egneord.${Konto.bruker()?.uid ?? 'gjest'}`;
  const usendt = () => lager.hent(`${sted()}.usendt`, false);
  const gyldige = data => (Array.isArray(data) ? data.filter(o => typeof o?.ord === 'string') : []);
  const flett = (...lister) => {
    const alle = new Map();
    for (const o of lister.flat()) if (!alle.has(o.ord.toLowerCase())) alle.set(o.ord.toLowerCase(), o);
    return [...alle.values()];
  };

  let liste = gyldige(lager.hent(sted(), []));
  let el, vedEndring = () => {}, melding = '', ko = Promise.resolve();

  // Sender ordene til kontoen, én sending om gangen. Feiler det, prøver vi igjen neste gang siden åpnes.
  function send() {
    const her = sted();
    lager.sett(`${her}.usendt`, true);
    ko = ko.then(async () => {
      if (sted() !== her) return;
      const sendt = JSON.stringify(liste);
      try {
        await Konto.lagre('egneord', liste);
        if (sted() === her && JSON.stringify(liste) === sendt) lager.sett(`${her}.usendt`, false);
        melding = '';
      } catch (feil) {
        melding = `Ordene er lagret på telefonen, men ikke på kontoen ennå. ${feil.message}`;
      }
      tegnMelding();
    });
    return ko;
  }

  function endre(ny) {
    liste = ny;
    lager.sett(sted(), liste);
    if (Konto.bruker()) send();
    tegn();
    vedEndring();
  }

  // Henter ordene som kan være lagt til fra en annen telefon.
  async function hentNye() {
    if (!Konto.bruker()) return;
    if (usendt()) { send(); return; }
    const her = sted();
    try {
      const sky = gyldige(await Konto.hent('egneord'));
      if (sted() !== her || usendt() || JSON.stringify(sky) === JSON.stringify(liste)) return;
      liste = sky;
      lager.sett(her, liste);
      tegnListe();
      vedEndring();
    } catch { /* bruker ordene som ligger på telefonen */ }
  }

  async function inn(metode, navn, passord) {
    const fraTelefonen = liste;
    melding = '';
    try {
      await Pause.laster((async () => {
        await Konto[metode](navn, passord);
        try {
          const sky = gyldige(await Konto.hent('egneord'));
          liste = flett(sky, usendt() ? gyldige(lager.hent(sted(), [])) : [], fraTelefonen);
        } catch (feil) {
          Konto.loggUt();
          throw feil;
        }
        lager.sett(sted(), liste);
        await send();
        if (!usendt()) lager.sett('egneord.gjest', []); // ordene har flyttet inn på kontoen
      })());
    } catch (feil) {
      melding = feil.message;
      tegnMelding(); // skjemaet blir stående, så brukernavnet ikke må skrives på nytt
      return;
    }
    tegn();
    vedEndring();
  }

  function ut() {
    if (!usendt()) lager.sett(sted(), []); // la ikke ordene ligge igjen på en lånt telefon
    Konto.loggUt();
    liste = gyldige(lager.hent(sted(), []));
    melding = '';
    tegn();
    vedEndring();
  }

  // ---------- Visning ----------
  const tegnMelding = () => { if (el) el.querySelector('.feil').textContent = melding; };
  const tegnListe = () => {
    if (el) el.querySelector('ul').innerHTML = liste.map((o, i) =>
      `<li><span>${trygg(o.ord)}${o.hint ? ` <small>hint: ${trygg(o.hint)}</small>` : ''}</span><button data-slett="${i}" aria-label="Slett ${trygg(o.ord)}">×</button></li>`).join('');
  };

  const konto = () => {
    if (!Konto.aktiv) return '';
    if (Konto.bruker()) return `<h2>Konto</h2><p>Logget inn som <b>${trygg(Konto.bruker().navn)}</b>. Ordene følger med til andre telefoner.</p><button class="knapp" data-ut>Logg ut</button>`;
    return `<h2>Konto</h2><p>Logg inn for å ha ordene dine på alle telefoner.</p>
      <form id="konto"><label>Brukernavn<input id="brukernavn" autocomplete="username" autocapitalize="none" maxlength="20" required></label>
      <label>Passord<input id="passord" type="password" autocomplete="current-password" minlength="6" required></label>
      <button class="knapp" value="loggInn">Logg inn</button><button class="knapp" value="lagKonto">Lag konto</button></form>`;
  };

  function tegn() {
    if (!el) return;
    el.innerHTML = `<div><h2>Egne ord</h2><p>Skriv ord bare dere skjønner. De blir et eget tema.</p>
      <form id="nyttord"><label>Ord<input id="ord" maxlength="28" autocomplete="off" required></label>
      <label>Hintord (valgfritt)<input id="hint" maxlength="20" autocomplete="off"></label><button class="knapp">Legg til ord</button></form><ul></ul></div>
      <div>${konto()}<p class="feil" role="alert"></p></div>`;
    tegnListe();
    tegnMelding();
  }

  function vis(element, endret) {
    el = element;
    vedEndring = endret;
    tegn();
    el.addEventListener('submit', e => {
      e.preventDefault();
      const felt = id => el.querySelector(`#${id}`).value.trim();
      if (e.target.id === 'konto') { inn(e.submitter?.value || 'loggInn', felt('brukernavn'), el.querySelector('#passord').value); return; }
      if (!felt('ord')) return;
      endre(flett([{ ord: felt('ord'), hint: felt('hint') }], liste));
      el.querySelector('#ord').focus();
    });
    el.addEventListener('click', e => {
      const knapp = e.target.closest('button');
      if (knapp?.dataset.slett) endre(liste.filter((_, i) => i !== +knapp.dataset.slett));
      if (knapp && 'ut' in knapp.dataset) ut();
    });
    hentNye();
  }

  return { liste: () => liste, vis };
})();
