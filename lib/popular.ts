// Merken waar bezoekers het vaakst voor komen, populairste eerst. Bepaalt de standaardvolgorde op
// de homepage, zodat een bezoeker eerst de merken ziet die het meest gebruikt worden in plaats van
// de eerste letters van het alfabet. Bron: klikken per merkpagina in Search Console, sep–nov 2026.
// Sinds 30 november 2026 komt de volgorde uit de database (Brand.popularity, zie lib/catalog.ts)
// en werkt die zichzelf bij. Deze vaste lijst is alleen nog de terugval: voor merken zonder
// recente onthullingen en voor als de database niet bereikbaar is. Key = slug (zie lib/slug.ts).
export const popularSlugs = [
  "mr-marvis",
  "hang-eleven",
  "hippe-geboortekaartjes",
  "blakely",
  "xxl-nutrition",
  "doonails",
  "tess-v",
  "vedder-vedder",
  "rituals",
  "mim-amsterdam",
  "just-padel",
  "yo-gaya",
  "kapten-son",
  "subdued",
  "kosso-nutrition",
  "gina-tricot",
  "proglow",
  "aybl",
  "snuggs",
  "pink-gellac",
  "air-up",
  "teveo",
  "alix-the-label",
  "loavies",
  "smartphonehoesjes-nl",
  "nike",
  "halara",
  "dreaver",
  "passa-sports",
  "16-08",
];

// Plaats in de lijst; merken die er niet in staan komen daarna (onderling op naam).
export function popularRank(slug: string): number {
  const index = popularSlugs.indexOf(slug);
  return index === -1 ? popularSlugs.length : index;
}
