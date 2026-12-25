import { useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Catalog, isCurrentBrand, loadCatalog } from "../lib/catalog";
import { CatalogContext } from "../components/CatalogProvider";
import { onFirstInteraction } from "../lib/first-interaction";

const empty: Catalog = { brands: [], categories: [] };
// De laatst opgehaalde lijst van dit bezoek: een volgende pagina begint daar meteen mee.
let fetched: Catalog | null = null;
// De pagina waarmee het bezoek begon. De lijst die in de HTML zit hoort bij die pagina.
const startPath = typeof location === "undefined" ? null : location.pathname;

// De HTML uit de build klopt al. Opnieuw ophalen kan de pagina voor Google alleen slechter maken: op
// 25-12-2026 bewaarde Google zo bij vijf van zeven merken een oude korting en bij Tess V zelfs noindex.
// Daarom halen we de lijst pas opnieuw op als er een echte bezoeker is, en houden we bij een storing of
// een leeg antwoord gewoon wat er al stond.
export function useCatalog() {
  const snapshot = useContext(CatalogContext);
  const { pathname } = useLocation();
  const [catalog, setCatalog] = useState<Catalog>(fetched ?? snapshot ?? empty);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const complete =
    fetched !== null ||
    (snapshot !== null && (snapshot.complete || startPath === null || pathname === startPath));
  useEffect(() => {
    let active = true;
    const load = () => {
      setError(false);
      loadCatalog(attempt > 0)
        .then((data) => {
          if (!data.brands.length) throw new Error("Lege merkenlijst.");
          fetched = data;
          if (active) setCatalog(data);
        })
        .catch(() => {
          if (active) setError(true);
        });
    };
    let stop: (() => void) | undefined;
    if (complete && !fetched && attempt === 0) stop = onFirstInteraction(load);
    else load();
    return () => {
      active = false;
      stop?.();
    };
  }, [attempt, complete]);
  return {
    brands: catalog.brands.filter(isCurrentBrand),
    // Ook merken met een verlopen code (alleen voor de merkpagina).
    allBrands: catalog.brands,
    categories: catalog.categories,
    loading: !complete && !error,
    error: !complete && error,
    retry: () => setAttempt((n) => n + 1),
  };
}
