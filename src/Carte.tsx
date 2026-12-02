// Carte de France en pixels : le territoire zombifié, la tête de pont et les convois.

// Généré depuis les carreaux INSEE Filosofi 2021 de 1 km (EPSG 3035) : un pixel = 30 km,
// terre si au moins 12 % des carreaux sont habités. Corse comprise.
const GRILLE = [
  ".................###................",
  ".................####...............",
  ".................#####..............",
  "................#######.............",
  "........##...############...........",
  "........##################..........",
  ".#####...####################.......",
  ".#############################......",
  ".################################...",
  ".###############################....",
  "...#############################....",
  "....###########################.....",
  ".....##########################.....",
  "......#########################.....",
  "......#########################.....",
  ".......######################.......",
  ".......#####################........",
  ".......####################.........",
  "........#####################.......",
  "........#####################.......",
  "........#####################.......",
  "........#####################.......",
  ".......#####################........",
  ".......####################.........",
  ".......######################.......",
  "......######################........",
  ".....#########################......",
  ".....##########################.....",
  "......########################......",
  ".........##########.....#####.......",
  "..............####........#.........",
  "...............###.................#",
  ".................................###",
  ".................................###",
  ".................................###",
  ".................................###",
  "..................................#.",
];

type Repere = { x: number; y: number; classe: string; nom: string };

const REPERES: Repere[] = [
  { x: 1, y: 7, classe: "objectif", nom: "Brest" },
  { x: 11, y: 5, classe: "debarquement", nom: "Normandie" },
  { x: 1, y: 10, classe: "convoi", nom: "Convoi de colons" },
];

export function Carte() {
  const largeur = GRILLE[0].length;
  const hauteur = GRILLE.length;
  return (
    <figure className="carte">
      <svg
        viewBox={`-1 -1 ${largeur + 2} ${hauteur + 2}`}
        shapeRendering="crispEdges"
        role="img"
        aria-label="Carte de la métropole, entièrement zombifiée : débarquement en Normandie, objectif Brest, colons au large de la Bretagne"
      >
        {GRILLE.flatMap((ligne, y) =>
          [...ligne].map((c, x) =>
            c === "#" ? (
              <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} className={`terre t${(x * 7 + y * 13) % 3}`} />
            ) : null,
          ),
        )}
        {REPERES.map((r) => (
          <rect key={r.nom} x={r.x} y={r.y} width={1} height={1} className={`repere ${r.classe}`}>
            <title>{r.nom}</title>
          </rect>
        ))}
      </svg>
      <figcaption aria-hidden="true">
        <span className="legende zone">Zone zombifiée</span>
        <span className="legende debarquement">Débarquement</span>
        <span className="legende objectif">Brest</span>
        <span className="legende convoi">Colons au large</span>
      </figcaption>
    </figure>
  );
}
