// Cartes de téléchargement, une par système : le jeu (page Jouer), l'éditeur de scénario
// (page Contribuer). Sans `url`, la carte est grisée.

export type Telechargement = { systeme: string; detail: string; url?: string };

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
        </li>
      ))}
    </ul>
  );
}
