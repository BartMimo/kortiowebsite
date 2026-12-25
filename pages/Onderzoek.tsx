import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Download } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { CTA } from "../components/CTA";
import { SEO } from "../components/SEO";
import { BarTable } from "../components/BarTable";
import { codeTest as t, share } from "../lib/code-test";
import type { Share } from "../lib/code-test";
import { dateNL } from "../lib/dates";
import { organization, SITE_URL } from "../lib/seo";

// Uitkomst van onze kortingscodetest van 24 december 2026. Alle cijfers komen uit lib/code-test.ts en worden in
// tests/code-test.test.ts nageteld uit het bestand dat lezers hier kunnen downloaden. Bij een volgende meting komt
// de nieuwe uitkomst erbij; adres en ankers blijven gelijk, want andere sites kunnen ernaar linken.
const sections = [
  ["uitkomst", "Uitkomst"],
  ["testdatum", "Laatst getest"],
  ["later-getest", "Later opnieuw getest"],
  ["hoeveel", "Hoeveel korting"],
  ["raden", "Zelf een code raden"],
  ["belgie", "België en andere landen"],
  ["tips", "Wat heb je hieraan?"],
  ["methode", "Zo hebben we getest"],
  ["cijfers", "Cijfers overnemen"],
];
const of = ({ part, of }: Share) => `${part} van ${of}`;
const title = "Werken kortingscodes echt? Wij testten er 182 | Kortio";
const headline = "Werken kortingscodes echt? 182 codes getest in de winkelwagen";
const description = `Van ${t.tested} kortingscodes gaven er ${t.worked} echt korting. Lees hoeveel korting je krijgt, of raden zin heeft en hoe Kortio test. Met alle cijfers.`;
const url = `${SITE_URL}${t.path}`;
const schema = [
  {
    "@type": "Article",
    "@id": `${url}#article`,
    headline,
    description,
    image: [`${SITE_URL}${t.image}`],
    datePublished: t.published,
    dateModified: t.published,
    author: { "@type": "Organization", name: "Kortio", url: `${SITE_URL}/over-kortio` },
    publisher: { "@id": organization["@id"] },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    inLanguage: "nl-NL",
  },
  {
    "@type": "Dataset",
    "@id": `${url}#dataset`,
    name: "Kortingscodetest van Kortio, 24 december 2026",
    description: `Uitkomst per webshop van ${t.online} kortingscodes die op 24 december 2026 op Kortio stonden: wel of geen korting, de gemeten korting in de winkelwagen, de laatste geslaagde test ervoor en of de code ook met een ander land werkte.`,
    url,
    temporalCoverage: t.date,
    creator: { "@type": "Organization", name: "Kortio", url: `${SITE_URL}/` },
    isAccessibleForFree: true,
    inLanguage: "nl-NL",
    distribution: [
      { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${SITE_URL}${t.csv}` },
    ],
  },
];

function Numbers({ head, rows }: { head: string[]; rows: [string, ...ReactNode[]][] }) {
  return (
    <table className="test-table number-table">
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, ...cells]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            {cells.map((c, i) => (
              <td key={head[i + 1]}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Onderzoek() {
  const most = Math.max(...t.discounts.map(([, n]) => n));
  return (
    <>
      <SEO
        title={title}
        description={description}
        canonical={t.path}
        ogImage={`${SITE_URL}${t.image}`}
        ogImageAlt={`Grafiek: aandeel kortingscodes dat op ${dateNL(t.date)} korting gaf. Laatste geslaagde test hoogstens 30 dagen ervoor: ${share(t.lastTest.month)}%. Ongeveer twee maanden ervoor: ${share(t.lastTest.twoMonths)}%. Geen eerdere geslaagde test bekend: ${share(t.lastTest.never)}%.`}
        schema={schema}
        breadcrumbs={[{ name: "Werken kortingscodes echt?" }]}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="research">
        <section className="page-intro">
          <div className="site-container">
            <nav className="breadcrumb" aria-label="Kruimelpad">
              <Link to="/">Kortio</Link>
              <ChevronRight aria-hidden="true" />
              <span>Onderzoek</span>
            </nav>
            <h1>
              Werken kortingscodes echt?
              <br />
              <span>182 codes getest in de winkelwagen.</span>
            </h1>
            <p className="section-copy">
              Op 24 december 2026 probeerden we de kortingscodes op Kortio uit bij de webshops zelf.
              Drie van de vier gaven korting. Hier lees je wat we zagen, hoe we testten en wat je
              daaraan hebt als je zelf een code zoekt.
            </p>
            <dl className="research-stats">
              <div>
                <dt>codes gaven korting in de winkelwagen</dt>
                <dd>{of({ part: t.worked, of: t.tested })}</dd>
              </div>
              <div>
                <dt>korting bij de meeste werkende codes</dt>
                <dd>{t.median}%</dd>
              </div>
              <div>
                <dt>geraden codes gaven korting</dt>
                <dd>{of(t.guesses)}</dd>
              </div>
            </dl>
          </div>
        </section>
        <section className="section">
          <div className="site-container privacy-layout">
            <nav className="privacy-nav" aria-label="Inhoud van deze pagina">
              {sections.map(([id, name]) => (
                <a key={id} href={`#${id}`}>
                  {name}
                </a>
              ))}
            </nav>
            <article className="privacy-content">
              <h2 id="uitkomst">Van 182 kortingscodes gaven er 135 korting</h2>
              <p>
                Op 24 december 2026 ging er bij {t.worked} van de {t.tested} geteste kortingscodes
                echt iets van de prijs af. Dat is {share({ part: t.worked, of: t.tested })}%. Bij{" "}
                {t.failed} codes gebeurde er niets, of de webshop weigerde de code.
              </p>
              <Numbers
                head={["Uitkomst", "Codes", "Aandeel"]}
                rows={[
                  ["Gaf korting", t.worked, `${share({ part: t.worked, of: t.tested })}%`],
                  ["Gaf geen korting", t.failed, `${share({ part: t.failed, of: t.tested })}%`],
                  ["Zelfde korting ook zonder code", t.same, "minder dan 1%"],
                  ["Samen getest", t.tested, "100%"],
                ]}
              />
              <p>
                Bij {t.untested} andere webshops konden we niet testen, bijvoorbeeld omdat je eerst
                moet inloggen. Die tellen niet mee.
              </p>
              <p>
                Wat deden we met de {t.failed} codes die niet werkten? Voor {t.followUp.other}{" "}
                webshops vonden we een andere code of korting. Bij {t.followUp.newsletter} verwijzen
                we nu naar de korting via de nieuwsbrief. Nog eens {t.followUp.offline} merken haalden
                we offline. Bij de laatste twee staat op de pagina dat de code geen korting gaf.
              </p>

              <h2 id="testdatum">Kijk wanneer een code voor het laatst is getest</h2>
              <p>
                Daar zat het grootste verschil. Codes die wij in de 30 dagen ervoor nog zagen werken,
                gaven bijna allemaal korting. Bij codes zonder eerdere geslaagde test was dat maar een
                klein deel.
              </p>
              <BarTable
                track
                caption="Aandeel codes dat op 24 december 2026 korting gaf, naar de laatste geslaagde test ervoor"
                head={["Laatste geslaagde test", "Gaf korting"]}
                rows={[
                  ["Hoogstens 30 dagen ervoor", t.lastTest.month] as const,
                  ["Ongeveer twee maanden ervoor", t.lastTest.twoMonths] as const,
                  ["Geen eerdere geslaagde test bekend", t.lastTest.never] as const,
                ].map(([label, group]) => ({
                  label,
                  note: `${of(group)} codes`,
                  share: group.part / group.of,
                  figure: `${share(group)}%`,
                }))}
              />
              <p>
                Dit zegt niet hoe lang een code gemiddeld blijft werken. {t.fourDays} van de{" "}
                {t.lastTest.month.of} recente codes hadden we vier dagen eerder ook al getest, en de
                kapotte codes hadden we toen al weggehaald.
              </p>

              <h2 id="later-getest">Dezelfde codes weken later opnieuw getest</h2>
              <p>
                Van twee groepen codes weten we precies wanneer ze werkten. Die probeerden we later
                nog een keer.
              </p>
              <Numbers
                head={["Groep", "Opnieuw getest", "Gaf nog korting"]}
                rows={[
                  [
                    `${t.later.october.of} codes die op 14 oktober werkten`,
                    "na ruim tien weken",
                    `${t.later.october.part} (${share(t.later.october)}%)`,
                  ],
                  [
                    `${t.later.december.of} codes die tussen 1 en 8 december werkten`,
                    "na twee tot drie weken",
                    `${t.later.december.part} (${share(t.later.december)}%)`,
                  ],
                ]}
              />
              <p>
                Vergelijk de twee rijen niet met elkaar. In de eerste groep zitten veel codes van
                influencers, in de tweede vooral welkomstcodes voor nieuwe klanten. De groepen zijn
                ook klein. De marge door toeval is {t.later.october.margin.join(" tot ")}% bij de
                eerste groep en {t.later.december.margin.join(" tot ")}% bij de tweede.
              </p>
              <p>
                Van de {t.later.october.of} codes uit oktober probeerden we er{" "}
                {t.later.october.retried} opnieuw. De andere drie waren toen al weg: twee werden op 4
                december geweigerd en één liep volgens de webshop op 31 oktober af. Ze tellen mee als codes
                die niet meer werken. Van drie van de{" "}
                {t.later.october.of} codes wisten we in oktober al dat ze in oktober of november zouden
                aflopen.
              </p>

              <h2 id="hoeveel">Een werkende code gaf meestal 10% korting</h2>
              <p>
                De middelste korting was {t.median}%. Bij {t.atMostTen} van de {t.worked} werkende
                codes ging er 10% of minder af. Bij {t.twentyOrMore} codes was het 20% of meer.
              </p>
              <BarTable
                caption="Aantal werkende codes per gemeten korting, afgerond op hele procenten"
                head={["Gemeten korting", "Aantal codes"]}
                rows={t.discounts.map(([label, n]) => ({
                  label,
                  share: n / most,
                  figure: String(n),
                }))}
              />

              <h2 id="raden">Zelf een code raden lukt zelden</h2>
              <p>
                We probeerden ook {t.guesses.of} codes op goed geluk, bij {t.guesses.shops} webshops.
                Denk aan WELKOM10, KERST10 of de naam van het merk met 10 erachter. Daarvan gaven er{" "}
                {t.guesses.part} korting, {share(t.guesses)}% dus. Bij {t.guesses.brokenShops} van die{" "}
                {t.guesses.shops} webshops was onze eigen code net afgekeurd. Bij andere webshops kan de
                kans groter zijn.
              </p>
              <p>
                WELKOM10 of WELCOME10 werkte op goed geluk bij {t.guesses.welcome.part} van de{" "}
                {t.guesses.welcome.of} webshops waar we die probeerden. Bij {t.ownWelcome.of} webshops
                stond WELKOM10 of WELCOME10 al als code op Kortio, en daar gaf hij{" "}
                {t.ownWelcome.part} keer korting.
              </p>

              <h2 id="belgie">Werkt een Nederlandse code ook in België?</h2>
              <p>
                Meestal wel. Bij {t.countries[0][2]} van de {t.countries[0][3]} webshops waar je
                België als land kunt kiezen, gaf dezelfde code daar ook korting. De ene uitzondering is
                een merk waarvan de Nederlandse webshop niet in België bezorgt. De internationale
                webshop van dat merk weigerde de code.
              </p>
              <Numbers
                head={["Land", "Code gaf ook korting", "Aandeel"]}
                rows={t.countries.map(([, name, part, total]) => [
                  name,
                  of({ part, of: total }),
                  `${share({ part, of: total })}%`,
                ])}
              />
              <p>
                Dit testten we bij {t.countryShops} webshops met het winkelsysteem Shopify. We keken
                of de korting in de winkelwagen verscheen als je dat land kiest. Of de webshop op jouw
                adres bezorgt, hebben we niet getest.
              </p>

              <h2 id="tips">Wat heb je hieraan?</h2>
              <ol>
                <li>
                  <strong>Kijk eerst naar de testdatum.</strong> Staat er geen datum bij een code, dan
                  weet je niet of iemand hem kort geleden nog heeft geprobeerd.
                </li>
                <li>
                  <strong>Raad niet te lang.</strong> Een of twee keer proberen kost weinig tijd. Bij
                  ons was het 4 van de 100 keer raak.
                </li>
                <li>
                  <strong>Reken op ongeveer 10%.</strong> Belooft een site veel meer, lees dan eerst
                  voor wie en op welke producten dat geldt.
                </li>
              </ol>
              <p>
                Werkt je code niet? Lees dan{" "}
                <Link to="/kortingscode-gebruiken#werkt-niet">
                  wat je kunt doen als een kortingscode niet werkt
                </Link>{" "}
                of <Link to="/">zoek je merk op</Link>. Op elke merkpagina staat wat onze laatste test
                opleverde.
              </p>

              <h2 id="methode">Zo hebben we getest</h2>
              <p>
                Op 24 december 2026 stonden er {t.online} kortingscodes op Kortio die je zelf kunt
                invullen. Bij {t.untested} webshops konden we niet testen, dus er blijven {t.tested}{" "}
                codes over. We legden een product in de winkelwagen, vulden de code in en vergeleken
                de prijs ervoor en erna. Een code telt alleen mee als de prijs echt daalde. We hebben
                niets besteld.
              </p>
              <p>
                {t.method.script} codes zijn getest door een script. Weigerde de webshop de code, dan
                probeerde het script hem op twee tot vier producten. De andere {t.method.browser} zijn
                getest in een browser of via de winkelwagen van de webshop, met hulp van een
                AI-assistent. Bij {t.method.fakeRefused} van de {t.tested} webshops legden we vast
                dat een verzonnen code werd geweigerd. Daar weten we dus dat de webshop niet zomaar
                elke code goedkeurt.
              </p>
              <h3>Wat je hier niet uit kunt afleiden</h3>
              <ul>
                <li>
                  Dit zijn de codes van onze eigen site. Het is geen steekproef van alle kortingscodes
                  in Nederland.
                </li>
                <li>
                  Op 4 en 20 december hadden we al codes getest en kapotte codes weggehaald. Zonder die
                  twee rondes was de uitkomst waarschijnlijk lager geweest.
                </li>
                <li>
                  Het is één meetdag, vlak voor Kerst. Sommige webshops gaven die dag al korting zonder
                  code.
                </li>
                <li>
                  Zes uitkomsten zijn onzeker, bijvoorbeeld omdat de webshop gestopt was of omdat wij
                  een tikfout in de code hadden. Zonder die zes gaf {share(t.certain)}% korting.
                </li>
                <li>
                  “Geen korting” gaat over de code op onze site op die dag. Het zegt niets over de
                  webshop.
                </li>
                <li>
                  We hebben niet gemeten bij hoeveel codes een minimumbedrag geldt, of hoeveel codes ook
                  op afgeprijsde artikelen werken.
                </li>
              </ul>
              <h3>Waar de codes vandaan komen en wat wij verdienen</h3>
              <p>
                We krijgen codes van webshops en partnerprogramma’s en vinden ze in openbare bronnen.
                Soms proberen we zelf een veelgebruikte code. Die plaatsen we alleen als hij korting
                geeft. Minstens {t.guessedOnline} van de {t.tested} codes vonden we zo.
              </p>
              <p>
                Bij minstens {t.commission.of} van de {t.tested} webshops kan Kortio een vergoeding
                krijgen als je via onze link bestelt. Van die {t.commission.of} codes gaven er{" "}
                {t.commission.part} korting. Van de andere {t.commission.otherOf} waren dat er{" "}
                {t.commission.otherPart}. Dat verschil komt ook doordat we codes van partners vaker kort
                ervoor nog hadden getest. Lees ook <Link to="/over-kortio#verdienen">hoe Kortio geld verdient</Link>.
              </p>

              <h2 id="cijfers">Cijfers narekenen of overnemen</h2>
              <p>
                In het bestand staat de uitkomst per webshop: de beloofde korting, het bedrag in de
                winkelwagen met en zonder code, en de laatste geslaagde test ervoor. De codes zelf
                staan er niet in.
              </p>
              <p className="research-files">
                <a href={t.csv} download>
                  <Download aria-hidden="true" />
                  Uitkomst per webshop (CSV)
                </a>
                <a href={t.image} download>
                  <Download aria-hidden="true" />
                  Grafiek (PNG)
                </a>
              </p>
              <p>
                Je mag de cijfers, de tabellen en de grafiek overnemen als je Kortio als bron noemt:
                kortingscodetest, 24 december 2026. Een link naar deze pagina stellen we op prijs.
              </p>
              <p>
                Heb je een vraag of zie je een fout? Mail naar{" "}
                <a href="mailto:info@kortio.app">info@kortio.app</a>. Een fout verbeteren we op deze
                pagina, met de datum erbij. Testen we opnieuw, dan komt de nieuwe uitkomst hier ook te
                staan en blijven deze cijfers bewaard.
              </p>
              <p className="privacy-date">
                Door Kortio. Getest op {dateNL(t.date)}, gepubliceerd op {dateNL(t.published)}.{" "}
                <Link to="/over-kortio">Over Kortio</Link>
              </p>
            </article>
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  );
}
