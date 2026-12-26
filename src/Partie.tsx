import { useEffect, useState } from "react";
import { ETAT, partie as textes } from "./contenu";

// Où en est la partie officielle, d'après `GET /etat` du serveur. Rien ne s'affiche tant qu'il n'a pas
// répondu, ni s'il ne répond plus : la page se lit aussi bien sans.

type Etat = {
  joueurs: number;
  cadence: number;
  partie: {
    debut: number;
    zombies: { elimines: number; restants: number };
    communes: { reprises: number; total: number };
  };
};

const MINUTE = 60_000;
const JOUR = 24 * 60 * MINUTE;

const nombre = (n: number) => n.toLocaleString("fr-FR");

async function lire(signal: AbortSignal): Promise<Etat | null> {
  const reponse = await fetch(ETAT, { signal, cache: "no-store" });
  const etat = reponse.ok ? await reponse.json() : null;
  // Un serveur d'une version précédente, ou sans données de communes, n'a pas de bilan.
  return etat?.partie ? etat : null;
}

export function Partie() {
  const [etat, setEtat] = useState<Etat | null>(null);

  useEffect(() => {
    const arret = new AbortController();
    const suivre = () => {
      if (document.visibilityState !== "visible") return;
      const limite = AbortSignal.any([arret.signal, AbortSignal.timeout(10_000)]);
      lire(limite)
        .catch(() => null)
        .then((e) => {
          if (!arret.signal.aborted) setEtat(e);
        });
    };
    suivre();
    const minuterie = setInterval(suivre, MINUTE);
    document.addEventListener("visibilitychange", suivre);
    return () => {
      arret.abort();
      clearInterval(minuterie);
      document.removeEventListener("visibilitychange", suivre);
    };
  }, []);

  if (!etat) return null;
  const { debut, zombies, communes } = etat.partie;
  const jour = Math.max(1, Math.floor((Date.now() - debut) / JOUR) + 1);
  const chiffres = [
    { nom: textes.jour, valeur: nombre(jour) },
    { nom: textes.joueurs, valeur: nombre(etat.joueurs) },
    { nom: textes.elimines, valeur: nombre(zombies.elimines) },
    { nom: textes.restants, valeur: nombre(zombies.restants) },
    { nom: textes.communes, valeur: nombre(communes.reprises), detail: `sur ${nombre(communes.total)}` },
    { nom: textes.cadence, valeur: `${etat.cadence}\u00a0%` },
  ];
  return (
    <section id="partie">
      <h2>{textes.titre}</h2>
      <dl className="partie">
        {chiffres.map((c) => (
          <div key={c.nom} className="cadre">
            <dt>{c.nom}</dt>
            <dd>
              {c.valeur}
              {c.detail && <small> {c.detail}</small>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
