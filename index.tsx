import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App, { preloadPage } from "./App";
import { CatalogContext } from "./components/CatalogProvider";
import type { Catalog } from "./lib/catalog";
import { onFirstInteraction } from "./lib/first-interaction";
import { loadedAgain, reloadOnce } from "./lib/reload-once";
import "./index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const initial = document.getElementById("kortio-catalog");
const catalog: Catalog | null = initial
  ? JSON.parse(initial.textContent ?? "null")
  : null;
const app = (
  <React.StrictMode>
    <HelmetProvider>
      <CatalogContext.Provider value={catalog}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </CatalogContext.Provider>
    </HelmetProvider>
  </React.StrictMode>
);
// Old snapshots can cross a coupon's expiry date. Mount afresh in that case.
const renderedDate = document.documentElement.dataset.renderedDate;
const today = new Date().toLocaleDateString("sv-SE", {
  timeZone: "Europe/Amsterdam",
});
const root = rootElement;
function start() {
  if (root.hasChildNodes() && renderedDate === today) ReactDOM.hydrateRoot(root, app);
  else ReactDOM.createRoot(root).render(app);
}
// Lukt het laden van het scriptdeel niet, dan blijft de gebouwde HTML staan: beter een pagina zonder
// knoppen dan een lege pagina. Een echte bezoeker krijgt bij de eerste aanraking één keer een verse versie.
preloadPage(location.pathname).then(
  () => {
    loadedAgain();
    start();
  },
  () => {
    if (root.hasChildNodes()) onFirstInteraction(reloadOnce);
    else start();
  },
);
