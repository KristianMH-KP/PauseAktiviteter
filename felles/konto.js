/* Kontoer med brukernavn og passord, lagret i Firebase. Av så lenge konto-oppsett.js er tom. */
const Konto = (() => {
  const aktiv = !!(KONTO.apiKey && KONTO.databaseURL);
  let bruker = aktiv ? Pause.lager.hent('konto', null) : null; // { uid, navn, fornyer }
  let nokkel = '', utloper = 0;

  const FEIL = {
    EMAIL_EXISTS: 'Brukernavnet er tatt.',
    INVALID_LOGIN_CREDENTIALS: 'Feil brukernavn eller passord.',
    EMAIL_NOT_FOUND: 'Feil brukernavn eller passord.',
    INVALID_PASSWORD: 'Feil brukernavn eller passord.',
    WEAK_PASSWORD: 'Passordet må ha minst 6 tegn.',
    TOO_MANY_ATTEMPTS_TRY_LATER: 'For mange forsøk. Vent litt og prøv igjen.',
  };

  async function spor(url, valg) {
    let svar;
    try { svar = await fetch(url, valg); } catch { throw new Error('Får ikke kontakt med nettet.'); }
    const data = await svar.json().catch(() => null);
    if (!svar.ok) throw new Error(FEIL[data?.error?.message?.split(' ')[0]] || 'Noe gikk galt. Prøv igjen.');
    return data;
  }

  function husk(nyNokkel, sekunder) {
    nokkel = nyNokkel;
    utloper = Date.now() + (sekunder - 60) * 1000;
    Pause.lager.sett('konto', bruker);
  }

  async function inn(metode, navn, passord) {
    navn = navn.trim().toLowerCase();
    if (!/^[a-z0-9]{3,20}$/.test(navn)) throw new Error('Brukernavnet må ha 3–20 tegn, bare a–z og tall.');
    const data = await spor(`https://identitytoolkit.googleapis.com/v1/accounts:${metode}?key=${KONTO.apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // Firebase krever en e-postadresse. example.com kan aldri motta e-post.
      body: JSON.stringify({ email: `${navn}@pause.example.com`, password: passord, returnSecureToken: true }),
    });
    bruker = { uid: data.localId, navn, fornyer: data.refreshToken };
    husk(data.idToken, data.expiresIn);
  }

  // Nøkkelen varer en time, så den fornyes når det trengs.
  async function adresse(navn) {
    if (Date.now() > utloper) {
      const data = await spor(`https://securetoken.googleapis.com/v1/token?key=${KONTO.apiKey}`, {
        method: 'POST',
        body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: bruker.fornyer }),
      });
      bruker.fornyer = data.refresh_token;
      husk(data.id_token, data.expires_in);
    }
    return `${KONTO.databaseURL.replace(/\/$/, '')}/brukere/${bruker.uid}/${navn}.json?auth=${nokkel}`;
  }

  return {
    aktiv,
    bruker: () => bruker,
    lagKonto: (navn, passord) => inn('signUp', navn, passord),
    loggInn: (navn, passord) => inn('signInWithPassword', navn, passord),
    loggUt() { bruker = null; nokkel = ''; utloper = 0; Pause.lager.sett('konto', null); },
    hent: async navn => spor(await adresse(navn)),
    lagre: async (navn, data) => spor(await adresse(navn), { method: 'PUT', body: JSON.stringify(data) }),
  };
})();
