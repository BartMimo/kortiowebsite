import { Link, useParams } from "react-router-dom";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { SEO } from "../../components/SEO";
import { BrandCard } from "../../components/BrandCard";
import { AppStoreButton, PlayStoreButton } from "../../components/ui/AppStoreButton";
import { useChrome } from "../../components/LocaleContext";
import { useCatalog } from "../../hooks/useCatalog";
import { slugify } from "../../lib/slug";
import { appAvailable, brandAlternates, categoryPath, paths } from "../../lib/intl/locales";
import type { IntlLocale } from "../../lib/intl/locales";
import { brandAbout, inMarket, localizeBrand, marketTest, relatedInMarket } from "../../lib/intl/markets";
import marketLocales from "../../lib/market-locales.json";
import { intlOfferShort } from "../../lib/intl/offer";
import { intlText } from "../../lib/intl/text";
import { alsoWorks, intlBrandDescription, intlBrandTitle, testInfo } from "../../lib/intl/brand-page";

// Merkpagina in een andere taal. Bestaat alleen als de code in een winkelwagen voor dat land korting gaf.
export default function IntlBrand({ locale }: { locale: IntlLocale }) {
  const { slug = "" } = useParams();
  const { brands, loading, error, retry } = useCatalog();
  const source = brands.find((b) => slugify(b.name) === slug.toLowerCase() && inMarket(b, locale));
  const c = useChrome();
  const text = intlText[locale];
  const t = text.brand;
  const p = paths[locale];
  const key = source ? slugify(source.name) : "";
  const brand = source ? localizeBrand(source, locale) : null;
  const test = source ? marketTest(source, locale) : null;
  const info = testInfo(test, locale);
  const also = alsoWorks(test, locale);
  const offer = brand?.discount_text ?? "";
  const about = source ? brandAbout(source, locale) : "";
  const related = source ? relatedInMarket(source, brands, locale) : [];
  const categoryTo = categoryPath(source?.category_name, locale);
  const categoryName = source?.category_name ? text.categoryNames[source.category_name] : "";
  const alternates = source
    ? brandAlternates(key, (marketLocales as Record<string, string>)[key])
    : undefined;
  const faq = brand ? t.faq(brand.name, offer, info, also) : [];
  return (
    <>
      <SEO
        title={source ? intlBrandTitle(source, intlOfferShort(source.discount_text, locale), test, locale) : t.goneTitle}
        description={brand ? intlBrandDescription(brand, offer, info, about, locale) : t.goneCopy}
        canonical={brand ? `${p.brand}/${key}` : undefined}
        noindex={!brand}
        brandSuffix={false}
        alternates={alternates}
        schema={
          brand
            ? {
                "@type": "FAQPage",
                mainEntity: faq.map((f) => ({
                  "@type": "Question",
                  name: f.q,
                  acceptedAnswer: { "@type": "Answer", text: f.a },
                })),
              }
            : undefined
        }
        breadcrumbs={
          brand
            ? [
                ...(categoryTo ? [{ name: categoryName, path: categoryTo }] : []),
                { name: t.h1(brand.name) },
              ]
            : undefined
        }
      />
      <Navbar alternates={alternates} />
      <div className="merk-bg">
        <main id="main-content" tabIndex={-1} className="merk-main">
          {loading && <p role="status">{c.loading}</p>}
          {!loading && error && (
            <p>
              {text.home.errorCopy}{" "}
              <button type="button" onClick={retry} className="underline">
                {text.home.retry}
              </button>
            </p>
          )}
          {!loading && !error && brand && (
            <>
              <nav className="mb-3 text-sm" aria-label="Breadcrumb">
                <Link to={p.home} className="underline">
                  {c.allBrands}
                </Link>
                {" › "}
                {categoryTo ? (
                  <Link to={categoryTo} className="underline">
                    {categoryName}
                  </Link>
                ) : (
                  categoryName
                )}
              </nav>
              <h1 className="mb-2 text-3xl font-bold">{t.h1(brand.name)}</h1>
              <div className="merk-layout">
                <div className="merk-content">
                  <p className="mb-4 text-sm" style={{ color: "var(--muted)" }}>
                    {offer ? t.sub(offer, brand.name) : brand.name}
                    {info ? ` · ${t.testedOn(info.date)}` : ""}
                  </p>
                  <BrandCard
                    brand={brand}
                    logoAlt={`Logo ${brand.name}`}
                    headingLevel="h2"
                    variant="hero"
                    categoryLabel={categoryName}
                    facts={info ? [t.factTested(info.date), t.factCountry(info.country)] : []}
                  />
                  <p className="mt-3 text-xs" style={{ color: "var(--muted)" }}>
                    {c.disclosure}
                  </p>
                  {offer && <p className="mt-6">{t.intro(brand.name, offer)}</p>}

                  {info && (
                    <section className="mt-10">
                      <h2 className="mb-3 text-xl font-semibold">{t.testTitle(brand.name)}</h2>
                      <p>{t.testCopy(brand.name, info)}</p>
                      <dl className="test-result merk-panel">
                        {[info.before, info.after, info.saved].map((amount, i) => (
                          <div key={t.testRows[i]}>
                            <dt>{t.testRows[i]}</dt>
                            <dd>{amount}</dd>
                          </div>
                        ))}
                      </dl>
                      {also && <p className="mt-3">{t.testAlso(also)}</p>}
                    </section>
                  )}
                  {about && (
                    <section className="mt-10">
                      <h2 className="mb-3 text-xl font-semibold">{t.aboutTitle(brand.name)}</h2>
                      <p>{about}</p>
                    </section>
                  )}
                  <section className="mt-10">
                    <h2 className="mb-3 text-xl font-semibold">{t.howTitle(brand.name)}</h2>
                    <ol className="merk-steps">
                      {t.how(brand.name).map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ol>
                    <p className="mt-3 text-sm">
                      {t.howMore}{" "}
                      <Link to={p.guide} className="underline">
                        {t.howMoreLink}
                      </Link>
                      .
                    </p>
                  </section>
                  <section className="mt-10">
                    <h2 className="mb-3 text-xl font-semibold">{t.faqTitle(brand.name)}</h2>
                    {faq.map((f) => (
                      <div key={f.q} className="merk-panel mb-3">
                        <h3 className="font-semibold">{f.q}</h3>
                        <p className="mt-1">{f.a}</p>
                      </div>
                    ))}
                  </section>
                </div>
                <aside className="merk-aside">
                  {related.length > 0 && (
                    <section className="merk-panel">
                      <h2 className="mb-1 text-lg font-semibold">{t.related}</h2>
                      <ul className="merk-related">
                        {related.map((b) => (
                          <li key={b.id}>
                            <Link to={`${p.brand}/${slugify(b.name)}`}>{t.link(b.name)}</Link>
                            {b.discount_text && <span>{b.discount_text}</span>}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </aside>
              </div>
            </>
          )}
          {!loading && !error && !brand && (
            <>
              <h1 className="mb-2 text-2xl font-bold">{t.goneTitle}</h1>
              <p className="mb-6">
                {t.goneCopy}{" "}
                <Link to={p.home} className="underline">
                  {t.goneLink}
                </Link>
              </p>
            </>
          )}
          {appAvailable[locale] && (
            <div className="mt-10 flex flex-wrap gap-3">
              <AppStoreButton />
              <PlayStoreButton />
            </div>
          )}
        </main>
      </div>
      <Footer alternates={alternates} />
    </>
  );
}
