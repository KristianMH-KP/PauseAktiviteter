/* Alle spillene på forsiden. Nytt spill: legg til en linje her.
   id = navnet på mappen i spill/. Mappen må ha index.html og ikon.svg. */
const SPILL = [
  { id: 'imposter', navn: 'Imposter', tekst: 'Alle får samme hemmelige ord, unntatt én. Finn den som bløffer.', min: 3, maks: 12, tid: '5–10 min' },
  { id: 'pekeleken', navn: 'Pekeleken', tekst: 'Hvem kommer for sent i sin egen bursdag? Tell til tre og pek.', min: 3, maks: 12, tid: '5 min' },
  { id: 'kjappe-ord', navn: 'Kjappe ord', tekst: 'Forklar så mange ord du klarer på ett minutt. De andre gjetter.', min: 2, maks: 12, tid: '1 min hver' },
];

/* Spillene i Spicy Hell. Alt her er 18+. */
const SPICY = [
  { id: 'sant-eller-bloff', navn: 'Sant eller bløff', min: 3 },
  { id: 'hvem-skrev', navn: 'Hvem skrev det?', min: 3 },
  { id: 'mimelek', navn: 'Mimeleken', min: 3 },
  { id: 'imposter', navn: 'Imposter 18+', min: 3, adresse: 'spill/imposter/index.html?spicy' },
];
