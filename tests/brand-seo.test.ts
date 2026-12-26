import { test } from "node:test";
import assert from "node:assert/strict";
import {
  brandDescription,
  brandTitle,
  isPlainCode,
  offerKind,
  offerText,
  onePoint,
  relatedBrands,
  shortOffers,
  splitOffer,
  studentService,
  theCode,
  titlePeriod,
} from "../lib/brand-seo.ts";
import { brandContent } from "../lib/brand-content.ts";
import { categoryPages } from "../lib/categories.ts";

const now = new Date("2026-11-27T10:00:00Z");
const brand = (over: Record<string, unknown> = {}) =>
  ({
    id: "1",
    name: "Bamigo",
    discount_text: "€10 Korting",
    code: "X",
    website_url: null,
    primary_category_id: "mode",
    is_featured: false,
    is_temporary: false,
    valid_from: null,
    valid_until: null,
    url_image: null,
    last_verified_at: null,
    category_name: "Mode",
    ...over,
  }) as any;

test("newsletter and student offers are not treated as a code", () => {
  assert.equal(offerKind("WELKOM10"), "code");
  assert.equal(offerKind("Schrijf je in bij de nieuwsbrief"), "newsletter");
  assert.equal(offerKind("VIA UNIDAYS"), "student");
  assert.equal(offerKind("UNIDAYS_NL26"), "code");
  const text = brandDescription(brand({ code: "Schrijf je in bij de nieuwsbrief" }), undefined, now);
  assert.match(text, /nieuwsbrief/);
  assert.doesNotMatch(text, /gekopieerd/);
});

test("offer text keeps capitals that matter and lowercases the rest", () => {
  assert.equal(offerText("20% Korting (PLUS-members)"), "20% korting (PLUS-members)");
  assert.equal(
    offerText("15% Extra korting op geselecteerde ASICS"),
    "15% extra korting op geselecteerde ASICS",
  );
  assert.equal(offerText("10% Korting op Nike", ["Nike"]), "10% korting op Nike");
  assert.equal(offerText("15% Korting op Apple-accessoires"), "15% korting op Apple-accessoires");
  assert.equal(
    offerText("10% Korting op L'Oréal Paris (in de app)"),
    "10% korting op L'Oréal Paris (in de app)",
  );
  assert.equal(
    offerText("20% Studentenkorting (Alleen studenten) via UNiDAYS"),
    "20% studentenkorting (alleen studenten) via UNiDAYS",
  );
  assert.equal(offerText(null), "");
});

test("a sentence or an offer is not a code to paste", () => {
  assert(isPlainCode("WELKOM10"));
  for (const code of [null, "", "Schrijf je in bij de nieuwsbrief", "VIA UNIDAYS", "Klik op Website voor de link"])
    assert(!isPlainCode(code), String(code));
});

test("the short offer in a title keeps who or what the discount is for", () => {
  const cases: [string, string, string[]][] = [
    ["10% Korting", "X", ["10% korting"]],
    ["10% Korting op je bestelling", "X", ["10% korting"]],
    ["10% Korting op je eerste bestelling", "X", ["10% op 1e bestelling"]],
    ["10% Korting voor nieuwe klanten", "X", ["10% voor nieuwe klanten"]],
    ["15% Korting op je bestelling", "Schrijf je in bij de nieuwsbrief", ["15% via nieuwsbrief"]],
    ["15% Studentenkorting", "VIA UNIDAYS", ["15% voor studenten"]],
    ["20% Korting, niet op alle producten", "X", ["20%, niet op alles"]],
    ["10% Korting op accessoires", "X", ["10% op accessoires"]],
    ["10% Korting (alleen in de app)", "X", ["10%, alleen in de app"]],
    ["15% Extra korting op geselecteerde ASICS", "X", ["15% extra op geselecteerde ASICS"]],
    ["Gratis eerste proefdruk", "X", []],
  ];
  for (const [discount, code, expected] of cases) assert.deepEqual(shortOffers(discount, code), expected, discount);
});

test("month only in the title when the code was tested in the last 45 days (besluit Bart)", () => {
  assert.equal(titlePeriod({ last_verified_at: "2026-11-20" }, now), "november 2026");
  assert.equal(titlePeriod({ last_verified_at: "2026-10-14" }, now), "november 2026");
  assert.equal(titlePeriod({ last_verified_at: "2026-10-01" }, now), "2026");
  assert.equal(titlePeriod({ last_verified_at: null }, now), "2026");
});

test("brand titles lead with the search term, stay short and keep conditions", () => {
  assert.equal(
    brandTitle(brand({ last_verified_at: "2026-11-25" }), now),
    "Bamigo kortingscode november 2026: €10 korting | Kortio",
  );
  assert.equal(brandTitle(brand(), now), "Bamigo kortingscode 2026: €10 korting | Kortio");
  const happy = brandTitle(
    brand({ name: "Happy Size", discount_text: "20% Korting (PLUS-members)" }),
    now,
  );
  assert(happy.length <= 62, happy);
  assert.match(happy, /^Happy Size kortingscode 2026: 20% korting \(PLUS-members\)/);
  assert.match(brandTitle(brand({ name: "16/08", discount_text: "10% Korting" }), now), /^16\/08 \(1608\) kortingscode 2026/);
  // Een korting via de nieuwsbrief is geen losse code; dat staat er dus bij.
  assert.equal(
    brandTitle(brand({ name: "Loavies", discount_text: "15% Korting", code: "Schrijf je in bij de nieuwsbrief" }), now),
    "Loavies kortingscode 2026: 15% via nieuwsbrief | Kortio",
  );
  // Gaf de code bij de laatste test geen korting, dan belooft de titel die niet.
  const none = { code: "X", discount: "€10 Korting", tested: "2026-11-25", result: "none" } as const;
  assert.equal(
    brandTitle(brand({ last_verified_at: "2026-11-25" }), now, none),
    "Bamigo kortingscode november 2026 | Kortio",
  );
  for (const name of ["Smartphonehoesjes.nl", "Hippe Geboortekaartjes", "All4running"])
    assert(
      brandTitle(brand({ name, discount_text: "15% Extra korting op geselecteerde ASICS" }), now)
        .length <= 65,
    );
});

test("descriptions show the test result, a brand fact and fit in 160 characters", () => {
  const aybl = brand({ name: "AYBL", discount_text: "10% Korting", last_verified_at: "2026-11-20" });
  const evidence = { code: "X", discount: "10% Korting", tested: "2026-11-20", result: "discount", before: 40, after: 36 } as const;
  const d = brandDescription(aybl, brandContent["aybl"], now, evidence);
  assert(d.length <= 160, d);
  assert.match(d, /^AYBL kortingscode voor 10% korting, door ons getest: €40,00 werd €36,00\./);
  assert.doesNotMatch(d, /20\d\d/);
  assert.match(brandDescription(aybl, undefined, now), /^AYBL kortingscode voor 10% korting, door ons getest\. /);
  // Was de korting maar op een deel van de winkelwagen, dan geen los bedrag in Google.
  assert.doesNotMatch(brandDescription(aybl, undefined, now, { ...evidence, mixed: true }), /werd/);
  // Geen korting gezien of niet te testen: dat staat er eerlijk bij.
  assert.doesNotMatch(brandDescription(aybl, undefined, now, { ...evidence, result: "none" }), /door ons getest/);
  assert.doesNotMatch(brandDescription(aybl, undefined, now, { ...evidence, result: "untested" }), /door ons getest/);
  for (const [slug, content] of Object.entries(brandContent)) {
    const text = brandDescription(brand({ name: slug }), content, now);
    assert(text.length <= 160, `${slug}: ${text.length}`);
  }
});

test("related brands: same category, new brands first, and every brand gets links", () => {
  const names = "Aap Beer Cavia Das Egel Fazant Geit Haas Inktvis Jakhals Kat Leeuw Mier Neushoorn Otter Panda".split(" ");
  const list = names.map((name, i) =>
    brand({ id: String(i), name, created_at: i === 5 ? "2026-11-20T10:00:00Z" : "2025-01-01T10:00:00Z" }),
  );
  const other = brand({ id: "99", name: "Ander", category_name: "Sport" });
  const all = [other, ...list];
  const linked = new Set<string>();
  for (const b of list) {
    const related = relatedBrands(b, all, 8, now);
    assert.equal(related.length, 8);
    assert.equal(new Set(related.map((x) => x.id)).size, 8);
    assert(!related.includes(b) && !related.includes(other));
    if (b.name !== "Fazant") assert.equal(related[0].name, "Fazant", "net toegevoegd merk staat vooraan");
    for (const x of related) linked.add(x.name);
    // De gebouwde pagina kent alleen dit merk en zijn rijtje: daar moet hetzelfde uit komen.
    assert.deepEqual(relatedBrands(b, [b, ...related], 8, now).map((x) => x.id), related.map((x) => x.id));
  }
  assert.equal(linked.size, names.length, "geen merk zonder links");
  const loose = [brand({ id: "a", category_name: null }), brand({ id: "b", category_name: null })];
  assert.deepEqual(relatedBrands(loose[0], loose), []);
});

test("brand facts are complete sentences with a source on the brand's own site", () => {
  for (const [slug, c] of Object.entries(brandContent)) {
    for (const fact of [c.shipping, c.returns, ...(c.savings ?? [])].filter(Boolean)) {
      assert.match(fact!.text, /[.!?]$/, `${slug}: ${fact!.text}`);
      assert.match(fact!.source, /^https:\/\//, `${slug}: source`);
    }
    if (c.about) assert(c.about.length >= 60 && c.about.length <= 400, `${slug}: about length`);
  }
});

test("category pages have unique slugs and their own copy", () => {
  const slugs = categoryPages.map((c) => c.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const c of categoryPages) {
    assert.match(c.heading, /^Kortingscodes voor /);
    assert(c.faq.length >= 2);
  }
});

test("an invitation link is not a code, and a student offer names the right service", () => {
  assert.equal(offerKind("Klik op Website voor de link"), "link");
  assert.equal(isPlainCode("Klik op Website voor de link"), false);
  assert.equal(studentService("VIA SHEERID"), "SheerID");
  assert.equal(studentService("VIA UNIDAYS"), "UNiDAYS");
  assert.equal(studentService("VIA STUDENT BEANS"), "Student Beans");
  assert.equal(studentService("UNIDAYS_NL26"), null);
  const nike = brandDescription(brand({ name: "Nike", code: "VIA SHEERID", discount_text: "10% Studentenkorting (Alleen studenten)" }), undefined, now);
  assert.match(nike, /^Nike kortingscode: 10% studentenkorting, via SheerID\./);
});

test("a limit on the offer stays, but not in the middle of a sentence", () => {
  assert.deepEqual(splitOffer("20% korting, niet op alle producten"), ["20% korting", "niet op alle producten"]);
  assert.deepEqual(splitOffer("10% korting (nieuwe klanten, o.a. Norton)"), ["10% korting", "voor nieuwe klanten, o.a. Norton"]);
  assert.deepEqual(splitOffer("5% korting met Kortio-code"), ["5% korting", ""]);
  assert.deepEqual(splitOffer("15% korting op pods"), ["15% korting op pods", ""]);
});

test("brand names with an article or a full stop still read well", () => {
  assert.equal(theCode("Mr Marvis"), "de Mr Marvis kortingscode");
  assert.equal(theCode("De Sieraden Concurrent"), "de kortingscode van De Sieraden Concurrent");
  assert.equal(theCode("The Jeweller", "actiecode"), "de actiecode van The Jeweller");
  assert.equal(onePoint("15% korting bij Shop at Lot.. Door ons getest."), "15% korting bij Shop at Lot. Door ons getest.");
});

test("the title uses the real brand name when it fits, and an alias only when it doesn't", () => {
  const title = brandTitle(brand({ name: "It's a Present", discount_text: "10% Korting", last_verified_at: "2026-11-20" }), now);
  assert.match(title, /It's a Present/);
  assert(title.length <= 62, title);
});
