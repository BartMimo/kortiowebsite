import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { ArrowRight, RotateCcw, Search, X } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { pageAlternates } from "../lib/intl/locales";
import { SEO } from "../components/SEO";
import { BrandCard } from "../components/BrandCard";
import { CTA } from "../components/CTA";
import { CategoryLinks } from "../components/CategoryLinks";
import { useCatalog } from "../hooks/useCatalog";
import { slugify } from "../lib/slug";
import { popularRank } from "../lib/popular";
import { codeTest } from "../lib/code-test";
const normalize = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("nl")
    .trim();
export default function MerkenPage() {
  const [params] = useSearchParams();
  const [search, setSearch] = useState("");
  useEffect(() => setSearch(params.get("q") ?? ""), [params]);
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("featured");
  const { brands, categories, loading, error, retry } = useCatalog();
  const availableCategories = categories.filter((c) =>
    brands.some((b) => b.primary_category_id === c.id),
  );
  // Populariteit: de volgorde komt uit de database (zie Brand.popularity) en werkt zichzelf bij.
  // Vastgezet op de eerste stand die de pagina kent (de momentopname uit de build), zodat de
  // kaarten niet verspringen als de browser daarna de actuele catalogus ophaalt. Merken zonder
  // plaats in die lijst volgen daarna, in de volgorde van de vaste lijst in lib/popular.ts.
  const frozenRanks = useRef<Map<string, number>>(new Map());
  if (frozenRanks.current.size === 0 && brands.some((b) => b.popularity != null))
    frozenRanks.current = new Map(
      brands.filter((b) => b.popularity != null).map((b) => [b.id, b.popularity as number]),
    );
  const rank = (b: (typeof brands)[number]) =>
    frozenRanks.current.get(b.id) ?? 1000 + popularRank(slugify(b.name));
  const filtered = useMemo(() => {
    const term = normalize(search);
    return brands
      .filter(
        (b) =>
          (!category || b.primary_category_id === category) &&
          normalize(
            `${b.name} ${b.discount_text ?? ""} ${b.category_name ?? ""}`,
          ).includes(term),
      )
      .sort(
        (a, b) =>
          // Standaard: uitgelicht, dan de meest gebruikte merken, dan op naam.
          (sort === "featured"
            ? Number(b.is_featured) - Number(a.is_featured) || rank(a) - rank(b)
            : 0) ||
          (sort === "za"
            ? b.name.localeCompare(a.name, "nl")
            : a.name.localeCompare(b.name, "nl")),
      );
  }, [brands, search, category, sort]);
  const reset = () => {
    setSearch("");
    setCategory("");
  };
  const year = new Intl.DateTimeFormat("nl-NL", {
    year: "numeric",
    timeZone: "Europe/Amsterdam",
  }).format(new Date());
  // Is de lijst nog niet compleet (bezig met laden of storing), dan noemen we geen aantal.
  const count = loading || error ? 0 : brands.length;
  return (
    <>
      <SEO
        title={
          count
            ? `Kortingscodes ${year} voor ${count} merken & webshops | Kortio`
            : `Kortingscodes ${year} voor merken & webshops | Kortio`
        }
        description={`Kortingscodes en kortingen van ${count ? `${count} ` : ""}merken. We proberen codes zelf uit in de winkelwagen en laten zien wat eraf ging. Gratis en zonder account.`}
        alternates={pageAlternates("home")}
        canonical="/"
        pageType="CollectionPage"
      />
      <Navbar alternates={pageAlternates("home")} />
      <main id="main-content" tabIndex={-1}>
        <section className="page-intro catalog-intro">
          {/* Herontwerp december 2026: het zoekveld is het middelpunt, direct onder de kop. */}
          <div className="site-container">
            <h1>
              Kortingscodes van jouw <span>favoriete merken.</span>
            </h1>
            <div className="search-field hero-search">
              <Search aria-hidden="true" />
              <label className="sr-only" htmlFor="brand-search">
                Zoek een merk of kortingscode
              </label>
              <input
                id="brand-search"
                type="search"
                autoComplete="off"
                placeholder="Welk merk zoek je?"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  aria-label="Zoekopdracht wissen"
                  onClick={() => setSearch("")}
                >
                  <X aria-hidden="true" />
                </button>
              )}
            </div>
            <p className="catalog-intro-copy">
              We proberen codes zelf uit in de winkelwagen en laten per merk zien
              wat eraf ging. Tik op een code: hij wordt gekopieerd en de webshop
              opent.
            </p>
          </div>
        </section>
        <section className="catalog-body" aria-label="Merken en kortingscodes">
          <div className="site-container">
            <h2 className="sr-only">Vind je merk en kortingscode</h2>
            <div className="catalog-toolbar">
              <div className="sort-control">
                <label htmlFor="brand-sort">Sorteer op</label>
                <select
                  id="brand-sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="featured">Populair eerst</option>
                  <option value="az">Naam A–Z</option>
                  <option value="za">Naam Z–A</option>
                </select>
              </div>
            </div>
            <div
              className="filter-chips"
              role="group"
              aria-label="Filter op categorie"
            >
              <button
                className="filter-chip"
                aria-pressed={!category}
                onClick={() => setCategory("")}
              >
                Alle merken
              </button>
              {availableCategories.map((c) => (
                <button
                  className="filter-chip"
                  aria-pressed={category === c.id}
                  key={c.id}
                  onClick={() => setCategory(category === c.id ? "" : c.id)}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <div className="catalog-result-count">
              <p role="status">
                {loading
                  ? "Merken laden…"
                  : error
                    ? "Merken niet beschikbaar"
                    : `${filtered.length} ${filtered.length === 1 ? "merk" : "merken"} gevonden`}
              </p>
              {(search || category) && (
                <button onClick={reset}>Wis zoekopdracht &amp; filters</button>
              )}
            </div>
            {error ? (
              <div className="empty-state">
                <RotateCcw aria-hidden="true" />
                <h2>We krijgen even geen verbinding.</h2>
                <p>
                  De merken kunnen nu niet worden opgehaald. Probeer het nog
                  eens.
                </p>
                <button onClick={retry} className="button button-primary">
                  Opnieuw proberen
                </button>
              </div>
            ) : (
              <div className="catalog-grid" aria-busy={loading}>
                {loading
                  ? [1, 2, 3, 4, 5, 6].map((n) => (
                      <div className="skeleton" key={n} aria-hidden="true" />
                    ))
                  : filtered.map((b) => (
                      <BrandCard brand={b} key={b.id} href={`/m/${slugify(b.name)}`} />
                    ))}
                {!loading && filtered.length === 0 && (
                  <div className="empty-state">
                    <Search aria-hidden="true" />
                    <h2>
                      {search || category
                        ? "Dat merk hebben we niet gevonden."
                        : "Er zijn nu geen actieve kortingscodes."}
                    </h2>
                    <p>
                      {search || category
                        ? "Probeer een andere naam of bekijk alle merken."
                        : "Kom later terug voor nieuw aanbod."}
                    </p>
                    {(search || category) && (
                      <button className="button button-primary" onClick={reset}>
                        Bekijk alle merken
                      </button>
                    )}
                    <Link to="/merk-toevoegen" className="text-link">
                      Merk aanmelden
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            )}
            <p className="brand-note">
              Kortingscodes kunnen een einddatum, minimum bestelbedrag of andere
              voorwaarden hebben. Controleer deze altijd in de webshop.{" "}
              <Link to="/kortingscode-gebruiken">
                Lees hoe je een kortingscode gebruikt.
              </Link>
            </p>
          </div>
        </section>
        <section className="section proof-section" aria-labelledby="proof-title">
          <div className="site-container">
            <h2 id="proof-title" className="section-title">
              Zo weten we of een code werkt
            </h2>
            <p className="section-copy">
              We leggen een product in de winkelwagen, vullen de code in en kijken of de prijs daalt.
              Op 24 december 2026 gaven {codeTest.worked} van de {codeTest.tested} codes korting. De
              andere hebben we vervangen of weggehaald, of we zeggen erbij dat ze niet werken.
            </p>
            <Link className="text-link" to={codeTest.path}>
              Bekijk de uitkomst van onze test
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
        <CategoryLinks />
        <CTA />
      </main>
      <Footer alternates={pageAlternates("home")} />
    </>
  );
}
