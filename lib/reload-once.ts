// Laadt een scriptdeel niet, dan haalt de pagina zichzelf opnieuw op: na een nieuwe versie van de site bestaat het oude
// deel niet meer. Hoogstens één keer, en alleen met verbinding: anders herlaadt de pagina bij elke aanraking, of
// verdwijnt een leesbare pagina achter de foutpagina van de browser.
const KEY = "kortio-herladen";

export function reloadOnce(): boolean {
  try {
    if (!navigator.onLine || sessionStorage.getItem(KEY)) return false;
    sessionStorage.setItem(KEY, "1");
  } catch {
    return false; // geen opslag, dus ook geen rem
  }
  location.reload();
  return true;
}

// Het laden lukt weer: een volgende storing mag opnieuw één keer herladen.
export function loadedAgain(): void {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    // Geen opslag: dan is er ook niets om te wissen.
  }
}
