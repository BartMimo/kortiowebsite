import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { intlOffer, intlOfferShort } from "../lib/intl/offer.ts";
import { intlLocales, paths } from "../lib/intl/locales.ts";
import { intlAnswer, intlDates, withoutTestSentence } from "../lib/intl/brand-page.ts";
import { intlText } from "../lib/intl/text.ts";

const read = (path: string) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), "utf8"));
const evidence = read("lib/test-evidence.json");

const NB = "\u00a0";
test("Dutch offers are translated, including their condition", () => {
  assert.equal(intlOffer("10% Korting op je bestelling", "en"), "10% off");
  assert.equal(intlOffer("10% Korting op je eerste bestelling", "de"), `10${NB}% Rabatt auf die erste Bestellung`);
  assert.equal(intlOffer("10% Korting vanaf €125", "fr"), `10${NB}% de réduction dès 125${NB}€`);
  assert.equal(intlOffer("€5 Korting", "es"), `5${NB}€ de descuento`);
  assert.equal(intlOfferShort("20% Korting", "en"), "20% off");
  assert.equal(intlOfferShort("20% Korting, niet op alle producten", "en"), "20% off selected items");
  assert.equal(intlOfferShort("15% Korting op je eerste bestelling", "de"), `15${NB}% auf 1. Bestellung`);
});
test("an unknown condition is never silently dropped", () => {
  assert.equal(intlOffer("10% Korting alleen op dinsdag", "en"), "10% off (conditions apply)");
  assert.equal(intlOfferShort("10% Korting alleen op dinsdag", "en"), "");
  assert.equal(intlOffer("Gratis eerste proefdruk", "en"), "");
});
test("every language route is served by Vercel, with a fallback for brand pages", () => {
  const { rewrites } = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
  const to = (s: string) => rewrites.filter((r: any) => r.source === s).map((r: any) => r.destination);
  for (const l of intlLocales) {
    const p = paths[l];
    for (const path of [p.home, p.guide, p.about, p.privacy]) assert.deepEqual(to(path), [`${path}.html`]);
    assert.deepEqual(to(`${p.category}/:slug`), [`${p.category}/:slug.html`]);
    assert.deepEqual(to(`${p.brand}/:slug`), [`${p.brand}/:slug.html`, `/${l}/brand-fallback.html`]);
  }
});

test("conditions we know are named in every language", () => {
  assert.equal(intlOffer("15% Korting op losse pods", "de"), `15${NB}% Rabatt auf Pods`);
  assert.equal(intlOffer("10% Extra korting op sale vanaf 2 artikelen", "en"), "10% extra off sale items when you buy 2 or more");
  assert.equal(intlOffer("10% Extra korting op sale", "fr"), `10${NB}% de réduction supplémentaire sur les articles soldés`);
  assert.equal(intlOffer("10% Korting vanaf €125", "es"), `10${NB}% de descuento en pedidos a partir de 125${NB}€`);
  // Elke korting van een merk met een anderstalige pagina heeft een vertaling.
  for (const slug of Object.keys(read("lib/market-locales.json")))
    for (const locale of intlLocales) {
      const text = intlOffer(evidence[slug].discount, locale);
      assert(text && !/conditions apply|Bedingungen beachten|sous conditions|con condiciones/.test(text), `${slug}: ${text}`);
    }
});

test("two test days in a row read as two days in every language", () => {
  assert.equal(intlDates("2026-12-24", "2026-12-25", "en"), "on 24 and 25 December 2026");
  assert.equal(intlDates("2026-12-24", "2026-12-25", "de"), "am 24. und 25. Dezember 2026");
  assert.equal(intlDates("2026-12-24", "2026-12-25", "fr"), "les 24 et 25 décembre 2026");
  assert.equal(intlDates("2026-12-24", "2026-12-25", "es"), "los días 24 y 25 de diciembre de 2026");
  assert.equal(intlDates("2026-11-20", "2026-12-24", "es"), "entre el 20 de noviembre y el 24 de diciembre de 2026");
  assert.equal(intlDates("2026-12-24", "2026-12-24", "fr"), "le 24 décembre 2026");
});

test("amounts per country only name countries where the page says the code works", () => {
  const tests = read("lib/intl/country-tests.json");
  const markets = read("lib/markets.json");
  for (const [slug, t] of Object.entries<any>(tests)) {
    assert.equal(t.code, markets[slug].code, slug);
    const works = new Set(Object.values<any>(markets[slug].locales).flatMap((l) => l.works));
    for (const [land, [, before, after]] of Object.entries<any>(t.yes)) {
      assert(works.has(land), `${slug}: ${land}`);
      assert(after < before, `${slug}: ${land}`);
    }
    for (const land of t.no ?? []) assert(!works.has(land), `${slug}: ${land} staat ook bij de landen waar hij werkt`);
  }
});

test("the answer shows the other countries, and where the code gave no discount", () => {
  const superdry = read("lib/markets.json").superdry;
  const answer = intlAnswer(
    { name: "Superdry", code: superdry.code },
    intlOffer("10% Extra korting op sale", "en"),
    superdry.locales.en,
    null,
    read("lib/intl/country-tests.json").superdry,
    "en",
    new Date("2026-12-26T10:00:00Z"),
  )!;
  const row = (label: string) => answer.terms.find((r) => r.label === label)?.text;
  assert.equal(row("Ireland"), "€119.99 became €107.99.");
  assert.equal(row("No discount in"), "The UK. We tried the code there too.");
  assert.match(answer.text, /10% extra off sale items at Superdry in our test/);
  assert.match(row("Works in")!, /^The US, /);
});

test("a sentence about our own test disappears from the brand text when the code changes", () => {
  const ourTest = /\bour (?:Dutch )?test\b|unserem Test|notre test|nuestra prueba/;
  const texts = Object.values(read("lib/intl/about.json")).flatMap((row) => Object.values(row as Record<string, string>));
  assert(texts.some((text) => ourTest.test(text)));
  for (const text of texts) {
    const rest = withoutTestSentence(text);
    assert.doesNotMatch(rest, ourTest);
    assert.match(rest, /\.$/);
    if (!ourTest.test(text)) assert.equal(rest, text);
  }
});
test("the French heading uses d' before a vowel sound, but not before Yo-Gaya", () => {
  const { aboutTitle } = intlText.fr.brand;
  assert.equal(aboutTitle("Air Up"), "À propos d'Air Up");
  assert.equal(aboutTitle("Yo-Gaya"), "À propos de Yo-Gaya");
});
