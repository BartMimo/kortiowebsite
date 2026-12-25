import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "./ui/Logo";
import { categoryPages } from "../lib/categories";
import { codeTest } from "../lib/code-test";
import { amsterdamDate } from "../lib/dates";
import { LanguageRow } from "./LanguageLinks";
import { useChrome, useLocale } from "./LocaleContext";
import { categoryLabels } from "../lib/intl/category-labels";
import { categoryPath, intlCategorySlugs, paths } from "../lib/intl/locales";
import type { Alternates } from "../lib/intl/locales";
export function Footer({ alternates }: { alternates?: Alternates }) {
  const locale = useLocale();
  const t = useChrome();
  const p = paths[locale];
  const nl = locale === "nl";
  const categories = nl
    ? categoryPages.map((c) => ({ to: `/kortingscodes/${c.slug}`, label: c.label }))
    : Object.keys(intlCategorySlugs).flatMap((name) => {
        const to = categoryPath(name, locale);
        return to ? [{ to, label: categoryLabels[locale][name] }] : [];
      });
  return (
    <footer className="footer">
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link
              className="wordmark"
              to={p.home}
              aria-label={t.homeAria}
            >
              <Logo />
              kortio
            </Link>
            <p>
              {t.footerTagline[0]}
              <br />
              {t.footerTagline[1]}
            </p>
            <p className="footer-disclosure">
              {t.disclosure}
            </p>
          </div>
          {nl && (
          <nav aria-label="De app">
            <h2>De app</h2>
            <ul>
              <li>
                <Link to="/home#how-it-works">Hoe het werkt</Link>
              </li>
              <li>
                <Link to="/home#screenshots">Bekijk de app</Link>
              </li>
              <li>
                <Link to="/home#download">Download Kortio</Link>
              </li>
            </ul>
          </nav>
          )}
          <nav aria-label={t.categories}>
            <h2>{t.categories}</h2>
            <ul>
              {categories.map((c) => (
                <li key={c.to}>
                  <Link to={c.to}>{c.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label={t.discover}>
            <h2>{t.discover}</h2>
            <ul>
              <li>
                <Link to={p.home}>{t.allBrands}</Link>
              </li>
              {nl && (
                <>
                  <li>
                    <Link to="/merk-toevoegen">Merk aanmelden</Link>
                  </li>
                  <li>
                    <Link to="/home#faq">Veelgestelde vragen</Link>
                  </li>
                </>
              )}
              <li>
                <Link to={p.guide}>{t.guide}</Link>
              </li>
            </ul>
          </nav>
          <nav aria-label={t.goodToKnow}>
            <h2>{t.goodToKnow}</h2>
            <ul>
              <li>
                <Link to={p.about}>{t.about}</Link>
              </li>
              {nl && (
                <li>
                  <Link to={codeTest.path}>Onze kortingscodetest</Link>
                </li>
              )}
              <li>
                <Link to={p.privacy}>{t.privacy}</Link>
              </li>
              {nl && (
                <li>
                  <Link to="/voorwaarden">Servicevoorwaarden</Link>
                </li>
              )}
              <li>
                <a href="mailto:info@kortio.app">{t.contact}</a>
              </li>
            </ul>
          </nav>
        </div>
        <LanguageRow alternates={alternates} />
        <div className="footer-bottom">
          <p>
            © {amsterdamDate().slice(0, 4)} Kortio. {t.rights}
          </p>
          <p className="footer-signature">
            {t.signature}
            <Heart aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
}
