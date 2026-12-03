# Site de La Bataille de France

Site vitrine du jeu, publié sur GitHub Pages à la racine du domaine `labatailledefrance.fr` (fichier `public/CNAME`).

## Pile

- Vite + React + TypeScript, rendu en statique : `npm run build` produit `dist/`, à servir tel quel.
- Polices : celles du système pour le texte ; [Jersey 10](https://fonts.google.com/specimen/Jersey+10), pixel, pour les titres (OFL-1.1), chargée depuis Google Fonts, pas hébergée par le projet (choix assumé : Google voit l'adresse IP des visiteurs).
- Code sous AGPL-3.0-or-later (`LICENSE`).
- Dépendances en versions exactes (`.npmrc` : `save-exact`), scripts d'installation désactivés (`ignore-scripts`).

## Travailler

```sh
npm ci
npm run dev      # http://localhost:5173
npm run build    # vérification des types + build dans dist/
```

Les textes sont dans `src/contenu.ts`, tirés de la documentation ; la carte en pixels dans `src/Carte.tsx`.

## Pages

Une page par dossier, chacune avec son `index.html` (entrées listées dans `vite.config.ts`) et son code dans `src/<page>/main.tsx` :

| Page | Contenu |
|---|---|
| `/` | Accueil : accroche, scénario, le jeu, logistique (`src/App.tsx`) |
| `/arsenal/` | Une carte par unité, lieu, construction et ressource, dans l'ordre de la documentation ; textes dans `src/arsenal/donnees.ts` (champ `texte`, « À écrire » tant qu'il est vide), ancre tirée du nom (`/arsenal/#caesar`) |
| `/jouer/` | Téléchargements par système, grisés tant qu'ils n'existent pas (`telechargements`) |
| `/contribuer/` | Appel aux artistes 3D et 2D, le projet et l'IA, dépôts et licences |
| `/heberger/` | Architecture du jeu et installation du chart `game` |
| `/organigramme/` | Voir plus bas |

`src/Cadre.tsx` monte chaque page avec le bandeau (`PAGES`) et la barre du bas, qui liste les plateformes tierces (`plateformes` ; icône SVG en ligne dans `src/Icone.tsx`). Ajouter une plateforme : une ligne dans `plateformes`, son tracé dans `ICONES`.

## Organigramme

Page `/organigramme/` (`organigramme/index.html`, code dans `src/organigramme/`) : les forces armées de la 6e République en 2030, en symboles OTAN (APP-6) : l'armée de 2026 réorganisée selon les décisions de G-06 (documentation, `OPEN-PROBLEMS.md`) ; tous les commandements siègent à Saint-Martin, les brigades à La Réunion et en Guyane. L'arbre s'arrête à la brigade : régiments, escadres et bâtiments sont listés dans la fiche de leur brigade. Une fiche par formation, adressable par ancre (`/organigramme/#11bp`).

- Données dans `src/organigramme/donnees.ts` : une `Unite` par formation (identifiant unique, nom, sigle, code SIDC, garnison, texte, points, `aVerifier`, enfants). Ce qui n'est pas sûr va dans `aVerifier`, affiché sur la fiche.
- Symboles dessinés par [milsymbol](https://github.com/spatialillusions/milsymbol) (MIT) à partir des codes SIDC lettres de MIL-STD-2525C ; aides `terre`, `fs`, `mer`, `sousMarin`, `air` dans `src/organigramme/symboles.ts`. La liste des codes : `node_modules/milsymbol/src/lettersidc/sidc/`.

## Publication

Le workflow `ci` (build, sécurité, CodeQL, DCO, communs à l'organisation) construit le site à chaque PR et le publie sur GitHub Pages à chaque fusion dans `main`. Actions épinglées par SHA.

DNS du domaine racine : enregistrements `A` vers 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (et `AAAA` vers 2606:50c0:8000::153 à 8003::153).
