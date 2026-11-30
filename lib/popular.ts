// Merken waar bezoekers het vaakst voor komen, populairste eerst. Bepaalt de standaardvolgorde op
// de homepage, zodat een bezoeker eerst de merken ziet die het meest gebruikt worden in plaats van
// de eerste letters van het alfabet. Bron: klikken per merkpagina in Search Console, sep–nov 2026.
// Vaste lijst; bijwerken als het verkeer verschuift. Key = slug van de merknaam (zie lib/slug.ts).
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
