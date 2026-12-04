/* Hver linje fullfører setningen "Hvem kommer mest sannsynlig til å ..." */
const OPPGAVER = `komme for sent i sin egen bursdag
bli statsminister
le på helt feil tidspunkt
gå seg bort på et kjøpesenter
vinne en realityserie
sovne på kino
spise dessert til frokost
bli kjent på internett
glemme hvorfor de gikk inn i rommet
adoptere ti katter
overleve lengst på en øde øy
snakke i søvne
ta med altfor mye bagasje
gråte av en reklame
flytte til et annet land
bli rik og gi bort alt
miste mobilen i do
danse når ingen andre danser
redde alle i en zombiefilm
bli skremt av sin egen skygge
bruke opp alle pengene på én dag
sende melding til feil person
møte opp på skolen i en ferie
starte sin egen butikk
kunne alle sangtekster
svare på en melding tre dager for sent
le av sin egen vits
bli astronaut
gå med shorts i snøen
tape i stein, saks, papir hver gang
ha det ryddigste rommet
bli lærer på denne skolen
slå verdensrekord i noe rart
spise opp maten til noen andre
bli bestevenn med en hund på to minutter
gå på en aprilspøk
holde en tale uten å bli nervøs
finne opp en ny sport`.split('\n');

{
  const { trygg, stokk, brikke } = Pause;
  const el = document.getElementById('spill');
  const RUNDER = 10;
  let spillere, kort, nr, fikk;

  const oppsett = () => Pause.startside(el, {
    navn: 'Pekeleken', min: 3, start,
    tekst: 'Hvem i gjengen passer best? Tell til tre og pek samtidig.',
    regler: [
      'Én leser kortet høyt.',
      'Tell til tre. Alle peker på den de synes passer best.',
      'Trykk på den som fikk flest fingre. Den får kortet.',
      `Etter ${RUNDER} kort ser dere hvem som fikk hva.`,
    ],
  });

  function start() {
    spillere = Pause.spillere();
    kort = stokk(OPPGAVER);
    nr = 0;
    fikk = [];
    tegn();
  }

  const sluttskjerm = () => `<h1 tabindex="-1">Det var alle kortene!</h1>
    <ul class="poeng">${spillere
      .map(s => ({ s, mine: fikk.filter(f => f.id === s.id) }))
      .sort((a, b) => b.mine.length - a.mine.length)
      .map(({ s, mine }) => `<li>${brikke(s.farge)}<span>${trygg(s.navn)}<small>${mine.map(m => `Kommer til å ${m.oppgave}`).join('<br>') || 'Slapp unna alt'}</small></span><span></span><b>${mine.length}</b></li>`).join('')}</ul>
    <button class="knapp stor" data-gjor="start">Spill igjen</button>
    <button class="knapp" data-gjor="oppsett">Endre spillere</button>`;

  const kortskjerm = () => `<button class="tilbake" data-gjor="avslutt">Avslutt</button>
    <p>Kort ${fikk.length + 1} av ${RUNDER}. Hvem kommer mest sannsynlig til å</p>
    <h1 tabindex="-1" class="oppgave">${kort[nr]}?</h1>
    <div class="hvemdet ${spillere.length === 4 ? 'fire' : ''}">${spillere.map(s => `<button data-id="${s.id}">${brikke(s.farge)}${trygg(s.navn)}</button>`).join('')}</div>
    <button class="knapp" data-gjor="hopp">Hopp over kortet</button>`;

  function tegn() {
    const ferdig = fikk.length === RUNDER || nr === kort.length;
    el.innerHTML = `<div class="runde">${ferdig ? sluttskjerm() : kortskjerm()}</div>`;
    scrollTo(0, 0);
    el.querySelector('h1').focus({ preventScroll: true });
  }

  el.addEventListener('click', e => {
    const { gjor, id } = e.target.closest('button')?.dataset ?? {};
    if (id) { fikk.push({ id, oppgave: kort[nr++] }); tegn(); }
    if (gjor === 'hopp') { nr++; tegn(); }
    if (gjor === 'start') start();
    if (gjor === 'oppsett' || (gjor === 'avslutt' && confirm('Vil dere avslutte spillet?'))) oppsett();
  });

  oppsett();
}
