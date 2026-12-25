import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { SEO } from "../../components/SEO";
import { useChrome } from "../../components/LocaleContext";
import { pageAlternates, paths } from "../../lib/intl/locales";
import type { IntlLocale } from "../../lib/intl/locales";
import { intlText } from "../../lib/intl/text";

const MAIL = "info@kortio.app";
// Zet het e-mailadres in een lopende tekst om in een link.
const withMail = (text: string) =>
  text.split(MAIL).map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <a href={`mailto:${MAIL}`}>{MAIL}</a>}
      {part}
    </Fragment>
  ));

// Uitleg, over ons en privacy: zelfde opbouw, tekst uit lib/intl/text.ts.
export default function IntlArticle({ locale, page }: { locale: IntlLocale; page: "guide" | "about" | "privacy" }) {
  const t = intlText[locale][page];
  const c = useChrome();
  const p = paths[locale];
  const alternates = pageAlternates(page);
  return (
    <>
      <SEO
        title={t.title}
        description={t.description}
        canonical={p[page]}
        alternates={alternates}
        noindex={page === "privacy"}
        pageType={page === "about" ? "AboutPage" : "WebPage"}
        breadcrumbs={[{ name: t.crumb }]}
      />
      <Navbar alternates={alternates} />
      <main id="main-content" tabIndex={-1}>
        <section className="page-intro">
          <div className="site-container">
            <nav className="breadcrumb" aria-label={c.breadcrumb}>
              <Link to={p.home}>Kortio</Link>
              <ChevronRight aria-hidden="true" />
              <span>{t.crumb}</span>
            </nav>
            <div className="section-label">{t.label}</div>
            <h1>
              {t.h1[0]}
              <br />
              <span>{t.h1[1]}</span>
            </h1>
            <p className="section-copy">{t.intro}</p>
          </div>
        </section>
        <section className="section">
          <div className="site-container privacy-layout">
            <nav className="privacy-nav" aria-label={t.crumb}>
              {t.sections.map((s) => (
                <a key={s.id} href={`#${s.id}`}>
                  {s.h}
                </a>
              ))}
            </nav>
            <article className="privacy-content">
              {t.sections.map((s) => (
                <Fragment key={s.id}>
                  <h2 id={s.id}>{s.h}</h2>
                  {s.p?.map((x) => <p key={x}>{withMail(x)}</p>)}
                  {s.ol && (
                    <ol>
                      {s.ol.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ol>
                  )}
                  {s.ul && (
                    <ul>
                      {s.ul.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  )}
                </Fragment>
              ))}
              {t.cta && (
                <Link className="button button-primary" to={p.home}>
                  {t.cta}
                  <ArrowRight aria-hidden="true" />
                </Link>
              )}
            </article>
          </div>
        </section>
      </main>
      <Footer alternates={alternates} />
    </>
  );
}
