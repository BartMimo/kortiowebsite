// Extra vragen op de merkpagina, gekozen op wat mensen volgens Search Console echt zoeken ("blakely kortingscode
// influencer", "rituals coupon code"). Alleen antwoorden uit onze eigen test of van de site van de winkel.
// Regel: code = de code in Kortio toen het antwoord is geschreven. Verandert die, of is checked ouder dan
// 90 dagen, dan verdwijnen de vragen vanzelf van de pagina.
import type { Brand } from "./catalog.ts";
import { testedWithin } from "./dates.ts";
import { slugify } from "./slug.ts";

export type BrandQuestion = { question: string; answer: string };
type Entry = { code: string; checked: string; items: BrandQuestion[] };

export const brandQuestions: Record<string, Entry> = {
  blakely: {
    code: "BLACK15",
    checked: "2026-12-28",
    items: [
      {
        question: "Werkt er een kortingscode van een Blakely-influencer?",
        answer:
          "We probeerden drie codes die online rondgaan: TIKTOK10, R10 en CHLOEL15. Ze gaven op 28 december 2026 geen korting. BLACK15 gaf die dag wel 5%.",
      },
      {
        question: "Wat levert meer op: BLACK15 of de €10 korting via een vriend?",
        answer:
          "Tot een bestelling van €200 is de €10 korting via een vriend voordeliger, daarboven BLACK15 met 5%. Die €10 krijg je alleen na een uitnodiging, op je eerste bestelling en vanaf €79.",
      },
    ],
  },
  "xxl-nutrition": {
    code: "Schrijf je in bij de nieuwsbrief",
    checked: "2026-12-24",
    items: [
      {
        question: "Werkt er een influencercode bij XXL Nutrition?",
        answer:
          "We vonden er geen die werkt. We probeerden onder meer XXLEMIEL15, XXLLOIS15, ESMEE en ALICE; die gaven op 24 december 2026 geen korting. Via de nieuwsbrief krijg je wel 10% korting op je eerste bestelling.",
      },
    ],
  },
  rituals: {
    code: "VIA UNIDAYS",
    checked: "2026-12-25",
    items: [
      {
        question: "Is er een couponcode voor Rituals?",
        answer:
          "Een losse couponcode (ook wel coupon code of actiecode) voor Rituals hebben we nu niet. Zonder code krijg je wel 10% korting op je eerste bestelling via de Rituals-app.",
      },
    ],
  },
  doonails: {
    code: "KELLY15",
    checked: "2027-01-02",
    items: [
      {
        question: "Welke Doonails kortingscode geeft de meeste korting?",
        answer:
          "Van de codes die we probeerden is dat KELLY15, met 15% korting. DOONAILS10 werkt ook, maar geeft 10%. EVIE20, een code van 20% uit een bericht op Instagram, gaf op 2 januari 2027 geen korting.",
      },
    ],
  },
  "mr-marvis": {
    code: "WELCOME10",
    checked: "2026-12-24",
    items: [
      {
        question: "Moet je je inschrijven voor de nieuwsbrief van Mr Marvis?",
        answer:
          "Voor WELCOME10 hoefden we ons bij onze test niet in te schrijven: de code gaf meteen 10% korting. Mr Marvis geeft zelf ook 10% welkomstkorting als je je voor het eerst inschrijft voor de nieuwsbrief.",
      },
    ],
  },
  superdry: {
    code: "EXTRA10",
    checked: "2027-01-02",
    items: [
      {
        question: "Welke korting kies je bij Superdry?",
        answer:
          "Koop je twee of meer sale-artikelen, gebruik dan EXTRA10 voor 10% extra korting. Is het je eerste bestelling en meld je je aan bij Superdry, dan krijg je 15% korting.",
      },
    ],
  },
  engwe: {
    code: "KORTIO",
    checked: "2027-01-02",
    items: [
      {
        question: "Is er een betere ENGWE kortingscode dan die op de site van ENGWE?",
        answer:
          "Ja. ENGWE toont op de eigen site een code voor nieuwe klanten van 2%. De code KORTIO gaf in onze test 10% korting op de ENGWE Y700. De code werkt niet op alle producten.",
      },
    ],
  },
};

export function questionsFor(brand: Pick<Brand, "name" | "code">, now = new Date()): BrandQuestion[] {
  const entry = brandQuestions[slugify(brand.name)];
  return entry && entry.code === brand.code?.trim() && testedWithin(entry.checked, 90, now) ? entry.items : [];
}
