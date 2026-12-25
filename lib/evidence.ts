// Testbewijs: de vorm van een uitslag en de regels om hem op te schrijven. Bewust zonder de gegevens zelf
// (die laadt test-evidence.ts), want dit bestand zit in het script van elke pagina.
import type { Brand } from "./catalog.ts";

export type TestEvidence = {
  code: string; // de code op het moment van testen
  discount: string; // de kortingstekst op het moment van testen
  tested: string; // jjjj-mm-dd
  // discount: korting gezien. none: getest, geen korting. untested: niet zelf te testen.
  // offer: geen code maar een aanbod (nieuwsbrief of studentenkorting) dat we op de site hebben gelezen.
  // same: de code werd aangenomen, maar zonder code kreeg je (bijna) dezelfde korting.
  result: "discount" | "none" | "untested" | "offer" | "same";
  before?: number;
  after?: number;
  currency?: "GBP" | "USD"; // leeg = euro
  what?: string; // wat er in de winkelwagen lag, als "een winkelwagen" niet klopt
  product?: string; // alleen als het zeker om één artikel ging
  sale?: boolean; // dat artikel was al afgeprijsd
  // De korting ging maar van een deel van de winkelwagen af. De bedragen staan dan alleen bij de uitleg (note)
  // en niet los in de beschrijving voor Google of bovenaan de pagina.
  mixed?: boolean;
  // Dezelfde code met België als land in de winkelwagen: wel of geen korting. Een zin als het anders zit.
  be?: boolean | string;
  refused?: string[]; // codes die bij dezelfde test geen korting gaven
  note?: string; // extra zin voor de lezer
  // Een nieuwsbrief- of studentenkorting die niet liep toen we keken (jjjj-mm-dd). instead: wat je bij die winkel
  // dan wel krijgt, gelezen op de site van de winkel. offer: "10% korting op je eerste bestelling via de app",
  // short: "10% via de app" (voor de titel). who, not, how en source gaan in dat geval over instead.
  paused?: string;
  instead?: { offer: string; short: string };
  // Voorwaarden van de winkel zelf, met bron. Alleen wat we daar hebben gelezen.
  who?: string;
  min?: string;
  not?: string;
  combine?: string;
  valid?: string;
  how?: string;
  source?: string;
};

const symbols = { EUR: "€", GBP: "£", USD: "$" };
export function money(amount: number, currency: TestEvidence["currency"] | "EUR" = "EUR"): string {
  return (
    symbols[currency] +
    amount.toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  );
}

export type Amounts = { before: string; after: string; saved: string };
export function amounts(e: TestEvidence | null | undefined): Amounts | null {
  if (e?.result !== "discount" || e.before === undefined || e.after === undefined) return null;
  return {
    before: money(e.before, e.currency),
    after: money(e.after, e.currency),
    saved: money(e.before - e.after, e.currency),
  };
}

// Bedragen die ook zonder uitleg kloppen.
export const plainAmounts = (e: TestEvidence | null | undefined): Amounts | null => (e?.mixed ? null : amounts(e));
// "een winkelwagen van €109,00 werd €98,10"
export function cartLine(e: TestEvidence, a: Amounts): string {
  return `${e.what ?? "een winkelwagen"} van ${a.before} werd ${a.after}`;
}

export type Condition = { label: string; text: string };
// Voorwaarden bij de code: eerst wat de winkel zelf schrijft, anders wat uit onze kortingstekst volgt.
export function conditions(
  brand: Pick<Brand, "discount_text" | "is_temporary" | "valid_until">,
  e: TestEvidence | null,
  until: string | null,
): Condition[] {
  const text = brand.discount_text ?? "";
  const from = text.match(/vanaf (€ ?\d+(?:[.,]\d+)?)/i)?.[1];
  const rows: [string, string | undefined | null | false][] = [
    [
      "Voor wie",
      e?.who ??
        (/eerste bestelling/i.test(text)
          ? "Alleen voor je eerste bestelling."
          : text.match(/nieuwe (klanten|inschrijvers)/i)
            ? `Alleen voor ${text.match(/nieuwe (klanten|inschrijvers)/i)![0].toLowerCase()}.`
            : undefined),
    ],
    ["Vanaf", e?.min ?? (from && `Je bestelt voor minstens ${from}.`)],
    [
      "Niet op",
      e?.not ??
        (/niet op sale/i.test(text)
          ? "Artikelen die al zijn afgeprijsd."
          : /niet op (alle|afgeprijsde)/i.test(text)
            ? "De code werkt niet op alle producten."
            : undefined),
    ],
    ["Afgeprijsd", e?.sale && !e.not && "Bij onze test gaf de code ook korting op een artikel dat al was afgeprijsd."],
    ["Combineren", e?.combine],
    [
      "België",
      typeof e?.be === "string"
        ? e.be
        : e?.be === true
          ? "Met België als land gaf de code ook korting."
          : e?.be === false && "Met België als land gaf de code geen korting.",
    ],
    ["Geldig", until ? `Tot en met ${until}.` : e?.valid],
  ];
  return rows.filter((r): r is [string, string] => !!r[1]).map(([label, value]) => ({ label, text: value }));
}
