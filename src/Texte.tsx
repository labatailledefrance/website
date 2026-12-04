// Typographie française : espace insécable après « et avant » : ; ! ?, pour qu'aucune ligne
// ne commence ni ne finisse par la ponctuation seule.
const insecables = (s: string) => s.replace(/« /g, "« ").replace(/ ([»:;!?])/g, " $1");

// Texte de contenu.ts : les passages entre `…` (noms de serveurs, de Jobs, chemins) passent en <code>.
export function Texte({ texte }: { texte: string }) {
  return (
    <>
      {texte
        .split("`")
        .map((morceau, i) => (i % 2 === 1 ? <code key={i}>{morceau}</code> : insecables(morceau)))}
    </>
  );
}
