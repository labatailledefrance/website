import { monter } from "../Cadre";
import { CLIENT, DISCORD, DOCUMENTATION, ORGANISATION, artistes, depots, editeur, licences, noticeIa } from "../contenu";
import { Texte } from "../Texte";

monter(
  "contribuer",
  <>
    <section id="artistes">
      <h2>{artistes.titre}</h2>
      <div className="texte">
        {artistes.paragraphes.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <ul className="cartes">
        {artistes.besoins.map((b) => (
          <li key={b.titre} className="cadre">
            <h3>{b.titre}</h3>
            <p>{b.texte}</p>
          </li>
        ))}
      </ul>
      <p className="texte appel">
        {artistes.conditions} La liste de ce qui manque est dans la{" "}
        <a href={`${DOCUMENTATION}/blob/main/game-elements/assets/ASSETS.md`}>
          liste des assets<span className="lecteur"> (GitHub)</span>
        </a> ; pour proposer votre
        aide, <a href={`${DOCUMENTATION}/issues/new/choose`}>
          ouvrez une issue<span className="lecteur"> sur GitHub</span>
        </a>{" "}
        ou venez en parler sur le <a href={DISCORD}>Discord</a>.
      </p>
    </section>

    <section id="editeur">
      <h2>{editeur.titre}</h2>
      <div className="texte">
        {editeur.paragraphes.map((p) => (
          <p key={p}>
            <Texte texte={p} />
          </p>
        ))}
      </div>
      <p className="texte note">
        Pour l'essayer, <a href="/jouer/">téléchargez le jeu</a>, puis choisissez «&nbsp;Éditeur de scénario&nbsp;» dans le menu
        principal : après le choix du serveur, l'éditeur demande le scénario à ouvrir ; Annuler en commence un nouveau.
        En ligne de commande, on peut aussi lui donner le fichier : <code>labatailledefrance --editeur
        mon-scenario.toml</code> (un fichier qui n'existe pas encore part d'un scénario vide). Le mode d'emploi est
        dans le{" "}
        <a href={`${CLIENT}#éditeur-de-scénario`}>
          README<span className="lecteur"> du jeu (GitHub)</span>
        </a>
        .
      </p>
    </section>

    <section id="ia">
      <h2>Le projet, et à propos de l'IA...</h2>
      {noticeIa.paragraphes.map((paragraphe, i) => (
        <p className="texte" key={i}>
          {i === 0 && <span className="etiquette">{noticeIa.etiquette}</span>} {paragraphe}
        </p>
      ))}
    </section>

    <section id="code">
      <h2>Le code</h2>
      <p className="texte">
        Tout est sur GitHub, à commencer par la <a href={DOCUMENTATION}>
          documentation de conception<span className="lecteur"> (GitHub)</span>
        </a>. Les
        contributions passent par des pull requests, signées selon le{" "}
        <a href={`${ORGANISATION}/.github/blob/main/CONTRIBUTING.md`}>guide de contribution<span className="lecteur"> (GitHub)</span>
        </a>.
      </p>
      <table className="depots">
        <tbody>
          {depots.map((d) => (
            <tr key={d.nom}>
              <td>
                <a href={`${ORGANISATION}/${d.nom}`}>
                  <code>{d.nom}</code>
                </a>
              </td>
              <td>{d.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <dl className="licences">
        {licences.map((l) => (
          <div key={l.objet}>
            <dt>{l.objet}</dt>
            <dd>
              <code>{l.licence}</code>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  </>,
);
