// Titels, beschrijvingen en gerelateerde merken voor de merkpagina's. Puur (geen React), zodat de
// build, de pagina en de tests dezelfde regels gebruiken.
import type { Brand } from "./catalog.ts";
import type { BrandContent } from "./brand-content.ts";
import { brandAlias, nameWithAlias } from "./brand-aliases.ts";
import { amsterdamDate, dateNL, daysSince, testedWithin } from "./dates.ts";
import { earnsCommission } from "./brand-utils.ts";
import { slugify } from "./slug.ts";
import { plainAmounts } from "./evidence.ts";
import type { TestEvidence } from "./evidence.ts";

const TZ = "Europe/Amsterdam";
export { amsterdamDate, dateNL, testedWithin };

// Besluit Bart 27-11-2026: de maand ("november 2026") alleen in de titel als de code in de laatste
// 45 dagen getest is, anders alleen het jaar. Zo klopt de datum altijd met een echte test.
export const MONTH_IF_TESTED_WITHIN = 45;
export function titlePeriod(
  brand: Pick<Brand, "last_verified_at">,
  now = new Date(),
): string {
  const tested = testedWithin(brand.last_verified_at, MONTH_IF_TESTED_WITHIN, now);
  return new Intl.DateTimeFormat("nl-NL", {
    ...(tested ? { month: "long" } : {}),
    year: "numeric",
    timeZone: TZ,
  }).format(now);
}

// "20% Korting (PLUS-members)" -> "20% korting (PLUS-members)". Alleen gewone woorden gaan naar kleine
// letters; eigennamen ("Apple-accessoires", "L'Oréal Paris", "UNiDAYS") en de merknaam blijven staan.
const COMMON_WORDS = new Set(
  "korting extra alleen studentenkorting studenten gratis op tot vanaf je jouw eerste bestelling alles sale verzending voor bij de het een en met in nieuwe klanten welkomstkorting shoptegoed code app".split(
    " ",
  ),
);
export function offerText(
  discount: string | null | undefined,
  keep: (string | null | undefined)[] = [],
): string {
  if (!discount) return "";
  const protectedWords = new Set(
    keep.filter(Boolean).flatMap((k) => k!.split(/\s+/)),
  );
  return discount
    .trim()
    .replace(/\p{Lu}\p{Ll}+/gu, (word) =>
      COMMON_WORDS.has(word.toLowerCase()) && !protectedWords.has(word)
        ? word.toLowerCase()
        : word,
    );
}

// Niet elk aanbod is een code om te plakken: soms krijg je de korting na inschrijving op de nieuwsbrief ("Schrijf je
// in bij de nieuwsbrief"), als student ("VIA UNIDAYS") of via een uitnodigingslink ("Klik op Website voor de link").
export type OfferKind = "code" | "newsletter" | "student" | "link";
export function offerKind(code: string | null | undefined): OfferKind {
  if (/nieuwsbrief/i.test(code ?? "")) return "newsletter";
  if (studentService(code)) return "student";
  if (/^klik op website/i.test((code ?? "").trim())) return "link";
  return "code";
}
// De dienst waarmee je laat zien dat je student bent.
export function studentService(code: string | null | undefined): "UNiDAYS" | "SheerID" | "Student Beans" | null {
  const service = code?.trim().match(/^via\s+(unidays|sheerid|student beans)$/i)?.[1]?.toLowerCase();
  return service === "unidays" ? "UNiDAYS" : service === "sheerid" ? "SheerID" : service ? "Student Beans" : null;
}
// "De studentenkorting van 15% via UNiDAYS liep niet toen we keken."
export function pausedOffer(code: string | null | undefined, offer = ""): string {
  const amount = offer.match(/^(?:\d+(?:[.,]\d+)?%|€\d+(?:[.,]\d+)?)/)?.[0];
  const of = amount ? ` van ${amount}` : "";
  if (studentService(code)) return `De studentenkorting${of} via ${studentService(code)}`;
  return offerKind(code) === "newsletter" ? `De korting${of} via de nieuwsbrief` : "Het aanbod";
}
// Een echte code om te plakken.
export const isPlainCode = (code: string | null | undefined): code is string =>
  !!code && offerKind(code) === "code" && !/\s/.test(code.trim());

// Knipt de beperking van de korting: "20% korting, niet op alle producten" -> ["20% korting", "niet op alle producten"].
// Midden in een zin leest die niet; hij komt achter de merknaam of in de voorwaarden te staan.
export function splitOffer(offer: string): [offer: string, limit: string] {
  const m = offer.match(/^(.*?)(?: met kortio-code|(?: \(|, )((?:niet op|alleen|nieuwe|nieuwsbriefcode)[^()]*)\)?)$/i);
  if (!m) return [offer, ""];
  return [m[1], (m[2] ?? "").replace(/^nieuwe /, "voor nieuwe ")];
}
// "de Mr Marvis kortingscode", maar "de kortingscode van De Sieraden Concurrent".
export const theCode = (name: string, word = "kortingscode") =>
  /^(?:de|het|the) /i.test(name) ? `de ${word} van ${name}` : `de ${name} ${word}`;
// Een merknaam met een punt aan het eind ("Shop at Lot.") geeft anders twee punten aan het eind van een zin, of
// een punt met een dubbele punt erachter.
export const onePoint = (text: string) => text.replace(/\.\.(?!\.)/g, ".").replace(/(\p{L}{3})\.(?=\s?:)/gu, "$1");

// Korte versies van de korting voor de titel, als de volledige tekst niet past. Voor wie of waarvoor de
// korting geldt blijft staan: "10% korting" mag alleen als er geen beperking is.
export function shortOffers(discount: string | null | undefined, code: string | null | undefined): string[] {
  const text = offerText(discount).replaceAll("€ ", "€"); // eigennamen (ASICS) houden hun hoofdletters
  // "12 boxen gratis verzending en 20% korting op je eerste box": het eerste deel past nog in een titel.
  const free = text.match(/^\d+ \p{L}+ gratis verzending/u)?.[0];
  if (free) return [free];
  // "1 extra maand gratis (alleen bij 2 jaar)": bij een abonnement is de korting soms een langere looptijd.
  const months = text.match(/^\d+ extra maand(?:en)? gratis/i)?.[0];
  if (months) return [months];
  const amount = text.match(/^(?:tot )?(?:\d+(?:[.,]\d+)?%|€\d+(?:[.,]\d+)?)/i)?.[0];
  if (!amount) return [];
  const kind = offerKind(code);
  if (kind === "newsletter") return [`${amount} via nieuwsbrief`];
  if (kind === "student") return [`${amount} voor studenten`];
  const rest = text.slice(amount.length).trim();
  if (/^korting( op (je bestelling|alles|deelnemende producten)| met kortio-code)?$/i.test(rest) &&
    (!/deelnemende/i.test(rest) || amount.startsWith("tot "))
  )
    return [`${amount} korting`];
  if (/^korting op (je|jouw) eerste bestelling$/i.test(rest)) return [`${amount} op 1e bestelling`];
  if (/^korting op je 2e pizza/i.test(rest)) return [`${amount} op je 2e pizza`];
  if (/nieuwe klanten/i.test(rest)) return [`${amount} voor nieuwe klanten`];
  if (/niet op sale/i.test(rest)) return [`${amount}, niet op sale`];
  if (/^extra korting op sale vanaf 2 artikelen$/i.test(rest)) return [`${amount} extra bij 2 sale-items`];
  if (/niet op alle producten/i.test(rest)) return [`${amount}, niet op alles`];
  // "10% korting op accessoires" -> "10% op accessoires", "10% korting (alleen in de app)" -> "10%, alleen in de app"
  const plain = rest.replace(/ ?\bkorting\b/, "").trim();
  const extra = plain.match(/^\((.*)\)$/)?.[1];
  return [extra ? `${amount}, ${extra}` : `${amount}${plain.startsWith(",") ? "" : " "}${plain}`.trim()];
}

// Google kapt titels af rond 60 tekens: valt een optie te lang uit, dan de volgende. De korting gaat voor
// de naam Kortio, want die zet Google zelf al boven het resultaat.
export function brandTitle(
  brand: Brand,
  now = new Date(),
  evidence: TestEvidence | null = null,
  max = 62,
): string {
  const slug = slugify(brand.name);
  const alias = brandAlias(slug);
  const period = titlePeriod(brand, now);
  const head = (name: string) => `${name} kortingscode ${period}`;
  // Eerst de echte naam, met de bijnaam erbij als dat past. Alleen de bijnaam pas als het niet anders kan.
  const names = [...new Set([nameWithAlias(brand.name, slug), brand.name, ...(alias ? [alias] : [])])];
  // Gaf de code bij de laatste test geen korting, dan beloven we die ook niet in de titel. Bij een
  // nieuwsbrief- of studentenkorting staat er altijd bij dat het geen losse code is.
  // Loopt het aanbod nu niet, dan staat er wat je bij die winkel wel krijgt.
  const none = evidence?.result === "none" || !!evidence?.paused;
  const full =
    !none && ["code", "link"].includes(offerKind(brand.code)) ? offerText(brand.discount_text, [brand.name, alias]) : "";
  const short = evidence?.paused && evidence.instead
    ? [evidence.instead.short]
    : none
      ? []
      : shortOffers(brand.discount_text, brand.code);
  const withOffer = (offer: string) =>
    names.flatMap((name) => [`${head(name)}: ${offer} | Kortio`, `${head(name)}: ${offer}`]);
  return (
    [...(full ? withOffer(full) : []), ...short.flatMap(withOffer)].find((t) => t.length <= max) ??
    // Net te lang: liever een korting die Google misschien afkapt dan helemaal geen korting.
    short.map((offer) => `${head(brand.name)}: ${offer}`).find((t) => t.length <= max + 3) ??
    // Past de korting alleen zonder de maand, dan gaat de korting voor.
    short.map((offer) => `${brand.name} kortingscode ${period.slice(-4)}: ${offer}`).find((t) => t.length <= max) ??
    [...names.map((name) => `${head(name)} | Kortio`), head(brand.name)].find((t) => t.length <= max) ??
    head(brand.name)
  );
}

export function expiredTitle(brand: Brand, now = new Date()): string {
  const year = new Intl.DateTimeFormat("nl-NL", { year: "numeric", timeZone: TZ }).format(now);
  const slug = slugify(brand.name);
  const options = [
    `${nameWithAlias(brand.name, slug)} kortingscode ${year}: nieuwe code volgt | Kortio`,
    `${brand.name} kortingscode ${year}: nieuwe code volgt | Kortio`,
    `${brand.name} kortingscode ${year}: nieuwe code volgt`,
  ];
  return options.find((t) => t.length <= 62) ?? options[options.length - 1];
}

const firstSentence = (text?: string) => text?.match(/^[^.]*\./)?.[0];

// Meta-beschrijving: aanbod, de uitslag van onze test en één feit van het merk zelf, zoals gratis verzending.
// Bewust zonder testdatum (Bart, 25-12-2026): Google toont soms wekenlang een oude kopie en dan lijkt de code
// verouderd. De datum staat wel op de pagina zelf. Maximaal 160 tekens; wat niet past valt weg.
export function brandDescription(
  brand: Brand,
  content?: BrandContent,
  now = new Date(),
  evidence: TestEvidence | null = null,
): string {
  const text = offerText(brand.discount_text, [brand.name, brandAlias(slugify(brand.name))]);
  // Is de korting te lang voor de eerste zin, dan staat hij er niet in. Anders viel ook de merknaam weg.
  return describe(brand, text, content, now, evidence) || describe(brand, "", content, now, evidence);
}

function describe(
  brand: Brand,
  fullOffer: string,
  content: BrandContent | undefined,
  now: Date,
  evidence: TestEvidence | null,
): string {
  const name = nameWithAlias(brand.name, slugify(brand.name));
  const kind = offerKind(brand.code);
  const [plain, limit] = splitOffer(fullOffer);
  // Bij een nieuwsbrief- of studentenkorting staat al in de zin voor wie hij is.
  const offer = (limit && kind === "code" ? `${plain} (${limit})` : plain).replace(/ (voor nieuwe klanten)$/, " ($1)");
  const recent = testedWithin(brand.last_verified_at, 90, now);
  const cart = plainAmounts(evidence);
  const refused = evidence?.refused?.length ?? 0;
  const shipping = firstSentence(content?.shipping?.text);
  const fact = shipping && shipping.length <= 70 ? shipping : undefined;
  // "kortingscode voor 10% korting", maar "kortingscode: tot 25% korting" en "voor een gratis eerste proefdruk".
  const lead = !offer
    ? `${name} kortingscode`
    : /^(?:\d+(?:[.,]\d+)?%|€)/.test(offer)
      ? `${name} kortingscode voor ${offer}`
      : /^gratis eerste/.test(offer)
        ? `${name} kortingscode voor een ${offer}`
        : `${name} kortingscode: ${offer}`;
  const other = offer ? `${name} kortingscode: ${offer}` : `${name} kortingscode`;
  const parts = evidence?.paused
    ? [
        evidence.instead ? `${name} kortingscode: ${evidence.instead.offer}.` : `${name} kortingscode en korting.`,
        `${pausedOffer(brand.code, offer)} liep niet toen we keken.`,
        fact,
      ]
    : kind === "newsletter"
      ? [
          `${other}, via de nieuwsbrief.`,
          refused > 2 ? `We probeerden ook ${refused} andere codes: die gaven geen korting.` : undefined,
          "Schrijf je in en je krijgt de korting per mail.",
          fact,
        ]
      : kind === "student"
        ? [
            `${other}${/unidays/i.test(offer) ? "" : `, via ${studentService(brand.code)}`}.`,
            "Een losse kortingscode hebben we nu niet.",
            fact,
          ]
        : kind === "link"
          ? [`${other}, via een uitnodigingslink.`, "Je hebt geen code nodig. Je leest hier voor wie het aanbod is en waar je op let."]
          : [
              evidence?.result === "none"
                ? `${lead}. Bij onze laatste test gaf hij geen korting; je leest hier hoe dat zit.`
                : evidence?.result === "untested"
                  ? `${lead}. We konden hem niet zelf testen; je leest hier waarom.`
                  : evidence?.result === "same"
                    ? `${lead}. Een deel daarvan krijg je ook zonder code.`
                    : `${lead}${recent ? `, door ons getest${cart ? `: ${cart.before} werd ${cart.after}` : ""}` : ""}.`,
              fact,
              "Tik op de code: hij wordt gekopieerd en de webshop opent.",
              "Kortio is gratis en zonder account.",
            ];
  if (onePoint(parts[0]!).length > 160) return "";
  let out = "";
  for (const part of parts) {
    if (!part) continue;
    const next = onePoint(out ? `${out} ${part}` : part);
    if (next.length <= 160) out = next;
  }
  return out;
}

// Het rijtje "Meer kortingscodes" op de merkpagina. De merken van een categorie staan in een vaste kring en elke
// pagina linkt naar de volgende merken in die kring. Zo krijgt elk merk links van andere merkpagina's; tot
// 25-12-2026 wezen alle pagina's naar dezelfde acht en kregen 160 van de 223 merken er geen een.
// Merken die net in Kortio staan gaan voor (hoogstens vier), want die moet Google nog vinden.
// Pagina en build moeten exact hetzelfde rijtje opleveren, ook als de pagina alleen deze merken kent.
const RELATED_NEW_DAYS = 60;
// Kleine categorieën zonder eigen pagina: aanvullen vanuit de categorie die er het dichtst bij ligt.
const RELATED_GROUP: Record<string, string> = { Kinderen: "Wonen", Reizen: "Wonen" };
// Met de hand gekozen: wie geboortekaartjes zoekt, zoekt ook cadeaus en babykleding.
const RELATED_FIRST: Record<string, string[]> = {
  "hippe-geboortekaartjes": ["liewood", "little-z", "kinderkleding-nl", "your-suprise", "it-s-a-present", "mijn-snoepgoed"],
};
const ringPosition = (slug: string) => [...slug].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 9973, 7);

export function relatedBrands(brand: Brand, brands: Brand[], count = 8, now = new Date()): Brand[] {
  const group = (b: Brand) => RELATED_GROUP[b.category_name ?? ""] ?? b.category_name;
  const own = slugify(brand.name);
  const start = ringPosition(own);
  const distance = (b: Brand) => (ringPosition(slugify(b.name)) - start + 9973) % 9973;
  const picked = (RELATED_FIRST[own] ?? [])
    .map((slug) => brands.find((b) => slugify(b.name) === slug))
    .filter((b): b is Brand => !!b);
  // Zonder categorie zijn merken niet aan elkaar verwant (anders telt null === null als match).
  const others = group(brand)
    ? brands
        .filter((b) => b.id !== brand.id && group(b) === group(brand) && !picked.includes(b))
        .sort((a, b) => distance(a) - distance(b) || a.name.localeCompare(b.name, "nl"))
    : [];
  const recent = others
    .filter((b) => b.created_at && daysSince(b.created_at, now) <= RELATED_NEW_DAYS)
    .slice(0, 4);
  // Twee plekken voor winkels met een vergoeding (2-1-2027): Google had toen 15 van die 31 pagina's nog nooit
  // opgehaald. Ook hier de eerstvolgende in de kring, zodat ze over alle pagina's verdeeld zijn. De pagina meldt dit.
  const paid = others.filter((b) => earnsCommission(b.website_url) && !recent.includes(b)).slice(0, 2);
  const first = [...picked, ...paid, ...recent];
  return [...first, ...others.filter((b) => !first.includes(b))].slice(0, count);
}
