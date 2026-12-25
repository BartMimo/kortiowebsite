// Cijfers en tabelregels voor de categoriepagina's, rechtstreeks uit onze winkeltests. Verdwijnt het bewijs
// van een merk (te oud of andere code), dan telt dat merk hier vanzelf niet meer mee.
import type { Brand } from "./catalog.ts";
import { offerKind, offerText } from "./brand-seo.ts";
import type { OfferKind } from "./brand-seo.ts";
import { datesNL } from "./dates.ts";
import { amounts } from "./evidence.ts";
import type { TestEvidence } from "./evidence.ts";
import { slugify } from "./slug.ts";
import { testEvidence } from "./test-evidence.ts";

export type OverviewRow = { to: string; name: string; offer: string; result: string };
export type CategoryOverview = {
  direct: OverviewRow[]; // code zonder inschrijving
  signup: OverviewRow[]; // korting via de nieuwsbrief, als student of via een link
  ways: string; // "via de nieuwsbrief of als student", voor de kop boven die tabel
  seen: number; // hoeveel codes in onze test korting gaven
  text: string;
};

function result(e: TestEvidence | null): string {
  const a = amounts(e);
  switch (e?.result) {
    case "discount":
      return a ? `${a.before} werd ${a.after}` : "korting gekregen";
    case "same":
      return "deels ook zonder code";
    case "none":
      return "geen korting";
    case "untested":
      return "niet zelf te testen";
    default:
      return "nog geen uitslag";
  }
}

// Alleen een vast percentage dat ook zo in de winkelwagen verscheen. "€10 korting" of "50% op je 2e pizza" telt niet
// mee, want dan hangt het percentage af van hoeveel er in onze winkelwagen lag. "15% korting op losse pods" ook niet:
// daar lagen alleen producten in waar de code voor geldt.
function percent(brand: Brand, e: TestEvidence | null): number | null {
  const promised = Number(brand.discount_text?.match(/^(\d+(?:[.,]\d+)?)%/)?.[1]?.replace(",", "."));
  if (!promised || e?.result !== "discount" || !e.before || !e.after || e.mixed) return null;
  if (/korting op (?!je |jouw |alles)|niet op alle/i.test(brand.discount_text ?? "")) return null;
  return Math.abs((1 - e.after / e.before) * 100 - promised) <= 1 ? promised : null;
}
const viaText: Record<Exclude<OfferKind, "code">, [way: string, result: string]> = {
  newsletter: ["via de nieuwsbrief", "via de nieuwsbrief"],
  student: ["als student", "met een studentenaccount"],
  link: ["via een link", "via een uitnodigingslink"],
};

// Liep het aanbod niet, dan staat erbij wat je bij die winkel wel krijgt.
const stopped = (e: TestEvidence) => `liep niet toen we keken${e.instead ? `; wel ${e.instead.offer}` : ""}`;

const list = (names: string[], and = "en") =>
  names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} ${and} ${names.at(-1)}`;

export function categoryOverview(brands: Brand[], now = new Date()): CategoryOverview {
  const all = [...brands]
    .sort((a, b) => a.name.localeCompare(b.name, "nl"))
    .map((brand) => ({ brand, kind: offerKind(brand.code), evidence: testEvidence(brand, now) }));
  const row = ({ brand }: (typeof all)[number], text: string): OverviewRow => ({
    to: `/m/${slugify(brand.name)}`,
    name: brand.name,
    offer: offerText(brand.discount_text, [brand.name]) || "korting",
    result: text,
  });
  const direct = all.filter((x) => x.kind === "code");
  const signup = all.filter((x) => x.kind !== "code");
  const seen = direct.filter((x) => x.evidence?.result === "discount");
  const dates = seen.map((x) => x.evidence!.tested).sort();
  const measured = seen
    .map((x) => ({ name: x.brand.name, value: percent(x.brand, x.evidence) }))
    .filter((x): x is { name: string; value: number } => x.value !== null)
    .sort((a, b) => a.value - b.value);
  const top = measured.filter((x) => x.value === measured.at(-1)?.value);
  // Codes met een hoger percentage dat maar voor een deel van de bestelling geldt, zoals "50% op je 2e pizza".
  const higher = seen
    .filter((x) => !measured.some((m) => m.name === x.brand.name))
    .filter((x) => Number(x.brand.discount_text?.match(/(\d+(?:[.,]\d+)?)%/)?.[1]?.replace(",", ".")) > (top[0]?.value ?? 0))
    .map((x) => `bij ${x.brand.name} krijg je ${offerText(x.brand.discount_text, [x.brand.name])}`);
  const when = dates.length ? ` ${datesNL(dates[0], dates.at(-1)!)}` : "";
  const text = [
    `Bij ${direct.length === 1 ? "deze webshop" : `deze ${direct.length} webshops`} krijg je een code zonder je in te schrijven voor een nieuwsbrief.`,
    seen.length > 0 &&
      `${seen.length === direct.length ? (seen.length === 1 ? "Daar" : "Bij allemaal") : `Bij ${seen.length} daarvan`} zagen we de korting${when} zelf in de winkelwagen of bij het afrekenen.`,
    measured.length >= 5 &&
      `Bij codes die in onze test een vast percentage van de hele winkelwagen afhaalden, was de middelste korting ${String(measured[measured.length >> 1].value).replace(".", ",")}% en de hoogste ${String(top[0].value).replace(".", ",")}%, ${
        top.length <= 3 ? `bij ${list(top.map((x) => x.name))}` : `bij ${top.length} webshops`
      }.`,
    measured.length >= 5 &&
      higher.length > 0 &&
      `Hoger kan ook, op een deel van je bestelling: ${list(higher)}.`,
  ]
    .filter(Boolean)
    .join(" ");
  return {
    direct: direct.map((x) => row(x, result(x.evidence))),
    signup: signup.map((x) =>
      row(x, x.evidence?.paused ? stopped(x.evidence) : viaText[x.kind as keyof typeof viaText][1]),
    ),
    ways: list(
      (Object.keys(viaText) as (keyof typeof viaText)[])
        .filter((kind) => signup.some((x) => x.kind === kind))
        .map((kind) => viaText[kind][0]),
      "of",
    ),
    seen: seen.length,
    text,
  };
}
