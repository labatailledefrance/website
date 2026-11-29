import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../styles.css";
import "./organigramme.css";
import { Organigramme } from "./Organigramme";

const racine = document.getElementById("racine");
if (!racine) throw new Error("élément #racine introuvable");

createRoot(racine).render(
  <StrictMode>
    <header className="bandeau">
      <a className="marque" href="/">
        LBDF
      </a>
      <nav>
        <a href="/">Le jeu</a>
        <a href="/organigramme/" aria-current="page">
          Organigramme
        </a>
      </nav>
    </header>
    <main className="page-organigramme">
      <p className="surtitre">Forces armées de la 6e République — 2030</p>
      <p className="texte intro">
        L'armée qui part reprendre la métropole, en symboles OTAN, jusqu'à la brigade. Elle est issue de l'armée de
        2026, réorganisée en dix ans de planification. Tous les commandements siègent à Saint-Martin ; les brigades sont
        stationnées à La Réunion et en Guyane, mais au début de la partie toute la force d'invasion est au large de la
        Normandie. Cliquez sur une unité pour sa fiche ; l'adresse de la page pointe sur
        l'unité affichée.
      </p>
      <Organigramme />
    </main>
  </StrictMode>,
);
