import { monter } from "../Cadre";
import { telechargements } from "../contenu";

monter(
  "jouer",
  <section>
    <h2>Jouer maintenant</h2>
    <p className="texte">
      Téléchargez le jeu pour votre système. Pas de compte à créer : lancez-le, vous rejoignez la partie en cours.
    </p>
    <ul className="cartes systemes">
      {telechargements.map((t) => (
        <li key={t.systeme} className={t.url ? "cadre" : "cadre grise"}>
          <h3>{t.systeme}</h3>
          <p>{t.detail}</p>
          {t.url ? (
            <a className="bouton" href={t.url}>
              Télécharger<span className="lecteur"> pour {t.systeme}, sur GitHub</span>
            </a>
          ) : (
            <button type="button" className="bouton" disabled>
              Bientôt<span className="lecteur"> : {t.systeme} pas encore disponible</span>
            </button>
          )}
        </li>
      ))}
    </ul>
    <p className="texte note">
      Décompressez l'archive, puis lancez <code>labatailledefrance/labatailledefrance</code>. Une nouvelle version se
      décompresse par-dessus l'ancienne et garde le cache.
    </p>
  </section>,
);
