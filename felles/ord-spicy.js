/* Temaene i Imposter 18+ (Spicy Hell). Brukes bare der, aldri i de vanlige spillene.

   Format: ett tema per linje, med ord og hintord skilt med kolon, og ordene skilt med komma og mellomrom.
     'Navn på tema': 'ord:hintord, ord:hintord, ord:hintord',

   - Hintordet er det imposteren ser, så det bør peke litt i riktig retning uten å avsløre ordet.
   - Ord og hintord kan ikke inneholde kolon (:) eller komma fulgt av mellomrom (, ).
   - Hold ordene korte nok til å få plass i boka, gjerne under 16 tegn per ord.

   Eksempel (fjern // for å prøve det):
     'Fest': 'Nachspiel:Sent, Drikkelek:Kort, Bakrus:Morgen',

   Temaer med "18+" i navnet i felles/ord.js er også med, til de er flyttet hit. */
const ORD_SPICY = {
  // --- Sexuelle & Intime (Mer eksplisitt) ---
  'Blaff': 'Sprut:Utløsning, Flekk:Markering, Øyeblikkelig:Hendelse',
  'Kjosse': 'Penis:Organ, Rejsning:Ereksjon, Urin:Utløsning',
  'Slidder': 'Vagina:Organ, Fugtighed:Smøring, Sensitiv:Kjentfølelse',
  'Onani': 'Selvfornøyelse:Handling, Hånd:Verktøy, Fantasien:Visuell',
  'Nakenbillede': 'Selfie:Bare hud, Sendt:Digitalt, Kontroversielt:Emne',
  'Forspill': 'Kyss:Start, Klem:Berøring, Opvarming:Prosess',
  'Efter-spil': 'Ro:Senkning, Vann:Drikke, Samtale:Etter aktivitet',
  'Nat-dragt': 'Pyjamas:Klær, Natt:Tid, Bare:Underklær',
  'Seng-musik': 'Støyd:Lydnivå, Rytmisk:Bevegelse, Naboen:Vitne',
  
  // --- Nye seksuelle temaer (Mer "vile") ---
  'Blaff-2': 'Kum:Plast, Utløsning:Væske, Stank:Lukt',
  'Kjosse-2': 'Rejsning:Hard, Lengde:Mål, Tyngde:Vekt',
  'Slidder-2': 'Innsiden:Fuktig, Ytstenner:Lys, Smerte:Mulig',
  'Onani-2': 'Rytme:Handling, Hastighet:Endring, Slutt:Øyeblikk',
  'Nakenbillede-2': 'Vinkel:Top-down, Lys:Gulv, Bakgrunn:Seng',
  'Forspill-2': 'Tungespill:Start, Suge:Bevegelse, Tålmodighet:Kvalitet',
  'Efter-spil-2': 'Pust:Reguler, Hud:Varmer, Stillhet:Komfort',
  'Nat-dragt-2': 'Strikk:Gummibånd, Stoff:Silke, Farge:Nattsvart',
  'Seng-musik-2': 'Trekk:Matress, Knirk:Tre, Lyd:Isolert',
  
  // --- Ekte "Shit"-situasjoner (Mer eksplisitt) ---
  'Tisse-flaske': 'Beholder:Plast, Urgency:Nød, Ingen-toalett:Løsning',
  'Spiser-av-gulvet': 'Mat:Rest, Jord:Forurensning, Hunger:Motivasjon',
  'Nese-picking': 'Finger:Utvelgelse, Innsamling:Konsum, Offentlig:Aktivitet',
  'Burp-Loud': 'Gass:Utløsning, Mund:Åpning, Skam:Reaksjon',
  'Fart-with-Sound': 'Gas:Utløsning, Bakdel:Kilde, Lyd:Indikator',
  'Snot-Bubble': 'Slim:Produkt, Nese:Kilde, Pop:Slutt',
  
  // --- Nye "Shit"-temaer (Mer "vile") ---
  'Tisse-flaske-2': 'Farge:Gul, Lukt:Ammoniak, Konsistens:Tynn',
  'Spiser-av-gulvet-2': 'Smak:Jord, Tekstur:Korn, Renhet:Tvilsom',
  'Nese-picking-2': 'Farge:Grønn, Lukt:Organisk, Tekstur:Limaktig',
  'Burp-Loud-2': 'Lyd:High-pitch, Varighet:Lang, Intensitet:Høy',
  'Fart-with-Sound-2': 'Lyd:Low-freq, Varighet:Kort, Intensitet:Medium',
  'Snot-Bubble-2': 'Farge:Transparent, Lukt:Neutral, Tekstur:Viskøs',
  
  // --- Relasjons-chaos (Mer "vile") ---
  'Ex-check': 'Instagram:Overvåking, Profil:Inspeksjon, Ny-partner:Jalusi',
  'Text-blab': 'Typografi:Feil, Mening:Uklar, Mottaker:Feil person',
  'Voice-msg': 'Opptak:Audio, Feil-gruppe:Send, Panikk:Retur',
  'Crush-fail': 'Interesse:Visning, Avslag:Resultat, Flau:Kvalitet',
  'Ghosting': 'Forsvinne:Kontakt, Uforklarlig:Årsak, Telefon:Stille',
  
  // --- Nye relasjons-temaer (Mer "vile") ---
  'Ex-check-2': 'Story:Visning, Like:Reaksjon, Kommentar:Provokasjon',
  'Text-blab-2': 'Emoji:Feil, Tone:Aggressiv, Mottaker:Boss',
  'Voice-msg-2': 'Stemme:Skjelvende, Innhold:Klag, Mottaker:Ex',
  'Crush-fail-2': 'Blikk:Unngå, Smil:Fake, Følelse:Flau',
  'Ghosting-2': 'Melding:Ulest, Tid:Dager, Følelse:Overgitt',
  
  // --- Grovere slang/uttrykk (Brukes av tenåringer/unger) ---
  'Dong': 'Penis:Slang, Stor:Beskrivelse, Sveving:Bevegelse',
  'Booty': 'Baller:Kroppsdeler, Risting:Bevegelse, Fokus:Bagdel',
  ' Tits': 'Bryster:Kroppsdeler, Store:Størrelse, Synlige:Klærlos',
  ' Dick-head': 'Idiot:Person, Storhode:Metafor, Egocentrisk:Trait',
  ' Slutty': 'Sex-ytter:Adferd, Lettvint:Holdning, Attraktiv:Percepsjon',
  ' Twat': 'Kjærtighetsnavn:(Irsk/Australsk), Vulva:Referanse, Aggressiv:Tone',
  ' Bollocks': 'Testikler:Anatomi, nonsens:Betynning, Utrop:Reaksjon',
  
  // --- Nye slang-temaer (Mer "vile") ---
  'Dong-2': 'Lengde:Stor, Tykkelse:Brei, Farge:Rosa',
  'Booty-2': 'Form:Round, Size:Large, Color:Brown',
  ' Tits-2': 'Size:Big, Shape:Perky, Color:Pink',
  ' Dick-head-2': 'Intelli:Low, Ego:High, Action:Annoying',
  ' Slutty-2': 'Behavior:Promiscuous, Attitude:Open, Look:Attractive',
  ' Twat-2': 'Origin:Irish, Meaning:Vulgar, Usage:Insult',
  ' Bollocks-2': 'Meaning:Nonsense, Origin:British, Usage:Exclamation'
};

for (const navn in ORD_SPICY) {
  ORD_SPICY[navn] = ORD_SPICY[navn].split(', ').map(par => {
    const [ord, hint] = par.split(':');
    return { ord: ord.trim(), hint: (hint || '').trim(), kategori: navn };
  });
}
