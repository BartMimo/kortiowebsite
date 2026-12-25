import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Features } from "./Features";
import { Screenshots } from "./Screenshots";
import { HowItWorks } from "./HowItWorks";
import { Trust } from "./Trust";
import { CTA } from "./CTA";
import { Footer } from "./Footer";
import { FAQ } from "./FAQ";
import { SEO } from "./SEO";
import { FeaturedBrands } from "./FeaturedBrands";
import { APP_STORE_URL, PLAY_STORE_URL, SITE_URL } from "../lib/seo";
const schema = {
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/home#app`,
  name: "Kortio",
  url: `${SITE_URL}/home`,
  description: "Vind, bewaar en gebruik kortingscodes van je favoriete merken.",
  applicationCategory: "ShoppingApplication",
  operatingSystem: "iOS, Android",
  inLanguage: "nl-NL",
  installUrl: [APP_STORE_URL, PLAY_STORE_URL],
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
};
export function LandingPage() {
  return (
    <>
      <SEO
        title="Kortio-app: kortingscodes op je iPhone en Android"
        description="Download de gratis Kortio-app voor iPhone en Android. Zoek een merk, kopieer de code en bewaar je favorieten en eigen codes. Zonder account."
        canonical="/home"
        schema={schema}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <div className="brand-ribbon">
          <div className="site-container">
            <p>Van je dagelijkse boodschappen tot je nieuwe outfit.</p>
            <div
              className="brand-wordmarks"
              role="group"
              aria-label="Onder andere deze merken vind je in Kortio"
            >
              <span>Picnic</span>
              <span className="wordmark-air">air up</span>
              <span className="wordmark-up">UPFRONT</span>
              <span>AYBL</span>
              <span>Alix the label</span>
            </div>
          </div>
        </div>
        <HowItWorks />
        <Screenshots />
        <Features />
        <FeaturedBrands />
        <Trust />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
