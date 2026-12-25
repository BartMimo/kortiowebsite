import { Link, useParams } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { SEO } from "../../components/SEO";
import { CTA } from "../../components/CTA";
import { BrandCard } from "../../components/BrandCard";
import { TestTable } from "../../components/TestTable";
import { useChrome } from "../../components/LocaleContext";
import { useCatalog } from "../../hooks/useCatalog";
import { slugify } from "../../lib/slug";
import { SITE_URL } from "../../lib/seo";
import { categoryAlternates, intlCategorySlugs, paths } from "../../lib/intl/locales";
import type { IntlLocale } from "../../lib/intl/locales";
import { inMarket, localizeBrand, marketTest } from "../../lib/intl/markets";
import { intlText } from "../../lib/intl/text";
import { intlDates, intlYear, testInfo } from "../../lib/intl/brand-page";

export default function IntlCategory({ locale }: { locale: IntlLocale }) {
  const { slug = "" } = useParams();
  const dbName = Object.keys(intlCategorySlugs).find((n) => intlCategorySlugs[n][locale] === slug.toLowerCase());
  const { brands, loading, error, retry } = useCatalog();
  const c = useChrome();
  const text = intlText[locale];
  const p = paths[locale];
  const page = dbName ? text.category.items[dbName] : undefined;
  const list = brands
    .filter((b) => b.category_name === dbName && inMarket(b, locale))
    .map((b) => localizeBrand(b, locale))
    .sort((a, b) => a.name.localeCompare(b.name, "en"));
  // Vanaf een merkpagina kent deze pagina eerst maar een paar merken; dan nog geen aantal en geen tabel.
  const complete = !loading && !error;
  const alternates = dbName ? categoryAlternates(dbName) : undefined;
  const dates = list.map((b) => marketTest(b, locale)?.tested ?? "").filter(Boolean).sort();
  const examples = (n: number) => {
    const names = list.slice(0, n).map((b) => b.name);
    return n < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} ${text.and} ${names.at(-1)}`;
  };
  const topic = page ? (locale === "de" ? page.label : page.label.toLowerCase()) : "";
  const descriptions = [3, 2, 1].map((n) => text.category.description(list.length, topic, examples(n)));
  if (!page)
    return (
      <>
        <SEO title={text.brand.goneTitle} description={text.brand.goneCopy} noindex />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="not-found site-container">
          <h1 className="section-title">404</h1>
          <Link to={p.home} className="button button-primary">
            {text.brand.goneLink}
          </Link>
        </main>
        <Footer />
      </>
    );
  return (
    <>
      <SEO
        title={
          complete
            ? text.category.title(page.titleTerm, intlYear(), list.length)
            : `${page.titleTerm} ${intlYear()} | Kortio`
        }
        description={complete ? (descriptions.find((d) => d.length <= 160) ?? descriptions[2]) : page.intro}
        canonical={`${p.category}/${slug}`}
        alternates={alternates}
        noindex={!loading && !error && list.length === 0}
        pageType="CollectionPage"
        breadcrumbs={[{ name: page.heading }]}
        schema={[
          {
            "@type": "ItemList",
            name: page.heading,
            numberOfItems: list.length,
            itemListElement: list.map((b, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${SITE_URL}${p.brand}/${slugify(b.name)}`,
              name: text.brand.h1(b.name),
            })),
          },
          {
            "@type": "FAQPage",
            mainEntity: page.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />
      <Navbar alternates={alternates} />
      <main id="main-content" tabIndex={-1}>
        <section className="page-intro catalog-intro">
          <div className="site-container">
            <nav className="breadcrumb" aria-label={c.breadcrumb}>
              <Link to={p.home}>Kortio</Link>
              <ChevronRight aria-hidden="true" />
              <span>{page.label}</span>
            </nav>
            <div className="section-label">{complete ? text.category.count(list.length) : page.label}</div>
            <h1>{page.heading}</h1>
            <p className="section-copy">{page.intro}</p>
          </div>
        </section>
        <section className="catalog-body" aria-label={page.heading}>
          <div className="site-container">
            <h2 className="sr-only">{page.heading}</h2>
            {error ? (
              <div className="empty-state">
                <h2>{text.home.errorTitle}</h2>
                <button onClick={retry} className="button button-primary">
                  {text.home.retry}
                </button>
              </div>
            ) : (
              <div className="catalog-grid" aria-busy={loading}>
                {loading
                  ? [1, 2, 3].map((n) => <div className="skeleton" key={n} aria-hidden="true" />)
                  : list.map((b) => (
                      <BrandCard
                        brand={b}
                        key={b.id}
                        href={`${p.brand}/${slugify(b.name)}`}
                        categoryLabel={page.label}
                      />
                    ))}
              </div>
            )}
            <p className="brand-note">{c.disclosure}</p>
          </div>
        </section>
        <section className="section">
          <div className="site-container privacy-content">
            <h2>{text.category.tipTitle}</h2>
            <p>{page.tip}</p>
            {complete && (
              <>
                <h2>{text.category.allTitle}</h2>
                {dates.length > 0 && (
                  <p>
                    {text.category.allCopy(intlDates(dates[0], dates.at(-1)!, locale))}{" "}
                    <Link to={`${p.about}#${text.brand.testMore[0]}`}>{text.brand.testMore[1]}</Link>
                  </p>
                )}
                <TestTable
                  head={text.category.tableHead}
                  rows={list.map((b) => {
                    const info = testInfo(marketTest(b, locale), locale);
                    return {
                      to: `${p.brand}/${slugify(b.name)}`,
                      name: b.name,
                      offer: b.discount_text ?? "",
                      result: info ? text.category.became(info.before, info.after) : "",
                    };
                  })}
                />
              </>
            )}
            <h2>{text.category.faqTitle}</h2>
            {page.faq.map((f) => (
              <div key={f.q}>
                <h3 className="category-faq-q">{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
            <p>
              <Link to={p.guide}>{c.guide}</Link>
            </p>
          </div>
        </section>
        <CTA />
      </main>
      <Footer alternates={alternates} />
    </>
  );
}
