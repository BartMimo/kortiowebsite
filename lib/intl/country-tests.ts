// Wat dezelfde code in andere landen deed: gemeten bedragen, en landen waar we geen korting kregen. Gemaakt door
// ../tools/markten_testen.py. Alleen importeren op de anderstalige merkpagina's en in de build.
import type { Brand } from "../catalog.ts";
import { testedWithin } from "../dates.ts";
import { slugify } from "../slug.ts";
import { EVIDENCE_DAYS } from "../test-evidence.ts";
import data from "./country-tests.json" with { type: "json" };

export type CountryTest = {
  code: string;
  tested: string;
  yes: Record<string, [currency: string, before: number, after: number]>;
  no?: string[];
};
const tests = data as unknown as Record<string, CountryTest>;

export function countryTest(brand: Pick<Brand, "name" | "code">, now = new Date()): CountryTest | null {
  const found = tests[slugify(brand.name)];
  return found && found.code.toLowerCase() === brand.code?.trim().toLowerCase() && testedWithin(found.tested, EVIDENCE_DAYS, now)
    ? found
    : null;
}
