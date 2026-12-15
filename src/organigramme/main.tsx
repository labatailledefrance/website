import { monter } from "../Cadre";
import "./organigramme.css";
import { Organigramme } from "./Organigramme";

monter(
  "organigramme",
  <>
    <p className="surtitre">Forces armées de la 6e République — 2030</p>
    <p className="texte intro">
      L'armée qui part reprendre la métropole est fondamentalement différente de celle qui l'a évacuée. Tous les
      commandements siègent à Saint-Martin ; les brigades sont stationnées à La Réunion et en Guyane, mais au début de la
      partie toute la force d'invasion est en mer d'Iroise, entre Brest et Ouessant.
    </p>
    <Organigramme />
  </>,
  "page-organigramme",
);
