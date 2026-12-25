// Het antwoord op "Werkt de <merk> kortingscode?" voor de merkpagina. Eén hele zin met code, korting, merk en
// bedragen, zodat een bezoeker en een AI-dienst hem los kunnen lezen. De testdatum staat bewust niet in die zin
// maar in een eigen regel eronder: Google mag de zin als beschrijving gebruiken, en daar wil Bart geen datum.
import type { Brand } from "./catalog.ts";
import { dateNL, isPlainCode, offerKind, pausedOffer, testedWithin } from "./brand-seo.ts";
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

export function brandAnswer(
  brand: Brand,
  offer: string,
  evidence: TestEvidence | null,
  now = new Date(),
): BrandAnswer {
  const kind = offerKind(brand.code);
  const { name } = brand;
  const last = [brand.last_verified_at?.slice(0, 10), evidence?.tested].filter(Boolean).sort().at(-1);
  const verified = last ? dateNL(last) : null;
  const what = isPlainCode(brand.code) ? `de code ${brand.code!.trim()}` : "het aanbod";
  const code = isPlainCode(brand.code) ? `De kortingscode ${brand.code!.trim()}` : "Het aanbod";
  const it = isPlainCode(brand.code) ? "hem" : "het";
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
  const base = { question: `Werkt de ${name} kortingscode?`, refused };
  const at = offer ? `${capital(offer)} bij ${name}` : `Korting bij ${name}`;

  if (evidence?.paused) {
    const gone = pausedOffer(kind);
    const { instead } = evidence;
    return {
      ...base,
      lead: `${instead ? `${capital(instead.offer)}. ` : ""}${gone} liep niet toen we keken.`,
      text: `Een losse code die voor iedereen werkt hebben we niet gevonden.${
        instead ? ` Wel krijg je bij ${name} ${instead.offer}.` : ""
      } ${gone}${offer ? ` (${offer.replace(/ via unidays| \(alleen studenten\)/gi, "")})` : ""} liep niet toen we keken.${
        evidence.note ? ` ${evidence.note}` : ""
      }`,
      checked: `${dateNL(evidence.paused)}, door Kortio`,
    };
  }
  if (kind === "newsletter")
    return {
      ...base,
      lead: `${at}, via de nieuwsbrief.`,
      text: `Een losse code die voor iedereen werkt hebben we niet gevonden. ${
        offer ? `Wel krijg je ${offer} bij ${name}` : `Wel krijg je korting bij ${name}`
      } als je je inschrijft voor de nieuwsbrief.${evidence?.note ? ` ${evidence.note}` : ""}`,
      checked: verified && `${verified}, op de site van ${name}`,
    };
  if (kind === "student") {
    const student = `${offer.replace(/ \(alleen studenten\)/i, "") || "studentenkorting"}${/unidays/i.test(offer) ? "" : " via UNiDAYS"}`;
    return {
      ...base,
      lead: `${capital(student)} bij ${name}.`,
      text: `Een losse code die voor iedereen werkt hebben we niet gevonden. Studenten krijgen bij ${name} wel ${student}. Je hebt daar een studentenaccount voor nodig.${evidence?.note ? ` ${evidence.note}` : ""}`,
      checked: verified && `${verified}, door Kortio`,
    };
  }
  if (evidence?.result === "none")
    return {
      ...base,
      lead: "Deze code gaf bij onze laatste test geen korting. Hieronder lees je hoe dat zit.",
      text: `Bij onze laatste test niet. We probeerden ${what} bij ${name} en kregen geen korting. ${evidence.note ?? ""}`.trim(),
      checked: `${dateNL(evidence.tested)}, door Kortio`,
    };
  if (evidence?.result === "same")
    return {
      ...base,
      lead: `${at}. Een deel van die korting krijg je ook zonder code.`,
      text: `${capital(what)} werd in onze test aangenomen, maar je hebt hem voor een deel van de korting niet nodig. ${evidence.note ?? ""}`.trim(),
      checked: `${dateNL(evidence.tested)}, door Kortio`,
    };
  if (evidence?.result === "untested")
    return {
      ...base,
      lead: `${at}. We konden ${isPlainCode(brand.code) ? "deze code" : "dit aanbod"} niet zelf testen.`,
      text: `Dat weten we niet zeker, want we konden ${what} bij ${name} niet zelf testen. ${evidence.note ?? ""}`.trim(),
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
      lead: `${at}. Door ons getest${plain ? `: ${cartLine(evidence, plain)}` : ""}.`,
      text: `${yes} ${code} gaf in onze test ${asObject(offer) || "korting"} bij ${name}${proof}.${
        evidence.note ? ` ${evidence.note}` : ""
      }`,
      checked: `${verified}, door Kortio`,
    };
  }
  return {
    ...base,
    lead: `${at}${verified ? ". Door ons getest." : "."}`,
    text: verified
      ? `${yes} ${code} gaf in onze laatste test ${asObject(offer) || "korting"} bij ${name}.`
      : `${code} staat actief in Kortio, maar we hebben ${it} nog niet zelf getest.`,
    checked: verified && `${verified}, door Kortio`,
  };
}
