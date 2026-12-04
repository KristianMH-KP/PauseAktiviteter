# Pauseaktiviteter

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
| `Pause.spillerliste(element)` | Viser listen der man endrer spillerne |
| `Pause.brikke(farge)` | Tegner en spillbrikke |
| `Pause.trekk(liste)` / `Pause.stokk(liste)` | Trekker én tilfeldig / stokker listen |
| `Pause.lager.hent(navn, ellers)` / `.sett(navn, verdi)` | Lagrer noe på telefonen |
| `Pause.trygg(tekst)` | Bruk på navn før du setter dem inn i HTML |

## Flere ord i Imposter

Ordene ligger i `spill/imposter/ord.js`.
