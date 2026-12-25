// Talen van de site. Nederlands staat op de hoofdadressen (/ en /m/<merk>) en verandert niet; de andere
// talen staan in een eigen map met eigen woorden in het adres. Bestaande adressen nooit hernoemen.
export const locales = ["nl", "en", "de", "fr", "es"] as const;
export type Locale = (typeof locales)[number];
export type IntlLocale = Exclude<Locale, "nl">;
export const intlLocales: IntlLocale[] = ["en", "de", "fr", "es"];
export type Alternates = Partial<Record<Locale, string>>;

export const localeNames: Record<Locale, string> = {
  nl: "Nederlands",
  en: "English",
  de: "Deutsch",
  fr: "Français",
  es: "Español",
};
export const intlTag: Record<Locale, string> = {
  nl: "nl-NL",
  en: "en-GB",
  de: "de-DE",
  fr: "fr-FR",
  es: "es-ES",
};

export const paths = {
  nl: {
    home: "/",
    brand: "/m",
    category: "/kortingscodes",
    guide: "/kortingscode-gebruiken",
    about: "/over-kortio",
    privacy: "/privacy",
  },
  en: {
    home: "/en",
    brand: "/en/discount-code",
    category: "/en/discount-codes",
    guide: "/en/how-to-use-a-discount-code",
    about: "/en/about",
    privacy: "/en/privacy",
  },
  de: {
    home: "/de",
    brand: "/de/gutscheincode",
    category: "/de/gutscheine",
    guide: "/de/gutscheincode-einloesen",
    about: "/de/ueber-uns",
    privacy: "/de/datenschutz",
  },
  fr: {
    home: "/fr",
    brand: "/fr/code-promo",
    category: "/fr/codes-promo",
    guide: "/fr/utiliser-un-code-promo",
    about: "/fr/a-propos",
    privacy: "/fr/confidentialite",
  },
  es: {
    home: "/es",
    brand: "/es/codigo-descuento",
    category: "/es/codigos-descuento",
    guide: "/es/como-usar-un-codigo-descuento",
    about: "/es/sobre-kortio",
    privacy: "/es/privacidad",
  },
} satisfies Record<Locale, Record<string, string>>;

// Dezelfde vaste pagina in alle talen (home, uitleg, over ons).
export function pageAlternates(page: "home" | "guide" | "about" | "privacy"): Alternates {
  return Object.fromEntries(locales.map((l) => [l, paths[l][page]]));
}

// Categoriepagina's per taal, alleen waar genoeg merken zijn (anders een dunne pagina). De sleutel is
// de categorienaam in Supabase, de waarde het laatste deel van het adres.
export const intlCategorySlugs: Record<string, Alternates> = {
  Mode: { nl: "mode", en: "fashion", de: "mode", fr: "mode", es: "moda" },
  Beauty: { nl: "beauty", en: "beauty", de: "beauty" },
  Wonen: { nl: "wonen", en: "home", de: "wohnen" },
  Sport: { nl: "sport", en: "sport" },
};
export function categoryPath(dbName: string | null | undefined, locale: Locale): string | null {
  const slug = dbName ? intlCategorySlugs[dbName]?.[locale] : undefined;
  return slug ? `${paths[locale].category}/${slug}` : null;
}
export function categoryAlternates(dbName: string): Alternates | undefined {
  const slugs = intlCategorySlugs[dbName];
  if (!slugs) return undefined;
  return Object.fromEntries(
    Object.entries(slugs).map(([l, slug]) => [l, `${paths[l as Locale].category}/${slug}`]),
  );
}
export function brandAlternates(slug: string, available: string | undefined): Alternates | undefined {
  if (!available) return undefined;
  return Object.fromEntries(
    ["nl", ...available.split(" ")].map((l) => [l, `${paths[l as Locale].brand}/${slug}`]),
  );
}
// Voor bezoekers met een andere taal: Engels als dat er is, anders Nederlands.
export const xDefault = (a: Alternates) => a.en ?? a.nl;
// In welke winkel is de app in de landen van deze taal te downloaden? Alleen dan verschijnt die appknop.
// Google Play: 4.1.0 live in alle acht landen (gecontroleerd 25 december 2026). Apple: 4.1.0 wacht nog op
// goedkeuring; zet ios per taal op true zodra de app daar in de App Store staat.
export const appAvailable: Record<Locale, { ios: boolean; android: boolean }> = {
  nl: { ios: true, android: true },
  en: { ios: false, android: true },
  de: { ios: false, android: true },
  fr: { ios: false, android: true },
  es: { ios: false, android: true },
};
