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
  // In kalenderdagen, zodat de ochtendbouw en een bezoeker 's middags op dezelfde dag hetzelfde zien.
  const age = daysSince(iso, now);
  return age <= days && age >= -1;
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

// "op 24 december 2026", "op 24 en 25 december 2026" of "tussen 20 november en 24 december 2026".
export function datesNL(first: string, last: string): string {
  if (first.slice(0, 10) === last.slice(0, 10)) return `op ${dateNL(last)}`;
  if (first.slice(0, 7) === last.slice(0, 7) && noon(last) - noon(first) === DAY)
    return `op ${Number(first.slice(8, 10))} en ${dateNL(last)}`;
  return `tussen ${dateNL(first, first.slice(0, 4) !== last.slice(0, 4))} en ${dateNL(last)}`;
}
