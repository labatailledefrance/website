import type { NomIcone } from "./Icone";
import type { Telechargement } from "./Telechargements";

// Textes du site, tirés de documentation/README.md. Les modifier ici, pas dans les composants.

export const ORGANISATION = "https://github.com/labatailledefrance";
export const DOCUMENTATION = `${ORGANISATION}/documentation`;
// Dernière release du client natif (F-04) : une archive par système, signée et attestée par la CI.
export const CLIENT = `${ORGANISATION}/beta1-client`;
export const HELM = `${ORGANISATION}/beta1-helm`;
// Invitation permanente au serveur Discord de la communauté.
export const DISCORD = "https://discord.gg/Zv2uUnNeEB";

// État de la partie officielle, publié par son serveur.
export const ETAT = "https://srv.labatailledefrance.fr/etat";

// Pages du site, dans l'ordre du bandeau (« Jouer » est un bouton à part).
export type IdPage = "accueil" | "arsenal" | "organigramme" | "contribuer" | "heberger" | "jouer";
export const PAGES: { id: IdPage; href: string; titre: string }[] = [
  { id: "accueil", href: "/", titre: "Le jeu" },
  { id: "arsenal", href: "/arsenal/", titre: "Arsenal" },
  { id: "organigramme", href: "/organigramme/", titre: "Organigramme" },
  { id: "contribuer", href: "/contribuer/", titre: "Contribuer" },
  { id: "heberger", href: "/heberger/", titre: "Héberger un serveur" },
];

// Barre du bas : une ligne par plateforme tierce (icône dans Icone.tsx).
export const plateformes: { nom: string; url: string; icone: NomIcone }[] = [
  { nom: "Discord", url: DISCORD, icone: "discord" },
  { nom: "GitHub", url: ORGANISATION, icone: "github" },
];

export const accroche = {
  titre: "LA BATAILLE DE FRANCE",
  date: "2030",
  slogan: "10 ans depuis la débacle face aux zombies... l'heure de reconquérir la métropole est venue\u00a0!",
  resume:
    "MMORTS échelle 1:1 en temps réel",
};

// Vidéo de l'accueil, sur YouTube.
export const video = {
  id: "65mEfcWHKu8",
  titre: "La Bataille de France : débarquement de Roscanvel",
};

// Chiffres de la partie en cours, sur l'accueil (Partie.tsx).
export const partie = {
  titre: "La partie en cours",
  jour: "Jour de guerre",
  joueurs: "Joueurs en ligne",
  elimines: "Zombies éliminés",
  restants: "Zombies restants",
  communes: "Communes reprises",
  cadence: "Vitesse du temps",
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
  etiquette: "Des assets faits aussi avec l'IA.",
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
  { nom: "beta1-client", role: "Client natif Linux, Windows et macOS (Bevy), avec l'éditeur de scénario" },
  { nom: "beta1-common", role: "Code partagé : géographie, tiles, protocole" },
  { nom: "beta1-datachain", role: "Chaîne de données : IGN et INSEE vers tiles" },
  { nom: "beta1-assets", role: "Assets tiers : manifeste, téléchargement, conversion" },
  { nom: "beta1-helm", role: "Chart Helm pour héberger un serveur" },
];

export const licences = [
  { objet: "Code", licence: "AGPL-3.0-or-later" },
  { objet: "Documentation", licence: "CC-BY-SA-4.0" },
  { objet: "Contributions", licence: "DCO" },
];

// Une carte par système (une archive par système dans la release). Le dossier de l'archive
// porte le nom de l'exécutable. Les
// binaires n'ont pas de signature reconnue par Windows ni par macOS : la carte dit comment
// passer l'avertissement du premier lancement.
function systemes(depot: string, binaire: string, application: string): Telechargement[] {
  const url = `${depot}/releases/latest`;
  return [
    {
      systeme: "Linux",
      detail: "x86_64, pilote Vulkan",
      archive: "linux-x86_64.tar.gz",
      lancer: `Décompressez l'archive, puis lancez \`${binaire}/${binaire}\`.`,
      url,
    },
    {
      systeme: "Windows",
      detail: "Windows 10 ou 11, x86_64",
      archive: "windows-x86_64.zip",
      lancer: `Extrayez le zip, ouvrez le dossier \`${binaire}\` et lancez \`${binaire}.exe\`. Il n'a pas encore de signature reconnue par Windows : à « Windows a protégé votre ordinateur », cliquez sur « Informations complémentaires », puis sur « Exécuter quand même ».`,
      url,
    },
    {
      systeme: "macOS",
      detail: "Puce Apple (M1 et suivants)",
      archive: "macos-aarch64.zip",
      lancer: `Décompressez le zip, puis ouvrez l'application « ${application} ». Elle n'est pas encore notarisée par Apple : au premier lancement, macOS refuse de l'ouvrir ; dans Réglages Système, Confidentialité et sécurité, cliquez sur « Ouvrir quand même », puis confirmez.`,
      url,
    },
  ];
}

// Page Jouer.
export const telechargements = systemes(CLIENT, "labatailledefrance", "La Bataille de France");

// Page Contribuer : l'éditeur de scénario, après l'appel aux artistes.
export const editeur = {
  titre: "Éditeur de scénario",
  paragraphes: [
    "Posez des soldats, des véhicules, des aéronefs, des navires, des constructions et des dépôts sur la vraie carte de France, en 3D, et l'éditeur écrit le fichier du scénario. C'est avec lui que s'écrit le scénario de la partie officielle, à commencer par la FOB Ouessant.",
    "L'éditeur est dans le jeu : au menu principal, « Éditeur de scénario » choisit le serveur qui donne tout ce qu'on peut poser, avec les modèles 3D (la partie officielle, ou un serveur de votre liste, avec ses mods). Le scénario reste un simple fichier texte (TOML), lisible et modifiable à la main : l'éditeur garde vos commentaires.",
    "On y oriente chaque objet, et les constructions s'accrochent les unes aux autres comme dans le jeu. Les monuments et les dégâts viendront ensuite.",
  ],
};

// Page Contribuer : l'appel aux artistes vient en premier.
export const artistes = {
  titre: "On recherche des artistes 3D et 2D",
  paragraphes: [
    "Le code avance, mais le jeu manque d'images. Nous cherchons des artistes 3D et 2D pour lui donner son visage.",
    "La direction artistique est celle d'un jeu de gestion vu de haut : des modèles détaillés aux textures peintes, jamais de formes à facettes, et des effets (feu, fumée, explosions) en planches animées.",
  ],
  besoins: [
    { titre: "Modèles 3D", texte: "Véhicules et matériels de l'armée française, soldats, zombies, constructions, monuments." },
    { titre: "Animations", texte: "Soldats et zombies : marche, course, tir, chute, travaux." },
    { titre: "Effets", texte: "Flammes, fumée, explosions, braises, en planches animées." },
    { titre: "2D", texte: "Icônes, symboles militaires, interface, illustrations du site." },
  ],
  conditions:
    "Les assets du projet sont publiés sous CC-BY-SA-4.0, et chaque auteur est crédité.",
};

// Dans les textes, `…` marque un nom technique (serveur, Job, chemin), affiché en police mono.
// Page Héberger : l'architecture, dans l'ordre où une requête la traverse.
export const architecture = [
  {
    titre: "Client natif",
    texte:
      "Affiche le monde et envoie les ordres du joueur. Il ne simule rien : tout ce qu'il montre vient du serveur.",
  },
  {
    titre: "Traefik",
    texte:
      "L'ingress du monde : il chiffre (TLS), limite les requêtes et les connexions de chaque adresse, et renvoie vers ce site tout ce qui n'est pas le jeu.",
  },
  {
    titre: "Serveur de jeu",
    texte:
      "Simulation Bevy sans rendu, 20 ticks par seconde, qui fait autorité. Les clients s'y connectent en WebSocket (`/ws`). Un instantané du monde toutes les 5 minutes.",
  },
  {
    titre: "Serveur de données",
    texte:
      "`nginx` sert les tiles et les assets (`/tiles/`, `/assets/`), immuables : le client les garde en cache pour toujours.",
  },
  {
    titre: "Jobs de données",
    texte:
      "`datachain` fabrique les tiles depuis les données de l'IGN et de l'INSEE ; `assets` télécharge et convertit les modèles ; le CronJob `meteo` lit chaque heure la météo réelle de Météo-France. Rien n'est refait si le résultat existe déjà.",
  },
];

export const prerequis = [
  "Un cluster Kubernetes qui applique les NetworkPolicies, avec une classe de stockage `local-path` (celle de k3s ; une autre se règle dans le chart).",
  "Traefik, le seul ingress pris en charge, avec un résolveur de certificats ACME : par défaut `letsencrypt`, dans le namespace `traefik`.",
  "Un nom d'hôte public qui pointe vers le cluster : le client n'accepte que HTTPS.",
  "Pour la France entière : environ 16 Go de mémoire pour le serveur et 700 Go de disque pour les sources. Un département suffit pour essayer.",
  "Pour les marées : les constantes FES2022, à télécharger soi-même avec un compte AVISO+. Sans elles, `datachain.marees=false` laisse la mer à son niveau moyen.",
];

// Commandes affichées telles quelles : installer le chart, suivre le démarrage. La version est celle
// du chart publié (beta1-helm), à suivre ici.
export const commandes = `helm upgrade --install game oci://ghcr.io/labatailledefrance/charts/game --version 0.16.0 \\
  -n labatailledefrance --create-namespace \\
  --set host=jeu.example.org --set 'datachain.zones={D029,FRANCE}' --set datachain.marees=false \\
  --set server.image.digest=sha256:… --set donnees.image.digest=sha256:… \\
  --set datachain.image.digest=sha256:… --set assets.image.digest=sha256:… \\
  --set filtrage.image.digest=sha256:…

kubectl -n labatailledefrance get pods -w   # le jeu ouvre une fois les tiles produites`;
