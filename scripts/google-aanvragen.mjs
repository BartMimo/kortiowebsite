// Welke merkpagina's kregen de laatste dagen een andere korting (of zijn nieuw)? Google toont daarvan nog
// de oude tekst. Vraag voor deze pagina's in Search Console "Indexering aanvragen" aan (ongeveer 10 per dag).
// Gebruik, nadat de wijziging live staat: node scripts/google-aanvragen.mjs [dagen, standaard 7]
const SITE = "https://www.kortio.app";
const days = Number(process.argv[2] ?? 7);
const since = new Date(Date.now() - days * 86400000).toLocaleDateString("sv-SE", { timeZone: "Europe/Amsterdam" });
const res = await fetch(`${SITE}/seo-state.json`);
if (!res.ok) throw new Error(`seo-state.json gaf ${res.status}`);
const { built, pages } = await res.json();
const changed = Object.entries(pages)
  .filter(([, p]) => p.offerSince && p.offerSince >= since)
  .sort(([, a], [, b]) => a.rank - b.rank);
console.log(`Laatste build: ${built}. Andere korting of nieuw sinds ${since}: ${changed.length} (drukste eerst).`);
for (const [path, p] of changed.slice(0, 10)) console.log(`${SITE}${path}  ${p.offer}  (sinds ${p.offerSince})`);
if (changed.length > 10) console.log(`En nog ${changed.length - 10} minder drukke pagina's; die leest Google vanzelf opnieuw.`);
