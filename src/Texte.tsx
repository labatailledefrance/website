// Texte de contenu.ts : les passages entre `…` (noms de serveurs, de Jobs, chemins) passent en <code>.
export function Texte({ texte }: { texte: string }) {
  return (
    <>{texte.split("`").map((morceau, i) => (i % 2 === 1 ? <code key={i}>{morceau}</code> : morceau))}</>
  );
}
