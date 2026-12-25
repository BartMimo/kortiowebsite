// Cijfers van onze kortingscodetest van 24 december 2026, voor /onderzoek/werken-kortingscodes en de homepage.
// Wat per webshop is gemeten, telt tests/code-test.test.ts na uit het openbare CSV-bestand. De andere cijfers (raden,
// twee groepen codes later opnieuw) staan met hun bron in ../data/2026-12-25-seo-ai/onderzoek/cijfers.json.
// Dit is de uitkomst van één meetdag en verandert dus niet mee met de codes op de site.
export type Share = { part: number; of: number };
export const codeTest = {
  path: "/onderzoek/werken-kortingscodes",
  csv: "/onderzoek/kortingscodetest-2026-12-24.csv",
  image: "/images/onderzoek/kortingscodetest-2026-12-24.png",
  date: "2026-12-24",
  published: "2026-12-25",
  online: 191, // codes op Kortio die je kunt intypen
  untested: 9, // niet te testen, bijvoorbeeld door inloggen
  tested: 182,
  worked: 135,
  failed: 46,
  same: 1, // zelfde korting ook zonder code
  // Zes uitkomsten zijn onzeker: winkel dicht, tikfout van ons, of een lopende actie. Zonder die zes:
  certain: { part: 135, of: 176 },
  // Laatste geslaagde test vóór 24 december.
  lastTest: {
    month: { part: 126, of: 130 }, // hoogstens 30 dagen ervoor
    twoMonths: { part: 3, of: 10 }, // 61 tot 71 dagen ervoor
    never: { part: 6, of: 42 }, // geen eerdere geslaagde test bekend
  },
  fourDays: 97, // zoveel van de 130 waren vier dagen eerder nog getest
  // Dezelfde codes later opnieuw geprobeerd, met de 95%-marge.
  later: {
    october: { part: 16, of: 28, margin: [39, 73], retried: 25 },
    december: { part: 55, of: 60, margin: [82, 96] },
  },
  // Aantal werkende codes per gemeten korting, afgerond op hele procenten.
  discounts: [
    ["Minder dan 5%", 6],
    ["5%", 11],
    ["6 tot 9%", 5],
    ["10%", 82],
    ["11 tot 14%", 2],
    ["15%", 19],
    ["20% of meer", 10],
  ] as [string, number][],
  median: 10,
  atMostTen: 104,
  twentyOrMore: 10,
  guesses: { part: 7, of: 183, shops: 40, brokenShops: 36, welcome: { part: 2, of: 38 } },
  ownWelcome: { part: 42, of: 45 }, // webshops waar WELKOM10 of WELCOME10 al als code op Kortio stond
  countryShops: 96,
  countries: [
    ["BE", "België", 93, 94],
    ["DE", "Duitsland", 80, 83],
    ["FR", "Frankrijk", 72, 73],
    ["ES", "Spanje", 69, 70],
    ["GB", "Verenigd Koninkrijk", 52, 56],
    ["US", "Verenigde Staten", 39, 43],
  ] as [string, string, number, number][],
  // Vervolg voor de 46 codes die niet werkten.
  followUp: { other: 15, newsletter: 19, offline: 10, marked: 2 },
  method: { script: 111, browser: 71, fakeRefused: 156 },
  guessedOnline: 35, // minstens zoveel van de 182 codes vonden we door te proberen
  commission: { part: 25, of: 27, otherPart: 110, otherOf: 155 },
};
export const share = ({ part, of }: Share) => Math.round((part / of) * 100);
