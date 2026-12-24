import { Globe } from "lucide-react";
import { localeNames, locales, pageAlternates } from "../lib/intl/locales";
import type { Alternates, Locale } from "../lib/intl/locales";
import { useChrome, useLocale } from "./LocaleContext";

// Gewone links (geen <Link>): bij een andere taal laadt de hele pagina opnieuw, zodat <html lang> klopt.
// Bestaat de pagina niet in een taal, dan gaat de link naar de startpagina in die taal.
function Links({ alternates }: { alternates?: Alternates }) {
  const current = useLocale();
  const home = pageAlternates("home") as Record<Locale, string>;
  return (
    <ul>
      {locales.map((l) => (
        <li key={l}>
          <a
            href={alternates?.[l] ?? home[l]}
            hrefLang={l}
            lang={l}
            aria-current={l === current ? "true" : undefined}
          >
            {localeNames[l]}
          </a>
        </li>
      ))}
    </ul>
  );
}
export function LanguageMenu({ alternates }: { alternates?: Alternates }) {
  const locale = useLocale();
  const t = useChrome();
  return (
    <details className="lang-menu">
      <summary aria-label={`${t.language}: ${localeNames[locale]}`}>
        <Globe aria-hidden="true" />
        {locale.toUpperCase()}
      </summary>
      <Links alternates={alternates} />
    </details>
  );
}
export function LanguageRow({ alternates }: { alternates?: Alternates }) {
  const t = useChrome();
  return (
    <nav className="lang-row" aria-label={t.language}>
      <Links alternates={alternates} />
    </nav>
  );
}
