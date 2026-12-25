import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { pageAlternates } from "../lib/intl/locales";
import { SEO } from "../components/SEO";
import { CTA } from "../components/CTA";
import { codeTest } from "../lib/code-test";

// Wie zit erachter, waar komen de codes vandaan en hoe verdient Kortio: vertrouwenssignalen die
// Google (en bezoekers) zoeken bij sites over aankopen.
const sections = [
  ["wat", "Wat is Kortio"],
  ["bronnen", "Waar de codes vandaan komen"],
  ["testen", "Hoe we codes testen"],
  ["werkt-niet", "Werkt een code niet?"],
  ["verdienen", "Hoe Kortio geld verdient"],
  ["wie", "Wie zit erachter"],
];
export default function OverKortio() {
  return (
    <>
      <SEO
        title="Over Kortio: zo vinden en testen we kortingscodes"
        description="Kortio is een Nederlandse app en website met gratis kortingscodes. Lees waar de codes vandaan komen, hoe we ze testen en hoe Kortio geld verdient."
        alternates={pageAlternates("about")}
        canonical="/over-kortio"
        pageType="AboutPage"
        breadcrumbs={[{ name: "Over Kortio" }]}
      />
      <Navbar alternates={pageAlternates("about")} />
      <main id="main-content" tabIndex={-1}>
        <section className="page-intro">
          <div className="site-container">
            <nav className="breadcrumb" aria-label="Kruimelpad">
              <Link to="/">Kortio</Link>
              <ChevronRight aria-hidden="true" />
              <span>Over Kortio</span>
            </nav>
            <div className="section-label">Over ons</div>
            <h1>
              Over Kortio.
              <br />
              <span>Kortingscodes zonder gedoe.</span>
            </h1>
            <p className="section-copy">
              Kortio is een Nederlandse app en website met kortingscodes van webshops en merken.
              Je ziet de code, kopieert hem met één tik en plakt hem bij het afrekenen. Gratis en
              zonder account.
            </p>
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
              <h2 id="wat">Wat is Kortio</h2>
              <p>
                Op Kortio vind je per merk een kortingscode, met de korting, de voorwaarden die we
                kennen en wat onze laatste test opleverde. Je kunt zoeken op merk of bladeren per
                categorie, zoals{" "}
                <Link to="/kortingscodes/mode">mode</Link>,{" "}
                <Link to="/kortingscodes/sport">sport</Link> en{" "}
                <Link to="/kortingscodes/beauty">beauty</Link>. In de gratis app voor iPhone en
                Android bewaar je je favoriete merken en je eigen codes.
              </p>
              <p>
                Kortio.app heeft niets te maken met Kortio.se. Dat is een Zweedse site die creditcards
                vergelijkt.
              </p>
              <h2 id="bronnen">Waar de codes vandaan komen</h2>
              <p>
                We verzamelen kortingscodes van merken zelf, via partnerprogramma's van webshops
                en uit openbare bronnen, zoals nieuwsbrieven, sociale media, acties op de site van
                het merk en andere overzichten van kortingscodes. Merken kunnen hun code ook zelf
                aanmelden via <Link to="/merk-toevoegen">Merk aanmelden</Link>.
              </p>
              <p>
                Soms proberen we zelf een veelgebruikte code, zoals WELKOM10. Die plaatsen we alleen
                als hij in de winkelwagen korting geeft.
              </p>
              <h2 id="testen">Hoe we codes testen</h2>
              <p>
                We leggen een product in de winkelwagen van de webshop, vullen de code in en
                vergelijken de prijs ervoor en erna. Een code werkt voor ons pas als de prijs echt
                daalt. Meestal doet een script dat. Lukt dat bij een webshop niet, dan testen we in
                een browser, met hulp van een AI-assistent. Waar het kan, proberen we ook een
                verzonnen code. Die moet de webshop weigeren. We bestellen niets.
              </p>
              <p>
                Op de merkpagina zie je op welke dag we de code testten, wat de winkelwagen kostte
                met en zonder code en welke andere codes geen korting gaven. Konden we niet testen,
                bijvoorbeeld omdat je eerst moet inloggen, dan staat dat erbij. Bij korting via een
                nieuwsbrief kijken we wat de webshop belooft. Die korting testen we niet zelf.
              </p>
              <p>
                Op 24 december 2026 liepen we alle merken op Kortio na. Van de {codeTest.tested} codes
                die we konden testen, gaven er {codeTest.worked} korting. De andere hebben we
                vervangen of weggehaald, of we zeggen erbij dat ze niet werken. Lees{" "}
                <Link to={codeTest.path}>de uitkomst van onze kortingscodetest</Link>.
              </p>
              <p>
                Een code met een einddatum verdwijnt daarna vanzelf uit het overzicht. De pagina van
                het merk blijft bestaan en meldt dat er nu geen geldige code is.
              </p>
              <h2 id="werkt-niet">Werkt een code niet?</h2>
              <p>
                Tik op de merkpagina op “Nee” bij de vraag of de code werkte. Je kunt het ook melden
                in de app of mailen naar <a href="mailto:info@kortio.app">info@kortio.app</a>. Na drie
                meldingen testen we de code opnieuw. Werkt hij niet meer, dan vervangen we hem, halen
                we hem weg of zetten we erbij dat hij niet werkt. Lees ook{" "}
                <Link to="/kortingscode-gebruiken#werkt-niet">
                  wat je kunt doen als een kortingscode niet werkt
                </Link>
                .
              </p>
              <h2 id="verdienen">Hoe Kortio geld verdient</h2>
              <p>
                Kortio is gratis. Bij een deel van de webshops ontvangen we een vergoeding als je
                via onze link iets bestelt. In december 2026 was dat ongeveer 1 op de 7 webshops. Jij
                betaalt dezelfde prijs.
              </p>
              <h2 id="wie">Wie zit erachter</h2>
              <p>
                Kortio is een product van Bartio, de eenmanszaak van Bart van Gemert, gevestigd in
                Zeeland (Noord-Brabant) en ingeschreven bij de KvK onder nummer 42025522. Vragen of
                een merk aanmelden? Mail naar <a href="mailto:info@kortio.app">info@kortio.app</a>.
              </p>
              <p>
                Lees ook ons <Link to="/privacy">privacybeleid</Link> en de{" "}
                <Link to="/voorwaarden">servicevoorwaarden</Link>.
              </p>
            </article>
          </div>
        </section>
        <CTA />
      </main>
      <Footer alternates={pageAlternates("about")} />
    </>
  );
}
