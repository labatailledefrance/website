# Site de La Bataille de France

Site vitrine de [La Bataille de France](https://labatailledefrance.fr), jeu open source de reconquête de la France face aux zombies. Il présente le jeu, son arsenal et l'organigramme des forces, propose le téléchargement du client et explique comment contribuer ou héberger un serveur. Site statique (Vite, React, TypeScript), publié sur GitHub Pages au domaine `labatailledefrance.fr`.

## Structure

```
index.html                  entrée HTML de l'accueil
arsenal/, organigramme/,
jouer/, contribuer/,
heberger/                   entrée HTML (index.html) de chaque autre page : /arsenal/, /organigramme/…
src/
  main.tsx, App.tsx         page d'accueil
  Cadre.tsx                 mise en page commune : bandeau, contenu, barre du bas
  contenu.ts                textes du site et liens (à modifier ici, pas dans les composants)
  Partie.tsx                chiffres de la partie en cours, lus sur le serveur officiel (`GET /etat`)
  Video.tsx                 vidéo de l'accueil (YouTube, youtube-nocookie.com)
  Icone.tsx, Texte.tsx      icônes SVG, mise en forme des textes
  styles.css                styles communs
  arsenal/                  une carte par unité, lieu, construction et ressource (textes dans donnees.ts)
  organigramme/             forces armées en symboles OTAN, dessinés par milsymbol (données dans donnees.ts)
  jouer/, contribuer/,
  heberger/                 code des autres pages (main.tsx)
public/                     fichiers copiés tels quels (CNAME, favicon)
vite.config.ts              liste des pages à construire
.npmrc                      versions exactes, scripts d'installation désactivés
.github/workflows/ci.yml    build, audit, publication sur GitHub Pages
```

## Utilisation

Après `npm ci` :

| Commande | Rôle |
|---|---|
| `npm run dev` | serveur de développement (Vite), sur http://localhost:5173 |
| `npm run build` | vérification des types (`tsc --noEmit`), puis build du site statique dans `dist/` |
| `npm run preview` | sert le contenu de `dist/` en local, pour vérifier le build |

Ajouter une page : un dossier avec son `index.html`, son code dans `src/<page>/main.tsx`, une entrée dans `vite.config.ts` et, pour le bandeau, son identifiant dans `IdPage` et `PAGES` (`src/contenu.ts`).

## Compilation

Prérequis : Node.js 22 (la version de la CI ; aucune n'est imposée ailleurs) et npm.

```sh
npm ci           # dépendances exactes de package-lock.json
npm run build    # site statique dans dist/, à servir tel quel
```

La CI ([ci.yml](.github/workflows/ci.yml)) lance à chaque PR `npm ci`, `npm audit --audit-level=high` et `npm run build`, avec les vérifications communes à l'organisation (sécurité, CodeQL, DCO). Après fusion dans `main`, elle publie `dist/` sur GitHub Pages.

## Licence

[AGPL-3.0-or-later](LICENSE). Contribuer : [CONTRIBUTING.md](https://github.com/labatailledefrance/.github/blob/main/CONTRIBUTING.md).
