import { monter } from "../Cadre";
import "./arsenal.css";
import { ancre, categories, intro, nombre, type Element } from "./donnees";

// Une carte par élément ; sans texte, elle le signale (« À écrire »).
function Carte({ element }: { element: Element }) {
  return (
    <li id={ancre(element.nom)} className="cadre">
      <h4>{element.nom}</h4>
      {element.texte ? <p>{element.texte}</p> : <p className="a-ecrire">À écrire</p>}
    </li>
  );
}

monter(
  "arsenal",
  <>
    <section className="tete">
      <h1>Arsenal</h1>
      {intro && <p className="texte">{intro}</p>}
      <nav aria-label="Catégories de l'arsenal">
        <ul className="sommaire">
          {categories.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`}>
                {c.titre} <span className="compte">{nombre(c)}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>

    {categories.map((c) => (
      <section key={c.id} id={c.id}>
        <h2>{c.titre}</h2>
        {c.intro && <p className="texte">{c.intro}</p>}
        {c.groupes.map((g, i) => (
          <div key={g.titre ?? i} className="groupe">
            {g.titre && <h3>{g.titre}</h3>}
            <ul className="cartes">
              {g.elements.map((e) => (
                <Carte key={e.nom} element={e} />
              ))}
            </ul>
          </div>
        ))}
      </section>
    ))}
  </>,
  "page-arsenal",
);
