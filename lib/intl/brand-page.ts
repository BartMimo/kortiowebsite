// Titel, beschrijving en testgegevens van een anderstalige merkpagina. Zelfde regels als in brand-seo.ts:
// de maand staat alleen in de titel als de code in de laatste 45 dagen in dat land is getest.
import type { Brand } from "../catalog.ts";
import { MONTH_IF_TESTED_WITHIN, onePoint, testedWithin } from "../brand-seo.ts";
import type { Condition, TestEvidence } from "../evidence.ts";
import { intlTag } from "./locales.ts";
import type { IntlLocale } from "./locales.ts";
import { intlText } from "./text.ts";
import type { TestInfo } from "./text.ts";
import type { Test } from "./markets.ts";
import type { CountryTest } from "./country-tests.ts";

const TZ = "Europe/Amsterdam";
export const intlDate = (iso: string, locale: IntlLocale) =>
  new Intl.DateTimeFormat(intlTag[locale], { day: "numeric", month: "long", year: "numeric", timeZone: TZ }).format(
    new Date(iso.slice(0, 10) + "T12:00:00Z"),
  );
// "on 24 December 2026", "on 24 and 25 December 2026" of "between 20 November and 24 December 2026".
export function intlDates(first: string, last: string, locale: IntlLocale): string {
  const [one, two, period] = intlText[locale].when;
  const [a, b] = [first.slice(0, 10), last.slice(0, 10)];
  if (a === b) return one(intlDate(b, locale));
  if (a.slice(0, 7) === b.slice(0, 7) && Number(b.slice(8)) - Number(a.slice(8)) === 1)
    return two(Number(a.slice(8)), intlDate(b, locale));
  const start = intlDate(a, locale);
  return period(a.slice(0, 4) === b.slice(0, 4) ? start.replace(/ (?:de )?\d{4}$/, "") : start, intlDate(b, locale));
}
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
  return countryNames([test.country, ...(test.everywhere ?? test.works).filter((c) => c !== test.country)], locale);
}
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
function countryNames(countries: string[], locale: IntlLocale): string {
  const { country, and } = intlText[locale];
  const names = countries.map((c) => country[c]);
  // Spaans: "Francia e Irlanda", want "y" voor een i-klank wordt "e".
  const word = locale === "es" && /^h?i(?!e)/i.test(names.at(-1) ?? "") ? "e" : and;
  return capital(names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} ${word} ${names.at(-1)}`);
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
  countries: CountryTest | null,
  locale: IntlLocale,
  now = new Date(),
): IntlAnswer | null {
  const info = testInfo(test, locale);
  if (!test || !info) return null;
  const t = intlText[locale].brand;
  const codes = dutchTest?.refused ?? [];
  // Dezelfde code in de andere landen van deze taal: wat kostte die winkelwagen, en waar kregen we geen korting?
  const others = Object.keys(t.countryLabel).filter((c) => c !== test.country);
  const { became } = intlText[locale].category;
  const no = others.filter((c) => countries?.no?.includes(c));
  return {
    question: t.testTitle(brand.name),
    text: onePoint(
      `${t.yes[testedWithin(test.tested, MONTH_IF_TESTED_WITHIN, now) ? 0 : 1]} ${t.testCopy(brand.name, brand.code?.trim() ?? "", offer, info)}`,
    ),
    amounts: [
      [t.testRows[0], info.before],
      [t.testRows[1], info.after],
      [t.testRows[2], info.saved],
    ],
    terms: [
      { label: t.testedRow[0], text: t.testedRow[1](info.date) },
      { label: t.countryRow[0], text: t.countryRow[1](testedCountries(test, locale)) },
      ...others.flatMap((c) => {
        const cart = countries?.yes[c];
        if (!cart) return [];
        const [currency, before, after] = cart;
        const text = `${capital(became(money(before, currency, locale), money(after, currency, locale)))}.`;
        return [{ label: t.countryLabel[c], text }];
      }),
      ...(no.length ? [{ label: t.noRow[0], text: t.noRow[1](countryNames(no, locale)) }] : []),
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
  ];
  const plain = [`${t.titleHead(brand.name, period)} | Kortio`, t.titleHead(brand.name, period), t.titleHead(brand.name, year)];
  return (
    options.find((o) => o.length <= 62) ??
    // Net te lang: liever een korting die Google misschien afkapt dan helemaal geen korting.
    options.find((o) => o.length <= 65) ??
    plain.find((o) => o.length <= 62) ??
    plain[2]
  );
}
// Een zin over onze test in about.json hoort bij de geteste code. Krijgt een merk een andere code, dan vervalt hij.
export const withoutTestSentence = (about: string) =>
  about.replace(/ (?:In our (?:Dutch )?test|In unserem Test|Dans notre test|En nuestra prueba)[^.]*\./, "");
export function intlBrandDescription(brand: Brand, offer: string, info: TestInfo | null, about: string, locale: IntlLocale): string {
  const t = intlText[locale].brand;
  let out = onePoint(t.description(brand.name, offer, info));
  for (const part of [...t.descriptionTail, about])
    if (part && `${out} ${part}`.length <= 158) out = `${out} ${part}`;
  return out;
}
