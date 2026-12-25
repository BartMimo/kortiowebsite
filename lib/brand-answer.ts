// Het antwoord op "Werkt de <merk> kortingscode?" voor de merkpagina. Eén hele zin met code, korting, merk en
// bedragen, zodat een bezoeker en een AI-dienst hem los kunnen lezen. De testdatum staat bewust niet in die zin
// maar in een eigen regel eronder: Google mag de zin als beschrijving gebruiken, en daar wil Bart geen datum.
import type { Brand } from "./catalog.ts";
import {
  dateNL,
  isPlainCode,
  offerKind,
  onePoint,
  pausedOffer,
  splitOffer,
  studentService,
  testedWithin,
  theCode,
} from "./brand-seo.ts";
import { amounts, cartLine, plainAmounts } from "./evidence.ts";
import type { TestEvidence } from "./evidence.ts";

export type BrandAnswer = {
  lead: string; // regel onder de H1
  question: string;
  text: string; // het antwoord
  checked: string | null; // "24 december 2026, door Kortio"
  refused: { intro: string; codes: string[] } | null;
};

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
// "gratis eerste proefdruk" -> "een gratis eerste proefdruk"
const asObject = (offer: string) => (/^gratis eerste/i.test(offer) ? `een ${offer}` : offer);
// Bij sommige van deze winkels werkte wel een code die we niet plaatsen (bijna verlopen, of van een andere
// kortingssite). Daarom staat er wat wij hebben, en niet dat er geen code bestaat.
export const NO_CODE = "Een losse kortingscode hebben we nu niet.";

// De nieuwste testdatum telt: die uit de database of die van onze testuitslag.
export const lastTested = (brand: Pick<Brand, "last_verified_at">, evidence: TestEvidence | null) =>
  [brand.last_verified_at?.slice(0, 10), evidence?.tested].filter(Boolean).sort().at(-1);

export function brandAnswer(
  brand: Brand,
  fullOffer: string,
  evidence: TestEvidence | null,
  now = new Date(),
): BrandAnswer {
  const answer = compose(brand, fullOffer, evidence, now);
  return { ...answer, lead: onePoint(answer.lead), text: onePoint(answer.text) };
}

function compose(brand: Brand, fullOffer: string, evidence: TestEvidence | null, now: Date): BrandAnswer {
  const kind = offerKind(brand.code);
  const { name } = brand;
  const [offer, limit] = splitOffer(fullOffer);
  const last = lastTested(brand, evidence);
  const verified = last ? dateNL(last) : null;
  const what = isPlainCode(brand.code) ? `de code ${brand.code!.trim()}` : "het aanbod";
  const code = isPlainCode(brand.code) ? `De kortingscode ${brand.code!.trim()}` : "Het aanbod";
  const it = isPlainCode(brand.code) ? "hem" : "het";
  const note = evidence?.note ? ` ${evidence.note}` : "";
  const list = evidence?.refused ?? [];
  const refused = list.length
    ? {
        codes: list,
        intro:
          list.length === 1
            ? "Deze code probeerden we ook, maar hij gaf geen korting:"
            : "Deze codes probeerden we ook, maar ze gaven geen korting:",
      }
    : null;
  const base = { question: `Werkt ${theCode(name)}?`, refused };
  // "4 maanden gratis Google AI Pro" noemt het merk al.
  const at = `${capital(offer || "korting")}${offer.includes(name) ? "" : ` bij ${name}`}`;
  // "20% korting bij Vivid Green, niet op alle producten."
  const atLimited = limit ? `${at}, ${limit}` : at;

  if (evidence?.paused) {
    const gone = pausedOffer(brand.code, offer);
    const { instead } = evidence;
    return {
      ...base,
      lead: `${instead ? `${capital(instead.offer)}. ` : ""}${gone} liep niet toen we keken.`,
      text: `${NO_CODE}${instead ? ` Wel krijg je bij ${name} ${instead.offer}.` : ""} ${gone} liep niet toen we keken.${note}`,
      checked: `${dateNL(evidence.paused)}, door Kortio`,
    };
  }
  if (kind === "newsletter")
    return {
      ...base,
      lead: `${at}, via de nieuwsbrief.`,
      text: `${NO_CODE} ${
        offer ? `Wel krijg je ${offer} bij ${name}` : `Wel krijg je korting bij ${name}`
      } als je je inschrijft voor de nieuwsbrief.${note}`,
      checked: verified && `${verified}, op de site van ${name}`,
    };
  if (kind === "student") {
    const student = `${offer || "studentenkorting"}${/unidays/i.test(offer) ? "" : ` via ${studentService(brand.code)}`}`;
    return {
      ...base,
      lead: `${capital(student)} bij ${name}.`,
      text: `${NO_CODE} Studenten krijgen bij ${name} wel ${student}.${note}`,
      checked: verified && `${verified}, door Kortio`,
    };
  }
  if (evidence?.result === "none")
    return {
      ...base,
      lead: "Deze code gaf bij onze laatste test geen korting. Hieronder lees je hoe dat zit.",
      text: `Bij onze laatste test niet. We probeerden ${what} bij ${name} en kregen geen korting.${note}`,
      checked: `${dateNL(evidence.tested)}, door Kortio`,
    };
  if (evidence?.result === "same")
    return {
      ...base,
      lead: `${atLimited}. Een deel daarvan krijg je ook zonder code.`,
      text: `${capital(what)} werd in onze test aangenomen, maar je hebt hem voor een deel van de korting niet nodig.${note}`,
      checked: `${dateNL(evidence.tested)}, door Kortio`,
    };
  if (evidence?.result === "untested")
    return {
      ...base,
      lead: `${atLimited}. We konden ${isPlainCode(brand.code) ? "deze code" : "dit aanbod"} niet zelf testen.`,
      text: `Dat weten we niet zeker, want we konden ${what} bij ${name} niet zelf testen.${note}`,
      checked: null,
    };

  const cart = amounts(evidence);
  const plain = plainAmounts(evidence);
  const yes = testedWithin(last, 45, now) ? "Ja." : "Bij onze laatste test wel.";
  if (evidence) {
    const proof = !cart
      ? ""
      : evidence.product
        ? `: ${evidence.product} kostte ${cart.after} in plaats van ${cart.before}`
        : `: ${cartLine(evidence, cart)}`;
    return {
      ...base,
      lead: `${atLimited}. Door ons getest${plain ? `: ${cartLine(evidence, plain)}` : ""}.`,
      text: `${yes} ${code} gaf in onze test ${asObject(offer) || "korting"} bij ${name}${proof}.${note}`,
      checked: `${verified}, door Kortio`,
    };
  }
  return {
    ...base,
    lead: `${atLimited}${verified ? ". Door ons getest." : "."}`,
    text: verified
      ? `${yes} ${code} gaf in onze laatste test ${asObject(offer) || "korting"} bij ${name}.`
      : `${code} staat actief in Kortio, maar we hebben ${it} nog niet zelf getest.`,
    checked: verified && `${verified}, door Kortio`,
  };
}
