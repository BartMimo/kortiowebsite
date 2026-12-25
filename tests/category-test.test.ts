import { test } from "node:test";
import assert from "node:assert/strict";
import { categoryOverview } from "../lib/category-test.ts";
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
  assert(view.text.includes(`De middelste korting was ${values[3]}%.`), view.text);
  assert(view.text.includes(`De hoogste was ${values[6]}%`), view.text);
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
