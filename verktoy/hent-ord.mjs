// Henter kjente ting med norske navn fra Wikidata og lager felles/ord-wikidata.js.
// QLever er en rask, åpen søketjeneste for Wikidata. Kjør fra hovedmappen: node verktoy/hent-ord.mjs
// Spillet bruker bare den ferdige filen, så det virker selv om tjenesten er nede.
import { writeFileSync } from 'node:fs';

// Ord som ikke passer i spillet, eller som er feil i Wikidata.
const UTELAT = new Set(`Kasakhstan, Edirne, Curitiba, Dong Hoi, Valparaíso, Concepción, Krasnodar, Tirana, Macao, Bangkok, Frankfurt, Singapore by,
Bad Cat, Rock Dog, Oliver og gjengen, Et vakkert sinn, Dagen er din, Noen har det hett, Lawrence of Arabia, 12 edsvorne menn, Bernard og Bianca,
Charlottes tryllevev, To på rømmen, Mesterdetektiven Basil Mus, Apokalypse nå!, Kongens tale, Frihetens regn, Se opp, Min bror bjørnen, Titanic (1997),
Coritiba Foot Ball Club, Nea Salamis Famagusta FC, São Paulo Futebol Clube, Colo-Colo, Clube de Regatas do Flamengo, Persepolis FC, Palermo FC, Genoa CFC`.split(/,\s+/));

// Kjente ting som søket ikke finner.
const EKSTRA = {
  'Land': 'Danmark:Europa, Nederland:Europa, Cuba:Nord-Amerika, Jamaica:Nord-Amerika, Qatar:Asia, Kasakhstan:Asia',
  'Byer i verden': 'London:Storbritannia, Paris:Frankrike, Berlin:Tyskland, Madrid:Spania, Barcelona:Spania, Los Angeles:USA, Las Vegas:USA, Miami:USA, Bangkok:Thailand, Wien:Østerrike, Budapest:Ungarn, Lisboa:Portugal, Oslo:Norge, Göteborg:Sverige',
  'Filmer': 'Shrek 2:2004, Grease:1978, Jaws:1975, The Matrix:1999, Gladiator:2000, Forrest Gump:1994, Avatar:2009, Mamma Mia!:2008, Oppenheimer:2023, Olsenbanden:1969, Trolljegeren:2010, Bølgen:2015',
  'Fotballklubber': 'Barcelona:Spania, Chelsea:Storbritannia, Rosenborg:Norge, Bodø/Glimt:Norge, Brann:Norge, Vålerenga:Norge, Molde:Norge, Viking:Norge, Lillestrøm:Norge',
};
// "Liverpool FC" og "SSC Napoli" blir "Liverpool" og "Napoli"
const kortNavn = navn => navn.replace(/^(FC|SSC|SS|SL|AS|ACF|UC|VfB|A\.C\.) | (FC|CF|AFC|SK|JK|BC|FC 1909)$/g, '');

// hvem = hva vi leter etter, kjent = minste antall Wikipedia-språk, hint = hvor hintordet kommer fra
const TEMAER = {
  'Land': { hvem: '?i wdt:P31 wd:Q3624078.', kjent: 150, antall: 110, hint: '?i wdt:P30 ?h.' },
  'Byer i verden': { hvem: 'VALUES ?t { wd:Q1549591 wd:Q5119 wd:Q1637706 } ?i wdt:P31 ?t.', kjent: 130, antall: 90, hint: '?i wdt:P17 ?h.' },
  'Filmer': { hvem: 'VALUES ?t { wd:Q11424 wd:Q29168811 wd:Q202866 } ?i wdt:P31 ?t.', kjent: 60, antall: 110, hint: '?i wdt:P577 ?d.', aar: true },
  'Fotballklubber': { hvem: '?i wdt:P31 wd:Q476028.', kjent: 70, antall: 50, hint: '?i wdt:P17 ?h.' },
};

const vent = ms => new Promise(r => setTimeout(r, ms));

async function hent({ hvem, kjent, antall, hint, aar }) {
  const query = `PREFIX wd: <http://www.wikidata.org/entity/> PREFIX wdt: <http://www.wikidata.org/prop/direct/>
    PREFIX wikibase: <http://wikiba.se/ontology#> PREFIX schema: <http://schema.org/> PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>
    SELECT ?navn (MAX(?k) AS ?kjent) (${aar ? 'MIN(YEAR(?d))' : 'SAMPLE(?hl)'} AS ?hint) WHERE {
    ${hvem} ?i wikibase:sitelinks ?k. FILTER(?k >= ${kjent})
    ?side schema:about ?i; schema:isPartOf <https://no.wikipedia.org/>.
    ?i rdfs:label ?navn. FILTER(LANG(?navn) = "nb")
    OPTIONAL { ${hint} ${aar ? '' : '?h rdfs:label ?hl. FILTER(LANG(?hl) = "nb")'} }
  } GROUP BY ?i ?navn ORDER BY DESC(?kjent) LIMIT ${antall}`;
  const svar = await fetch('https://qlever.dev/api/wikidata', {
    method: 'POST',
    headers: { Accept: 'application/sparql-results+json', 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'ordliste-skript/1.0' },
    body: new URLSearchParams({ query }),
  });
  if (!svar.ok) throw new Error(`${svar.status} ${(await svar.text()).slice(0, 200)}`);
  const stor = t => t[0].toUpperCase() + t.slice(1);
  return (await svar.json()).results.bindings
    .filter(b => b.hint && b.hint.value !== b.navn.value && !UTELAT.has(b.navn.value) && b.navn.value.length <= 28)
    .map(b => [stor(kortNavn(b.navn.value)), stor(b.hint.value)]);
}

const ut = {};
for (const [tema, valg] of Object.entries(TEMAER)) {
  for (let forsok = 1; !ut[tema]; forsok++) { // tjenesten kan være opptatt, så prøv noen ganger
    try { ut[tema] = await hent(valg); } catch (feil) {
      if (forsok === 4) throw feil;
      console.log(`${tema}: prøver igjen`);
      await vent(8000 * forsok);
    }
  }
  ut[tema].push(...EKSTRA[tema].split(', ').map(par => par.split(':')));
  console.log(`${tema}: ${ut[tema].length}`);
}
writeFileSync('felles/ord-wikidata.js', `/* Laget av verktoy/hent-ord.mjs med data fra Wikidata (CC0). Ikke endre for hånd. */
const ORD_WIKIDATA = {
${Object.entries(ut).map(([tema, ord]) => `  ${JSON.stringify(tema)}: ${JSON.stringify(ord)},`).join('\n')}
};
`);
