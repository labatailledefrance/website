// Textes du site, tirés de documentation/README.md. Les modifier ici, pas dans les composants.

export const ORGANISATION = "https://github.com/labatailledefrance";
export const DOCUMENTATION = `${ORGANISATION}/documentation`;
// Dernière release du client natif (F-04) : archive signée et attestée par la CI.
export const CLIENT = `${ORGANISATION}/beta1-client`;

export const accroche = {
  titre: "LA BATAILLE DE FRANCE",
  date: "2030",
  slogan: "10 ans depuis la débacle face aux zombies... l'heure de reconquérir la métropole est venue !",
  resume:
    "MMORTS Open Source à l'échelle 1:1, en temps réel, sur Linux.",
};

export const scenario = [
    "En 2020, une épidémie de virus zombie se propage depuis Moscou. La France est dépassée dans son équipement et dans ses doctrines de combat.",
    "Seulement 7 millions de métropolitains arrivent à évacuer pour rejoindre l'outre-mer.",
    "10 ans plus tard, la 6e république s'est restructurée. Grâce à une planification communiste de l'économie et un recrutement massif dans les forces armées, l'outre-mer est désormais capable de soutenir la projection d'une force d'invasion vers la métropole et l'effort de guerre qui va en suivre.",
    "L'heure est venue de libérer la France!"
];

export const caracteristiques = [
  {
    titre: "Échelle 1:1",
    texte: "Le globe est simulé à l'échelle réelle. Sans écran de chargement, il est possible de dézoomer depuis Paris, et zoomer à nouveau sur l'île de la Réunion"
  },
  {
    titre: "Temps réel",
    texte: "Pas de tour, pas d'accélération : une heure de jeu est une heure. Le monde tourne même quand personne n'est connecté."
  },
  {
    titre: "Météo en temps réel",
    texte: "La météo en temps réel de la France est reproduite dans le jeu, même les marées! Planifier minutieusement vos débarquements, et profitez de la pluie pour gérer les incendies."
  },
  {
    titre: "MMO RTS",
    texte: "Un serveur unique, sans avoir à créer de compte. Tout le monde participe à la même guerre!"
  },
  {
    titre: "Rôles non-combattants",
    texte: "Organisez des EVASAN, chargez des munitions sur des avions de transport, et amarrez les sous-marins nucléaires pour qu'ils alimentent en électricité un port ou une île."
  },
  {
    titre: "Un arsenal au complet",
    texte: "CAESAR, Rafale, chars Leclerc, et même des armes nucléaires !"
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
    texte: "Chaque zombie abattu laisse un corps. Au pied des murs, ils forment des rampes ; ailleurs, ils rendent malade. Enterrez-les ou brûlez-les !",
  },
];

export const boucle =
  "La fumée des incinérateurs attire les zombies. Plus ils brûlent, plus la horde grandit..."

export const noticeIa = {
  etiquette: "Pas d'assets par IA.",
  paragraphes: [
    "L'intelligence artificielle a rendu le coût du reverse-engineering suffisamment faible pour que la distribution de propriété intellectuelle au format d'un exécutable ne soit plus une option réaliste.",
    "Le jeu vidéo doit être repensé : ce qui rend un jeu unique ne doit plus se trouver dans ses fichiers pour que ce dernier conserve son identité.",
    "Dans cette ligne de pensée, La Bataille de France est open-source. Le jeu espère trouver son identité non pas dans le jeu en lui-même, mais dans la communauté qui le fera vivre, en offrant à cette dernière un code permettant de faire évoluer le jeu avec le temps et les envies de chacun.",
  ],
};

export const depots = [
  { nom: "documentation", role: "Conception du jeu : scénario, unités, systèmes, problèmes ouverts" },
  { nom: "prototypes", role: "Prototypes techniques jetables" },
  { nom: "beta1-server", role: "Serveur de simulation (Bevy sans rendu)" },
  { nom: "beta1-client", role: "Client natif Linux (Bevy, Vulkan)" },
  { nom: "beta1-common", role: "Code partagé : géographie, tiles, protocole" },
  { nom: "beta1-datachain", role: "Chaîne de données : IGN et INSEE vers tiles" },
];

export const licences = [
  { objet: "Code", licence: "AGPL-3.0-or-later" },
  { objet: "Documentation", licence: "CC-BY-SA-4.0" },
  { objet: "Contributions", licence: "DCO" },
];
