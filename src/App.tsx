import { DISCORD, accroche, boucle, caracteristiques, chaines, scenario } from "./contenu";
import { Icone } from "./Icone";
import { Partie } from "./Partie";
import { Video } from "./Video";

export function App() {
  return (
    <>
      <section className="accroche">
        <div>
          <p className="surtitre">France, {accroche.date}</p>
          <h1>{accroche.titre}</h1>
          <p className="slogan">{accroche.slogan}</p>
          <p>{accroche.resume}</p>
          <div className="actions">
            <a className="bouton" href="/jouer/">
              Jouer maintenant
            </a>
            <a className="bouton secondaire" href={DISCORD}>
              <Icone nom="discord" />
              Rejoindre le Discord
            </a>
          </div>
        </div>
        <Video />
        <a className="defiler" href="#scenario">
          En savoir plus
          <span aria-hidden="true">▼</span>
        </a>
      </section>

      <Partie />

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
          La Bataille de France est un jeu de gestion massivement multijoueur.
          <br />
          Les joueurs ont tous le contrôle de l'ensemble des forces armées françaises.
          <br />
          Tout est en temps réel. La guerre durera sûrement plusieurs mois, et elle ne s'arrête pas quand vous fermez le
          jeu&nbsp;!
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
    </>
  );
}
