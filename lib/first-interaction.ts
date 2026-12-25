// Eén keer reageren op het eerste teken van een echte bezoeker: muis, vinger of toetsenbord. Zoekmachines
// en AI-lezers doen dat niet, dus zij zien precies de HTML uit de build.
const EVENTS = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "click"] as const;
const waiting = new Set<() => void>();
let seen = false;

function fire() {
  seen = true;
  for (const name of EVENTS) removeEventListener(name, fire, true);
  const run = [...waiting];
  waiting.clear();
  for (const callback of run) callback();
}

// Geeft een functie terug die het wachten weer stopt.
export function onFirstInteraction(callback: () => void): () => void {
  if (seen) {
    callback();
    return () => undefined;
  }
  for (const name of EVENTS) addEventListener(name, fire, { capture: true, passive: true });
  waiting.add(callback);
  return () => void waiting.delete(callback);
}
