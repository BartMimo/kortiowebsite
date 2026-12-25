import { supabase } from "./supabase";
import { displayName } from "./brand-aliases";
import { siteOffer } from "./site-offers";
export { safeWebURL, isCurrentBrand, withClickRef } from "./brand-utils";
export type Category = { id: string; name: string };
export type Brand = {
  id: string;
  name: string;
  discount_text: string | null;
  code: string | null;
  website_url: string | null;
  primary_category_id: string | null;
  is_featured: boolean;
  is_temporary: boolean;
  valid_from: string | null;
  valid_until: string | null;
  url_image: string | null;
  last_verified_at?: string | null;
  // Datum waarop het merk in Kortio kwam (alleen de dag). Nieuwe merken krijgen voorrang in de rijtjes
  // met verwante merken, zodat Google ze sneller vindt (zie relatedBrands in brand-seo.ts).
  created_at?: string | null;
  category_name: string | null;
  // Plaats in de lijst van meest gebruikte merken (1 = populairst), uit de databasefunctie
  // popular_brands: bezoekers die in de laatste 30 dagen een code van het merk onthulden.
  // Leeg bij merken zonder recente onthullingen, of als de functie niet bereikbaar is.
  popularity?: number | null;
  // Korte melding als de korting bij onze laatste controle niet lukte (zie site-offers.ts).
  warning?: string;
  // Uitleg na het openen van de bon, als de code niet in een webshop maar bijvoorbeeld in een app hoort.
  hint?: string;
};
// complete: alle merken. De merk- en categoriepagina's krijgen uit de build alleen de merken die ze tonen.
export type Catalog = { brands: Brand[]; categories: Category[]; complete?: boolean };
let request: Promise<Catalog> | null = null;
let cachedAt = 0;
// Google bewaart databaseantwoorden soms dagenlang en bouwt de pagina dan op met een oude korting, of
// zonder merk (en dus met noindex; waarschijnlijk zo gebeurd bij Tess V, 25-12-2026). Dit filter laat niets
// weg, maar maakt het adres per build en per uur anders, zodat er altijd een vers antwoord komt.
function freshKey(): string {
  const build = typeof document === "undefined" ? "ssr" : document.documentElement.dataset.build;
  return `vers-${build ?? "dev"}-${Math.floor(Date.now() / 3600000)}`;
}

export function loadCatalog(reload = false): Promise<Catalog> {
  if (!reload && request && Date.now() - cachedAt < 5 * 60 * 1000)
    return request;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  cachedAt = Date.now();
  const current = (async () => {
    try {
      // De populariteit is een extraatje: lukt het ophalen niet, dan laden de merken gewoon en
      // valt de volgorde terug op de vaste lijst in lib/popular.ts.
      const popularityRequest: Promise<{ brand_id: string; rank: number }[]> = Promise.resolve(
        supabase.rpc("popular_brands").abortSignal(controller.signal),
      ).then(
        (result) => (result.error ? [] : (result.data ?? [])),
        () => [],
      );
      const [brandsResult, categoriesResult] = await Promise.all([
        supabase
          .from("brands")
          .select(
            "id, name, discount_text, code, website_url, primary_category_id, is_featured, is_temporary, valid_from, valid_until, url_image, last_verified_at, created_at",
          )
          .eq("is_active", true)
          .neq("name", freshKey())
          .order("name")
          .abortSignal(controller.signal),
        supabase
          .from("categories")
          .select("id, name")
          .order("name")
          .abortSignal(controller.signal),
      ]);
      if (brandsResult.error || categoriesResult.error)
        throw new Error("De merken konden niet worden geladen.");
      const categories: Category[] = categoriesResult.data ?? [];
      const names = new Map(categories.map((c) => [c.id, c.name]));
      const ranks = new Map((await popularityRequest).map((r) => [r.brand_id, Number(r.rank)]));
      const brands = (brandsResult.data ?? []).map((b) => ({
        ...siteOffer(b),
        name: displayName(b.name),
        created_at: b.created_at?.slice(0, 10) ?? null,
        category_name: names.get(b.primary_category_id) ?? null,
        popularity: ranks.get(b.id) ?? null,
      })) as Brand[];
      return { brands, categories };
    } finally {
      clearTimeout(timeout);
    }
  })();
  request = current;
  void current.catch(() => {
    if (request === current) request = null;
  });
  return current;
}
