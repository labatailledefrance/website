// Mise en page commune à toutes les pages : bandeau, contenu, barre du bas.

import { StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { PAGES, plateformes, type IdPage } from "./contenu";
import { Icone } from "./Icone";
import "./styles.css";

function Bandeau({ page }: { page: IdPage }) {
  return (
    <header className="bandeau">
      <a className="evitement" href="#contenu">
        Aller au contenu
      </a>
      <a className="marque" href="/">
        LBDF
      </a>
      <nav aria-label="Pages du site">
        {PAGES.map((p) => (
          <a key={p.id} href={p.href} aria-current={p.id === page ? "page" : undefined}>
            {p.titre}
          </a>
        ))}
        <a className="bouton petit" href="/jouer/" aria-current={page === "jouer" ? "page" : undefined}>
          Jouer
        </a>
      </nav>
    </header>
  );
}

// Barre du bas : une entrée par plateforme tierce (contenu.ts, `plateformes`).
function PiedDePage() {
  return (
    <footer>
      <ul className="plateformes" aria-label="Le projet ailleurs">
        {plateformes.map((p) => (
          <li key={p.nom}>
            <a href={p.url}>
              <Icone nom={p.icone} />
              {p.nom}
            </a>
          </li>
        ))}
      </ul>
      <p>
        La Bataille de France — jeu libre. Données géographiques : IGN (Licence Ouverte Etalab), © contributeurs
        OpenStreetMap (ODbL).
      </p>
    </footer>
  );
}

// Monte une page dans #racine : `page` marque son lien dans le bandeau.
export function monter(page: IdPage, contenu: ReactNode, classe?: string) {
  const racine = document.getElementById("racine");
  if (!racine) throw new Error("élément #racine introuvable");
  createRoot(racine).render(
    <StrictMode>
      <Bandeau page={page} />
      <main id="contenu" tabIndex={-1} className={classe}>
        {contenu}
      </main>
      <PiedDePage />
    </StrictMode>,
  );
}
