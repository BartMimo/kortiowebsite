// Teksten van de onderdelen die elke pagina deelt: menu, voettekst, bon en downloadblok.
import type { OfferKind } from "../brand-seo.ts";
import type { Locale } from "./locales.ts";

type Kinds = Record<OfferKind, string>;
export type Chrome = {
  skip: string;
  homeAria: string;
  mainNav: string;
  mobileNav: string;
  searchLabel: string;
  searchPlaceholder: string;
  openMenu: string;
  closeMenu: string;
  language: string;
  allBrands: string;
  breadcrumb: string; // label van het kruimelpad, voor schermlezers
  loading: string;
  loadError: { text: string; retry: string };
  footerTagline: [string, string];
  disclosure: string;
  categories: string;
  discover: string;
  goodToKnow: string;
  guide: string;
  about: string;
  privacy: string;
  contact: string;
  rights: string;
  signature: string;
  app: Record<
    | "title1"
    | "title2"
    | "copy"
    | "captionBoth"
    | "captionAndroid"
    | "iosSmall"
    | "androidSmall"
    | "iosAria"
    | "androidAria"
    | "promoLead"
    | "promo",
    string
  >;
  card: {
    noOffer: string;
    featured: string;
    until: (date: string) => string;
    showShort: Kinds;
    show: Kinds;
    showAndOpen: (kind: OfferKind, shop: string | null) => string;
    coverAria: (kind: OfferKind, name: string) => string;
    copyAria: (code: string, name: string) => string;
    copiedAria: (name: string) => string;
    newsletter: string;
    student: string; // met UNiDAYS; loopt het via een andere dienst, dan vult de bon die naam in
    link: string;
    noCode: string;
    explainer: Kinds;
    hint: Kinds;
    toShop: string;
    toOffer: string;
    toShopAria: (name: string) => string;
    copied: string;
    tapToCopy: string;
    worked: Kinds;
    yes: string;
    no: string;
    thanksWorks: string;
    thanksFails: string;
    copyFailed: string;
  };
};
const same = (code: string, other: string, link = other): Kinds => ({ code, newsletter: other, student: other, link });

export const chrome: Record<Locale, Chrome> = {
  nl: {
    skip: "Ga naar de inhoud",
    homeAria: "Kortio — naar de startpagina",
    mainNav: "Hoofdnavigatie",
    mobileNav: "Mobiele hoofdnavigatie",
    searchLabel: "Zoek een merk",
    searchPlaceholder: "Zoek een merk",
    openMenu: "Menu openen",
    closeMenu: "Menu sluiten",
    language: "Taal",
    allBrands: "Alle merken",
    breadcrumb: "Kruimelpad",
    loading: "Een momentje…",
    loadError: { text: "Deze pagina laadt nu niet.", retry: "Opnieuw proberen" },
    footerTagline: [
      "Een beetje slimmer shoppen.",
      "Vind, bewaar en gebruik kortingscodes van je favoriete merken.",
    ],
    disclosure:
      "Kortio ontvangt mogelijk een vergoeding als je via onze link bij een webshop bestelt. Dat kost jou niets extra.",
    categories: "Categorieën",
    discover: "Ontdekken",
    goodToKnow: "Goed om te weten",
    guide: "Kortingscode gebruiken",
    about: "Over Kortio",
    privacy: "Privacybeleid",
    contact: "Contact",
    rights: "Alle rechten voorbehouden.",
    signature: "Gemaakt voor een fijn voordeel.",
    app: {
      title1: "Je volgende korting.",
      title2: "Binnen handbereik.",
      copy: "Download Kortio en vind je favoriete merken met voordeel.",
      captionBoth: "Gratis voor iPhone en Android",
      captionAndroid: "Gratis voor Android",
      iosSmall: "Download in de",
      androidSmall: "Ontdek het op",
      iosAria: "Download Kortio in de App Store",
      androidAria: "Download Kortio op Google Play",
      promoLead: "Nooit meer zoeken?",
      promo: "Download de gratis Kortio-app",
    },
    card: {
      noOffer: "Bekijk het aanbod bij dit merk.",
      featured: "Uitgelicht",
      until: (d) => `Geldig t/m ${d}`,
      showShort: same("Toon code", "Toon korting", "Toon aanbod"),
      show: same("Toon de code", "Toon de korting", "Toon het aanbod"),
      showAndOpen: (k, shop) =>
        `Toon ${k === "code" ? "code" : k === "link" ? "aanbod" : "korting"} en open ${shop ?? "de webshop"}`,
      coverAria: (k, n) => `Toon ${k === "code" ? "kortingscode" : k === "link" ? "aanbod" : "korting"} voor ${n}`,
      copyAria: (c, n) => `Kopieer kortingscode ${c} voor ${n}`,
      copiedAria: (n) => `Code voor ${n} gekopieerd; kopieer opnieuw`,
      newsletter: "Schrijf je in bij de nieuwsbrief",
      student: "Via UNiDAYS",
      link: "Je hebt geen code nodig",
      noCode: "Voor dit aanbod is geen code beschikbaar.",
      explainer: {
        code: "De code wordt gekopieerd. De webshop opent in een nieuw tabblad.",
        newsletter: "Je krijgt de korting na inschrijving. De webshop opent in een nieuw tabblad.",
        student: "Alleen voor studenten. De webshop opent in een nieuw tabblad.",
        link: "Je hebt geen code nodig. De uitnodigingslink opent in een nieuw tabblad.",
      },
      hint: {
        code: "Plak de code bij het afrekenen in de webshop.",
        newsletter: "Schrijf je in op de site van de webshop. Je krijgt de korting per mail.",
        student: "Bevestig via UNiDAYS dat je student bent. Je krijgt dan een persoonlijke code.",
        link: "Open de uitnodigingslink en log in om te zien of je het aanbod krijgt.",
      },
      toShop: "Naar de webshop",
      toOffer: "Naar het aanbod",
      toShopAria: (n) => `Open de webshop van ${n} in een nieuw tabblad`,
      copied: "Code gekopieerd",
      tapToCopy: "Tik om te kopiëren",
      worked: same("Werkte de code?", "Kreeg je de korting?", "Kreeg je het aanbod?"),
      yes: "Ja",
      no: "Nee",
      thanksWorks: "Fijn, bedankt voor het melden.",
      thanksFails: "Bedankt voor het melden. We kijken het na.",
      copyFailed: "Kopiëren lukt niet. Selecteer de code hierboven en kopieer deze handmatig.",
    },
  },
  en: {
    skip: "Skip to content",
    homeAria: "Kortio, go to the home page",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    searchLabel: "Search for a brand",
    searchPlaceholder: "Search brands",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    allBrands: "All brands",
    breadcrumb: "Breadcrumb",
    loading: "One moment…",
    loadError: { text: "This page won't load right now.", retry: "Try again" },
    footerTagline: ["Shop a little smarter.", "Discount codes, tested in a real shopping basket."],
    disclosure:
      "Kortio may earn a commission when you order through our links. It never costs you anything extra.",
    categories: "Categories",
    discover: "Explore",
    goodToKnow: "Good to know",
    guide: "How to use a discount code",
    about: "About Kortio",
    privacy: "Privacy",
    contact: "Contact",
    rights: "All rights reserved.",
    signature: "Made for people who like a good deal.",
    app: {
      title1: "Your next discount.",
      title2: "Always in your pocket.",
      copy: "Get the Kortio app and save your favourite brands and your own codes.",
      captionBoth: "Free for iPhone and Android in the UK and Ireland",
      captionAndroid: "Free for Android in the UK and Ireland",
      iosSmall: "Download on the",
      androidSmall: "Get it on",
      iosAria: "Download Kortio on the App Store",
      androidAria: "Get Kortio on Google Play",
      promoLead: "Want your codes at hand?",
      promo: "Get the free Kortio app",
    },
    card: {
      noOffer: "See the current offer in the shop.",
      featured: "Featured",
      until: (d) => `Valid until ${d}`,
      showShort: same("Show code", "Show offer"),
      show: same("Show the code", "Show the offer"),
      showAndOpen: (k, shop) => `Show ${k === "code" ? "code" : "offer"} and open ${shop ?? "the shop"}`,
      coverAria: (k, n) => `Show ${k === "code" ? "discount code" : "offer"} for ${n}`,
      copyAria: (c, n) => `Copy discount code ${c} for ${n}`,
      copiedAria: (n) => `Code for ${n} copied; copy again`,
      newsletter: "Sign up for the newsletter",
      student: "Through UNiDAYS",
      link: "You don't need a code",
      noCode: "There is no code for this offer.",
      explainer: {
        code: "We copy the code for you. The shop opens in a new tab.",
        newsletter: "You get the discount after signing up. The shop opens in a new tab.",
        student: "For students only. The shop opens in a new tab.",
        link: "You don't need a code. The invitation link opens in a new tab.",
      },
      hint: {
        code: "Paste the code at the checkout.",
        newsletter: "Sign up on the shop's website. The discount arrives by email.",
        student: "Sign in to UNiDAYS to get your personal code.",
        link: "Open the invitation link and sign in to see if you get the offer.",
      },
      toShop: "Go to the shop",
      toOffer: "Go to the offer",
      toShopAria: (n) => `Open the ${n} shop in a new tab`,
      copied: "Code copied",
      tapToCopy: "Tap to copy",
      worked: same("Did the code work?", "Did you get the discount?"),
      yes: "Yes",
      no: "No",
      thanksWorks: "Great, thanks for letting us know.",
      thanksFails: "Thanks for letting us know. We'll look into it.",
      copyFailed: "Copying didn't work. Select the code above and copy it yourself.",
    },
  },
  de: {
    skip: "Zum Inhalt springen",
    homeAria: "Kortio, zur Startseite",
    mainNav: "Hauptnavigation",
    mobileNav: "Mobile Navigation",
    searchLabel: "Marke suchen",
    searchPlaceholder: "Marke suchen",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    language: "Sprache",
    allBrands: "Alle Marken",
    breadcrumb: "Brotkrümelnavigation",
    loading: "Einen Moment…",
    loadError: { text: "Diese Seite lädt gerade nicht.", retry: "Erneut versuchen" },
    footerTagline: ["Ein bisschen cleverer shoppen.", "Gutscheincodes, im echten Warenkorb getestet."],
    disclosure:
      "Unsere Shoplinks sind teilweise Werbelinks: Bestellst du darüber, erhält Kortio eventuell eine Provision. Für dich ändert sich der Preis nicht.",
    categories: "Kategorien",
    discover: "Entdecken",
    goodToKnow: "Gut zu wissen",
    guide: "Gutscheincode einlösen",
    about: "Über Kortio",
    privacy: "Datenschutz",
    contact: "Kontakt",
    rights: "Alle Rechte vorbehalten.",
    signature: "Für alle, die gern sparen.",
    app: {
      title1: "Dein nächster Rabatt.",
      title2: "Immer griffbereit.",
      copy: "Hol dir die Kortio-App und speichere deine Lieblingsmarken und eigene Codes.",
      captionBoth: "Kostenlos für iPhone und Android in Deutschland und Österreich",
      captionAndroid: "Kostenlos für Android in Deutschland und Österreich",
      iosSmall: "Laden im",
      androidSmall: "Jetzt bei",
      iosAria: "Kortio im App Store laden",
      androidAria: "Kortio bei Google Play laden",
      promoLead: "Codes immer dabei?",
      promo: "Hol dir die kostenlose Kortio-App",
    },
    card: {
      noOffer: "Aktuelles Angebot im Shop ansehen.",
      featured: "Empfohlen",
      until: (d) => `Gültig bis ${d}`,
      showShort: same("Code anzeigen", "Rabatt anzeigen"),
      show: same("Code anzeigen", "Rabatt anzeigen"),
      showAndOpen: (k, shop) => `${k === "code" ? "Code" : "Rabatt"} zeigen & ${shop ?? "Shop"} öffnen`,
      coverAria: (k, n) => `${k === "code" ? "Gutscheincode" : "Rabatt"} für ${n} anzeigen`,
      copyAria: (c, n) => `Gutscheincode ${c} für ${n} kopieren`,
      copiedAria: (n) => `Code für ${n} kopiert; erneut kopieren`,
      newsletter: "Zum Newsletter anmelden",
      student: "Über UNiDAYS",
      link: "Du brauchst keinen Code",
      noCode: "Für dieses Angebot gibt es keinen Code.",
      explainer: {
        code: "Der Code wird kopiert. Der Shop öffnet sich in einem neuen Tab.",
        newsletter: "Den Rabatt gibt es nach der Anmeldung. Der Shop öffnet sich in einem neuen Tab.",
        student: "Nur für Studierende. Der Shop öffnet sich in einem neuen Tab.",
        link: "Du brauchst keinen Code. Der Einladungslink öffnet sich in einem neuen Tab.",
      },
      hint: {
        code: "Füge den Code an der Kasse des Shops ein.",
        newsletter: "Melde dich auf der Website des Shops an. Der Rabatt kommt per E-Mail.",
        student: "Melde dich bei UNiDAYS an und hol dir dort deinen persönlichen Code.",
        link: "Öffne den Einladungslink und melde dich an, um zu sehen, ob du das Angebot bekommst.",
      },
      toShop: "Zum Shop",
      toOffer: "Zum Angebot",
      toShopAria: (n) => `Shop von ${n} in einem neuen Tab öffnen`,
      copied: "Code kopiert",
      tapToCopy: "Zum Kopieren tippen",
      worked: same("Hat der Code funktioniert?", "Hast du den Rabatt bekommen?"),
      yes: "Ja",
      no: "Nein",
      thanksWorks: "Super, danke für die Rückmeldung.",
      thanksFails: "Danke für die Rückmeldung. Wir prüfen das.",
      copyFailed: "Kopieren hat nicht geklappt. Markiere den Code oben und kopiere ihn von Hand.",
    },
  },
  fr: {
    skip: "Aller au contenu",
    homeAria: "Kortio, retour à l'accueil",
    mainNav: "Navigation principale",
    mobileNav: "Navigation mobile",
    searchLabel: "Rechercher une marque",
    searchPlaceholder: "Une marque\u00a0?",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    language: "Langue",
    allBrands: "Toutes les marques",
    breadcrumb: "Fil d'Ariane",
    loading: "Un instant…",
    loadError: { text: "Cette page ne se charge pas pour le moment.", retry: "Réessayer" },
    footerTagline: ["Acheter un peu plus malin.", "Des codes promo testés dans un vrai panier."],
    disclosure:
      "Kortio peut toucher une commission si vous commandez via nos liens. Vous ne payez rien de plus.",
    categories: "Catégories",
    discover: "Découvrir",
    goodToKnow: "Bon à savoir",
    guide: "Utiliser un code promo",
    about: "À propos de Kortio",
    privacy: "Confidentialité",
    contact: "Contact",
    rights: "Tous droits réservés.",
    signature: "Pour celles et ceux qui aiment les bonnes affaires.",
    app: {
      title1: "Votre prochaine réduction.",
      title2: "Toujours à portée de main.",
      copy: "Téléchargez l'application Kortio pour enregistrer vos marques préférées et vos propres codes.",
      captionBoth: "Gratuit sur iPhone et Android en France et en Belgique",
      captionAndroid: "Gratuit sur Android en France et en Belgique",
      iosSmall: "Télécharger dans l'",
      androidSmall: "Disponible sur",
      iosAria: "Télécharger Kortio dans l'App Store",
      androidAria: "Télécharger Kortio sur Google Play",
      promoLead: "Vos codes toujours avec vous\u00a0?",
      promo: "Téléchargez l'application Kortio gratuite",
    },
    card: {
      noOffer: "Voir l'offre du moment sur la boutique.",
      featured: "À la une",
      until: (d) => `Valable jusqu'au ${d}`,
      showShort: same("Voir le code", "Voir l'offre"),
      show: same("Voir le code", "Voir l'offre"),
      showAndOpen: (k, shop) => `Voir ${k === "code" ? "le code" : "l'offre"} et ouvrir ${shop ?? "la boutique"}`,
      coverAria: (k, n) => `Voir ${k === "code" ? "le code promo" : "l'offre"} ${n}`,
      copyAria: (c, n) => `Copier le code promo ${c} pour ${n}`,
      copiedAria: (n) => `Code ${n} copié ; copier à nouveau`,
      newsletter: "Inscrivez-vous à la newsletter",
      student: "Via UNiDAYS",
      link: "Aucun code nécessaire",
      noCode: "Il n'y a pas de code pour cette offre.",
      explainer: {
        code: "Le code est copié. La boutique s'ouvre dans un nouvel onglet.",
        newsletter: "La réduction arrive après l'inscription. La boutique s'ouvre dans un nouvel onglet.",
        student: "Réservé aux étudiants. La boutique s'ouvre dans un nouvel onglet.",
        link: "Aucun code nécessaire. Le lien d'invitation s'ouvre dans un nouvel onglet.",
      },
      hint: {
        code: "Collez le code au moment de payer.",
        newsletter: "Inscrivez-vous sur le site de la boutique. La réduction arrive par e-mail.",
        student: "Connectez-vous à UNiDAYS pour obtenir votre code personnel.",
        link: "Ouvrez le lien d'invitation et connectez-vous pour voir si vous avez droit à l'offre.",
      },
      toShop: "Voir la boutique",
      toOffer: "Voir l'offre",
      toShopAria: (n) => `Ouvrir la boutique ${n} dans un nouvel onglet`,
      copied: "Code copié",
      tapToCopy: "Toucher pour copier",
      worked: same("Le code a-t-il fonctionné\u00a0?", "Avez-vous obtenu la réduction\u00a0?"),
      yes: "Oui",
      no: "Non",
      thanksWorks: "Parfait, merci pour votre retour.",
      thanksFails: "Merci pour votre retour. Nous allons vérifier.",
      copyFailed: "La copie a échoué. Sélectionnez le code ci-dessus et copiez-le à la main.",
    },
  },
  es: {
    skip: "Ir al contenido",
    homeAria: "Kortio, ir a la página de inicio",
    mainNav: "Navegación principal",
    mobileNav: "Navegación móvil",
    searchLabel: "Buscar una marca",
    searchPlaceholder: "Buscar marca",
    openMenu: "Abrir el menú",
    closeMenu: "Cerrar el menú",
    language: "Idioma",
    allBrands: "Todas las marcas",
    breadcrumb: "Ruta de navegación",
    loading: "Un momento…",
    loadError: { text: "Esta página no carga ahora mismo.", retry: "Reintentar" },
    footerTagline: ["Compra con un poco más de cabeza.", "Códigos descuento probados en una cesta real."],
    disclosure:
      "Kortio puede recibir una comisión si compras a través de nuestros enlaces. A ti no te cuesta nada más.",
    categories: "Categorías",
    discover: "Descubrir",
    goodToKnow: "Información útil",
    guide: "Cómo usar un código descuento",
    about: "Sobre Kortio",
    privacy: "Privacidad",
    contact: "Contacto",
    rights: "Todos los derechos reservados.",
    signature: "Para quienes disfrutan ahorrando.",
    app: {
      title1: "Tu próximo descuento.",
      title2: "Siempre a mano.",
      copy: "Descarga la app de Kortio y guarda tus marcas favoritas y tus propios códigos.",
      captionBoth: "Gratis para iPhone y Android en España",
      captionAndroid: "Gratis para Android en España",
      iosSmall: "Descárgala en el",
      androidSmall: "Disponible en",
      iosAria: "Descargar Kortio en el App Store",
      androidAria: "Descargar Kortio en Google Play",
      promoLead: "¿Tus códigos siempre a mano?",
      promo: "Descarga gratis la app de Kortio",
    },
    card: {
      noOffer: "Mira la oferta actual en la tienda.",
      featured: "Destacado",
      until: (d) => `Válido hasta el ${d}`,
      showShort: same("Ver código", "Ver oferta"),
      show: same("Ver el código", "Ver la oferta"),
      showAndOpen: (k, shop) => `Ver ${k === "code" ? "código" : "oferta"} y abrir ${shop ?? "la tienda"}`,
      coverAria: (k, n) => `Ver ${k === "code" ? "el código descuento" : "la oferta"} de ${n}`,
      copyAria: (c, n) => `Copiar el código descuento ${c} de ${n}`,
      copiedAria: (n) => `Código de ${n} copiado; copiar de nuevo`,
      newsletter: "Suscríbete al boletín",
      student: "Con UNiDAYS",
      link: "No necesitas código",
      noCode: "Esta oferta no tiene código.",
      explainer: {
        code: "Copiamos el código por ti. La tienda se abre en una pestaña nueva.",
        newsletter: "Recibes el descuento al suscribirte. La tienda se abre en una pestaña nueva.",
        student: "Solo para estudiantes. La tienda se abre en una pestaña nueva.",
        link: "No necesitas código. El enlace de invitación se abre en una pestaña nueva.",
      },
      hint: {
        code: "Pega el código al pagar.",
        newsletter: "Suscríbete en la web de la tienda. El descuento llega por correo.",
        student: "Entra en UNiDAYS para conseguir tu código personal.",
        link: "Abre el enlace de invitación e inicia sesión para ver si te dan la oferta.",
      },
      toShop: "Ir a la tienda",
      toOffer: "Ir a la oferta",
      toShopAria: (n) => `Abrir la tienda de ${n} en una pestaña nueva`,
      copied: "Código copiado",
      tapToCopy: "Toca para copiar",
      worked: same("¿Ha funcionado el código?", "¿Has conseguido el descuento?"),
      yes: "Sí",
      no: "No",
      thanksWorks: "Genial, gracias por avisarnos.",
      thanksFails: "Gracias por avisarnos. Lo revisaremos.",
      copyFailed: "No se ha podido copiar. Selecciona el código de arriba y cópialo a mano.",
    },
  },
};
