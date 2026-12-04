/* Ordene i Imposter. Legg til egne ord eller en helt ny kategori her. */
const ORD = {
  'Mat og drikke': 'Pizza, Taco, Sushi, Pannekaker, Vaffel, Brunost, Hamburger, Is, Sjokolade, Popcorn, Grøt, Spagetti, Kebab, Eple, Banan, Vannmelon, Kakao, Brus, Kaffe, Pølse i lompe, Lasagne, Egg, Ostesmørbrød, Nugatti, Pommes frites, Suppe, Bolle, Gulrot',
  'Dyr': 'Elefant, Pingvin, Elg, Katt, Hund, Hai, Slange, Sjiraff, Løve, Kanin, Ku, Gris, Isbjørn, Ape, Ugle, Edderkopp, Delfin, Krokodille, Rev, Ekorn, Hest, Skilpadde, Papegøye, Blekksprut, Maur, Kenguru, Reinsdyr, Frosk',
  'Steder': 'Strand, Kino, Sykehus, Flyplass, Bibliotek, Svømmehall, Dyrehage, Fornøyelsespark, Hytte, Kjøpesenter, Kirke, Fengsel, Museum, Restaurant, Skog, Ørken, Togstasjon, Campingplass, Frisørsalong, Bondegård, Romstasjon, Slott, Treningssenter, Bensinstasjon',
  'Skolen': 'Kantine, Friminutt, Lekser, Gymtime, Rektor, Tavle, Viskelær, Matpakke, Vikar, Prøve, Karakterer, Klasserom, Skolebuss, Ransel, Kalkulator, Gruppearbeid, Fremføring, Skoletur, Skap, Linjal, Sommerferie, Naturfag, Garderobe, Musikktime',
  'Ting': 'Mobil, Sykkel, Paraply, Tannbørste, Sofa, Speil, Nøkkel, Klokke, Støvsuger, Briller, Hodetelefoner, Ballong, Stige, Saks, Lommelykt, Koffert, Kjøleskap, Seng, Gitar, Kamera, Fjernkontroll, Dopapir, Stearinlys, Hammer, Pute, Ryggsekk',
  'Sport og fritid': 'Fotball, Håndball, Langrenn, Svømming, Skateboard, Sjakk, Bowling, Klatring, Tennis, Dansing, Fisking, Hopping på trampoline, Alpint, Boksing, Ishockey, Golf, Basketball, Gaming, Telttur, Karaoke, Surfing, Skihopp, Yoga, Minigolf',
  'Film og spill': 'Harry Potter, Minecraft, Fortnite, Frost, Star Wars, Spider-Man, Super Mario, Pokémon, Shrek, Batman, Titanic, Løvenes konge, Roblox, Barbie, Ringenes herre, Jurassic Park, Toy Story, Minions, FIFA, Tetris, Mummitrollet, Flåklypa Grand Prix',
  'Yrker': 'Lege, Politi, Brannmann, Lærer, Pilot, Kokk, Frisør, Tannlege, Astronaut, Bonde, Snekker, Skuespiller, Dommer, Fotograf, Elektriker, Fisker, Baker, Statsminister, Journalist, Veterinær, Rørlegger, Postbud, Detektiv, Bussjåfør',
  'Norge': '17. mai, Bunad, Fjord, Vikinger, Nordlys, Hurtigruten, Påskefjellet, Galdhøpiggen, Kvikk Lunsj, Kongen, Holmenkollen, Troll, Stavkirke, Midnattssol, Russetid, Lofoten, Ostehøvel, Vinmonopolet, Lusekofte, Oljeplattform, Preikestolen, Dugnad',
};
for (const navn in ORD) ORD[navn] = ORD[navn].split(', ');
