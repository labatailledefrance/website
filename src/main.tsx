import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles.css";

const racine = document.getElementById("racine");
if (!racine) throw new Error("élément #racine introuvable");

createRoot(racine).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
