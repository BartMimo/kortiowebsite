// Datumregels voor de site. Alles rekent met de Nederlandse kalenderdag, ook op de bouwserver.
const TZ = "Europe/Amsterdam";
const DAY = 86400000;

export function amsterdamDate(now = new Date()): string {
  return now.toLocaleDateString("sv-SE", { timeZone: TZ });
}

const noon = (iso: string) => new Date(iso.slice(0, 10) + "T12:00:00Z").getTime();

// Getest in de laatste `days` dagen (en niet in de toekomst).
export function testedWithin(
  iso: string | null | undefined,
  days: number,
  now = new Date(),
): boolean {
  if (!iso) return false;
  const age = now.getTime() - noon(iso);
  return age <= days * DAY && age >= -DAY;
}

// Hoeveel hele dagen geleden, geteld in kalenderdagen: bouwserver en browser komen op dezelfde dag altijd
// op hetzelfde getal uit.
export function daysSince(iso: string, now = new Date()): number {
  return Math.round((noon(amsterdamDate(now)) - noon(iso)) / DAY);
}

export function dateNL(iso: string, withYear = true): string {
  return new Intl.DateTimeFormat("nl-NL", {
    day: "numeric",
    month: "long",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: TZ,
  }).format(new Date(noon(iso)));
}
