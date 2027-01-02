import { Link, useParams } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { brandAlternates } from "../lib/intl/locales";
import marketLocales from "../lib/market-locales.json";
import { SEO } from "../components/SEO";
import { BrandCard } from "../components/BrandCard";
import { TestReceipt } from "../components/TestReceipt";
import { AppStoreButton, PlayStoreButton } from "../components/ui/AppStoreButton";
import { useCatalog } from "../hooks/useCatalog";
import { slugify } from "../lib/slug";
import { isCurrentBrand, safeWebURL, withClickRef } from "../lib/catalog";
import { brandAlias, nameWithAlias } from "../lib/brand-aliases";
import { brandAnswer, lastTested } from "../lib/brand-answer";
import { brandContent } from "../lib/brand-content";
import { questionsFor } from "../lib/brand-questions";
import { earnsCommission } from "../lib/brand-utils";
import {
  brandDescription,
  brandTitle,
  dateNL,
  expiredTitle,
  isPlainCode,
  offerKind,
  offerText,
  relatedBrands,
  studentService,
  theCode,
} from "../lib/brand-seo";
import { categoryPageFor } from "../lib/categories";
import { amounts, conditions } from "../lib/evidence";
import { testEvidence } from "../lib/test-evidence";

// Merkpagina op kortio.app/m/<merk>. Hier komt 98% van het Google-verkeer binnen
// (zoekopdracht "<merk> kortingscode"), en ook de deellinks uit de app.
// Zodra het merk bekend is, tonen we de pagina. Een storing bij het verversen mag de inhoud nooit weghalen.

const host = (url: string) => new URL(url).hostname.replace(/^www\./, "");

export default function MerkLink() {
  const { slug = "" } = useParams();
  const { brands, allBrands, loading, error, retry } = useCatalog();
  const brand = allBrands.find((b) => slugify(b.name) === slug.toLowerCase());
  // Merk staat nog in Kortio, maar de tijdelijke code is verlopen: pagina blijft, zonder code.
  const expired = brand ? !isCurrentBrand(brand) : false;
  const key = brand ? slugify(brand.name) : "";
  // Alleen merken waarvan de code ook in dat land is getest hebben een pagina in een andere taal.
  const alternates =
    brand && !expired
      ? brandAlternates(key, (marketLocales as Record<string, string>)[key])
      : undefined;
  const alias = brand ? brandAlias(key) : null;
  const searchName = brand ? nameWithAlias(brand.name, key) : "";
  const content = brand ? brandContent[key] : undefined;
  const offer = brand ? offerText(brand.discount_text, [brand.name, alias]) : "";
  const kind = offerKind(brand?.code);
  const evidence = brand ? testEvidence(brand) : null;
  const answer = brand && !expired ? brandAnswer(brand, offer, evidence) : null;
  const receipt = amounts(evidence);
  const questions = brand && !expired ? questionsFor(brand) : [];
  // Winkels waar het anders gaat dan met een veld bij het afrekenen, zoals een code die alleen in de app werkt.
  const how =
    evidence?.how ??
    (brand && kind === "code" && /alleen in de app/i.test(offer)
      ? `Open de app van ${brand.name} en vul de code daar in bij het afrekenen.`
      : undefined);
  const related = brand ? relatedBrands(brand, brands) : [];
  const until = brand?.is_temporary && brand.valid_until ? dateNL(brand.valid_until) : null;
  const terms = answer
    ? [
        ...(answer.checked
          ? [{ label: kind === "code" ? "Getest" : "Gecontroleerd", text: `Op ${answer.checked}.` }]
          : []),
        ...conditions(brand!, evidence, until),
        ...(evidence?.result === "discount" && !until && !evidence.valid
          ? [{ label: "Geldig", text: "We kennen geen einddatum." }]
          : []),
      ]
    : [];
  const category = categoryPageFor(brand?.category_name);
  const sources = content
    ? [...new Set([content.shipping, content.returns, ...(content.savings ?? [])]
        .filter((f) => f)
        .map((f) => f!.source))]
    : [];

  // Korte feiten onder de korting op de bon. Alleen wat letterlijk uit de merkfeiten of de
  // testdatum volgt: "Gratis verzending" alleen als verzenden zonder voorwaarde gratis is.
  // Geen retourfeit op de bon als de regel maar voor een deel van het aanbod geldt (bijvoorbeeld alleen
  // ongeopende producten, of niet voor gepersonaliseerde cadeaus), of als er niets terug te sturen is.
  const returnsText = content?.returns?.text ?? "";
  const partly =
    /niet retourneren|niet terugsturen|niet-gepersonaliseerd|ongeopend|alleen |diffuser|gedrukt boek|afgeprijsde artikelen heb je/i;
  const nothingToReturn = /stuur je niet terug|jaarabonnement|alle pakketten/i;
  const returnDays =
    partly.test(returnsText) || nothingToReturn.test(returnsText)
      ? undefined
      : returnsText.match(/(\d+) dagen/)?.[1];
  const tested = brand && lastTested(brand, evidence);
  const cardFacts = [
    content?.shipping && /^Verzenden is gratis\./.test(content.shipping.text)
      ? "Gratis verzending"
      : null,
    returnDays ? `Retour binnen ${returnDays} dagen` : null,
    // Gaf de laatste test geen korting, dan staat er geen vinkje "Getest" op de bon.
    tested && !evidence?.paused && evidence?.result !== "none" && evidence?.result !== "untested"
      ? `${kind === "code" ? "Getest" : "Gecontroleerd"} op ${dateNL(tested, false)}`
      : null,
  ].filter((fact): fact is string => !!fact);

  // Dezelfde vraag en hetzelfde antwoord als op de pagina.
  const schema = answer
    ? {
        "@type": "FAQPage",
        mainEntity: [
          {
            question: answer.question,
            answer: [answer.text, ...terms.map((t) => `${t.label}: ${t.text}`)].join(" "),
          },
          ...questions,
        ].map((q) => ({
          "@type": "Question",
          name: q.question,
          acceptedAnswer: { "@type": "Answer", text: q.answer },
        })),
      }
    : undefined;

  const facts =
    !!content && !!(content.about || content.shipping || content.returns || content.savings?.length);

  return (
    <>
      <SEO
        title={
          brand
            ? expired
              ? expiredTitle(brand)
              : brandTitle(brand, undefined, evidence)
            : "Kortingscode | Kortio"
        }
        description={
          brand && expired
            ? `Er is nu geen geldige ${searchName} kortingscode; zodra we een nieuwe vinden, staat hij hier. Bekijk intussen andere kortingscodes${category ? ` voor ${category.label.toLowerCase()}` : ""}.`
            : brand
              ? brandDescription(brand, content, undefined, evidence)
              : "Kortingscodes van je favoriete merken op één plek."
        }
        // Zonder (geladen) merk geen canonical en noindex: de terugvalpagina voor nieuwe merken en
        // codes die niet meer actief zijn horen niet in Google.
        alternates={alternates}
        canonical={brand ? `/m/${key}` : undefined}
        noindex={!brand}
        brandSuffix={false}
        schema={schema}
        breadcrumbs={
          brand
            ? [
                ...(category
                  ? [
                      {
                        name: `Kortingscodes ${category.label.toLowerCase()}`,
                        path: `/kortingscodes/${category.slug}`,
                      },
                    ]
                  : []),
                { name: `${brand.name} kortingscode` },
              ]
            : undefined
        }
      />
      <Navbar alternates={alternates} />
      <div className="merk-bg">
      <main id="main-content" tabIndex={-1} className="merk-main">
        {!brand && loading && <p role="status">Een momentje…</p>}
        {!brand && !loading && error && (
          <p>
            Laden lukt niet.{" "}
            <button type="button" onClick={retry} className="underline">
              Opnieuw proberen
            </button>
          </p>
        )}
        {brand && (
          <>
            <nav className="mb-3 text-sm" aria-label="Kruimelpad">
              <Link to="/" className="underline">
                Alle kortingscodes
              </Link>
              {category ? (
                <>
                  {" › "}
                  <Link to={`/kortingscodes/${category.slug}`} className="underline">
                    {category.label}
                  </Link>
                </>
              ) : (
                brand.category_name && <> › {brand.category_name}</>
              )}
            </nav>
            <h1 className="mb-2 text-3xl font-bold">{brand.name} kortingscode</h1>
            {alias && (
              <p className="mb-2 text-sm" style={{ color: "var(--muted)" }}>
                Ook gezocht als {alias} kortingscode
              </p>
            )}
            <div className="merk-layout">
            <div className="merk-content">
            {expired ? (
              <div className="merk-panel mb-6">
                <p className="font-semibold">
                  Op dit moment is er geen geldige {brand.name} kortingscode.
                </p>
                <p className="mt-2">
                  De laatste code
                  {brand.valid_until ? ` liep af op ${dateNL(brand.valid_until)}` : " is verlopen"}.{" "}
                  {brand.name} heeft regelmatig nieuwe acties; zodra we een werkende code vinden,
                  staat hij hier.
                </p>
                {safeWebURL(brand.website_url) && (
                  <a
                    href={withClickRef(safeWebURL(brand.website_url), key)!}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="mt-3 inline-block underline"
                  >
                    Bekijk de acties bij {brand.name}
                  </a>
                )}
              </div>
            ) : (
              <>
                <p className="mb-4 text-sm" style={{ color: "var(--muted)" }}>
                  {answer!.lead}
                  {until ? ` Geldig tot en met ${until}.` : ""}
                </p>
                {/* De bon staat direct onder de kop: de bezoeker komt voor de code, niet voor de tekst. */}
                <BrandCard
                  brand={brand}
                  logoAlt={`Logo van ${brand.name}`}
                  headingLevel="h2"
                  variant="hero"
                  facts={cardFacts}
                  notice={
                    evidence?.paused
                      ? `Dit aanbod liep niet toen we keken.${evidence.instead ? " Hieronder staat wat je wel krijgt." : ""}`
                      : undefined
                  }
                />
                <p className="mt-3 text-xs" style={{ color: "var(--muted)" }}>
                  Kortio ontvangt mogelijk een vergoeding als je via onze link bestelt. Dat kost
                  jou niets extra.
                </p>

                <section className="mt-10">
                  <h2 className="mb-3 text-xl font-semibold">{answer!.question}</h2>
                  <p className="mb-4">{answer!.text}</p>
                  <TestReceipt
                    amounts={
                      receipt
                        ? [
                            ["Zonder code", receipt.before],
                            ["Met de code", receipt.after],
                            ["Je bespaart", receipt.saved],
                          ]
                        : []
                    }
                    terms={terms}
                    refused={answer!.refused}
                  />
                  <p className="mt-3 text-sm">
                    {isPlainCode(brand.code) && (
                      <>
                        Krijg je geen korting? Tik bij de code op “Nee”. Na drie meldingen testen we
                        hem opnieuw.{" "}
                      </>
                    )}
                    <Link to="/over-kortio#testen" className="underline">
                      Zo testen we kortingscodes
                    </Link>
                    {evidence?.source && (
                      <>
                        {" · "}
                        <a
                          href={evidence.source}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          className="underline"
                        >
                          Voorwaarden op {host(evidence.source)}
                        </a>
                      </>
                    )}
                  </p>
                </section>

                {questions.map((q) => (
                  <section key={q.question} className="mt-10">
                    <h2 className="mb-3 text-xl font-semibold">{q.question}</h2>
                    <p>{q.answer}</p>
                  </section>
                ))}

                <section className="mt-10">
                  <h2 className="mb-3 text-xl font-semibold">
                    {kind === "code"
                      ? `Zo gebruik je ${theCode(brand.name, "kortingscode of actiecode")}`
                      : kind === "link"
                        ? `Zo krijg je het aanbod van ${brand.name}`
                        : `Zo krijg je de korting van ${brand.name}`}
                  </h2>
                  {kind === "code" && how ? (
                    <ol className="merk-steps">
                      <li>
                        Tik hierboven op de code. Hij staat dan op je klembord en de site van{" "}
                        {brand.name} opent in een nieuw tabblad.
                      </li>
                      <li>{how}</li>
                      <li>Controleer of de korting is verrekend voordat je betaalt.</li>
                    </ol>
                  ) : evidence?.paused && how ? (
                    <p>{how}</p>
                  ) : kind === "link" ? (
                    <ol className="merk-steps">
                      <li>Tik hierboven op het aanbod. De uitnodigingslink opent in een nieuw tabblad.</li>
                      {how && <li>{how}</li>}
                      <li>Lees de voorwaarden voordat je akkoord gaat.</li>
                    </ol>
                  ) : kind !== "code" ? (
                    <ol className="merk-steps">
                      <li>Tik hierboven op de korting. De webshop opent in een nieuw tabblad.</li>
                      <li>
                        {how ??
                          (kind === "newsletter"
                            ? "Schrijf je daar in voor de nieuwsbrief. Dat kan vaak onderaan de pagina of in een pop-up."
                            : `Bevestig via ${studentService(brand.code)} dat je student bent. Je krijgt dan een persoonlijke code.`)}
                      </li>
                      <li>
                        {kind === "newsletter"
                          ? "Je krijgt de korting per mail. Gebruik die bij het afrekenen."
                          : "Vul de code in bij het afrekenen."}
                      </li>
                    </ol>
                  ) : (
                  <ol className="merk-steps">
                    <li>
                      Tik hierboven op de code. Hij verschijnt, staat meteen op je klembord en de
                      webshop van {brand.name} opent in een nieuw tabblad.
                    </li>
                    <li>Leg je producten in je winkelwagen.</li>
                    <li>
                      Plak de code bij het afrekenen in het veld voor de kortingscode en controleer
                      of de korting wordt verrekend.
                    </li>
                  </ol>
                  )}
                  {kind === "code" && !how && (
                  <p className="mt-3 text-sm">
                    Webshops geven dat veld verschillende namen, zoals kortingscode, actiecode,
                    promotiecode, kortingsbon of voucher; het is steeds hetzelfde veld. Meer uitleg:{" "}
                    <Link to="/kortingscode-gebruiken" className="underline">
                      zo gebruik je een kortingscode
                    </Link>
                    .
                  </p>
                  )}
                </section>
              </>
            )}

            {content && facts && (
              <>
                {content.about && (
                  <section className="mt-10">
                    <h2 className="mb-3 text-xl font-semibold">Over {brand.name}</h2>
                    <p>{content.about}</p>
                  </section>
                )}
                {(content.shipping || content.returns) && (
                  <section className="mt-10">
                    <h2 className="mb-3 text-xl font-semibold">
                      Verzending en retour bij {brand.name}
                    </h2>
                    <div className="merk-facts">
                      {content.shipping && (
                        <div className="merk-panel">
                          <h3 className="merk-panel-label">Verzenden</h3>
                          <p>{content.shipping.text}</p>
                        </div>
                      )}
                      {content.returns && (
                        <div className="merk-panel">
                          <h3 className="merk-panel-label">Retourneren</h3>
                          <p>{content.returns.text}</p>
                        </div>
                      )}
                    </div>
                  </section>
                )}
                {!!content.savings?.length && (
                  <section className="mt-10">
                    <h2 className="mb-3 text-xl font-semibold">Meer besparen bij {brand.name}</h2>
                    <ul className="list-disc space-y-2 pl-5">
                      {content.savings.map((s) => (
                        <li key={s.text}>{s.text}</li>
                      ))}
                    </ul>
                  </section>
                )}
                {sources.length > 0 && (
                  <p className="mt-4 text-xs" style={{ color: "var(--muted)" }}>
                    {sources.length > 1 ? "Bronnen" : "Bron"}:{" "}
                    {sources.map((src, i) => (
                      <span key={src}>
                        {i > 0 && ", "}
                        <a
                          href={src}
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          className="underline"
                        >
                          {host(src)}
                          {sources.filter((other) => host(other) === host(src)).length > 1 &&
                            ` (${sources.filter((other) => host(other) === host(src)).indexOf(src) + 1})`}
                        </a>
                      </span>
                    ))}
                    . Bekeken op {dateNL(content.checked)}; voorwaarden kunnen veranderen.
                  </p>
                )}
              </>
            )}
            </div>

            <aside className="merk-aside">
            {related.length > 0 && (
              <section className="merk-panel">
                <h2 className="mb-1 text-lg font-semibold">
                  Meer kortingscodes
                  {category ? ` voor ${category.label.toLowerCase()}` : ""}
                </h2>
                <ul className="merk-related">
                  {related.map((b) => (
                    <li key={b.id}>
                      <Link to={`/m/${slugify(b.name)}`}>{b.name} kortingscode</Link>
                      {(b.warning || b.discount_text) && (
                        <span>{b.warning ?? offerText(b.discount_text, [b.name])}</span>
                      )}
                    </li>
                  ))}
                </ul>
                {related.some((b) => earnsCommission(b.website_url)) && (
                  <p className="mt-3 text-xs" style={{ color: "var(--muted)" }}>
                    Winkels die Kortio een vergoeding betalen, krijgen in dit rijtje voorrang.
                  </p>
                )}
                {category && (
                  <p className="mt-3 text-sm">
                    <Link to={`/kortingscodes/${category.slug}`} className="underline">
                      Alle kortingscodes voor {category.label.toLowerCase()}
                    </Link>
                  </p>
                )}
              </section>
            )}
            </aside>
            </div>
          </>
        )}
        {!loading && !error && !brand && (
          <>
            <h1 className="mb-2 text-2xl font-bold">Deze code is niet meer actief</h1>
            <p className="mb-6">
              Bekijk de{" "}
              <Link to="/" className="underline">
                actuele kortingscodes
              </Link>
              .
            </p>
          </>
        )}
        <section className="mt-10">
          <h2 className="mb-3 text-lg font-semibold">Alle codes altijd bij de hand</h2>
          <div className="flex flex-wrap gap-3">
            <AppStoreButton />
            <PlayStoreButton />
          </div>
        </section>
      </main>
      </div>
      <Footer alternates={alternates} />
    </>
  );
}
