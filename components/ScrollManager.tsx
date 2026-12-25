import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { track } from "../lib/track";

// Waar je was op elke pagina van dit bezoek. De browser zet je bij de terugknop zelf ook terug, maar doet dat voordat
// de lijst er weer staat: in een lange lijst kwam je daardoor te hoog uit.
const positions = new Map<string, number>();
// Op de server bestaat useLayoutEffect niet.
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  const place = key + pathname;
  const shown = useRef("");
  // Eén paginaweergave per bezochte pagina (ook bij navigeren binnen de site).
  useEffect(() => {
    track("view");
  }, [pathname]);
  // Een andere pagina: bovenaan beginnen, of met de terugknop weer op je oude plek.
  useBeforePaint(() => {
    const samePage = shown.current === pathname;
    shown.current = pathname;
    if (hash) return; // een link naar een kopje bepaalt zelf de plek
    // Bij de eerste pagina, na verversen en binnen dezelfde pagina regelt de browser het zelf.
    const top = type !== "POP" ? 0 : samePage ? undefined : positions.get(place);
    if (top === undefined) return;
    let timer: ReturnType<typeof setTimeout>;
    let attempts = 0;
    const restore = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      // Staat de lijst er nog niet, dan even wachten.
      if (room < top && attempts++ < 20) timer = setTimeout(restore, 80);
      else window.scrollTo({ top, behavior: "instant" });
    };
    restore();
    return () => clearTimeout(timer);
  }, [pathname, hash]);
  useBeforePaint(() => {
    if (hash) return;
    let leaving = false;
    const save = () => {
      if (!leaving) positions.set(place, window.scrollY);
    };
    // Bij de terugknop scrolt de browser al terwijl de oude pagina er nog staat; dat telt niet mee.
    const leave = () => {
      leaving = true;
    };
    window.addEventListener("scroll", save, { passive: true });
    window.addEventListener("popstate", leave);
    return () => {
      window.removeEventListener("scroll", save);
      window.removeEventListener("popstate", leave);
    };
  }, [place, hash]);
  useEffect(() => {
    if (!hash) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer: ReturnType<typeof setTimeout>;
    let attempts = 0;
    const scroll = () => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView({
          behavior: reduced ? "instant" : "smooth",
          block: "start",
        });
      } else if (attempts++ < 20) timer = setTimeout(scroll, 80);
    };
    timer = setTimeout(scroll, 0);
    return () => clearTimeout(timer);
  }, [pathname, hash]);
  return null;
}
