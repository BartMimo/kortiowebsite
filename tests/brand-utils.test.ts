import { test } from "node:test";
import assert from "node:assert/strict";
import { safeWebURL, isCurrentBrand, imageKey, withClickRef } from "../lib/brand-utils.ts";

test("links accept web addresses and reject executable or malformed schemes", () => {
  assert.equal(safeWebURL("www.example.com"), "https://www.example.com/");
  assert.equal(
    safeWebURL(" https://example.com/deal "),
    "https://example.com/deal",
  );
  for (const value of [
    "javascript:alert(1)",
    "data:text/html,hello",
    "file:///etc/passwd",
    "https://",
    "",
    null,
  ])
    assert.equal(safeWebURL(value), null);
});
test("admin website links: addresses without https:// work and script links stay blocked", () => {
  // Live staat een actief merk met 'g.co/...'; new URL() daarop liet de website-admin crashen.
  assert.equal(safeWebURL("g.co/g1refer"), "https://g.co/g1refer");
  assert.equal(safeWebURL("javascript://kortio.app/%0aalert(1)"), null);
  assert.equal(safeWebURL("JavaScript:alert(1)"), null);
});
test("a signed and a public Supabase logo link share one thumbnail key", () => {
  const base = "https://dqmbutgyczblvjplowkc.supabase.co/storage/v1/object";
  const publicURL = `${base}/public/assets/Athletic%20Bee.png`;
  assert.equal(imageKey(`${base}/sign/assets/Athletic%20Bee.png?token=abc.def.ghi`), publicURL);
  assert.equal(imageKey(publicURL), publicURL);
  const favicon = "https://www.google.com/s2/favicons?domain=gimber.com&sz=256";
  assert.equal(imageKey(favicon), favicon);
  assert.equal(imageKey(null), "");
});
test("temporary offers are hidden before starting and after expiry, but kept on their valid date", () => {
  const date = new Date().toLocaleDateString("sv-SE", {
    timeZone: "Europe/Amsterdam",
  });
  assert.equal(
    isCurrentBrand({
      is_temporary: true,
      valid_from: "2099-01-01",
      valid_until: null,
    }),
    false,
  );
  assert.equal(
    isCurrentBrand({
      is_temporary: true,
      valid_from: null,
      valid_until: "2000-01-01",
    }),
    false,
  );
  assert.equal(
    isCurrentBrand({ is_temporary: true, valid_from: date, valid_until: date }),
    true,
  );
  assert.equal(
    isCurrentBrand({ is_temporary: true, valid_from: null, valid_until: null }),
    true,
  );
  assert.equal(
    isCurrentBrand({
      is_temporary: false,
      valid_from: "2099-01-01",
      valid_until: "2000-01-01",
    }),
    true,
  );
});
test("affiliate links carry the brand slug as sub-id; other links stay untouched", () => {
  const awin =
    "https://www.awin1.com/cread.php?awinmid=130101&awinaffid=3124814&ued=https%3A%2F%2Fwww.cheapfixit.nl%2F";
  assert.equal(
    withClickRef(awin, "cheapfixit"),
    "https://www.awin1.com/cread.php?awinmid=130101&awinaffid=3124814&clickref=cheapfixit&ued=https%3A%2F%2Fwww.cheapfixit.nl%2F",
  );
  assert.equal(
    withClickRef("https://www.awin1.com/cread.php?awinmid=1&awinaffid=2", "x"),
    "https://www.awin1.com/cread.php?awinmid=1&awinaffid=2&clickref=x",
  );
  const withRef = "https://www.awin1.com/cread.php?awinmid=1&awinaffid=2&clickref=nieuwsbrief";
  assert.equal(withClickRef(withRef, "x"), withRef);
  assert.equal(
    withClickRef("https://rkn3.net/c/?si=14372&li=1618099&wi=452864&ws=", "donnay"),
    "https://rkn3.net/c/?si=14372&li=1618099&wi=452864&ws=donnay",
  );
  assert.equal(
    withClickRef("https://rkn3.net/c/?si=1&li=2&wi=3", "donnay"),
    "https://rkn3.net/c/?si=1&li=2&wi=3&ws=donnay",
  );
  const filled = "https://rkn3.net/c/?si=1&li=2&wi=3&ws=app";
  assert.equal(withClickRef(filled, "donnay"), filled);
  for (const plain of ["https://www.mrmarvis.com/nl", "https://www.vividgreen.nl/?ref=kortio"])
    assert.equal(withClickRef(plain, "mr-marvis"), plain);
  assert.equal(withClickRef(awin, "Geen Slug!"), awin);
  assert.equal(withClickRef(null, "x"), null);
});
