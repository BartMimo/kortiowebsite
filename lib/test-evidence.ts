// Testbewijs per merk: welke code we wanneer testten, wat de winkelwagen deed en welke codes niet werkten.
// De gegevens staan in test-evidence.json (nieuwe test = regel bijwerken, zie ../routine/merk-toevoegen.md).
// Alleen importeren op merkpagina's en in de build: het JSON-bestand is te groot voor elke pagina.
import type { Brand } from "./catalog.ts";
import { testedWithin } from "./dates.ts";
import type { TestEvidence } from "./evidence.ts";
import { slugify } from "./slug.ts";
import data from "./test-evidence.json" with { type: "json" };

const evidence = data as unknown as Record<string, TestEvidence>;
// Een goede uitslag ouder dan 90 dagen zegt te weinig over vandaag en verdwijnt vanzelf van de pagina's.
export const EVIDENCE_DAYS = 90;
// "Geen korting", "ook zonder code", "niet te testen" en "liep niet" blijven staan tot er een nieuwe test is. Anders
// belooft de pagina na 90 dagen weer wat onze laatste test juist tegensprak.
const lasting = (e: TestEvidence) => !!e.paused || ["none", "same", "untested"].includes(e.result);

const sameCode = (a: string | null | undefined, b: string | null | undefined) =>
  (a ?? "").trim().toLowerCase() === (b ?? "").trim().toLowerCase();
const numbers = (text: string | null | undefined) => (text?.match(/\d+(?:[.,]\d+)?/g) ?? []).join(" ");

// Het bewijs telt alleen voor de code en de korting waarmee we testten. Wijzigt een van de twee in de
// database, dan verdwijnt het bewijs tot er een nieuwe test in test-evidence.json staat. Staat er in de database een
// latere geslaagde test, dan vervalt ook een blijvende uitslag als "geen korting".
export function testEvidence(
  brand: Pick<Brand, "name" | "code" | "discount_text" | "last_verified_at">,
  now = new Date(),
): TestEvidence | null {
  const found = evidence[slugify(brand.name)];
  if (!found || !(lasting(found) || testedWithin(found.tested, EVIDENCE_DAYS, now))) return null;
  if (lasting(found) && (brand.last_verified_at ?? "").slice(0, 10) > (found.paused ?? found.tested)) return null;
  if (!sameCode(found.code, brand.code)) return null;
  if (numbers(found.discount) !== numbers(brand.discount_text)) return null;
  return found;
}
