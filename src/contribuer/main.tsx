import { monter } from "../Cadre";
import { DOCUMENTATION, ORGANISATION, artistes, depots, licences, noticeIa } from "../contenu";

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
        </a>.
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
