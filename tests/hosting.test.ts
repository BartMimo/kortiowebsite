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

test("no file is cached for long enough to keep a mistake", () => {
  const cached = hosting.headers.flatMap((h: any) =>
    h.headers.filter((x: any) => x.key === "Cache-Control").map((x: any) => [h.source, x.value]),
  );
  // Vercel stuurt deze kop ook mee met een 404. Met een jaar bleef een net vervangen bestand bij een bezoeker een jaar weg.
  assert.deepEqual(cached.find(([source]: string[]) => source === "/assets/(.*)"), ["/assets/(.*)", "public, max-age=86400"]);
  for (const [source, value] of cached) {
    assert.doesNotMatch(value, /immutable/, source);
    assert.ok(Number(value.match(/max-age=(\d+)/)?.[1] ?? 0) <= 30 * 86400, source);
  }
});

test("an English brand page that was taken down leads to the Dutch one, and no live page is redirected away", () => {
  const locales = JSON.parse(readFileSync(new URL("../lib/market-locales.json", import.meta.url), "utf8"));
  const gone = hosting.redirects.filter((r: any) => r.source.startsWith("/en/discount-code/"));
  assert(gone.length >= 9);
  for (const { source, destination } of gone) {
    const slug = source.split("/").at(-1);
    assert.equal(destination, `/m/${slug}`);
    // Komt de pagina terug omdat de code later wel in een Engelstalig land werkt, haal dan de doorverwijzing weg.
    assert(!(locales[slug] ?? "").split(" ").includes("en"), `${slug}: doorverwijzing weghalen uit vercel.json`);
  }
});
