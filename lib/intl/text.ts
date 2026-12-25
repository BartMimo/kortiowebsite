// Teksten van de anderstalige pagina's. Regels: alleen beweren wat uit de test of de merkfeiten volgt.
import type { IntlLocale } from "./locales.ts";

type QA = { q: string; a: string };
export type TestInfo = { date: string; country: string; before: string; after: string; saved: string };
export type Article = {
  title: string;
  description: string;
  label: string;
  crumb: string;
  h1: [string, string];
  intro: string;
  sections: { id: string; h: string; p?: string[]; ol?: string[]; ul?: string[]; after?: string[] }[];
  cta?: string;
};
export type CategoryText = { label: string; heading: string; titleTerm: string; intro: string; tip: string; faq: QA[] };
export type IntlText = {
  // Landnaam zoals hij in "bezorging in ..." past.
  country: Record<string, string>;
  and: string;
  // "on 24 December 2026", "on 24 and 25 December 2026", "between 20 November and 24 December 2026"
  when: [one: (date: string) => string, two: (day: number, date: string) => string, period: (a: string, b: string) => string];
  categoryNames: Record<string, string>;
  home: {
    title: (n: number, year: string) => string;
    description: (n: number) => string;
    h1: [string, string];
    copy: string;
    listTitle: string;
    count: (n: number) => string;
    filter: string;
    empty: string;
    emptyCopy: string;
    showAll: string;
    errorTitle: string;
    errorCopy: string;
    retry: string;
    note: string;
    noteLink: string;
    whyTitle: string;
    why: string[];
    byCategory: string;
    faqTitle: string;
    faq: QA[];
  };
  brand: {
    titleHead: (name: string, period: string) => string;
    h1: (name: string) => string;
    link: (name: string) => string;
    description: (name: string, offer: string, t: TestInfo | null) => string; // zonder testdatum, zie brandDescription
    descriptionTail: string[];
    lead: (offer: string, name: string, t: TestInfo | null) => string;
    factTested: (date: string) => string;
    factCountry: (country: string) => string;
    testTitle: (name: string) => string;
    yes: [recent: string, older: string]; // begin van het antwoord: net getest, of al langer geleden
    testCopy: (name: string, code: string, offer: string, t: TestInfo) => string; // zonder datum, zie brand-answer.ts
    testRows: [string, string, string];
    testedRow: [label: string, text: (date: string) => string];
    countryRow: [label: string, text: (list: string) => string];
    countryLabel: Record<string, string>; // landen met een eigen regel met bedragen
    noRow: [label: string, text: (list: string) => string]; // landen waar we geen korting kregen
    refused: (n: number) => string;
    testMore: [anchor: string, label: string]; // anchor = id van het kopje op de pagina about
    aboutTitle: (name: string) => string;
    howTitle: (name: string) => string;
    how: (name: string) => string[];
    howMore: string;
    howMoreLink: string;
    related: string;
    goneTitle: string;
    goneCopy: string;
    goneLink: string;
  };
  category: {
    count: (n: number) => string;
    title: (term: string, year: string, n: number) => string;
    description: (n: number, topic: string, examples: string) => string;
    tipTitle: string;
    allTitle: string;
    allCopy: (when: string) => string; // wanneer er is getest, zie intlDates
    tableHead: [string, string, string];
    became: (before: string, after: string) => string;
    faqTitle: string;
    items: Record<string, CategoryText>;
  };
  guide: Article;
  about: Article;
  privacy: Article;
};

export const intlText: Record<IntlLocale, IntlText> = {
  en: {
    country: { NL: "the Netherlands", BE: "Belgium", DE: "Germany", AT: "Austria", FR: "France", ES: "Spain", IE: "Ireland", GB: "the UK", US: "the US" },
    and: "and",
    when: [(d) => `on ${d}`, (n, d) => `on ${n} and ${d}`, (a, b) => `between ${a} and ${b}`],
    categoryNames: { Mode: "Fashion", Beauty: "Beauty", Sport: "Sport", Wonen: "Home", Elektronica: "Electronics", "Eten & drinken": "Food & drink", Sportsupplementen: "Sports nutrition", Kinderen: "Kids", Reizen: "Travel" },
    home: {
      title: (n, y) => `Discount codes ${y}: ${n} shops, tested | Kortio`,
      description: (n) => `Discount and promo codes for ${n} shops, tested in a real basket for the US, UK and Europe. See the date and what you save. Free, no account needed.`,
      h1: ["Discount codes,", "tested before you shop."],
      copy: "We put each code in a real basket and note what it saves. Tap a code: we copy it and open the shop.",
      listTitle: "Find your brand and discount code",
      count: (n) => `${n} ${n === 1 ? "brand" : "brands"} found`,
      filter: "Filter by category",
      empty: "We don't have that brand yet.",
      emptyCopy: "Try another name or browse all brands.",
      showAll: "Show all brands",
      errorTitle: "We can't connect right now.",
      errorCopy: "The brands couldn't be loaded. Please try again.",
      retry: "Try again",
      note: "Codes can have an end date, a minimum spend or other conditions. Always check them in the shop.",
      noteLink: "Read how to use a discount code.",
      whyTitle: "How we choose the codes on this page",
      why: [
        "Kortio started in the Netherlands, so you will find many Dutch and other European brands here. A shop only makes this English list if it has an English website and its code gave a real discount in a basket for the US, the UK, Ireland or the Netherlands.",
        "On each brand page you can see when we tested the code, for which country, and what the basket cost before and after. Shops can change a code at any time, so check the total before you pay.",
      ],
      byCategory: "Discount codes by category",
      faqTitle: "Frequently asked questions",
      faq: [
        { q: "Is Kortio free?", a: "Yes. You don't pay anything and you don't need an account. With some shops we earn a commission when you order through our link; your price stays the same." },
        { q: "Do these codes work outside the Netherlands?", a: "The codes on this page gave a discount in a basket for the US, the UK, Ireland or the Netherlands. Not every code works everywhere: pick your country above the list to see only the codes that passed our test there. The brand page lists every country where the code passed our test." },
        { q: "Is a promo code the same as a discount code?", a: "Yes. Shops call it a discount code, promo code, voucher code or coupon. You enter all of them in the same box at the checkout." },
      ],
    },
    brand: {
      titleHead: (n, p) => `${n} discount code ${p}`,
      h1: (n) => `${n} discount code`,
      link: (n) => `${n} discount code`,
      description: (n, o, t) => `${n} discount code${o ? `: ${o}` : ""}${t ? `, tested by us (${t.before} became ${t.after})` : ""}.`,
      descriptionTail: ["Tap the code: we copy it and open the shop.", "Free, no account needed."],
      lead: (o, n, t) => `${o || "Discount"} at ${n}.${t ? ` Tested by us: a basket of ${t.before} went down to ${t.after}.` : ""}`,
      factTested: (d) => `Tested on ${d}`,
      factCountry: (c) => `Works in ${c}`,
      testTitle: (n) => `Does the ${n} discount code work?`,
      yes: ["Yes.", "It did in our latest test."],
      testCopy: (n, c, o, t) => `The discount code ${c} gave ${o || "a discount"} at ${n} in our test: with ${t.country} set as the country, a basket of ${t.before} went down to ${t.after}.`,
      testRows: ["Without code", "With code", "You save"],
      testedRow: ["Tested", (d) => `On ${d}, by Kortio.`],
      countryRow: ["Works in", (l) => `${l}. We haven't confirmed other countries.`],
      countryLabel: { US: "US", GB: "UK", IE: "Ireland" },
      noRow: ["No discount in", (l) => `${l}. We tried the code there too.`],
      refused: (n) => (n === 1 ? "We also tried this code in the Dutch shop, but it gave no discount:" : "We also tried these codes in the Dutch shop, but they gave no discount:"),
      testMore: ["testing", "How we test discount codes"],
      aboutTitle: (n) => `About ${n}`,
      howTitle: (n) => `How to use your ${n} promo code`,
      how: (n) => [`Tap the code above. We copy it and open the ${n} shop in a new tab.`, "Add what you want to your basket.", "Paste the code in the discount box at the checkout and check that the total goes down before you pay."],
      howMore: "Is the code not accepted?",
      howMoreLink: "See what you can do",
      related: "More discount codes",
      goneTitle: "We have no active code for this brand",
      goneCopy: "The code has expired or no longer passes our test.",
      goneLink: "See all current discount codes",
    },
    category: {
      count: (n) => `${n} shops with a discount code`,
      title: (t, y, n) => `${t} ${y}: ${n} shops | Kortio`,
      description: (n, t, e) => `${n} discount codes for ${t}, including ${e}. Tested in a real basket, with date and amount. Free, no account needed.`,
      tipTitle: "What to look out for",
      allTitle: "All codes at a glance",
      allCopy: (when) => `What each code did in our own test basket, ${when}.`,
      tableHead: ["Shop", "Discount", "In our basket"],
      became: (x, y) => `${x} became ${y}`,
      faqTitle: "Frequently asked questions",
      items: {
        Mode: {
          label: "Fashion", heading: "Fashion discount codes", titleTerm: "Fashion discount codes",
          intro: "Discount codes for clothing, shoes, underwear and jewellery, from Dutch labels to brands from the rest of Europe and the US.",
          tip: "Fashion shops often exclude sale items, and welcome codes tend to work only on a first order. If you order from another country, check the delivery and return costs too: they can cancel out a small discount.",
          faq: [
            { q: "Can I use a fashion discount code on sale items?", a: "It depends on the shop. Many exclude reduced items. Enter the code and look at the total in your basket to be sure." },
            { q: "Can I combine two codes?", a: "Usually not. Most shops accept one code per order, so pick the one that saves you most on your basket." },
          ],
        },
        Beauty: {
          label: "Beauty", heading: "Beauty discount codes", titleTerm: "Beauty discount codes",
          intro: "Discount codes for skincare, gel polish, lashes, hair and personal care products.",
          tip: "Starter sets and bundles are sometimes excluded because they are already reduced. Compare the set price with the price of the separate products after the discount.",
          faq: [
            { q: "Do beauty codes work on starter sets?", a: "Sometimes. Some shops exclude sets and bundles. The basket shows straight away whether the discount applies." },
            { q: "Can I return opened beauty products?", a: "Often not, for hygiene reasons. Read the return policy of the shop before you order." },
          ],
        },
        Wonen: {
          label: "Home", heading: "Home and living discount codes", titleTerm: "Home discount codes",
          intro: "Discount codes for home accessories, artificial plants, kitchenware, wall art, pet beds and nursery items.",
          tip: "Large or fragile items can have higher delivery costs abroad. Add your address country in the basket first, then compare the total with and without the code.",
          faq: [
            { q: "Do home discount codes cover delivery?", a: "Normally not. The discount applies to the products; delivery is added afterwards." },
            { q: "Do I pay import duty on orders from the EU to the UK?", a: "That can happen. It depends on the value of your order and on how the shop handles tax. Check the delivery page of the shop first." },
          ],
        },
        Sport: {
          label: "Sport", heading: "Sportswear and sports discount codes", titleTerm: "Sportswear discount codes",
          intro: "Discount codes for activewear, cycling and triathlon clothing and home fitness equipment.",
          tip: "Codes for sports brands sometimes cover only part of the range, such as clothing but not equipment. The offer on the card tells you if we know of a limit.",
          faq: [
            { q: "Do sports codes work on new collections?", a: "Often, but not always. Some brands exclude new arrivals or collaborations. Check the total in your basket." },
            { q: "What if my size is wrong?", a: "Look up the return and exchange rules of the shop before you order, especially if you order from another country." },
          ],
        },
      },
    },
    guide: {
      title: "How to use a discount code, step by step | Kortio",
      description: "Where do you enter a discount code, and what can you do if it doesn't work? A short guide to promo codes, voucher codes and their conditions.",
      label: "From code to discount", crumb: "How to use a discount code",
      h1: ["How to use", "a discount code"],
      intro: "You enter a discount code in the shop, just before you pay. This is how it works and what to check.",
      sections: [
        { id: "steps", h: "Use a code in four steps", ol: ["Find the brand on Kortio and tap the code. We copy it and open the shop.", "Add the products you want to your basket.", "Look for a box called discount code, promo code, voucher, coupon or gift card. It is in the basket or next to the payment overview, and sometimes you have to open it first.", "Paste the code, apply it and check the new total. Pay only when the discount is included."] },
        { id: "conditions", h: "Conditions to look out for", ul: ["Minimum spend: the code works only above a certain amount, often without delivery costs.", "First order only: welcome codes are meant for new customers.", "Excluded products: sale items, gift cards or certain brands may not count.", "Country: some shops have a separate store, with separate codes, for each country.", "One code per order: most shops don't let you combine codes."] },
        { id: "not-working", h: "What if the code doesn't work?", p: ["Check that you copied the whole code without a space before or after it. Then look at the minimum spend, the products in your basket and the delivery country.", "Remove other offers and try again. Does it still fail? Tell us at info@kortio.app and we will test it again."] },
        { id: "names", h: "Discount code, promo code or voucher?", p: ["Shops use these words for the same thing. A gift card is different: that is money you spend, so you can often use it together with a discount code."] },
      ],
      cta: "Find a discount code",
    },
    about: {
      title: "About Kortio: how we find and test codes | Kortio",
      description: "Kortio is a Dutch website with free discount codes. Read where the codes come from, how we test them and how Kortio makes money.",
      label: "About us", crumb: "About Kortio",
      h1: ["About Kortio.", "Codes without the hassle."],
      intro: "Kortio is a website and app from the Netherlands with discount codes for online shops. It is free and you don't need an account.",
      sections: [
        { id: "sources", h: "Where the codes come from", p: ["We collect codes from brands themselves, through affiliate programmes and from public sources such as newsletters, social media and the shops' own websites."] },
        { id: "testing", h: "How we test codes", p: ["For the English pages we put a product in the basket, set the shop to the country and compare the total with and without the code. We also try a made-up code, which has to be refused, so we know the test means something. We never place the order, so check the delivery options in the shop yourself.", "The brand page shows the test date, the country and the amounts. If a page shows no test, we haven't checked the current code for your country yet."] },
        { id: "money", h: "How Kortio makes money", p: ["Some links to shops are affiliate links. If you order through one, we may receive a commission from the shop. You pay the same price."] },
        { id: "who", h: "Who is behind Kortio", p: ["Kortio is a product of Bartio, the sole proprietorship of Bart van Gemert in the Netherlands, registered with the Dutch Chamber of Commerce (KvK) under number 42025522. Questions, or a code that doesn't work? Email info@kortio.app."] },
      ],
      cta: "See all discount codes",
    },
    privacy: {
      title: "Privacy | Kortio",
      description: "Which data the Kortio website processes, why, and how to contact us.",
      label: "Good to know", crumb: "Privacy",
      h1: ["Your privacy.", "In plain words."],
      intro: "This page explains which data the Kortio website uses. Kortio is a product of Bartio (Bart van Gemert), Vezelstraat 20, 5411 AP Zeeland, the Netherlands, KvK 42025522. Bartio is responsible for processing your data.",
      sections: [
        { id: "data", h: "What we process", p: ["We count which pages are viewed and whether a code is shown or copied or a shop is opened, along with the referring website and the type of device (mobile or computer). We don't use cookies and we don't store IP addresses. We use a random ID that disappears when you close the browser tab.", "If you email us, we use your email address and message to answer you."] },
        { id: "why", h: "Why we do this", p: ["We use these figures to see which codes are useful and to find codes that no longer work. We don't sell or rent out your data."] },
        { id: "services", h: "Services we use", p: ["Supabase runs our database and Vercel hosts the website. When you open a shop, that shop's own privacy policy applies. Affiliate networks can register that you came from Kortio."] },
        { id: "rights", h: "Your rights", p: ["You can ask us which data we hold about you and have it corrected or deleted. Email info@kortio.app. You can also file a complaint with the data protection authority in your country.", "This page covers the website. The policy for the app is available in Dutch."] },
      ],
    },
  },
  de: {
    country: { NL: "die Niederlande", BE: "Belgien", DE: "Deutschland", AT: "Österreich", FR: "Frankreich", ES: "Spanien", IE: "Irland", GB: "Großbritannien", US: "die USA" },
    and: "und",
    when: [(d) => `am ${d}`, (n, d) => `am ${n}. und ${d}`, (a, b) => `zwischen dem ${a} und dem ${b}`],
    categoryNames: { Mode: "Mode", Beauty: "Beauty", Sport: "Sport", Wonen: "Wohnen", Elektronica: "Elektronik", "Eten & drinken": "Essen & Trinken", Sportsupplementen: "Sportnahrung", Kinderen: "Kinder", Reizen: "Reisen" },
    home: {
      title: (n, y) => `Gutscheincodes ${y}: ${n} Shops, getestet | Kortio`,
      description: (n) => `Gutscheincodes für ${n} Onlineshops, für Deutschland im echten Warenkorb getestet. Mit Testdatum und Ersparnis. Kostenlos und ohne Konto.`,
      h1: ["Gutscheincodes,", "vorher getestet."],
      copy: "Wir geben jeden Code in einem echten Warenkorb ein und notieren, was er spart. Tippe auf einen Code: Er wird kopiert und der Shop öffnet sich.",
      listTitle: "Finde deine Marke und deinen Gutscheincode",
      count: (n) => `${n} ${n === 1 ? "Marke" : "Marken"} gefunden`,
      filter: "Nach Kategorie filtern",
      empty: "Diese Marke haben wir noch nicht.",
      emptyCopy: "Versuch es mit einem anderen Namen oder sieh dir alle Marken an.",
      showAll: "Alle Marken anzeigen",
      errorTitle: "Gerade keine Verbindung.",
      errorCopy: "Die Marken konnten nicht geladen werden. Bitte versuch es noch einmal.",
      retry: "Erneut versuchen",
      note: "Codes können ein Enddatum, einen Mindestbestellwert oder andere Bedingungen haben. Prüfe sie immer im Shop.",
      noteLink: "So löst du einen Gutscheincode ein.",
      whyTitle: "So kommen Shops auf diese Seite",
      why: [
        "Kortio kommt aus den Niederlanden. Deshalb findest du hier viele niederländische und andere europäische Marken. Ein Shop steht nur auf dieser Liste, wenn es ihn auf Deutsch oder Englisch gibt und der Code in einem Warenkorb für Deutschland wirklich Rabatt gebracht hat.",
        "Auf jeder Markenseite siehst du, wann wir den Code getestet haben und was der Warenkorb vorher und nachher gekostet hat. Shops können Codes jederzeit ändern. Prüfe deshalb die Summe, bevor du bezahlst.",
      ],
      byCategory: "Gutscheine nach Kategorie",
      faqTitle: "Häufige Fragen",
      faq: [
        { q: "Ist Kortio kostenlos?", a: "Ja. Du zahlst nichts und brauchst kein Konto. Bei einigen Shops erhalten wir eine Provision, wenn du über unseren Link bestellst. Dein Preis bleibt gleich." },
        { q: "Funktionieren die Codes in Deutschland?", a: "Die Codes auf dieser Seite haben Rabatt gebracht, als wir im Warenkorb Deutschland als Land eingestellt haben. Auf der Markenseite steht auch, ob der Code für Österreich funktioniert hat." },
        { q: "Was ist der Unterschied zwischen Gutscheincode und Rabattcode?", a: "Es gibt keinen. Shops nennen ihn Gutscheincode, Rabattcode, Aktionscode oder Promo-Code. Du gibst ihn immer im selben Feld im Warenkorb oder an der Kasse ein." },
      ],
    },
    brand: {
      titleHead: (n, p) => `${n} Gutscheincode ${p}`,
      h1: (n) => `${n} Gutscheincode`,
      link: (n) => `${n} Gutscheincode`,
      description: (n, o, t) => `${n} Gutscheincode${o ? `: ${o}` : ""}${t ? `, von uns getestet (aus ${t.before} wurden ${t.after})` : ""}.`,
      descriptionTail: ["Code antippen, er wird kopiert und der Shop öffnet sich.", "Kostenlos, ohne Konto."],
      lead: (o, n, t) => `${o || "Rabatt"} bei ${n}.${t ? ` Von uns getestet: Ein Warenkorb von ${t.before} kostete mit dem Code ${t.after}.` : ""}`,
      factTested: (d) => `Getestet am ${d}`,
      factCountry: (c) => `Gilt für ${c}`,
      testTitle: (n) => `Funktioniert der ${n} Gutscheincode?`,
      yes: ["Ja.", "Bei unserem letzten Test ja."],
      testCopy: (n, c, o, t) => `Der Gutscheincode ${c} brachte in unserem Test ${o || "einen Rabatt"} bei ${n}: Mit ${t.country} als Land im Shop kostete ein Warenkorb von ${t.before} danach ${t.after}.`,
      testRows: ["Ohne Code", "Mit Code", "Ersparnis"],
      testedRow: ["Getestet", (d) => `Am ${d}, von Kortio.`],
      countryRow: ["Länder", (l) => `${l}. Andere Länder haben wir nicht bestätigt.`],
      countryLabel: { DE: "Deutschland", AT: "Österreich" },
      noRow: ["Kein Rabatt", (l) => `${l}. Auch dort haben wir den Code getestet.`],
      refused: (n) => (n === 1 ? "Diesen Code haben wir im niederländischen Shop auch probiert, er brachte aber keinen Rabatt:" : "Diese Codes haben wir im niederländischen Shop auch probiert, sie brachten aber keinen Rabatt:"),
      testMore: ["test", "So testen wir Gutscheincodes"],
      aboutTitle: (n) => `Über ${n}`,
      howTitle: (n) => `So löst du den ${n} Rabattcode ein`,
      how: (n) => [`Tippe oben auf den Code. Er wird kopiert und der Shop von ${n} öffnet sich in einem neuen Tab.`, "Leg deine Produkte in den Warenkorb.", "Füge den Code im Gutscheinfeld ein und prüfe vor dem Bezahlen, ob die Summe sinkt."],
      howMore: "Der Code wird nicht angenommen?",
      howMoreLink: "Das kannst du tun",
      related: "Weitere Gutscheincodes",
      goneTitle: "Für diese Marke haben wir gerade keinen Code",
      goneCopy: "Der Code ist abgelaufen oder hat unseren Test nicht mehr bestanden.",
      goneLink: "Alle aktuellen Gutscheincodes ansehen",
    },
    category: {
      count: (n) => `${n} Shops mit Gutscheincode`,
      title: (t, y, n) => `${t} ${y}: ${n} Shops | Kortio`,
      description: (n, t, e) => `${n} Gutscheincodes für ${t}, zum Beispiel ${e}. Für Deutschland im Warenkorb getestet. Kostenlos und ohne Konto.`,
      tipTitle: "Darauf solltest du achten",
      allTitle: "Alle Codes auf einen Blick",
      allCopy: (when) => `Das hat jeder Code in unserem Testwarenkorb gebracht, ${when}.`,
      tableHead: ["Shop", "Rabatt", "Im Warenkorb"],
      became: (x, y) => `statt ${x} nur ${y}`,
      faqTitle: "Häufige Fragen",
      items: {
        Mode: {
          label: "Mode", heading: "Gutscheincodes für Mode", titleTerm: "Mode Gutscheine",
          intro: "Gutscheincodes für Kleidung, Schuhe, Unterwäsche und Schmuck, von niederländischen Labels bis zu Marken aus dem übrigen Europa und den USA. In jedem Shop kannst du Deutschland als Land wählen.",
          tip: "Modeshops schließen reduzierte Ware oft aus, und Willkommenscodes gelten meist nur für die erste Bestellung. Sieh dir bei einem Shop im Ausland auch Versand- und Rücksendekosten an: Sie können einen kleinen Rabatt wieder auffressen.",
          faq: [
            { q: "Gelten Mode-Gutscheine auch im Sale?", a: "Das hängt vom Shop ab. Viele schließen reduzierte Ware aus. Gib den Code ein und sieh dir die Summe im Warenkorb an." },
            { q: "Kann ich zwei Gutscheincodes kombinieren?", a: "Meistens nicht. Die meisten Shops nehmen einen Code pro Bestellung an. Nimm den, der bei deinem Warenkorb am meisten spart." },
          ],
        },
        Beauty: {
          label: "Beauty", heading: "Gutscheincodes für Beauty und Pflege", titleTerm: "Beauty Gutscheine",
          intro: "Gutscheincodes für Hautpflege, Gellack, Wimpern, Haarpflege und Körperpflege.",
          tip: "Startersets und Bundles sind manchmal ausgeschlossen, weil sie schon reduziert sind. Vergleiche den Setpreis mit den Einzelpreisen nach Abzug des Rabatts.",
          faq: [
            { q: "Gelten Beauty-Codes auch für Startersets?", a: "Manchmal. Einige Shops nehmen Sets und Bundles aus. Im Warenkorb siehst du sofort, ob der Rabatt abgezogen wird." },
            { q: "Kann ich geöffnete Kosmetik zurückgeben?", a: "Aus Hygienegründen oft nicht. Lies vor der Bestellung die Rückgaberegeln des Shops." },
          ],
        },
        Wonen: {
          label: "Wohnen", heading: "Gutscheincodes für Wohnen und Haushalt", titleTerm: "Wohnen Gutscheine",
          intro: "Gutscheincodes für Kunstpflanzen, Raumduft, Wandbilder, Dampfreiniger und Haushaltsartikel.",
          tip: "Große oder zerbrechliche Artikel kosten beim Versand aus dem Ausland manchmal mehr. Wähle zuerst Deutschland als Lieferland und vergleiche dann die Summe mit und ohne Code.",
          faq: [
            { q: "Gilt der Rabatt auch für die Versandkosten?", a: "In der Regel nicht. Der Rabatt wird auf die Produkte gerechnet, der Versand kommt danach dazu." },
            { q: "Kann ich bei einem niederländischen Shop zurücksenden?", a: "Bei Onlinekäufen in der EU hast du in der Regel 14 Tage Widerrufsrecht. Wer die Rücksendung bezahlt, steht in den Bedingungen des Shops." },
          ],
        },
      },
    },
    guide: {
      title: "Gutscheincode einlösen: so geht es | Kortio",
      description: "Wo gibt man einen Gutscheincode ein, und was hilft, wenn er nicht funktioniert? Kurze Anleitung mit den häufigsten Bedingungen.",
      label: "Vom Code zum Rabatt", crumb: "Gutscheincode einlösen",
      h1: ["Gutscheincode einlösen.", "So geht es."],
      intro: "Einen Gutscheincode gibst du im Shop ein, kurz bevor du bezahlst. Hier steht, wie das geht und worauf du achten solltest.",
      sections: [
        { id: "schritte", h: "In vier Schritten zum Rabatt", ol: ["Such deine Marke bei Kortio und tippe auf den Code. Er wird kopiert und der Shop öffnet sich.", "Leg die gewünschten Produkte in den Warenkorb.", "Such das Feld für Gutscheincode, Rabattcode, Aktionscode oder Promo-Code. Es steht im Warenkorb oder an der Kasse. Manchmal musst du es erst aufklappen.", "Füge den Code ein, bestätige und prüfe die neue Summe. Bezahle erst, wenn der Rabatt abgezogen ist."] },
        { id: "bedingungen", h: "Diese Bedingungen gibt es oft", ul: ["Mindestbestellwert: Der Code gilt erst ab einem bestimmten Betrag, oft ohne Versandkosten.", "Nur für die erste Bestellung: Willkommenscodes sind für Neukunden gedacht.", "Ausgeschlossene Produkte: Reduzierte Ware, Geschenkkarten oder bestimmte Marken zählen manchmal nicht.", "Land: Manche Shops haben für jedes Land einen eigenen Store mit eigenen Codes.", "Ein Code pro Bestellung: Kombinieren geht meistens nicht."] },
        { id: "funktioniert-nicht", h: "Was tun, wenn der Code nicht funktioniert?", p: ["Prüfe, ob du den ganzen Code ohne Leerzeichen davor oder dahinter eingefügt hast. Sieh dir dann Mindestbestellwert, Produkte und Lieferland an.", "Entferne andere Aktionen und versuch es noch einmal. Klappt es immer noch nicht? Schreib an info@kortio.app, dann testen wir den Code erneut."] },
        { id: "begriffe", h: "Gutscheincode, Rabattcode oder Geschenkgutschein?", p: ["Gutscheincode und Rabattcode bedeuten dasselbe. Ein Geschenkgutschein ist etwas anderes: Er ist ein Guthaben, mit dem du bezahlst. Oft kannst du ihn deshalb zusammen mit einem Rabattcode nutzen."] },
      ],
      cta: "Gutscheincode finden",
    },
    about: {
      title: "Über Kortio: so testen wir Gutscheincodes | Kortio",
      description: "Kortio ist eine niederländische Website mit kostenlosen Gutscheincodes. So finden und testen wir die Codes, und so verdient Kortio Geld.",
      label: "Über uns", crumb: "Über Kortio",
      h1: ["Über Kortio.", "Rabatt ohne langes Suchen."],
      intro: "Kortio ist eine Website und App aus den Niederlanden mit Gutscheincodes für Onlineshops. Kostenlos und ohne Konto.",
      sections: [
        { id: "quellen", h: "Woher die Codes kommen", p: ["Wir sammeln Codes direkt von Marken, über Partnerprogramme und aus öffentlichen Quellen wie Newslettern, sozialen Medien und den Websites der Shops."] },
        { id: "test", h: "So testen wir", p: ["Für die deutschen Seiten legen wir ein Produkt in den Warenkorb, stellen im Shop Deutschland als Land ein und vergleichen die Summe mit und ohne Code. Wir probieren auch einen erfundenen Code. Er muss abgelehnt werden, sonst sagt der Test nichts aus. Eine Bestellung geben wir nicht auf. Sieh deshalb im Shop nach, ob er zu dir liefert.", "Auf der Markenseite stehen Testdatum, Land und Beträge. Steht dort kein Test, haben wir den aktuellen Code noch nicht für Deutschland geprüft."] },
        { id: "geld", h: "So verdient Kortio Geld", p: ["Einige Links zu Shops sind Werbelinks. Bestellst du darüber, erhalten wir eventuell eine Provision vom Shop. Du zahlst denselben Preis."] },
        { id: "wer", h: "Wer hinter Kortio steht", p: ["Kortio ist ein Produkt von Bartio, dem Einzelunternehmen von Bart van Gemert in den Niederlanden, eingetragen bei der niederländischen Handelskammer (KvK) unter der Nummer 42025522. Fragen, oder ein Code funktioniert nicht? Schreib an info@kortio.app."] },
      ],
      cta: "Alle Gutscheincodes ansehen",
    },
    privacy: {
      title: "Datenschutz | Kortio",
      description: "Welche Daten die Website von Kortio verarbeitet, warum, und wie du uns erreichst.",
      label: "Gut zu wissen", crumb: "Datenschutz",
      h1: ["Deine Daten.", "Klar erklärt."],
      intro: "Hier steht, welche Daten die Website von Kortio nutzt. Kortio ist ein Produkt von Bartio (Bart van Gemert), Vezelstraat 20, 5411 AP Zeeland, Niederlande, KvK 42025522. Bartio ist für die Verarbeitung deiner Daten verantwortlich.",
      sections: [
        { id: "daten", h: "Was wir verarbeiten", p: ["Wir zählen, welche Seiten angesehen werden und ob ein Code angezeigt oder kopiert oder ein Shop geöffnet wird, dazu die verweisende Website und die Art des Geräts (Handy oder Computer). Wir verwenden keine Cookies und speichern keine IP-Adressen. Wir nutzen eine zufällige ID, die beim Schließen des Browsertabs verschwindet.", "Wenn du uns schreibst, nutzen wir deine E-Mail-Adresse und Nachricht, um dir zu antworten."] },
        { id: "zweck", h: "Warum wir das tun", p: ["Mit diesen Zahlen sehen wir, welche Codes nützlich sind und welche nicht mehr funktionieren. Wir verkaufen oder vermieten deine Daten nicht."] },
        { id: "dienste", h: "Dienste, die wir nutzen", p: ["Supabase betreibt unsere Datenbank, Vercel hostet die Website. Öffnest du einen Shop, gilt dessen eigene Datenschutzerklärung. Partnernetzwerke können erfassen, dass du von Kortio kommst."] },
        { id: "rechte", h: "Deine Rechte", p: ["Du kannst fragen, welche Daten wir über dich haben, und sie berichtigen oder löschen lassen. Schreib an info@kortio.app. Du kannst dich auch bei der Datenschutzbehörde deines Landes beschweren.", "Diese Seite gilt für die Website. Die Erklärung für die App gibt es auf Niederländisch."] },
      ],
    },
  },
  fr: {
    country: { NL: "les Pays-Bas", BE: "la Belgique", DE: "l'Allemagne", AT: "l'Autriche", FR: "la France", ES: "l'Espagne", IE: "l'Irlande", GB: "le Royaume-Uni", US: "les États-Unis" },
    and: "et",
    when: [(d) => `le ${d}`, (n, d) => `les ${n} et ${d}`, (a, b) => `entre le ${a} et le ${b}`],
    categoryNames: { Mode: "Mode", Beauty: "Beauté", Sport: "Sport", Wonen: "Maison", Elektronica: "High-tech", "Eten & drinken": "Alimentation", Sportsupplementen: "Nutrition sportive", Kinderen: "Enfants", Reizen: "Voyages" },
    home: {
      title: (n, y) => `Codes promo ${y} : ${n} boutiques testées | Kortio`,
      description: (n) => `Codes promo pour ${n} boutiques en ligne, testés dans un vrai panier pour la France. Date du test et économie affichées. Gratuit, sans compte.`,
      h1: ["Des codes promo", "testés pour vous."],
      copy: "Nous essayons chaque code dans un vrai panier et notons ce qu'il fait gagner. Touchez un code : il est copié et la boutique s'ouvre.",
      listTitle: "Trouvez votre marque et votre code promo",
      count: (n) => `${n} ${n === 1 ? "marque trouvée" : "marques trouvées"}`,
      filter: "Filtrer par catégorie",
      empty: "Nous n'avons pas encore cette marque.",
      emptyCopy: "Essayez un autre nom ou parcourez toutes les marques.",
      showAll: "Voir toutes les marques",
      errorTitle: "Connexion impossible pour le moment.",
      errorCopy: "Les marques n'ont pas pu être chargées. Merci de réessayer.",
      retry: "Réessayer",
      note: "Un code peut avoir une date de fin, un minimum d'achat ou d'autres conditions. Vérifiez-les toujours sur la boutique.",
      noteLink: "Voir comment utiliser un code promo.",
      whyTitle: "Comment nous choisissons ces codes",
      why: [
        "Kortio vient des Pays-Bas : vous trouverez donc ici beaucoup de marques néerlandaises et européennes. Une boutique figure dans cette liste seulement si elle existe en français ou en anglais et si son code a vraiment donné une réduction dans un panier avec la France comme pays.",
        "Chaque page de marque indique la date du test et le prix du panier avant et après. Une boutique peut modifier son code à tout moment : vérifiez le total avant de payer.",
      ],
      byCategory: "Codes promo par catégorie",
      faqTitle: "Questions fréquentes",
      faq: [
        { q: "Kortio est-il gratuit\u00a0?", a: "Oui. Vous ne payez rien et vous n'avez pas besoin de compte. Pour certaines boutiques, nous touchons une commission si vous commandez via notre lien ; votre prix reste le même." },
        { q: "Ces codes fonctionnent-ils en France\u00a0?", a: "Les codes de cette page ont donné une réduction dans un panier avec la France comme pays. La page de la marque précise aussi si le code a fonctionné pour la Belgique." },
        { q: "Code promo, code de réduction, bon de réduction : quelle différence\u00a0?", a: "Aucune en pratique. Les boutiques utilisent plusieurs noms, mais vous saisissez le code dans la même case, dans le panier ou au moment de payer." },
      ],
    },
    brand: {
      titleHead: (n, p) => `Code promo ${n} ${p}`,
      h1: (n) => `Code promo ${n}`,
      link: (n) => `Code promo ${n}`,
      description: (n, o, t) => `Code promo ${n}${o ? ` : ${o}` : ""}${t ? `, testé par nos soins (${t.before} ramenés à ${t.after})` : ""}.`,
      descriptionTail: ["Touchez le code : il est copié et la boutique s'ouvre.", "Gratuit, sans compte."],
      lead: (o, n, t) => `${o || "Réduction"} chez ${n}.${t ? ` Testé par nos soins : un panier de ${t.before} est passé à ${t.after}.` : ""}`,
      factTested: (d) => `Testé le ${d}`,
      factCountry: () => "Valable en France",
      testTitle: (n) => `Le code promo ${n} fonctionne-t-il\u00a0?`,
      yes: ["Oui.", "Oui, lors de notre dernier test."],
      testCopy: (n, c, o, t) => `Le code promo ${c} a donné ${o || "une réduction"} chez ${n} lors de notre test : avec la France comme pays, un panier de ${t.before} est passé à ${t.after}.`,
      testRows: ["Sans le code", "Avec le code", "Économie"],
      testedRow: ["Testé", (d) => `Le ${d}, par Kortio.`],
      countryRow: ["Pays", (l) => `${l}. Nous n'avons pas confirmé d'autres pays.`],
      countryLabel: { FR: "France", BE: "Belgique" },
      noRow: ["Sans réduction", (l) => `${l}. Nous y avons aussi essayé le code.`],
      refused: (n) => (n === 1 ? "Nous avons aussi essayé ce code dans la boutique néerlandaise, sans obtenir de réduction :" : "Nous avons aussi essayé ces codes dans la boutique néerlandaise, sans obtenir de réduction :"),
      testMore: ["tests", "Comment nous testons les codes promo"],
      aboutTitle: (n) => (/^(?:[aeiouàâéèêëîïôöûü]|y(?![aeiou]))/i.test(n) ? `À propos d'${n}` : `À propos de ${n}`),
      howTitle: (n) => `Comment utiliser le code ${n}`,
      how: (n) => [`Touchez le code ci-dessus. Il est copié et la boutique ${n} s'ouvre dans un nouvel onglet.`, "Ajoutez vos articles au panier.", "Collez le code dans la case prévue et vérifiez que le total baisse avant de payer."],
      howMore: "Le code est refusé\u00a0?",
      howMoreLink: "Voici ce que vous pouvez faire",
      related: "Autres codes promo",
      goneTitle: "Pas de code actif pour cette marque",
      goneCopy: "Le code a expiré ou ne passe plus notre test.",
      goneLink: "Voir tous les codes promo du moment",
    },
    category: {
      count: (n) => `${n} boutiques avec un code promo`,
      title: (t, y, n) => `${t} ${y} : ${n} boutiques | Kortio`,
      description: (n, t, e) => `${n} codes promo ${t}, dont ${e}. Testés dans un panier avec la France comme pays. Gratuit, sans compte.`,
      tipTitle: "Ce qu'il faut vérifier",
      allTitle: "Tous les codes en un coup d'œil",
      allCopy: (when) => `Ce que chaque code a donné dans notre panier test, ${when}.`,
      tableHead: ["Boutique", "Réduction", "Dans notre panier"],
      became: (x, y) => `${y} au lieu de ${x}`,
      faqTitle: "Questions fréquentes",
      items: {
        Mode: {
          label: "Mode", heading: "Codes promo mode", titleTerm: "Codes promo mode",
          intro: "Des codes promo pour vêtements, chaussures, sous-vêtements et bijoux, chez des marques néerlandaises, européennes et américaines. Chaque boutique propose la France comme pays.",
          tip: "Les boutiques de mode excluent souvent les articles soldés, et les codes de bienvenue ne valent en général que pour la première commande. Pour une boutique à l'étranger, regardez aussi les frais de livraison et de retour : ils peuvent annuler une petite réduction.",
          faq: [
            { q: "Un code promo mode marche-t-il sur les soldes\u00a0?", a: "Cela dépend de la boutique. Beaucoup excluent les articles déjà remisés. Saisissez le code et regardez le total du panier." },
            { q: "Peut-on cumuler deux codes promo\u00a0?", a: "En général non. La plupart des boutiques acceptent un seul code par commande. Choisissez celui qui réduit le plus votre panier." },
          ],
        },
      },
    },
    guide: {
      title: "Utiliser un code promo : le guide simple | Kortio",
      description: "Où saisir un code promo et que faire s'il ne marche pas\u00a0? Un guide court, avec les conditions les plus fréquentes.",
      label: "Du code à la réduction", crumb: "Utiliser un code promo",
      h1: ["Utiliser un code promo.", "Mode d'emploi."],
      intro: "Un code promo se saisit sur la boutique, juste avant de payer. Voici comment faire et ce qu'il faut vérifier.",
      sections: [
        { id: "etapes", h: "Quatre étapes pour votre réduction", ol: ["Cherchez votre marque sur Kortio et touchez le code. Il est copié et la boutique s'ouvre.", "Ajoutez vos articles au panier.", "Repérez la case « code promo », « code de réduction », « bon de réduction » ou « coupon ». Elle se trouve dans le panier ou près du paiement ; il faut parfois la déplier.", "Collez le code, validez et vérifiez le nouveau total. Payez seulement quand la réduction est bien comptée."] },
        { id: "conditions", h: "Les conditions les plus courantes", ul: ["Un minimum d'achat, souvent hors frais de livraison.", "Première commande uniquement : les codes de bienvenue visent les nouveaux clients.", "Des articles exclus : soldes, cartes cadeaux ou certaines marques.", "Le pays : certaines boutiques ont un site et des codes différents pour chaque pays.", "Un seul code par commande : le cumul est rarement possible."] },
        { id: "ne-marche-pas", h: "Que faire si le code ne marche pas\u00a0?", p: ["Vérifiez que vous avez collé le code entier, sans espace avant ou après. Regardez ensuite le minimum d'achat, les articles du panier et le pays de livraison.", "Retirez les autres offres et réessayez. Toujours rien ? Écrivez-nous à info@kortio.app et nous testerons le code à nouveau."] },
        { id: "termes", h: "Code promo ou carte cadeau\u00a0?", p: ["Un code promo baisse le prix. Une carte cadeau est une somme que vous dépensez. C'est pourquoi vous pouvez souvent utiliser les deux ensemble."] },
      ],
      cta: "Trouver un code promo",
    },
    about: {
      title: "À propos de Kortio : nos tests de codes promo",
      description: "Kortio est un site néerlandais de codes promo gratuits. D'où viennent les codes, comment nous les testons et comment Kortio gagne de l'argent.",
      label: "Qui sommes-nous", crumb: "À propos de Kortio",
      h1: ["À propos de Kortio.", "La réduction sans chercher."],
      intro: "Kortio est un site et une application des Pays-Bas qui rassemblent des codes promo de boutiques en ligne. C'est gratuit et sans compte.",
      sections: [
        { id: "sources", h: "D'où viennent les codes", p: ["Nous recueillons des codes auprès des marques, via des programmes d'affiliation et dans des sources publiques : newsletters, réseaux sociaux et sites des boutiques."] },
        { id: "tests", h: "Comment nous testons", p: ["Pour les pages en français, nous mettons un article au panier, choisissons la France comme pays dans la boutique et comparons le total avec et sans le code. Nous essayons aussi un code inventé, qui doit être refusé ; sinon le test ne prouve rien. Nous ne passons jamais la commande : vérifiez donc les options de livraison dans la boutique.", "La page de la marque affiche la date, le pays et les montants. Sans test affiché, nous n'avons pas encore vérifié le code actuel pour la France."] },
        { id: "revenus", h: "Comment Kortio gagne de l'argent", p: ["Certains liens vers les boutiques sont des liens d'affiliation. Si vous commandez par ce biais, la boutique peut nous verser une commission. Vous payez le même prix."] },
        { id: "qui", h: "Qui est derrière Kortio", p: ["Kortio est un produit de Bartio, l'entreprise individuelle de Bart van Gemert aux Pays-Bas, inscrite à la chambre de commerce néerlandaise (KvK) sous le numéro 42025522. Une question, ou un code qui ne marche pas ? Écrivez à info@kortio.app."] },
      ],
      cta: "Voir tous les codes promo",
    },
    privacy: {
      title: "Confidentialité | Kortio",
      description: "Les données traitées par le site Kortio, pourquoi, et comment nous contacter.",
      label: "Bon à savoir", crumb: "Confidentialité",
      h1: ["Vos données.", "En clair."],
      intro: "Cette page explique quelles données le site Kortio utilise. Kortio est un produit de Bartio (Bart van Gemert), Vezelstraat 20, 5411 AP Zeeland, Pays-Bas, KvK 42025522. Bartio est responsable du traitement de vos données.",
      sections: [
        { id: "donnees", h: "Ce que nous traitons", p: ["Nous comptons les pages vues et les codes affichés ou copiés ainsi que les boutiques ouvertes, avec le site d'origine et le type d'appareil (mobile ou ordinateur). Nous n'utilisons pas de cookies et n'enregistrons pas d'adresse IP. Nous utilisons un identifiant aléatoire qui disparaît à la fermeture de l'onglet.", "Si vous nous écrivez, nous utilisons votre adresse e-mail et votre message pour vous répondre."] },
        { id: "pourquoi", h: "Pourquoi", p: ["Ces chiffres nous montrent quels codes sont utiles et lesquels ne marchent plus. Nous ne vendons ni ne louons vos données."] },
        { id: "services", h: "Les services que nous utilisons", p: ["Supabase gère notre base de données et Vercel héberge le site. Quand vous ouvrez une boutique, sa propre politique de confidentialité s'applique. Les réseaux d'affiliation peuvent enregistrer que vous venez de Kortio."] },
        { id: "droits", h: "Vos droits", p: ["Vous pouvez demander quelles données nous avons sur vous, les faire corriger ou supprimer. Écrivez à info@kortio.app. Vous pouvez aussi déposer une plainte auprès de l'autorité de protection des données de votre pays.", "Cette page concerne le site. La politique de l'application est disponible en néerlandais."] },
      ],
    },
  },
  es: {
    country: { NL: "los Países Bajos", BE: "Bélgica", DE: "Alemania", AT: "Austria", FR: "Francia", ES: "España", IE: "Irlanda", GB: "el Reino Unido", US: "Estados Unidos" },
    and: "y",
    when: [(d) => `el ${d}`, (n, d) => `los días ${n} y ${d}`, (a, b) => `entre el ${a} y el ${b}`],
    categoryNames: { Mode: "Moda", Beauty: "Belleza", Sport: "Deporte", Wonen: "Hogar", Elektronica: "Electrónica", "Eten & drinken": "Comida y bebida", Sportsupplementen: "Nutrición deportiva", Kinderen: "Niños", Reizen: "Viajes" },
    home: {
      title: (n, y) => `Códigos descuento ${y}: ${n} tiendas probadas | Kortio`,
      description: (n) => `Códigos descuento de ${n} tiendas online, probados en una cesta real para España. Con fecha de la prueba y ahorro. Gratis y sin cuenta.`,
      h1: ["Códigos descuento:", "los probamos antes que tú."],
      copy: "Probamos cada código en una cesta real y apuntamos cuánto ahorra. Toca un código: lo copiamos y se abre la tienda.",
      listTitle: "Encuentra tu marca y tu código descuento",
      count: (n) => `${n} ${n === 1 ? "marca encontrada" : "marcas encontradas"}`,
      filter: "Filtrar por categoría",
      empty: "Todavía no tenemos esa marca.",
      emptyCopy: "Prueba con otro nombre o mira todas las marcas.",
      showAll: "Ver todas las marcas",
      errorTitle: "Ahora mismo no hay conexión.",
      errorCopy: "No se han podido cargar las marcas. Inténtalo de nuevo.",
      retry: "Reintentar",
      note: "Un código puede tener fecha límite, un pedido mínimo u otras condiciones. Compruébalas siempre en la tienda.",
      noteLink: "Mira cómo usar un código descuento.",
      whyTitle: "Cómo elegimos estos códigos",
      why: [
        "Kortio nació en los Países Bajos, así que aquí verás muchas marcas neerlandesas y de otros países europeos. Una tienda solo entra en esta lista si tiene versión en español o en inglés y si su código dio un descuento real en una cesta con España como país.",
        "En la página de cada marca ves cuándo probamos el código y cuánto costaba la cesta antes y después. Las tiendas pueden cambiar un código en cualquier momento: revisa el total antes de pagar.",
      ],
      byCategory: "Códigos descuento por categoría",
      faqTitle: "Preguntas frecuentes",
      faq: [
        { q: "¿Kortio es gratis?", a: "Sí. No pagas nada y no necesitas cuenta. Con algunas tiendas recibimos una comisión si compras a través de nuestro enlace; tu precio es el mismo." },
        { q: "¿Funcionan estos códigos en España?", a: "Los códigos de esta página dieron un descuento en una cesta con España como país. En la página de cada marca verás también en qué otros países funcionó." },
        { q: "¿Es lo mismo un cupón que un código descuento?", a: "Sí. Las tiendas lo llaman código descuento, código promocional o cupón. Siempre lo escribes en la misma casilla, en la cesta o al pagar." },
      ],
    },
    brand: {
      titleHead: (n, p) => `Código descuento ${n} ${p}`,
      h1: (n) => `Código descuento ${n}`,
      link: (n) => `Código descuento ${n}`,
      description: (n, o, t) => `Código descuento ${n}${o ? `: ${o}` : ""}${t ? `, probado por nosotros (de ${t.before} a ${t.after})` : ""}.`,
      descriptionTail: ["Toca el código: lo copiamos y se abre la tienda.", "Gratis y sin cuenta."],
      lead: (o, n, t) => `${o || "Descuento"} en ${n}.${t ? ` Probado por nosotros: una cesta de ${t.before} bajó a ${t.after}.` : ""}`,
      factTested: (d) => `Probado el ${d}`,
      factCountry: (c) => `Funciona en ${c}`,
      testTitle: (n) => `¿Funciona el código descuento de ${n}?`,
      yes: ["Sí.", "En nuestra última prueba, sí."],
      testCopy: (n, c, o, t) => `El código ${c} dio ${/^[\d,]+\u00a0%/.test(o) ? "un " : ""}${o || "un descuento"} en ${n} en nuestra prueba: con ${t.country} como país, una cesta de ${t.before} bajó a ${t.after}.`,
      testRows: ["Sin código", "Con código", "Ahorras"],
      testedRow: ["Probado", (d) => `El ${d}, por Kortio.`],
      countryRow: ["Países", (l) => `${l}. No hemos confirmado otros países.`],
      countryLabel: { ES: "España" },
      noRow: ["Sin descuento", (l) => `${l}. También probamos el código allí.`],
      refused: (n) => (n === 1 ? "También probamos este código en la tienda neerlandesa, pero no dio descuento:" : "También probamos estos códigos en la tienda neerlandesa, pero no dieron descuento:"),
      testMore: ["pruebas", "Así probamos los códigos descuento"],
      aboutTitle: (n) => `Sobre ${n}`,
      howTitle: (n) => `Cómo usar el cupón de ${n}`,
      how: (n) => [`Toca el código de arriba. Lo copiamos y la tienda de ${n} se abre en una pestaña nueva.`, "Añade tus productos a la cesta.", "Pega el código en la casilla de descuento y comprueba que baja el total antes de pagar."],
      howMore: "¿No aceptan el código?",
      howMoreLink: "Mira qué puedes hacer",
      related: "Más códigos descuento",
      goneTitle: "Ahora no tenemos código para esta marca",
      goneCopy: "El código ha caducado o ya no pasa nuestra prueba.",
      goneLink: "Ver todos los códigos descuento",
    },
    category: {
      count: (n) => `${n} tiendas con código descuento`,
      title: (t, y, n) => `${t} ${y}: ${n} tiendas | Kortio`,
      description: (n, t, e) => `${n} códigos descuento de ${t}, como ${e}. Probados en una cesta con España como país. Gratis y sin cuenta.`,
      tipTitle: "En qué debes fijarte",
      allTitle: "Todos los códigos de un vistazo",
      allCopy: (when) => `Esto hizo cada código en nuestra cesta de prueba, ${when}.`,
      tableHead: ["Tienda", "Descuento", "En nuestra cesta"],
      became: (x, y) => `${y} en vez de ${x}`,
      faqTitle: "Preguntas frecuentes",
      items: {
        Mode: {
          label: "Moda", heading: "Códigos descuento de moda", titleTerm: "Códigos descuento moda",
          intro: "Códigos descuento para ropa, zapatos, ropa interior y joyas de marcas neerlandesas, europeas y estadounidenses. En todas las tiendas puedes elegir España como país.",
          tip: "Las tiendas de moda suelen excluir los artículos rebajados, y los códigos de bienvenida casi siempre valen solo para el primer pedido. Si la tienda está en otro país, mira también los gastos de envío y devolución: pueden comerse un descuento pequeño.",
          faq: [
            { q: "¿Valen los códigos de moda en rebajas?", a: "Depende de la tienda. Muchas excluyen los artículos ya rebajados. Introduce el código y mira el total de la cesta." },
            { q: "¿Puedo combinar dos códigos?", a: "Normalmente no. La mayoría de las tiendas acepta un código por pedido. Elige el que más te ahorre." },
          ],
        },
      },
    },
    guide: {
      title: "Cómo usar un código descuento paso a paso | Kortio",
      description: "¿Dónde se pone un código descuento y qué haces si no funciona? Una guía corta con las condiciones más habituales.",
      label: "Del código al descuento", crumb: "Cómo usar un código descuento",
      h1: ["Cómo usar", "un código descuento"],
      intro: "El código descuento se introduce en la tienda, justo antes de pagar. Aquí ves cómo se hace y qué debes comprobar.",
      sections: [
        { id: "pasos", h: "Tu descuento en cuatro pasos", ol: ["Busca tu marca en Kortio y toca el código. Lo copiamos y se abre la tienda.", "Añade los productos que quieras a la cesta.", "Busca la casilla «código descuento», «código promocional» o «cupón». Está en la cesta o junto al pago, y a veces hay que desplegarla.", "Pega el código, aplícalo y revisa el nuevo total. Paga solo cuando veas el descuento."] },
        { id: "condiciones", h: "Condiciones habituales", ul: ["Pedido mínimo: el código vale a partir de cierto importe, a menudo sin contar el envío.", "Solo primer pedido: los códigos de bienvenida son para clientes nuevos.", "Productos excluidos: rebajas, tarjetas regalo o ciertas marcas.", "País: algunas tiendas tienen una web y códigos distintos para cada país.", "Un código por pedido: casi nunca se pueden combinar."] },
        { id: "no-funciona", h: "¿Y si el código no funciona?", p: ["Comprueba que has pegado el código entero, sin espacios delante ni detrás. Mira después el pedido mínimo, los productos y el país de envío.", "Quita otras ofertas e inténtalo de nuevo. ¿Sigue sin funcionar? Escríbenos a info@kortio.app y volveremos a probarlo."] },
        { id: "nombres", h: "¿Código descuento o tarjeta regalo?", p: ["Un código descuento baja el precio. Una tarjeta regalo es saldo con el que pagas. Por eso muchas veces puedes usar las dos cosas a la vez."] },
      ],
      cta: "Buscar un código descuento",
    },
    about: {
      title: "Sobre Kortio: así probamos los códigos | Kortio",
      description: "Kortio es una web neerlandesa con códigos descuento gratis. De dónde salen los códigos, cómo los probamos y cómo gana dinero Kortio.",
      label: "Quiénes somos", crumb: "Sobre Kortio",
      h1: ["Sobre Kortio.", "Descuentos sin complicaciones."],
      intro: "Kortio es una web y una app de los Países Bajos con códigos descuento de tiendas online. Es gratis y no necesitas cuenta.",
      sections: [
        { id: "fuentes", h: "De dónde salen los códigos", p: ["Reunimos códigos de las propias marcas, de programas de afiliación y de fuentes públicas como boletines, redes sociales y las webs de las tiendas."] },
        { id: "pruebas", h: "Cómo los probamos", p: ["Para las páginas en español ponemos un producto en la cesta, elegimos España como país en la tienda y comparamos el total con y sin código. También probamos un código inventado, que debe ser rechazado; si no, la prueba no sirve. Nunca hacemos el pedido, así que mira en la tienda las opciones de envío.", "La página de la marca muestra la fecha, el país y los importes. Si no aparece ninguna prueba, todavía no hemos comprobado el código actual para España."] },
        { id: "ingresos", h: "Cómo gana dinero Kortio", p: ["Algunos enlaces a tiendas son enlaces de afiliado. Si compras a través de ellos, la tienda puede pagarnos una comisión. Tú pagas el mismo precio."] },
        { id: "quien", h: "Quién está detrás", p: ["Kortio es un producto de Bartio, la empresa individual de Bart van Gemert en los Países Bajos, inscrita en la Cámara de Comercio neerlandesa (KvK) con el número 42025522. ¿Preguntas, o un código que no funciona? Escribe a info@kortio.app."] },
      ],
      cta: "Ver todos los códigos",
    },
    privacy: {
      title: "Privacidad | Kortio",
      description: "Qué datos trata la web de Kortio, para qué y cómo contactar con nosotros.",
      label: "Información útil", crumb: "Privacidad",
      h1: ["Tu privacidad.", "Explicada con claridad."],
      intro: "Aquí explicamos qué datos usa la web de Kortio. Kortio es un producto de Bartio (Bart van Gemert), Vezelstraat 20, 5411 AP Zeeland, Países Bajos, KvK 42025522. Bartio es responsable del tratamiento de tus datos.",
      sections: [
        { id: "datos", h: "Qué tratamos", p: ["Contamos qué páginas se ven y si se muestra o copia un código o se abre una tienda, junto con la web de procedencia y el tipo de dispositivo (móvil u ordenador). No usamos cookies ni guardamos direcciones IP. Usamos un identificador aleatorio que desaparece al cerrar la pestaña.", "Si nos escribes, usamos tu correo y tu mensaje para responderte."] },
        { id: "motivo", h: "Para qué", p: ["Con estas cifras vemos qué códigos son útiles y cuáles han dejado de funcionar. No vendemos ni alquilamos tus datos."] },
        { id: "servicios", h: "Servicios que usamos", p: ["Supabase gestiona nuestra base de datos y Vercel aloja la web. Cuando abres una tienda, se aplica su propia política de privacidad. Las redes de afiliación pueden registrar que vienes de Kortio."] },
        { id: "derechos", h: "Tus derechos", p: ["Puedes preguntarnos qué datos tenemos sobre ti y pedir que los corrijamos o borremos. Escribe a info@kortio.app. También puedes reclamar ante la autoridad de protección de datos de tu país.", "Esta página trata sobre la web. La política de la app está disponible en neerlandés."] },
      ],
    },
  },
};
