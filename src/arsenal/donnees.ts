// Arsenal : une carte par unité, lieu, construction et ressource du jeu.
// Listes tirées de la documentation de conception (game-elements : UNITS.md, LOCATIONS.md,
// CONSTRUCTIONS.md, RESOURCES.md), dans leur ordre ; ni les travaux (comblement de cratère,
// réparation de route, déblaiement), ni la main-d'œuvre. Les textes s'écrivent ici, dans `texte` ;
// une carte sans texte affiche « À écrire ».

export interface Element {
  nom: string;
  texte?: string;
}

export interface Groupe {
  /** Sans titre : les cartes suivent directement celui de la catégorie. */
  titre?: string;
  elements: Element[];
}

export interface Categorie {
  /** Ancre de la section (#unites). */
  id: string;
  titre: string;
  intro?: string;
  groupes: Groupe[];
}

export const intro = "";

export const categories: Categorie[] = [
  {
    id: "unites",
    titre: "Unités",
    intro: "",
    groupes: [
      {
        titre: "Infanterie",
        elements: [
          { nom: "Fusilier", texte: "" },
          { nom: "Chef de groupe", texte: "" },
          { nom: "Tireur de précision", texte: "" },
          { nom: "Tireur d'élite", texte: "" },
          { nom: "Mitrailleur", texte: "" },
          { nom: "Grenadier / antichar", texte: "" },
          { nom: "Spécialiste incendiaire", texte: "" },
          { nom: "Infirmier de combat", texte: "" },
          { nom: "Sapeur", texte: "" },
          { nom: "Opérateur radio / JTAC", texte: "" },
          { nom: "Télépilote", texte: "" },
          { nom: "Forces spéciales", texte: "" },
          { nom: "Légion étrangère", texte: "" },
        ],
      },
      {
        titre: "Véhicules légers",
        elements: [
          { nom: "VBL", texte: "" },
          { nom: "Serval", texte: "" },
          { nom: "Griffon", texte: "" },
          { nom: "VBCI", texte: "" },
          { nom: "Jaguar", texte: "" },
          { nom: "VCP", texte: "" },
          { nom: "PVP", texte: "" },
          { nom: "VT4 (VLTP-NP)", texte: "" },
          { nom: "VPS", texte: "" },
          { nom: "Fardier, quad et moto", texte: "" },
          { nom: "Camions logistiques", texte: "" },
          { nom: "Véhicules civils récupérés", texte: "" },
        ],
      },
      {
        titre: "Véhicules lourds",
        elements: [
          { nom: "Leclerc XLR", texte: "" },
          { nom: "CAESAR", texte: "" },
          { nom: "LRU", texte: "" },
          { nom: "Crotale NG", texte: "" },
          { nom: "SAMP/T Mamba", texte: "" },
          { nom: "Dépanneurs et porte-chars", texte: "" },
          { nom: "Trains", texte: "" },
        ],
      },
      {
        titre: "Génie",
        elements: [
          { nom: "EBG", texte: "" },
          { nom: "SPRAT", texte: "" },
          { nom: "PFM", texte: "" },
          { nom: "SOUVIM", texte: "" },
          { nom: "Buffalo", texte: "" },
          { nom: "EGAME", texte: "" },
        ],
      },
      {
        titre: "Aérien",
        elements: [
          { nom: "Tigre", texte: "" },
          { nom: "NH90 Caïman", texte: "" },
          { nom: "Caracal", texte: "" },
          { nom: "Gazelle", texte: "" },
          { nom: "Guépard", texte: "" },
          { nom: "Rafale", texte: "" },
          { nom: "Mirage 2000", texte: "" },
          { nom: "A400M", texte: "" },
          { nom: "C-130", texte: "" },
          { nom: "Drones MALE (Reaper, Patroller)", texte: "" },
          { nom: "Spy'Ranger", texte: "" },
          { nom: "Canadair", texte: "" },
          { nom: "Dash 8 bombardier d'eau", texte: "" },
        ],
      },
      {
        titre: "Naval",
        elements: [
          { nom: "PHA Mistral", texte: "" },
          { nom: "Charles de Gaulle", texte: "" },
          { nom: "FREMM", texte: "" },
          { nom: "FDI", texte: "" },
          { nom: "BRF (ravitailleurs)", texte: "" },
          { nom: "Engins de débarquement", texte: "" },
          { nom: "SNA Suffren", texte: "" },
          { nom: "SNLE Triomphant", texte: "" },
          { nom: "Navires civils réquisitionnés", texte: "" },
          { nom: "Chasseurs de mines", texte: "" },
          { nom: "Patrouilleurs et vedettes", texte: "" },
        ],
      },
      {
        titre: "Soutien et civils",
        elements: [
          { nom: "Gendarmerie et police", texte: "" },
          { nom: "Sapeurs-pompiers", texte: "" },
          { nom: "Équipes sanitaires", texte: "" },
          { nom: "Civils", texte: "" },
          { nom: "Milices", texte: "" },
          { nom: "Équipes de génie civil", texte: "" },
        ],
      },
    ],
  },
  {
    id: "lieux",
    titre: "Lieux",
    intro: "",
    groupes: [
      {
        elements: [
          { nom: "CTM de Rosnay", texte: "" },
          { nom: "Centrales nucléaires (CNPE)", texte: "" },
          { nom: "Barrages hydroélectriques", texte: "" },
          { nom: "Bases aériennes et aéroports", texte: "" },
          { nom: "Gares", texte: "" },
          { nom: "Ports", texte: "" },
          { nom: "Mairies et communes", texte: "" },
          { nom: "Poches de survivants", texte: "" },
          { nom: "FOB Ouessant", texte: "" },
          { nom: "Bases et dépôts militaires", texte: "" },
          { nom: "Raffineries et dépôts pétroliers", texte: "" },
          { nom: "Usines d'armement", texte: "" },
          { nom: "Hôpitaux", texte: "" },
          { nom: "Usines d'eau potable", texte: "" },
        ],
      },
    ],
  },
  {
    id: "constructions",
    titre: "Constructions",
    intro: "",
    groupes: [
      {
        titre: "Obstacles et défenses",
        elements: [
          { nom: "Réseau de barbelés", texte: "" },
          { nom: "Chevaux de frise", texte: "" },
          { nom: "Mur de sacs de sable", texte: "" },
          { nom: "Bastion de gabions (type HESCO)", texte: "" },
          { nom: "Mur en béton préfabriqué", texte: "" },
          { nom: "Fossé", texte: "" },
          { nom: "Talus / merlon", texte: "" },
          { nom: "Barricade d'épaves", texte: "" },
          { nom: "Champ de mines / pièges", texte: "" },
          { nom: "Poste de tir surélevé / tour de guet", texte: "" },
          { nom: "Éclairage de périmètre", texte: "" },
        ],
      },
      {
        titre: "Franchissement et circulation",
        elements: [
          { nom: "Pont d'assaut", texte: "" },
          { nom: "Pont flottant / bac", texte: "" },
          { nom: "Zone de poser hélicoptère", texte: "" },
          { nom: "Piste sommaire", texte: "" },
        ],
      },
      {
        titre: "Logistique et soutien",
        elements: [
          { nom: "Dépôt de carburant", texte: "" },
          { nom: "Dépôt de munitions", texte: "" },
          { nom: "Atelier de maintenance", texte: "" },
          { nom: "Hôpital de campagne", texte: "" },
          { nom: "Cuisine / cantine", texte: "" },
          { nom: "Logements / abris", texte: "" },
          { nom: "Groupe électrogène", texte: "" },
          { nom: "Conteneur maritime posé", texte: "" },
          { nom: "Point de contrôle", texte: "" },
          { nom: "Point de traitement de l'eau", texte: "" },
          { nom: "Fosse commune", texte: "" },
          { nom: "Site d'incinération", texte: "" },
        ],
      },
    ],
  },
  {
    id: "ressources",
    titre: "Ressources",
    intro: "",
    groupes: [
      {
        titre: "Carburants",
        elements: [
          { nom: "F-34", texte: "" },
          { nom: "F-44", texte: "" },
          { nom: "F-76", texte: "" },
          { nom: "Gazole routier", texte: "" },
          { nom: "Essence", texte: "" },
          { nom: "Jet A-1", texte: "" },
          { nom: "Combustible nucléaire", texte: "" },
        ],
      },
      {
        titre: "Énergie",
        elements: [
          { nom: "Électricité", texte: "" },
          { nom: "Batteries et piles", texte: "" },
          { nom: "Bois", texte: "" },
        ],
      },
      {
        titre: "Munitions des armes légères",
        elements: [
          { nom: "9×19 mm", texte: "" },
          { nom: "5,56×45 mm OTAN", texte: "" },
          { nom: "7,62×51 mm OTAN", texte: "" },
          { nom: "12,7×99 mm", texte: "" },
          { nom: "Calibre 12", texte: "" },
          { nom: "Grenades de 40 mm", texte: "" },
          { nom: "Grenades à fragmentation", texte: "" },
          { nom: "Grenades fumigènes", texte: "" },
          { nom: "Grenades lacrymogènes", texte: "" },
          { nom: "Grenades incendiaires", texte: "" },
        ],
      },
      {
        titre: "Obus de canon",
        elements: [
          { nom: "20 mm", texte: "" },
          { nom: "25×137 mm explosif", texte: "" },
          { nom: "25×137 mm perforant", texte: "" },
          { nom: "30×113 mm", texte: "" },
          { nom: "30×150 mm", texte: "" },
          { nom: "40 mm CTA", texte: "" },
          { nom: "Obus de 40 mm", texte: "" },
          { nom: "76 mm", texte: "" },
        ],
      },
      {
        titre: "Artillerie et chars",
        elements: [
          { nom: "Obus de mortier de 81 mm explosif", texte: "" },
          { nom: "Obus de mortier de 81 mm fumigène", texte: "" },
          { nom: "Obus de mortier de 81 mm éclairant", texte: "" },
          { nom: "Obus de mortier de 120 mm explosif", texte: "" },
          { nom: "Obus de mortier de 120 mm fumigène", texte: "" },
          { nom: "Obus de mortier de 120 mm éclairant", texte: "" },
          { nom: "Obus de 155 mm explosif", texte: "" },
          { nom: "Obus de 155 mm fumigène", texte: "" },
          { nom: "Obus de 155 mm éclairant", texte: "" },
          { nom: "Obus de 155 mm BONUS", texte: "" },
          { nom: "Obus de 155 mm guidé", texte: "" },
          { nom: "Obus de 120 mm explosif", texte: "" },
          { nom: "Obus de 120 mm flèche", texte: "" },
          { nom: "Charges propulsives", texte: "" },
        ],
      },
      {
        titre: "Roquettes et missiles",
        elements: [
          { nom: "Roquettes de 68 mm", texte: "" },
          { nom: "Roquettes de 227 mm", texte: "" },
          { nom: "Akeron MP", texte: "" },
          { nom: "Hellfire", texte: "" },
          { nom: "HOT", texte: "" },
          { nom: "Roquettes de 84 mm", texte: "" },
          { nom: "Mistral", texte: "" },
          { nom: "VT1", texte: "" },
          { nom: "MICA", texte: "" },
          { nom: "Meteor", texte: "" },
          { nom: "Aster 15", texte: "" },
          { nom: "Aster 30", texte: "" },
          { nom: "Exocet", texte: "" },
          { nom: "MdCN", texte: "" },
          { nom: "SCALP", texte: "" },
          { nom: "MU90", texte: "" },
          { nom: "F21", texte: "" },
        ],
      },
      {
        titre: "Bombes",
        elements: [
          { nom: "AASM Hammer", texte: "" },
          { nom: "AASM Hammer incendiaire", texte: "" },
          { nom: "GBU", texte: "" },
        ],
      },
      {
        titre: "Armes nucléaires",
        elements: [
          { nom: "ASMP-A", texte: "" },
          { nom: "M51", texte: "" },
        ],
      },
      {
        titre: "Explosifs du génie",
        elements: [
          { nom: "Explosifs de démolition", texte: "" },
          { nom: "Mines et pièges", texte: "" },
          { nom: "Détonateurs et cordeau", texte: "" },
        ],
      },
      {
        titre: "Munitions adaptées",
        elements: [{ nom: "Carburant épaissi pour lance-flammes", texte: "" }],
      },
      {
        titre: "Vivres et eau",
        elements: [
          { nom: "Rations de combat", texte: "" },
          { nom: "Vivres frais et en vrac", texte: "" },
          { nom: "Eau potable", texte: "" },
          { nom: "Eau non potable", texte: "" },
          { nom: "Retardant", texte: "" },
        ],
      },
      {
        titre: "Santé",
        elements: [
          { nom: "Matériel médical", texte: "" },
          { nom: "Médicaments", texte: "" },
          { nom: "Sang et produits sanguins", texte: "" },
        ],
      },
      {
        titre: "Hygiène et traitement des corps",
        elements: [
          { nom: "Corps", texte: "" },
          { nom: "Sacs mortuaires", texte: "" },
        ],
      },
      {
        titre: "Habillement",
        elements: [
          { nom: "Vêtements chauds", texte: "" },
          { nom: "Couvertures", texte: "" },
        ],
      },
      {
        titre: "Maintenance",
        elements: [
          { nom: "Pièces détachées", texte: "" },
          { nom: "Pneus", texte: "" },
          { nom: "Chenilles", texte: "" },
          { nom: "Tubes de canon", texte: "" },
          { nom: "Lubrifiants et liquides techniques", texte: "" },
        ],
      },
      {
        titre: "Matériaux de construction",
        elements: [
          { nom: "Gabions HESCO", texte: "" },
          { nom: "Éléments en béton préfabriqués", texte: "" },
          { nom: "Conteneurs maritimes 20 pieds", texte: "" },
          { nom: "Conteneurs maritimes 40 pieds", texte: "" },
          { nom: "Barbelés et piquets", texte: "" },
          { nom: "Sacs de sable", texte: "" },
          { nom: "Matériaux de construction", texte: "" },
        ],
      },
      {
        titre: "Matières premières",
        elements: [
          { nom: "Pétrole brut", texte: "" },
          { nom: "Acier", texte: "" },
          { nom: "Cuivre", texte: "" },
          { nom: "Laiton", texte: "" },
          { nom: "Plomb", texte: "" },
          { nom: "Nitrocellulose, poudres et propergols", texte: "" },
          { nom: "Explosifs", texte: "" },
          { nom: "Produits chimiques et électronique", texte: "" },
        ],
      },
    ],
  },
];

/** Ancre d'une carte, tirée de son nom : « Tireur d'élite » → #tireur-d-elite. */
export function ancre(nom: string): string {
  return nom
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function nombre(c: Categorie): number {
  return c.groupes.reduce((n, g) => n + g.elements.length, 0);
}
