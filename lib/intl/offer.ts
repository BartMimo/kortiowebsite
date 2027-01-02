// Vertaalt de Nederlandse kortingstekst uit de database ("10% Korting op je eerste bestelling").
// Alleen bekende voorwaarden worden vertaald. Bij een onbekende voorwaarde staat er "voorwaarden gelden":
// zo verdwijnt een beperking nooit ongemerkt.
import type { IntlLocale } from "./locales.ts";

const NB = "\u00a0";
type Words = Record<IntlLocale, string>;
const off: Record<IntlLocale, (amount: string) => string> = {
  en: (a) => `${a} off`,
  de: (a) => `${a} Rabatt`,
  fr: (a) => `${a} de réduction`,
  es: (a) => `${a} de descuento`,
};
// "10% Extra korting op sale": bovenop de prijs in de uitverkoop.
const extraOff: typeof off = {
  en: (a) => `${a} extra off`,
  de: (a) => `${a} Extra-Rabatt`,
  fr: (a) => `${a} de réduction supplémentaire`,
  es: (a) => `${a} de descuento adicional`,
};
// Per voorwaarde: hoe hij achter de korting staat, en een korte vorm voor de titel (%a = het bedrag). In de titel blijft
// een beperking ook staan: "10% off" mag alleen als er geen is. Zelfde regel als shortOffers in ../brand-seo.ts.
const suffixes: [RegExp, Words | null, Words?][] = [
  // De laatste twee: in onze test gaf de code ook op een ander product korting, dus dat is geen beperking.
  [/^(op je bestelling|op alles|met kortio-code|op schoenen en kleding|op uitwisbare notitieboeken)$/, null],
  [
    /^op je eerste bestelling$/,
    { en: "your first order", de: "auf die erste Bestellung", fr: "sur la première commande", es: "en tu primer pedido" },
    { en: "%a off 1st order", de: "%a auf 1. Bestellung", fr: "%a sur la 1re commande", es: "%a en tu 1er pedido" },
  ],
  [
    /^(voor|\(?alleen) nieuwe klanten\)?$/,
    { en: "for new customers", de: "für Neukunden", fr: "pour les nouveaux clients", es: "para nuevos clientes" },
    { en: "%a off, new customers", de: "%a für Neukunden", fr: "%a, nouveaux clients", es: "%a, nuevos clientes" },
  ],
  [
    /^\(nieuwe klanten, op onder meer norton, mcafee en nordvpn\)$/,
    {
      en: "for new customers (not on every product)",
      de: "für Neukunden (nicht auf alle Produkte)",
      fr: "pour les nouveaux clients (hors certains produits)",
      es: "para nuevos clientes (no en todos los productos)",
    },
    { en: "%a off, new customers", de: "%a für Neukunden", fr: "%a, nouveaux clients", es: "%a, nuevos clientes" },
  ],
  [
    /^op (losse )?pods$/,
    { en: "pods", de: "auf Pods", fr: "sur les pods", es: "en pods" },
    { en: "%a off pods", de: "%a auf Pods", fr: "%a sur les pods", es: "%a en pods" },
  ],
  [
    /^op sale$/,
    { en: "sale items", de: "auf reduzierte Ware", fr: "sur les articles soldés", es: "en artículos rebajados" },
    { en: "%a extra off sale", de: "%a extra auf Sale", fr: "%a en plus sur les soldes", es: "%a extra en rebajas" },
  ],
  [
    /^op sale vanaf 2 artikelen$/,
    {
      en: "sale items when you buy 2 or more",
      de: "auf reduzierte Ware ab 2 Artikeln",
      fr: "sur les articles soldés dès 2 articles",
      es: "en artículos rebajados a partir de 2 artículos",
    },
    { en: "%a extra off 2+ sale items", de: "%a extra ab 2 Sale-Artikeln", fr: "%a en plus dès 2 soldes", es: "%a extra desde 2 rebajas" },
  ],
  [
    /^op sieraden$/,
    { en: "jewellery", de: "auf Schmuck", fr: "sur les bijoux", es: "en joyas" },
    { en: "%a off jewellery", de: "%a auf Schmuck", fr: "%a sur les bijoux", es: "%a en joyas" },
  ],
  [
    /^op triatlonkleding en wetsuits$/,
    {
      en: "tri suits and wetsuits",
      de: "auf Triathlonkleidung und Neoprenanzüge",
      fr: "sur les trifonctions et combinaisons",
      es: "en ropa de triatlón y neoprenos",
    },
    { en: "%a off triathlon wear", de: "%a auf Triathlonkleidung", fr: "%a sur le triathlon", es: "%a en triatlón" },
  ],
  [
    /^,? ?\(?niet op (alle producten)\)?$/,
    { en: "(not on every product)", de: "(nicht auf alle Produkte)", fr: "(hors certains produits)", es: "(no en todos los productos)" },
    { en: "%a off selected items", de: "%a auf ausgewählte Artikel", fr: "%a sur une sélection", es: "%a en una selección" },
  ],
  [
    /^,? ?\(?niet op sale(-artikelen)?\)?$/,
    { en: "(not on sale items)", de: "(nicht auf reduzierte Ware)", fr: "(hors articles soldés)", es: "(no en artículos rebajados)" },
    { en: "%a off, not on sale", de: "%a, nicht auf Sale", fr: "%a hors soldes", es: "%a, no en rebajas" },
  ],
];
const minimum: Record<IntlLocale, (amount: string) => string> = {
  en: (a) => `when you spend ${a}`,
  de: (a) => `ab ${a}`,
  fr: (a) => `dès ${a}`,
  es: (a) => `en pedidos a partir de ${a}`,
};
const minimumShort: typeof minimum = {
  en: (a) => `%a off over ${a}`,
  de: (a) => `%a ab ${a}`,
  fr: (a) => `%a dès ${a}`,
  es: (a) => `%a desde ${a}`,
};
const conditions: Words = {
  en: "(conditions apply)",
  de: "(Bedingungen beachten)",
  fr: "(sous conditions)",
  es: "(con condiciones)",
};

function amount(raw: string, locale: IntlLocale): string {
  const n = raw.replace(/[€%\s]/g, "");
  if (raw.includes("%")) return locale === "en" ? `${n}%` : `${n}${NB}%`;
  return locale === "en" ? `€${n}` : `${n}${NB}€`;
}

function parse(text: string | null | undefined, locale: IntlLocale) {
  const m = text?.trim().match(/^(\d+(?:[.,]\d+)?%|€ ?\d+(?:[.,]\d+)?)\s*(extra\s+)?korting\s*(.*)$/i);
  if (!m) return null;
  const rest = m[3].trim().toLowerCase();
  const from = rest.match(/^(?:\(?vanaf) (€ ?\d+(?:[.,]\d+)?)\)?$/)?.[1];
  return {
    sum: amount(m[1], locale),
    main: (m[2] ? extraOff : off)[locale](amount(m[1], locale)),
    from: from && amount(from, locale),
    known: rest ? suffixes.find(([pattern]) => pattern.test(rest)) : ([/^$/, null] as (typeof suffixes)[number]),
  };
}
export function intlOffer(text: string | null | undefined, locale: IntlLocale): string {
  const offer = parse(text, locale);
  if (!offer) return "";
  const { main, from, known } = offer;
  if (from) return `${main} ${minimum[locale](from)}`;
  if (!known) return `${main} ${conditions[locale]}`;
  return known[1] ? `${main} ${known[1][locale]}` : main;
}
// Voor de titel: zo kort mogelijk, maar met de beperking erbij. Leeg bij een voorwaarde die we niet kennen.
export function intlOfferShort(text: string | null | undefined, locale: IntlLocale): string {
  const offer = parse(text, locale);
  if (!offer) return "";
  const { sum, main, from, known } = offer;
  if (from) return minimumShort[locale](from).replace("%a", sum);
  if (!known) return "";
  return known[2] ? known[2][locale].replace("%a", sum) : main;
}
