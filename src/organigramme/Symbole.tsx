import ms from "milsymbol";
import { useMemo } from "react";

interface Props {
  sidc: string;
  taille?: number;
  className?: string;
}

// Fond sombre : signes d'échelon en clair, et liseré clair autour des traits noirs (hampe d'état-major).
const OPTIONS = { infoColor: "#e8e4d4", outlineColor: "#e8e4d4", outlineWidth: 2 };

/** Symbole OTAN (APP-6) dessiné en SVG par milsymbol, depuis un code SIDC des données (jamais d'entrée utilisateur). */
export function Symbole({ sidc, taille = 30, className }: Props) {
  const svg = useMemo(() => new ms.Symbol(sidc, { ...OPTIONS, size: taille }).asSVG(), [sidc, taille]);
  return <span className={`symbole ${className ?? ""}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
}
