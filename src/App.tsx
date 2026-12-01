import { Carte } from "./Carte";
import {
  CLIENT,
  DOCUMENTATION,
  ORGANISATION,
  accroche,
  boucle,
  caracteristiques,
  chaines,
  depots,
  licences,
  noticeIa,
  scenario,
} from "./contenu";

const SECTIONS = [
  { id: "scenario", titre: "Scénario" },
  { id: "jeu", titre: "Le jeu" },
  { id: "logistique", titre: "Logistique" },
  { id: "projet", titre: "Le projet" },
];

export function App() {
  return (
    <>
      <header className="bandeau">
        <a className="marque" href="#haut">
          LBDF
        </a>
        <nav>
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.titre}
            </a>
          ))}
          <a href="/organigramme/">Organigramme</a>
        </nav>
      </header>

      <main id="haut">
        <section className="accroche">
          <div>
            <p className="surtitre">France, {accroche.date}</p>
            <h1>{accroche.titre}</h1>
            <p className="slogan">{accroche.slogan}</p>
            <p>{accroche.resume}</p>
            <div className="actions">
              <a className="bouton" href={`${CLIENT}/releases/latest`}>
                Télécharger pour Linux
              </a>
              <a className="bouton" href={ORGANISATION}>
                Code source
              </a>
            </div>
            <p className="note">
              Linux x86_64, pilote Vulkan. Archive signée et attestée :{" "}
              <a href={`${CLIENT}#installer`}>la vérifier avant de lancer</a>.
            </p>
          </div>
          <Carte />
        </section>

        <section id="scenario">
          <h2>Scénario</h2>
          <div className="texte">
            {scenario.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section id="jeu">
          <h2>Le jeu</h2>
          <p>
            La Bataille de France est une application native pour Linux, gratuite et open source.<br/>
            Les joueurs ont tous le contrôle de l'ensemble des forces armées françaises. <br/>
            Tout est en temps réel. La guerre durera sûrement plusieurs mois!
          </p>
          <ul className="cartes">
            {caracteristiques.map((c) => (
              <li key={c.titre} className="cadre">
                <h3>{c.titre}</h3>
                <p>{c.texte}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="logistique">
          <h2>Quatre chaînes logistiques</h2>
          <p className="texte">
            Le cœur du jeu est la logistique entre l'arrière et le front. Les quatre chaînes doivent tenir en même temps.
          </p>
          <ol className="chaines">
            {chaines.map((c, i) => (
              <li key={c.titre} className="cadre">
                <span className="numero">{i + 1}</span>
                <div>
                  <h3>{c.titre}</h3>
                  <p>{c.texte}</p>
                </div>
              </li>
            ))}
          </ol>
          <blockquote>{boucle}</blockquote>
        </section>

        <section id="projet">
          <h2>Le projet, et à propos de l'IA...</h2>
          {noticeIa.paragraphes.map((paragraphe, i) => (
            <p className="texte" key={i}>
              {i === 0 && <span className="etiquette">{noticeIa.etiquette}</span>} {paragraphe}
            </p>
          ))}
          <p className="texte">
            Tout est sur GitHub, à commencer par la{" "}
            <a href={DOCUMENTATION}>documentation de conception</a>.
          </p>
          <table className="depots">
            <tbody>
              {depots.map((d) => (
                <tr key={d.nom}>
                  <td>
                    <a href={`${ORGANISATION}/${d.nom}`}>{d.nom}</a>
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
                <dd>{l.licence}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer>
        <p>
          La Bataille de France — jeu libre. Données géographiques : IGN (Licence Ouverte Etalab), © contributeurs
          OpenStreetMap (ODbL).
        </p>
      </footer>
    </>
  );
}
