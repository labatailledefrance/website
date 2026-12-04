import { Texte } from "./Texte";

// Cartes de téléchargement, une par système : le jeu (page Jouer), l'éditeur de scénario
// (page Contribuer). Le bouton mène à la dernière release sur GitHub, où la carte dit quelle
// archive prendre et comment la lancer. Sans `url`, la carte est grisée.

export type Telechargement = {
  systeme: string;
  detail: string;
  // Fin du nom de l'archive dans la release (le début porte la version).
  archive: string;
  // Lancement, entre `…` les chemins (voir Texte).
  lancer: string;
  url?: string;
};

export function Telechargements({ liste, quoi }: { liste: Telechargement[]; quoi: string }) {
  return (
    <ul className="cartes systemes">
      {liste.map((t) => (
        <li key={t.systeme} className={t.url ? "cadre" : "cadre grise"}>
          <h3>{t.systeme}</h3>
          <p>{t.detail}</p>
          {t.url ? (
            <a className="bouton" href={t.url}>
              Télécharger
              <span className="lecteur">
                {" "}
                {quoi} pour {t.systeme}, sur GitHub
              </span>
            </a>
          ) : (
            <button type="button" className="bouton" disabled>
              Bientôt
              <span className="lecteur">
                {" "}
                : {quoi} pour {t.systeme} pas encore disponible
              </span>
            </button>
          )}
          <p className="note archive">
            Prenez l'archive <code>…-{t.archive}</code>.
          </p>
          <p className="note">
            <Texte texte={t.lancer} />
          </p>
        </li>
      ))}
    </ul>
  );
}
