/* Temaene i Mimeleken (Spicy Hell).

   Format: ett tema per linje, med ordene skilt med komma og mellomrom.
     'Navn på tema': 'ord, ord, ord',

   - Velg ting som kan mimes: handlinger, ting, steder, personer, filmer.
   - Ord kan ikke inneholde komma fulgt av mellomrom (, ).

   Eksempel (fjern // for å prøve det):
     'Fest': 'Danse på bordet, Drikkelek, Bakrus, Karaoke',
*/
const MIME = {
  // --- Seksuelle & Intime (De klassiske "vile" tingene) ---
  'Onani': 'Røre seg i buksa, Stenge øynene, Puste tungt, Faste hender',
  'Nakenbilde': 'Ta selfie, Send melding, Sjekk telefon, Panikk',
  'Kjosse': 'Stå opp, Løfte benet, Tisse, Gni seg',
  'Slidder': 'Gni lår, Være fuktig, Klø seg, Bli rød',
  'Blaff': 'Løfte bukse, Sprute, Flekk på skjorta, Tørke av',
  'Forspill': 'Kyss nakke, Røre lår, Ta av genser, Sukke',
  'Efter-spil': 'Drikke vann, Puste rolig, Smile, Kose',
  'Nat-dragt': 'Bare underbukser, Vri seg i søvn, Snakke i søvne',
  'Seng-musik': 'Trekk madrass, Knirk lyd, Naboen banker, Skjule hodet',
  
  // --- Ekte "Shit" & Hygiene (Det mest ekle) ---
  'Tisse-flaske': 'Skru lokk, Drikke, Gripe i magen, Løpe til do',
  'Spiser-av-gulvet': 'Bøye seg, Plukke mat, Putte i munn, Smake',
  'Nese-picking': 'Stikke finger i nese, Hente ut noe, Spise det, Se around',
  'Burp-Loud': 'Ta dyp pust, Slå brystet, Slippe ut lyd, Skamme seg',
  'Fart-with-Sound': 'Bøy knær, Slapp av, Lyd, Nabo ser',
  'Snot-Bubble': 'Puste gjennom nese, Dann boble, Pop, Tørke nese',
  
  // --- Relasjons-chaos & Drama ---
  'Ex-check': 'Scroll Instagram, Se profil, Se ny partner, Jalousi',
  'Text-blab': 'Skrive raskt, Slette, Send feil person, Panikk',
  'Voice-msg': 'Snakk inn mikrofon, Feil gruppe, Lytt, Skam',
  'Crush-fail': 'Se på crush, Blunke, Snurre bort, Gå fort',
  'Ghosting': 'Svar ikke, Skjul telefon, Gå sin vei, Forsvinn',
  
  // --- Grovere slang & Kroppsdeler ---
  'Dong': 'Være stor, Sveive, Være hard, Være pen',
  'Booty': 'Riste baller, Bøye seg, Visse bakdel, Gå bredbeint',
  ' Tits': 'Hold opp bryster, Være store, Være synlige, Justere BH',
  ' Dick-head': 'Være egoistisk, Snakke mye, Være dum, Være stor',
  ' Slutty': 'Være lettlevende, Flørt, Være attraktiv, Være åpen',
  ' Twat': 'Være irsk, Være vulgær, Være aggressiv, Være kjekk',
  ' Bollocks': 'Være testikler, Være nonsens, Skrike, Være britisk',

  // --- Nye "Spicy" temaer (Mer eksplisitt) ---
  'Blaff-2': 'Kum plast, Utløsning væske, Stank lukt, Tørrke bleie',
  'Kjosse-2': 'Rejsning hard, Lengde mål, Tyngde vekt, Urin stråle',
  'Slidder-2': 'Innsiden fuktig, Ytstenner lys, Smerte mulig, Klø seg',
  'Onani-2': 'Rytme handling, Hastighet endring, Slutt øyeblikk, Hånd bevegelse',
  'Nakenbillede-2': 'Vinkel top-down, Lys gulv, Bakgrunn seng, Smile til kamera',
  'Forspill-2': 'Tungespill start, Suge bevegelse, Tålmodighet kvalitet, Kyss øre',
  'Efter-spil-2': 'Pust regulér, Hud varmer, Stillhet komfort, Drikke vann',
  'Nat-dragt-2': 'Strikk gummi, Stoff silke, Farge nattsvart, Vri seg',
  'Seng-musik-2': 'Trekk madrass, Knirk tre, Lyd isolert, Naboe vitne',
  
  // --- Nye "Shit"-temaer (Mer "vile") ---
  'Tisse-flaske-2': 'Farge gul, Lukt ammoniak, Konsistens tynn, Skru lokk',
  'Spiser-av-gulvet-2': 'Smak jord, Tekstur korn, Renhet tvilsom, Bøye seg',
  'Nese-picking-2': 'Farge grønn, Lukt organisk, Tekstur limaktig, Finger i nese',
  'Burp-Loud-2': 'Lyd high-pitch, Varighet lang, Intensitet høy, Slå brystet',
  'Fart-with-Sound-2': 'Lyd low-freq, Varighet kort, Intensitet medium, Bøy knær',
  'Snot-Bubble-2': 'Farge transparent, Lukt neutral, Tekstur viskøs, Puste gjennom nese',
  
  // --- Nye relasjons-temaer (Mer "vile") ---
  'Ex-check-2': 'Story visning, Like reaksjon, Kommentar provokasjon, Scroll telefon',
  'Text-blab-2': 'Emoji feil, Tone aggressiv, Mottaker boss, Skrive raskt',
  'Voice-msg-2': 'Stemme skjelvende, Innhold klag, Mottaker ex, Snakk inn mikrofon',
  'Crush-fail-2': 'Blikk unngå, Smil fake, Følelse flau, Snurre bort',
  'Ghosting-2': 'Melding ulest, Tid dager, Følelse overgitt, Skjul telefon',
  
  // --- Nye slang-temaer (Mer "vile") ---
  'Dong-2': 'Lengde stor, Tykkelse brei, Farge rosa, Sveipe hånd',
  'Booty-2': 'Form round, Size large, Color brown, Riste baller',
  ' Tits-2': 'Size big, Shape perky, Color pink, Hold opp bryster',
  ' Dick-head-2': 'Intelli low, Ego high, Action annoying, Være dum',
  ' Slutty-2': 'Behavior promiscuous, Attitude open, Look attractive, Flørt',
  ' Twat-2': 'Origin irish, Meaning vulgar, Usage insult, Være aggressiv',
  ' Bollocks-2': 'Meaning nonsense, Origin british, Usage exclamation, Skrike'
};

for (const navn in MIME) {
  MIME[navn] = MIME[navn].split(', ').map(ord => ord.trim()).filter(Boolean);
}
