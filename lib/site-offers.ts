// Waar de website iets anders laat zien dan in de database staat, omdat onze test of de winkel iets anders uitwees.
// De database blijft zoals hij is, want de telefoonapps tonen die tekst ook. De eerste waarde is steeds de tekst of
// code uit de database: wijzigt die, dan vervalt de regel hier vanzelf.
import { slugify } from "./slug.ts";

// Kortingstekst: [in de database, op de site].
const offers: Record<string, [string, string]> = {
  "air-up": ["15% Korting", "15% Korting op losse pods"],
  donnay: ["15% Korting (nieuwsbriefcode, niet op sale-artikelen)", "15% Korting (niet op sale)"],
  hairgivers: ["10% Korting, niet op afgeprijsde sets", "10% Korting, niet op alle producten"],
  licentie2go: [
    "10% Korting (nieuwe klanten, o.a. Norton, McAfee, NordVPN)",
    "10% Korting (nieuwe klanten, op onder meer Norton, McAfee en NordVPN)",
  ],
  "marley-spoon": ["Tot €107 korting", "12 boxen gratis verzending en 20% Korting op je eerste box"],
  narwal: ["5% Korting op robotstofzuigers", "5% Korting"],
  parfumdreams: ["Tot €15 Korting vanaf €69 (nieuwe inschrijvers)", "€10 Korting vanaf €69 (nieuwe inschrijvers)"],
};
// Studentenkorting die niet via UNiDAYS loopt.
const codes: Record<string, [string, string]> = { nike: ["VIA UNIDAYS", "VIA SHEERID"] };
// Merken die online blijven terwijl de korting bij onze laatste controle niet lukte: [code, melding, datum van die
// controle]. Staat op elke kaart en in elk rijtje, tot er in de database een latere geslaagde test staat.
// tests/evidence.test.ts bewaakt dat dit gelijk loopt met test-evidence.json.
const warnings: Record<string, [string, string, string]> = {
  "mim-amsterdam": ["MAUDX20X", "Gaf bij onze laatste test geen korting", "2026-12-24"],
  geurwolkje: ["EMILY60253", "Gaf bij onze laatste test geen korting", "2026-12-24"],
  rituals: ["VIA UNIDAYS", "Liep niet toen we keken", "2026-12-25"],
};

// Uitleg op de bon na het openen, als "plak de code bij het afrekenen in de webshop" bij dit merk niet klopt:
// [code, uitleg]. Bij een andere code vervalt de regel.
const hints: Record<string, [string, string]> = {
  "fashion-musthaves": ["APPONLY10", "Vul de code in de app van Fashion Musthaves in, bij het afrekenen."],
  "new-york-pizza": ["1172", "Vul het nummer in bij het afrekenen, of klik bij de actie op ‘Voeg coupon toe’."],
  picnic: ["SILKE647", "Vul de code in de Picnic-app in, bij de kassa."],
};

const pick = (table: Record<string, [string, string]>, slug: string, value: string | null) =>
  table[slug]?.[0] === value?.trim() ? table[slug]?.[1] : undefined;

type Row = { name: string; code: string | null; discount_text: string | null; last_verified_at?: string | null };
export function siteOffer<T extends Row>(row: T): T & { warning?: string; hint?: string } {
  const slug = slugify(row.name);
  const [code, warning, checked] = warnings[slug] ?? [];
  const current = !!code && code === row.code?.trim() && !((row.last_verified_at ?? "").slice(0, 10) > checked);
  return {
    ...row,
    discount_text: pick(offers, slug, row.discount_text) ?? row.discount_text,
    code: pick(codes, slug, row.code) ?? row.code,
    warning: current ? warning : undefined,
    hint: pick(hints, slug, row.code),
  };
}
