# Pauseaktiviteter

WARNING GAME IS 18+

En samling spill du kan spille med vennene dine på én telefon. 
(Ansvarsfraskrivelse; Denne koden er KI generert + menneskelig tillsyn)

## Legg ut på GitHub Pages

1. Push mappen til et repo på GitHub.
2. Gå til **Settings → Pages**.
3. Velg **Deploy from a branch**, deretter `main` og `/ (root)`, og trykk **Save**.

Etter et par minutter ligger siden på `https://<brukernavn>.github.io/<repo>/`.
Det er ingenting å installere eller bygge. Du kan også åpne `index.html` rett fra mappen.

## Lag et nytt spill

1. Kopier `spill/_mal` og gi kopien et navn, for eksempel `spill/quiz`.
2. Bytt ut `ikon.svg` og lag spillet i `index.html`.
3. Legg til en linje i `spill/liste.js`. Da dukker spillet opp på forsiden.

Dette får du fra `felles/pause.js`:

| Funksjon | Hva den gjør |
| --- | --- |
| `Pause.spillere()` | Spillerne som er med: `id`, `navn` og `farge` |
| `Pause.startside(element, valg)` | Lager startsiden med spillere, regler og startknapp |
| `Pause.laster(arbeid, minst)` | Viser lasteskjermen mens noe blir ferdig |
| `Pause.tavle(spillere, poeng)` | Lager en poengtavle |
| `Pause.spillerliste(element)` | Viser listen der man endrer spillerne |
| `Pause.brikke(farge)` | Tegner en spillbrikke |
| `Pause.trekk(liste)` / `Pause.stokk(liste)` | Trekker én tilfeldig / stokker listen |
| `Pause.lager.hent(navn, ellers)` / `.sett(navn, verdi)` | Lagrer noe på telefonen |
| `Pause.trygg(tekst)` | Bruk på navn før du setter dem inn i HTML |

## Kontoer for egne ord

Egne ord i Imposter lagres på telefonen. Vil dere ha kontoer, så ordene følger med til andre telefoner, trengs et gratis Firebase-prosjekt:

1. Gå til <https://console.firebase.google.com> og lag et prosjekt.
2. **Authentication → Sign-in method:** slå på **Email/Password**. Spillet bruker bare brukernavn, ikke ekte e-post.
3. **Realtime Database:** lag en database, velg **locked mode**, og lim inn dette under **Rules**:

   ```json
   {
     "rules": {
       "brukere": {
         "$uid": {
           ".read": "auth != null && auth.uid === $uid",
           ".write": "auth != null && auth.uid === $uid"
         }
       }
     }
   }
   ```
4. **Project settings → Your apps:** lag en web-app, og kopier `apiKey` og `databaseURL` inn i `felles/konto-oppsett.js`.

Innloggingen dukker opp i Imposter med en gang verdiene er på plass. Glemte passord kan ikke hentes tilbake, for det er ingen e-post på kontoen.

## Flere ord og spørsmål

Ordene i Imposter og Kjappe ord ligger i `felles/ord.js`, skrevet som `ord:hintord`.
Land, byer, filmer og fotballklubber er hentet fra Wikidata. Kjør `node verktoy/hent-ord.mjs` for å hente dem på nytt.
Temaene i Imposter 18+ (Spicy Hell) ligger i `felles/ord-spicy.js`. Formatet står øverst i filen.
Ordene i Mimeleken (Spicy Hell) ligger i `spill/mimelek/temaer.js`.
Spørsmålene i Hvem skrev det? (Spicy Hell) ligger i `spill/hvem-skrev/sporsmal.js`.
Oppgavene i Pekeleken ligger øverst i `spill/pekeleken/pekeleken.js`.
