// Zelfde regels als KortioSlug in de iOS-app: "Björn Borg" -> "bjorn-borg".
// Uitzondering: van twee merken klopte de spelling in Kortio niet. De naam is verbeterd (displayName in
// brand-aliases.ts), het adres /m/<merk> blijft zoals het was.
const keptSlugs: Record<string, string> = {
  "holland-barrett": "holland-barret",
  yoursurprise: "your-suprise",
};
export function slugify(text: string): string {
  const slug = text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return keptSlugs[slug] ?? slug;
}
