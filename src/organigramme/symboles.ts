// Codes SIDC (MIL-STD-2525C / APP-6, codage par lettres) lus par milsymbol.
// Un code de 15 caractères : S (symbole), F (ami), dimension, P (présent), fonction (6),
// modificateur (A = état-major), échelon, pays (2), ordre de bataille.

/** Échelons OTAN : la lettre du code et le signe dessiné au-dessus du cadre. */
export const ECHELONS = {
  section: "D", // •••
  compagnie: "E", // I
  bataillon: "F", // II
  regiment: "G", // III
  brigade: "H", // X
  division: "I", // XX
  corps: "J", // XXX
  armee: "K", // XXXX
  commandement: "N", // ++
} as const;

export type Echelon = keyof typeof ECHELONS;

function complete(fonction: string): string {
  return fonction.padEnd(6, "-").slice(0, 6);
}

/** Unité terrestre : `fonction` est la partie après « U » (ex. « CI » infanterie, « CA » blindé). */
export function terre(fonction: string, echelon: Echelon, etatMajor = false): string {
  return `SFGP${complete(`U${fonction}`)}${etatMajor ? "A" : "-"}${ECHELONS[echelon]}---`;
}

/** Forces spéciales (dimension F) : « G » terrestre, « N » naval, « AH » hélicoptère, « AF » avion. */
export function fs(fonction: string, echelon: Echelon): string {
  return `SFFP${complete(fonction)}-${ECHELONS[echelon]}---`;
}

/** Bâtiment de surface : « CLCV » porte-avions, « CLFF » frégate, « CALA » assaut amphibie… */
export function mer(fonction: string): string {
  return `SFSP${complete(fonction)}-----`;
}

/** Sous-marin : « SNB » lanceur d'engins, « SNA » d'attaque. */
export function sousMarin(fonction: string): string {
  return `SFUP${complete(fonction)}-----`;
}

/** Aéronef : « MFF » chasse, « MFK » ravitailleur, « MFC » transport, « MFR » reconnaissance, « MH » hélicoptère… */
export function air(fonction: string): string {
  return `SFAP${complete(fonction)}-----`;
}
