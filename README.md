# Site de La Bataille de France

Site vitrine du jeu, publié sur GitHub Pages à la racine du domaine `labatailledefrance.fr` (fichier `public/CNAME`).

## Pile

- Vite + React + TypeScript, rendu en statique : `npm run build` produit `dist/`, à servir tel quel.
- Police pixel : [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans) (OFL-1.1), chargée depuis Google Fonts, pas hébergée par le projet (choix assumé : Google voit l'adresse IP des visiteurs).
- Code sous AGPL-3.0-or-later (`LICENSE`).
- Dépendances en versions exactes (`.npmrc` : `save-exact`), scripts d'installation désactivés (`ignore-scripts`).

## Travailler

```sh
npm ci
npm run dev      # http://localhost:5173
npm run build    # vérification des types + build dans dist/
```

Les textes sont dans `src/contenu.ts`, tirés de la documentation ; la carte en pixels dans `src/Carte.tsx`.

## Publication

Le workflow `ci` (build, sécurité, CodeQL, DCO, communs à l'organisation) construit le site à chaque PR et le publie sur GitHub Pages à chaque fusion dans `main`. Actions épinglées par SHA.

DNS du domaine racine : enregistrements `A` vers 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (et `AAAA` vers 2606:50c0:8000::153 à 8003::153).
