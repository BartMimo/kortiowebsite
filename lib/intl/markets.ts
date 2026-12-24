// Koppelt de testuitslagen per land (markets.json, gemaakt door ../tools/markten_testen.py) aan een merk.
import type { Brand } from "../catalog.ts";
import { slugify } from "../slug.ts";
import { offerKind } from "../brand-seo.ts";
import aboutJson from "./about.json";
import marketsJson from "../markets.json";
import marketLocales from "../market-locales.json";
import { intlOffer } from "./offer.ts";
import type { IntlLocale } from "./locales.ts";

export type Test = {
  url: string;
  country: string;
  currency: string;
  before: number;
  after: number;
  works: string[];
  urls?: Record<string, string>; // eigen webshop per land, alleen als die afwijkt van url
  tested: string;
};
const markets = marketsJson as unknown as Record<string, { code: string; locales: Partial<Record<IntlLocale, Test>> }>;
const about = aboutJson as Record<string, Partial<Record<IntlLocale, string>>>;
const available = marketLocales as Record<string, string>;

export const inMarket = (brand: Pick<Brand, "name">, locale: IntlLocale) =>
  !!available[slugify(brand.name)]?.split(" ").includes(locale);

// De test telt alleen als het nog dezelfde code is als waarmee getest is.
export function marketTest(brand: Brand, locale: IntlLocale): Test | null {
  const m = markets[slugify(brand.name)];
  return m && m.code === brand.code && offerKind(brand.code) === "code" ? (m.locales[locale] ?? null) : null;
}
export const brandAbout = (brand: Brand, locale: IntlLocale) => about[slugify(brand.name)]?.[locale] ?? "";

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");
// Affiliatelink (Awin): alleen de bestemming aanpassen, en alleen binnen dezelfde webshop. Een ander domein
// (zoals mvolo.de) kan het netwerk weigeren, dan gaat de link rechtstreeks naar de winkel.
export function marketURL(original: string | null, local: string | undefined): string | null {
  if (!local) return original;
  const ued = original?.match(/^(https:\/\/www\.awin1\.com\/.*[?&]ued=)([^&]+)(.*)$/);
  if (ued && host(decodeURIComponent(ued[2])) === host(local))
    return ued[1] + encodeURIComponent(local) + ued[3];
  return local;
}

// Landkeuze op de Engelse pagina. Een code geldt vaak maar in een deel van de landen, vooral buiten de EU.
export const shopCountries = ["US", "GB", "IE", "NL"] as const;
export type ShopCountry = (typeof shopCountries)[number];
export const worksIn = (brand: Brand, locale: IntlLocale, country: string) =>
  !!marketTest(brand, locale)?.works.includes(country);
// Korte regel op de kaart, zodat ook zonder landkeuze te zien is voor wie de code is.
export function regionLabel(brand: Brand): string | null {
  const works = marketTest(brand, "en")?.works;
  if (!works) return null;
  const eu = ["NL", "BE", "DE", "AT", "FR", "ES", "IE"].every((l) => works.includes(l)) ? "EU" : works.some((l) => l !== "US" && l !== "GB") && "parts of the EU";
  const names = [works.includes("US") && "US", works.includes("GB") && "UK", eu].filter(Boolean);
  return names.length === 1 && names[0] !== "parts of the EU" ? `${names[0]} only` : `Works in ${names.join(", ")}`;
}
// Land raden op basis van de tijdzone; de taal van de browser zegt te weinig (veel Nederlanders gebruiken en-US).
export function guessCountry(zone: string): ShopCountry | "" {
  if (zone === "Europe/London") return "GB";
  if (zone === "Europe/Dublin") return "IE";
  return /^(US\/|Pacific\/Honolulu|America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Detroit|Anchorage|Boise|Indiana|Kentucky|Juneau))/.test(zone) ? "US" : "";
}

// Hetzelfde merk, met link en korting voor deze taal. category_name blijft de naam uit de database.
export function localizeBrand(brand: Brand, locale: IntlLocale, country = ""): Brand {
  const local = markets[slugify(brand.name)]?.locales[locale];
  return {
    ...brand,
    discount_text: intlOffer(brand.discount_text, locale),
    website_url: marketURL(brand.website_url, local?.urls?.[country] ?? local?.url),
  };
}
// Verwante merken met een pagina in deze taal. Pagina en build gebruiken dezelfde lijst (zie prerender.mjs).
export function relatedInMarket(brand: Brand, brands: Brand[], locale: IntlLocale): Brand[] {
  const all = brands.filter((b) => b.id !== brand.id && inMarket(b, locale));
  const same = all.filter((b) => b.category_name === brand.category_name);
  // Kleine categorie: vul aan, zodat elke merkpagina genoeg links krijgt.
  return [...same, ...(same.length < 4 ? all.filter((b) => !same.includes(b)) : [])]
    .sort((a, b) => Number(same.includes(b)) - Number(same.includes(a)) || rotate(brand, a) - rotate(brand, b))
    .slice(0, 8)
    .map((b) => localizeBrand(b, locale));
}
// Vaste maar per merk andere volgorde: anders linken alle pagina's naar dezelfde acht merken.
const position = (b: Brand) => [...slugify(b.name)].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 9973, 7);
const rotate = (from: Brand, b: Brand) => (position(b) - position(from) + 9973) % 9973;
