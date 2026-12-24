import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { intlOffer, intlOfferShort } from "../lib/intl/offer.ts";
import { intlLocales, paths } from "../lib/intl/locales.ts";

const NB = "\u00a0";
test("Dutch offers are translated, including their condition", () => {
  assert.equal(intlOffer("10% Korting op je bestelling", "en"), "10% off");
  assert.equal(intlOffer("10% Korting op je eerste bestelling", "de"), `10${NB}% Rabatt auf die erste Bestellung`);
  assert.equal(intlOffer("10% Korting vanaf €125", "fr"), `10${NB}% de réduction dès 125${NB}€`);
  assert.equal(intlOffer("€5 Korting", "es"), `5${NB}€ de descuento`);
  assert.equal(intlOfferShort("20% Korting, niet op alle producten", "en"), "20% off");
});
test("an unknown condition is never silently dropped", () => {
  assert.equal(intlOffer("10% Korting alleen op dinsdag", "en"), "10% off (conditions apply)");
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
