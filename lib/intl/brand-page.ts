// Titel, beschrijving en testgegevens van een anderstalige merkpagina. Zelfde regels als in brand-seo.ts:
// de maand staat alleen in de titel als de code in de laatste 45 dagen in dat land is getest.
import type { Brand } from "../catalog.ts";
import { MONTH_IF_TESTED_WITHIN, testedWithin } from "../brand-seo.ts";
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
export function alsoWorks(test: Test | null, locale: IntlLocale): string {
  const names = (test?.works ?? []).filter((c) => c !== test?.country).map((c) => intlText[locale].country[c]);
  return names.length < 2
    ? names.join("")
    : `${names.slice(0, -1).join(", ")} ${intlText[locale].and} ${names.at(-1)}`;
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
  let out = t.description(brand.name, offer, info?.date ?? null);
  for (const part of [...t.descriptionTail, about])
    if (part && `${out} ${part}`.length <= 158) out = `${out} ${part}`;
  return out;
}
