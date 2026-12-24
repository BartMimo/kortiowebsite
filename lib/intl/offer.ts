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
const suffixes: [RegExp, Words | null][] = [
  [/^(op je bestelling|op alles|met kortio-code)$/, null],
  [
    /^op je eerste bestelling$/,
    { en: "your first order", de: "auf die erste Bestellung", fr: "sur la première commande", es: "en tu primer pedido" },
  ],
  [
    /^(voor|\(?alleen) nieuwe klanten\)?$/,
    { en: "for new customers", de: "für Neukunden", fr: "pour les nouveaux clients", es: "para nuevos clientes" },
  ],
  [/^op sieraden$/, { en: "jewellery", de: "auf Schmuck", fr: "sur les bijoux", es: "en joyas" }],
  [
    /^op triatlonkleding en wetsuits$/,
    {
      en: "tri suits and wetsuits",
      de: "auf Triathlonkleidung und Neoprenanzüge",
      fr: "sur les trifonctions et combinaisons",
      es: "en ropa de triatlón y neoprenos",
    },
  ],
  [
    /^,? ?\(?niet op (alle producten)\)?$/,
    { en: "(not on every product)", de: "(nicht auf alle Produkte)", fr: "(hors certains produits)", es: "(no en todos los productos)" },
  ],
  [
    /^,? ?\(?niet op sale(-artikelen)?\)?$/,
    { en: "(not on sale items)", de: "(nicht auf reduzierte Ware)", fr: "(hors articles soldés)", es: "(no en artículos rebajados)" },
  ],
];
const minimum: Record<IntlLocale, (amount: string) => string> = {
  en: (a) => `when you spend ${a}`,
  de: (a) => `ab ${a}`,
  fr: (a) => `dès ${a}`,
  es: (a) => `desde ${a}`,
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

export function intlOffer(text: string | null | undefined, locale: IntlLocale): string {
  const m = text?.trim().match(/^(\d+(?:[.,]\d+)?%|€ ?\d+(?:[.,]\d+)?)\s*(?:extra\s+)?korting\s*(.*)$/i);
  if (!m) return "";
  const main = off[locale](amount(m[1], locale));
  const rest = m[2].trim().toLowerCase();
  if (!rest) return main;
  const from = rest.match(/^(?:\(?vanaf) (€ ?\d+(?:[.,]\d+)?)\)?$/);
  if (from) return `${main} ${minimum[locale](amount(from[1], locale))}`;
  for (const [pattern, words] of suffixes)
    if (pattern.test(rest)) return words ? `${main} ${words[locale]}` : main;
  return `${main} ${conditions[locale]}`;
}
// Alleen het bedrag, zonder voorwaarde: voor titels.
export function intlOfferShort(text: string | null | undefined, locale: IntlLocale): string {
  const m = text?.trim().match(/^(\d+(?:[.,]\d+)?%|€ ?\d+(?:[.,]\d+)?)\s*(?:extra\s+)?korting/i);
  return m ? off[locale](amount(m[1], locale)) : "";
}
