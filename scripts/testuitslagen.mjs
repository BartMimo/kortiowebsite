// Welke merken hebben geen (goede) testuitslag op hun pagina? Vergelijkt de merkenlijst van de laatste build met
// lib/test-evidence.json. Gebruik, na `npm run build`: node --experimental-strip-types scripts/testuitslagen.mjs
import { readFile } from "node:fs/promises";
import { slugify } from "../lib/slug.ts";
import { EVIDENCE_DAYS, testEvidence } from "../lib/test-evidence.ts";

const WARN_DAYS = 60;
const page = await readFile("dist/home.html", "utf8");
const { brands } = JSON.parse(page.match(/<script id="kortio-catalog"[^>]*>(.*?)<\/script>/s)[1]);
const saved = JSON.parse(await readFile("lib/test-evidence.json", "utf8"));
const age = (date) => Math.floor((Date.now() - new Date(`${date}T00:00:00Z`)) / 86400000);
const lists = { missing: [], changed: [], retested: [], old: [] };
for (const brand of brands) {
  const slug = slugify(brand.name);
  const e = saved[slug];
  if (!e) lists.missing.push(slug);
  // Een uitslag "niet te testen" of "gaf geen korting" vervalt zodra de database een nieuwere testdatum heeft.
  else if (brand.last_verified_at?.slice(0, 10) > e.tested) lists.retested.push(slug);
  else if (age(e.tested) <= EVIDENCE_DAYS && !testEvidence(brand)) lists.changed.push(slug);
  if (e && age(e.tested) > WARN_DAYS) lists.old.push(`${slug} (${age(e.tested)} dagen)`);
}
const online = new Set(brands.map((b) => slugify(b.name)));
const gone = Object.keys(saved).filter((slug) => !online.has(slug));
const show = (label, list) => console.log(`${label}: ${list.length ? `${list.length}: ${list.join(", ")}` : "geen"}`);
console.log(`${brands.length} merken online in de laatste build.`);
show("Nog geen uitslag", lists.missing);
show("Code of korting veranderd na de test, dus geen uitslag op de pagina", lists.changed);
show("In de database later getest dan in test-evidence.json", lists.retested);
show(`Uitslag ouder dan ${WARN_DAYS} dagen (een goede uitslag verdwijnt na ${EVIDENCE_DAYS})`, lists.old);
show("Offline merken met een uitslag (laten staan mag)", gone);
