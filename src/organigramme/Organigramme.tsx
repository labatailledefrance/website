import { useEffect, useMemo, useState } from "react";
import { racine, type Unite } from "./donnees";
import { Symbole } from "./Symbole";

interface Entree {
  unite: Unite;
  parent?: Unite;
}

function indexer(unite: Unite, parent: Unite | undefined, index: Map<string, Entree>) {
  if (index.has(unite.id)) throw new Error(`identifiant en double dans l'organigramme : ${unite.id}`);
  index.set(unite.id, { unite, parent });
  for (const enfant of unite.enfants ?? []) indexer(enfant, unite, index);
}

const INDEX = new Map<string, Entree>();
indexer(racine, undefined, INDEX);

function chemin(id: string): Unite[] {
  const resultat: Unite[] = [];
  let entree = INDEX.get(id);
  while (entree) {
    resultat.unshift(entree.unite);
    entree = entree.parent ? INDEX.get(entree.parent.id) : undefined;
  }
  return resultat;
}

function idDepuisAncre(): string {
  const id = decodeURIComponent(window.location.hash.slice(1));
  return INDEX.has(id) ? id : racine.id;
}

function compterSubordonnes(unite: Unite): number {
  return (unite.enfants ?? []).reduce((n, e) => n + 1 + compterSubordonnes(e), 0);
}

export function Organigramme() {
  const [selection, setSelection] = useState(idDepuisAncre);
  const [ouverts, setOuverts] = useState(() => new Set(chemin(idDepuisAncre()).map((u) => u.id)));

  useEffect(() => {
    const suivre = () => {
      const id = idDepuisAncre();
      setSelection(id);
      setOuverts((avant) => new Set([...avant, ...chemin(id).map((u) => u.id)]));
    };
    window.addEventListener("hashchange", suivre);
    return () => window.removeEventListener("hashchange", suivre);
  }, []);

  const unite = INDEX.get(selection)!.unite;
  const fil = useMemo(() => chemin(selection), [selection]);

  useEffect(() => {
    document.title = `${unite.sigle ?? unite.nom} — Organigramme — La Bataille de France`;
  }, [unite]);

  const basculer = (id: string) =>
    setOuverts((avant) => {
      const apres = new Set(avant);
      if (apres.has(id)) apres.delete(id);
      else apres.add(id);
      return apres;
    });

  return (
    <div className="organigramme">
      <nav className="arbre cadre" aria-label="Arborescence des forces armées">
        <Branche unite={racine} selection={selection} ouverts={ouverts} basculer={basculer} />
      </nav>

      <article className="fiche">
        <ol className="fil">
          {fil.map((u) => (
            <li key={u.id}>
              {u.id === selection ? <span>{u.sigle ?? u.nom}</span> : <a href={`#${u.id}`}>{u.sigle ?? u.nom}</a>}
            </li>
          ))}
        </ol>

        <header className="fiche-entete cadre">
          <Symbole sidc={unite.sidc} taille={60} className="grand" />
          <div>
            {unite.sigle && <p className="fiche-sigle">{unite.sigle}</p>}
            <h1>{unite.nom}</h1>
            {unite.garnison && <p className="garnison">⌖ {unite.garnison}</p>}
          </div>
        </header>

        <div className="fiche-corps">
          <p>{unite.texte}</p>
          {unite.points && (
            <ul className="points">
              {unite.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
          {unite.aVerifier && (
            <p className="a-verifier">
              <span className="etiquette">À vérifier</span> {unite.aVerifier}
            </p>
          )}
        </div>

        {unite.enfants && (
          <section className="subordonnes">
            <h2>Unités subordonnées</h2>
            <ul>
              {unite.enfants.map((e) => {
                const n = compterSubordonnes(e);
                return (
                  <li key={e.id}>
                    <a className="carte-unite cadre" href={`#${e.id}`}>
                      <Symbole sidc={e.sidc} taille={34} />
                      <span>
                        <span className="carte-sigle">{e.sigle ?? e.nom}</span>
                        <span className="carte-nom">{e.nom}</span>
                        {e.garnison && <span className="carte-garnison">{e.garnison}</span>}
                        {n > 0 && <span className="carte-garnison">{n} unités subordonnées</span>}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <Legende />
      </article>
    </div>
  );
}

interface BrancheProps {
  unite: Unite;
  selection: string;
  ouverts: Set<string>;
  basculer: (id: string) => void;
}

function Branche({ unite, selection, ouverts, basculer }: BrancheProps) {
  const ouvert = ouverts.has(unite.id);
  const aEnfants = (unite.enfants?.length ?? 0) > 0;
  return (
    <ul role={unite.id === racine.id ? "tree" : "group"}>
      <li role="treeitem" aria-expanded={aEnfants ? ouvert : undefined} aria-selected={unite.id === selection}>
        <div className={`noeud ${unite.id === selection ? "actif" : ""}`}>
          {aEnfants ? (
            <button
              type="button"
              className="bascule"
              onClick={() => basculer(unite.id)}
              aria-label={ouvert ? `Replier ${unite.nom}` : `Déplier ${unite.nom}`}
            >
              {ouvert ? "−" : "+"}
            </button>
          ) : (
            <span className="bascule" />
          )}
          <a href={`#${unite.id}`} title={unite.nom}>
            <Symbole sidc={unite.sidc} taille={24} />
            <span>{unite.sigle ?? unite.nom}</span>
          </a>
        </div>
        {aEnfants &&
          ouvert &&
          unite.enfants!.map((e) => (
            <Branche key={e.id} unite={e} selection={selection} ouverts={ouverts} basculer={basculer} />
          ))}
      </li>
    </ul>
  );
}

const ECHELONS_LEGENDE = [
  ["•••", "section"],
  ["I", "compagnie, escadron"],
  ["II", "bataillon"],
  ["III", "régiment"],
  ["X", "brigade"],
  ["XX", "division"],
  ["XXX", "corps d'armée"],
  ["XXXX", "armée"],
  ["++", "commandement"],
];

function Legende() {
  return (
    <details className="legende-otan cadre">
      <summary>Lire les symboles OTAN</summary>
      <p>
        Les symboles suivent la norme OTAN APP-6 : le <strong>cadre</strong> dit à qui appartient l'unité (rectangle bleu
        : force amie au sol ; demi-cercle : aéronef ; cercle : navire), l'<strong>icône</strong> dit ce qu'elle fait, et
        le signe au-dessus dit sa taille. Une hampe sous le cadre marque un état-major.
      </p>
      <dl>
        {ECHELONS_LEGENDE.map(([signe, nom]) => (
          <div key={nom}>
            <dt>{signe}</dt>
            <dd>{nom}</dd>
          </div>
        ))}
      </dl>
      <p>
        Icônes courantes : croix = infanterie ; ovale = blindés ; diagonale = cavalerie de reconnaissance ; point =
        artillerie ; « E » en créneaux = génie ; éclair = transmissions ; roue = transport ; clé = maintenance.
        Un régiment français a la taille d'un bataillon des autres armées de l'OTAN.
      </p>
    </details>
  );
}
