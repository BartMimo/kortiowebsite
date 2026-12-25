import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Copy, ExternalLink, Scissors, Star } from "lucide-react";
import { track } from "../lib/track";
import { Brand, safeWebURL, withClickRef } from "../lib/catalog";
import { imageKey } from "../lib/brand-utils";
import { slugify } from "../lib/slug";
import { offerKind, offerText, studentService } from "../lib/brand-seo";
import { brandImages } from "../lib/brand-images";
import { brandLogoDomain, faviconURL } from "../lib/brand-logos";
import { useChrome, useLocale } from "./LocaleContext";
import { appAvailable, intlTag } from "../lib/intl/locales";
import { APP_STORE_URL, PLAY_STORE_URL } from "../lib/seo";
// href: link naar de merkpagina (overzicht en categoriepagina's). Op de merkpagina zelf niet.
// headingLevel: h2 op de merkpagina (direct onder de h1), anders h3 onder de h2 van het overzicht.
// variant "hero": de grote bon bovenaan de merkpagina. facts: korte feiten onder de korting.
// notice: waarschuwing op de bon, bijvoorbeeld als een aanbod nu niet loopt. Zonder notice staat er de korte
// melding die bij het merk hoort (brand.warning).
// Herontwerp december 2026: de korting is het grootste element; de merknaam staat klein bovenaan.
export function BrandCard({
  brand,
  href,
  logoAlt = "",
  headingLevel: Heading = "h3",
  variant = "grid",
  facts = [],
  notice,
  categoryLabel,
}: {
  brand: Brand;
  href?: string;
  logoAlt?: string;
  headingLevel?: "h2" | "h3";
  variant?: "grid" | "hero";
  facts?: string[];
  notice?: string;
  categoryLabel?: string;
}) {
  const locale = useLocale();
  const chromeText = useChrome();
  const t = chromeText.card;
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
  const student = (text: string) => text.replace("UNiDAYS", studentService(brand.code) ?? "UNiDAYS");
  const website = withClickRef(
    safeWebURL(brand.website_url),
    slugify(brand.name) + (locale === "nl" ? "" : `-${locale}`),
  );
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
      const available = appAvailable[locale];
      if (/iPhone|iPad|iPod/i.test(ua)) {
        if (available.ios) setAppLink(locale === "nl" ? APP_STORE_URL : "https://apps.apple.com/app/id6758350707");
      } else if (available.android && /Android/i.test(ua)) setAppLink(PLAY_STORE_URL);
    }
    setTimeout(() => {
      setRevealed(true);
      setTearing(false);
    }, reduced ? 150 : 650);
  }
  const until =
    brand.is_temporary && brand.valid_until
      ? new Intl.DateTimeFormat(intlTag[locale], {
          day: "numeric",
          month: "short",
          year: "numeric",
          timeZone: "Europe/Amsterdam",
        }).format(new Date(brand.valid_until))
      : null;
  const hero = variant === "hero";
  // "€25 Korting" -> "€25 korting"; eigennamen en de merknaam blijven staan.
  // Anderstalige pagina's geven een al vertaalde korting mee.
  const offer =
    locale === "nl" ? offerText(brand.discount_text, [brand.name]) : (brand.discount_text ?? "");
  // Lange aanbiedingen ("15% extra korting op geselecteerde ASICS") krijgen een kleiner lettertype.
  const longOffer = offer.length > 22;
  // Op de bon zegt de knop wat er gebeurt; bij een lange merknaam past dat niet op één regel.
  // Bij een nieuwsbrief- of studentenkorting is er geen code om te tonen.
  const revealLabel = !hero
    ? t.showShort[kind]
    : !website
      ? t.show[kind]
      : t.showAndOpen(kind, brand.name.length <= 14 ? brand.name : null);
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
            <span className="category-badge">{categoryLabel ?? brand.category_name}</span>
          )}
        </div>
      </div>
      {brand.is_featured && (
        <span className="featured-badge">
          <Star size={10} aria-hidden="true" />
          {t.featured}
        </span>
      )}
      <p className={`brand-offer${longOffer ? " is-long" : ""}`}>
        {offer || t.noOffer}
      </p>
      {until && <p className="brand-validity">{t.until(until)}</p>}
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
      {(notice ?? brand.warning) && <p className="brand-notice">{notice ?? brand.warning}</p>}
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
                ? t.copiedAria(brand.name)
                : t.copyAria(brand.code, brand.name)
            }
          >
            <code>{brand.code}</code>
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          </button>
          ) : (
            <div className="coupon-button is-text" aria-hidden={!revealed}>
              <code>{kind === "student" ? student(t.student) : kind === "newsletter" ? t.newsletter : t.link}</code>
            </div>
          )}
          {!revealed && (
            <button
              type="button"
              className={`coupon-cover ${tearing ? "tearing" : ""}`}
              onClick={reveal}
              aria-label={t.coverAria(kind, brand.name)}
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
        <p className="copy-note">{t.noCode}</p>
      )}
      {hero && brand.code && !revealed && website && (
        <p className="reveal-explainer">
          {t.explainer[kind]}
        </p>
      )}
      {revealed && brand.code && (
        <p className="reveal-hint">
          <Check aria-hidden="true" />
          {(locale === "nl" && brand.hint) || student(t.hint[kind])}
        </p>
      )}
      <div className="brand-card-bottom">
        {website ? (
          <a
            href={website}
            target="_blank"
            rel="sponsored noopener noreferrer"
            onClick={() => track("shop", brand.id)}
            aria-label={t.toShopAria(brand.name)}
          >
            {kind === "link" ? t.toOffer : t.toShop}
            <ExternalLink aria-hidden="true" />
          </a>
        ) : (
          <span />
        )}
        <span className="copy-note" role="status">
          {copied
            ? t.copied
            : brand.code && kind === "code"
              ? revealed
                ? t.tapToCopy
                : ""
              : ""}
        </span>
      </div>
      {revealed && brand.code && (
        <div className="code-feedback">
          {verdict === null ? (
            <>
              <span>{t.worked[kind]}</span>
              <button type="button" onClick={() => answer("works")}>
                {t.yes}
              </button>
              <button type="button" onClick={() => answer("fails")}>
                {t.no}
              </button>
            </>
          ) : (
            <p role="status">
              {verdict === "works"
                ? t.thanksWorks
                : t.thanksFails}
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
          {chromeText.app.promoLead} <strong>{chromeText.app.promo}</strong>
        </a>
      )}
      {failed && (
        <p className="copy-error" role="alert">
          {t.copyFailed}
        </p>
      )}
    </article>
  );
}
