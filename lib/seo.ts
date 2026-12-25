export const SITE_URL = "https://www.kortio.app";
export const APP_STORE_URL =
  "https://apps.apple.com/nl/app/kortio-kortingscodes-deals/id6758350707";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=kortio.kortio";

export const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Kortio",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/logo.webp`,
  email: "info@kortio.app",
  sameAs: [
    APP_STORE_URL,
    PLAY_STORE_URL,
    "https://www.instagram.com/kortio.app/",
    "https://www.instagram.com/kortio.nederland/",
    "https://www.facebook.com/kortio.nederland",
  ],
};
export const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Kortio",
  alternateName: "kortio.app",
  url: `${SITE_URL}/`,
  inLanguage: ["nl", "en", "de", "fr", "es"],
  publisher: { "@id": organization["@id"] },
};
export function serializeJSON(value: unknown): string {
  // Public database text must never close an inline script element.
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
