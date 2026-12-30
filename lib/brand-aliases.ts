// Andere schrijfwijzen waarop mensen een merk in Google zoeken. Key = slug van de merknaam.
// Alleen toevoegen als de zoekterm echt anders is dan de naam in Kortio (bijv. "1608" voor "16/08"):
// de slug en dus de URL blijven gelijk.
const aliases: Record<string, string> = {
  "tweedchasse": "Tweed Chasse",
  "a-gallo-colors": "A Gallo Colors",
  "fancime": "Fanci.me",
  "great-games": "Greatgames",
  "sunplusmoon": "Sun Plus Moon",
  "glowstation": "Glow Station",
  "molis-co": "Molisandco",
  "clarindon": "Clarindon Jewellers",
  "tokki-shop": "Tokki Shop",
  "roli-online": "Roli online",
  "petshoppie": "Pet Shoppie",
  "kaptein": "Kaptein Cycling",
  "catsandmore": "Cats and More",
  "visser-chocolade": "Visser Chocolade Schimmert",
  "vindicta-bijoux": "Vindicta",
  "hobbybricks": "Hobby Bricks",
  "vitaliano": "Vitaliano 1947",
  "veltroni-uomo": "Veltroniuomo",
  "l-occitane": "Loccitane",
  "italian-style": "Italian-Style.nl",
  "zuss-sap": "Zussensap",
  "the-health-house": "thehealthhouse",
  "topdierenshop": "Top Dieren Shop",
  "rewired": "Rewired Clothing",
  "exul": "Exul Sanitair",
  "urbanic": "Urbanic Cosmetics",
  "aura-faith": "Aura and Faith",
  "flowfit": "Flowfit Activewear",
  "robotime": "Rolife",
  "waran-wear": "Waranwear",
  "lichtendirect": "Lichten Direct",
  "good-for-you": "Goodforyou",
  "gym-revolution": "Gymrevolution",
  "operasport": "Opera Sport",
  "serenum": "Elaine Serenum",
  "amori-mori": "Amorimori",
  "melie": "Meliestore",
  "formula-plus": "Formula+",
  "it-s-a-present": "Its a Present",
  "veelboeken": "Veel Boeken",
  "icon-amsterdam": "ICON",
  "ania-haie": "Aniahaie",
  "axis-y": "Axis Y",
  "mijn-snoepgoed": "Mijnsnoepgoed",
  vitaminstore: "Vitamin Store",
  "dresscode-co": "Dresscode Heerlen",
  "the-candle-and-flame": "Candle & Flame",
  huub: "HUUB Design",
  "pantofola-d-oro": "Pantofola Doro",
  "care-for-hair": "Careforhair",
  moyu: "MOYU Notebooks",
  "catwalk-junkie": "Catwalkjunkie",
  "16-08": "1608",
  "nae-vegan-shoes": "NAE Vegan",
  sodastream: "Soda Stream",
  "hans-breuker-art": "Hans Breuker",
  powercure: "Power Cure",
  "your-suprise": "Your Surprise",
  "my-protein-nl": "Myprotein",
  "ninja-kitchen": "SharkNinja",
  "athletic-bee": "Athletic Bees",
  "lampen-licht": "Lampenlicht",
  "the-jeweller": "The Jeweller Shop",
  allpowers: "All Powers",
  "de-sieraden-concurrent": "Sieradenconcurrent",
  "no-limit": "Nolimit Hair",
  "lakkie-gellak": "Lakkie",
  "kinderkleding-nl": "Kinderkleding",
  "by-nouck": "ByNouck",
  "armed-angels": "Armedangels",
  "10fornails": "10 For Nails",
  "little-z": "Littlez",
  "gisser-jewels": "Gisser",
  humanoid: "Shop Humanoid",
  "dutch-d": "Dutch D",
  "keep-it-sneaker": "Keepitsneaker",
  "shangrila-fashion": "Shangri-La",
  "jhp-fashion": "JHP",
};

// Merknamen die in de database verkeerd gespeld staan. De naam daar blijft zo, want de telefoonapps maken er
// hun deellinks van; de website toont de naam zoals het merk hem zelf schrijft.
const displayNames: Record<string, string> = {
  "Holland & Barret": "Holland & Barrett",
  "Your Suprise": "YourSurprise",
  PicNic: "Picnic",
};
export const displayName = (name: string): string => displayNames[name.trim()] ?? name.trim();

export function brandAlias(slug: string): string | null {
  return aliases[slug] ?? null;
}

// "16/08 (1608)" als er een andere zoeknaam is, anders gewoon de naam.
export function nameWithAlias(name: string, slug: string): string {
  const alias = brandAlias(slug);
  return alias ? `${name} (${alias})` : name;
}
