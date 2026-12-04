/* Ordene som brukes i Imposter og Kjappe ord, skrevet som "ord:hintord".
   Land, byer, filmer og fotballklubber kommer fra ord-wikidata.js.
   Hintordet er det imposteren får se, så det bør ikke være for lett. */
const ORD = {
  'Mat og drikke': 'Pizza:Deles, Taco:Fredag, Sushi:Pinner, Pannekaker:Syltetøy, Vaffel:Hjerte, Brunost:Brødskive, Hamburger:Grill, Is:Sommer, Sjokolade:Belønning, Popcorn:Smell, Grøt:Desember, Spagetti:Gaffel, Kebab:Sent på kvelden, Eple:Tre, Banan:Skall, Vannmelon:Frø, Kakao:Skitur, Brus:Bobler, Kaffe:Morgen, Pølse i lompe:Bursdag, Lasagne:Lag, Egg:Påske, Ostesmørbrød:Stekeovn, Nugatti:Pålegg, Pommes frites:Salt, Suppe:Skje, Bolle:Bakeri, Gulrot:Snømann',
  
  'Dyr': 'Elefant:Hukommelse, Pingvin:Kulde, Elg:Skilt, Katt:Sofa, Hund:Tur, Hai:Tenner, Slange:Gift, Sjiraff:Utsikt, Løve:Konge, Kanin:Hopp, Ku:Gress, Gris:Gjørme, Isbjørn:Svalbard, Ape:Klatring, Ugle:Natt, Edderkopp:Tråd, Delfin:Triks, Krokodille:Elv, Rev:Lur, Ekorn:Nøtter, Hest:Stall, Skilpadde:Treg, Papegøye:Prat, Blekksprut:Armer, Maur:Samarbeid, Kenguru:Lomme, Reinsdyr:Julenissen, Frosk:Dam',
  
  'Steder': 'Strand:Håndkle, Kino:Mørkt, Sykehus:Seng, Flyplass:Kø, Bibliotek:Stille, Svømmehall:Garderobe, Dyrehage:Gjerde, Fornøyelsespark:Skrik, Hytte:Peis, Kjøpesenter:Rulletrapp, Kirke:Klokker, Fengsel:Nøkler, Museum:Gammelt, Restaurant:Meny, Skog:Mose, Ørken:Tørst, Togstasjon:Forsinket, Campingplass:Telt, Frisørsalong:Speil, Bondegård:Traktor, Romstasjon:Vektløs, Slott:Vakt, Treningssenter:Svette, Bensinstasjon:Pølse',
  
  'Skolen': 'Kantine:Bord, Friminutt:Klokke, Lekser:Ettermiddag, Gymtime:Joggesko, Rektor:Kontor, Tavle:Skrift, Viskelær:Feil, Matpakke:Papir, Vikar:Ny, Prøve:Nervøs, Karakterer:Tall, Klasserom:Pulter, Skolebuss:Sete, Ransel:Tung, Kalkulator:Knapper, Gruppearbeid:Krangel, Fremføring:Publikum, Skoletur:Spenning, Skap:Lås, Linjal:Rett, Sommerferie:Frihet, Naturfag:Forsøk, Garderobe:Knagg, Musikktime:Bråk',
  
  'Ting': 'Mobil:Lader, Sykkel:Hjelm, Paraply:Vind, Tannbørste:Kveld, Sofa:Puter, Speil:Bad, Nøkkel:Mistet, Klokke:Arm, Støvsuger:Lyd, Briller:Nese, Hodetelefoner:Alene, Ballong:Fest, Stige:Høyde, Saks:Papir, Lommelykt:Strømbrudd, Koffert:Hjul, Kjøleskap:Lys, Seng:Natt, Gitar:Leirbål, Kamera:Smil, Fjernkontroll:Batteri, Dopapir:Rull, Stearinlys:Kos, Hammer:Tommel, Pute:Myk, Ryggsekk:Tur',
  
  'Sport og fritid': 'Fotball:Gress, Håndball:Kast, Langrenn:Smurning, Svømming:Briller, Skateboard:Triks, Sjakk:Tenke, Bowling:Sko, Klatring:Tau, Tennis:Nett, Dansing:Musikk, Fisking:Tålmodighet, Trampoline:Hage, Alpint:Heis, Boksing:Hansker, Ishockey:Tenner, Golf:Hull, Basketball:Høy, Gaming:Skjerm, Telttur:Mygg, Karaoke:Pinlig, Surfing:Balanse, Skihopp:Mot, Yoga:Matte, Minigolf:Ferie',
  
  'Film og spill': 'Harry Potter:Skole, Minecraft:Firkanter, Fortnite:Dans, Frost:Søsken, Star Wars:Verdensrommet, Spider-Man:Vegg, Super Mario:Sopp, Pokémon:Samle, Shrek:Sump, Batman:Maske, Titanic:Båt, Løvenes konge:Afrika, Roblox:Klosser, Barbie:Rosa, Ringenes herre:Reise, Jurassic Park:Øy, Toy Story:Barnerom, Minions:Gul, Tetris:Rader, Mummitrollet:Finland, Flåklypa Grand Prix:Motor',
  
  'Yrker': 'Lege:Venterom, Politi:Bil, Brannmann:Slange, Lærer:Tålmodig, Pilot:Uniform, Kokk:Varmt, Frisør:Saks, Tannlege:Stol, Astronaut:Drakt, Bonde:Tidlig oppe, Snekker:Tre, Skuespiller:Manus, Dommer:Regler, Fotograf:Lys, Elektriker:Ledning, Fisker:Båt, Baker:Natt, Statsminister:Makt, Journalist:Spørsmål, Veterinær:Pels, Rørlegger:Lekkasje, Postbud:Dør, Detektiv:Spor, Bussjåfør:Rute',
  
  'Norge': '17. mai:Is, Bunad:Sølv, Fjord:Dyp, Vikinger:Skip, Nordlys:Vinter, Hurtigruten:Kyst, Påskefjellet:Appelsin, Galdhøpiggen:Topp, Kvikk Lunsj:Tur, Kongen:Balkong, Holmenkollen:Bakke, Troll:Stein, Stavkirke:Tre, Midnattssol:Nord, Russetid:Bukse, Lofoten:Fisk, Ostehøvel:Kjøkken, Lusekofte:Ull, Oljeplattform:Hav, Preikestolen:Svimmel, Dugnad:Rake',
  
  'Fotballspillere': 'Lionel Messi:Argentina, Cristiano Ronaldo:Portugal, Erling Braut Haaland:Norge, Martin Ødegaard:Norge, Kylian Mbappé:Frankrike, Neymar:Brasil, Pelé:Brasil, Diego Maradona:Argentina, Zlatan Ibrahimović:Sverige, David Beckham:Frisyre, Mohamed Salah:Egypt, Lamine Yamal:Ung, Vinícius Júnior:Brasil, Jude Bellingham:England, Ada Hegerberg:Norge, Ole Gunnar Solskjær:Innbytter, Harry Kane:England, Kevin De Bruyne:Belgia, Ronaldinho:Triks, Zinedine Zidane:Skalle, Robert Lewandowski:Polen, Luka Modrić:Kroatia, Caroline Graham Hansen:Norge, Alexander Sørloth:Norge, Wayne Rooney:England, Luis Suárez:Biter, Manuel Neuer:Keeper, Virgil van Dijk:Forsvar',
  
  'Artister': 'Taylor Swift:USA, Beyoncé:USA, Justin Bieber:Canada, Drake:Canada, Rihanna:Paraply, Ed Sheeran:Gitar, Adele:Kjærlighetssorg, Billie Eilish:Grønt hår, Michael Jackson:Hanske, Elvis Presley:Hofter, Madonna:Åttitallet, Eminem:Hettegenser, Lady Gaga:Kjøtt, Bruno Mars:Planet, Ariana Grande:Hestehale, Harry Styles:England, Dua Lipa:Dans, The Weeknd:Natt, Travis Scott:Konsert, Kanye West:Sko, Bob Marley:Jamaica, ABBA:Sverige, The Beatles:Fire, Queen:Bart, AC/DC:Skoleuniform, BTS:Sør-Korea, a-ha:Tegnefilm, Kygo:Piano, Alan Walker:Maske, Karpe:Duo, Ylvis:Rev, Aurora:Nordlys, Sigrid:Ålesund, Marcus & Martinus:Tvillinger, Astrid S:Pop, Sondre Justad:Lofoten',
  
  'Merker': 'McDonald’s:Bokstav, IKEA:Skru, Apple:Frukt, Nike:Hake, Adidas:Striper, Coca-Cola:Rød, Pepsi:Blå, Lego:Danmark, Tesla:Strøm, BMW:Tyskland, Ferrari:Hest, Netflix:Sofa, Spotify:Grønn, YouTube:Video, TikTok:Kort, Snapchat:Spøkelse, Instagram:Bilder, Google:Spørsmål, Amazon:Pakke, Disney:Slott, Nintendo:Japan, PlayStation:Knapper, Samsung:Telefon, Rema 1000:Handle, Kiwi:Grønn, Vipps:Penger, Finn.no:Brukt, Norwegian:Fly, Freia:Sjokolade, Tine:Kaldt, Kahoot:Quiz, Grandiosa:Fredag, Red Bull:Vinger, H&M:Klær, Burger King:Krone, Starbucks:Kopp, Rolex:Dyrt, Crocs:Hull',
  
  'Dataspill': 'Pokémon GO:Gå, Pac-Man:Spøkelse, The Sims:Hus, Zelda:Sverd, Grand Theft Auto:Bil, Call of Duty:Krig, Among Us:Romskip, Mario Kart:Banan, Clash Royale:Kort, Clash of Clans:Landsby, Candy Crush:Godteri, Subway Surfers:Tog, Counter-Strike:Lag, League of Legends:PC, Valorant:Agenter, Rocket League:Ball, Animal Crossing:Øy, Angry Birds:Sprettert, Flappy Bird:Rør, Wii Sports:Stue, Just Dance:Bevegelse, Guitar Hero:Plast, Red Dead Redemption:Hest, Elden Ring:Vanskelig, God of War:Øks, Sonic:Fart, Donkey Kong:Tønne, EA FC:Sport, Snake:Nokia, Skyrim:Drage',
  
  'Serier': 'SKAM:Oslo, Stranger Things:Opp ned, Game of Thrones:Vinter, Friends:Kafé, The Office:Papir, Breaking Bad:Kjemi, Squid Game:Barneleker, The Simpsons:Gul, South Park:Snø, Svampebob Firkant:Ananas, Lilyhammer:Mafia, Vikingane:Humor, Farmen:Gård, Paradise Hotel:Rose, Skal vi danse:Dommere, Melodi Grand Prix:Stemmer, Idol:Synge, Kompani Lauritzen:Ordre, 71 grader nord:Kulde, Exit:Penger, Wednesday:Fletter, Peaky Blinders:Lue, Sherlock:Detektiv, Mr. Bean:Bamse, Teletubbies:Mage, Fantorangen:Elefant, Jul i Blåfjell:Nisser, Hotel Cæsar:Såpe, Pippi Langstrømpe:Sterk, Emil i Lønneberga:Skøyer',
  
  'Kjente personer': 'Donald Trump:USA, Barack Obama:USA, Elon Musk:Romfart, Albert Einstein:Hår, Leonardo da Vinci:Maleri, Kleopatra:Egypt, Napoleon:Hatt, Mona Lisa:Smil, William Shakespeare:Teater, Greta Thunberg:Sverige, Kong Harald:Krone, Kronprins Haakon:Skjegg, Jonas Gahr Støre:Politikk, Erna Solberg:Bergen, Magnus Carlsen:Brett, Johannes Høsflot Klæbo:Bakke, Therese Johaug:Votter, Karsten Warholm:Hinder, Jakob Ingebrigtsen:Brødre, Petter Northug:Spurt, Roald Amundsen:Is, Edvard Munch:Skrik, Henrik Ibsen:Teater, Thor Heyerdahl:Flåte, Anne-Kat. Hærland:Humor, Dwayne Johnson:Muskler, MrBeast:Penger, Leonardo DiCaprio:Film, Usain Bolt:Lyn, Serena Williams:Racket',
  
  'Kroppen': 'Nese:Forkjølet, Albue:Dytte, Kne:Skrubbsår, Tunge:Smak, Hjerte:Rytme, Hjerne:Tanker, Øre:Musikk, Øyenbryn:Uttrykk, Skjegg:Barbere, Tær:Sokker, Navle:Midten, Skulder:Sekk, Tenner:Puss, Lunger:Pust, Fingernegl:Lakk, Tommel:Opp, Mage:Sulten, Rygg:Vondt, Hake:Ansikt, Fregner:Sol, Blod:Rødt, Muskler:Trening, Hæl:Sko, Panne:Svette, Skjelett:Halloween',
  
  'Klær': 'Hettegenser:Lomme, Jeans:Blå, Sokker:Borte, Lue:Vinter, Votter:Kalde hender, Badebukse:Vann, Slips:Pen, Kjole:Bryllup, Solbriller:Ferie, Belte:Hull, Støvler:Regn, Pysjamas:Natt, Skjerf:Hals, Truse:Under, Dress:Jobb, Caps:Skygge, Høye hæler:Vondt, Boblejakke:Tykk, Tøfler:Hjemme, Ullundertøy:Klør, Shorts:Sommer, Smokk:Baby, Refleksvest:Mørke, Ring:Ja, T-skjorte:Trykk, Regnjakke:Bergen',
  
  'Natur og vær': 'Regnbue:Farger, Torden:Lyd, Snø:Hvitt, Vulkan:Varmt, Foss:Brus, Orkan:Tak, Måne:Natt, Sol:Krem, Stjerneskudd:Ønske, Jordskjelv:Riste, Tåke:Skjult, Isfjell:Skip, Bjørk:Pollen, Blåbær:Tunge, Multer:Hemmelig sted, Sopp:Giftig, Løvetann:Plen, Kaktus:Stikk, Palme:Ferie, Strandstein:Glatt, Isbre:Blå, Tsunami:Bølge, Gresshoppe:Lyd, Mygg:Klø, Hagl:Hardt, Høst:Blader, Juletre:Nåler',
  
  'Transport': 'Elsparkesykkel:Fortau, Buss:Billett, Tog:Skinner, Trikk:Oslo, Helikopter:Bråk, Ubåt:Dyp, Ambulanse:Haster, Traktor:Treg, Drosje:Dyrt, Ferge:Svele, Luftballong:Kurv, Motorsykkel:Skinn, Rakett:Nedtelling, Kajakk:Våt, Snøscooter:Nord, Rulletrapp:Stå, Heis:Pinlig stillhet, Seilbåt:Vind, Bobil:Ferie, Søppelbil:Lukt, Gravemaskin:Hull, Rullestol:Hjul, Cruiseskip:Buffet, Tunnel:Mørkt, Rundkjøring:Vikeplikt, Fly:Turbulens, Moped:Sekstenåring',
  
  'Eventyr og fantasi': 'Drage:Ild, Enhjørning:Horn, Vampyr:Hvitløk, Zombie:Sakte, Havfrue:Hale, Heks:Kost, Spøkelse:Laken, Prinsesse:Tårn, Trollmann:Skjegg, Varulv:Måne, Julenissen:Skorstein, Tannfeen:Pute, Rødhette:Kurv, Askeladden:Yngst, Pinocchio:Nese, Aladdin:Lampe, Peter Pan:Fly, Robin Hood:Pil, Romvesen:Grønn, Superman:Kappe, Hulken:Sint, Tor med hammeren:Lyn, Sjøorm:Vann, Huldra:Hale, De tre bukkene Bruse:Bro, Gullhår:Grøt, Sjørøver:Skatt, Påskeharen:Egg',
  
  'Teknologi': 'Wi-Fi:Passord, Kunstig intelligens:Svar, Robot:Metall, Drone:Luft, Smartklokke:Puls, Tastatur:Bokstaver, Datamus:Klikk, Ladekabel:Kort, Emoji:Følelse, Selfie:Arm, Passord:Glemt, Printer:Virker ikke, Powerbank:Reserve, Bluetooth:Trådløs, Høyttaler:Fest, Influenser:Reklame, Podkast:Prat, Meme:Morsomt, Virus:Syk, Skjermtid:Foreldre, QR-kode:Skann, VR-briller:Svimmel, Mikrobølgeovn:Pling, Hologram:Lys, GPS:Sving, Streaming:Abonnement, Gruppechat:Varsler',
  
  'Høytid og fest': 'Julaften:Vente, Nyttårsaften:Midnatt, Halloween:Kostyme, Bursdag:Lys, Bryllup:Hvitt, Konfirmasjon:Penger, Påske:Krim, Adventskalender:Luke, Fyrverkeri:Smell, Julebord:Kollegaer, Dåp:Vann, Valentinsdag:Hjerte, Sankthans:Bål, Pepperkakehus:Melis, Pinnekjøtt:Vestlandet, Julestrømpe:Fylt, Kake:Skive, Gave:Papir, Kostymefest:Forkledd, Luciadagen:Tog, Gløgg:Varmt, Klovn:Nese, Piñata:Slå, Konfetti:Rydde, Overnatting:Lite søvn',

  'Skrekk og grøss': 'Pennywise:Ballonger, Slasher:Motell, Eksorsisme:Latin, Ouija-brett:Bokstaver, Dukke:Porcelen, Lik:Kjeller, Kirkegård:Gravstein, Blodmåne:Varsel, Spøkelseshus:Knirk, Kannibal:Middag, Seriemorder:Mønster, Mareritt:Søvn, Torturkammer:Jern, Motorsag:Lyden, Forbannelse:Arv, Demon:Besettelse, Likbil:Sort, Zombieapokalypse:Overlevelse, Kjellerdør:Låst, Mumie:Bandasje',

  'Natteliv og fest': 'Nattklubb:Bass, Afterparty:Soloppgang, Shots:Salt, Vodka:Brenne, Tequila:Sitron, Dansegulv:Svette, Bartender:Shaker, Russebuss:Kaos, Hangover:Vann, Dørvakt:Liste, Festival:Høyttaler, Karaoke:Mikrofon, Ølglass:Skum, Jägermeister:Elg, Champagne:Kork, Utested:Kø, Beer pong:Bord, VIP:Rope, Nachspiel:06:00, Dansebattle:Blikk',

  'Kriminalitet': 'Bankran:Maske, Hvitvasking:Kontanter, Alibi:Klokkeslett, Smugling:Grense, Innbrudd:Brekkjern, Utpressing:Hemmelighet, Svindel:Klikk, Gissel:Forhandling, Fengselscelle:Betong, Fingeravtrykk:Glass, Etterforskning:Bevis, Undercover:Falsk, Mafia:Familie, Kidnapping:Bagasjerom, Diamanttyveri:Alarm, Løsepenger:Konvolutt, Forfalskning:Signatur, Hasj:Grønt, Fotlenke:Ankel, Hvelv:Kode',

  'Mytologi og guder': 'Zeus:Lyn, Hades:Underverden, Poseidon:Trefork, Medusa:Blikk, Herkules:Styrke, Loki:Løgn, Odin:Enøyd, Tor:Mjølner, Valhall:Krigere, Fenrisulven:Lenker, Jormungand:Hav, Ikaros:Vinger, Minotaur:Labyrint, Pegasus:Himmel, Afrodite:Skjønnhet, Ares:Krig, Anubis:Sjakal, Ra:Sol, Atlantis:Undergang, Kraken:Skip',

  'Internett og memes': 'Rickroll:Lenke, Discord:Server, Reddit:Oppstemme, Twitch:Stream, Brainrot:Skibidi, Sigma:Kjeve, NPC:Dialog, Trollkonto:Kommentar, Ragebait:Sinne, Ratio:Likes, Deepfake:Ansikt, Catfish:Profilbilde, Clickbait:Overskrift, Doomscrolling:Klokken 03, Influencer:Ringlys, Lore:Forklaring, Shitpost:Kaos, Copypasta:Tekst, Fandom:Krangel, Parasosial:Ensidig',

  'Forhold og drama': 'Ghosting:Stille, Friendzone:Avvist, Situationship:Uklart, Tinder:Swipe, Sjalusi:Blikk, Utroskap:Hotell, Breakup:Blokkert, Ekskjæreste:Historikk, Kjærlighetssorg:Regn, Første date:Nervøs, Bryllupsreise:Pass, Rødt flagg:Advarsel, Green flag:Trygghet, Toxic relationship:Unnskyldning, Kjærlighetserklæring:Midnatt, Hemmelig forelskelse:Øyekontakt, Catfight:Drama, Love bombing:Gaver, Rebound:Trøst, Ultimatum:Valg',

  'Freaky 18+': 'One night stand:Hotell, Booty call:02:47, OnlyFans:Abonnement, Dirty talk:Hvisking, Trekantsdrama:To pluss én, Håndjern:Seng, Strippeklubb:Stang, Nakenbilde:Snapchat, Walk of shame:Morgen, Friends with benefits:Uavklart, Sex tape:Kamera, Fylleknull:Anger, Kondom:Lommebok, Vibrator:Batteri, Lap dance:Tips, BDSM:Safeword, Dominant:Kontroll, Submissive:Overgivelse, Swingers:Nabopar, Fetish:Hemmelighet, Orgasm:Stønning, Booty pics:Vinkel, Sexting:Autokorrektur, Hickey:Hals, Threesome:Trøbbel, Sugar daddy:Overføring, Milf:Moden, Dildo:Skuff, Pornhub:Inkognito, Walk-in closet:Diskré, Nudes:Kamerarull, Cheat code:Utroskap, Aftercare:Omsorg, Situationship:Ingen merkelapp, Red room:Kamera, Glory hole:Anonym, Cuckold:Sjalusi, Golden shower:Dusj, Hookup:Uber, Smash or pass:Dommerpanel',

  'Konst': 'Manipulasjon:Kontroll, Løgn:Troverdig, Narsissisme:Speil, Paranoia:Skygger, Gaslighting:Hukommelse, Deja vu:Gjentakelse, Fobi:Reaksjon, Traume:Fortid, Amnesi:Tåke, Hypnose:Blikk, Hallusinasjon:Virkelighet, Panikkanfall:Pust, Obsessjon:Tanker, Empati:Følelser, Dissosiasjon:Frakoblet, Tillit:Sårbarhet, Hjernevasking:Overbevisning, Mareritt:Oppvåkning, Hemmelighet:Skyld, Instinkt:Refleks',

  'Konspirasjoner': 'Illuminati:Trekant, Area 51:Ørken, Månelanding:Studio, Chemtrails:Flystripe, Flat Earth:Kant, Bigfoot:Fotspor, Bermuda-triangelet:Kompass, Frimurerne:Symboler, Reptilmennesker:Øyne, Tidsreisende:Klokke, UFO:Lys, Roswell:Metall, Den nye verdensorden:Plan, Pyramider:Stjerner, Simuleringsteorien:Kode, Hemmelig base:Fjell, Skjult budskap:Kryptisk, Antigravitasjon:Opp ned, Atlantis:Kart, Svart helikopter:Ingen logo',

  'Skole og russetid': 'Eksamen:Sensor, Fravær:Prosent, Russeknute:Oppgave, Russebuss:Lyd, Russedress:Signatur, Heldagsprøve:Stress, Karakterpress:Snitt, Stryk:Klage, Juks:Mobil, Kopiering:Ctrl C, Rektor:Møte, Lærerfravær:Vikar, Skulk:Unnskyldning, Russekort:Telefonnummer, Russedåp:Vann, Russefeiring:Mai, Nattbuss:Søvn, Fagprøve:Verktøy, Vitnemål:Papir, Sommeravslutning:Frihet',

  'Japan': 'Samurai:Katana, Shogun:Makt, Yakuza:Tatovering, Shinkansen:Hastighet, Kyoto:Templer, Tokyo:Neonlys, Osaka:Mat, Sushi:Wasabi, Geisha:Vifte, Ninja:Skygge, Torii:Rød, Fuji:Snø, Sakura:Vår, Onsen:Damp, Anime:Tegning, Manga:Paneler, Sumo:Belte, Katana:Stål, Akihabara:Elektronikk, Yokai:Folketro',

  'Luksus': 'Rolex:Urverk, Lamborghini:Motorlyd, Penthouse:Utsikt, Privatfly:Champagne, Yacht:Havn, Diamant:Karat, Designerbag:Logo, Ferrari:Rød, Rolls-Royce:Stillegående, Monaco:Casino, Michelin-stjerne:Smak, Privatkokk:Kjøkken, Galla:Smoking, Gullbarre:Vekt, Patek Philippe:Venteliste, Førsteklasse:Gardin, Mansjon:Port, Infinity pool:Kant, Limousin:Lang, Eksklusiv klubb:Medlemskap',

  'Mørk humor': 'Begravelse:Kaffe, Testament:Arv, Likpose:Glidelås, Arveoppgjør:Familiekrangel, Gravstein:Navn, Krematorium:Varme, Nekrolog:Dødsannonse, Skjelett:Anatomi, Kirkegård:Adresse, Dødsengel:Vinger, Likvake:Kake, Organdonasjon:Venteliste, Zombie:Arbeidsmoral, Dødssyk:Overdrivelse, Gravrøver:Gull, Svart humor:Timing, Katastrofe:Mandag, Dødsbo:Eiendeler, Bedemand:Blomster, Siste vilje:Signatur'





};

if (typeof ORD_WIKIDATA !== 'undefined') Object.assign(ORD, ORD_WIKIDATA);
for (const navn in ORD) {
  const par = typeof ORD[navn] === 'string' ? ORD[navn].split(', ').map(p => p.split(':')) : ORD[navn];
  ORD[navn] = par.map(([ord, hint]) => ({ ord, hint, kategori: navn }));
}
