import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { brandAnswer } from "../lib/brand-answer.ts";
import { displayName } from "../lib/brand-aliases.ts";
import { brandDescription, brandTitle, dateNL, offerText } from "../lib/brand-seo.ts";
import { slugify } from "../lib/slug.ts";
import { amounts, conditions, plainAmounts } from "../lib/evidence.ts";
import type { TestEvidence } from "../lib/evidence.ts";
import { testEvidence } from "../lib/test-evidence.ts";
import { siteOffer } from "../lib/site-offers.ts";

const all: Record<string, TestEvidence> = JSON.parse(
  readFileSync(new URL("../lib/test-evidence.json", import.meta.url), "utf8"),
);
const now = new Date("2026-12-26T10:00:00Z");
const brandOf = (name: string, e: Partial<TestEvidence>, over: Record<string, unknown> = {}) =>
  ({
    id: name,
    name,
    code: e.code ?? "X",
    discount_text: e.discount ?? "10% Korting",
    website_url: null,
    primary_category_id: null,
    is_featured: false,
    is_temporary: false,
    valid_from: null,
    valid_until: null,
    url_image: null,
    last_verified_at: e.result === "untested" ? null : (e.tested ?? null),
    category_name: null,
    ...over,
  }) as any;

test("every test in the file is complete and the amounts match the discount we show", () => {
  for (const [slug, e] of Object.entries(all)) {
    assert.match(e.tested, /^20\d\d-\d\d-\d\d$/, slug);
    assert(["discount", "none", "untested", "offer", "same"].includes(e.result), slug);
    assert(!e.refused?.some((c) => c.toLowerCase() === e.code.toLowerCase()), `${slug}: eigen code bij geweigerd`);
    assert.equal(new Set(e.refused ?? []).size, e.refused?.length ?? 0, `${slug}: dubbele geweigerde code`);
    if (e.before === undefined && e.after === undefined) continue;
    assert(e.before! > 0 && e.after! < e.before!, `${slug}: bedragen`);
    const percent = Number(e.discount.match(/^(\d+(?:[.,]\d+)?)%/)?.[1]?.replace(",", "."));
    const euro = Number(e.discount.match(/^€ ?(\d+(?:[.,]\d+)?)/)?.[1]?.replace(",", "."));
    const saved = e.before! - e.after!;
    const matches = percent
      ? Math.abs((saved / e.before!) * 100 - percent) <= 1
      : euro
        ? Math.abs(saved - euro) <= 0.05
        : false;
    // Klopt het bedrag niet rechtstreeks met de korting, dan moet er staan waarom.
    assert(matches || e.note || e.what || e.mixed, `${slug}: ${e.before} -> ${e.after} past niet bij ${e.discount}`);
  }
});

test("evidence only counts for the same code, the same discount and a recent test", () => {
  const [slug, e] = Object.entries(all).find(([, x]) => x.result === "discount" && x.before)!;
  const name = slug;
  assert(testEvidence(brandOf(name, e), now));
  assert.equal(testEvidence(brandOf(name, { ...e, code: `${e.code}X` }), now), null);
  assert.equal(testEvidence(brandOf(name, { ...e, discount: "99% Korting" }), now), null);
  assert.equal(testEvidence(brandOf(name, e), new Date("2027-06-01T10:00:00Z")), null);
  assert.equal(testEvidence(brandOf("Bestaat niet", e), now), null);
});

test("a result without a discount stays until the next test, so an old promise never comes back", () => {
  const later = new Date("2027-06-01T10:00:00Z");
  for (const slug of ["mim-amsterdam", "geurwolkje", "marley-spoon", "picnic", "rituals"]) {
    const brand = brandOf(slug, all[slug]);
    assert(testEvidence(brand, later), slug);
    const answer = brandAnswer(brand, offerText(all[slug].discount), testEvidence(brand, later), later);
    assert.doesNotMatch(answer.text, /^Ja|Bij onze laatste test wel/, slug);
    // Is de code daarna wel geslaagd en alleen in de database bijgewerkt, dan mag "geen korting" niet blijven staan.
    assert.equal(testEvidence({ ...brand, last_verified_at: "2027-03-01T09:00:00+00:00" }, later), null, slug);
  }
});

test("the answer names code, brand and amounts, and never a test date", () => {
  for (const [slug, e] of Object.entries(all)) {
    const brand = brandOf(slug, e);
    const answer = brandAnswer(brand, offerText(e.discount), e, now);
    for (const text of [answer.lead, answer.text]) {
      assert.doesNotMatch(text, /undefined|null|NaN| {2}|\.\.| ,| \./, `${slug}: ${text}`);
      assert.doesNotMatch(text, /\b20\d\d\b/, `${slug}: datum in ${text}`);
      assert.match(text, /[.!?]$/, `${slug}: ${text}`);
    }
    if (e.result === "discount") {
      assert.match(answer.text, /^Ja\./, slug);
      if (!/\s/.test(e.code)) assert(answer.text.includes(e.code), `${slug}: code ontbreekt`);
      const a = amounts(e);
      if (a) assert(answer.text.includes(a.before) && answer.text.includes(a.after), `${slug}: bedragen ontbreken`);
      if (e.mixed) assert(!answer.lead.includes("werd"), `${slug}: bedrag zonder uitleg`);
    }
    if (["none", "same", "untested"].includes(e.result)) assert.doesNotMatch(answer.text, /^Ja/, slug);
    if (e.result !== "untested")
      assert(answer.checked?.startsWith(dateNL(e.paused ?? e.tested)), `${slug}: testdatum`);
  }
});

test("an older test no longer says a plain yes", () => {
  const e: TestEvidence = { code: "WELKOM10", discount: "10% Korting", tested: "2026-11-01", result: "discount", before: 50, after: 45 };
  const answer = brandAnswer(brandOf("Merk", e), "10% korting", e, now);
  assert.match(answer.text, /^Bij onze laatste test wel\. De kortingscode WELKOM10 gaf in onze test 10% korting bij Merk: een winkelwagen van €50,00 werd €45,00\.$/);
});

test("conditions come from the shop or from our own offer text, never from nowhere", () => {
  const first = conditions(brandOf("Merk", { discount: "10% Korting op je eerste bestelling" }), null, null);
  assert.deepEqual(first, [{ label: "Voor wie", text: "Alleen voor je eerste bestelling." }]);
  assert.deepEqual(conditions(brandOf("Merk", { discount: "10% Korting" }), null, null), []);
  assert.deepEqual(conditions(brandOf("Merk", { discount: "€10 Korting vanaf €50" }), null, "31 december 2026"), [
    { label: "Vanaf", text: "Je bestelt voor minstens €50." },
    { label: "Geldig", text: "Tot en met 31 december 2026." },
  ]);
});

test("the result with Belgium as the country only shows when it was measured", () => {
  const e = { code: "X", discount: "10% Korting", tested: "2026-12-24", result: "discount" } as TestEvidence;
  const brand = brandOf("Merk", e);
  const belgium = (over: Partial<TestEvidence>) =>
    conditions(brand, { ...e, ...over }, null).find((c) => c.label === "België")?.text;
  assert.equal(belgium({}), undefined);
  assert.equal(belgium({ be: true }), "Met België als land gaf de code ook korting.");
  assert.equal(belgium({ be: false }), "Met België als land gaf de code geen korting.");
  for (const [slug, x] of Object.entries(all)) if (x.be !== undefined) assert.equal(x.result, "discount", slug);
});

test("amounts of a partly discounted basket stay out of the short texts", () => {
  const e = { code: "X", discount: "5% Korting", tested: "2026-12-24", result: "discount", before: 20, after: 19, mixed: true } as TestEvidence;
  assert.equal(plainAmounts(e), null);
  assert.equal(amounts(e)?.saved, "€1,00");
});

test("a corrected brand name keeps the address Google already knows", () => {
  assert.equal(slugify(displayName("Holland & Barret")), "holland-barret");
  assert.equal(slugify(displayName("Holland & Barrett")), "holland-barret");
  assert.equal(slugify(displayName("Your Suprise")), "your-suprise");
  assert.equal(slugify(displayName("PicNic")), "picnic");
  assert.equal(displayName("Mr Marvis"), "Mr Marvis");
});

test("an offer that was not running is never promised, and the page says what you do get", () => {
  const e: TestEvidence = {
    code: "VIA UNIDAYS",
    discount: "15% Studentenkorting via UNiDAYS",
    tested: "2026-12-24",
    result: "offer",
    paused: "2026-12-25",
    instead: { offer: "10% korting op je eerste bestelling via de app", short: "10% via de app" },
  };
  const b = brandOf("Rituals", e);
  const answer = brandAnswer(b, offerText(e.discount), e, now);
  assert.equal(brandTitle(b, now, e), "Rituals kortingscode december 2026: 10% via de app | Kortio");
  assert.equal(
    brandDescription(b, undefined, now, e),
    "Rituals kortingscode: 10% korting op je eerste bestelling via de app. De studentenkorting van 15% via UNiDAYS liep niet toen we keken.",
  );
  assert.equal(answer.lead, "10% korting op je eerste bestelling via de app. De studentenkorting van 15% via UNiDAYS liep niet toen we keken.");
  assert.match(answer.text, /^Een losse kortingscode hebben we nu niet\. .*De studentenkorting van 15% via UNiDAYS liep niet toen we keken\./);
  assert.equal(answer.checked, "25 december 2026, door Kortio");
  // Zonder alternatief staat er geen korting in de titel.
  const without = { ...e, instead: undefined };
  assert.equal(brandTitle(b, now, without), "Rituals kortingscode december 2026 | Kortio");
});

test("conditions read at the shop are full sentences with a source", () => {
  for (const [slug, e] of Object.entries(all)) {
    const texts = [e.who, e.min, e.not, e.combine, e.valid, e.how, e.note].filter((x): x is string => !!x);
    for (const text of texts) {
      assert.match(text, /^[\p{Lu}€\d“‘'"]/u, `${slug}: begint niet met een hoofdletter: ${text}`);
      assert.match(text, /[.!?]$/, `${slug}: eindigt niet met een punt: ${text}`);
      assert.doesNotMatch(text, / {2}|\.\.| \./, `${slug}: ${text}`);
    }
    // Een einddatum die van een andere kortingssite komt, zegt dat zelf en heeft geen bron bij de winkel.
    const valid = e.valid?.startsWith("Volgens een andere kortingssite") ? undefined : e.valid;
    if (e.who || e.min || e.not || e.combine || valid || e.how) assert.match(e.source ?? "", /^https:\/\//, `${slug}: bron ontbreekt`);
    if (e.paused) assert.match(e.paused, /^20\d\d-\d\d-\d\d$/, slug);
    if (e.instead) assert(e.paused && e.source, `${slug}: instead zonder paused of bron`);
  }
});

test("texts that differ from the database match the test evidence, and expire when the database changes", () => {
  const db: [name: string, code: string, discount: string][] = [
    ["Air Up", "WELCOME15", "15% Korting"],
    ["Donnay", "NB2026", "15% Korting (nieuwsbriefcode, niet op sale-artikelen)"],
    ["Hairgivers", "WELKOM10", "10% Korting, niet op afgeprijsde sets"],
    ["Marley Spoon", "NLMSAFFAWIN107M26", "Tot €107 korting"],
    ["Narwal", "WELCOME5", "5% Korting op robotstofzuigers"],
    ["Parfumdreams", "Schrijf je in bij de nieuwsbrief", "Tot €15 Korting vanaf €69 (nieuwe inschrijvers)"],
    ["Nike", "VIA UNIDAYS", "10% Studentenkorting (Alleen studenten)"],
  ];
  for (const [name, code, discount_text] of db) {
    const shown = siteOffer({ name, code, discount_text });
    const e = all[slugify(name)];
    assert.equal(shown.discount_text, e.discount, name);
    assert.equal(shown.code, e.code, name);
    assert(shown.discount_text !== discount_text || shown.code !== code, name);
    // Andere tekst of code in de database: dan gaat die weer voor.
    assert.equal(siteOffer({ name, code, discount_text: "25% Korting" }).discount_text, "25% Korting");
  }
});

test("a brand that stays online without a working offer always says so on its card", () => {
  for (const [slug, e] of Object.entries(all)) {
    const { warning } = siteOffer({ name: slug, code: e.code, discount_text: e.discount });
    assert.equal(!!warning, e.result === "none" || !!e.paused, `${slug}: ${warning}`);
    assert.equal(siteOffer({ name: slug, code: "NIEUWECODE", discount_text: e.discount }).warning, undefined);
    if (!warning) continue;
    // De melding vervalt pas door een test na de dag van onze laatste controle.
    const day = e.paused ?? e.tested;
    const next = new Date(Date.parse(day) + 86400000).toISOString();
    const row = { name: slug, code: e.code, discount_text: e.discount };
    assert.equal(siteOffer({ ...row, last_verified_at: `${day}T20:00:00+00:00` }).warning, warning, slug);
    assert.equal(siteOffer({ ...row, last_verified_at: next }).warning, undefined, slug);
  }
});

test("a code that belongs in an app or on an offer page says where to enter it, until the code changes", () => {
  for (const slug of ["picnic", "fashion-musthaves", "new-york-pizza"]) {
    const row = { name: slug, code: all[slug].code, discount_text: all[slug].discount };
    assert.match(siteOffer(row).hint ?? "", /^Vul .*\.$/, slug);
    assert(siteOffer({ ...row, code: ` ${row.code} ` }).hint, slug);
    assert.equal(siteOffer({ ...row, code: "NIEUWECODE" }).hint, undefined, slug);
  }
  assert.equal(siteOffer({ name: "Donnay", code: "NB2026", discount_text: "15% Korting" }).hint, undefined);
});
