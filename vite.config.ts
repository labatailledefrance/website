import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Domaine propre (labatailledefrance.fr) : le site est servi à la racine.
// Deux pages : l'accueil et l'organigramme (servi sous /organigramme/).
// Chemins relatifs au dossier du projet, d'où se lance le build.
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: {
    // milsymbol embarque toutes ses normes (≈ 900 ko, 210 ko compressés) sans sous-module importable seul ;
    // il ne charge que sur la page de l'organigramme.
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      input: {
        accueil: "index.html",
        organigramme: "organigramme/index.html",
      },
    },
  },
});
