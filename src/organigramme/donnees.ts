// Organigramme des forces armées de la 6e République en 2030, au début de la reconquête.
// Construit à partir de l'armée réelle de 2026, réorganisée par les décisions de G-06
// (documentation/OPEN-PROBLEMS.md). L'arbre s'arrête à la brigade ; les unités plus petites
// (régiments, escadres, bâtiments) sont listées dans la fiche de leur brigade.
//
// - Tous les commandements au-dessus de la brigade siègent à Saint-Martin (décor du scénario).
// - Les brigades sont stationnées à La Réunion et en Guyane (temps de paix) ; au début de la partie,
//   toute la force d'invasion est en mer d'Iroise, entre Brest et Ouessant.
// - Ce qui n'est pas sûr (arsenal réel) ou pas encore décidé va dans `aVerifier`.

import { air, fs, mer, sousMarin, terre } from "./symboles";

export interface Unite {
  /** Identifiant unique, sert d'ancre dans l'URL (#id). */
  id: string;
  nom: string;
  sigle?: string;
  /** Code SIDC du symbole OTAN (voir symboles.ts). */
  sidc: string;
  garnison?: string;
  texte: string;
  /** Matériels, unités subordonnées sous la brigade ou faits marquants, en liste. */
  points?: string[];
  /** Ce qui n'est pas sûr ou pas encore décidé, affiché en avertissement. */
  aVerifier?: string;
  enfants?: Unite[];
}

/** Siège de tous les commandements (échelon supérieur à la brigade). */
const SAINT_MARTIN = "Saint-Martin";
const GUYANE = "Guyane";
const REUNION = "La Réunion";

// ---------------------------------------------------------------------------------------------
// Corps de reconquête
// ---------------------------------------------------------------------------------------------

const divisionDebarquement: Unite = {
  id: "div-debarquement",
  nom: "3e division de débarquement",
  sigle: "3e DD",
  sidc: terre("", "division", true),
  garnison: SAINT_MARTIN,
  texte:
    "Ouvre la tête de pont : débarque depuis la mer d'Iroise, reprend Brest et ses ports, tient la côte le temps que la division de reconquête débarque derrière elle. Héritière de la 3e division.",
  enfants: [
    {
      id: "9bima",
      nom: "9e brigade d'infanterie de marine",
      sigle: "9e BIMa",
      sidc: terre("CIN", "brigade"),
      garnison: GUYANE,
      texte:
        "Brigade amphibie, première vague du débarquement avec la Marine. Les « troupes de marine » sont de l'armée de Terre, pas de la Marine.",
      points: [
        "Griffon, Jaguar, Serval ; engins de débarquement de la Marine",
        "RICM et 1er RIMa — cavalerie blindée",
        "2e RIMa et 3e RIMa — infanterie de marine",
        "11e RAMa — artillerie",
        "6e RG — génie amphibie",
      ],
    },
    {
      id: "11bp",
      nom: "11e brigade parachutiste",
      sigle: "11e BP",
      sidc: terre("CIA", "brigade"),
      garnison: GUYANE,
      texte:
        "Saisit par air les points clés derrière la plage (ponts, carrefours, aérodromes) avant l'arrivée de la première vague.",
      points: [
        "Saut à ouverture automatique et à grande hauteur ; VAB, Serval",
        "1er RHP — cavalerie parachutiste",
        "1er RCP, 3e RPIMa, 8e RPIMa — infanterie parachutiste",
        "2e REP — infanterie parachutiste, Légion étrangère",
        "35e RAP — artillerie parachutiste",
        "17e RGP — génie parachutiste",
        "1er RTP — livraison par air",
      ],
    },
    {
      id: "6blb",
      nom: "6e brigade légère blindée",
      sigle: "6e BLB",
      sidc: terre("CAWL", "brigade"),
      garnison: GUYANE,
      texte: "Brigade rapide sur roues : élargit la tête de pont et ouvre la route de l'intérieur.",
      points: [
        "Jaguar, Griffon, VBCI",
        "1er REC — cavalerie blindée, Légion étrangère",
        "2e REI et 13e DBLE — infanterie, Légion étrangère",
        "21e RIMa — infanterie de marine",
        "3e RAMa — artillerie",
        "1er REG — génie, Légion étrangère",
      ],
    },
  ],
};

const divisionReconquete: Unite = {
  id: "div-reconquete",
  nom: "1re division de reconquête",
  sigle: "1re DR",
  sidc: terre("CA", "division", true),
  garnison: SAINT_MARTIN,
  texte:
    "Division blindée et mécanisée : débarque dans la tête de pont tenue par la division de débarquement, puis avance dans les terres face aux hordes. Héritière de la 1re division.",
  enfants: [
    {
      id: "2bb",
      nom: "2e brigade blindée",
      sigle: "2e BB",
      sidc: terre("CA", "brigade"),
      garnison: REUNION,
      texte: "Brigade blindée lourde, héritière de la 2e DB du général Leclerc.",
      points: [
        "Chars Leclerc, VBCI, CAESAR",
        "501e RCC et 12e RC — chars",
        "16e BC et 92e RI — infanterie mécanisée",
        "40e RA — artillerie",
        "13e RG — génie",
      ],
    },
    {
      id: "7bb",
      nom: "7e brigade blindée",
      sigle: "7e BB",
      sidc: terre("CA", "brigade"),
      garnison: REUNION,
      texte: "Brigade blindée lourde.",
      points: [
        "Chars Leclerc, VBCI, CAESAR, défense sol-air Mistral",
        "1er-2e RCh — chars",
        "35e RI, 152e RI, 1er RTir — infanterie mécanisée",
        "68e RAA — artillerie",
        "19e RG — génie",
      ],
    },
    {
      id: "27bim",
      nom: "27e brigade d'infanterie de montagne",
      sigle: "27e BIM",
      sidc: terre("CIO", "brigade"),
      garnison: REUNION,
      texte:
        "Brigade du combat en montagne, entraînée sur les reliefs de La Réunion ; destinée aux Alpes, aux Pyrénées et au Massif central.",
      points: [
        "VBCI, Griffon, véhicules articulés chenillés",
        "4e RCh — cavalerie",
        "7e, 13e et 27e BCA — infanterie de montagne",
        "93e RAM — artillerie de montagne",
        "2e REG — génie de montagne, Légion étrangère",
      ],
    },
  ],
};

const brigadeGarnison: Unite = {
  id: "1bg",
  nom: "1re brigade de garnison",
  sigle: "1re BG",
  sidc: terre("CSGD", "brigade"),
  garnison: GUYANE,
  texte:
    "Nouvelle brigade : tient les zones reprises et en assure la sécurité, à la place de la gendarmerie et de la police ; protège les colons débarqués. Infanterie de garde et génie de fortification, relevés sur place quand le front avance. Une seule brigade pour tout le territoire repris.",
  points: [
    "126e RI, et 110e RI et 51e RI recréés — infanterie de garde",
    "71e RG, recréé — génie de fortification",
  ],
};

const corpsReconquete: Unite = {
  id: "corps-reconquete",
  nom: "Corps de reconquête",
  sigle: "CdR",
  sidc: terre("", "corps", true),
  garnison: SAINT_MARTIN,
  texte:
    "Commande toutes les forces terrestres engagées en métropole : les deux divisions et la brigade de garnison. Remplace le commandement Terre pour l'Europe, le corps européen et la brigade franco-allemande, sans objet sans alliés.",
  enfants: [divisionDebarquement, divisionReconquete, brigadeGarnison],
};

// ---------------------------------------------------------------------------------------------
// Commandements spécialisés de l'armée de Terre
// ---------------------------------------------------------------------------------------------

const capr: Unite = {
  id: "capr",
  nom: "Commandement des actions dans la profondeur et du renseignement",
  sigle: "CAPR",
  sidc: terre("UM", "commandement", true),
  garnison: SAINT_MARTIN,
  texte:
    "Ce qui frappe ou observe loin derrière la ligne de contact : renseignement, drones, feux longue portée, hélicoptères. Face aux hordes, voir venir est vital.",
  enfants: [
    {
      id: "brce",
      nom: "Brigade de renseignement et de cyber-électronique",
      sigle: "BRCE",
      sidc: terre("UM", "brigade"),
      garnison: REUNION,
      texte: "Repérage des hordes par drones, patrouilles d'observation et cartographie.",
      points: [
        "2e RH — patrouilles d'observation dans la profondeur",
        "61e RA — drones de renseignement",
        "28e GG — cartographie militaire",
        "44e RT et 54e RT — guerre électronique, sans ennemi à écouter : rôle à revoir",
      ],
    },
    {
      id: "19bart",
      nom: "19e brigade d'artillerie",
      sigle: "19e BART",
      sidc: terre("CF", "brigade"),
      garnison: REUNION,
      texte: "Feux dans la profondeur sur les hordes et défense sol-air.",
      points: ["1er RA — lance-roquettes unitaires", "54e RA — défense sol-air"],
    },
    {
      id: "4bac",
      nom: "4e brigade d'aérocombat",
      sigle: "4e BAC",
      sidc: terre("CV", "brigade"),
      garnison: GUYANE,
      texte: "Hélicoptères de combat et de manœuvre de l'armée de Terre ; appui du débarquement.",
      points: [
        "Tigre, Caïman (NH90), Cougar, Gazelle, Guépard (H160)",
        "1er, 3e et 5e RHC — hélicoptères",
        "9e BSAM — maintenance des hélicoptères",
      ],
    },
  ],
};

const cast: Unite = {
  id: "cas-t",
  nom: "Commandement des actions spéciales Terre",
  sigle: "CAS-T",
  sidc: fs("G", "commandement"),
  garnison: SAINT_MARTIN,
  texte: "Forces spéciales Terre, employées en opération par le COS.",
  enfants: [
    {
      id: "bfst",
      nom: "Brigade des forces spéciales Terre",
      sigle: "FST",
      sidc: fs("G", "brigade"),
      garnison: GUYANE,
      texte:
        "Réorientée vers la reconnaissance dans la profondeur et le sauvetage des poches de survivants de métropole.",
      points: [
        "1er RPIMa — sauvetage et extraction",
        "13e RDP — reconnaissance en profondeur, en petites équipes",
        "4e RHFS — hélicoptères des forces spéciales",
      ],
    },
  ],
};

const calt: Unite = {
  id: "calt",
  nom: "Commandement de l'appui et de la logistique de théâtre",
  sigle: "CALT",
  sidc: terre("SS", "commandement", true),
  garnison: SAINT_MARTIN,
  texte:
    "Colonne vertébrale logistique de la reconquête : ports, rail, routes, génie lourd, maintenance. Fortement renforcé par la planification.",
  enfants: [
    {
      id: "bport",
      nom: "Brigade portuaire",
      sigle: "BPORT",
      sidc: terre("STS", "brigade"),
      garnison: GUYANE,
      texte:
        "Nouvelle brigade, seule capable de tenir un port et de le faire fonctionner : remet en service les ports repris, décharge les navires et organise les transits entre la mer et la route.",
      points: ["519e GTM, et 520e et 521e GTM créés — chargement et déchargement des navires"],
    },
    {
      id: "bgen",
      nom: "Brigade du génie",
      sigle: "BGEN",
      sidc: terre("CE", "brigade"),
      garnison: GUYANE,
      texte: "Génie d'appui général : travaux lourds, franchissement, voies ferrées, NRBC.",
      points: [
        "5e RG — régiment de chemin de fer, recréé : seul à réparer les voies et à rendre les gares opérationnelles",
        "3e RG et 31e RG — génie d'appui, franchissement",
        "25e RGA — pistes et infrastructures aéronautiques",
        "2e RD — défense NRBC",
      ],
    },
    {
      id: "bec",
      nom: "Brigade d'évacuation des corps",
      sigle: "BEC",
      sidc: terre("CEN", "brigade"),
      garnison: GUYANE,
      texte:
        "Nouvelle brigade : enterre ou brûle les corps (zombies abattus et humains), qui forment des rampes au pied des murs et rendent malade. Moyens du génie : engins de terrassement, incinérateurs. La fumée des incinérateurs attire les hordes.",
      points: ["1er et 2e RII, créés — inhumation et incinération"],
    },
    {
      id: "blog",
      nom: "Brigade logistique",
      sigle: "BLOG",
      sidc: terre("SS", "brigade"),
      garnison: GUYANE,
      texte: "Transport et ravitaillement par la route : munitions, carburants, vivres, de l'arrière au front.",
      points: ["121e, 503e, 511e, 515e, 516e RT — transport"],
    },
    {
      id: "bmai",
      nom: "Brigade de maintenance",
      sigle: "BMAI",
      sidc: terre("SX", "brigade"),
      garnison: REUNION,
      texte: "Maintenance des matériels terrestres : dépannage, réparation, remise en état.",
      points: ["2e, 3e, 4e, 6e, 7e, 8e RMAT — maintenance"],
    },
  ],
};

const catnc: Unite = {
  id: "catnc",
  nom: "Commandement de l'appui terrestre numérique et cyber",
  sigle: "CATNC",
  sidc: terre("US", "commandement", true),
  garnison: SAINT_MARTIN,
  texte: "Transmissions et systèmes d'information des forces terrestres.",
  enfants: [
    {
      id: "banc",
      nom: "Brigade d'appui numérique et cyber",
      sigle: "BANC",
      sidc: terre("US", "brigade"),
      garnison: GUYANE,
      texte: "Régiments de transmissions qui déploient les réseaux des postes de commandement.",
      points: ["28e, 40e, 41e, 48e, 53e RT — transmissions"],
    },
  ],
};

const comecia: Unite = {
  id: "comecia",
  nom: "Commandement de l'entraînement et des écoles du combat interarmes",
  sigle: "COMECIA",
  sidc: terre("CI", "commandement", true),
  garnison: SAINT_MARTIN,
  texte:
    "Forme les recrues du recrutement massif et entraîne les brigades, en Guyane (jungle, grands espaces) et à La Réunion (montagne).",
};

const armeeDeTerre: Unite = {
  id: "terre",
  nom: "Armée de Terre",
  sigle: "AdT",
  sidc: terre("", "commandement", true),
  garnison: SAINT_MARTIN,
  texte:
    "Commandée par le chef d'état-major de l'armée de Terre (CEMAT). Grossie par dix ans de recrutement massif, elle est tournée vers une seule mission : reprendre la métropole.",
  points: [
    "Une brigade française compte environ 8 000 soldats, une division environ 24 000",
    "Un régiment français a la taille d'un bataillon OTAN (800 à 1 300 militaires)",
  ],
  enfants: [
    {
      id: "cfot",
      nom: "Commandement de la force et des opérations terrestres",
      sigle: "CFOT",
      sidc: terre("", "commandement", true),
      garnison: SAINT_MARTIN,
      texte:
        "Commande l'ensemble des forces terrestres : le corps de reconquête et les commandements spécialisés (profondeur, actions spéciales, logistique, numérique, entraînement).",
      enfants: [corpsReconquete, capr, cast, calt, catnc, comecia],
    },
    {
      id: "comle",
      nom: "Commandement de la Légion étrangère",
      sigle: "COMLE",
      sidc: terre("CI", "commandement", true),
      garnison: SAINT_MARTIN,
      texte:
        "La Légion existe toujours : faute de recrutement à l'étranger, elle accepte toutes les origines (étrangers évacués avec les Français, Français, volontaires d'outre-mer). Ses régiments sont répartis dans les brigades (2e REP, 2e REI, 13e DBLE, 1er REC, 1er et 2e REG) et outre-mer (3e REI, 5e RE).",
    },
    {
      id: "ccf",
      nom: "Commandement du combat futur",
      sigle: "CCF",
      sidc: terre("", "commandement", true),
      garnison: SAINT_MARTIN,
      texte: "Doctrine et capacités : adapte l'armée au combat contre les hordes.",
    },
    {
      id: "comalat",
      nom: "Commandement de l'aviation légère de l'armée de Terre",
      sigle: "COMALAT",
      sidc: terre("CV", "commandement", true),
      garnison: SAINT_MARTIN,
      texte: "Formation de l'aviation légère de l'armée de Terre ; les régiments d'hélicoptères sont à la 4e BAC.",
    },
  ],
};

// ---------------------------------------------------------------------------------------------
// Marine nationale
// ---------------------------------------------------------------------------------------------

const marine: Unite = {
  id: "marine",
  nom: "Marine nationale",
  sigle: "MN",
  sidc: mer("C"),
  garnison: SAINT_MARTIN,
  texte:
    "Commandée par le chef d'état-major de la Marine (CEMM). Priorités de la reconquête : la guerre des mines, car tous les ports de métropole sont minés sauf Brest, et une flotte de transport faite de navires civils réquisitionnés.",
  enfants: [
    {
      id: "fgm",
      nom: "Force de guerre des mines",
      sigle: "FGM",
      sidc: mer("CMMH"),
      garnison: SAINT_MARTIN,
      texte: "Déminage des approches et des ports de métropole, un par un, avant chaque ouverture de port.",
      points: [
        "Chasseurs de mines tripartites : leur retrait prévu d'ici 2030 a été annulé",
        "Bâtiments-mères de drones de déminage, plongeurs démineurs",
      ],
      aVerifier: "Liste des chasseurs de mines en service.",
    },
    {
      id: "ftm",
      nom: "Flotte de transport maritime",
      sigle: "FTM",
      sidc: mer("NR"),
      garnison: SAINT_MARTIN,
      texte:
        "Navires civils réquisitionnés par la planification, armés par des équipages de la Marine marchande : transport des troupes, des colons, du fret et des carburants entre l'outre-mer et la métropole.",
      points: ["Porte-conteneurs, rouliers, pétroliers, ferries", "Bâtiments ravitailleurs de forces de la Marine"],
    },
    {
      id: "fan",
      nom: "Force d'action navale",
      sigle: "FAN",
      sidc: mer("CL"),
      garnison: SAINT_MARTIN,
      texte: "Bâtiments de combat : amphibie d'abord, puis groupe aéronaval et frégates en appui feu.",
      points: [
        "Porte-hélicoptères amphibies : Mistral, Tonnerre, Dixmude",
        "Porte-avions Charles de Gaulle",
        "FREMM, frégates de défense aérienne, frégates de défense et d'intervention",
        "Patrouilleurs et frégates de surveillance",
      ],
      aVerifier: "Bâtiments en service en 2030.",
    },
    {
      id: "fost",
      nom: "Force océanique stratégique",
      sigle: "FOST",
      sidc: sousMarin("SN"),
      garnison: SAINT_MARTIN,
      texte:
        "Sous-marins nucléaires. Reprendre sa base de l'Île Longue, près de Brest, est un objectif du débarquement.",
      points: [
        "SNLE : Le Triomphant, Le Téméraire, Le Vigilant, Le Terrible",
        "SNA classe Suffren",
      ],
    },
    {
      id: "alavia",
      nom: "Aviation navale",
      sigle: "ALAVIA",
      sidc: air("MF"),
      garnison: SAINT_MARTIN,
      texte: "Flottilles d'avions et d'hélicoptères de la Marine.",
      points: [
        "Rafale Marine, E-2D Hawkeye (groupe aéronaval)",
        "Atlantique 2, Falcon de surveillance maritime",
        "Hélicoptères embarqués : Caïman Marine, Panther, Dauphin, Guépard Marine",
      ],
    },
    {
      id: "forfusco",
      nom: "Force maritime des fusiliers marins et commandos",
      sigle: "FORFUSCO",
      sidc: fs("N", "commandement"),
      garnison: SAINT_MARTIN,
      texte:
        "Commandos marine (reconnaissance des plages et des ports avant le débarquement) et fusiliers marins (protection des ports repris).",
      points: [
        "Commandos Jaubert, Trépel, de Penfentenyo, de Montfort, Hubert, Kieffer, Ponchardier",
        "Fusiliers marins",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------------------------
// Armée de l'Air et de l'Espace
// ---------------------------------------------------------------------------------------------

const armeeDeLAir: Unite = {
  id: "air",
  nom: "Armée de l'Air et de l'Espace",
  sigle: "AAE",
  sidc: air("M"),
  garnison: SAINT_MARTIN,
  texte:
    "Commandée par le chef d'état-major de l'armée de l'Air et de l'Espace (CEMAAE). Sans aviation ennemie, la chasse est réduite au profit du transport et des drones.",
  enfants: [
    {
      id: "transport",
      nom: "Transport aérien",
      sigle: "TRANS",
      sidc: air("MFC"),
      garnison: SAINT_MARTIN,
      texte: "Renforcé : hommes, fret, parachutages, évacuations sanitaires entre l'outre-mer et le front.",
      points: ["A400M Atlas, C-130, CASA", "A330 MRTT Phénix : transport stratégique et ravitaillement en vol"],
    },
    {
      id: "drones",
      nom: "Surveillance et drones",
      sigle: "ISR",
      sidc: air("MFQ"),
      garnison: SAINT_MARTIN,
      texte: "Renforcés : suivre les hordes, repérer les survivants, frapper au drone armé.",
      points: ["Drones MQ-9 Reaper et successeurs", "E-3F AWACS"],
    },
    {
      id: "fas",
      nom: "Forces aériennes stratégiques",
      sigle: "FAS",
      sidc: air("MFB"),
      garnison: SAINT_MARTIN,
      texte: "Composante aéroportée de la dissuasion : Rafale porteurs du missile nucléaire ASMP-A. L'arme nucléaire reste utilisable, sur vote des joueurs.",
    },
    {
      id: "chasse",
      nom: "Aviation de chasse",
      sigle: "CHASSE",
      sidc: air("MFF"),
      garnison: SAINT_MARTIN,
      texte: "Réduite : appui au sol et frappes sur l'infrastructure.",
      points: ["Rafale, Mirage 2000D"],
    },
    {
      id: "helicos-air",
      nom: "Hélicoptères",
      sigle: "HELICO",
      sidc: air("MH"),
      garnison: SAINT_MARTIN,
      texte: "Caracal et Puma : recherche et sauvetage, évacuations.",
    },
    {
      id: "cde",
      nom: "Commandement de l'Espace",
      sigle: "CDE",
      sidc: terre("USRS", "commandement", true),
      garnison: SAINT_MARTIN,
      texte: "Satellites militaires : observation de la métropole, télécommunications.",
    },
    {
      id: "fusiliers-air",
      nom: "Fusiliers commandos de l'air et défense sol-air",
      sigle: "FUSCO",
      sidc: terre("CD", "brigade"),
      garnison: SAINT_MARTIN,
      texte: "Protection des bases aériennes reprises.",
    },
  ],
};

// ---------------------------------------------------------------------------------------------
// Gendarmerie, services, forces de souveraineté
// ---------------------------------------------------------------------------------------------

const gendarmerie: Unite = {
  id: "gendarmerie",
  nom: "Gendarmerie nationale",
  sigle: "GN",
  sidc: terre("UL", "commandement", true),
  garnison: SAINT_MARTIN,
  texte: "Sécurité de l'outre-mer et prévôté (police militaire) auprès des forces engagées en métropole.",
  enfants: [
    {
      id: "gm",
      nom: "Gendarmerie mobile",
      sigle: "GM",
      sidc: terre("ULM", "brigade"),
      texte: "Escadrons engageables partout, y compris en métropole : points de contrôle et encadrement des civils. La sécurité des zones reprises revient à la brigade de garnison.",
    },
  ],
};

const services: Unite = {
  id: "services",
  nom: "Services interarmées",
  sigle: "SVC",
  sidc: terre("SS", "commandement", true),
  garnison: SAINT_MARTIN,
  texte: "Services de soutien communs aux trois armées. Ils tiennent une large part des chaînes logistiques du jeu.",
  enfants: [
    {
      id: "ssa",
      nom: "Service de santé des armées",
      sigle: "SSA",
      sidc: terre("SM", "commandement", true),
      garnison: SAINT_MARTIN,
      texte: "Médecins, hôpitaux, chaîne d'évacuation des blessés, ravitaillement sanitaire.",
    },
    {
      id: "sca",
      nom: "Service du commissariat des armées",
      sigle: "SCA",
      sidc: terre("SAQ", "commandement", true),
      garnison: SAINT_MARTIN,
      texte: "Vivres, habillement, hébergement.",
    },
    {
      id: "seo",
      nom: "Service de l'énergie opérationnelle",
      sigle: "SEO",
      sidc: terre("SS", "commandement", true),
      garnison: SAINT_MARTIN,
      texte: "Carburants : dépôts, oléoducs, ravitaillement du front.",
    },
    {
      id: "simu",
      nom: "Service interarmées des munitions",
      sigle: "SIMu",
      sidc: terre("SS", "commandement", true),
      garnison: SAINT_MARTIN,
      texte: "Stockage et distribution des munitions.",
    },
    {
      id: "dirisi",
      nom: "Direction interarmées des réseaux d'infrastructure et des systèmes d'information",
      sigle: "DIRISI",
      sidc: terre("US", "commandement", true),
      garnison: SAINT_MARTIN,
      texte: "Télécommunications et réseaux des armées.",
    },
  ],
};

const forcesSouverainete: Unite = {
  id: "souverainete",
  nom: "Forces de souveraineté",
  sigle: "FS",
  sidc: terre("", "commandement", true),
  garnison: SAINT_MARTIN,
  texte:
    "Forces interarmées de l'outre-mer, base arrière de la reconquête. Chacune garde son état-major sur son territoire.",
  enfants: [
    {
      id: "faa",
      nom: "Forces armées aux Antilles",
      sigle: "FAA",
      sidc: terre("", "brigade", true),
      garnison: "Fort-de-France",
      texte: "Martinique, Guadeloupe et Saint-Martin, siège des commandements.",
      points: ["33e RIMa — infanterie de marine"],
    },
    {
      id: "fag",
      nom: "Forces armées en Guyane",
      sigle: "FAG",
      sidc: terre("", "brigade", true),
      garnison: "Cayenne",
      texte: "Protection du territoire et des camps d'entraînement de Guyane.",
      points: ["3e REI — infanterie de la Légion, spécialisée dans la jungle", "9e RIMa — infanterie de marine"],
    },
    {
      id: "fazsoi",
      nom: "Forces armées dans la zone sud de l'océan Indien",
      sigle: "FAZSOI",
      sidc: terre("", "brigade", true),
      garnison: "Saint-Denis (La Réunion)",
      texte: "La Réunion et Mayotte.",
      points: ["2e RPIMa — infanterie parachutiste", "5e RE — infanterie de Légion étrangère (Mayotte)"],
    },
  ],
};

// ---------------------------------------------------------------------------------------------
// Racine
// ---------------------------------------------------------------------------------------------

export const racine: Unite = {
  id: "ema",
  nom: "État-major des armées",
  sigle: "CEMA",
  sidc: terre("", "commandement", true),
  garnison: SAINT_MARTIN,
  texte:
    "Le chef d'état-major des armées (CEMA) commande la reconquête depuis Saint-Martin, où siègent tous les commandements.",
  enfants: [
    {
      id: "cos",
      nom: "Commandement des opérations spéciales",
      sigle: "COS",
      sidc: fs("", "commandement"),
      garnison: SAINT_MARTIN,
      texte:
        "Emploie les forces spéciales des trois armées, réorientées vers la reconnaissance dans la profondeur et le sauvetage des survivants.",
    },
    armeeDeTerre,
    marine,
    armeeDeLAir,
    gendarmerie,
    services,
    forcesSouverainete,
  ],
};
