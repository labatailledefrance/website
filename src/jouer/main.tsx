import { monter } from "../Cadre";
import { telechargements } from "../contenu";
import { Telechargements } from "../Telechargements";

monter(
  "jouer",
  <section>
    <h2>Jouer maintenant</h2>
    <p className="texte">
      Téléchargez le jeu pour votre système. Pas de compte à créer : lancez-le, vous rejoignez la partie en cours.
    </p>
    <Telechargements liste={telechargements} quoi="le jeu" />
    <p className="texte note">
      Décompressez l'archive, puis lancez <code>labatailledefrance/labatailledefrance</code>. Une nouvelle version se
      décompresse par-dessus l'ancienne et garde le cache.
    </p>
    <p className="texte note">
      Envie de placer vos propres troupes ? L'<a href="/contribuer/#editeur">éditeur de scénario</a> se télécharge
      aussi.
    </p>
  </section>,
);
