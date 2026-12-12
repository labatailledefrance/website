import { monter } from "../Cadre";
import { CLIENT, telechargements } from "../contenu";
import { Telechargements } from "../Telechargements";

monter(
  "jouer",
  <section>
    <h2>Jouer maintenant</h2>
    <p className="texte">
      Téléchargez le jeu pour votre système. Pas de compte à créer : lancez-le, puis «&nbsp;Jouer&nbsp;» rejoint la partie en cours.
    </p>
    <Telechargements liste={telechargements} quoi="le jeu" />
    <p className="texte note">
      Une nouvelle version se décompresse par-dessus l'ancienne et garde le cache ; sous macOS, elle remplace
      l'application, le cache étant ailleurs. La vérification de l'archive (signature, provenance) est dans le{" "}
      <a href={`${CLIENT}#jouer`}>
        README<span className="lecteur"> du jeu (GitHub)</span>
      </a>
      .
    </p>
    <p className="texte note">
      Envie de placer vos propres troupes ? L'<a href="/contribuer/#editeur">éditeur de scénario</a> est dans le jeu,
      au menu principal.
    </p>
  </section>,
);
