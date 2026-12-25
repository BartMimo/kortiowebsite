import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { RotateCcw, Search, X } from "lucide-react";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { SEO } from "../../components/SEO";
import { CTA } from "../../components/CTA";
import { BrandCard } from "../../components/BrandCard";
import { useChrome } from "../../components/LocaleContext";
import { useCatalog } from "../../hooks/useCatalog";
import { slugify } from "../../lib/slug";
import { categoryPath, intlCategorySlugs, pageAlternates, paths } from "../../lib/intl/locales";
import type { IntlLocale } from "../../lib/intl/locales";
import { guessCountry, inMarket, localizeBrand, regionLabel, shopCountries, worksIn } from "../../lib/intl/markets";
import type { ShopCountry } from "../../lib/intl/markets";
import { intlText } from "../../lib/intl/text";
import { intlYear } from "../../lib/intl/brand-page";

const normalize = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export default function IntlHome({ locale }: { locale: IntlLocale }) {
  const [params] = useSearchParams();
  const [search, setSearch] = useState("");
  useEffect(() => setSearch(params.get("q") ?? ""), [params]);
  const [category, setCategory] = useState("");
  const [country, setCountry] = useState<ShopCountry | "">("");
  useEffect(() => {
    if (locale === "en") setCountry(guessCountry(Intl.DateTimeFormat().resolvedOptions().timeZone));
  }, [locale]);
  const { brands, loading, error, retry } = useCatalog();
  const text = intlText[locale];
  const t = text.home;
  const c = useChrome();
  const p = paths[locale];
  const alternates = pageAlternates("home");
  // Op naam: de populariteit in de database gaat over Nederlandse bezoekers.
  const list = useMemo(
    () =>
      brands
        .filter((b) => inMarket(b, locale))
        .map((b) => localizeBrand(b, locale, country))
        .sort((a, b) => a.name.localeCompare(b.name, "en")),
    [brands, locale, country],
  );
  const label = (name: string | null) => (name ? (text.categoryNames[name] ?? name) : "");
  const categories = [...new Set(list.map((b) => b.category_name).filter((n): n is string => !!n))].sort(
    (a, b) => label(a).localeCompare(label(b), locale),
  );
  const term = normalize(search);
  const filtered = list.filter(
    (b) =>
      (!category || b.category_name === category) &&
      (!country || worksIn(b, locale, country)) &&
      normalize(`${b.name} ${b.discount_text ?? ""} ${label(b.category_name)}`).includes(term),
  );
  const reset = () => {
    setSearch("");
    setCategory("");
    setCountry("");
  };
  const schema = {
    "@type": "FAQPage",
    mainEntity: t.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <>
      <SEO
        title={t.title(list.length, intlYear())}
        description={t.description(list.length)}
        canonical={p.home}
        alternates={alternates}
        pageType="CollectionPage"
        schema={schema}
      />
      <Navbar alternates={alternates} />
      <main id="main-content" tabIndex={-1}>
        <section className="page-intro catalog-intro">
          <div className="site-container">
            <h1>
              {t.h1[0]} <span>{t.h1[1]}</span>
            </h1>
            <div className="search-field hero-search">
              <Search aria-hidden="true" />
              <label className="sr-only" htmlFor="brand-search">
                {c.searchLabel}
              </label>
              <input
                id="brand-search"
                type="search"
                autoComplete="off"
                placeholder={c.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button aria-label={t.showAll} onClick={() => setSearch("")}>
                  <X aria-hidden="true" />
                </button>
              )}
            </div>
            <p className="catalog-intro-copy">{t.copy}</p>
          </div>
        </section>
        <section className="catalog-body" aria-label={t.listTitle}>
          <div className="site-container">
            <h2 className="sr-only">{t.listTitle}</h2>
            {locale === "en" && (
              <div className="filter-chips country-chips" role="group" aria-label="Where do you shop?">
                <span aria-hidden="true">Where do you shop?</span>
                {(["", ...shopCountries] as const).map((l) => (
                  <button className="filter-chip" aria-pressed={country === l} key={l} onClick={() => setCountry(l)}>
                    {{ "": "Anywhere", US: "United States", GB: "United Kingdom", IE: "Ireland", NL: "Netherlands" }[l]}
                  </button>
                ))}
              </div>
            )}
            <div className="filter-chips" role="group" aria-label={t.filter}>
              <button className="filter-chip" aria-pressed={!category} onClick={() => setCategory("")}>
                {c.allBrands}
              </button>
              {categories.map((name) => (
                <button
                  className="filter-chip"
                  aria-pressed={category === name}
                  key={name}
                  onClick={() => setCategory(category === name ? "" : name)}
                >
                  {label(name)}
                </button>
              ))}
            </div>
            <div className="catalog-result-count">
              <p role="status">{loading ? c.loading : error ? t.errorTitle : t.count(filtered.length)}</p>
              {(search || category || country) && <button onClick={reset}>{t.showAll}</button>}
            </div>
            {error ? (
              <div className="empty-state">
                <RotateCcw aria-hidden="true" />
                <h2>{t.errorTitle}</h2>
                <p>{t.errorCopy}</p>
                <button onClick={retry} className="button button-primary">
                  {t.retry}
                </button>
              </div>
            ) : (
              <div className="catalog-grid" aria-busy={loading}>
                {loading
                  ? [1, 2, 3, 4, 5, 6].map((n) => <div className="skeleton" key={n} aria-hidden="true" />)
                  : filtered.map((b) => (
                      <BrandCard
                        brand={b}
                        key={b.id}
                        href={`${p.brand}/${slugify(b.name)}`}
                        categoryLabel={label(b.category_name)}
                        facts={locale === "en" ? [regionLabel(b)].filter((f): f is string => !!f) : []}
                      />
                    ))}
                {!loading && filtered.length === 0 && (
                  <div className="empty-state">
                    <Search aria-hidden="true" />
                    <h2>{t.empty}</h2>
                    <p>{t.emptyCopy}</p>
                    <button className="button button-primary" onClick={reset}>
                      {t.showAll}
                    </button>
                  </div>
                )}
              </div>
            )}
            <p className="brand-note">
              {t.note} <Link to={p.guide}>{t.noteLink}</Link>
            </p>
          </div>
        </section>
        <section className="section">
          <div className="site-container privacy-content">
            <h2>{t.whyTitle}</h2>
            {t.why.map((s) => (
              <p key={s}>{s}</p>
            ))}
            <h2>{t.byCategory}</h2>
            <ul className="category-brand-list">
              {Object.keys(intlCategorySlugs).map((name) => {
                const to = categoryPath(name, locale);
                return to ? (
                  <li key={name}>
                    <Link to={to}>{text.category.items[name].heading}</Link>
                  </li>
                ) : null;
              })}
            </ul>
            <h2>{t.faqTitle}</h2>
            {t.faq.map((f) => (
              <div key={f.q}>
                <h3 className="category-faq-q">{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
        </section>
        <CTA />
      </main>
      <Footer alternates={alternates} />
    </>
  );
}
