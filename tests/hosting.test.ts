import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const hosting = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));

test("brand links added after the last build fall back to a live page instead of a 404", () => {
  const brand = hosting.rewrites.filter((r: any) => r.source === "/m/:slug");
  // Volgorde telt: eerst de vooraf gebouwde merkpagina, pas als die ontbreekt de terugvalpagina.
  assert.deepEqual(
    brand.map((r: any) => r.destination),
    ["/m/:slug.html", "/m-fallback.html"],
  );
});
test("every page is sent with security headers that block framing and sniffing", () => {
  const all = hosting.headers.find((h: any) => h.source === "/(.*)");
  const value = (key: string) =>
    all?.headers.find((h: any) => h.key === key)?.value ?? "";
  assert.match(value("Content-Security-Policy"), /frame-ancestors 'none'/);
  assert.match(value("Content-Security-Policy"), /script-src 'self';/);
  assert.equal(value("X-Frame-Options"), "DENY");
  assert.equal(value("X-Content-Type-Options"), "nosniff");
});
test("the old Android 2.0 APK link now leads to Google Play", () => {
  const apk = hosting.redirects.find((r: any) => r.source === "/downloads/Kortioapp.apk");
  assert.equal(apk?.destination, "https://play.google.com/store/apps/details?id=kortio.kortio");
});
test("category pages are served and trailing-slash URLs redirect instead of 404", () => {
  assert.equal(hosting.trailingSlash, false);
  assert(
    hosting.rewrites.some(
      (r: any) => r.source === "/kortingscodes/:slug" && r.destination === "/kortingscodes/:slug.html",
    ),
  );
  assert(hosting.rewrites.some((r: any) => r.source === "/over-kortio"));
});
test("/kortingscodes without a category leads to the overview", () => {
  const r = hosting.redirects.find((x: any) => x.source === "/kortingscodes");
  assert.equal(r?.destination, "/");
  assert.equal(r?.permanent, true);
});

test("only files with a content hash in their name are cached for a year", () => {
  const yearly = hosting.headers.filter((h: any) =>
    h.headers.some((x: any) => x.key === "Cache-Control" && /immutable/.test(x.value)),
  );
  // Vite zet in /assets/ alleen bestanden met een kenmerk van de inhoud in de naam. Lettertypen hebben dat niet.
  assert.deepEqual(yearly.map((h: any) => h.source), ["/assets/(.*)"]);
});
