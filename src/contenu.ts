// Textes du site, tirés de documentation/README.md. Les modifier ici, pas dans les composants.

export const ORGANISATION = "https://github.com/labatailledefrance";
export const DOCUMENTATION = `${ORGANISATION}/documentation`;

export const accroche = {
  titre: "La Bataille de France",
  date: "2030",
  slogan: "La métropole est tombée. Reprenez-la.",
  resume:
    "Un jeu de reconquête de la France face aux zombies, à l'échelle 1:1, en temps réel, " +
    "dans le navigateur. Une seule partie, ouverte à tous.",
};

export const scenario = [
  "L'humanité est en train de perdre, mais elle peut encore gagner : non pas grâce à des " +
    "super-armes ou à des batailles épiques, mais par une planification rigoureuse, une " +
    "logistique solide et de lourds sacrifices.",
  "La métropole est entièrement zombifiée, à l'exception de rares poches de survivants. " +
    "L'outre-mer a tenu : environ 10 millions d'humains y vivent désormais.",
  "Une force d'invasion débarque en Normandie. Objectif : reprendre Brest et la base de la " +
    "FOST, puis, depuis cette tête de pont, reconquérir le territoire national.",
  "Au large, des navires chargés de civils attendent. Ces colons sont la main-d'œuvre de la " +
    "reconquête : il faut leur reprendre des villes, les fortifier, les protéger et les " +
    "approvisionner. Une colonie qui tombe rejoint les zombies.",
];

export const caracteristiques = [
  {
    titre: "Échelle 1:1",
    texte:
      "Distances, bâtiments et relief réels, tirés des données de l'IGN. On zoome du soldat " +
      "jusqu'à l'espace, de Paris à La Réunion, sans écran de chargement.",
  },
  {
    titre: "Temps réel",
    texte: "Pas de tour, pas d'accélération : une heure de jeu est une heure. Le monde tourne même quand personne n'est connecté.",
  },
  {
    titre: "Une seule partie",
    texte: "Un serveur unique, dans le navigateur, sans compte. Tout le monde commande tout : le dernier ordre l'emporte.",
  },
  {
    titre: "Des ordres, pas de pilotage",
    texte: "On commande un soldat comme une armée, par des ordres. Les unités choisissent seules leurs cibles.",
  },
  {
    titre: "Météo et marées réelles",
    texte: "La météo de Météo-France en direct, les marées calculées, le cycle jour-nuit réel. Un débarquement se planifie sur l'annuaire des marées.",
  },
  {
    titre: "Vote des joueurs",
    texte: "Frappe nucléaire, destruction d'un barrage : les actions irréversibles sont votées par les joueurs connectés.",
  },
];

export const chaines = [
  {
    titre: "Munitions et matériel",
    texte: "Approvisionner les combattants, remorquer les véhicules endommagés, remplacer les pertes.",
  },
  {
    titre: "Sanitaire",
    texte: "Évacuer les blessés, relever les combattants à bout, les soigner et les renvoyer au front.",
  },
  {
    titre: "Construction",
    texte: "Réparer et bâtir les défenses en pleine zone de combat.",
  },
  {
    titre: "Évacuation des corps",
    texte: "Chaque zombie abattu laisse un corps. Au pied des murs, ils forment des rampes ; ailleurs, ils rendent malade.",
  },
];

export const boucle =
  "Il faut brûler les corps, mais la fumée des incinérateurs attire les zombies. Plus ils " +
  "tournent, plus il en vient. C'est pourtant ce combat qui libère la place pour remettre " +
  "en marche les usines qui l'alimentent.";

export const etat = {
  phase: "Conception",
  texte:
    "Le jeu est en conception : l'essentiel du travail est dans la documentation et les " +
    "prototypes techniques. Le code de la beta 1 est en cours d'écriture.",
};

export const depots = [
  { nom: "documentation", role: "Conception du jeu : scénario, unités, systèmes, problèmes ouverts" },
  { nom: "prototypes", role: "Prototypes techniques jetables" },
  { nom: "beta1-server", role: "Serveur de simulation (Bevy sans rendu)" },
  { nom: "beta1-client", role: "Client navigateur (Bevy, WebAssembly, WebGPU)" },
  { nom: "beta1-common", role: "Code partagé : géographie, tiles, protocole" },
  { nom: "beta1-datachain", role: "Chaîne de données : IGN et INSEE vers tiles" },
];

export const licences = [
  { objet: "Code", licence: "AGPL-3.0-or-later" },
  { objet: "Documentation", licence: "CC-BY-SA-4.0" },
  { objet: "Contributions", licence: "DCO" },
];
