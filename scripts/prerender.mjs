import { readFile, writeFile, rm, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { dirname } from "node:path";
import { routes } from "./routes.mjs";

process.env.NODE_ENV = "production";
const {
  render,
  getPublicCatalog,
  getExpiredBrands,
  serializeJSON,
  slugify,
  relatedBrands,
  categoryPages,
  intlCategorySlugs,
  intlLocales,
  paths,
  inMarket,
  relatedInMarket,
} = await import("../.prerender/entry-server.js");
const SITE = "https://www.kortio.app";
const buildId = Date.now().toString(36); // zie freshKey in lib/catalog.ts
const template = await readFile("dist/index.html", "utf8");
const catalog = await getPublicCatalog();
const date = new Date().toLocaleDateString("sv-SE", {
  timeZone: "Europe/Amsterdam",
});

// lastmod in de sitemap: alleen een nieuwe datum als de inhoud echt anders is dan bij de vorige build.
// De vorige stand staat op de live site (seo-state.json). Niet bereikbaar (eerste build, offline): dan
// krijgt alles de datum van vandaag. Google negeert een lastmod die te vaak zonder reden verspringt, dus
// tellen alleen de hoofdtekst en de regels voor zoekmachines (robots, canonical, hreflang). Niet mee tellen:
// - de titel en het jaartal in de voettekst: anders "wijzigen" op de 1e van de maand honderden pagina's;
// - het rijtje verwante merken: anders wijzigt een hele categorie als één merk een andere korting krijgt.
let previous = {};
try {
  const res = await fetch(`${SITE}/seo-state.json`, { signal: AbortSignal.timeout(8000) });
  if (res.ok) previous = (await res.json()).pages ?? {};
  else console.warn(`seo-state.json gaf ${res.status}: alle lastmod-datums worden vandaag.`);
} catch (error) {
  console.warn(`seo-state.json niet bereikbaar (${error}): alle lastmod-datums worden vandaag.`);
}
const state = {};
const sitemapEntries = [];
const fingerprint = (html, head) =>
  [
    (html.match(/<main[\s\S]*<\/main>/)?.[0] ?? html).replace(/<ul class="merk-related">[\s\S]*?<\/ul>/g, ""),
    ...(head.match(/<meta[^>]+name="robots"[^>]*>|<link[^>]+rel="(?:canonical|alternate)"[^>]*>/g) ?? []),
  ].join("\n");
function track(path, html, head, indexable, brand) {
  const hash = createHash("sha1").update(fingerprint(html, head)).digest("hex").slice(0, 16);
  const lastmod = previous[path]?.hash === hash ? previous[path].lastmod : date;
  state[path] = { hash, lastmod };
  // Sinds wanneer staat deze korting op de pagina? Zie scripts/google-aanvragen.mjs. Merken van vóór
  // deze telling (wel een vorige stand, nog geen offer) krijgen geen datum.
  if (brand) {
    const before = previous[path];
    const offer = brand.discount_text ?? "";
    state[path].offer = offer;
    state[path].offerSince =
      before && (before.offer === undefined || before.offer === offer) ? (before.offerSince ?? null) : date;
    state[path].rank = brand.popularity ?? 9999; // 1 = drukste merk
  }
  if (indexable) sitemapEntries.push({ path, lastmod });
}

function page(html, head, snapshot, lang = "nl") {
  return template
    .replace('<html lang="nl">', `<html lang="${lang}" data-rendered-date="${date}" data-build="${buildId}">`)
    .replace("<!--seo-head-->", head)
    .replace(
      '<div id="root"></div>',
      `<div id="root">${html}</div>${
        snapshot
          ? `<script id="kortio-catalog" type="application/json">${serializeJSON(snapshot)}</script>`
          : ""
      }`,
    );
}

for (const route of routes) {
  const initial = route.catalog ? catalog : null;
  const { html, head } = await render(route.path, initial);
  await mkdir(dirname(`dist/${route.file}`), { recursive: true });
  await writeFile(`dist/${route.file}`, page(html, head, initial));
  if (route.indexable) track(route.path, html, head, true);
}

// Merkpagina's op /m/<slug> (Google-verkeer en deellinks uit de app). De snapshot bevat alleen het
// merk zelf en de gerelateerde merken die de pagina toont: zelfde HTML, ~50 KB minder per pagina.
await mkdir("dist/m", { recursive: true });
const brandPaths = [];
async function brandPage(brand) {
  const slug = slugify(brand.name);
  if (!slug || brandPaths.includes(`/m/${slug}`)) return;
  const path = `/m/${slug}`;
  const snapshot = {
    brands: [brand, ...relatedBrands(brand, catalog.brands)],
    categories: catalog.categories,
  };
  const { html, head } = await render(path, snapshot);
  await writeFile(`dist/m/${slug}.html`, page(html, head, snapshot));
  track(path, html, head, true, brand);
  brandPaths.push(path);
}
for (const brand of catalog.brands) await brandPage(brand);
// Merken met een verlopen code: pagina blijft, met de melding dat er nu geen geldige code is.
for (const brand of await getExpiredBrands()) await brandPage(brand);

// Merken die na deze build zijn toegevoegd hebben nog geen eigen pagina. vercel.json valt dan terug op
// deze pagina: zonder snapshot, dus de browser laadt de actuele catalogus en toont alsnog het merk.
const fallback = await render("/m/nieuw-merk", null);
await writeFile("dist/m-fallback.html", page(fallback.html, fallback.head, null));

// Categoriepagina's op /kortingscodes/<categorie>.
await mkdir("dist/kortingscodes", { recursive: true });
const categoryPaths = [];
for (const category of categoryPages) {
  const dbCategory = catalog.categories.find((c) => c.name === category.dbName);
  const brands = dbCategory
    ? catalog.brands.filter((b) => b.primary_category_id === dbCategory.id)
    : [];
  const path = `/kortingscodes/${category.slug}`;
  const snapshot = { brands, categories: catalog.categories };
  const { html, head } = await render(path, snapshot);
  await writeFile(`dist/kortingscodes/${category.slug}.html`, page(html, head, snapshot));
  // Een lege categorie krijgt noindex van de pagina zelf en hoort dan ook niet in de sitemap.
  track(path, html, head, brands.length > 0);
  categoryPaths.push(path);
}

// Andere talen: /en, /de, /fr en /es. Alleen merken waarvan de code in dat land is getest (lib/markets.json).
let intlCount = 0;
for (const lang of intlLocales) {
  const p = paths[lang];
  await mkdir(`dist${p.brand}`, { recursive: true });
  await mkdir(`dist${p.category}`, { recursive: true });
  const market = catalog.brands.filter((b) => inMarket(b, lang));
  const write = async (path, brands, indexable) => {
    const snapshot = brands ? { brands, categories: catalog.categories } : null;
    const { html, head } = await render(path, snapshot);
    await writeFile(`dist${path}.html`, page(html, head, snapshot, lang));
    if (indexable) track(path, html, head, true);
    intlCount += 1;
  };
  await write(p.home, market, true);
  await write(p.guide, null, true);
  await write(p.about, null, true);
  await write(p.privacy, null, false);
  for (const [dbName, slugs] of Object.entries(intlCategorySlugs)) {
    if (!slugs[lang]) continue;
    const brands = market.filter((b) => b.category_name === dbName);
    await write(`${p.category}/${slugs[lang]}`, brands, brands.length > 0);
  }
  for (const brand of market) {
    const related = new Set(relatedInMarket(brand, market, lang).map((b) => b.id));
    await write(`${p.brand}/${slugify(brand.name)}`, [brand, ...market.filter((b) => related.has(b.id))], true);
  }
  // Merk (nog) niet beschikbaar in deze taal: terugvalpagina met noindex.
  const gone = await render(`${p.brand}/x`, null);
  await writeFile(`dist/${lang}/brand-fallback.html`, page(gone.html, gone.head, null, lang));
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries
  .map((e) => `  <url><loc>${SITE}${e.path}</loc><lastmod>${e.lastmod}</lastmod></url>`)
  .join("\n")}\n</urlset>\n`;
await writeFile("dist/sitemap.xml", sitemap);
await writeFile("dist/seo-state.json", JSON.stringify({ built: date, pages: state }));
await rm(".prerender", { recursive: true, force: true });
const changed = sitemapEntries.filter((e) => e.lastmod === date).length;
console.log(
  `Prerendered ${routes.length} pages, ${brandPaths.length} brand pages and ${categoryPaths.length} category pages with ${catalog.brands.length} current public brands. ${intlCount} pages in other languages. Sitemap: ${sitemapEntries.length} URLs, ${changed} changed today.`,
);
