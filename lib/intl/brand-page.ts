// Titel, beschrijving en testgegevens van een anderstalige merkpagina. Zelfde regels als in brand-seo.ts:
// de maand staat alleen in de titel als de code in de laatste 45 dagen in dat land is getest.
import type { Brand } from "../catalog.ts";
import { MONTH_IF_TESTED_WITHIN, testedWithin } from "../brand-seo.ts";
import type { Condition, TestEvidence } from "../evidence.ts";
import { intlTag } from "./locales.ts";
import type { IntlLocale } from "./locales.ts";
import { intlText } from "./text.ts";
import type { TestInfo } from "./text.ts";
import type { Test } from "./markets.ts";

const TZ = "Europe/Amsterdam";
export const intlDate = (iso: string, locale: IntlLocale) =>
  new Intl.DateTimeFormat(intlTag[locale], { day: "numeric", month: "long", year: "numeric", timeZone: TZ }).format(
    new Date(iso.slice(0, 10) + "T12:00:00Z"),
  );
export const intlYear = (now = new Date()) =>
  new Intl.DateTimeFormat("en-GB", { year: "numeric", timeZone: TZ }).format(now);
const money = (n: number, currency: string, locale: IntlLocale) =>
  new Intl.NumberFormat(intlTag[locale], { style: "currency", currency, currencyDisplay: "narrowSymbol" }).format(n);

export function testInfo(test: Test | null, locale: IntlLocale): TestInfo | null {
  if (!test) return null;
  return {
    date: intlDate(test.tested, locale),
    country: intlText[locale].country[test.country],
    before: money(test.before, test.currency, locale),
    after: money(test.after, test.currency, locale),
    saved: money(test.before - test.after, test.currency, locale),
  };
}
// "Germany, Austria and the Netherlands": het geteste land eerst, daarna waar de code ook werkte.
export function testedCountries(test: Test, locale: IntlLocale): string {
  const { country, and } = intlText[locale];
  const names = [test.country, ...test.works.filter((c) => c !== test.country)].map((c) => country[c]);
  const list = names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} ${and} ${names.at(-1)}`;
  return list.charAt(0).toUpperCase() + list.slice(1);
}

// Zelfde opzet als brandAnswer voor de Nederlandse pagina: één hele zin met code, korting, merk en bedragen,
// de testdatum in een eigen regel. Geweigerde codes komen uit onze test in de Nederlandse winkel.
export type IntlAnswer = {
  question: string;
  text: string;
  amounts: [label: string, amount: string][];
  terms: Condition[];
  refused: { intro: string; codes: string[] } | null;
};
export function intlAnswer(
  brand: Pick<Brand, "name" | "code">,
  offer: string,
  test: Test | null,
  dutchTest: TestEvidence | null,
  locale: IntlLocale,
  now = new Date(),
): IntlAnswer | null {
  const info = testInfo(test, locale);
  if (!test || !info) return null;
  const t = intlText[locale].brand;
  const codes = dutchTest?.refused ?? [];
  return {
    question: t.testTitle(brand.name),
    text: `${t.yes[testedWithin(test.tested, MONTH_IF_TESTED_WITHIN, now) ? 0 : 1]} ${t.testCopy(brand.name, brand.code?.trim() ?? "", offer, info)}`,
    amounts: [
      [t.testRows[0], info.before],
      [t.testRows[1], info.after],
      [t.testRows[2], info.saved],
    ],
    terms: [
      { label: t.testedRow[0], text: t.testedRow[1](info.date) },
      { label: t.countryRow[0], text: t.countryRow[1](testedCountries(test, locale)) },
    ],
    refused: codes.length ? { intro: t.refused(codes.length), codes } : null,
  };
}
export function intlBrandTitle(brand: Brand, short: string, test: Test | null, locale: IntlLocale, now = new Date()): string {
  const t = intlText[locale].brand;
  const recent = testedWithin(test?.tested, MONTH_IF_TESTED_WITHIN, now);
  const period = new Intl.DateTimeFormat(intlTag[locale], {
    ...(recent ? { month: "long" } : {}),
    year: "numeric",
    timeZone: TZ,
  })
    .format(now)
    .replace(" de ", " ");
  const year = intlYear(now);
  const colon = locale === "fr" ? " : " : ": ";
  const options = [
    ...(short ? [`${t.titleHead(brand.name, period)}${colon}${short} | Kortio`, `${t.titleHead(brand.name, period)}${colon}${short}`] : []),
    ...(short ? [`${t.titleHead(brand.name, year)}${colon}${short}`] : []),
    `${t.titleHead(brand.name, period)} | Kortio`,
    t.titleHead(brand.name, period),
    t.titleHead(brand.name, year),
  ];
  return options.find((o) => o.length <= 62) ?? options[options.length - 1];
}
export function intlBrandDescription(brand: Brand, offer: string, info: TestInfo | null, about: string, locale: IntlLocale): string {
  const t = intlText[locale].brand;
  let out = t.description(brand.name, offer, info);
  for (const part of [...t.descriptionTail, about])
    if (part && `${out} ${part}`.length <= 158) out = `${out} ${part}`;
  return out;
}
