import { Link, useParams } from "react-router-dom";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { SEO } from "../../components/SEO";
import { BrandCard } from "../../components/BrandCard";
import { TestReceipt } from "../../components/TestReceipt";
import { CTA } from "../../components/CTA";
import { useChrome } from "../../components/LocaleContext";
import { useCatalog } from "../../hooks/useCatalog";
import { onePoint } from "../../lib/brand-seo";
import { safeWebURL, withClickRef } from "../../lib/catalog";
import { slugify } from "../../lib/slug";
import { brandAlternates, categoryPath, paths } from "../../lib/intl/locales";
import type { IntlLocale } from "../../lib/intl/locales";
import { brandAbout, inMarket, localizeBrand, marketTest, relatedInMarket } from "../../lib/intl/markets";
import marketLocales from "../../lib/market-locales.json";
import { intlOfferShort } from "../../lib/intl/offer";
import { intlText } from "../../lib/intl/text";
import { intlAnswer, intlBrandDescription, intlBrandTitle, testInfo } from "../../lib/intl/brand-page";
import { countryTest } from "../../lib/intl/country-tests";
import { testEvidence } from "../../lib/test-evidence";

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
  const offer = brand?.discount_text ?? "";
  const answer = source ? intlAnswer(source, offer, test, testEvidence(source), countryTest(source), locale) : null;
  // Merken met een aparte Britse of Ierse webshop: de knop op de bon gaat naar de winkel waar we het eerst testten.
  const localShops =
    source && locale === "en"
      ? (["GB", "IE"] as const)
          .filter((land) => land !== test?.country && test?.urls?.[land] && test.works.includes(land))
          .map((land) => ({ land, url: safeWebURL(localizeBrand(source, locale, land).website_url) }))
          .filter((shop) => !!shop.url)
      : [];
  // Bij sommige merken bedient de Britse winkel ook Ierland; dan staat er één link.
  const shopLinks = localShops.filter(({ url }, i) => localShops.findIndex((shop) => shop.url === url) === i);
  const about = source ? brandAbout(source, locale) : "";
  const related = source ? relatedInMarket(source, brands, locale) : [];
  const categoryTo = categoryPath(source?.category_name, locale);
  const categoryName = source?.category_name ? text.categoryNames[source.category_name] : "";
  const alternates = source
    ? brandAlternates(key, (marketLocales as Record<string, string>)[key])
    : undefined;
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
          answer
            ? {
                "@type": "FAQPage",
                mainEntity: {
                  "@type": "Question",
                  name: answer.question,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: [answer.text, ...answer.terms.map((row) => `${row.label}: ${row.text}`)].join(" "),
                  },
                },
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
          {!brand && loading && <p role="status">{c.loading}</p>}
          {!brand && !loading && error && (
            <p>
              {text.home.errorCopy}{" "}
              <button type="button" onClick={retry} className="underline">
                {text.home.retry}
              </button>
            </p>
          )}
          {brand && (
            <>
              <nav className="mb-3 text-sm" aria-label={c.breadcrumb}>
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
                    {onePoint(t.lead(offer, brand.name, info))}
                  </p>
                  <BrandCard
                    brand={brand}
                    logoAlt={`Logo ${brand.name}`}
                    headingLevel="h2"
                    variant="hero"
                    categoryLabel={categoryName}
                    facts={info ? [t.factTested(info.date), t.factCountry(info.country)] : []}
                  />
                  {localShops.length > 0 && (
                    <p className="mt-3 text-sm">
                      Shopping from {localShops.map(({ land }) => text.country[land]).join(" or ")}? Open{" "}
                      {shopLinks.map(({ land, url }, i) => (
                        <span key={land}>
                          {i > 0 && " or "}
                          <a
                            href={withClickRef(url, key)!}
                            target="_blank"
                            rel="sponsored noopener noreferrer"
                            className="underline"
                          >
                            {land === "GB" ? "the UK shop" : "the shop for Ireland"}
                          </a>
                        </span>
                      ))}
                      .
                    </p>
                  )}
                  <p className="mt-3 text-xs" style={{ color: "var(--muted)" }}>
                    {c.disclosure}
                  </p>

                  {answer && (
                    <section className="mt-10">
                      <h2 className="mb-3 text-xl font-semibold">{answer.question}</h2>
                      <p className="mb-4">{answer.text}</p>
                      <TestReceipt amounts={answer.amounts} terms={answer.terms} refused={answer.refused} />
                      <p className="mt-3 text-sm">
                        <Link to={`${p.about}#${t.testMore[0]}`} className="underline">
                          {t.testMore[1]}
                        </Link>
                      </p>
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
        </main>
      </div>
      <CTA />
      <Footer alternates={alternates} />
    </>
  );
}
