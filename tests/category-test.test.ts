import { test } from "node:test";
import assert from "node:assert/strict";
import { categoryOverview } from "../lib/category-test.ts";
import { datesNL } from "../lib/dates.ts";
import { readFileSync } from "node:fs";
import type { TestEvidence } from "../lib/evidence.ts";

const all: Record<string, TestEvidence> = JSON.parse(
  readFileSync(new URL("../lib/test-evidence.json", import.meta.url), "utf8"),
);
const now = new Date("2026-12-26T10:00:00Z");
const brand = (slug: string, over: Record<string, unknown> = {}) =>
  ({
    id: slug,
    name: slug,
    code: all[slug].code,
    discount_text: all[slug].discount,
    last_verified_at: all[slug].tested,
    category_name: "Test",
    ...over,
  }) as any;
const plain = Object.entries(all).filter(
  ([, e]) => e.result === "discount" && e.before && !e.mixed && /^\d+% Korting$/i.test(e.discount),
);

test("the category overview only counts what our own shop test shows", () => {
  const slugs = plain.slice(0, 7).map(([slug]) => slug);
  const view = categoryOverview(slugs.map((s) => brand(s)), now);
  assert.equal(view.direct.length, 7);
  assert.equal(view.signup.length, 0);
  assert.equal(view.seen, 7);
  assert.match(view.text, /Bij allemaal zagen we de korting/);
  // De middelste en de hoogste korting komen uit de gemeten bedragen, niet uit de belofte alleen.
  const values = slugs.map((s) => Number(all[s].discount.match(/^(\d+)%/)![1])).sort((a, b) => a - b);
  assert(
    view.text.includes(`Bij codes die in onze test een vast percentage van de hele winkelwagen afhaalden, was de middelste korting ${values[3]}% en de hoogste ${values[6]}%, bij`),
    view.text,
  );
  for (const row of view.direct) assert.match(row.result, /^[€£$][\d.,]+ werd [€£$][\d.,]+$/);
});

test("old evidence and newsletter discounts never count as seen in the cart", () => {
  const slugs = plain.slice(0, 5).map(([slug]) => slug);
  const later = categoryOverview(slugs.map((s) => brand(s)), new Date("2027-06-01T10:00:00Z"));
  assert.equal(later.seen, 0);
  assert.doesNotMatch(later.text, /zagen we de korting/);
  assert.equal(later.direct[0].result, "nog geen uitslag");
  const mail = categoryOverview([brand(slugs[0], { code: "NIEUWSBRIEF" })], now);
  assert.equal(mail.direct.length, 0);
  assert.equal(mail.signup.length, 1);
  assert.equal(mail.seen, 0);
});

test("only fixed percentages count for the highest discount, and the sentence says so", () => {
  const fixed = plain.slice(0, 5).map(([slug]) => slug);
  const values = fixed.map((s) => Number(all[s].discount.match(/^(\d+)%/)![1]));
  const view = categoryOverview([...fixed, "lookfantastic", "snuggs"].map((s) => brand(s)), now);
  assert(view.text.includes(`een vast percentage van de hele winkelwagen`), view.text);
  assert(view.text.includes(`de hoogste ${Math.max(...values)}%`), view.text);
  // Een hoger percentage op een deel van de bestelling staat er wel bij, met waar het voor geldt.
  assert(
    view.text.includes("Hoger kan ook, op een deel van je bestelling: bij lookfantastic krijg je tot 25% korting op deelnemende producten."),
    view.text,
  );
  // Die zin komt er niet bij een te klein aantal metingen, een code die we niet konden testen of een lager percentage.
  for (const slugs of [fixed, [...fixed.slice(0, 4), "lookfantastic"], [...fixed, "firmoo"], [...fixed, "licentie2go"]])
    assert.doesNotMatch(categoryOverview(slugs.map((s) => brand(s)), now).text, /Hoger kan ook/, slugs.at(-1));
  // Geldt een code maar voor een deel van de winkel, dan is dat niet de hoogste korting op de hele winkelwagen.
  const ten = plain.filter(([, e]) => /^10%/.test(e.discount)).slice(0, 5).map(([slug]) => slug);
  const part = categoryOverview([...ten, "dreame", "vivid-green"].map((s) => brand(s)), now).text;
  assert(part.includes("de hoogste 10%"), part);
  assert.match(part, /Hoger kan ook, .*bij dreame krijg je 20% korting op accessoires en bij vivid-green krijg je 20% korting/);
});

test("offers without a code to paste are listed apart, with the way to get them", () => {
  const fixed = plain.slice(0, 2).map(([slug]) => slug);
  const view = categoryOverview([...fixed, "google-ai", "nike", "karwei"].map((s) => brand(s)), now);
  assert.equal(view.direct.length, 2);
  assert.deepEqual(view.signup.map((r) => r.result).sort(), ["met een studentenaccount", "via de nieuwsbrief", "via een uitnodigingslink"]);
  assert.equal(view.ways, "via de nieuwsbrief, als student of via een link");
});

test("two test days in a row read as two days, not as a period", () => {
  assert.equal(datesNL("2026-12-24", "2026-12-24"), "op 24 december 2026");
  assert.equal(datesNL("2026-12-24", "2026-12-25"), "op 24 en 25 december 2026");
  assert.equal(datesNL("2026-11-20", "2026-12-24"), "tussen 20 november en 24 december 2026");
  assert.equal(datesNL("2026-12-31", "2027-01-01"), "tussen 31 december 2026 en 1 januari 2027");
});
