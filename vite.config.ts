import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Domaine propre (labatailledefrance.fr) : le site est servi à la racine.
export default defineConfig({
  plugins: [react()],
  base: "/",
});
