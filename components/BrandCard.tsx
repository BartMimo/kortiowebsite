import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Copy, ExternalLink, Scissors, Star } from "lucide-react";
import { track } from "../lib/track";
import { Brand, safeWebURL, withClickRef } from "../lib/catalog";
import { imageKey } from "../lib/brand-utils";
import { slugify } from "../lib/slug";
import { offerKind, offerText } from "../lib/brand-seo";
import { brandImages } from "../lib/brand-images";
import { brandLogoDomain, faviconURL } from "../lib/brand-logos";
import { APP_STORE_URL, PLAY_STORE_URL } from "../lib/seo";
// href: link naar de merkpagina (overzicht en categoriepagina's). Op de merkpagina zelf niet.
// headingLevel: h2 op de merkpagina (direct onder de h1), anders h3 onder de h2 van het overzicht.
// variant "hero": de grote bon bovenaan de merkpagina. facts: korte feiten onder de korting.
// Herontwerp december 2026: de korting is het grootste element; de merknaam staat klein bovenaan.
export function BrandCard({
  brand,
  href,
  logoAlt = "",
  headingLevel: Heading = "h3",
  variant = "grid",
  facts = [],
}: {
  brand: Brand;
  href?: string;
  logoAlt?: string;
  headingLevel?: "h2" | "h3";
  variant?: "grid" | "hero";
  facts?: string[];
}) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const [copying, setCopying] = useState(false);
  // Code zit verborgen achter een strook die openscheurt; zo weten we hoeveel mensen de
  // code echt bekijken. Eenmaal onthuld blijft hij open voor de rest van de sessie.
  const [revealed, setRevealed] = useState(false);
  const [tearing, setTearing] = useState(false);
  // Na het onthullen op mobiel: de bezoeker is tevreden, dus dan de app aanbieden.
  const [appLink, setAppLink] = useState<string | null>(null);
  const revealKey = `kortio-open-${brand.id}`;
  useEffect(() => {
    try {
      if (sessionStorage.getItem(revealKey)) setRevealed(true);
    } catch {}
  }, [revealKey]);
  // "Werkte de code?": één antwoord per merk per sessie. Het antwoord gaat als event 'works' of
  // 'fails' naar de statistiek, zodat in het beheer te zien is welke codes niet meer werken.
  const [verdict, setVerdict] = useState<"works" | "fails" | null>(null);
  const verdictKey = `kortio-verdict-${brand.id}`;
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(verdictKey);
      if (saved === "works" || saved === "fails") setVerdict(saved);
    } catch {}
  }, [verdictKey]);
  function answer(value: "works" | "fails") {
    if (verdict) return;
    setVerdict(value);
    track(value, brand.id);
    try {
      sessionStorage.setItem(verdictKey, value);
    } catch {}
  }
  // Affiliate-links krijgen de merk-slug als sub-id mee (zie withClickRef).
  const kind = offerKind(brand.code);
  const website = withClickRef(safeWebURL(brand.website_url), slugify(brand.name));
  const source = safeWebURL(brand.url_image);
  let fingerprint = 5381;
  for (const character of imageKey(brand.url_image))
    fingerprint = ((fingerprint * 33) ^ character.codePointAt(0)!) >>> 0;
  const thumbnail = brandImages[brand.id];
  const uploaded =
    thumbnail?.fingerprint === fingerprint ? thumbnail.file : source;
  // Op de website liever het icoon van het merk dan een foto (zie lib/brand-logos.ts):
  // domein = icoon van die site, null = geen bruikbaar icoon (dan de eerste twee letters).
  const logoDomain = brandLogoDomain[slugify(brand.name)];
  const image =
    logoDomain === undefined ? uploaded : logoDomain ? faviconURL(logoDomain) : null;
  // Logo's en iconen worden in hun geheel getoond; alleen geüploade foto's worden bijgesneden.
  const isLogo =
    !!image && !/^\/images\/brands\/|supabase\.co\/storage\//.test(image);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 3000);
    return () => clearTimeout(timer);
  }, [copied]);
  async function copy(event: "copy" | "reveal" = "copy") {
    if (!brand.code || copying) return;
    if (event === "copy") track("copy", brand.id);
    setCopying(true);
    setFailed(false);
    try {
      await navigator.clipboard.writeText(brand.code);
      setCopied(true);
    } catch {
      setCopied(false);
      // Bij onthullen is de code gewoon zichtbaar; dan geen foutmelding.
      if (event === "copy") setFailed(true);
    } finally {
      setCopying(false);
    }
  }
  function reveal() {
    if (tearing || revealed) return;
    track("reveal", brand.id);
    try {
      sessionStorage.setItem(revealKey, "1");
    } catch {}
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTearing(true);
    // Onthullen kopieert meteen: de klik is een gebruikersactie, dus het klembord mag.
    if (kind === "code") void copy("reveal");
    // En opent de webshop (affiliate-link) in een nieuw tabblad, zodat de klik meetelt.
    // Na de kopieeropdracht, want het nieuwe tabblad haalt de focus weg. Synchroon in de
    // klik, anders blokkeert de browser het als pop-up.
    if (website) {
      window.open(website, "_blank", "noopener");
      track("shop", brand.id);
    }
    if (window.matchMedia("(pointer: coarse)").matches) {
      const ua = navigator.userAgent;
      if (/iPhone|iPad|iPod/i.test(ua)) setAppLink(APP_STORE_URL);
      else if (/Android/i.test(ua)) setAppLink(PLAY_STORE_URL);
    }
    setTimeout(() => {
      setRevealed(true);
      setTearing(false);
    }, reduced ? 150 : 650);
  }
  const until =
    brand.is_temporary && brand.valid_until
      ? new Intl.DateTimeFormat("nl-NL", {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "Europe/Amsterdam",
        }).format(new Date(brand.valid_until))
      : null;
  const hero = variant === "hero";
  // "€25 Korting" -> "€25 korting"; eigennamen en de merknaam blijven staan.
  const offer = offerText(brand.discount_text, [brand.name]);
  // Lange aanbiedingen ("15% extra korting op geselecteerde ASICS") krijgen een kleiner lettertype.
  const longOffer = offer.length > 22;
  // Op de bon zegt de knop wat er gebeurt; bij een lange merknaam past dat niet op één regel.
  // Bij een nieuwsbrief- of studentenkorting is er geen code om te tonen.
  const what = kind === "code" ? "code" : "korting";
  const revealLabel = !hero
    ? `Toon ${what}`
    : !website
      ? `Toon de ${what}`
      : brand.name.length <= 14
        ? `Toon ${what} en open ${brand.name}`
        : `Toon ${what} en open de webshop`;
  return (
    <article
      className={`brand-card${brand.is_featured ? " is-featured" : ""}${hero ? " is-hero" : ""}`}
    >
      <div className="brand-card-top">
        <div className={`brand-image${isLogo && !imageFailed ? " is-logo" : ""}`}>
          {image && !imageFailed ? (
            <img
              src={image}
              alt={logoAlt}
              width={60}
              height={60}
              loading="lazy"
              decoding="async"
              onError={() => setImageFailed(true)}
            />
          ) : (
            brand.name.slice(0, 2).toUpperCase()
          )}
        </div>
        {/* Naam met de categorie eronder: zo breekt een lange merknaam niet midden in een woord. */}
        <div className="brand-card-title">
          <Heading className="brand-card-name">
            {href ? <Link to={href}>{brand.name}</Link> : brand.name}
          </Heading>
          {brand.category_name && (
            <span className="category-badge">{brand.category_name}</span>
          )}
        </div>
      </div>
      {brand.is_featured && (
        <span className="featured-badge">
          <Star size={10} aria-hidden="true" />
          Uitgelicht
        </span>
      )}
      <p className={`brand-offer${longOffer ? " is-long" : ""}`}>
        {offer || "Bekijk het aanbod bij dit merk."}
      </p>
      {until && <p className="brand-validity">Geldig t/m {until}</p>}
      {facts.length > 0 && (
        <ul className="brand-facts">
          {facts.map((fact) => (
            <li key={fact}>
              <Check aria-hidden="true" />
              {fact}
            </li>
          ))}
        </ul>
      )}
      {hero && <div className="ticket-perforation" aria-hidden="true" />}
      {brand.code ? (
        <div className={`coupon-wrap ${revealed ? "is-open" : ""}`}>
          {kind === "code" ? (
          <button
            className={`coupon-button ${copied ? "copied" : ""}`}
            onClick={() => copy()}
            disabled={copying || !revealed}
            tabIndex={revealed ? 0 : -1}
            aria-hidden={!revealed}
            aria-label={
              copied
                ? `Code voor ${brand.name} gekopieerd; kopieer opnieuw`
                : `Kopieer kortingscode ${brand.code} voor ${brand.name}`
            }
          >
            <code>{brand.code}</code>
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          </button>
          ) : (
            <div className="coupon-button is-text" aria-hidden={!revealed}>
              <code>
                {kind === "newsletter" ? "Schrijf je in bij de nieuwsbrief" : "Via UNiDAYS"}
              </code>
            </div>
          )}
          {!revealed && (
            <button
              type="button"
              className={`coupon-cover ${tearing ? "tearing" : ""}`}
              onClick={reveal}
              aria-label={`Toon ${kind === "code" ? "kortingscode" : "korting"} voor ${brand.name}`}
            >
              {(["left", "right"] as const).map((side) => (
                <span key={side} className={`tear tear-${side}`} aria-hidden="true">
                  <span className="tear-label">
                    <Scissors />
                    {revealLabel}
                  </span>
                </span>
              ))}
            </button>
          )}
        </div>
      ) : (
        <p className="copy-note">Voor dit aanbod is geen code beschikbaar.</p>
      )}
      {hero && brand.code && !revealed && website && (
        <p className="reveal-explainer">
          {kind === "newsletter"
            ? "Je krijgt de korting na inschrijving. De webshop opent in een nieuw tabblad."
            : kind === "student"
              ? "Alleen voor studenten. De webshop opent in een nieuw tabblad."
              : "De code wordt gekopieerd. De webshop opent in een nieuw tabblad."}
        </p>
      )}
      {revealed && brand.code && (
        <p className="reveal-hint">
          <Check aria-hidden="true" />
          {kind === "newsletter"
            ? "Schrijf je in op de site van de webshop. Je krijgt de korting per mail."
            : kind === "student"
              ? "Meld je aan bij UNiDAYS en haal daar je persoonlijke code op."
              : "Plak de code bij het afrekenen in de webshop."}
        </p>
      )}
      <div className="brand-card-bottom">
        {website ? (
          <a
            href={website}
            target="_blank"
            rel="sponsored noopener noreferrer"
            onClick={() => track("shop", brand.id)}
            aria-label={`Open de webshop van ${brand.name} in een nieuw tabblad`}
          >
            Naar de webshop
            <ExternalLink aria-hidden="true" />
          </a>
        ) : (
          <span />
        )}
        <span className="copy-note" role="status">
          {copied
            ? "Code gekopieerd"
            : brand.code && kind === "code"
              ? revealed
                ? "Tik om te kopiëren"
                : ""
              : ""}
        </span>
      </div>
      {revealed && brand.code && (
        <div className="code-feedback">
          {verdict === null ? (
            <>
              <span>{kind === "code" ? "Werkte de code?" : "Kreeg je de korting?"}</span>
              <button type="button" onClick={() => answer("works")}>
                Ja
              </button>
              <button type="button" onClick={() => answer("fails")}>
                Nee
              </button>
            </>
          ) : (
            <p role="status">
              {verdict === "works"
                ? "Fijn, bedankt voor het melden."
                : "Bedankt voor het melden. We kijken het na."}
            </p>
          )}
        </div>
      )}
      {appLink && (
        <a
          className="app-promo"
          href={appLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          Nooit meer zoeken? <strong>Download de gratis Kortio-app</strong>
        </a>
      )}
      {failed && (
        <p className="copy-error" role="alert">
          Kopiëren lukt niet. Selecteer de code hierboven en kopieer deze
          handmatig.
        </p>
      )}
    </article>
  );
}
