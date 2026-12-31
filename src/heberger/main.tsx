import { monter } from "../Cadre";
import { HELM, architecture, commandes, prerequis } from "../contenu";
import { Texte } from "../Texte";

monter(
  "heberger",
  <>
    <section>
      <h2>Héberger mon serveur</h2>
      <p className="texte">
        La partie officielle tourne sur un serveur unique. Le jeu étant libre, chacun peut héberger son propre monde,
        avec ses propres mods, sur un cluster Kubernetes : tout s'installe avec un seul chart Helm, <code>game</code>.
      </p>
    </section>

    <section id="architecture">
      <h2>Architecture</h2>
      <ol className="chaines">
        {architecture.map((a, i) => (
          <li key={a.titre} className="cadre">
            <span className="numero">{i + 1}</span>
            <div>
              <h3>{a.titre}</h3>
              <p>
                <Texte texte={a.texte} />
              </p>
            </div>
          </li>
        ))}
      </ol>
      <p className="texte note">
        Volumes gardés à la désinstallation, images épinglées par digest et signées, réseau fermé par des
        NetworkPolicies : seuls les Jobs de données sortent du cluster. Une mise à jour du serveur garde la partie en
        cours, sauf si elle change le contenu du jeu ou la forme de ses sauvegardes.
      </p>
    </section>

    <section id="installer">
      <h2>Installer</h2>
      <ul className="texte">
        {prerequis.map((p) => (
          <li key={p}>
            <Texte texte={p} />
          </li>
        ))}
      </ul>
      <pre className="cadre commandes">
        <code>{commandes}</code>
      </pre>
      <p className="texte">
        Pour y jouer : dans le menu principal du jeu, « Serveur personnalisé », puis ajouter l'adresse du serveur.
      </p>
      <p className="texte note">
        Les digests des images, leur vérification par cosign et les options du chart (mods, scénario, zones, joueurs au
        plus, limites) sont dans le <a href={`${HELM}#installer`}>README de <code>beta1-helm</code>
          <span className="lecteur"> (GitHub)</span>
        </a>.
      </p>
    </section>
  </>,
);
