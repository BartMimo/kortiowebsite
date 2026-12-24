import type { Locale } from "./locales.ts";
// Korte namen voor menu en voettekst (sleutel = categorienaam in Supabase).
export const categoryLabels: Record<Locale, Record<string, string>> = {
  nl: { Mode: "Mode", Sport: "Sport", Beauty: "Beauty", Wonen: "Wonen" },
  en: { Mode: "Fashion", Sport: "Sport", Beauty: "Beauty", Wonen: "Home" },
  de: { Mode: "Mode", Sport: "Sport", Beauty: "Beauty", Wonen: "Wohnen" },
  fr: { Mode: "Mode", Sport: "Sport", Beauty: "Beauté", Wonen: "Maison" },
  es: { Mode: "Moda", Sport: "Deporte", Beauty: "Belleza", Wonen: "Hogar" },
};
