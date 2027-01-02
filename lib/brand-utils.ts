import type { Brand } from "./catalog";

export function safeWebURL(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (/^[a-z][a-z\d+.-]*:/i.test(trimmed) && !/^https?:\/\//i.test(trimmed))
    return null;
  try {
    const url = new URL(
      /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`,
    );
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}
// Zelfde logo, andere link: een ondertekende Supabase-link (token verloopt) en de vaste openbare link naar
// hetzelfde bestand krijgen dezelfde sleutel, zodat de lokale thumbnail blijft passen. Moet gelijk blijven
// aan image_key in scripts/optimize-brand-images.py.
export function imageKey(value: string | null | undefined): string {
  if (!value) return "";
  return value.includes("/storage/v1/object/sign/")
    ? value
        .split("?")[0]
        .replace("/storage/v1/object/sign/", "/storage/v1/object/public/")
    : value;
}
export function isCurrentBrand(
  brand: Pick<Brand, "is_temporary" | "valid_from" | "valid_until">,
): boolean {
  if (!brand.is_temporary) return true;
  const today = new Date().toLocaleDateString("sv-SE", {
    timeZone: "Europe/Amsterdam",
  });
  return (
    (!brand.valid_from || brand.valid_from.slice(0, 10) <= today) &&
    (!brand.valid_until || brand.valid_until.slice(0, 10) >= today)
  );
}
// Affiliate-links krijgen de merk-slug mee als sub-id, zodat in het netwerk te zien is welke
// merkpagina een verkoop opleverde. Awin noemt dat clickref, Daisycon ws. Alle andere links,
// en links waar al een sub-id in staat, blijven precies zoals ze zijn.
export function withClickRef(
  url: string | null | undefined,
  ref: string,
): string | null {
  if (!url) return null;
  if (!/^[a-z0-9-]{1,50}$/.test(ref)) return url;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return url;
  }
  if (parsed.hash) return url;
  const query = parsed.searchParams;
  if (/(^|\.)awin1\.com$/.test(parsed.hostname)) {
    if (query.get("clickref")) return url;
    return url.includes("&ued=")
      ? url.replace("&ued=", `&clickref=${ref}&ued=`)
      : `${url}${url.includes("?") ? "&" : "?"}clickref=${ref}`;
  }
  if (
    parsed.pathname === "/c/" &&
    query.has("si") &&
    query.has("li") &&
    query.has("wi")
  ) {
    if (query.get("ws")) return url;
    const emptyWs = /([?&])ws=(?=&|$)/;
    return emptyWs.test(url)
      ? url.replace(emptyWs, `$1ws=${ref}`)
      : `${url}&ws=${ref}`;
  }
  return url;
}

// Winkel waar Kortio een vergoeding van krijgt: de winkellink loopt via een netwerk of heeft onze ref.
export function earnsCommission(url: string | null | undefined): boolean {
  if (!url) return false;
  try {
    const { hostname, pathname, searchParams } = new URL(url);
    return /(^|\.)awin1\.com$/.test(hostname) || (pathname === "/c/" && searchParams.has("wi")) || searchParams.has("ref");
  } catch {
    return false;
  }
}
