// Unieke feiten per merk voor de merkpagina's (/m/<slug>), zodat Google ze niet als sjabloon met
// alleen een andere naam ziet. Alles komt van de eigen site van het merk, met bron. Onzekere of
// tegenstrijdige feiten zijn weggelaten. Opnieuw nalopen rond mei 2027: verzendkosten en
// retourregels veranderen. Key = slug van de merknaam (zie lib/slug.ts).

export type Fact = { text: string; source: string };
export type BrandContent = {
  about?: string;
  shipping?: Fact;
  returns?: Fact;
  savings?: Fact[];
  checked: string; // datum waarop de bronnen bekeken zijn
};

const checked = "2026-11-27";

export const brandContent: Record<string, BrandContent> = {
  "colorful-standard": {
    about: "Colorful Standard is een Deens B Corp-merk met basiskleding in veel kleuren, gemaakt in Portugal van onder meer biologisch katoen en gerecyclede merinowol.",
    returns: {
      text: "Je kunt artikelen binnen 90 dagen na ontvangst retourneren via het retourportaal. Je kiest zelf een retourlabel of verstuurt het pakket zelf.",
      source: "https://colorfulstandard.com/policies/refund-policy",
    },
    checked: "2026-12-08",
  },
  skiny: {
    about: "Skiny is een Oostenrijks merk voor ondergoed, nachtkleding en loungewear voor dames en heren.",
    returns: {
      text: "Je kunt producten binnen 14 dagen na ontvangst terugsturen.",
      source: "https://skiny.com/policies/refund-policy",
    },
    checked: "2026-12-08",
  },
  "nae-vegan-shoes": {
    about: "NAE is een Portugees merk voor veganistische en duurzame schoenen en tassen.",
    returns: {
      text: "Binnen Europa is retourneren of ruilen 30 dagen lang gratis, met het retourlabel dat bij je bestelling zit. Sokken en verzorgingsproducten kun je niet retourneren.",
      source: "https://nae-vegan.com/policies/refund-policy",
    },
    checked: "2026-12-08",
  },
  "sophie-stone": {
    about: "Sophie Stone is een fair-fashionwinkel uit Utrecht met kleding, accessoires en beauty van meer dan 35 duurzame merken.",
    returns: {
      text: "Je kunt ongedragen artikelen binnen 14 dagen terugsturen; per post betaal je €3,95 mee aan de retourkosten. In de winkel in Utrecht retourneren of ruilen is gratis.",
      source: "https://sophiestone.nl/policies/refund-policy",
    },
    checked: "2026-12-08",
  },
  ninepine: {
    about: "Ninepine is een Zweeds merk uit Stockholm voor veelzijdige kleding voor sport en dagelijks gebruik.",
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst retourneren voor je geld terug. Binnen de EU kun je 30 dagen gratis ruilen voor een andere maat of ander model.",
      source: "https://ninepine.com/policies/refund-policy",
    },
    checked: "2026-12-08",
  },
  powercure: {
    about: "PowerCure Europe verkoopt apparaten voor roodlichttherapie voor thuisgebruik, met behandelprotocollen en uitleg over de werking.",
    returns: {
      text: "Je kunt de bestelling binnen 14 dagen na ontvangst herroepen. De kosten van de retourzending betaal je zelf.",
      source: "https://powercure.shop/policies/refund-policy",
    },
    shipping: {
      text: "Verzenden is gratis. Dat geldt voor de hele EU. Bestel je in Nederland op een werkdag voor 13:00, dan heb je je pakket binnen één werkdag.",
      source: "https://powercure.shop/pages/faq",
    },
    checked: "2027-01-02",
  },
  "hans-breuker-art": {
    about: "Hans Breuker maakt kleurrijke pop art op canvas en plexiglas, met thema's als champagne, dineren en muziek.",
    shipping: {
      text: "Verzenden is gratis binnen Europa. Art prints worden op bestelling gedrukt en binnen 5 werkdagen geleverd (plexiglas duurt langer).",
      source: "https://www.hansbreuker.com/policies/refund-policy",
    },
    returns: {
      text: "Omdat elk werk op bestelling wordt gedrukt, krijg je alleen je geld terug of een nieuw canvas bij een drukfout of transportschade. Meld dat uiterlijk 2 dagen na levering.",
      source: "https://www.hansbreuker.com/policies/refund-policy",
    },
    checked: "2026-12-08",
  },
  geurfris: {
    about: "GeurFris verkoopt elektrische geurverspreiders voor in huis, die zonder water werken, met keuze uit meer dan 30 geuren.",
    returns: {
      text: "Je hebt na ontvangst 30 dagen om een retour aan te vragen. Het artikel moet ongebruikt en in de originele verpakking zijn.",
      source: "https://geurfris.nl/policies/refund-policy",
    },
    checked: "2026-12-02",
  },
  florafy: {
    about: "Florafy verkoopt levensechte kunstplanten en kunstbloemen die geen onderhoud nodig hebben, plus potten en vazen.",
    shipping: {
      text: "Verzenden is gratis vanaf €100. Op werkdagen vóór 12:00 besteld, dezelfde dag verzonden.",
      source: "https://florafy.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt 30 dagen gratis retourneren.",
      source: "https://florafy.nl/policies/shipping-policy",
    },
    checked: "2026-12-02",
  },
  "little-z": {
    about: "Little Z is een Belgisch merk met neutrale babykleding voor 0 tot 2 jaar en houten designstoeltjes voor kinderen.",
    shipping: {
      text: "Verzenden binnen België en Nederland is gratis vanaf €75; daaronder betaal je verzendkosten bij het afrekenen.",
      source: "https://www.littlez.be/policies/shipping-policy",
    },
    checked: "2026-12-02",
  },
  "10fornails": {
    about: "10ForNails is een webshop in professionele nagelproducten (onder meer TFN, Magnetic Nail Design en PNS) en geeft nagelopleidingen in Tilburg. Prijzen staan exclusief btw.",
    shipping: {
      text: "Verzenden is gratis vanaf €69 exclusief btw.",
      source: "https://www.10fornails.nl/policies/shipping-policy",
    },
    checked: "2026-12-02",
  },
  dreamydog: {
    about: "Dreamydog verkoopt orthopedische hondenbedden en -manden die passen in je interieur.",
    shipping: {
      text: "Verzenden is gratis vanaf €75; daaronder betaal je €5.",
      source: "https://www.dreamydog.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je hebt na aankoop 30 dagen om een retour aan te vragen, ongeopend en in de originele verpakking. Het retourlabel betaal je zelf.",
      source: "https://www.dreamydog.nl/policies/refund-policy",
    },
    checked: "2026-12-02",
  },
  "kinderkleding-nl": {
    about: "Kinderkleding.nl verkoopt stoere en stijlvolle kleding voor kinderen.",
    returns: {
      text: "Je meldt een retour binnen 14 dagen na ontvangst aan via het retourportaal; daarna heb je nog 14 dagen om het pakket terug te sturen.",
      source: "https://kinderkleding.nl/policies/refund-policy",
    },
    shipping: {
      text: "Verzenden kost €6,49 in Nederland en €8,49 in België; vanaf €75 is het gratis.",
      source: "https://kinderkleding.nl/policies/shipping-policy",
    },
    savings: [
      {
        text: "Meld je je aan voor de nieuwsbrief, dan krijg je ook 10% korting.",
        source: "https://kinderkleding.nl/",
      },
    ],
    checked: "2027-01-02",
  },
  anodyne: {
    about: "Anodyne maakt houdingcorrigerende kleding, zoals het Posture Shirt en de Posture Bra, voor mannen en vrouwen.",
    returns: {
      text: "Je hebt 30 dagen retourrecht.",
      source: "https://anodyne.nl/",
    },
    checked: "2026-12-02",
  },
  brunotti: {
    about: "Brunotti is een Nederlands merk met surf-, zwem- en wintersportkleding.",
    returns: {
      text: "Je hebt vanaf de levering 30 dagen om je bestelling te passen en terug te sturen via de online retourservice.",
      source: "https://www.brunotti.com/policies/refund-policy",
    },
    checked: "2026-12-02",
  },
  lundholm: {
    about: "Lundholm verkoopt goud- en zilverkleurige sieraden (oorbellen, kettingen, armbanden, ringen), tassen en leren portemonnees.",
    shipping: {
      text: "Verzenden is gratis vanaf €50.",
      source: "https://www.lundholm.nl/",
    },
    checked: "2026-12-02",
  },
  nukus: {
    about: "Nukus is een Nederlands kledingmerk voor vrouwen, met onder meer blouses, tops en broeken in zachte kleuren.",
    shipping: {
      text: "Verzenden is gratis vanaf €75. Op werkdagen vóór 16:00 besteld, meestal dezelfde dag verzonden.",
      source: "https://www.nukus.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je meldt een retour binnen 14 dagen na ontvangst aan. De retourkosten zijn voor jou: vanuit Nederland meestal €7,50 tot €8,75.",
      source: "https://www.nukus.nl/policies/refund-policy",
    },
    checked: "2026-12-02",
  },
  "by-nouck": {
    about: "By Nouck verkoopt handgemaakte sieraden: kettingen, oorbellen en armbanden.",
    returns: {
      text: "Niet-gepersonaliseerde sieraden kun je binnen 14 dagen na levering retourneren.",
      source: "https://www.bynouck.com/policies/refund-policy",
    },
    checked: "2026-12-02",
  },
  kicksshop: {
    about: "Kicksshop.nl verkoopt sneakers van onder meer Nike, Adidas, Asics en New Balance, van nieuwe releases tot limited editions.",
    shipping: {
      text: "Verzenden binnen Nederland kost €5,95 en is gratis vanaf €200. Op werkdagen vóór 16:00 besteld, dezelfde dag verzonden.",
      source: "https://www.kicksshop.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je meldt een retour binnen 14 dagen na ontvangst online aan. Omruilen voor een andere maat is gratis.",
      source: "https://www.kicksshop.nl/policies/refund-policy",
    },
    checked: "2026-12-02",
  },
  "armed-angels": {
    about: "Armedangels is een Duits merk met tijdloze, duurzaam gemaakte kleding voor vrouwen en mannen.",
    checked: "2026-12-02",
  },
  mvolo: {
    about:
      "Mvolo verkoopt lampen en panelen voor lichttherapie voor thuisgebruik, bedoeld voor onder meer pijn, huidproblemen, stress en vermoeidheid.",
    shipping: {
      text: "Verzenden is gratis. In Nederland is je bestelling meestal binnen 1 tot 5 werkdagen in huis, via DHL of PostNL.",
      source: "https://mvolo.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt een product binnen 90 dagen na levering retourneren. Meld de retour eerst per e-mail aan bij de klantenservice.",
      source: "https://mvolo.nl/policies/refund-policy",
    },
    checked: "2026-12-01",
  },
  "de-sieraden-concurrent": {
    about: "De Sieraden Concurrent verkoopt roestvrijstalen sieraden tegen lage prijzen, met stapelkorting bij meer stuks.",
    shipping: {
      text: "Verzenden naar Nederland en België kost €4,95; vanaf 5 sieraden (€49,75) is het gratis. Op werkdagen vóór 12:00 besteld, dezelfde dag verzonden.",
      source: "https://desieradenconcurrent.nl/policies/shipping-policy",
    },
    checked: "2026-12-01",
  },
  "pinned-by-k": {
    about: "PiNNED by K is een Nederlands kledingmerk voor vrouwen, bekend om oversized sweaters en T-shirts met kleurrijke prints.",
    returns: {
      text: "Je meldt een retour binnen 14 dagen na ontvangst aan. De retourkosten worden van je terugbetaling afgetrokken.",
      source: "https://www.pinnedbyk.com/policies/refund-policy",
    },
    checked: "2026-12-01",
  },
  "bamboo-basics": {
    about:
      "Bamboo Basics verkoopt zachte basiskleding en ondergoed van bamboe.",
    shipping: {
      text:
        "Verzending binnen Nederland is gratis boven €50; daaronder betaal je €3,99. Bestel je van maandag tot en met vrijdag voor 23.30 uur, dan heb je je bestelling de volgende dag in huis.",
      source: "https://bamboobasics.com/pages/veelgestelde-vragen",
    },
    returns: {
      text:
        "Je kunt je retour tot 30 dagen na ontvangst aanmelden en betaalt €5,25 retourkosten. Omruilen voor een andere maat is gratis, en kies je tegoed in plaats van geld terug, dan krijg je 10% extra.",
      source: "https://bamboobasics.com/pages/retourneren-en-omruilen",
    },
    savings: [
      {
        text:
          "Onder 'Voordeelbundels' vind je combinaties van producten die samen goedkoper zijn.",
        source: "https://bamboobasics.com/",
      },
      {
        text:
          "Meld je aan voor de nieuwsbrief, dan krijg je €5 korting op je eerstvolgende bestelling.",
        source: "https://bamboobasics.com/",
      },
      {
        text:
          "Met een gratis account spaar je 1 punt per €1 en krijg je 20 punten bij je aanmelding. Voor 100 punten krijg je €5 korting.",
        source: "https://bamboobasics.com/pages/rewards",
      },
      {
        text:
          "Nodig een vriend uit met je persoonlijke link: die krijgt €5 korting op de eerste aankoop en jij krijgt €5 aan punten.",
        source: "https://bamboobasics.com/pages/rewards",
      },
    ],
    checked: "2026-12-25",
  },
  "cycleur-de-luxe": {
    about: "Cycleur de Luxe is een Belgisch merk met sneakers en kleding die geïnspireerd zijn op wielrennen.",
    shipping: {
      text: "Verzenden naar Nederland en België is gratis vanaf €79,95, daaronder €5. In Nederland duurt de levering 2 tot 4 werkdagen.",
      source: "https://www.cycleurdeluxe.com/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 14 dagen retourneren, als het artikel ongebruikt is en in de originele doos zit.",
      source: "https://www.cycleurdeluxe.com/policies/refund-policy",
    },
    checked: "2026-12-01",
  },
  "big-buffalo": {
    about: "BIG BUFFALO is een Nederlands merk voor supplementen voor fitness en sport.",
    shipping: {
      text: "Bestel je in Nederland vóór 23:59 (maandag tot en met zaterdag), dan wordt het de volgende dag bezorgd.",
      source: "https://www.bigbuffalo.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt een bestelling tot 365 dagen na ontvangst herroepen; daarna heb je 14 dagen om het product terug te sturen.",
      source: "https://www.bigbuffalo.nl/policies/refund-policy",
    },
    checked: "2026-12-01",
  },
  "lakkie-gellak": {
    about: "LAKKIE verkoopt gellak (250+ kleuren), BIAB en gel-nagelstickers om zelf thuis je nagels te doen.",
    shipping: {
      text: "Verzenden in Nederland kost €4,95 en is gratis vanaf €40. Op werkdagen vóór 22:00 besteld, dezelfde avond verzonden.",
      source: "https://lakkiegellak.nl/policies/shipping-policy",
    },
    checked: "2026-12-01",
  },
  "no-limit": {
    about: "No Limit verkoopt wimperserum, wenkbrauwserum, hoofdhuidspray, baardserum en HÉAL-keratineverzorging.",
    shipping: {
      text: "Verzenden binnen Nederland is gratis en duurt meestal 1 tot 2 werkdagen.",
      source: "https://nolimithair.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst een retour aanvragen, als het product ongebruikt en in de originele verpakking is.",
      source: "https://nolimithair.nl/policies/refund-policy",
    },
    checked: "2026-12-01",
  },
  bellelux: {
    about: "BelleLux verkoopt haarconcealer in 12 kleuren om uitgroei, grijze haren en dunne plekken te camoufleren.",
    shipping: {
      text: "Verzenden in Nederland kost €3,95 en is gratis vanaf €45. BelleLux verstuurt met DHL.",
      source: "https://bellelux.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt ongebruikte producten binnen 30 dagen retourneren; de retourkosten zijn voor jezelf.",
      source: "https://bellelux.nl/policies/refund-policy",
    },
    checked: "2026-12-01",
  },
  balzy: {
    about: "BALZY verkoopt verzorgingsproducten voor mannen, zoals de BushBuster-bodytrimmer.",
    shipping: {
      text: "Je bestelling wordt uiterlijk binnen 1 werkdag verzonden.",
      source: "https://balzy.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 30 dagen na ontvangst zonder opgave van reden retourneren.",
      source: "https://balzy.nl/policies/refund-policy",
    },
    checked: "2026-12-01",
  },
  aurisa: {
    about: "Aurisa verkoopt sportkleding voor vrouwen, zoals leggings en sportbeha's.",
    shipping: {
      text: "Op werkdagen vóór 15:00 besteld en betaald, dezelfde werkdag verzonden.",
      source: "https://aurisa.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst herroepen via het retourportaal; daarna heb je nog 14 dagen om het terug te sturen.",
      source: "https://aurisa.nl/policies/refund-policy",
    },
    checked: "2026-12-01",
  },
  sansbeaute: {
    about: "Sansbeauté verkoopt haarstylingtools zoals stijltangen, krultangen en föhns.",
    shipping: {
      text: "Bestel je in Nederland of België vóór 23:00 uur, dan wordt je bestelling de volgende dag bezorgd.",
      source: "https://sansbeaute.com/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt een product 30 dagen proberen en binnen die tijd retourneren, ook als het gebruikt of uitgepakt is. Je krijgt het geld binnen 5 werkdagen terug.",
      source: "https://sansbeaute.com/policies/refund-policy",
    },
    checked: "2026-12-01",
  },
  "bb-essentials": {
    about: "BB-Essentials verkoopt babyspullen, babykleding, speelgoed en kinderwagens.",
    returns: {
      text: "Je hebt 14 dagen bedenktijd vanaf de dag nadat je de bestelling hebt ontvangen.",
      source: "https://bb-essentials.nl/policies/refund-policy",
    },
    shipping: {
      text: "Vanaf €150 is verzenden gratis. De levertijd is gemiddeld 2 tot 4 werkdagen.",
      source: "https://bb-essentials.nl/policies/shipping-policy",
    },
    checked: "2027-01-02",
  },
  svensson: {
    about: "Svensson verkoopt supplementen en functionele voeding, ingedeeld per gezondheidsdoel.",
    shipping: {
      text: "Verzenden binnen Nederland en België kost €6; vanaf €50 is het gratis. Meestal heb je je bestelling binnen 1 tot 2 werkdagen.",
      source: "https://svensson.eu/policies/shipping-policy",
    },
    returns: {
      text: "Je hebt 14 dagen bedenktijd na ontvangst en meldt je retour per e-mail. De kosten van het terugsturen kunnen voor jou zijn.",
      source: "https://svensson.eu/policies/refund-policy",
    },
    savings: [
      {
        text: "Svensson heeft een vaste pagina met aanbiedingen, zoals 1+1 gratis en 2+1 gratis.",
        source: "https://svensson.eu/pages/aanbiedingen",
      },
    ],
    checked: "2027-01-02",
  },
  workliving: {
    about:
      "Workliving verkoopt kantoormeubilair voor thuis en op kantoor, zoals ergonomische bureaustoelen en bureaus.",
    shipping: {
      text: "Verzenden is gratis vanaf €30. Producten op voorraad worden binnen 2 tot 5 werkdagen verzonden.",
      source: "https://workliving.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 30 dagen na ontvangst retourneren; meld de retour vooraf aan per e-mail. Artikelen uit het (thuis)kantoorassortiment stuur je gratis terug, bij de rest betaal je de verzendkosten zelf.",
      source: "https://workliving.nl/policies/refund-policy",
    },
    checked: "2026-12-01",
  },
  allpowers: {
    about:
      "ALLPOWERS verkoopt draagbare powerstations, zonnepanelen en complete zonne-energiesystemen voor stroom thuis en onderweg.",
    shipping: {
      text: "Verzenden is gratis. Bestellingen gaan vanuit magazijnen in Duitsland of Spanje en zijn meestal binnen 3 tot 5 werkdagen bezorgd.",
      source: "https://iallpowers.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je hebt 30 dagen geld-terug-garantie, mits het product compleet en in de originele verpakking terugkomt. Bij een retour zonder defect betaal je de verzendkosten zelf.",
      source: "https://iallpowers.nl/policies/refund-policy",
    },
    checked: "2026-12-01",
  },
  iscooter: {
    about:
      "iScooter verkoopt elektrische steps en e-bikes via een Europese webshop.",
    returns: {
      text: "Een ongebruikt product kun je binnen 30 dagen na levering terugsturen; meld de retour binnen 7 dagen. Voor een niet-defecte retour gelden restockingkosten (15% bij een ongeopende step).",
      source: "https://www.iscooterglobal.eu/policies/refund-policy",
    },
    shipping: {
      text: "Voor onder meer de steps W3, W6 en W8 betaal je €25 verzendkosten naar Nederland en België.",
      source: "https://www.iscooterglobal.eu/policies/shipping-policy",
    },
    checked: "2027-01-02",
  },
  finbike: {
    about:
      "Finbike verkoopt elektrische fietsen en verzendt ze vanuit magazijnen in het Verenigd Koninkrijk en de EU.",
    shipping: {
      text: "Verzenden is gratis. Naar Nederland gaat het vanuit Duitsland en duurt het 2 tot 5 werkdagen.",
      source: "https://www.finbike.com/policies/shipping-policy",
    },
    returns: {
      text: "Een ongebruikte e-bike kun je binnen 14 dagen terugsturen. Er gaat dan 10% retourkosten af en je betaalt de verzending terug zelf.",
      source: "https://www.finbike.com/policies/refund-policy",
    },
    checked: "2026-11-28",
  },
  "happy-size": {
    about:
      "Happy Size is een webshop voor kleding in grote maten, voor vrouwen en mannen. Je vindt er eigen merken zoals Angel of Style en MIAMODA, en ook kleding van Ulla Popken. Happy Size hoort sinds januari 2024 bij de Popken Fashion Group.",
    shipping: {
      text:
        "Artikelen die op voorraad zijn, worden binnen 3 tot 5 werkdagen geleverd.",
      source: "https://www.happy-size.nl/nl/leveringsvoorwaarden",
    },
    returns: {
      text:
        "Je hebt 14 dagen om te retourneren. Dat is gratis met het retourlabel dat in het pakket zit; je levert het pakket af bij een DHL-punt.",
      source: "https://www.happy-size.nl/nl/herroepingsrecht",
    },
    checked: "2026-11-27",
  },
  "xxl-nutrition": {
    about:
      "XXL Nutrition verkoopt sportvoeding en supplementen, zoals eiwitshakes en pre-workouts, voor krachtsporters en recreatieve sporters. De webshop levert in Nederland en België.",
    shipping: {
      text:
        "Verzenden kost €4,95; vanaf €60 is het gratis.",
      source: "https://xxlnutrition.com/nl/verzending",
    },
    returns: {
      text: "Je kunt je bestelling binnen 30 dagen na ontvangst terugsturen. Het geld staat binnen 10 werkdagen na aankomst op je rekening.",
      source: "https://xxlnutrition.com/nl/retourneren",
    },
    checked: "2027-01-02",
  },
  "gina-tricot": {
    about:
      "Gina Tricot is een Zweeds modemerk uit Borås. Het verkoopt dameskleding zoals tops, breigoed, jeans, jassen en jurken, plus schoenen en accessoires, en heeft aparte lijnen voor tieners (Young) en petite.",
    shipping: {
      text:
        "Boven €50 is verzenden gratis met geselecteerde bezorgopties. Wat verzenden anders kost, zie je bij het afrekenen.",
      source: "https://www.ginatricot.com/nl/klantenservice/levering",
    },
    returns: {
      text:
        "Je kunt binnen 14 dagen retourneren. De retourkosten van €4,90 gaan van je terugbetaling af.",
      source: "https://www.ginatricot.com/nl/klantenservice/retourneren",
    },
    savings: [
      {
        text:
          "Nieuwe leden van de Gina Tricot club krijgen 10% korting op hun eerste aankoop. De korting is 7 dagen geldig, geldt niet voor onder meer sieraden, samenwerkingen en cadeaukaarten en is niet te combineren met andere acties.",
        source: "https://www.ginatricot.com/nl/member",
      },
      {
        text:
          "Leden krijgen voor elke aankoop een stempel, online en in de winkel; bij vijf stempels krijg je een traktatie. Leden krijgen ook persoonlijke aanbiedingen, bijvoorbeeld op hun verjaardag.",
        source: "https://www.ginatricot.com/nl/member",
      },
      {
        text:
          "Gina Tricot heeft een vaste salepagina met afgeprijsde kleding. Op de rode saleprijzen kun je geen andere korting gebruiken.",
        source: "https://www.ginatricot.com/nl/sale/all-sale",
      },
    ],
    checked: "2026-12-25",
  },
  aybl: {
    about:
      "AYBL is een sportkledingmerk voor vrouwen en mannen. Je vindt er leggings, sportbeha's, shorts, T-shirts, hoodies en joggers, en aparte collecties voor hardlopen en golf. Bestellen kan in de webshop en via de AYBL-app.",
    shipping: {
      text:
        "Verzenden kost €6 en is gratis boven €80. De levertijd is 1 tot 2 werkdagen.",
      source: "https://nl.aybl.com/pages/shipping",
    },
    returns: {
      text:
        "Retourneren kan binnen 30 dagen en is gratis in Nederland. Ruilen kan niet, en ondergoed en sokken zijn uitgesloten.",
      source: "https://nl.aybl.com/pages/returns",
    },
    savings: [
      {
        text:
          "Studenten krijgen 10% korting. Je vraagt die aan op de studentenpagina van AYBL.",
        source: "https://nl.aybl.com/pages/student-discount",
      },
      {
        text:
          "Klik op de site op 'Wil je 10% korting' en laat je e-mailadres achter. Klik daarna op de link in de bevestigingsmail, dan krijg je 10% korting op je eerste bestelling.",
        source: "https://nl.aybl.com/",
      },
    ],
    checked: "2026-12-25",
  },
  "hang-eleven": {
    about:
      "Hang Eleven is een modemerk voor mannen met een eigen winkel aan de Haarlemmerdijk in Amsterdam. Het verkoopt onder meer truien, hoodies, jassen, overhemden, jeans en zwemkleding, plus accessoires zoals tassen en sokken.",
    shipping: {
      text:
        "Verzenden binnen Nederland kost vanaf €5,95. Vanaf €150 is verzenden gratis.",
      source: "https://hang-eleven-lrdripdadi1.gorgias.help/en-US/what-are-the-shipping-costs-916363",
    },
    returns: {
      text:
        "Je kunt binnen 14 dagen na ontvangst retourneren of ruilen. Ruilen is gratis. Wil je je geld terug, dan gaan de retourkosten van je terugbetaling af; kies je voor een tegoed, dan krijg je 115% van het aankoopbedrag.",
      source: "https://www.hang-eleven.com/policies/refund-policy",
    },
    savings: [
      {
        text:
          "Kies je bij een retour voor winkeltegoed, dan krijg je 115% van de aankoopwaarde en het tegoed verloopt niet. Dit kan niet als je met Klarna of een andere dienst voor achteraf betalen hebt betaald.",
        source: "https://www.hang-eleven.com/policies/refund-policy",
      },
      {
        text:
          "Bij spaarprogramma Club Eleven krijg je 1 punt per €1 en 100 punten op je verjaardag. Voor 250 punten krijg je €15 korting op een bestelling vanaf €75.",
        source: "https://www.hang-eleven.com/pages/rewards",
      },
    ],
    checked: "2026-12-25",
  },
  "mr-marvis": {
    about:
      "Mr Marvis is een Nederlands merk voor herenkleding dat vooral bekend is van zijn stretchbroeken en -shorts. Het verkoopt via de eigen webshop en eigen winkels, waaronder een in Amsterdam.",
    shipping: {
      text: "Verzenden is gratis. Bestel je voor 23:00, dan wordt je bestelling de volgende werkdag bezorgd.",
      source: "https://www.mrmarvis.com/shipment",
    },
    returns: {
      text: "Je hebt 100 dagen om gratis te ruilen of te retourneren (bezorging op het Nederlandse vasteland), zolang de labels er nog aan zitten.",
      source: "https://www.mrmarvis.com/pages/exchange-returns",
    },
    savings: [
      {
        text: "Schrijf je je voor het eerst in voor de nieuwsbrief, dan krijg je 10% welkomstkorting.",
        source: "https://www.mrmarvis.com/nl-nl/faq",
      },
    ],
    checked: "2027-01-02",
  },
  "smartphonehoesjes-nl": {
    about:
      "Smartphonehoesjes.nl is een Nederlandse webshop voor telefoonhoesjes en accessoires, ingedeeld per merk en toestel, zoals iPhone en Samsung Galaxy. Je kunt er ook een hoesje met je eigen foto laten maken.",
    shipping: {
      text: "Verzenden is gratis.",
      source: "https://www.smartphonehoesjes.nl/klantenservice/bestelling-levering/",
    },
    returns: {
      text: "Een retourlabel kost €2,50 als je je geld terug wilt en is gratis als je kiest voor een tegoedbon. Gepersonaliseerde hoesjes kun je niet retourneren.",
      source: "https://www.smartphonehoesjes.nl/klantenservice/retourneren-en-annuleringen/",
    },
    checked,
  },
  visiondirect: {
    about:
      "Visiondirect is een webwinkel voor contactlenzen. Je bestelt er dag-, maand- en andere lenzen, ook als voorraad voor een heel jaar.",
    shipping: {
      text: "Vanaf €49 is verzenden gratis.",
      source: "https://www.visiondirect.nl/info/waarom-visiondirect",
    },
    returns: {
      text: "Je hebt 365 dagen bedenktijd op ongeopende lenzen in de originele verpakking. Een gratis retourlabel vraag je aan via de klantenservice.",
      source: "https://www.visiondirect.nl/info/bedenktermijn",
    },
    checked,
  },
  loavies: {
    about:
      "Loavies is een modewebshop voor vrouwen met onder meer tops, breigoed, jeans, jassen, jurken en feestkleding, plus schoenen, accessoires en zwemkleding.",
    shipping: {
      text:
        "Verzenden binnen Nederland kost €4,99; boven €75 is het gratis. Bestel je op een werkdag voor 23:00 uur, dan krijg je je pakket de volgende dag, behalve op zondag en feestdagen.",
      source: "https://www.loavies.com/nl/bezorgingen/",
    },
    returns: {
      text:
        "Je kunt binnen 14 dagen retourneren. De retourkosten gaan van je terugbetaling af: €2,99 voor de eerste drie artikelen en €0,99 per extra artikel (via een ServicePoint).",
      source: "https://www.loavies.com/nl/retouren/",
    },
    savings: [
      {
        text:
          "Begint de sale binnen 48 uur na je bestelling, dan krijg je het prijsverschil terug als Loavies-giftcard. Stuur daarvoor een bericht aan Customer Care zodra je weet welke items je houdt.",
        source: "https://www.loavies.com/nl/contact/klantenservice/",
      },
      {
        text:
          "Kies je bij een retour voor een Loavies-giftcard, dan krijg je 20% extra shoptegoed. Dit kan niet als je met Billink hebt betaald.",
        source: "https://www.loavies.com/nl/contact/klantenservice/",
      },
      {
        text:
          "Ben je je kortingscode vergeten in te vullen, meld het dan na ontvangst bij Customer Care; een geldige korting wordt achteraf verwerkt. Dit geldt niet voor persoonlijke kortingen of als je al een code hebt gebruikt.",
        source: "https://www.loavies.com/nl/contact/klantenservice/",
      },
    ],
    checked: "2026-12-25",
  },
  "ulla-popken": {
    about:
      "Ulla Popken is een modemerk voor vrouwen in grote maten, met onder meer tops, vesten, jassen en andere dameskleding. Het merk verkoopt online en in eigen winkels in Nederland.",
    shipping: {
      text: "Je kunt je bestelling gratis laten leveren in een Ulla Popken-winkel.",
      source: "https://www.ullapopken.nl/nl/winkellevering",
    },
    returns: {
      text: "Je hebt 14 dagen om te retourneren, zonder extra kosten via PostNL of in een winkel. Ruilen geldt als een nieuwe bestelling, met €4,95 verzendkosten.",
      source: "https://www.ullapopken.nl/nl/storno",
    },
    savings: [
      {
        text: "Met een Top Member-lidmaatschap (€19,99 per jaar) betaal je geen verzendkosten.",
        source: "https://www.ullapopken.nl/nl/topmember",
      },
    ],
    checked,
  },
  blakely: {
    about:
      "Blakely is een kledingmerk met een eigen Europese webshop. Het verkoopt dames- en herenkleding zoals hoodies, truien, jassen, jeans en sportkleding, plus kinderkleding onder de naam Mini Blakely.",
    shipping: {
      text:
        "Vanaf €99 is verzenden gratis. Bestellingen in de EU-webshop komen uit een magazijn in België, dus je betaalt geen invoerkosten.",
      source: "https://eu.blakelyclothing.com/pages/terms-conditions",
    },
    returns: {
      text:
        "Annuleer je binnen 14 dagen na ontvangst, dan krijg je je geld terug; ruilen of een tegoedbon kan binnen 28 dagen. De kosten van het terugsturen betaal je zelf.",
      source: "https://eu.blakelyclothing.com/pages/terms-conditions",
    },
    savings: [
      {
        text:
          "Word je uitgenodigd door iemand die al klant is, dan krijg je per e-mail een code voor €10 korting op je eerste bestelling. Het minimale bestelbedrag is €79.",
        source: "https://eu.blakelyclothing.com/nl/pages/loyalty-rewards",
      },
      {
        text:
          "Het spaarprogramma myBlakely is gratis: je krijgt 1 punt per €1 en elk punt is €0,05 waard. De korting die je ervoor krijgt, geldt alleen op artikelen die niet zijn afgeprijsd.",
        source: "https://eu.blakelyclothing.com/nl/pages/loyalty-rewards",
      },
      {
        text:
          "Leden van myBlakely krijgen een verjaardagsvoucher van €5, €10, €15 of €20. Het bedrag hangt af van hoe vaak je hebt besteld.",
        source: "https://eu.blakelyclothing.com/nl/pages/loyalty-rewards",
      },
      {
        text:
          "In het menu staat een vaste outlet voor dames en een voor heren.",
        source: "https://eu.blakelyclothing.com/nl",
      },
    ],
    checked: "2026-12-25",
  },
  bamigo: {
    about:
      "Bamigo verkoopt herenkleding van bamboe, zoals ondergoed, sokken, shirts en nacht- en loungewear. Het merk staat vooral bekend om bamboe als materiaal.",
    returns: {
      text: "Je kunt binnen 30 dagen retourneren, onbeschadigd, schoon, ongewassen en in de originele verpakking. De retourkosten betaal je zelf, behalve bij een defect product.",
      source: "https://bamigo.com/nl/returns",
    },
    checked,
  },
  "vedder-vedder": {
    about:
      "Vedder & Vedder is een Amsterdams merk voor gepersonaliseerde sieraden, zoals kettingen, armbanden, ringen en oorbellen met een naam, letter of vingerafdruk. Het merk werd in 2016 opgericht door de tweelingzussen Anne en Esther Vedder.",
    shipping: {
      text:
        "Verzenden binnen de Benelux duurt 1 tot 2 werkdagen, plus de productietijd die op de productpagina staat. Boven €150 is verzenden gratis.",
      source: "https://www.vedder-vedder.com/betaling-en-leveringsvoorwaarden",
    },
    returns: {
      text:
        "Alleen sieraden zonder personalisatie met het vinkje ‘Retourneerbaar’ kun je binnen 14 dagen na ontvangst terugsturen. De meeste sieraden zijn gepersonaliseerd en kunnen niet terug.",
      source: "https://www.vedder-vedder.com/retourneren",
    },
    savings: [
      {
        text:
          "Op de vaste pagina Sets staan combinaties van sieraden voor een speciale, lagere prijs. Je hebt daar geen kortingscode voor nodig.",
        source: "https://www.vedder-vedder.com/sets",
      },
      {
        text:
          "Kies je bij een retour voor een giftcard in plaats van je geld terug, dan is het retourlabel gratis.",
        source: "https://www.vedder-vedder.com/retourneren",
      },
    ],
    checked: "2026-12-25",
  },
  "hippe-geboortekaartjes": {
    about:
      "Hippe Geboortekaartjes is een Nederlandse webshop voor geboortekaartjes, die ook in België levert. Daarnaast vind je er geboorteborden, enveloppen, stickers, traktaties, kraamcadeaus en zwangerschapsaankondigingen, veel daarvan op maat gemaakt.",
    shipping: {
      text:
        "Bestel je de definitieve kaartjes op een werkdag voor 18:00, dan worden ze binnen 1 tot 4 werkdagen geleverd. Andere producten duren meestal 3 tot 5 werkdagen.",
      source: "https://hippe-geboortekaartjes.nl/bezorging",
    },
    returns: {
      text:
        "Voor standaardproducten heb je 14 dagen herroepingsrecht. De meeste producten zijn maatwerk; die kun je niet retourneren.",
      source: "https://hippe-geboortekaartjes.nl/herroepingsrecht",
    },
    savings: [
      {
        text:
          "Er is altijd stapelkorting: hoe meer kaartjes je bestelt, hoe lager de prijs per kaartje. Je definitieve bestelling is minimaal 5 kaartjes; een proefdruk bestel je vanaf 1 stuk.",
        source: "https://hippe-geboortekaartjes.nl/veelgestelde-vragen/bestelling-betaling",
      },
      {
        text:
          "Met een klein formaat bespaar je het meest, bijvoorbeeld 12x12 cm of 10x15 cm. Coated karton is de papiersoort zonder extra kosten.",
        source: "https://hippe-geboortekaartjes.nl/geboortekaartjes-goedkoop",
      },
      {
        text:
          "Bestel je bij je eerste proefdruk meteen meerdere exemplaren, dan betaal je geen verzendkosten.",
        source: "https://hippe-geboortekaartjes.nl/veelgestelde-vragen/bestelling-betaling",
      },
      {
        text:
          "Standaard witte enveloppen kosten vanaf €0,35 per stuk, gekleurde vanaf €0,45.",
        source: "https://hippe-geboortekaartjes.nl/enveloppen-info",
      },
      {
        text:
          "Met de winactie De Glazen Bol voorspel je minstens zes weken vooruit de geboortedatum. Klopt je voorspelling precies, dan krijg je je geld voor de kaartjes terug, tot €300. Je bestelt eerst een proefdruk, vraagt het geld binnen drie maanden na de geboorte aan en meldt je met je deelname ook aan voor de nieuwsbrief.",
        source: "https://hippe-geboortekaartjes.nl/glazen-bol",
      },
    ],
    checked: "2026-12-25",
  },
  lampen24: {
    about:
      "Lampen24 is de Nederlandse webshop van het Duitse bedrijf Lampenwelt uit Fulda, dat in 1999 begon met de verkoop van lampen. Je vindt er verlichting voor binnen en buiten, lichtbronnen, slimme verlichting, kerstverlichting en ventilatoren. Voor zakelijke klanten is er een aparte afdeling.",
    shipping: {
      text:
        "Verzenden in Nederland kost €2,95. Voor grote artikelen komt daar €39,90 per bestelling bij.",
      source: "https://www.lampen24.nl/service/verzendkosten",
    },
    returns: {
      text:
        "Je kunt binnen 30 dagen na levering retourneren. Een retour kost €3,99 per aanmelding, of €39,90 voor extra grote artikelen.",
      source: "https://www.lampen24.nl/service/retourneren",
    },
    savings: [
      {
        text:
          "In de vaste outlet vind je laatste stukken met korting; daar heb je geen actiecode voor nodig. Andere afgeprijsde lampen staan op de vaste salepagina.",
        source: "https://www.lampen24.nl/kortingen-en-acties",
      },
      {
        text:
          "Bij producten met het label '% korting in bulk' daalt de prijs per stuk als je er meer koopt. Op de productpagina zie je vanaf welk aantal dat is.",
        source: "https://www.lampen24.nl/p/lindby-led-plafondlamp-evengeline-zwart-aluminium-88-cm-9626864.html",
      },
      {
        text:
          "Stuur je meer producten uit één bestelling terug, meld ze dan samen aan. Je betaalt de retourkosten dan maar één keer.",
        source: "https://www.lampen24.nl/service/retourneren",
      },
    ],
    checked: "2026-12-25",
  },
  doonails: {
    about:
      "Doonails verkoopt nagelproducten voor thuis, zoals soft gel press-ons en UV-gelstrips, ook voor je teennagels, plus accessoires en nagelverzorging.",
    shipping: {
      text: "Verzenden kost €6,95 (€9,95 bij bestellingen tot €19,99); vanaf €59 is het gratis. Versturen duurt meestal 1 tot 2 werkdagen en bezorgen daarna 3 tot 5 werkdagen.",
      source: "https://nl.doonails.com/policies/shipping-policy",
    },
    returns: {
      text: "Doonails geeft 30 dagen geld-terug-garantie, ook op gebruikte producten. De retourzending betaal je zelf. Voor outlet-artikelen geldt alleen het wettelijke herroepingsrecht van 14 dagen.",
      source: "https://nl.doonails.com/pages/garantie",
    },
    savings: [
      {
        text: "In de gratis Doonails Club krijg je 100 punten bij aanmelding; 100 punten is €5 korting.",
        source: "https://nl.doonails.com/pages/doonails-club",
      },
      {
        text: "Breng je een vriend aan, dan krijgen jullie allebei €15 korting op een bestelling vanaf €60.",
        source: "https://nl.doonails.com/pages/doonails-club",
      },
      {
        text: "Met een aanmelding voor de nieuwsbrief krijg je 10% korting op je eerste bestelling vanaf €49. Kijk eerst of de code op deze pagina je meer oplevert.",
        source: "https://nl.doonails.com/pages/doonails-rabattcodes",
      },
    ],
    checked: "2026-12-25",
  },
  radero: {
    about:
      "Radero maakt gordijnen op maat in een eigen atelier. Je vindt er ook raamdecoratie zoals vouwgordijnen, en sierkussens.",
    shipping: {
      text: "Verzenden is gratis. Dat geldt voor Nederland en België; gordijnen op maat worden binnen 4 tot 7 werkdagen verstuurd.",
      source: "https://www.radero.nl/policies/shipping-policy",
    },
    returns: {
      text: "Producten op maat worden speciaal voor jou gemaakt en kun je niet retourneren.",
      source: "https://www.radero.nl/policies/refund-policy",
    },
    savings: [
      {
        text: "Je krijgt gratis kleurstalen en bij elke bestelling een gratis inmeetverzekering.",
        source: "https://www.radero.nl/",
      },
    ],
    checked: "2026-12-24",
  },
  "tess-v": {
    about:
      "Tess V is een Nederlandse modewebshop met eigen winkels in onder meer Nijmegen, Utrecht, Breda, Groningen, Den Bosch en Eindhoven. Het verkoopt dameskleding, schoenen, accessoires en sieraden, en een eigen jeanslijn: Friday Denim.",
    shipping: {
      text:
        "Verzenden kost €3,99; vanaf €50 is het gratis. Bestel je op een werkdag voor 17:00, dan heb je het de volgende dag.",
      source: "https://www.tessv.nl/service/verzending/",
    },
    returns: {
      text:
        "Je hebt 14 dagen om je retour aan te melden. Terugsturen via DHL kost vanaf €4,99; online bestellingen kun je ook inleveren in een Tess V-winkel.",
      source: "https://www.tessv.nl/service/ruilen-retourneren",
    },
    savings: [
      {
        text:
          "Ruil je een item via het retourportaal voor een andere maat, dan betaal je geen verzendkosten voor de nieuwe bestelling. Het terugsturen betaal je wel zelf.",
        source: "https://www.tessv.nl/service/ruilen-retourneren",
      },
      {
        text:
          "Tess V heeft een vaste salecategorie met kleding voor alle seizoenen, zoals rokjes, tops, broeken, jeans en jurken.",
        source: "https://www.tessv.nl/sale/",
      },
      {
        text:
          "Op de pagina Deals staan losse artikelen die tijdelijk zijn afgeprijsd.",
        source: "https://www.tessv.nl/deals/",
      },
    ],
    checked: "2026-12-25",
  },
  dreame: {
    about:
      "Dreame verkoopt huishoudelijke apparaten, vooral robotstofzuigers, dweilrobots, draadloze stofzuigers en tapijtreinigers. Daarnaast zijn er robotgrasmaaiers, luchtreinigers en haarverzorging zoals föhns, en in de Nederlandse webshop ook refurbished producten.",
    savings: [
      {
        text: "Met het inruilaanbod ruil je je oude apparaat in; de verzendkosten betaalt Dreame.",
        source: "https://nl.dreametech.com/pages/dreame-inruilaanbod",
      },
    ],
    checked,
  },
  "pink-gellac": {
    about:
      "Pink Gellac verkoopt producten voor gelnagels thuis, zoals gel-nagellak, gel-nagelstickers en press-on nagels, plus UV-lampen, nagelverzorging en startersets.",
    shipping: {
      text:
        "Thuisbezorgen kost €4,90 (€4,95 naar een afhaalpunt); vanaf €49 is verzenden gratis.",
      source: "https://pinkgellac.com/policies/shipping-policy",
    },
    returns: {
      text:
        "Je kunt binnen 30 dagen retourneren; de retourzending betaal je zelf.",
      source: "https://pinkgellac.com/policies/refund-policy",
    },
    savings: [
      {
        text:
          "Leden van de Pink Premium Club kunnen iemand 15% korting geven. Zelf krijgen ze daar 600 Pink Points voor.",
        source: "https://pinkgellac.com/nl/pages/rewards",
      },
      {
        text:
          "Lid worden van de Pink Premium Club is gratis. Je spaart 5 punten per €1 en krijgt voor 500 punten €5 korting.",
        source: "https://pinkgellac.com/nl/pages/rewards",
      },
      {
        text:
          "Vul je als lid je geboortedatum in, dan krijg je een verrassingscadeau op je verjaardag.",
        source: "https://pinkgellac.com/nl/pages/rewards",
      },
      {
        text:
          "Meld je je onderaan de site aan bij Join the club, dan krijg je ook 10% korting.",
        source: "https://pinkgellac.com/nl",
      },
    ],
    checked: "2026-12-25",
  },
  "air-up": {
    about:
      "Air up verkoopt drinkflessen die met geurpods werken: terwijl je water drinkt, ruik je een aroma, waardoor het water naar smaak lijkt. Je koopt er flessen, losse pods en accessoires. Het merk komt uit Duitsland.",
    returns: {
      text: "Je kunt binnen 14 dagen retourneren, ook een geopende fles. Een retourlabel vraag je aan op de retourpagina met je bestelnummer en e-mailadres.",
      source: "https://shop.air-up.com/nl/en/how-do-i-return-my-order",
    },
    checked,
  },
  "mim-amsterdam": {
    about:
      "MIM Amsterdam verkoopt hoesjes en accessoires voor telefoons, tablets en laptops, zoals hoesjes voor iPhone en Samsung, AirPods-hoesjes, laptopsleeves, screenprotectors, kabels en powerbanks.",
    shipping: {
      text: "Verzenden met track & trace kost €4,95; zonder track & trace is het gratis vanaf €29. Bestel je voor 14:00, dan gaat je pakket dezelfde werkdag de deur uit.",
      source: "https://www.mimamsterdam.com/nl/service/shipping-returns/",
    },
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst retourneren; de retourkosten betaal je zelf.",
      source: "https://www.mimamsterdam.com/nl/service/shipping-returns/",
    },
    checked,
  },
  "kapten-son": {
    about:
      "Kapten & Son is een Duits merk dat in 2014 is opgericht in Münster en nu in Keulen zit. Het verkoopt rugzakken, tassen, zonnebrillen, horloges, jassen en bagage. Naast de webshop zijn er eigen winkels, onder andere in Amsterdam, en een outlet in Roermond.",
    shipping: {
      text:
        "Standaardverzending naar Nederland is gratis vanaf €50. Bestel je voor minder, dan betaal je €2,90.",
      source: "https://kapten-son.com/nl/legal/terms-conditions",
    },
    returns: {
      text:
        "Je kunt je bestelling binnen 30 dagen retourneren via het retourportaal. Een retour kost €4,90.",
      source: "https://kapten-son.com/nl",
    },
    savings: [
      {
        text:
          "Kapten & Son heeft een outletwinkel in Roermond, aan de Stadsweide 206.",
        source: "https://kapten-son.com/nl/stores/onze-stores",
      },
      {
        text:
          "Koop je een Heathrow-handbagagekoffer samen met een grote Heathrow-koffer, dan krijg je 20% korting op de set.",
        source: "https://kapten-son.com/nl/p/heathrow-cabin-all-black-87",
      },
      {
        text:
          "In de gratis app staan regelmatig acties die alleen daar gelden. De gewone prijzen zijn er hetzelfde als op de website.",
        source: "https://kapten-son.com/nl/experience-hub/inside-kapten/app",
      },
    ],
    checked: "2026-12-25",
  },
  karwei: {
    about:
      "Karwei is een Nederlandse bouwmarktketen voor klussen, verbouwen, tuin en wonen, met winkels door het hele land en een webshop met gereedschap, verf, bouwmaterialen en tuinartikelen. Karwei hoort net als Gamma bij Intergamma.",
    checked: "2026-12-25",
  },
  "emma-sleep": {
    about:
      "Emma Sleep is een Duits merk dat online matrassen, boxsprings, bedden, toppers en kussens verkoopt, rechtstreeks aan consumenten. Je kunt een matras eerst thuis uitproberen tijdens een proefslaapperiode.",
    checked,
  },
  undiemeister: {
    about:
      "Undiemeister verkoopt herenondergoed, zoals boxershorts en boxer briefs, los en in multipacks. Het merk richt zich op mannen die hun ondergoed in vaste sets willen kopen.",
    shipping: {
      text: "Verzenden kost €4,99; vanaf €45 is het gratis. Bestel je op een werkdag voor 22:00, dan gaat het dezelfde dag de deur uit.",
      source: "https://undiemeister.com/pages/shipping",
    },
    returns: {
      text: "Je kunt binnen 30 dagen retourneren; de retourkosten betaal je zelf. Stuur je één artikel terug, dan kan dat als brievenbuspakket.",
      source: "https://undiemeister.com/pages/retouren",
    },
    savings: [
      {
        text: "Na aanmelding voor de nieuwsbrief (de Meisterbrief) krijg je gratis verzending.",
        source: "https://undiemeister.com/pages/shipping",
      },
      {
        text: "Multipacks geven tot 20% voordeel.",
        source: "https://undiemeister.com/pages/shipping",
      },
    ],
    checked,
  },
  rituals: {
    about:
      "Rituals is een Nederlands merk uit Amsterdam voor huis- en lichaamsverzorging, zoals douchegel, geurkaarsen, huisparfum en huidverzorging. Het is bekend om zijn eigen winkels en cadeausets.",
    shipping: {
      text:
        "Verzenden binnen Nederland kost €3,90; vanaf €35 is het gratis. Met Click & Collect haal je je bestelling op in een Rituals-winkel.",
      source: "https://www.rituals.com/nl-nl/faq/delivery",
    },
    returns: {
      text:
        "Je kunt je bestelling tot 30 dagen na ontvangst gratis terugsturen met het retourformulier, of inleveren in een Rituals-winkel (geen outlet). Cosmetica moet verzegeld en ongeopend zijn.",
      source: "https://www.rituals.com/nl-nl/faq/returns",
    },
    savings: [
      {
        text:
          "Lid worden van My Rituals is gratis en geeft toegang tot de online outlet, behalve tijdens de sale. Vanaf 9 aankopen krijg je ook 10% korting op losse navullingen.",
        source: "https://www.rituals.com/nl-nl/lp/my-rituals",
      },
      {
        text:
          "Leden krijgen een verjaardagscadeau als ze minstens één product kopen, binnen 30 dagen na de e-mail daarover. Je geboortedatum moet bekend zijn en je moet de nieuwsbrief ontvangen.",
        source: "https://www.rituals.com/nl-nl/faq/promotions",
      },
    ],
    checked: "2026-12-25",
  },
  pockies: {
    about:
      "Pockies verkoopt herenondergoed, zoals boxershorts zonder zakje, en daarnaast nachtkleding, hoodies, T-shirts, sokken en zwemkleding.",
    shipping: {
      text: "Verzenden kost €3,95 met Budbee of €4,95 met DHL of PostNL; vanaf €50 is het gratis. Bestel je voor 23:30, dan wordt het de volgende dag bezorgd.",
      source: "https://nl.pockies.com/pages/shipping",
    },
    savings: [
      {
        text: "Pockies heeft een eigen spaarprogramma: Pocket Points.",
        source: "https://nl.pockies.com/",
      },
    ],
    checked,
  },
  surfshark: {
    about:
      "Surfshark is een VPN-dienst die je internetverkeer versleutelt en je IP-adres verbergt. Je kiest uit drie pakketten (Starter, One en One+) en gebruikt de dienst via apps en browserextensies.",
    returns: {
      text: "Op alle pakketten geldt een geld-terug-garantie van 30 dagen.",
      source: "https://surfshark.com/nl/student-discount",
    },
    savings: [
      {
        text: "Studenten krijgen korting via Student Beans: je bevestigt je studentenstatus en vult de code in bij het afrekenen.",
        source: "https://surfshark.com/nl/student-discount",
      },
    ],
    checked,
  },
  "space-nk": {
    about:
      "Space NK is een Britse beautywinkel, begonnen in Londen, met winkels en een webshop. Je vindt er huidverzorging, make-up, haarverzorging en parfum van onafhankelijke en bekende merken.",
    checked,
  },
  "body-fit": {
    about:
      "Body & Fit is een webshop voor sportvoeding en supplementen, zoals eiwitpoeder, creatine, eiwitrepen, pre-workout en vitamines. Er zijn producten van het eigen merk en van andere merken, zoals Applied Nutrition, Barebells en Grenade.",
    shipping: {
      text:
        "Vanaf €49 is verzenden gratis.",
      source: "https://www.bodyandfit.com/",
    },
    returns: {
      text:
        "Je hebt na ontvangst 14 dagen bedenktijd en na je melding nog 14 dagen om het product terug te sturen; de kosten van het terugsturen betaal je zelf. Verzegelde producten die je hebt geopend, kan de winkel om hygiënische redenen uitsluiten.",
      source: "https://www.bodyandfit.com/pages/general-terms-body-fit-nl",
    },
    savings: [
      {
        text:
          "Meld je je aan voor de nieuwsbrief, dan krijg je €10 korting op je eerste bestelling vanaf €50.",
        source: "https://www.bodyandfit.com/pages/nieuwsbrief-body-fit-nl",
      },
      {
        text:
          "Leden van de Body&Fit Club sparen een scoopie voor elke euro die ze uitgeven. Heb je er genoeg, dan wissel je ze in voor producten.",
        source: "https://www.bodyandfit.com/pages/club",
      },
      {
        text:
          "In het menu staan een vaste salepagina en een outlet.",
        source: "https://www.bodyandfit.com/",
      },
    ],
    checked: "2026-12-25",
  },
  "fashion-musthaves": {
    about:
      "Fashion Musthaves is een Nederlandse webshop voor dameskleding, schoenen en accessoires, van jurken en tops tot sneakers en handtassen.",
    shipping: {
      text: "Voorraadartikelen die je voor 23:30 bestelt, worden dezelfde dag verzonden.",
      source: "https://www.fashionmusthaves.nl",
    },
    returns: {
      text: "Je kunt binnen 14 dagen retourneren. De retourkosten van €5,75 betaal je vooraf via iDEAL; het artikelbedrag krijg je volledig terug.",
      source: "https://www.fashionmusthaves.nl/retouren",
    },
    savings: [
      {
        text: "Meld je aan voor de nieuwsbrief, dan krijg je direct een code voor 10% korting.",
        source: "https://www.fashionmusthaves.nl",
      },
    ],
    checked,
  },
  halara: {
    about:
      "Halara is een online merk voor damesmode die is geïnspireerd op sportkleding en bedoeld is voor dagelijks gebruik, zoals leggings, jurken, tops en yogakleding. De Europese webshop levert ook in Nederland.",
    returns: {
      text: "Je kunt binnen 30 dagen retourneren, ongedragen en met het label er nog aan; de retourkosten betaal je zelf.",
      source: "https://eur.halara.com/pages/return-exchange",
    },
    checked,
  },
  superdry: {
    about:
      "Superdry is een Brits kledingmerk dat bekendstaat om jassen, hoodies en T-shirts met Japans geïnspireerde prints en logo's. Het verkoopt heren- en damesmode, schoenen en accessoires, in eigen winkels en via de webshop.",
    savings: [
      {
        text: "Meld je aan voor Superdry & Co Insider, dan krijg je 15% korting op je eerste bestelling.",
        source: "https://www.superdry.nl/",
      },
      {
        text: "Studenten krijgen korting via UNiDAYS.",
        source: "https://www.superdry.nl/",
      },
    ],
    checked,
  },
  all4running: {
    about:
      "All4running is een Nederlandse webshop voor hardlopers, met hardloopschoenen (ook voor trail en wedstrijden), hardloopkleding, accessoires en sportvoeding van merken als ASICS, adidas, HOKA, Nike en Saucony.",
    shipping: {
      text: "Verzenden kost €3,95; vanaf €50 is het gratis. Bestel je op een werkdag voor 23:00, dan gaat het dezelfde dag de deur uit en heb je het meestal de volgende dag.",
      source: "https://all4running.nl/klantenservice/bezorgen",
    },
    returns: {
      text: "Je kunt binnen 60 dagen retourneren. Een retour kost €3,95 als je hem online aanmeldt; bij ruilen of een verkeerd of kapot geleverd product betaal je niets.",
      source: "https://all4running.nl/retourneren",
    },
    savings: [
      {
        text: "In de uitverkoop vind je hardloopschoenen en -kleding met korting.",
        source: "https://all4running.nl/",
      },
    ],
    checked,
  },
  parfumdreams: {
    about:
      "Parfumdreams is een online parfumerie met parfum, make-up, gezichts- en lichaamsverzorging, haarverzorging en herenproducten, en ook natuurcosmetica en cadeausets.",
    shipping: {
      text:
        "Verzenden binnen Nederland kost €3,95; vanaf €28 is het gratis. PostNL bezorgt binnen 3 tot 4 werkdagen.",
      source: "https://www.parfumdreams.nl/verzendkosten",
    },
    returns: {
      text:
        "Ongebruikte en onbeschadigde artikelen in de originele verpakking kun je tot 180 dagen na ontvangst terugsturen.",
      source: "https://www.parfumdreams.nl/180-dagen-recht-van-teruggave",
    },
    savings: [
      {
        text:
          "Studenten krijgen korting via EDiU (Studentenkorting.nl). Aanmelden bij die aanbieder is gratis.",
        source: "https://www.parfumdreams.nl/Studentenkorting",
      },
      {
        text:
          "Abonnees van de nieuwsbrief krijgen op hun verjaardag een persoonlijke kortingscode.",
        source: "https://www.parfumdreams.nl/Newsletter",
      },
      {
        text:
          "Laat je Parfumdreams binnen 14 dagen na ontvangst weten dat je van de aankoop afziet, dan betaalt de winkel de kosten van het terugsturen.",
        source: "https://www.parfumdreams.nl/verbruikersinformatie1",
      },
      {
        text:
          "Bij je bestelling kun je gratis monsters krijgen.",
        source: "https://www.parfumdreams.nl/",
      },
    ],
    checked: "2026-12-25",
  },
  "kosso-nutrition": {
    about:
      "Kosso Nutrition is een Nederlandse webshop voor sportsupplementen, zoals pre-workout, proteïne, creatine, vitamines en mass gainers, aangevuld met voeding, drinken en kleding. Op de site staat ook een gratis generator voor een voedings- en trainingsplan.",
    shipping: {
      text: "Verzenden kost €5,95; vanaf €70 is het gratis. Bestel je voor 23:30, dan heb je het binnen 1 tot 2 werkdagen (DHL).",
      source: "https://kossonutrition.nl/pages/shipping-policy",
    },
    returns: {
      text: "Een retour meld je binnen 14 dagen na ontvangst aan; daarna heb je 14 dagen om het pakket terug te sturen.",
      source: "https://kossonutrition.nl/pages/shipping-policy",
    },
    savings: [
      {
        text: "Vraag je per e-mail een persoonlijk supplementenplan aan, dan krijg je 10% korting op je eerste bestelling.",
        source: "https://kossonutrition.nl/",
      },
      {
        text: "Met het gratis spaarprogramma krijg je 3 punten per euro; 100 punten is €1 korting en punten verlopen niet.",
        source: "https://kossonutrition.nl/pages/loyalty",
      },
    ],
    checked,
  },
  "ideal-of-sweden": {
    about:
      "IDEAL of Sweden is een Zweeds merk voor telefoonaccessoires, met hoesjes voor iPhone en Samsung Galaxy, screenprotectors, MagSafe-accessoires, AirPods-hoesjes, opladers en powerbanks, en horlogebandjes voor onder meer Apple Watch.",
    savings: [
      {
        text: "Word lid van Club IDEAL, dan krijg je 10% korting op je eerste aankoop en 100 punten als welkomstcadeau.",
        source: "https://idealofsweden.nl/",
      },
      {
        text: "In de outlet vind je afgeprijsde artikelen.",
        source: "https://idealofsweden.nl/",
      },
    ],
    checked,
  },
  orangebag: {
    about:
      "Orangebag is een Nederlandse online modeboetiek voor dames en heren, met kleding, schoenen, accessoires, lingerie, badmode en cosmetica van meer dan 130 merken.",
    shipping: {
      text: "Verzenden kost €4,95. Bestel je op een werkdag voor 21:45, dan gaat het dezelfde dag de deur uit.",
      source: "https://www.orangebag.nl/nl/veelgestelde-vragen/verzenden",
    },
    returns: {
      text: "Je kunt binnen 30 dagen retourneren; €4,95 retourkosten gaan van je terugbetaling af. Ruilen is gratis.",
      source: "https://www.orangebag.nl/nl/veelgestelde-vragen/retourneren",
    },
    savings: [
      {
        text: "In de Orange Club krijg je 5% bonus op de nieuwe collectie, die je kunt omzetten in een voucher.",
        source: "https://www.orangebag.nl/nl/veelgestelde-vragen/loyalty-programma",
      },
    ],
    checked,
  },
  "levi-s": {
    about:
      "Levi's is een Amerikaans kledingmerk uit San Francisco, bekend van de 501-jeans. Het verkoopt jeans, jassen, T-shirts en accessoires voor heren, dames en kinderen.",
    shipping: {
      text:
        "Standaard verzenden met PostNL kost €5,99 en duurt 2 tot 3 werkdagen; express met UPS kost €9,99.",
      source: "https://www.levi.com/NL/nl_NL/info/shipping",
    },
    returns: {
      text:
        "Je kunt binnen 28 dagen na bezorging gratis retourneren.",
      source: "https://www.levi.com/NL/nl_NL/legal/terms-and-conditions",
    },
    savings: [
      {
        text:
          "Nieuwe abonnees op de nieuwsbrief krijgen 10% korting.",
        source: "https://www.levi.com/NL/nl_NL/legal/terms-and-conditions",
      },
    ],
    checked: "2026-11-27",
  },
  nike: {
    about:
      "Nike is een Amerikaans sportmerk uit Oregon dat schoenen, kleding en accessoires maakt voor hardlopen, voetbal, basketbal, training en vrije tijd, met bekende lijnen als Air Max, Air Force 1 en Jordan.",
    shipping: {
      text:
        "Verzenden kost €5 en duurt meestal 2 tot 6 werkdagen; ophalen in een deelnemende Nike Store is gratis. Voor Nike Members is verzenden gratis vanaf €50 en voor gasten vanaf €99, gerekend na aftrek van korting.",
      source: "https://www.nike.com/nl/help/a/verzending-levering",
    },
    returns: {
      text:
        "Je kunt de meeste artikelen binnen 30 dagen gratis retourneren. Nike By You-sneakers en Jersey By You-shirts kun je niet retourneren.",
      source: "https://www.nike.com/nl/help/a/retourbeleid",
    },
    savings: [
      {
        text:
          "Nike geeft promotiecodes en exclusieve aanbiedingen alleen aan members. Meld je als member aan voor de nieuwsbrief, dan hoor je wanneer er een sale of promotie is.",
        source: "https://www.nike.com/nl/promo-code",
      },
      {
        text:
          "Members krijgen rond hun verjaardag 25% korting op één online bestelling van niet-afgeprijsde producten, 30 dagen geldig. Word daarvoor minstens 10 dagen voor je verjaardag member en sta marketingberichten van Nike toe.",
        source: "https://www.nike.com/nl/help/a/verjaardag-promo-voorwaarden",
      },
      {
        text:
          "Docenten, hulpverleners en zorgprofessionals krijgen 5% korting op niet-afgeprijsde artikelen vanaf €50. Je laat je beroep controleren via SheerID en krijgt dan een code.",
        source: "https://www.nike.com/nl/help/a/community-promo-terms",
      },
      {
        text:
          "Nike heeft een vaste salepagina. Daar kun je filteren op de hoogte van de korting, bijvoorbeeld 40-50% of 50% of meer.",
        source: "https://www.nike.com/nl/w/sale-3yaep",
      },
    ],
    checked: "2026-12-25",
  },
  donnay: {
    about:
      "Donnay is een sport- en vrijetijdsmerk dat in 1910 begon met houten tennisrackets. Tegenwoordig verkoopt het basics zoals joggingpakken, shirts en shorts voor dames, heren en kinderen.",
    shipping: {
      text: "Verzenden binnen Nederland en België is gratis vanaf €50. Daaronder betaal je €6,95 (Nederland) of €7,95 (België). Bestel je op een werkdag voor 13:00, dan is het de volgende werkdag in huis.",
      source: "https://www.donnay.nl/service/shipping-returns/",
    },
    returns: {
      text: "Je hebt 14 dagen om te retourneren. Retourneren kost €1,99 per retour, de eerste omruiling is gratis.",
      source: "https://www.donnay.nl/service/shipping-returns/",
    },
    checked,
  },
  dryze: {
    about:
      "Dryze is een Nederlands merk uit Oosterhout dat haarstylingapparaten voor vrouwen verkoopt, zoals een airstyler en stijltangen, plus haarverzorging.",
    shipping: {
      text: "Verzenden binnen Nederland en België is gratis vanaf €50, altijd met track & trace. Bestel je op een werkdag voor 23:00, dan wordt het de volgende dag geleverd.",
      source: "https://dryze.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt 30 dagen risicovrij testen en gratis retourneren met een retourlabel. Op de apparaten zit 2 jaar garantie.",
      source: "https://dryze.nl/policies/refund-policy",
    },
    checked,
  },
  cheapfixit: {
    about:
      "Cheapfixit verkoopt refurbished zakelijke laptops van onder meer HP, Dell, Lenovo en Microsoft. Elke laptop wordt getest en gereinigd. Het bedrijf begon als reparatiewerkplaats en heeft een winkel in Werkendam.",
    shipping: {
      text: "Verzenden is gratis door heel Nederland. Bestel je voor 17:00 en is het op voorraad, dan wordt het dezelfde dag verzonden.",
      source: "https://www.cheapfixit.nl/pages/verzending",
    },
    returns: {
      text: "Je hebt 30 dagen bedenktijd en 24 maanden garantie. Het geld staat binnen 5 werkdagen na ontvangst van de retour terug.",
      source: "https://www.cheapfixit.nl/pages/retourneren",
    },
    checked,
  },
  "the-jeweller": {
    about:
      "The Jeweller is een online juwelier die in 1993 begon als familiebedrijf met twee winkels. Je koopt er gouden en zilveren sieraden, trouwringen en horloges, ook met gravure.",
    shipping: {
      text: "Verzenden binnen Nederland kost €5,90; vanaf €100 is het gratis. Bestel je op een werkdag voor 14:00, dan gaat het dezelfde dag op de post (artikelen die direct leverbaar zijn).",
      source: "https://www.thejewellershop.com/nl/informatie/verzending-en-levering",
    },
    returns: {
      text: "Je hebt 14 dagen om te retourneren. Sieraden met gravure of op maat gemaakt kun je niet terugsturen.",
      source: "https://www.thejewellershop.com/nl/service/retouren",
    },
    checked,
  },
  parfumbella: {
    about:
      "Parfumbella is een webshop met originele merkparfums voor dames en heren, plus make-up, nichegeuren en Arabische geuren.",
    shipping: {
      text: "Verzenden is gratis vanaf €50.",
      source: "https://www.parfumbella.nl/",
    },
    returns: {
      text: "Je kunt binnen 30 dagen retourneren als het product ongebruikt is, in de originele verpakking zit en de zegel nog heel is. De retourzending betaal je zelf.",
      source: "https://www.parfumbella.nl/retourneren/",
    },
    checked,
  },
  vevor: {
    about:
      "Vevor verkoopt gereedschap, machines en producten voor huis, tuin en werkplaats, zoals trolleys, ladders en opritten, tegen lage prijzen.",
    shipping: {
      text: "Bezorging is gratis.",
      source: "https://www.vevor.nl/cart",
    },
    returns: {
      text: "Je kunt binnen 30 dagen retourneren en je krijgt 12 maanden garantie.",
      source: "https://www.vevor.nl/cart",
    },
    checked,
  },
  kidzincolor: {
    about:
      "Kidzincolor is een Nederlandse webshop in Lemmer met kinderproducten met naam of opdruk, zoals knuffels, shoppers, mutsen, treintjes en etuis.",
    shipping: {
      text: "Verzenden is gratis vanaf €60 in Nederland en vanaf €75 in België. Normale levering duurt 2 tot 3 werkdagen.",
      source: "https://kidzincolor.com/klantenservice/",
    },
    returns: {
      text: "Je hebt 14 dagen om te annuleren en daarna nog 14 dagen om te retourneren. De retourkosten (circa €7,25 per pakket) betaal je zelf. Gepersonaliseerde items kun je niet retourneren.",
      source: "https://kidzincolor.com/retour-beleid-klachtenregeling/",
    },
    checked,
  },
  beddies: {
    about:
      "Beddies is een webshop uit Groningen voor kinderkamers, met hoogslapers, kinderbedden, kasten en bureaus van merken als Quax, Lifetime, Vipack en Flexa.",
    shipping: {
      text: "Bezorging in Nederland en België is gratis vanaf €50.",
      source: "https://www.beddies.nl/",
    },
    returns: {
      text: "Je meldt een retour binnen 14 dagen na ontvangst aan en hebt daarna 14 dagen om het terug te sturen. De retourkosten betaal je zelf. Al gemonteerde producten kun je niet retourneren.",
      source: "https://www.beddies.nl/retourneren/",
    },
    checked,
  },
  // --- Toegevoegd op 30 november 2026 -------------------------------------------------------
  // Verzending, retour en besparen: opgezocht op de site van het merk en daarna per feit
  // gecontroleerd of elk bedrag en elke termijn letterlijk op de bronpagina staat. De zin onder
  // 'about' beschrijft alleen wat het merk verkoopt; bij merken zonder bron is die zin geschreven
  // op basis van algemene kennis over het merk.
  "16-08": {
    about:
      "16/08 verkoopt kleding voor mannen en vrouwen, zoals jassen, knitwear, shirts, jeans en sportkleding. Ook zijn er cadeaubonnen.",
    shipping: {
      text: "De levertijd is 1 tot 2 werkdagen.",
      source: "https://www.1608wear.com/policies/shipping-policy",
    },
    returns: {
      text: "Je hebt 14 dagen vanaf de verzenddatum om te retourneren. Bij terugbetaling naar je oorspronkelijke betaalmethode zijn de retourkosten €5,50 binnen Nederland.",
      source: "https://1608wear.com/pages/retouren",
    },
    checked: "2026-11-30",
  },
  aaiko: {
    about:
      "Aaiko is een modemerk voor vrouwen en meisjes met onder meer blouses, jassen, broeken, jurken en knitwear. Ook zijn er accessoires en een cadeaubon.",
    shipping: {
      text: "Verzenden naar Nederland kost €3,95; vanaf €75 is het gratis. Levering duurt 1 tot 2 werkdagen.",
      source: "https://aaiko.com/pages/shipping",
    },
    returns: {
      text: "Je hebt 14 dagen na ontvangst om te retourneren. Retourneren binnen Nederland en België kost €3,95.",
      source: "https://aaiko.com/pages/returns",
    },
    savings: [
      {
        text: "Met een aanmelding voor de nieuwsbrief krijg je €10 korting op je eerste bestelling.",
        source: "https://aaiko.com/",
      },
    ],
    checked: "2026-11-30",
  },
  "alix-the-label": {
    about:
      "Alix The Label verkoopt kleding, zoals truien, shirts, broeken en blazers, via een eigen webshop.",
    shipping: {
      text: "Vanaf €150 is verzenden binnen Nederland gratis.",
      source: "https://www.alixthelabel.com/customer-service",
    },
    returns: {
      text: "Je hebt 14 dagen om te retourneren en betaalt de portokosten van de retour zelf. Ruilen kan op dit moment niet.",
      source: "https://www.alixthelabel.com/customer-service",
    },
    checked: "2026-11-30",
  },
  appelhoes: {
    about:
      "Appelhoes verkoopt hoesjes en accessoires voor Apple-apparaten, vooral iPhone-hoesjes. Ook zijn er universele en waterdichte hoesjes en telefoonkoorden.",
    shipping: {
      text:
        "Verzending binnen Nederland is gratis vanaf €30, daaronder betaal je €1,99. Bestel je op een werkdag voor 21:00 en is alles op voorraad, dan gaat je bestelling dezelfde dag weg.",
      source: "https://www.appelhoes.nl/verzending",
    },
    returns: {
      text:
        "Je hebt 60 dagen bedenktijd na ontvangst en binnen Nederland kun je één keer gratis omruilen. Wil je je geld terug, dan kost de retour €3,50 voor een brievenbuspakket of €7,00 voor een pakket.",
      source: "https://www.appelhoes.nl/retour",
    },
    savings: [
      {
        text:
          "Met een gratis account spaar je 1 Appelpunt per euro, en 10 punten zijn €1 korting waard op een volgende bestelling. De punten blijven 12 maanden geldig.",
        source: "https://www.appelhoes.nl/spaarprogramma",
      },
      {
        text:
          "Schrijf je een review over een product dat je hebt gekocht, dan krijg je na goedkeuring 25 extra Appelpunten. Die zijn €2,50 korting waard op je volgende bestelling.",
        source: "https://www.appelhoes.nl/spaarprogramma",
      },
      {
        text:
          "Ophalen bij het magazijn in Maassluis is gratis. Kies tijdens het bestellen voor afhalen en wacht op de afhaalbevestiging per e-mail.",
        source: "https://www.appelhoes.nl/bestelling-ophalen-maassluis",
      },
    ],
    checked: "2026-12-25",
  },
  "athletic-bee": {
    about:
      "Athletic Bee verkoopt sportkleding, vooral voor vrouwen, zoals leggings, shorts, sportbeha's en tops. Ook zijn er tassen, sokken en andere accessoires.",
    checked: "2026-11-30",
  },
  "be-golden": {
    about:
      "Be Golden verkoopt sieraden zoals armbanden, kettingen, ringen en oorbellen. Ook zijn er accessoires, telefoonhoesjes en cadeaubonnen.",
    shipping: {
      text: "Bestel je op een werkdag voor 23:59, dan heb je je bestelling de volgende dag in huis.",
      source: "https://begoldenlabel.com/pages/verzending-levering",
    },
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst retourneren of ruilen, als de artikelen ongebruikt zijn.",
      source: "https://begoldenlabel.com/pages/ruilen-retourneren",
    },
    checked: "2026-11-30",
  },
  "beter-bed": {
    about:
      "Beter Bed verkoopt matrassen, bedden, boxsprings, kussens, dekbedden en slaapkamermeubels.",
    returns: {
      text: "Je kunt een online bestelling tot 14 dagen na levering ontbinden. Een retourzending per post kost €5,95; ophalen door Beter Bed kost €99.",
      source: "https://www.beterbed.nl/retourneren",
    },
    checked: "2026-11-30",
  },
  "bjorn-borg": {
    about:
      "Björn Borg verkoopt sportkleding, ondergoed, schoenen, tassen en accessoires voor mannen, vrouwen en kinderen. Ook zijn er badkleding en pyjama's.",
    returns: {
      text: "Retourneren kan binnen 30 dagen. Er worden €3,95 retourkosten in rekening gebracht.",
      source: "https://www.bjornborg.com/nl/faq/retour-and-terugbetalin/",
    },
    savings: [
      {
        text: "Met een aanmelding voor e-mailupdates krijg je 10% korting. Dit geldt alleen voor producten tegen de normale prijs.",
        source: "https://www.bjornborg.com",
      },
    ],
    checked: "2026-11-30",
  },
  "blue-tomato": {
    about:
      "Blue Tomato is een webshop voor snowboarden, skiën, surfen en skaten, met de bijbehorende kleding en schoenen.",
    checked: "2026-11-30",
  },
  "by-bcm": {
    about:
      "By BCM verkoopt zilveren sieraden zoals oorbellen, kettingen, armbanden, ringen en bedels. Je kunt ook zelf sieraden samenstellen.",
    shipping: {
      text: "Vanaf €50 is verzenden gratis.",
      source: "https://bybcm.nl/pages/verzending-en-retourneren",
    },
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst retourneren, op eigen kosten. Het retourtarief voor Nederland is €3,20 en wordt ingehouden bij de terugbetaling.",
      source: "https://bybcm.nl/pages/verzending-en-retourneren",
    },
    savings: [
      {
        text: "Met een aanmelding voor de nieuwsbrief krijg je 15% welkomstkorting.",
        source: "https://bybcm.nl/",
      },
    ],
    checked: "2026-11-30",
  },
  "city-game": {
    about:
      "City Game verkoopt speurtochten en stadsspellen die je zelf in een stad speelt, bijvoorbeeld in Rotterdam en Maastricht.",
    checked: "2026-11-30",
  },
  "clay-and-glow": {
    about:
      "Clay and Glow verkoopt huidverzorging en make-up, zoals kleimaskers, serums, reinigers en zonnebrand.",
    returns: {
      text: "Je hebt 60 dagen om te retourneren, ook als je het product hebt gebruikt. Het product moet dan nog minstens voor de helft vol zijn. De retourkosten zijn voor eigen rekening.",
      source: "https://clayandglow.com/policies/refund-policy",
    },
    checked: "2026-11-30",
  },
  "clean-nutrition": {
    about:
      "Clean Nutrition verkoopt sportsupplementen en sportvoeding, zoals eiwitpoeder, creatine en pre-workouts. Ook staan er kleding en coachingpakketten in het aanbod.",
    shipping: {
      text: "Vanaf €75 is verzenden gratis. Een bestelling wordt bezorgd door PostNL, meestal de volgende werkdag. Onder €60 betaal je €6,95 en tussen €60 en €75 betaal je €3,95.",
      source: "https://cnsupplements.com/pages/verzending",
    },
    returns: {
      text: "Je hebt 14 dagen bedenktijd. Supplementen kun je alleen ongeopend terugsturen. De verzending van de retour betaal je zelf.",
      source: "https://cnsupplements.com/pages/retourneren",
    },
    savings: [
      {
        text: "Met het Goudstaven-programma verdien je punten bij elke bestelling, die je kunt inwisselen voor rewards.",
        source: "https://cnsupplements.com/",
      },
    ],
    checked: "2026-11-30",
  },
  clearsmile: {
    about:
      "Clearsmile verkoopt producten voor tanden bleken en mondverzorging, zoals whitening strips, serums, tandpasta, mondwater en een 5-in-1-tandenborstel. Het bedrijf zit in Zoetermeer en verkoopt via de eigen webshop.",
    shipping: {
      text:
        "Verzending is gratis vanaf €39,90. Bestel je voor 22:00, dan wordt je bestelling dezelfde dag verzonden en de volgende dag bezorgd met PostNL.",
      source: "https://clearsmile.nl/pages/veelgestelde-vragen",
    },
    returns: {
      text:
        "Je hebt 14 dagen om te retourneren, maar alleen ongeopende artikelen in de originele verpakking mogen terug. De retour kost €6,95 en dat bedrag gaat van je terugbetaling af.",
      source: "https://clearsmile.nl/pages/veelgestelde-vragen",
    },
    savings: [
      {
        text:
          "Wil je de PAP+ Whitening Strips eerst proberen, dan is er een Try Me Pack van €9,95. De gewone verpakking kost €29,95.",
        source: "https://clearsmile.nl/",
      },
    ],
    checked: "2026-12-25",
  },
  dreaver: {
    about:
      "Dreaver verkoopt loopbanden voor thuis, zoals de Elevate Pro, Motion Pro en Climb One. Daarnaast zijn er accessoires en massageproducten.",
    returns: {
      text: "Je hebt 30 dagen om je aankoop zonder reden te annuleren, gerekend vanaf ontvangst. Het product mag niet beschadigd of zichtbaar gebruikt zijn.",
      source: "https://dreaver.nl/pages/herroepingsrecht-retourbeleid",
    },
    checked: "2026-11-30",
  },
  "drks-online": {
    about:
      "DRKS verkoopt sieraden en accessoires, waaronder bruidssieraden, sieraden voor kinderen en cadeaus die je kunt graveren.",
    shipping: {
      text: "Verzenden kost €2,99; vanaf €49,99 is het gratis. Bestel je op een werkdag voor 17:15 uur, dan wordt je pakket de volgende dag bezorgd.",
      source: "https://www.drksonline.com/bestellen-levering",
    },
    returns: {
      text: "Je kunt binnen 14 dagen retourneren. De verzendkosten van de retour krijg je niet terug. Gegraveerde of gepersonaliseerde producten kun je niet retourneren.",
      source: "https://www.drksonline.com/bestellen-levering",
    },
    savings: [
      {
        text: "Met een aanmelding voor de nieuwsbrief krijg je 15% korting op je eerste bestelling.",
        source: "https://www.drksonline.com/",
      },
    ],
    checked: "2026-11-30",
  },
  earkings: {
    about:
      "Earkings verkoopt woon- en gebruiksartikelen, zoals kluizen, stofzuigers, elektronica en zwangerschapskussens.",
    shipping: {
      text: "De levertijd is meestal 1 tot 2 werkdagen.",
      source: "https://earkings.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 30 dagen na aankoop een retour aanvragen.",
      source: "https://earkings.nl/policies/refund-policy",
    },
    savings: [
      {
        text: "Met een aanmelding voor de nieuwsbrief krijg je 10% korting.",
        source: "https://earkings.nl/",
      },
    ],
    checked: "2026-11-30",
  },
  esn: {
    about:
      "ESN verkoopt supplementen voor fitness en krachtsport, zoals eiwitpoeder, creatine, vitamines en pre-workouts. Daarnaast zijn er snacks, shakers en kleding.",
    checked: "2026-11-30",
  },
  finaste: {
    about:
      "Finaste verkoopt sieraden en accessoires, zoals oorbellen, kettingen, armbanden en ringen. Je kunt ook graveerbare sieraden en telefoonkoordjes kopen.",
    shipping: {
      text: "Verzenden kost €2,99; vanaf €49,99 is het gratis. Bestel je op een werkdag voor 17:15 uur, dan wordt je bestelling de volgende dag bezorgd.",
      source: "https://www.finaste.nl/bestellen-levering",
    },
    returns: {
      text: "Je kunt binnen 14 dagen retourneren. De verzendkosten van de retour krijg je niet terug.",
      source: "https://www.finaste.nl/bestellen-levering",
    },
    savings: [
      {
        text: "Met een aanmelding voor de nieuwsbrief krijg je 15% korting op je eerste bestelling.",
        source: "https://www.finaste.nl/",
      },
    ],
    checked: "2026-11-30",
  },
  firmoo: {
    about:
      "Firmoo verkoopt brillen en zonnebrillen voor dames, heren en kinderen, met optionele glazen zoals blauwlichtfilter en progressief.",
    shipping: {
      text: "Vanaf €69 is verzenden gratis.",
      source: "https://www.firmooeyewear.nl/",
    },
    returns: {
      text: "Je kunt je bril binnen 30 dagen na ontvangst omruilen of retourneren.",
      source: "https://www.firmooeyewear.nl/",
    },
    checked: "2026-11-30",
  },
  fitjeans: {
    about:
      "Fitjeans verkoopt stretch damesjeans in verschillende modellen en taillehoogtes, plus shorts, rokken en cadeaubonnen.",
    shipping: {
      text: "Verzenden naar Nederland kost €4,95 met DHL Parcel. De transittijd is 1 tot 2 dagen nadat de bestelling het magazijn verlaat. Een pakket komt uit de VS, zonder invoerrechten.",
      source: "https://www.fitjeans.com/en-us/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 30 dagen na levering retourneren. Voor Nederland wordt €6,95 voor het retourlabel van je terugbetaling afgetrokken.",
      source: "https://www.fitjeans.com/en-us/policies/refund-policy",
    },
    checked: "2026-11-30",
  },
  "fitt-wear": {
    about:
      "FITT Wear is een Nederlandse webshop voor fitness- en yogakleding voor vrouwen, zoals leggings, shorts, sportbeha's en hoodies.",
    shipping: {
      text:
        "Verzending is gratis boven €75, daaronder betaal je €5,95. De grens van €75 geldt ook voor wat je na een retour overhoudt.",
      source: "https://fittwear.nl/verzenden/",
    },
    returns: {
      text:
        "Je kunt je bestelling binnen 30 dagen na verzending terugsturen. Met een FITT-retourlabel via een DHL-punt kost dat €5,00, en omruilen kan niet.",
      source: "https://fittwear.nl/retour/",
    },
    savings: [
      {
        text:
          "In het menu staat een vaste salepagina met afgeprijsde kleding, zoals leggings, shirts, hoodies en joggers.",
        source: "https://fittwear.nl/sale/",
      },
      {
        text:
          "Stuur je meerdere bestellingen terug, dan mag dat in één pakket. Je hebt dan maar één retourlabel nodig.",
        source: "https://fittwear.nl/retour/",
      },
    ],
    checked: "2026-12-25",
  },
  flowsteam: {
    about:
      "Flowsteam verkoopt kledingstomers, stoomreinigers en accessoires zoals microvezeldoekjes en een vloerkop.",
    shipping: {
      text: "Bestellingen naar Nederland, België, Duitsland en Frankrijk boven €20 verzendt Flowsteam gratis. Bestel je vóór 23:00 uur, dan is je pakket de volgende dag bij je.",
      source: "https://flowsteam.nl/pages/bestelling-levering",
    },
    returns: {
      text: "Je hebt 30 dagen om de kledingstomer te retourneren of om te ruilen. Vanuit Nederland en België retourneer je gratis.",
      source: "https://flowsteam.nl/pages/return-exchange",
    },
    checked: "2026-11-30",
  },
  geurwolkje: {
    about:
      "Geurwolkje verkoopt aroma diffusers, etherische oliën, huidverzorging en huisgeuren zoals kamersprays, kaarsen en wierook.",
    shipping: {
      text: "Verzenden naar Nederland kost €5,95; vanaf €30 is het gratis. Bestel je op een werkdag vóór 23.30 uur, dan komt je bestelling de volgende werkdag.",
      source: "https://geurwolkje.nl/pages/klantenservice",
    },
    returns: {
      text: "Een diffuser kun je binnen 30 dagen na ontvangst retourneren als je hem niet gebruikt hebt. De kosten van de retourzending betaal je zelf.",
      source: "https://geurwolkje.nl/pages/klantenservice",
    },
    checked: "2026-11-30",
  },
  gimber: {
    about:
      "Gimber verkoopt alcoholvrije gemberdrankjes, zoals gemberconcentraat in flessen en drinkklare blikjes.",
    shipping: {
      text: "Verzenden naar Nederland is gratis vanaf €59.",
      source: "https://gimber.com/nl-nl/policies/shipping-policy",
    },
    returns: {
      text: "Je mag je bestelling binnen 14 dagen na levering retourneren. De fles moet nog verzegeld zijn en de retourkosten zijn voor jou.",
      source: "https://gimber.com/nl-nl/policies/refund-policy",
    },
    checked: "2026-11-30",
  },
  "google-ai": {
    about:
      "Google AI Pro is een betaald abonnement van Google met uitgebreidere toegang tot Gemini in de apps van Google en extra cloudopslag.",
    savings: [
      {
        text:
          "Voltijdstudenten in het hoger onderwijs kunnen Google AI Pro met korting krijgen, maximaal 4 jaar achter elkaar. Aanmelden gaat via one.google.com/ai-student; daar controleert SheerID of je student bent.",
        source: "https://support.google.com/googleone/answer/17422238?hl=nl",
      },
      {
        text:
          "Voltijdstudenten in het hoger onderwijs kunnen ook 12 maanden gratis Google AI Plus met 400 GB opslag krijgen. Daarna gaat het automatisch over in een betaald abonnement; je krijgt daar eerst een melding van.",
        source: "https://support.google.com/googleone/answer/17422238?hl=nl",
      },
      {
        text:
          "Je kunt Google AI Pro delen met maximaal 5 gezinsleden. Zij krijgen zonder extra kosten toegang tot AI-voordelen.",
        source: "https://one.google.com/about/google-ai-plans/?hl=nl&gl=NL",
      },
    ],
    checked: "2026-12-25",
  },
  gripgrab: {
    about:
      "GripGrab verkoopt fietskleding en accessoires, zoals handschoenen, overschoenen, jerseys, jassen en sokken.",
    shipping: {
      text: "Verzenden binnen de EU is gratis vanaf €50. Daaronder hangen de kosten af van je bezorgmethode.",
      source: "https://www.gripgrab.com/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 30 dagen na ontvangst retourneren voor terugbetaling. Retourneren vanuit EU-landen is gratis.",
      source: "https://www.gripgrab.com/pages/returns-refunds-2023",
    },
    savings: [
      {
        text: "Met een aanmelding voor de nieuwsbrief krijg je 10% korting op je eerste bestelling.",
        source: "https://www.gripgrab.com/",
      },
    ],
    checked: "2026-11-30",
  },
  "guts-gusto": {
    about:
      "Guts & Gusto is een modemerk met het hoofdkantoor in Enschede. Het begon in 2007 met één winkel en heeft nu 14 winkels in Nederland en een webshop. Je koopt er dameskleding zoals tops, broeken, jurken en jeans, en ook schoenen, sieraden en accessoires.",
    shipping: {
      text:
        "Verzenden binnen Nederland kost €4,95 per bestelling; vanaf €75 is het gratis.",
      source: "https://www.gutsgusto.com/nl/service/verzending/wat-zijn-jullie-verzendkosten",
    },
    returns: {
      text:
        "Meld je retour binnen 14 dagen na ontvangst aan. Gebruik je het retourlabel, dan gaat er €5 van je terugbetaling af.",
      source: "https://www.gutsgusto.com/nl/service/retourneren/hoe-retourneer-ik-een-item",
    },
    savings: [
      {
        text:
          "Een online bestelling kun je ook terugbrengen naar een van de winkels. Dat scheelt verzendkosten en je hoeft de retour niet vooraf aan te melden.",
        source: "https://www.gutsgusto.com/nl/service/retourneren/kan-ik-een-retour-ook-afgeven-in-de-winkel",
      },
      {
        text:
          "Guts & Gusto heeft het hele jaar door een salepagina, meestal met 30% tot 70% korting.",
        source: "https://www.gutsgusto.com/nl/sale",
      },
      {
        text:
          "Kies bij het afrekenen voor ophalen in de winkel en Shop Checkout, dan betaal je pas in de winkel (tot €250). Je rekent alleen de items af die je meeneemt.",
        source: "https://www.gutsgusto.com/nl/service/bestellen/kan-ik-mijn-bestelling-ophalen-en-betalen-in-de-winkel",
      },
      {
        text:
          "Ben je je kortingscode vergeten in te vullen, mail dan naar info@gutsgusto.com; de klantenservice helpt je verder.",
        source: "https://www.gutsgusto.com/nl/service/bestellen/ik-ben-mijn-kortingscode-vergeten-te-gebruiken-wat-nu",
      },
    ],
    checked: "2026-12-25",
  },
  gymshark: {
    about:
      "Gymshark verkoopt sportkleding voor mannen en vrouwen, zoals tops, shorts, leggings en hoodies, plus tassen en accessoires.",
    shipping: {
      text: "Verzenden naar Nederland kost €5,50 (levering in 4 tot 6 werkdagen); vanaf €55 is het gratis.",
      source: "https://support.gymshark.com/en-GB/article/delivery-information",
    },
    returns: {
      text: "Je hebt 30 dagen na levering om een product te retourneren. Voor aankopen tussen 1 november 2026 en 1 januari 2027 kan dat tot 31 januari 2027.",
      source: "https://support.gymshark.com/en-GB/article/returns-policy",
    },
    checked: "2026-11-30",
  },
  haarshop: {
    about:
      "Haarshop is een webshop voor haarverzorging en beautyproducten.",
    checked: "2026-11-30",
  },
  heine: {
    about:
      "Heine verkoopt damesmode, schoenen, accessoires en woonproducten.",
    shipping: {
      text:
        "Verzending kost €5,59 per bestelling en €19,99 voor omvangrijke artikelen. Zijn alle artikelen leverbaar, dan worden ze binnen ongeveer 3 tot 5 dagen verstuurd.",
      source: "https://www.heine-shop.nl/content/klantenservice/klantenservice-veelgestelde-vragen-bezorgen",
    },
    returns: {
      text:
        "Je kunt tot 100 dagen na ontvangst melden dat je iets terugstuurt en hebt daarna 14 dagen om het te versturen. Kleinere artikelen stuur je zonder postzegel terug via een PostNL-servicepunt.",
      source: "https://www.heine-shop.nl/content/klantenservice/retourneren",
    },
    savings: [
      {
        text:
          "Voor eenmalig €9,98 betaal je 365 dagen geen verzendkosten op je volgende bestellingen, zonder minimumbedrag. Je koopt dit samen met een artikel; het geldt voor standaardleveringen zonder toeslag en stopt vanzelf.",
        source: "https://www.heine-shop.nl/content/klantenservice/geenverzendkosten",
      },
      {
        text:
          "Op de vaste salepagina staan afgeprijsde mode, woonartikelen, schoenen en accessoires.",
        source: "https://www.heine-shop.nl/sale",
      },
    ],
    checked: "2026-12-25",
  },
  "holland-barret": {
    about:
      "Holland & Barrett verkoopt vitamines, voedingssupplementen, natuurvoeding en verzorgingsproducten.",
    checked: "2026-11-30",
  },
  jardinvue: {
    about:
      "Jardinvue verkoopt dameskleding en accessoires, zoals jurken, tops en tassen, via een webshop.",
    checked: "2026-11-30",
  },
  jeulia: {
    about:
      "Jeulia verkoopt sieraden, zoals ringen, kettingen, armbanden en oorbellen.",
    checked: "2026-11-30",
  },
  joybuy: {
    about:
      "Joybuy is een webwinkel met een breed assortiment, van elektronica en huishoudelijke apparaten tot meubels, beauty, speelgoed, sport en supermarktproducten.",
    shipping: {
      text: "Bij in aanmerking komende bestellingen is bezorgen gratis, zonder minimumbedrag.",
      source: "https://www.joybuy.nl/",
    },
    savings: [
      {
        text: "Als je je registreert, krijg je een extra bonus van €5.",
        source: "https://www.joybuy.nl/",
      },
    ],
    checked: "2026-11-30",
  },
  "just-padel": {
    about:
      "Just Padel is een webshop voor padelspullen, zoals rackets, kleding, tassen, schoenen, ballen en accessoires van verschillende merken.",
    returns: {
      text: "Je meldt je retour binnen 14 dagen na ontvangst aan en hebt daarna nog 14 dagen om het product terug te sturen. De retourkosten zijn voor jou en bedragen minimaal €4,95.",
      source: "https://justpadel.com/pages/retourbeleid",
    },
    checked: "2026-11-30",
  },
  "kings-of-indigo": {
    about:
      "Kings of Indigo verkoopt denimkleding, zoals jeans en jassen, plus tops, buitenkleding en accessoires voor dames en heren.",
    savings: [
      {
        text: "Met een aanmelding voor de nieuwsbrief krijg je 10% korting.",
        source: "https://kingsofindigo.com/pages/newsletter-subscription",
      },
    ],
    checked: "2026-11-30",
  },
  koffievoordeel: {
    about:
      "Koffievoordeel is een webshop voor koffie: bonen, gemalen koffie, cups en pads, onder meer geschikt voor Nespresso, Dolce Gusto en Senseo.",
    shipping: {
      text:
        "Vanaf €50 is bezorgen gratis. Daaronder betaal je €4,99 bezorgkosten.",
      source: "https://koffievoordeelnlfaq.dixa.help/nl/article/dbd69f-wat-is-het-minimale-bedrag-voor-gratis-verzending",
    },
    returns: {
      text:
        "Je kunt je bestelling binnen 14 dagen na ontvangst herroepen en terugsturen. De kosten van het terugsturen betaal je zelf.",
      source: "https://koffievoordeelnlfaq.dixa.help/nl/article/115802-hoe-werkt-het-herroepingsrecht",
    },
    savings: [
      {
        text:
          "Met een koffieabonnement krijg je elke 3 maanden koffie met tot 20% extra korting en gratis bezorging. Je kunt altijd pauzeren of stoppen.",
        source: "https://www.koffievoordeel.nl/abonnement",
      },
      {
        text:
          "Vind je de koffie niet lekker, dan kun je hem ruilen of je geld terugkrijgen. Meld dit eerst bij de klantenservice.",
        source: "https://www.koffievoordeel.nl/garanties",
      },
      {
        text:
          "Op de vaste uitverkooppagina staan koffies die uit het assortiment gaan of korter houdbaar zijn. Deze producten vallen buiten de tevredenheidsgarantie.",
        source: "https://www.koffievoordeel.nl/uitverkoop",
      },
    ],
    checked: "2026-12-25",
  },
  "label-by-ieza": {
    about:
      "Label by Ieza verkoopt dameskleding, sieraden en accessoires zoals tassen, riemen en sjaals.",
    shipping: {
      text: "Verzenden naar Nederland kost €6,95; vanaf €75 is het gratis. Je krijgt je bestelling binnen 1 tot 3 werkdagen.",
      source: "https://labelbyieza.com/policies/shipping-policy",
    },
    returns: {
      text: "Je hebt 14 dagen na ontvangst om te retourneren. De retourkosten zijn voor jou.",
      source: "https://labelbyieza.com/policies/refund-policy",
    },
    savings: [
      {
        text: "Met een aanmelding krijg je 15% korting op je eerste bestelling.",
        source: "https://labelbyieza.com/",
      },
    ],
    checked: "2026-11-30",
  },
  "lampen-licht": {
    about:
      "Lampenlicht is een webshop voor lampen en verlichting voor binnen en buiten.",
    checked: "2026-11-30",
  },
  large: {
    about:
      "Large verkoopt merchandise rond muziek, film, series en games, zoals bandshirts, hoodies, vinyl en figuren, plus alternatieve kleding.",
    returns: {
      text:
        "Je hebt 30 dagen om artikelen te retourneren. Het terugsturen van je pakket is gratis.",
      source: "https://www.large.nl/customer-service/frequently-asked-questions/faq-retoure.html/",
    },
    savings: [
      {
        text:
          "Large heeft een studentenkorting via ISIC.",
        source: "https://large.nl/",
      },
    ],
    checked: "2026-11-30",
  },
  lashbabe: {
    about:
      "Lashbabe verkoopt nepwimpers, zoals Fast Lashes en cluster lashes, met starterssets en wimperverzorging. Daarnaast zijn er wenkbrauw- en lipproducten.",
    shipping: {
      text: "Vanaf €50 is verzenden gratis. Met PostNL heb je je bestelling meestal binnen 1 tot 2 werkdagen.",
      source: "https://bylashbabe.com/pages/verzending-verwerking",
    },
    returns: {
      text: "Je kunt tot 14 dagen na levering retourneren. De verzendkosten van de retour zijn eerst voor jou.",
      source: "https://bylashbabe.com/pages/retouren-1",
    },
    checked: "2026-11-30",
  },
  licentie2go: {
    about:
      "Licentie2GO verkoopt softwarelicenties, zoals antivirus, Microsoft 365, Adobe en VPN's. Je krijgt de producten digitaal.",
    shipping: {
      text:
        "Producten worden digitaal geleverd en zijn direct beschikbaar nadat je betaald hebt. Bij bankoverschrijving duurt het 1 tot 2 werkdagen.",
      source: "https://licentie2go.com/bestellen-levering",
    },
    returns: {
      text:
        "Als consument kun je retourneren tot 30 dagen na aankoop, zolang je de verzegeling van de code niet hebt verbroken. Je kiest zelf: de aankoopwaarde plus 10% extra als shoptegoed, of je geld terug.",
      source: "https://licentie2go.com/retourneren",
    },
    savings: [
      {
        text:
          "Breng je via je persoonlijke link een vriend aan, dan krijg je €5 tegoed. Je vriend krijgt 10% korting op de eerste bestelling.",
        source: "https://licentie2go.com/vertel-een-vriend-programma",
      },
      {
        text:
          "Als consument kun je één keer per jaar gratis software laten installeren op 1 Windows-pc of laptop. Dit geldt niet voor besturingssystemen en zakelijke software.",
        source: "https://licentie2go.com/gratis-installatieservice",
      },
    ],
    checked: "2026-12-25",
  },
  livin24: {
    about:
      "Livin24 is een webshop voor meubels en woonaccessoires, zoals stoelen, banken, tafels, kasten en poefs.",
    shipping: {
      text:
        "In Nederland en België is bezorgen gratis vanaf €30. Onder dat bedrag betaal je €6,95 verzendkosten.",
      source: "https://www.livin24.com/service/helpcenterfaq/",
    },
    returns: {
      text:
        "Je kunt een retour binnen 30 dagen na ontvangst aanmelden, maar gemonteerde meubels en producten met gebruikssporen worden geweigerd. De retourkosten betaal je zelf en hangen af van de categorie: de meeste stoelen vallen in M, fauteuils in L en banken en kasten in XL.",
      source: "https://www.livin24.com/service/retourneren/",
    },
    savings: [
      {
        text:
          "In de outlet in Emmen staan showroommodellen en geretourneerde meubels met 50% korting; er kan schade aan zitten. Je reserveert ze online en haalt ze binnen 72 uur op.",
        source: "https://www.livin24outlet.nl/",
      },
      {
        text:
          "Op de vaste salepagina staan meubels die tijdelijk in prijs zijn verlaagd.",
        source: "https://www.livin24.com/service/kortingscodes-en-aanbiedingen/",
      },
      {
        text:
          "Twee keer per jaar houdt Livin24 de Happy Customer Days, met speciale acties.",
        source: "https://www.livin24.com/happy-customer-days/",
      },
      {
        text:
          "Een retour kost €14,95 in categorie M, €39,95 in L en €69,95 in XL. Kijk daarom voor je bestelt op de productpagina in welke categorie je meubel valt.",
        source: "https://www.livin24.com/search/retourkosten/",
      },
    ],
    checked: "2026-12-25",
  },
  lookfantastic: {
    about:
      "Lookfantastic is een online beautywinkel met huidverzorging, haarproducten, make-up, parfum en lichaamsverzorging.",
    shipping: {
      text:
        "Verzenden naar Nederland kost €3,95 en is gratis vanaf €40. De levertijd is 2 tot 4 werkdagen na verzending.",
      source: "https://www.lookfantastic.nl/c/info/delivery-information/",
    },
    returns: {
      text:
        "Je hebt 30 dagen na ontvangst van je bestelling om een retour aan te vragen. Het artikel moet ongeopend zijn met alle zegels intact; ruilen kan niet.",
      source: "https://www.lookfantastic.nl/c/info/refunds-returns/",
    },
    savings: [
      {
        text:
          "Ben je jonger dan 26, dan krijg je na controle van je leeftijd 25% plus 7% extra korting op de adviesprijs van geselecteerde producten. Dit geldt niet op sale-artikelen en cadeaubonnen en niet samen met andere aanbiedingen.",
        source: "https://secure.gocertify.me/at/lookfantastic-nl/jongeren/offer_terms",
      },
      {
        text:
          "Ben je 60 of ouder, dan krijg je na controle van je leeftijd ook 25% plus 7% extra korting op de adviesprijs van geselecteerde producten. Dit geldt niet op sale-artikelen en cadeaubonnen en niet samen met andere aanbiedingen.",
        source: "https://secure.gocertify.me/at/lookfantastic-nl/senioren/offer_terms",
      },
      {
        text:
          "Studenten vragen een persoonlijke kortingscode aan via Studentenkorting.nl, UNiDAYS of Student Beans.",
        source: "https://www.lookfantastic.nl/c/student-discount/",
      },
      {
        text:
          "Op je eerste bestelling in de app van Lookfantastic krijg je 25% korting.",
        source: "https://www.lookfantastic.nl/c/lookfantastic-app/",
      },
    ],
    checked: "2026-12-25",
  },
  losyana: {
    about:
      "Losyana verkoopt hijabs, abaya's en andere modest wear, zoals gebedskleding en burkini's, plus tassen.",
    shipping: {
      text: "Vanaf €50 is verzenden naar Nederland gratis. Bestellingen naar Nederland en België zijn meestal binnen 1 tot 3 werkdagen bezorgd.",
      source: "https://www.losyana.nl/",
    },
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst terugsturen. De kosten voor de retourzending zijn voor jou.",
      source: "https://www.losyana.nl/",
    },
    savings: [
      {
        text: "Met een aanmelding voor de nieuwsbrief krijg je 10% korting op je eerste bestelling.",
        source: "https://www.losyana.nl/",
      },
    ],
    checked: "2026-11-30",
  },
  "lounge-underwear": {
    about:
      "Lounge is een Brits merk dat ondergoed, lingerie en loungekleding verkoopt, vooral voor vrouwen.",
    checked: "2026-12-26",
  },
  malelions: {
    about:
      "Malelions is een kledingmerk met collecties voor heren, dames, junior en baby, plus sportkleding en accessoires. Je vindt er onder meer trainingspakken, hoodies, jeans en zwemkleding.",
    shipping: {
      text: "Verzenden naar Nederland kost €4,50; vanaf €75 is het gratis. Bestel je voor 21:00, dan is het pakket meestal binnen 1 tot 2 werkdagen in huis.",
      source: "https://malelions.com/pages/verzending",
    },
    returns: {
      text: "Je kunt binnen 30 dagen na ontvangst retourneren.",
      source: "https://malelions.com/pages/retourneren",
    },
    checked: "2026-11-30",
  },
  "marley-spoon": {
    about:
      "Marley Spoon bezorgt maaltijdboxen met ingrediënten en recepten aan huis. Naast de boxen is er een Markt met extra producten zoals ontbijt, snacks en drinken.",
    shipping: {
      text:
        "Bezorgen kost normaal €6,99 per box. Marley Spoon bezorgt in heel Nederland, behalve op de Waddeneilanden en in Zeeuws-Vlaanderen.",
      source: "https://marleyspoon.nl/select-plan",
    },
    returns: {
      text:
        "Maaltijdboxen stuur je niet terug, omdat het vooral verse producten zijn; is een product niet goed, dan krijg je de waarde van dat product als tegoed op je account. Je kunt per week opzeggen, uiterlijk 6 dagen voor de volgende levering.",
      source: "https://marleyspoon.nl/terms",
    },
    savings: [
      {
        text:
          "Een grotere box is meestal goedkoper per portie. Zo kost een portie €9,26 bij 2 maaltijden voor 2 personen en €4,81 bij 5 maaltijden voor 4 personen, zonder de bezorgkosten.",
        source: "https://marleyspoon.nl/select-plan",
      },
      {
        text:
          "Kies Deal-recepten: die zijn tot €1 per portie goedkoper dan de gewone gerechten.",
        source: "https://marleyspoon.nl/select-plan",
      },
      {
        text:
          "Producten uit de Markt bestel je mee met je box zonder extra bezorgkosten.",
        source: "https://marleyspoon.nl/terms",
      },
    ],
    checked: "2026-12-25",
  },
  "miss-pompadour": {
    about:
      "Miss Pompadour verkoopt muurverf, lak en verfbenodigdheden, onder meer onder het eigen merk Lekker verven.",
    shipping: {
      text: "Verzenden naar Nederland en België kost €4,90 per bestelling. Je bestelling is meestal binnen 2 tot 3 werkdagen in huis.",
      source: "https://www.misspompadour.nl/verzendvoorwaarden/",
    },
    returns: {
      text: "Je hebt na ontvangst 14 dagen om je retour te melden en daarna nog 14 dagen om het pakket terug te sturen. De kosten voor het terugsturen zijn voor jou.",
      source: "https://www.misspompadour.nl/herroepingsrecht-voor-consumenten/",
    },
    checked: "2026-11-30",
  },
  "more-nutrition": {
    about:
      "More Nutrition verkoopt eiwitproducten en producten met minder suiker, zoals eiwitpoeder, eiwitrepen en -snacks, smaakpoeders en siropen. Ook zijn er supplementen en tasterboxes.",
    savings: [
      {
        text: "Met het vriendenprogramma kun je €15 verdienen door vrienden uit te nodigen.",
        source: "https://nl.morenutrition.com/",
      },
    ],
    checked: "2026-11-30",
  },
  "my-protein-nl": {
    about:
      "Myprotein verkoopt sportvoeding zoals eiwitpoeders, creatine, aminozuren, eiwitrepen en vitamines. Ook zijn er sportkleding en accessoires voor dames en heren.",
    shipping: {
      text: "Vanaf €50 is bezorgen gratis.",
      source: "https://nl.myprotein.com/",
    },
    savings: [
      {
        text: "In de saleafdeling voor kleding is korting tot 70% mogelijk.",
        source: "https://nl.myprotein.com/",
      },
    ],
    checked: "2026-11-30",
  },
  "na-kd": {
    about:
      "NA-KD is een online modewinkel voor dames met jurken, tops, truien, jassen, broeken en zwemkleding. Ook verkoopt de winkel accessoires en schoenen.",
    shipping: {
      text:
        "Verzenden naar Nederland is gratis bij bestellingen boven €59. De actuele levertijd en kosten zie je bij het afrekenen.",
      source: "https://www.na-kd.com/nl/zoek-producten/gebreide-trui-met-omgeslagen-mouwen-zwart-1100-009617-0002",
    },
    returns: {
      text:
        "Je kunt binnen 15 dagen na ontvangst retourneren. Een retour kost €5,95, en bij 4 of meer artikelen betaal je €1 per extra artikel.",
      source: "https://www.na-kd.com/nl/klantenservice/retouren",
    },
    savings: [
      {
        text:
          "NA-KD heeft een vaste salepagina met onder meer jurken, tops, broeken, blazers en schoenen.",
        source: "https://www.na-kd.com/nl/outlet",
      },
      {
        text:
          "Heb je iets met een kortingscode gekocht en past het niet, bestel het dan opnieuw in de juiste maat. Geef de klantenservice beide bestelnummers door, dan past NA-KD de code opnieuw toe.",
        source: "https://www.na-kd.com/nl/klantenservice/retouren",
      },
    ],
    checked: "2026-12-25",
  },
  "new-york-pizza": {
    about:
      "New York Pizza is een pizzaketen waar je online pizza kunt bestellen om te laten bezorgen of af te halen.",
    shipping: {
      text:
        "Voor bezorging geldt een minimale bestelwaarde van €9,99; in buitengebieden kan dat oplopen tot €19,99. De bezorgkosten verschillen per vestiging.",
      source: "https://service.newyorkpizza.nl/hc/nl/articles/25467984800797-Wat-is-de-bezorgbijdrage",
    },
    savings: [
      {
        text:
          "Op Discount Dinsdag kost een pizza €7,99 als je hem afhaalt. Dat geldt niet voor New York Basics-pizza's en pizza's met het label ACTIE.",
        source: "https://www.newyorkpizza.nl/couponvoorwaarden",
      },
      {
        text:
          "Als member krijg je 1 pizzapunt voor elke hele euro die je via de site of app besteedt. Je punten gebruik je voor gratis producten of extra voordeel op deals.",
        source: "https://service.newyorkpizza.nl/hc/nl/articles/25454183124381-Wat-zijn-pizzapunten",
      },
      {
        text:
          "Besteed je met je account in 365 dagen minstens €125, dan word je Gold member. Je krijgt dan 25% korting op pizza en pasta, behalve op enkele actiepizza's en niet samen met andere coupons.",
        source: "https://www.newyorkpizza.nl/loyalty/voorwaarden",
      },
      {
        text:
          "Word je gratis member, dan krijg je na registratie per mail een cadeau voor je eerste bestelling.",
        source: "https://www.newyorkpizza.nl/members",
      },
    ],
    checked: "2026-12-25",
  },
  "ninja-kitchen": {
    about:
      "Ninja verkoopt keukenapparaten, zoals airfryers, blenders en multicookers.",
    checked: "2026-11-30",
  },
  kuyichi: {
    about:
      "Kuyichi is een kledingmerk met jeans, truien en T-shirts voor dames en heren, gemaakt van onder meer biologisch katoen en gerecyclede stoffen.",
    shipping: {
      text: "Verzenden binnen Nederland kost €4,95; vanaf €100 is het gratis.",
      source: "https://kuyichi.com/nl/verzending-retourneren/",
    },
    returns: {
      text: "Je kunt binnen 30 dagen na ontvangst retourneren. Een retour vanuit Nederland kost €6.",
      source: "https://kuyichi.com/nl/verzending-retourneren/",
    },
    checked: "2026-12-26",
  },
  nordvpn: {
    about:
      "NordVPN is een VPN-dienst die je internetverkeer versleutelt en je IP-adres verbergt. Je kiest uit de pakketten Basic, Complete en Ultimate Max en gebruikt één account op 10 apparaten tegelijk.",
    returns: {
      text: "Je kunt je geld binnen 30 dagen terugvragen.",
      source: "https://order.nordvpn.com/nl/payment/",
    },
    checked: "2026-12-26",
  },
  notino: {
    about:
      "Notino is een webshop voor parfum, make-up en verzorgingsproducten.",
    checked: "2026-11-30",
  },
  "olivia-kate": {
    about:
      "Olivia & Kate is een Nederlandse webshop voor mode met kleding, schoenen, accessoires en sieraden, plus cadeaus en cadeaubonnen.",
    shipping: {
      text:
        "Verzenden in Nederland kost €5,49 aan huis of €4,99 naar een afhaalpunt; vanaf €100 is het gratis, tenzij je na een retour onder dat bedrag uitkomt. Bestel je op een werkdag voor 23:59, dan wordt je bestelling dezelfde dag verzonden.",
      source: "https://oliviakate.nl/pages/veelgestelde-vragen",
    },
    returns: {
      text:
        "Je kunt binnen 14 dagen na ontvangst retourneren of ruilen; dat kost vanaf €6,95 en is gratis in de winkel in Haarlem. Artikelen uit de outlet sale kun je niet retourneren of ruilen.",
      source: "https://oliviakate.nl/pages/retour-aanmelden-olivia-kate",
    },
    savings: [
      {
        text:
          "Laat je een retour uitbetalen op een giftcard van Olivia & Kate, dan krijg je 20% extra shoptegoed en is de retour gratis. De giftcard heeft geen vervaldatum.",
        source: "https://oliviakate.nl/pages/retour-aanmelden-olivia-kate",
      },
      {
        text:
          "Met een gratis account spaar je in de O&K Member Club 1 punt per euro, die je inwisselt voor beloningen en kortingen. Punten gaan niet samen met een kortingscode.",
        source: "https://oliviakate.nl/pages/loyaliteit-programma",
      },
      {
        text:
          "Gaat je artikel binnen 48 uur na je bestelling in de sale, mail dan de webshop. Olivia & Kate kan het verschil vergoeden met een giftcard.",
        source: "https://oliviakate.nl/pages/veelgestelde-vragen",
      },
      {
        text:
          "Afgeprijsde kleding, schoenen en accessoires staan in de vaste sale. Daarnaast is er een aparte outlet sale.",
        source: "https://oliviakate.nl/",
      },
    ],
    checked: "2026-12-25",
  },
  "oner-active": {
    about:
      "Oner Active verkoopt sportkleding voor vrouwen, zoals sportbeha's, leggings, shorts, hoodies en jassen, plus accessoires.",
    returns: {
      text: "Je meldt je retour binnen 30 dagen aan. De retourkosten gaan van je terugbetaling af.",
      source: "https://eu.oneractive.com/policies/refund-policy",
    },
    savings: [
      {
        text: "Oner Active heeft een loyaliteitsclub waarin je punten spaart en voordelen krijgt.",
        source: "https://eu.oneractive.com/",
      },
    ],
    checked: "2026-11-30",
  },
  padeldirect: {
    about:
      "Het adres padeldirect.nl stuurt je automatisch door naar de padelpagina van Passa Sports (passasports.nl/padel). Je bestelt je padelspullen dan in de webshop van Passa Sports.",
    checked: "2026-12-25",
  },
  "passa-sports": {
    about:
      "Passa Sports is een webshop voor racketsporten, zoals tennis en padel.",
    checked: "2026-11-30",
  },
  picnic: {
    about:
      "Picnic is een online supermarkt in Nederland die boodschappen aan huis bezorgt en werkt met een app.",
    shipping: {
      text:
        "Bezorgen is altijd gratis en je bestelt vanaf €45. Op drukke bezorgmomenten kan het minimumbedrag hoger zijn dan op rustige; je ziet het bedrag als je een bezorgtijd kiest.",
      source: "https://picnic.app/nl/veelgestelde-vragen/",
    },
    returns: {
      text:
        "Is een product niet goed of ontbreekt het, dan meld je dat in de app en kies je voor geld terug. Dat staat binnen 3 werkdagen op je rekening.",
      source: "https://picnic.app/nl/veelgestelde-vragen/",
    },
    savings: [
      {
        text:
          "Ben je al klant, dan vind je je eigen vriendencode in de app, bij je profiel onder ‘Vriendenkorting’. Gebruikt een nieuwe klant die bij de eerste bestelling, dan krijgen jullie allebei €10 korting. Die van jou komt de dag na de bezorging per e-mail.",
        source: "https://picnic.app/nl/online-supermarkt/kortingscodes/",
      },
      {
        text:
          "Met de Bundelbonus krijg je meer korting als je meer van een product koopt. Je herkent deze producten aan de pijl omlaag naast de prijs.",
        source: "https://picnic.app/nl/veelgestelde-vragen/",
      },
      {
        text:
          "Met het betaalde abonnement Family krijg je 10% korting op vers fruit, verse groente en producten die Picnic uitkiest. Na je eerste bezorging kun je het volgens Picnic 2 maanden gratis proberen. De gewone proefperiode duurt 30 dagen en krijg je één keer per account. Zeg je dan niet op, dan loopt het abonnement betaald door.",
        source: "https://picnic.app/nl/algemene-voorwaarden/",
      },
      {
        text:
          "Met Keuzekorting kies je elke week zelf 5 van 9 acties. Picnic probeert dit eerst uit in een paar plaatsen.",
        source: "https://picnic.app/nl/veelgestelde-vragen/",
      },
    ],
    checked: "2026-12-25",
  },
  plutosport: {
    about:
      "Plutosport is een webshop voor sportkleding, sportschoenen en sportartikelen.",
    checked: "2026-11-30",
  },
  proglow: {
    about:
      "Proglow verkoopt professionele nagelproducten, zoals gelpolish, builder gels, nageltips, UV-LED-lampen en spullen voor nail art.",
    shipping: {
      text: "Verzenden naar Nederland kost €5,95; vanaf €49 is het gratis. Levering door PostNL duurt 3 tot 5 werkdagen.",
      source: "https://proglow.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 14 dagen zonder opgave van reden annuleren. De kosten voor het terugsturen zijn voor jou.",
      source: "https://proglow.nl/policies/refund-policy",
    },
    savings: [
      {
        text: "Met het loyaliteitsprogramma spaar je Glow Points, bijvoorbeeld met productbeoordelingen. Leden met genoeg punten krijgen extra voordelen.",
        source: "https://proglow.nl/pages/loyaliteitsprogramma",
      },
    ],
    checked: "2026-11-30",
  },
  revitaltrax: {
    about:
      "RevitalTrax is een webshop voor beauty met collageensupplementen, huidverzorging, haar- en lichaamsverzorging en producten voor mannen.",
    shipping: {
      text: "Verzenden kost €3,95; vanaf €125 is het gratis. Bestel je op een werkdag voor 14:00, dan wordt je pakket meestal dezelfde dag verzonden.",
      source: "https://nl.revitaltrax.com/policies/shipping-policy",
    },
    returns: {
      text: "Je hebt 30 dagen bedenktijd voor ongeopende producten. De retourkosten zijn voor eigen rekening.",
      source: "https://nl.revitaltrax.com/policies/refund-policy",
    },
    savings: [
      {
        text: "Met het gratis Rewards-programma spaar je minimaal 5 punten voor elke euro die je uitgeeft. Je wisselt ze in voor gratis producten of kortingsbonnen.",
        source: "https://nl.revitaltrax.com/pages/rewards",
      },
    ],
    checked: "2026-11-30",
  },
  "safe-court-kitchen": {
    about:
      "Safecourt Kitchen verkoopt keukenspullen die het merk als vrij van PFAS en Teflon omschrijft, zoals pannen, bakvormen, vershoudbakjes en keukenapparaten.",
    shipping: {
      text: "Standaardverzending naar Nederland is gratis, ongeacht het bedrag. De levering duurt meestal 2 tot 3 werkdagen.",
      source: "https://safecourtkitchen.com/policies/shipping-policy",
    },
    returns: {
      text: "Je hebt 60 dagen om te retourneren. Krijg je je geld terug op je betaalmethode, dan gaat €5,95 retourkosten eraf.",
      source: "https://safecourtkitchen.com/policies/refund-policy",
    },
    checked: "2026-11-30",
  },
  "scotch-soda": {
    about:
      "Scotch & Soda verkoopt kleding en accessoires voor dames, heren en kinderen, zoals knitwear, denim, jassen en zwemkleding, plus tassen, schoenen en geur.",
    shipping: {
      text: "Verzenden naar Nederland gaat met DHL en kost €6,95; vanaf €100 is het gratis. De levertijd is 1 werkdag.",
      source: "https://www.scotchandsoda.com/pages/delivery-and-returns",
    },
    returns: {
      text: "Je kunt een ongebruikte online aankoop binnen 30 dagen na ontvangst terugsturen. De retourkosten zijn €4,95 met een DHL-retourlabel.",
      source: "https://www.scotchandsoda.com/pages/delivery-and-returns",
    },
    checked: "2026-11-30",
  },
  "shop-at-lot": {
    about:
      "Shop at Lot verkoopt dameskleding, sieraden en accessoires zoals tassen, riemen en zonnebrillen.",
    checked: "2026-11-30",
  },
  siroko: {
    about:
      "Siroko verkoopt sportkleding en sportuitrusting voor dames, heren en kinderen, zoals voor wielrennen, skiën, fitness, wandelen, padel, tennis en golf. Ook zijn er sneakers en cadeaukaarten.",
    returns: {
      text: "Je hebt 30 kalenderdagen om gebruik te maken van je herroepingsrecht.",
      source: "https://www.siroko.com/nl/i/herroepingsrecht",
    },
    checked: "2026-11-30",
  },
  smeg: {
    about:
      "SMEG verkoopt keukenapparaten, zoals koelkasten, ovens, vaatwassers en koffiemachines, en kleine apparaten zoals waterkokers, broodroosters en blenders.",
    shipping: {
      text: "Vanaf €30 is verzenden gratis; daaronder kost het €5,95. SMEG mikt op een levering binnen 2 tot 4 werkdagen.",
      source: "https://www.smeg.com/nl/veelgestelde-vragen/e-shop.html",
    },
    checked: "2026-11-30",
  },
  snuggs: {
    about:
      "Snuggs verkoopt absorberend ondergoed: menstruatieondergoed, incontinentieondergoed en menstruatiezwemkleding.",
    checked: "2026-11-30",
  },
  squarespace: {
    about:
      "Squarespace verkoopt een platform om websites en webshops te bouwen, met sjablonen, domeinregistratie, zakelijke e-mail en marketingtools.",
    returns: {
      text:
        "Zeg je een jaarabonnement binnen 14 dagen na aankoop op, dan kun je je geld terugvragen, min de kosten van een gratis domein. Voor maandabonnementen en verlengingen krijg je geen geld terug.",
      source: "https://support.squarespace.com/hc/nl-nl/articles/46051001586701-Terugbetalingsbeleid-voor-websites",
    },
    savings: [
      {
        text:
          "Voltijdstudenten aan een hogeschool of universiteit krijgen 50% korting op het eerste jaar van een jaarabonnement, na controle via Student Beans. Dit is niet te combineren met andere kortingscodes.",
        source: "https://support.squarespace.com/hc/nl-nl/articles/206537277-Squarespace-studentenkorting",
      },
      {
        text:
          "Per jaar betalen is goedkoper dan per maand. Het Basic-abonnement kost dan €12 per maand in plaats van €17.",
        source: "https://nl.squarespace.com/pricing",
      },
      {
        text:
          "Bij een jaarabonnement krijg je één jaar gratis een domeinnaam in de laagste prijsklasse, zoals .com. Daarna betaal je het standaardtarief. Dit gaat niet samen met de kortingscode.",
        source: "https://support.squarespace.com/hc/nl-nl/articles/206541787-Krijg-het-eerste-jaar-een-gratis-domein",
      },
      {
        text:
          "Je kunt Squarespace eerst 14 dagen gratis proberen.",
        source: "https://nl.squarespace.com/pricing",
      },
    ],
    checked: "2026-12-25",
  },
  stronger: {
    about:
      "Stronger is een sportkledingmerk met onder meer sportbeha's, leggings, tops, broeken, jassen en thermokleding.",
    shipping: {
      text:
        "Vanaf €69 is verzenden naar een afhaalpunt in Nederland gratis. De standaard levertijd is 2 tot 4 werkdagen.",
      source: "https://www.strongerlabel.com/nl/faq",
    },
    returns: {
      text:
        "Je hebt 30 dagen na ontvangst om een retour aan te vragen. De retourkosten gaan van je terugbetaling af: €4,90 met Budbee, €5,90 met UPS of €9,90 met DHL.",
      source: "https://www.strongerlabel.com/nl/return-exchanges-policy",
    },
    savings: [
      {
        text:
          "Studenten krijgen 15% korting na controle via Studentenkorting.nl. Dit geldt niet op afgeprijsde artikelen en niet samen met andere aanbiedingen.",
        source: "https://www.strongerlabel.com/nl/student-discount",
      },
      {
        text:
          "Maak je een gratis account aan bij de Stronger Members Club, dan krijg je 15% korting op je eerste bestelling. Leden krijgen ook persoonlijke aanbiedingen en een verjaardagscadeautje.",
        source: "https://www.strongerlabel.com/nl/faq",
      },
    ],
    checked: "2026-12-25",
  },
  subdued: {
    about:
      "Subdued verkoopt kleding en accessoires, zoals truien, jassen, denim, jurken, hoodies en zwemkleding. Er is ook een cadeaukaart.",
    shipping: {
      text:
        "Standaard verzenden naar Nederland kost €5 en is gratis boven €60; de bezorging duurt 3 tot 10 werkdagen na verzending. Express kost €9, of €3,95 boven €60.",
      source: "https://www.subdued.com/nl_en/shipping-information-globale",
    },
    returns: {
      text:
        "Je kunt binnen 30 dagen na verzending een retour aanvragen. De retourkosten van €9 (standaard) of €12 (express) gaan van je terugbetaling af.",
      source: "https://www.subdued.com/nl_en/return-information-globale",
    },
    savings: [
      {
        text:
          "Stuur je meer artikelen uit één bestelling terug, doe ze dan in één pakket met één retourlabel. Anders betaal je de retourkosten twee keer.",
        source: "https://www.subdued.com/nl_en/faq",
      },
    ],
    checked: "2026-12-25",
  },
  tennisdirect: {
    about:
      "Het adres tennisdirect.nl stuurt je automatisch door naar de tennispagina van Passa Sports (passasports.nl/tennis). Je bestelt je tennisspullen dan in de webshop van Passa Sports.",
    checked: "2026-12-25",
  },
  teveo: {
    about:
      "TEVEO verkoopt sportkleding voor dames en heren, zoals leggings, sportbeha's, hoodies, jassen en tops, plus sneakers en accessoires.",
    checked: "2026-11-30",
  },
  "to-be-dressed": {
    about:
      "To Be Dressed is een Nederlandse online outlet met afgeprijsde mode, schoenen, sportkleding, tassen en accessoires voor dames, heren en kinderen.",
    checked: "2026-11-30",
  },
  "true-image": {
    about:
      "True Image verkoopt huismerk inkt- en tonercartridges voor printers van onder andere HP, Brother, Canon en Samsung.",
    shipping: {
      text: "Verzenden kost €3,95 onder €40; vanaf €40 is het gratis. Bestellingen binnen Nederland worden meestal binnen 0 tot 2 dagen na verzending bezorgd.",
      source: "https://trueimagetech.nl/policies/shipping-policy",
    },
    returns: {
      text: "Niet-defecte cartridges kun je binnen 30 dagen retourneren in nieuwe staat en originele verpakking. De verzendkosten voor die retour zijn voor jou.",
      source: "https://trueimagetech.nl/policies/refund-policy",
    },
    checked: "2026-11-30",
  },
  upfront: {
    about:
      "Upfront verkoopt sportvoeding, zoals eiwitten, oats, repen, creatine en elektrolyten.",
    shipping: {
      text: "Onder €59 betaal je €4,95 verzendkosten; vanaf €59 is verzenden gratis. Standaard wordt een bestelling binnen 1 tot 2 werkdagen verzonden.",
      source: "https://www.upfront.nl/pages/support",
    },
    returns: {
      text: "Je hebt 14 dagen na ontvangst om ongeopende producten te retourneren. De retourkosten zijn €5,95.",
      source: "https://www.upfront.nl/pages/support",
    },
    checked: "2026-11-30",
  },
  "vd-nl": {
    about:
      "VD.nl is een Nederlands online warenhuis met kleding, schoenen, tassen, accessoires en woonartikelen.",
    checked: "2026-11-30",
  },
  "vivid-green": {
    about:
      "Vivid Green verkoopt huishoudproducten, zoals keukenmachines, airfryers, koffieapparaten en stofzuigers.",
    shipping: {
      text: "Bestellingen worden volgens de winkel op de eerstvolgende werkdag bezorgd. Zijn er verzendkosten, dan zie je die bij het afrekenen.",
      source: "https://www.vividgreen.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt je bestelling binnen 14 dagen annuleren of retourneren, zolang het product ongebruikt is.",
      source: "https://www.vividgreen.nl/policies/refund-policy",
    },
    checked: "2027-01-02",
  },
  waterdrop: {
    about:
      "Waterdrop verkoopt suikervrije oplosbare drankblokjes (Microdrinks) en drinkflessen, bekers en een filterkaraf.",
    checked: "2026-11-30",
  },
  "women-s-best": {
    about:
      "Women's Best verkoopt sportkleding voor vrouwen en sportvoeding, zoals eiwitpoeder en creatine.",
    returns: {
      text: "Je dient je retour binnen 30 dagen aan te melden. De retourkosten hangen af van je land en gekozen terugbetaling.",
      source: "https://eu.womensbest.com/pages/returns",
    },
    savings: [
      {
        text: "Studenten krijgen 10% extra korting.",
        source: "https://eu.womensbest.com/",
      },
    ],
    checked: "2026-11-30",
  },
  "yo-gaya": {
    about:
      "Yo-Gaya verkoopt sportkleding, zoals leggings, tops en sportbeha's, en accessoires zoals yogamatten.",
    shipping: {
      text: "Vanaf €80 is expressverzending gratis. Onder dat bedrag zie je de verzendkosten bij het afrekenen.",
      source: "https://www.yo-gaya.com/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst retourneren. Voor een retour met terugbetaling betaal je €4,95. Artikelen moeten ongebruikt zijn, met label en in de originele verpakking.",
      source: "https://www.yo-gaya.com/policies/refund-policy",
    },
    savings: [
      {
        text: "Met een aanmelding voor de nieuwsbrief krijg je 15% korting op je bestelling.",
        source: "https://www.yo-gaya.com",
      },
    ],
    checked: "2026-11-30",
  },
  youngla: {
    about:
      "YoungLA verkoopt sportieve kleding voor mannen en vrouwen, zoals shirts, hoodies, joggers en leggings.",
    checked: "2026-11-30",
  },
  "your-suprise": {
    about:
      "YourSurprise verkoopt cadeaus die je kunt personaliseren met een foto, naam of tekst, zoals mokken, kleding en woondecoratie.",
    shipping: {
      text:
        "Vanaf €50 is gewone verzending binnen Nederland gratis, gerekend na aftrek van een kortingscode; onder dat bedrag zie je de kosten op de productpagina. Bestel je voor 16:00, dan wordt je cadeau dezelfde dag verzonden, maar sommige cadeaus hebben een langere levertijd.",
      source: "https://www.yoursurprise.nl/klantenservice",
    },
    returns: {
      text:
        "Gepersonaliseerde cadeaus kun je niet retourneren. Een product zonder personalisatie kun je binnen 14 dagen na ontvangst annuleren; de retourkosten zijn voor jou.",
      source: "https://www.yoursurprise.nl/retourneren-herroepingsrecht",
    },
    savings: [
      {
        text:
          "Maak je een typfout of kies je een verkeerde foto of maat, dan maakt YourSurprise je cadeau één keer gratis opnieuw. Meld het binnen 14 dagen na ontvangst met een foto van het cadeau.",
        source: "https://www.yoursurprise.nl/garantie",
      },
      {
        text:
          "Er is een vaste aanbiedingenpagina met alle persoonlijke cadeaus die op dat moment korting hebben.",
        source: "https://www.yoursurprise.nl/aanbiedingen",
      },
      {
        text:
          "Je kunt in de winkelmand een gratis wenskaartje bij je cadeau doen, dus een losse kaart is niet nodig.",
        source: "https://www.yoursurprise.nl/drinkwaren/mok-bedrukken/mok-met-foto",
      },
    ],
    checked: "2026-12-25",
  },
  humanoid: {
    about: "Humanoid is een Nederlands modemerk uit Utrecht met dameskleding zoals blazers, jurken, knitwear en tops, plus accessoires en basics.",
    shipping: {
      text: "Verzenden binnen Nederland kost €6,95 en is gratis vanaf €300.",
      source: "https://shophumanoid.com/pages/delivery",
    },
    returns: {
      text: "Je kunt binnen 14 dagen retourneren; de retourkosten zijn voor jou. Een andere maat ruilen is gratis.",
      source: "https://shophumanoid.com/pages/returns",
    },
    checked: "2026-12-04",
  },
  greve: {
    about: "Greve verkoopt herenschoenen en accessoires: laarzen, loafers, sneakers en veterschoenen.",
    shipping: {
      text: "Verzenden binnen Nederland kost €5,50 en is gratis vanaf €45.",
      source: "https://greve.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je meldt een retour binnen 14 dagen aan. Ruilen is gratis; bij terugbetaling betaal je de retour zelf (UPS-label €4,95).",
      source: "https://greve.nl/policies/refund-policy",
    },
    checked: "2026-12-04",
  },
  "gisser-jewels": {
    about: "Gisser Jewels verkoopt sieraden van sterling zilver, goudverguld zilver en 14k goud.",
    shipping: {
      text: "Verzenden is gratis boven €30, daaronder kost het €5. Levering duurt 5-7 werkdagen.",
      source: "https://gisserjewels.com/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 30 dagen retourneren; de retourkosten zijn voor jou.",
      source: "https://gisserjewels.com/policies/refund-policy",
    },
    checked: "2026-12-04",
  },
  moodstreet: {
    about: "Moodstreet verkoopt kinderkleding voor jongens en meisjes, zoals jassen, broeken, truien en jurken.",
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst retourneren; de retourkosten zijn voor jou.",
      source: "https://moodstreet.nl/pages/veelgestelde-vragen",
    },
    checked: "2026-12-04",
  },
  ao76: {
    about: "AO76 is een Belgisch merk met kinderkleding voor meisjes en jongens, van basics tot zwemkleding.",
    shipping: {
      text: "Verzenden naar Nederland en België is in het seizoen gratis vanaf €150.",
      source: "https://www.ao76.com/policies/shipping-policy",
    },
    returns: {
      text: "Retourneren binnen de EU is 30 dagen gratis. Voor sale-bestellingen geldt 14 dagen en betaal je de retour zelf.",
      source: "https://www.ao76.com/policies/refund-policy",
    },
    checked: "2026-12-04",
  },
  "copenhagen-shoes": {
    about: "Copenhagen Shoes verkoopt Deense designschoenen, vooral voor vrouwen: laarzen, loafers, sandalen en sneakers.",
    shipping: {
      text: "Thuisbezorgen kost €10. Naar een afhaalpunt kost €5 en is gratis vanaf €99.",
      source: "https://www.copenhagenshoes.nl/pages/verzending-retour",
    },
    returns: {
      text: "Een retour kost €5 per pakket plus €5 per artikel; dat gaat van je terugbetaling af.",
      source: "https://www.copenhagenshoes.nl/pages/verzending-retour",
    },
    checked: "2026-12-04",
  },
  hellochair: {
    about:
      "HelloChair verkoopt stoelen, eettafels, banken, verlichting en tuinmeubels, ook van merken als Vitra, HAY, Fermob en Zuiver. Er zijn winkels in Breda, Bussum, Culemborg en Delft.",
    shipping: {
      text:
        "Standaardverzending is gratis vanaf €50 en kost daaronder €3,95. Bezorgen op afspraak kost €34,95 (gratis bij een eettafel).",
      source: "https://hellochair.nl/pages/bestellen-bezorgen",
    },
    returns: {
      text:
        "Je vraagt een retour binnen 30 dagen aan. De retourkosten zijn meestal voor jou, van €7,50 voor een brievenbuspakket tot €75 voor tafels en banken.",
      source: "https://hellochair.nl/pages/retourneren-garantie",
    },
    savings: [
      {
        text:
          "In de winkels in Culemborg en Bussum is een outlet met showroommodellen en meubels met een kleine beschadiging. Die kun je direct meenemen.",
        source: "https://hellochair.nl/pages/hellochair-winkels",
      },
      {
        text:
          "Op de vaste actiepagina staan de lopende kortingen per merk en een link naar de magazijn sale.",
        source: "https://hellochair.nl/pages/acties",
      },
      {
        text:
          "Kies je bij een retour een vervangend product, dan betaal je de helft van de retourkosten.",
        source: "https://hellochair.nl/pages/retourneren-garantie",
      },
      {
        text:
          "Bestel je een groot aantal stoelen of tafels, dan kun je korting krijgen via een gratis offerte. Die vraag je aan via zakelijk@hellochair.nl.",
        source: "https://hellochair.nl/pages/faq",
      },
    ],
    checked: "2026-12-25",
  },
  "blush-fashionstore": {
    about: "Blush Fashionstore verkoopt dameskleding en accessoires, van jurken, tops en broeken tot schoenen, sieraden en parfum.",
    shipping: {
      text: "Gratis verzending vanaf €60; de verzendkosten onder dat bedrag staan niet vermeld. Bezorging in Nederland, België en Frankrijk.",
      source: "https://blushfashionstore.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst retourneren; de retourkosten zijn voor jou.",
      source: "https://blushfashionstore.nl/policies/refund-policy",
    },
    checked: "2026-12-06",
  },
  "jhp-fashion": {
    about: "JHP Fashion is een Nederlandse familiezaak, sinds 2006. Je vindt er merkkleding, schoenen en accessoires voor heren, dames en kinderen, onder meer van Calvin Klein, Hugo Boss en Parajumpers.",
    shipping: {
      text: "Gratis verzending vanaf €60; de verzendkosten onder dat bedrag staan niet vermeld.",
      source: "https://www.jhpfashion.nl",
    },
    savings: [{ text: "Nieuwsbriefinschrijving geeft 10% korting; daarnaast is er het spaarprogramma JHP Loyalty.", source: "https://www.jhpfashion.nl" }],
    checked: "2026-12-06",
  },
  "wonderjeans": {
    about: "Wonderjeans is een Nederlands jeansmerk voor vrouwen, met onder meer relaxed, flared en high waist modellen in maat 34 tot 46. Je koopt ze online en in winkels in Nederland.",
    shipping: {
      text: "Verzenden naar Nederland en België is gratis.",
      source: "https://wonderjeans.nl/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst zonder opgave van reden retourneren; je betaalt €3,95 bijdrage in de verzendkosten voor een retour binnen Nederland.",
      source: "https://wonderjeans.nl/policies/refund-policy",
    },
    checked: "2026-12-06",
  },
  "keep-it-sneaker": {
    about: "Keep It Sneaker is een sneakerwinkel uit Weert, met onder meer Nike, Air Jordan, New Balance en Adidas. Je vindt er ook kleding van Fear of God Essentials en sneakeraccessoires.",
    shipping: {
      text: "Verzenden van sneakers naar Nederland kost €3,95; Fear of God Essentials verzenden ze gratis.",
      source: "https://www.keepitsneaker.com/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst retourneren; de retourkosten zijn voor jou, behalve bij een defect of verkeerd artikel.",
      source: "https://www.keepitsneaker.com/policies/refund-policy",
    },
    savings: [{ text: "Wie zijn e-mailadres achterlaat krijgt €5 korting.", source: "https://www.keepitsneaker.com" }],
    checked: "2026-12-06",
  },
  "shangrila-fashion": {
    about: "Shangrila Fashion is een modewinkel uit Geel in België, met damesmode in alle maten: jurken, broeken, jassen, schoenen en accessoires.",
    shipping: {
      text: "Verzenden naar Nederland kost €6 en is gratis vanaf €75 (niet voor afgeprijsde artikelen).",
      source: "https://www.shangrila-fashion.com/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst retourneren; het retourlabel kost €8 en is voor jou.",
      source: "https://www.shangrila-fashion.com/policies/refund-policy",
    },
    savings: [{ text: "Nieuwsbriefinschrijving geeft 10% korting op de eerste bestelling.", source: "https://www.shangrila-fashion.com" }],
    checked: "2026-12-06",
  },
  "may-cosmetics": {
    about: "May Cosmetics is een Nederlands make-upmerk uit Alkmaar, met onder meer foundation, lipstick, mascara en bruiningsdruppels. Je vindt het ook bij geselecteerde winkels.",
    checked: "2026-12-06",
  },
  "a-bloom-skincare": {
    about: "Bij A Bloom Skincare koop je biologische huidverzorging (Slow Skincare): reinigers, serums, crèmes en SPF. Je zoekt er op huidtype of huidprobleem.",
    shipping: {
      text: "Verzenden binnen Nederland kost €6,50 en is gratis vanaf €60.",
      source: "https://abloomskincare.com/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 14 werkdagen na ontvangst retourneren; de retourkosten zijn voor jou.",
      source: "https://abloomskincare.com/policies/refund-policy",
    },
    savings: [{ text: "Nieuwsbriefinschrijving geeft €5 tegoed op de eerste bestelling (vanaf €50 bestelwaarde).", source: "https://abloomskincare.com" }],
    checked: "2026-12-06",
  },
  "food-for-skin": {
    about: "Food for Skin is een webshop met natuurlijke huidverzorging met bioactives: reinigers, serums, crèmes en SPF30. Een huidtest helpt je kiezen.",
    shipping: {
      text: "Verzenden kost €4,95 en is gratis vanaf €70.",
      source: "https://www.foodforskin.care/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt ongeopende artikelen binnen 14 dagen na ontvangst retourneren; de retourkosten zijn voor jou.",
      source: "https://www.foodforskin.care/policies/refund-policy",
    },
    savings: [{ text: "Nieuwsbriefinschrijving geeft eenmalig 10% korting; een abonnement geeft 10% korting en gratis verzending.", source: "https://www.foodforskin.care/" }],
    checked: "2026-12-06",
  },
  "vitafit": {
    about: "VitaFit is een Nederlands merk uit Delft voor mensen die vitaal en fit ouder willen worden. Je koopt er voedingsproducten (crème, shake en smoothie bowl) en abonnementen om thuis te sporten.",
    shipping: {
      text: "Verzenden kost €3,95 en is gratis vanaf €40.",
      source: "https://www.vitafit.nl",
    },
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst retourneren; de verzendkosten voor het retour zijn voor jou.",
      source: "https://vitafit.nl/pages/retourneren",
    },
    checked: "2026-12-06",
  },
  "liewood": {
    about: "Liewood is een Deens merk voor baby- en kinderproducten, zoals kleding, speelgoed, eetspullen en babyspullen.",
    shipping: {
      text: "Verzenden naar Nederland kost €4,95 en is gratis vanaf €100.",
      source: "https://www.liewood.com/pages/shipping-and-delivery",
    },
    returns: {
      text: "Je kunt binnen 30 dagen na ontvangst retourneren; de retourkosten zijn voor jou.",
      source: "https://www.liewood.com/pages/returns",
    },
    savings: [{ text: "Nieuwsbriefinschrijving geeft 10% korting op de eerste bestelling.", source: "https://www.liewood.com" }],
    checked: "2026-12-06",
  },
  "dutch-d": {
    about: "Dutch'D is een Nederlands merk met handgemaakte schoenen, zoals sneakers, loafers en laarzen. Het merk verkoopt ook kleding en accessoires en ontwerpt alles in Nederland.",
    shipping: {
      text: "Verzenden binnen Nederland is gratis, zonder minimumbedrag.",
      source: "https://www.dutchdstore.com/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst retourneren; bij een gewone retour betaal je een retourbijdrage (€6,95 in Nederland) die van je terugbetaling wordt afgetrokken.",
      source: "https://www.dutchdstore.com/policies/refund-policy",
    },
    savings: [{ text: "Wie zich inschrijft voor de nieuwsbrief krijgt 10% korting op de eerste bestelling.", source: "https://www.dutchdstore.com" }],
    checked: "2026-12-06",
  },
  "catwalk-junkie": {
    about: "Catwalk Junkie is een Nederlands modemerk voor vrouwen, met onder meer jeans, broeken, truien en jassen.",
    shipping: { text: "Verzenden binnen Nederland kost €4,95 en is gratis vanaf €75.", source: "https://catwalkjunkie.com/policies/shipping-policy" },
    returns: { text: "Retourneren kan binnen 30 dagen na de verzenddatum. Ruilen kan niet, je bestelt zelf een andere maat.", source: "https://catwalkjunkie.com/policies/refund-policy" },
    checked: "2026-12-20",
  },
  rosaodor: {
    about: "Rosaodor verkoopt Italiaanse wasparfums en andere geurproducten voor de was en in huis.",
    shipping: { text: "Een pakket via PostNL kost €4,95 binnen Nederland, een brievenbuspakket €2,99. Vanaf €50 is verzenden gratis.", source: "https://rosaodor.com/faq/" },
    returns: { text: "Meld je retour binnen 14 dagen na ontvangst. De retourkosten zijn voor jou.", source: "https://rosaodor.com/faq/" },
    checked: "2026-12-20",
  },
  narwal: {
    about: "Narwal maakt robotstofzuigers die ook dweilen, met bijbehorende stations, onderdelen en accessoires.",
    shipping: { text: "Boven €30 is verzenden gratis. Bij €30 of minder kost het €8.", source: "https://eu.narwal.com/policies/shipping-policy" },
    returns: { text: "Je hebt 30 dagen om te retourneren. Bij spijt van je aankoop betaal je de retourkosten zelf.", source: "https://eu.narwal.com/policies/refund-policy" },
    checked: "2026-12-20",
  },
  moyu: {
    about: "MOYU maakt uitwisbare notitieboeken en agenda's van steenpapier, die je na het schrijven weer schoonveegt.",
    shipping: { text: "Verzenden kost €4,95 en is gratis boven €50.", source: "https://www.moyu-notebooks.com/support/deliveries-and-returns" },
    returns: { text: "Niet tevreden? Je kunt binnen 30 dagen na aankoop retourneren, de verzendkosten zijn voor jou.", source: "https://www.moyu-notebooks.com/support/deliveries-and-returns" },
    checked: "2026-12-20",
  },
  "care-for-hair": {
    about: "Care For Hair is een Nederlandse salonketen met meer dan 20 salons en een webshop voor shampoo, conditioner, haarmaskers en andere haarverzorging.",
    shipping: { text: "Verzenden binnen Nederland kost €4,95 en is gratis vanaf €49.", source: "https://careforhair.nl/pages/faq" },
    returns: { text: "Vraag je retour aan binnen 14 dagen na bezorging. Je regelt de retourzending zelf.", source: "https://careforhair.nl/policies/refund-policy" },
    checked: "2026-12-20",
  },
  "hairgivers": {
    about: "Hairgivers verkoopt producten voor haargroei en haarverzorging, van shampoos en lotions tot haarvezels en lasermutsen.",
    shipping: { text: "Onder €20 kost verzenden €4,95, daarboven is het gratis.", source: "https://www.hairgivers.nl/pages/verzenden-bezorgen" },
    returns: { text: "Je hebt 14 dagen bedenktijd na ontvangst. De retourkosten zijn voor jou.", source: "https://www.hairgivers.nl/pages/voorwaarden-retourneren" },
    checked: "2026-12-20",
  },
  "dogsuppy": {
    about: "DogSuppy verkoopt supplementen voor honden, bijvoorbeeld voor het gebit, jeuk, stress en de darmen.",
    shipping: { text: "Verzenden kost €4,95 en is gratis vanaf €49.", source: "https://www.dogsuppy.com/policies/shipping-policy" },
    checked: "2026-12-20",
  },
  "missoma": {
    about: "Missoma is een Brits sieradenmerk met kettingen, oorbellen, ringen en armbanden.",
    returns: { text: "Retourneren kan binnen 90 dagen. Buiten het Verenigd Koninkrijk betaal je retourkosten, het bedrag zie je in het retourportaal.", source: "https://www.missoma.com/pages/returns" },
    checked: "2026-12-20",
  },
  "pantofola-d-oro": {
    about: "Pantofola d'Oro is een Italiaans merk, sinds 1886, met voetbalschoenen, sneakers en kleding.",
    shipping: { text: "Verzenden binnen Europa is gratis bij bestellingen boven €100.", source: "https://www.pantofoladoro.com/policies/shipping-policy" },
    checked: "2026-12-20",
  },
  "huub": {
    about: "HUUB is een Brits sportmerk met wetsuits, triatlonpakken, fietskleding en zwemspullen.",
    shipping: { text: "Standaardverzending naar Nederland is gratis.", source: "https://www.huubdesign.com/pages/delivery" },
    checked: "2026-12-20",
  },
  "dog-is-good": {
    about: "Dog Is Good is een Amerikaans merk, sinds 2008, met T-shirts, hoodies en cadeaus voor hondenliefhebbers. De webshop is alleen in het Engels.",
    returns: { text: "Terugsturen kan binnen 30 dagen na verzending, je krijgt dan winkeltegoed. In landen met een wettelijk herroepingsrecht kun je binnen 14 dagen na ontvangst annuleren.", source: "https://dogisgood.com/policies/refund-policy" },
    checked: "2026-12-24",
  },
  "moft": {
    about: "MOFT maakt dunne standaards, hoesjes en houders voor telefoon, tablet en laptop. De webshop is alleen in het Engels.",
    shipping: { text: "Internationale verzending duurt 2 tot 3 weken.", source: "https://www.moft.com/policies/shipping-policy" },
    returns: { text: "Niet tevreden? Neem binnen 30 dagen na bezorging contact op met de winkel.", source: "https://www.moft.com/policies/refund-policy" },
    checked: "2026-12-24",
  },
  "gentle-coloring": {
    about: "Gentle Coloring verkoopt rustige kleurboeken met dikke lijnen, als gedrukt boek of als pdf om zelf te printen. De webshop is alleen in het Engels.",
    shipping: { text: "Een gedrukt boek wordt na je bestelling gemaakt. Drukken en binden duurt meestal 3 tot 5 werkdagen, daarna volgt de verzending.", source: "https://gentlecoloring.com/policies/shipping-policy" },
    returns: { text: "Een gedrukt boek kun je binnen 14 dagen na ontvangst terugsturen. De retourkosten zijn voor jou.", source: "https://gentlecoloring.com/policies/refund-policy" },
    checked: "2026-12-24",
  },
  "ania-haie": {
    about: "Ania Haie is een sieradenmerk uit Londen met oorbellen, kettingen en armbanden van verguld zilver, zilver en 14-karaats goud. De webshop is alleen in het Engels.",
    returns: { text: "Binnen de EU kun je je bestelling binnen 14 dagen annuleren of terugsturen, zonder reden.", source: "https://www.aniahaie.com/policies/refund-policy" },
    checked: "2026-12-24",
  },
  "ryderwear": {
    about: "Ryderwear is een Australisch merk, sinds 2009, met kleding voor de sportschool voor dames en heren. De webshop is alleen in het Engels.",
    shipping: { text: "Verzenden naar de meeste Europese landen kost €10 en is gratis vanaf €100. De levertijd is meestal 3 tot 6 werkdagen.", source: "https://uk.ryderwear.com/policies/shipping-policy" },
    returns: { text: "Retourneren kan binnen 30 dagen na bezorging. Klanten in de EU krijgen winkeltegoed.", source: "https://uk.ryderwear.com/policies/refund-policy" },
    checked: "2026-12-24",
  },
  "hexlox": {
    about: "Hexlox komt uit Berlijn en maakt sinds 2016 kleine sloten voor bouten op je fiets, zodat dieven je wielen, zadel en stuur niet zomaar meenemen. De webshop is in het Duits en Engels.",
    checked: "2026-12-24",
  },
  "manucurist": {
    about: "Manucurist is een Frans merk met nagellak die voor maximaal 84% uit plantaardige grondstoffen bestaat, en Green Flash als alternatief voor gellak.",
    shipping: { text: "Verzenden naar Nederland kost €5,90 en is gratis vanaf €49. De levertijd is 4 tot 6 werkdagen.", source: "https://www.manucurist.com/policies/shipping-policy" },
    checked: "2026-12-24",
  },
  "axis-y": {
    about: "AXIS-Y is een Koreaans merk met vegan huidverzorging voor onder meer de gevoelige, droge en vette huid. De webshop is alleen in het Engels.",
    shipping: { text: "Bestellingen komen uit Zuid-Korea. Met DHL Express duurt het ongeveer 4 tot 8 werkdagen.", source: "https://www.axis-y.com/policies/shipping-policy" },
    returns: { text: "Ongeopende producten kun je binnen 30 dagen na bezorging terugsturen. De retourkosten zijn voor jou.", source: "https://www.axis-y.com/policies/refund-policy" },
    checked: "2026-12-24",
  },
  "good-american": {
    about: "Good American is een Amerikaans modemerk met jeans, tops, broeken en badkleding in een ruime maatreeks. De webshop is alleen in het Engels.",
    returns: { text: "Vraag je retour aan binnen 14 dagen na de verzenddatum.", source: "https://www.goodamerican.com/policies/refund-policy" },
    checked: "2026-12-24",
  },
  "the-candle-and-flame": {
    about: "The Candle and Flame maakt geurkaarsen, wax melts en geurstokjes met de hand in het Engelse Gloucestershire. De webshop is alleen in het Engels.",
    shipping: { text: "Zendingen naar het buitenland kunnen langs de douane gaan. Heffingen die de winkel int, zie je vóór het betalen.", source: "https://thecandleandflame.com/policies/shipping-policy" },
    returns: { text: "Buiten het Verenigd Koninkrijk meld je een retour binnen 14 dagen na ontvangst. De retourkosten zijn voor jou.", source: "https://thecandleandflame.com/policies/refund-policy" },
    checked: "2026-12-24",
  },
  "xtorm": {
    about: "Xtorm is een Nederlands merk met powerbanks, snelladers, kabels en powerstations. Op xtorm.nl krijg je 3 jaar garantie.",
    returns: { text: "Retourneren kan binnen 30 dagen na ontvangst, ongebruikt en in de originele verpakking. De retourkosten zijn voor jou.", source: "https://www.xtorm.nl/policies/refund-policy" },
    checked: "2026-12-24",
  },
  "luvinara": {
    about: "Luvinara is een Nederlandse webshop met waterproof sieraden van roestvrij staal, zoals ringen, kettingen en oorbellen.",
    shipping: { text: "Verzenden kost €2,99 en is gratis vanaf €40. Luvinara levert alleen in Nederland.", source: "https://luvinara.nl/policies/shipping-policy" },
    returns: { text: "Je hebt 30 dagen om je sieraden terug te sturen.", source: "https://luvinara.nl/policies/refund-policy" },
    checked: "2026-12-24",
  },
  "mijn-snoepgoed": {
    about: "Mijn Snoepgoed verkoopt schepsnoep, chocolade, koekjes, chips en drinken, ook in grootverpakking en halal.",
    shipping: { text: "Verzenden is gratis vanaf €40.", source: "https://mijnsnoepgoed.nl/" },
    returns: { text: "Je kunt je retour melden tot 14 dagen na ontvangst.", source: "https://mijnsnoepgoed.nl/policies/refund-policy" },
    checked: "2026-12-24",
  },
  "vitaminstore": {
    about: "Vitaminstore verkoopt vitamines, supplementen en persoonlijke verzorging, online en in meer dan 20 winkels.",
    shipping: { text: "Verzenden is gratis vanaf €25.", source: "https://www.vitaminstore.nl/" },
    returns: { text: "Retourneren kan binnen 14 dagen na ontvangst. In de winkel is dat gratis, per post betaal je de verzendkosten zelf.", source: "https://www.vitaminstore.nl/klantenservice" },
    checked: "2026-12-24",
  },
  "dresscode-co": {
    about: "Dresscode & Co is een modezaak uit Limburg, begonnen in 2005 in Heerlen, met designerkleding, schoenen, parfum en kaarsen.",
    returns: { text: "Ruilen of retourneren kan binnen 14 dagen. Terugbrengen in de winkel is gratis, per post betaal je zelf.", source: "https://dresscodeandco.com/policies/refund-policy" },
    checked: "2026-12-24",
  },
  "operasport": {
    about: "OpéraSPORT is een modemerk uit Kopenhagen, in 2019 opgericht door Awa Malina Stelter en Stephanie Gundelach. Het maakt dameskleding van vooral gerecyclede of biologische stoffen. De webshop is alleen in het Engels.",
    shipping: { text: "Verzending is gratis binnen de EU.", source: "https://operasport.net/" },
    returns: { text: "Retourneren kan binnen 14 dagen na ontvangst via het retourportaal. De kosten van het label gaan van je terugbetaling af.", source: "https://operasport.net/policies/refund-policy" },
    checked: "2026-12-25",
  },
  "hello-seoul": {
    about: "Hello Seoul is een Britse webshop met Koreaanse huidverzorging en make-up van merken als Anua, Abib en Numbuzin. De webshop is alleen in het Engels.",
    returns: { text: "Ongebruikte producten kun je binnen 30 dagen na ontvangst terugsturen, in de originele verpakking.", source: "https://helloseoul.co.uk/policies/refund-policy" },
    checked: "2026-12-25",
  },
  "florasis": {
    about: "Florasis is een Chinees make-upmerk uit Hangzhou, begonnen in 2017. Het verkoopt onder meer lippenstift, oogschaduw en poeder met bloemextracten. De webshop is er in het Engels en Frans, niet in het Nederlands.",
    shipping: { text: "Bezorgen in Nederland duurt 10 tot 15 werkdagen.", source: "https://florasis.com/policies/shipping-policy" },
    returns: { text: "Meld een retour binnen 7 dagen na ontvangst. De verzendkosten zijn voor jou.", source: "https://florasis.com/policies/refund-policy" },
    checked: "2026-12-25",
  },
  "geckota": {
    about: "Geckota is een Brits horlogemerk met chronografen, geklede horloges en piloten- en duikhorloges. De webshop is alleen in het Engels.",
    returns: { text: "Je kunt je bestelling ongebruikt binnen 14 dagen na ontvangst terugsturen of ruilen. Op de horloges zit 2 jaar garantie.", source: "https://www.geckota.com/policies/refund-policy" },
    checked: "2026-12-25",
  },
  "gloverall": {
    about: "Gloverall is een Brits jassenmerk uit 1951, bekend van de duffelcoat. De Heritage-collectie wordt gemaakt in een eigen fabriek bij Londen.",
    shipping: { text: "Verzenden binnen Europa kost €35 en is gratis vanaf €400.", source: "https://www.gloverall.com/policies/shipping-policy" },
    returns: { text: "Retourneren of ruilen kan binnen 14 dagen na ontvangst, ongedragen. De retourkosten zijn voor jou.", source: "https://www.gloverall.com/policies/refund-policy" },
    savings: [{ text: "WELCOME10 is de enige code van Gloverall. Tijdens grote acties staat hij tijdelijk uit.", source: "https://www.gloverall.com/pages/gloverall-discount-codes-vouchers-promo-codes" }],
    checked: "2026-12-25",
  },
  "serenum": {
    about: "Serenum maakt sieraden van sterling zilver en verguld zilver met edelstenen als maansteen en granaat, geïnspireerd op dieren en bloemen. De webshop is alleen in het Engels.",
    returns: { text: "Je hebt 30 dagen na ontvangst om een retour aan te vragen. De retourkosten zijn voor jou.", source: "https://elaineserenum.com/policies/refund-policy" },
    checked: "2026-12-25",
  },
  "van-dort": {
    about: "Van Dort is een sieradenmerk uit Ede met gouden en zilveren sieraden, waaronder stukken met moissanite.",
    shipping: { text: "Verzending is gratis vanaf €55 in Nederland en België. Moissanite-sieraden komen apart en doen er 7 tot 20 werkdagen over.", source: "https://vandort.com/policies/refund-policy" },
    returns: { text: "Je hebt 30 dagen om ongedragen sieraden terug te sturen. De retourkosten zijn voor jou.", source: "https://vandort.com/policies/refund-policy" },
    checked: "2026-12-25",
  },
  "amori-mori": {
    about: "Amori Mori is een Spaans merk van een moeder en dochter, met handgemaakte, kleurrijke sieraden en kleding. De webshop is er in het Engels en Spaans, niet in het Nederlands.",
    returns: { text: "Ruilen of retourneren kan binnen 15 dagen na bezorging.", source: "https://amorimori.com/en/policies/refund-policy" },
    checked: "2026-12-25",
  },
  "icon-amsterdam": {
    about: "ICON Amsterdam verkoopt herenkleding met een slanke pasvorm en stretch, zoals broeken, jeans, polo's en truien.",
    shipping: { text: "Verzenden naar Nederland en België kost €6,99 en is gratis vanaf €125.", source: "https://icon-amsterdam.com/policies/shipping-policy" },
    returns: { text: "Stuur je bestelling binnen 14 dagen na bezorging terug via het retourportaal. Ondergoed, sokken en final sale kunnen niet retour.", source: "https://icon-amsterdam.com/policies/refund-policy" },
    checked: "2026-12-25",
  },
  "melie": {
    about: "Melie is een Portugese webshop met designerkleding, badmode, tassen en sieraden van internationale merken. De webshop is alleen in het Engels.",
    shipping: { text: "Verzending binnen de EU is gratis vanaf €200.", source: "https://meliestore.com/" },
    checked: "2026-12-25",
  },
  "formula-plus": {
    about: "Formula Plus, ook geschreven als Formula+, is een Nederlands merk met fluoridevrije tandpasta, bleekpoeder en floss.",
    returns: { text: "Ongeopende producten kun je binnen 14 dagen terugsturen; de retourkosten zijn voor jou. Daarnaast geldt een geld-terug-garantie van 30 dagen.", source: "https://formula-plus.com/policies/refund-policy" },
    checked: "2026-12-25",
  },
  "owen-smith": {
    about: "Owen Smith is een Nederlands merk voor mannen, begonnen in 2016 met kleurrijke sokken. Nu zijn er ook riemen, pochets, polo's en truien.",
    shipping: { text: "Verzending is gratis vanaf €49,95.", source: "https://owensmith.nl/policies/shipping-policy" },
    returns: { text: "Je hebt 30 dagen bedenktijd. De retourkosten zijn voor jou.", source: "https://owensmith.nl/policies/refund-policy" },
    checked: "2026-12-25",
  },
  "vibrix": {
    about: "Vibrix is een Nederlands merk met luchtreinigers, luchtontvochtigers en losse filters voor thuis.",
    shipping: { text: "Verzending naar Nederland en België is gratis.", source: "https://vibrix.nl/policies/shipping-policy" },
    returns: { text: "Je hebt 60 dagen bedenktijd en krijgt een gratis retourlabel.", source: "https://vibrix.nl/policies/refund-policy" },
    checked: "2026-12-25",
  },
  "it-s-a-present": {
    about: "It's a Present is een cadeauwinkel die in 2011 in Dordrecht begon, met onder meer woonaccessoires, knuffels, kaarten en grappige cadeaus.",
    shipping: { text: "Een pakket in Nederland kost €4,99 en een brievenbuspakket €3,99. Vanaf €59 is verzending gratis.", source: "https://www.itsapresent.nl/policies/shipping-policy" },
    returns: { text: "Ongebruikte artikelen kun je binnen 30 dagen terugsturen. De retourkosten zijn voor jou.", source: "https://www.itsapresent.nl/policies/refund-policy" },
    checked: "2026-12-25",
  },
  "veelboeken": {
    about: "VeelBoeken koopt en verkoopt tweedehands boeken, van romans en kookboeken tot studieboeken en spiritualiteit.",
    shipping: { text: "Een brievenbuspakket in Nederland kost €3,95 en een groter pakket €5,75. Naar België betaal je €7,00.", source: "https://www.veelboeken.nl/verzenden-en-verzendkosten/" },
    returns: { text: "Meld een retour binnen 14 dagen na ontvangst. Je krijgt het aankoopbedrag en de verzendkosten terug, de retourkosten betaal je zelf.", source: "https://www.veelboeken.nl/retourneren-en-retourkosten/" },
    checked: "2026-12-25",
  },
  mephisto: {
    about:
      "Mephisto is een Frans schoenenmerk dat in 1965 is opgericht door Martin Michaeli. In de webshop vind je dames- en herenschoenen, zoals sneakers, sandalen, enkellaarsjes en outdoorschoenen. Er zijn ook sokken en onderhoudsartikelen.",
    shipping: {
      text:
        "Zonder klantaccount kost verzending standaard €7,50 per bestelling; voor pakketten zwaarder dan 3 kg kan daar €9 bij komen. De levertijd is doorgaans 3 tot 5 werkdagen na de verzendbevestiging.",
      source: "https://mephisto-nl.gorgias.help/nl-NL/levertijden-en-bezorgmethoden-4984502",
    },
    returns: {
      text:
        "Meld je retour binnen 14 dagen na levering aan via het online formulier. Omruilen kan niet: voor een andere maat stuur je het artikel terug en plaats je een nieuwe bestelling.",
      source: "https://mephisto-nl.gorgias.help/nl-NL/retour--en-restitutiebeleid-4984498",
    },
    savings: [
      {
        text:
          "Met een klantaccount op mephisto.com is de verzending gratis.",
        source: "https://www.mephisto.com/nl-nl",
      },
      {
        text:
          "Een bestelling uit de webshop stuur je gratis terug als je de retour via het online formulier aanmeldt.",
        source: "https://www.mephisto.com/nl-nl",
      },
    ],
    checked: "2026-12-25",
  },
  otterbox: {
    about:
      "OtterBox is een merk uit Fort Collins in de Amerikaanse staat Colorado, dat al meer dan 27 jaar producten maakt om apparaten te beschermen. In de webshop koop je hoesjes voor telefoons en tablets, screenprotectors, opladers, powerbanks en andere accessoires.",
    shipping: {
      text:
        "Verzending is gratis als je voor meer dan €49 bestelt. Je bestelling gaat doorgaans binnen 24 tot 48 uur weg vanuit Nederland; de levering kan 5 tot 7 werkdagen duren.",
      source: "https://www.otterbox.eu/nl/pages/faqs",
    },
    returns: {
      text:
        "Je kunt je bestelling tot 14 dagen na ontvangst annuleren en terugsturen. De retourkosten betaal je zelf, behalve als het product defect is of verkeerd beschreven.",
      source: "https://www.otterbox.eu/nl/pages/terms",
    },
    savings: [
      {
        text:
          "Op de vaste salepagina van OtterBox staan geselecteerde producten met korting.",
        source: "https://www.otterbox.eu/nl/pages/offers",
      },
    ],
    checked: "2026-12-25",
  },
  sodastream: {
    about:
      "SodaStream verkoopt bruiswatertoestellen voor thuis, met CO2-cilinders, smaken en flessen. Het merk introduceerde in 1903 een systeem waarmee je thuis zelf bruiswater maakt. De Nederlandse webshop is van Sodastream Enterprises N.V. in Breda.",
    shipping: {
      text:
        "Standaardlevering is gratis als je bestelling na korting en vóór belastingen meer dan €50 is.",
      source: "https://sodastream.nl/pages/legale-termen",
    },
    returns: {
      text:
        "Je kunt je bestelling tot 14 dagen na ontvangst annuleren; voor bruiswatertoestellen is dat 30 dagen. De retourkosten betaal je zelf, en geopende of gebruikte smaken kun je niet terugsturen.",
      source: "https://sodastream.nl/pages/legale-termen",
    },
    savings: [
      {
        text:
          "Ruil je lege CO2-cilinder om voor een volle, dan betaal je alleen de inhoud: €12,99. Een extra reservecilinder kost €24,99.",
        source: "https://sodastream.nl/pages/co2-gas-cilinder",
      },
      {
        text:
          "Ruil je online om, dan betaal je ook €12 borg per cilinder. Die krijg je terug als SodaStream de lege cilinder binnen 60 dagen na je bestelling in goede staat heeft ontvangen.",
        source: "https://sodastream.nl/pages/legale-termen",
      },
      {
        text:
          "Registreer je bruiswatertoestel op de site, dan krijg je 2 jaar extra garantie.",
        source: "https://sodastream.nl/pages/bruiswatertoestel-registreren",
      },
    ],
    checked: "2026-12-25",
  },
  soulland: {
    about:
      "Soulland is een Deens kledingmerk uit Kopenhagen, opgericht in 2002, met wortels in graffiti en skateboarden. Het merk maakt genderneutrale kleding, zoals overhemden, broeken, truien en jassen, en verkoopt ook schoenen en accessoires.",
    shipping: {
      text:
        "Verzending binnen Europa kost vanaf €12. Bestel je op een werkdag voor 13.00 uur, dan gaat je bestelling dezelfde dag weg; in drukke periodes kan dat 1 tot 3 dagen duren.",
      source: "https://soulland.com/pages/terms-of-service",
    },
    returns: {
      text:
        "Je meldt je retour aan via het online retourportaal; voor afgeprijsde artikelen heb je 14 dagen. Artikelen moeten ongebruikt en ongewassen zijn, in de originele verpakking en met alle labels eraan.",
      source: "https://soulland.com/pages/freight",
    },
    savings: [
      {
        text:
          "Stuur je gebruikte Soulland-kleding in, dan krijg je direct tegoed voor de webshop. Opsturen is gratis.",
        source: "https://soulland.com/apps/retrade",
      },
      {
        text:
          "Onder 'Pre-owned' verkoopt Soulland ook gebruikte kleding.",
        source: "https://soulland.com/pages/reseller",
      },
    ],
    checked: "2026-12-25",
  },
  "db-journey": {
    about: "Db Journey, kortweg Db, is een Scandinavisch merk uit 2012 met rugzakken, koffers en tassen voor reizen en wintersport. De webshop is niet in het Nederlands.",
    returns: { text: "Ongebruikte producten kun je binnen 30 dagen na de verzenddatum gratis terugsturen, met de labels eraan.", source: "https://dbjourney.com/policies/refund-policy" },
    savings: [{ text: "De code geldt eenmalig per klant, niet op afgeprijsde producten en niet op Ramverk-koffers.", source: "https://eu.dbjourney.com/pages/moss-green" }],
    checked: "2026-12-26",
  },
  "aura-faith": {
    about: "Aura&Faith is een sieradenmerk uit Londen met ringen, kettingen en oorbellen van zilver en goud, met de hand gemaakt in Europa. De webshop is alleen in het Engels.",
    shipping: { text: "Standaard bezorgen in Europa duurt 5 tot 7 werkdagen.", source: "https://aurafaith.com/pages/shipping" },
    returns: { text: "Meld een retour binnen 14 dagen na bezorging en stuur hem binnen 30 dagen terug. Oorbellen en op maat gemaakte sieraden kunnen niet retour.", source: "https://aurafaith.com/policies/refund-policy" },
    savings: [{ text: "De code is bedoeld voor je eerste bestelling.", source: "https://aurafaith.com/" }],
    checked: "2026-12-26",
  },
  "flowfit": {
    about: "Flowfit is een Brits merk met sportkleding, zoals leggings, sportbeha's, tops en jacks. De webshop is alleen in het Engels.",
    shipping: { text: "Verzenden naar Europa kost £7,99. Er kunnen nog invoerkosten bij komen.", source: "https://flowfitactivewear.com/policies/shipping-policy" },
    returns: { text: "Retourneren kan binnen 14 dagen na ontvangst. De retourkosten zijn voor jou en er gaat £2 administratiekosten van je terugbetaling af.", source: "https://flowfitactivewear.com/policies/refund-policy" },
    checked: "2026-12-26",
  },
  "robotime": {
    about: "Robotime maakt bouwpakketten voor thuis: houten 3D-puzzels, miniatuurhuisjes, boekensteunen met een scène erin en muziekdozen. De merken ROKR en Rolife horen erbij.",
    returns: { text: "Vraag een retour aan binnen 30 dagen na ontvangst. Stuur je iets terug omdat het niet bevalt, dan betaal je zelf de retourkosten.", source: "https://www.robotimeonline.com/policies/refund-policy" },
    savings: [{ text: "De code is bedoeld voor je eerste bestelling.", source: "https://www.robotimeonline.com/collections/10-off-your-first-order" }],
    checked: "2026-12-26",
  },
  "glas-eyewear": {
    about: "GLAS Eyewear verkoopt leesbrillen, multifocale leesbrillen en zonnebrillen, ontworpen in Stockholm.",
    shipping: { text: "Bezorgen binnen de EU duurt meestal 2 tot 6 werkdagen.", source: "https://www.glaseyewear.us/policies/shipping-policy" },
    returns: { text: "Retourneren kan binnen 30 dagen na ontvangst en kost €6. Een andere maat of sterkte ruil je binnen 60 dagen gratis.", source: "https://www.glaseyewear.us/policies/refund-policy" },
    checked: "2026-12-26",
  },
  "waran-wear": {
    about: "Waran Wear verkoopt katoenen hoodies, T-shirts, sweaters en broeken voor mannen, vrouwen en kinderen, veelal met een ruime pasvorm. De webshop is er in het Engels, Duits, Frans en Spaans, niet in het Nederlands.",
    shipping: { text: "Verzending kost £5,99 en is gratis vanaf £50. Bezorgen in Europa duurt 7 tot 14 werkdagen.", source: "https://waranwear.com/policies/shipping-policy" },
    returns: { text: "Je hebt 30 dagen na ontvangst om een retour aan te vragen. De retourkosten zijn voor jou.", source: "https://waranwear.com/policies/refund-policy" },
    savings: [{ text: "De code is bedoeld voor je eerste bestelling en heeft geen minimumbedrag.", source: "https://waranwear.com/blogs/news/welcome-to-waran-wear-enjoy-10-off-with-code-welcome10" }],
    checked: "2026-12-26",
  },
  "vanille-desire": {
    about: "Vanille Désiré is een Frans familiebedrijf dat zelf bourbonvanille teelt op Madagaskar. Je koopt er vanillestokjes, vanillepoeder, peper en specerijen.",
    shipping: { text: "Verzending naar Nederland is gratis vanaf €39 naar een afhaalpunt en vanaf €89 aan huis. Daaronder kost het €5,90 of €11,90.", source: "https://vanilledesire.com/en/pages/shipping-and-payment-by-country" },
    returns: { text: "Ongeopende producten kun je binnen 14 dagen terugsturen. De retourkosten zijn voor jou.", source: "https://vanilledesire.com/en/policies/refund-policy" },
    savings: [{ text: "De code geldt vanaf €25, eenmalig per klant, op je eerste bestelling.", source: "https://vanilledesire.com/en" }],
    checked: "2026-12-26",
  },
  "retzo": {
    about: "Retzo is een Portugees merk met streetwear voor mannen: jeans, truien, T-shirts, jassen en sneakers. De webshop is er in het Portugees, Spaans en Engels, niet in het Nederlands.",
    shipping: { text: "Bezorgen in Nederland duurt 5 tot 7 werkdagen.", source: "https://www.retzo.pt/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen na bezorging een retour aanvragen. Je regelt de retourzending zelf.", source: "https://www.retzo.pt/policies/refund-policy" },
    savings: [{ text: "De code is bedoeld voor je eerste bestelling, vanaf €40.", source: "https://www.retzo.pt/" }],
    checked: "2026-12-26",
  },
  "comics-kingdom": {
    about: "Comics Kingdom is de Amerikaanse webshop van stripfiguren als Popeye, The Phantom en Bizarro, met prints, kalenders, kleding en cadeaus. De webshop is alleen in het Engels.",
    returns: { text: "Ongebruikte producten kun je binnen 30 dagen na ontvangst terugsturen. De retourkosten zijn voor jou.", source: "https://shop.comicskingdom.com/policies/refund-policy" },
    checked: "2026-12-26",
  },
  "wild-england": {
    about: "Wild England is een Brits merk uit Dorset met vegan handzeep, bodylotion, shampoo en conditioner in navulbare aluminium flessen. De webshop is alleen in het Engels.",
    shipping: { text: "Verzendkosten buiten het Verenigd Koninkrijk zie je bij het afrekenen. In onze test met Nederland als land was dat €18,95.", source: "https://wildengland.uk/policies/shipping-policy" },
    returns: { text: "Ongeopende producten kun je binnen 14 dagen na bezorging gratis terugsturen.", source: "https://wildengland.uk/policies/refund-policy" },
    checked: "2026-12-26",
  },
  "jewellery-fever": {
    about: "Jewellery Fever is een Nederlandstalige webshop met sieraden van roestvrij staal, zoals kettingen, ringen en oorbellen, en met haaraccessoires en tassen.",
    shipping: { text: "Verzending is gratis vanaf €35 in Nederland en vanaf €40 in België.", source: "https://jewelleryfever.nl/" },
    returns: { text: "Je hebt 14 dagen bedenktijd na ontvangst, ook op sale. De retourkosten zijn voor jou.", source: "https://jewelleryfever.nl/policies/refund-policy" },
    checked: "2026-12-26",
  },
  "lichtendirect": {
    about: "Lichtendirect is een Nederlandse verlichtingswinkel, in 2021 begonnen, met hanglampen, plafondlampen, ledstrips en solarlampen uit een eigen magazijn in Hilversum.",
    shipping: { text: "Verzending is gratis binnen Nederland en kost €3,95 naar België.", source: "https://lichtendirect.nl/policies/shipping-policy" },
    returns: { text: "Retourneren is gratis binnen Nederland. Vanuit België kost het €3,95.", source: "https://lichtendirect.nl/policies/refund-policy" },
    savings: [{ text: "De code is bedoeld voor je eerste bestelling.", source: "https://lichtendirect.nl/" }],
    checked: "2026-12-26",
  },
  "poppedijn": {
    about: "Poppedijn is een speelgoedwinkel in Delft, sinds 1985, met houten speelgoed, puzzels, boeken en kinderkleding van natuurlijke materialen.",
    shipping: { text: "Verzending binnen Nederland is gratis vanaf €65.", source: "https://www.poppedijn.nl/" },
    returns: { text: "Je hebt 30 dagen bedenktijd. Het retourlabel betaal je zelf.", source: "https://www.poppedijn.nl/policies/refund-policy" },
    checked: "2026-12-26",
  },
  "gym-revolution": {
    about: "Gym Revolution verkoopt sportkleding voor vrouwen en mannen, zoals sportleggings, sportbeha's, joggingbroeken en jacks.",
    shipping: { text: "Verzending in Nederland kost €4,95 en is gratis vanaf €40.", source: "https://gymrevolution.nl/" },
    returns: { text: "Je hebt 30 dagen om een retour aan te vragen. Retourneren is gratis binnen Nederland.", source: "https://gymrevolution.nl/policies/refund-policy" },
    checked: "2026-12-26",
  },
  "good-for-you": {
    about: "Good For You is een webshop met een winkel in Beverwijk, met voedingssupplementen, vitamines, mineralen en natuurlijke cosmetica.",
    shipping: { text: "Verzending in Nederland kost €5,95 en is gratis vanaf €60, gerekend na aftrek van de korting.", source: "https://goodforyouonline.nl/policies/shipping-policy" },
    returns: { text: "Je kunt je bestelling binnen 14 dagen na ontvangst herroepen.", source: "https://goodforyouonline.nl/policies/refund-policy" },
    savings: [{ text: "De code geldt eenmalig per klant, zonder minimumbedrag, en gaat niet samen met andere kortingscodes.", source: "https://goodforyouonline.nl/" }],
    checked: "2026-12-26",
  },
  "sneakermood": {
    about: "SneakerMood verkoopt sneakers en streetwear van merken als Nike, Air Jordan en Essentials. De winkel levert uit eigen voorraad en via Europese leveranciers en wederverkopers.",
    shipping: { text: "Verzending kost €3,95 in Nederland en €4,95 in België, en is gratis vanaf €180. De levertijd is 2 tot 14 werkdagen.", source: "https://sneakermood.eu/policies/shipping-policy" },
    returns: { text: "Je hebt 14 dagen bedenktijd. De retourkosten zijn voor jou; een retourlabel van de winkel kost €14,95.", source: "https://sneakermood.eu/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "ecoflow": {
    about: "EcoFlow verkoopt draagbare energiestations, zonnepanelen, thuisbatterijen en powerbanks, voor thuis en onderweg.",
    shipping: { text: "Verzending is gratis in de meeste EU-landen. Bestellingen worden meestal binnen 3 tot 7 werkdagen geleverd.", source: "https://nl.ecoflow.com/pages/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen na ontvangst een retour aanvragen. Bij bedenktijd betaal je de verzendkosten en 1,5% tot 2,6% transactiekosten.", source: "https://nl.ecoflow.com/pages/refund-policy" },
    checked: "2026-12-27",
  },
  "inktweb": {
    about: "Inktweb.nl uit Alkmaar verkoopt sinds 2009 inktcartridges, toners, papier en labels, van printermerken en van het eigen huismerk FLWR.",
    shipping: { text: "Verzending kost €4,95 in Nederland en €6,95 in België.", source: "https://www.inktweb.nl/informatie/bestelling-levering/" },
    returns: { text: "Je hebt 14 dagen bedenktijd. Een cartridge of toner waarvan de verzegeling open is, neemt de winkel niet terug.", source: "https://www.inktweb.nl/help/retouren-ruilen/algemene-retourvoorwaarden/" },
    savings: [{ text: "Nieuwe abonnees van de nieuwsbrief krijgen minstens 10% korting op huismerkartikelen.", source: "https://www.inktweb.nl/informatie/kortingscode/" }],
    checked: "2026-12-27",
  },
  "bima-nails": {
    about: "BIMA Nails verkoopt press-on nagels, gellakstickers en nagelwraps waarmee je thuis zelf je nagels doet.",
    shipping: { text: "Verzending kost €4,25 in Nederland en €6,95 in België. In België is verzending gratis vanaf €100.", source: "https://bimanails.nl/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen na ontvangst retourneren, in de originele verpakking. De verzendkosten van de retour zijn voor jou.", source: "https://bimanails.nl/policies/refund-policy" },
    savings: [{ text: "Wie zich inschrijft voor de nieuwsbrief krijgt 10% korting.", source: "https://bimanails.nl/" }],
    checked: "2026-12-27",
  },
  "santa-s-light-shop": {
    about: "Santa's Light Shop verkoopt kerstverlichting voor buiten: LED-figuren, lichtslingers, 3D-sterren en kerstdorpen. De winkel is van het Noorse LE Trading AS.",
    shipping: { text: "Bestellingen worden verzonden vanuit een magazijn in Zweden, met DPD en PostNord. Binnen de EU is de btw inbegrepen en betaal je geen douanekosten.", source: "https://santaslightshop.nl/policies/shipping-policy" },
    returns: { text: "Je kunt ongebruikte artikelen binnen 14 dagen terugsturen naar Zweden. De retourkosten zijn voor jou.", source: "https://santaslightshop.nl/policies/shipping-policy" },
    checked: "2026-12-27",
  },
  "aesthetic-posters": {
    about: "Aesthetic Posters verkoopt posters van onder meer manga, films, muziek, auto's en sport. Je kunt ook een eigen foto of tekening als poster laten drukken.",
    shipping: { text: "Verzending is gratis vanaf €39. Je bestelling wordt binnen 3 werkdagen klaargemaakt en daarna binnen 5 tot 7 werkdagen geleverd.", source: "https://aesthetic-posters.nl/policies/shipping-policy" },
    returns: { text: "Je hebt 14 dagen na ontvangst om een retour te melden. De verzendkosten van de retour zijn voor jou.", source: "https://aesthetic-posters.nl/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "engwe": {
    about: "ENGWE verkoopt elektrische fietsen: vouwfietsen, stadsfietsen en fatbikes, met accu's en accessoires.",
    shipping: { text: "Verzending naar Nederland is gratis. De geschatte levertijd is 7 tot 10 werkdagen.", source: "https://engwe-bikes-eu.com/nl/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen na ontvangst een retour aanvragen. Is er niets mis met de fiets, dan rekent de winkel €200 per e-bike en €100 per accu.", source: "https://engwe-bikes-eu.com/policies/refund-policy" },
    savings: [
      {
        text: "Met het gratis spaarprogramma van ENGWE verdien je punten met aankopen. Vanaf 2.000 punten wissel je ze in voor korting.",
        source: "https://engwe-bikes-eu.com/nl/pages/loyalty-program",
      },
      {
        text: "Word je uitgenodigd door iemand die al klant is, dan krijg je een persoonlijke code voor 15% korting. Je mag dan nog niet eerder bij ENGWE hebben besteld.",
        source: "https://engwe-bikes-eu.com/nl/pages/loyalty-program",
      },
    ],
    checked: "2027-01-02",
  },
  "clearwipe": {
    about: "Clearwipe verkoopt droogdoeken van microvezel en andere schoonmaakspullen voor de badkamer, keuken en ramen. De winkel is van het Amerikaanse Ecomvest LLC.",
    shipping: { text: "Houd rekening met invoerkosten: je bestelling komt rechtstreeks van een leverancier in het buitenland en volgens de winkel betaal jij eventuele invoer-btw, douanerechten en inklaringskosten. Verzending is gratis boven €25 en duurt gemiddeld 6 tot 10 werkdagen.", source: "https://clearwipe.nl/policies/shipping-policy" },
    returns: { text: "Je kunt ongebruikte producten binnen 30 dagen na aankoop terugsturen in de originele verpakking. De winkel betaalt de retourzending; vraag eerst per e-mail een retourlabel aan.", source: "https://clearwipe.nl/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "petrusse": {
    about: "Petrusse is een Frans merk uit Bordeaux met sjaals en stola's van zijde, kasjmier, wol en katoen. De winkel is er in het Engels, Frans, Duits, Spaans en Italiaans, niet in het Nederlands.",
    shipping: { text: "Verzending is gratis vanaf €190 in de eurozone. Daaronder rekende de winkel in onze test €8,50 tot €10 binnen de EU.", source: "https://www.petrusse.com/en/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen retourneren. Buiten Frankrijk zijn de verzendkosten van de retour voor jou.", source: "https://www.petrusse.com/en/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "stubbrn": {
    about: "Stubbrn is een merk uit Madrid met sportkleding voor vrouwen: sportbeha's, tops, leggings en shorts, gemaakt in Portugal van Italiaanse stof. De winkel is alleen in het Engels.",
    shipping: { text: "Let op de verzendkosten: in onze test kostte bezorging in Nederland €11,99. Bij een kleine bestelling is dat meer dan de korting.", source: "https://www.stubbrn.co/pages/faqs" },
    returns: { text: "Je kunt binnen 14 dagen retourneren. De retourkosten zijn voor jou.", source: "https://www.stubbrn.co/pages/returns-guide" },
    checked: "2026-12-27",
  },
  "rewired": {
    about: "Rewired is een Brits merk met truckerpetten, baseballpetten, mutsen en hoodies. De winkel is alleen in het Engels.",
    shipping: { text: "Verzending naar Europa kost £7,99 en is gratis vanaf £100. De winkel verstuurt vanuit het Verenigd Koninkrijk, dus er kunnen invoerkosten bij komen.", source: "https://rewiredclothing.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen retourneren.", source: "https://rewiredclothing.com/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "le-rivage-paris": {
    about: "Le Rivage Paris is een Frans merk met vegan gezichtsverzorging op basis van rode alg, mede opgericht door een apotheker. De winkel is in het Frans en Engels.",
    shipping: { text: "In onze test kostte verzending naar Nederland €9,50. De winkel bezorgt niet in het Verenigd Koninkrijk en de Verenigde Staten.", source: "https://lerivageparis.com/en/pages/faq" },
    returns: { text: "Je kunt binnen 14 dagen retourneren. De retourkosten zijn voor jou.", source: "https://lerivageparis.com/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "swedish-linens": {
    about: "Swedish Linens is een Zweeds merk met beddengoed van 100% biologisch katoen met GOTS-keurmerk. De winkel is in het Engels en Zweeds.",
    shipping: { text: "In onze test kostte verzending naar Nederland €8 tot €12.", source: "https://www.swedishlinens.com/policies/shipping-policy" },
    returns: { text: "Je kunt artikelen die niet zijn afgeprijsd binnen 14 dagen retourneren. De retourkosten zijn voor jou.", source: "https://www.swedishlinens.com/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "artdesigna": {
    about: "Artdesigna uit Wenen verkoopt wanddecoratie op glas, canvas, hout en metaal. De winkel is in het Engels.",
    shipping: { text: "Verzending is gratis. Wanddecoratie op glas wordt eerst voor je gemaakt, dat duurt 2 tot 4 werkdagen. Daarna is de bezorging 2 tot 5 werkdagen.", source: "https://eu.artdesigna.com/policies/shipping-policy" },
    returns: { text: "Let op: volgens de voorwaarden krijg je alleen geld terug bij schade, een gebrek of een verkeerde levering. Meld dat binnen 30 dagen en vraag eerst het retouradres op. Maatwerk en handgemaakte stukken neemt de winkel niet terug.", source: "https://eu.artdesigna.com/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "casecraft": {
    about: "CaseCraft is een Poolse winkel met telefoonhoesjes voor de iPhone 13 tot en met de iPhone 18. Elk hoesje wordt na je bestelling geprint. De winkel is in het Engels.",
    shipping: { text: "In onze test kostte verzending naar Nederland €5,95. Bezorging in Europa duurt 5 tot 10 werkdagen.", source: "https://casecraft.store/policies/shipping-policy" },
    returns: { text: "Een geprint hoesje kun je niet terugsturen als je je bedenkt, omdat het speciaal voor je wordt gemaakt.", source: "https://casecraft.store/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "urbanic": {
    about: "Urbanic is een Italiaans merk met vegan huidverzorging, zoals oogcrème en gezichtscrème. De winkel is in het Italiaans en Engels.",
    shipping: { text: "Verzending naar Nederland kost €3,90 en is gratis boven €59,90. Bezorging duurt 2 tot 7 werkdagen.", source: "https://www.urbanic-cosmetics.com/en/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen retourneren. De retourkosten zijn voor jou.", source: "https://www.urbanic-cosmetics.com/en/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "christies-cashmere": {
    about: "Christies Cashmere is een Schotse winkel met truien, sjaals en mutsen van kasjmier, merino en lamswol. De winkel is alleen in het Engels.",
    shipping: { text: "Houd rekening met invoerkosten: btw en invoerrechten naar Europa zitten niet in de prijs en zijn voor jou. Verzending naar Nederland kostte in onze test €12,95.", source: "https://christiescashmere.co.uk/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen retourneren. De retourkosten zijn voor jou.", source: "https://christiescashmere.co.uk/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "linenstill": {
    about: "Linenstill verkoopt linnen dameskleding en accessoires. Het bedrijf zit in Hongkong. De winkel is in het Engels en rekent in dollars.",
    shipping: { text: "Verzending naar Europa kost $11,99 en is gratis vanaf $109 na korting. Bezorging duurt 7 tot 15 werkdagen en de douane kan voor vertraging zorgen.", source: "https://linenstill.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen retourneren. De retourkosten zijn voor jou.", source: "https://linenstill.com/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "mova-the-label": {
    about: "Mova The Label is een Nederlandse webshop met dameskleding, sieraden en accessoires.",
    shipping: { text: "Verzending is gratis vanaf €75. De winkel bezorgt in Nederland en België.", source: "https://www.movathelabel.nl/policies/shipping-policy" },
    returns: { text: "Je hebt 14 dagen om te retourneren en betaalt zelf de retourkosten. Sale-artikelen, oorbellen, kettingen en haarclips kun je niet terugsturen.", source: "https://www.movathelabel.nl/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "wenz-lifestyle": {
    about: "WenZ Lifestyle uit Hattem verkoopt sfeerverlichting, servies, woondecoratie, cadeaus en dameskleding, van merken als HKliving en Rice.",
    shipping: { text: "Verzending is gratis vanaf €75. Daaronder kostte bezorging in Nederland in onze test €6,95.", source: "https://wenzlifestyle.nl/policies/shipping-policy" },
    returns: { text: "Je kunt tot 14 dagen na ontvangst annuleren en hebt daarna nog 14 dagen om terug te sturen. De retourkosten zijn voor jou.", source: "https://wenzlifestyle.nl/pages/regels-voor-retour" },
    checked: "2026-12-27",
  },
  "miss-color": {
    about: "Miss Color uit Ugchelen verkoopt kleurrijke woonaccessoires, zoals vazen.",
    shipping: { text: "Verzending kost €6,95 in Nederland en €12,95 in België en Duitsland. In die landen is verzending gratis vanaf €45.", source: "https://misscolor.nl/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen retourneren. De retourkosten zijn voor jou.", source: "https://misscolor.nl/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "exul": {
    about: "Exul verkoopt accessoires voor de badkamer en de schoonmaakproducten van FASTDRY, zoals droogdoeken en een dweilsysteem.",
    shipping: { text: "Verzending is gratis in Nederland en België. Wat je voor 23:00 bestelt, gaat dezelfde dag op de post.", source: "https://www.exulsanitair.nl/policies/shipping-policy" },
    returns: { text: "Je kunt ongebruikte producten binnen 30 dagen gratis terugsturen.", source: "https://www.exulsanitair.nl/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "blissify": {
    about: "Blissify uit Eindhoven verkoopt ultrasone reinigers voor sieraden, brillen, horloges en gebitten.",
    shipping: { text: "Verzending is gratis in Nederland en België. Bestel je voor 18:00, dan heb je je pakket volgens de winkel de volgende werkdag.", source: "https://blissify.nl/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen gratis retourneren.", source: "https://blissify.nl/policies/refund-policy" },
    checked: "2026-12-27",
  },
  "medik8": {
    about: "Medik8 is een Brits merk voor huidverzorging, met serums en crèmes met vitamine C en vitamine A. De Nederlandse webshop is ook in het Engels te gebruiken.",
    shipping: { text: "Standaardverzending is gratis vanaf €50.", source: "https://nl.medik8.com/" },
    returns: { text: "Je kunt binnen 30 dagen gratis retourneren, als het product nog minstens halfvol is.", source: "https://eu.medik8.com/policies/refund-policy" },
    checked: "2026-12-28",
  },
  "henryka": {
    about: "Henryka uit het Engelse Hereford verkoopt sieraden van zilver en barnsteen, gemaakt in ateliers in Polen. De winkel is in het Engels, niet in het Nederlands.",
    shipping: { text: "Verzending naar de EU kost £10. Het pakket komt uit het Verenigd Koninkrijk, dus er kunnen invoerkosten bij komen.", source: "https://www.henryka.co.uk/pages/delivery" },
    returns: { text: "Je kunt binnen 30 dagen retourneren. Oorbellen kun je niet terugsturen.", source: "https://www.henryka.co.uk/pages/returns" },
    checked: "2026-12-28",
  },
  "smilla-brav": {
    about: "Smilla Brav is een Duits sieradenmerk uit Heidelberg met handgemaakte oorbellen, kettingen en ringen. De winkel is in het Engels, niet in het Nederlands.",
    shipping: { text: "Let op de verzendkosten: buiten Duitsland kost bezorging in Europa €16. Bij een kleine bestelling is dat meer dan de korting. Vanaf €250 is verzending gratis.", source: "https://www.smillabrav.com/pages/shipping-handling" },
    returns: { text: "Je kunt binnen 14 dagen retourneren, op eigen kosten. Oorbellen, afgeprijsde en gepersonaliseerde sieraden kun je niet terugsturen.", source: "https://www.smillabrav.com/pages/returns" },
    checked: "2026-12-28",
  },
  "inanlou": {
    about: "Inanlou is een horlogemerk uit Dubai, in 2017 opgericht door ontwerper Tara Inanlou. De winkel is er niet in het Nederlands.",
    shipping: { text: "Verzending is wereldwijd gratis met DHL Express of Aramex. Volgens de winkel betaalt het merk de invoerkosten.", source: "https://inanlou.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen retourneren. De verzendkosten terug naar Dubai zijn voor jou.", source: "https://inanlou.com/policies/refund-policy" },
    checked: "2026-12-28",
  },
  "alive-leather": {
    about: "Alive Leather is een Amerikaans merk met leren tassen, zoals totebags, weekendtassen en reistassen. De winkel is in het Engels, niet in het Nederlands.",
    shipping: { text: "In onze test was verzending naar Nederland gratis, met een levertijd van 7 tot 8 werkdagen.", source: "https://aliveleather.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen retourneren, op eigen kosten. Gepersonaliseerde tassen kun je niet terugsturen.", source: "https://aliveleather.com/policies/refund-policy" },
    checked: "2026-12-28",
  },
  "helloloomi": {
    about: "HelloLoomi uit Schagerbrug verkoopt babykleding van merinowol, houten montessorispeelgoed en spullen voor de babykamer. Het is een Nederlands bedrijf, maar de winkel is in het Engels.",
    shipping: { text: "In onze test kostte bezorging in Nederland €12,95. Bij een bestelling onder ongeveer €130 is dat meer dan de korting.", source: "https://helloloomi.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen retourneren, op eigen kosten. Afgeprijsde, tweedehands en gepersonaliseerde producten kun je niet terugsturen.", source: "https://helloloomi.com/policies/refund-policy" },
    checked: "2026-12-28",
  },
  "printworks": {
    about: "Printworks is een Zweeds merk uit Stockholm met fotoalbums, spellen en cadeaus voor in huis. De winkel is in het Engels, niet in het Nederlands.",
    shipping: { text: "Verzending is gratis vanaf €79. Daaronder betaal je vanaf €8.", source: "https://printworksmarket.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen retourneren. Voor het retourlabel gaat er €8 van je terugbetaling af.", source: "https://printworksmarket.com/policies/refund-policy" },
    checked: "2026-12-28",
  },
  "atelier-vesper": {
    about: "Atelier Vesper is een Nederlands parfummerk met parfums en een geurkaars. De winkel is in het Engels.",
    shipping: { text: "In onze test was verzending gratis in Nederland, België, Duitsland, Frankrijk en Spanje.", source: "https://www.ateliervesper.com/policies/shipping-policy" },
    returns: { text: "Je kunt ongeopende producten binnen 14 dagen na ontvangst terugsturen, op eigen kosten.", source: "https://www.ateliervesper.com/policies/refund-policy" },
    checked: "2026-12-28",
  },
  "shesha-ayurveda": {
    about: "Shesha Ayurveda is een merk uit India met haarolie, gezichtscrème en andere verzorging op basis van kruiden. De internationale winkel is in het Engels, met prijzen in dollars.",
    shipping: { text: "Verzending met DHL Express is gratis vanaf $59. Invoerkosten en btw betaal je zelf.", source: "https://int.sheshaayurveda.com/pages/faqs" },
    returns: { text: "Verzorgingsproducten kun je volgens de winkel niet retourneren. Is iets beschadigd, meld dat dan binnen 24 uur.", source: "https://int.sheshaayurveda.com/pages/faqs" },
    checked: "2026-12-28",
  },
  "the-unrivaled-brand": {
    about: "The Unrivaled Brand is een streetwearmerk uit Miami met onder meer hoodies, bomberjacks en bodywarmers. De winkel is in het Engels, niet in het Nederlands.",
    shipping: { text: "Verzending is wereldwijd gratis en duurt 5 tot 9 werkdagen. Btw is voor de EU bij de prijs inbegrepen.", source: "https://theunrivaledbrand.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen retourneren, op eigen kosten.", source: "https://theunrivaledbrand.com/policies/refund-policy" },
    checked: "2026-12-28",
  },
  "keratinova": {
    about: "Keratinova is een Nederlandse webshop met keratinebehandelingen en haarverzorging van merken als Luxliss, Felps en Natureza.",
    shipping: { text: "Verzending kost €4,95 in Nederland en €10 in de rest van de EU. Vanaf €200 is verzending gratis.", source: "https://keratinova.com/policies/shipping-policy" },
    returns: { text: "Je kunt ongeopende producten binnen 30 dagen retourneren.", source: "https://keratinova.com/policies/refund-policy" },
    checked: "2026-12-28",
  },
  "quida": {
    about: "Quida uit Zwolle verkoopt gellak, BIAB en builder gel om zelf je nagels te doen, in ruim 200 kleuren.",
    shipping: { text: "Verzending kost €6,95 in Nederland en is gratis vanaf €60 na korting. Voor België is dat €11,95 en gratis vanaf €100.", source: "https://quida.nl/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen retourneren, op eigen kosten.", source: "https://quida.nl/policies/refund-policy" },
    checked: "2026-12-28",
  },
  "mijn-voordeelshop": {
    about: "Mijn Voordeelshop uit Tiel verkoopt producten voor het huishouden, persoonlijke verzorging en huisdieren, zoals kattenvoer van Felix.",
    shipping: { text: "Verzending kost €4,95 in Nederland en is gratis vanaf €50. Voor België is dat €8,95 en gratis vanaf €100.", source: "https://mijnvoordeelshop.nl/pages/verzenden-retourneren" },
    returns: { text: "Je kunt binnen 14 dagen retourneren, op eigen kosten.", source: "https://mijnvoordeelshop.nl/pages/verzenden-retourneren" },
    checked: "2026-12-28",
  },
  "maison-happy-dogs": {
    about: "Maison Happy Dogs uit het Belgische Herzele verkoopt hondenkoekjes, hondenkleding, speelgoed en accessoires.",
    shipping: { text: "Verzending kost €4,95 naar Nederland en €6,95 binnen België. Vanaf €60 is verzending gratis.", source: "https://maisonhappydogs.be/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen retourneren, op eigen kosten.", source: "https://maisonhappydogs.be/policies/refund-policy" },
    checked: "2026-12-28",
  },
  "caudalie": {
    about: "Caudalie is een Frans merk voor huidverzorging, bekend van de lijnen Vinoperfect, Vinopure, Resveratrol-Lift en Premier Cru.",
    shipping: { text: "Verzending is gratis vanaf €39. Daaronder kost het €4,95. Je hebt je pakket gemiddeld binnen 2 tot 3 werkdagen.", source: "https://nl.caudalie.com/faq/levering" },
    returns: { text: "Je kunt ongebruikte producten binnen 14 dagen terugsturen, op eigen kosten. Gratis cadeaus gaan mee terug.", source: "https://nl.caudalie.com/faq/terugzendbeleid" },
    checked: "2026-12-28",
  },
  "topdierenshop": {
    about: "Topdierenshop is een Nederlandse webshop met voer, snacks, verzorging en accessoires voor hond, kat, knaagdier, vogel, vis en erfdier. De winkel hoort bij Pets Place.",
    shipping: { text: "Verzending is gratis vanaf €32. Daaronder kost het €4,95.", source: "https://www.topdierenshop.nl/verzending" },
    returns: { text: "Je hebt 40 dagen bedenktijd na ontvangst. Daarna heb je 14 dagen om het pakket terug te sturen, op eigen kosten.", source: "https://www.topdierenshop.nl/retour" },
    checked: "2026-12-28",
  },
  "the-health-house": {
    about: "The Health House verkoopt sportvoeding, eiwitten, creatine, vitamines en gezonde voeding. Naast de webshop zijn er eigen winkels in Nederland.",
    shipping: { text: "Verzending met PostNL kost €4,95 in Nederland en is gratis vanaf €60. Naar België kost het €12,10.", source: "https://thehealthhouse.nl/faq/" },
    returns: { text: "Je kunt ongeopende producten binnen 14 dagen retourneren.", source: "https://thehealthhouse.nl/retourneren/" },
    checked: "2026-12-29",
  },
  "darvita": {
    about: "Darvita uit Ede verkoopt voedingssupplementen, zoals druppels met vitamine D3 en K2, zink en liposomale vitamines.",
    shipping: { text: "Verzending kost €6,95 en is gratis boven €50. Bestel je op werkdagen voor 12:00 uur, dan krijg je je pakket de volgende dag.", source: "https://www.darvita.nl/verzending-en-retourneren/" },
    returns: { text: "Je kunt binnen 14 dagen retourneren, op eigen kosten. Capsules, poeders en oliën alleen met een ongebroken verzegeling.", source: "https://www.darvita.nl/verzending-en-retourneren/" },
    checked: "2026-12-29",
  },
  "senup": {
    about: "Senup verkoopt incontinentiemateriaal en huidverzorging, van merken als Tena. Het bedrijf verstuurt vanuit het Belgische Beaumont naar heel Nederland.",
    shipping: { text: "Verzending kost €5,90 tot €8,50 in Nederland, afhankelijk van de vervoerder. Vanaf €75 is verzending gratis.", source: "https://www.senup.nl/senior-help/16-levering" },
    returns: { text: "Je hebt 30 dagen bedenktijd en daarna 30 dagen om het pakket terug te sturen, meestal op eigen kosten.", source: "https://www.senup.nl/senior-help/18-tevreden-of-uw-geld-terug" },
    checked: "2026-12-29",
  },
  "zuss-sap": {
    about: "Zuss & Sap uit Medemblik maakt groentesappen, shots, soepen en sappakketten. Je krijgt ze bevroren thuis, zodat je ze in de vriezer kunt bewaren.",
    shipping: { text: "In onze test kostte verzending met Trunkrs €5,95. Volgens de winkel bezorgen ze boven €90 gratis. Afhalen in Medemblik kan ook.", source: "https://zussensap.nl/veelgestelde-vragen/" },
    returns: { text: "Retourneren kan niet, omdat de sappen beperkt houdbaar zijn.", source: "https://zussensap.nl/wp-content/uploads/2020/06/Algemene-voorwaarden-06-2020.pdf" },
    checked: "2026-12-29",
  },
  "victoria-health": {
    about: "Victoria Health is een Brits familiebedrijf met supplementen, huidverzorging en haarverzorging, waaronder het eigen merk DoSe by VH. De winkel is in het Engels, met prijzen in euro's.",
    shipping: { text: "Invoerrechten en btw zitten bij de prijs in. De verzendkosten zie je bij het afrekenen. Naar Ierland is verzending gratis boven €90.", source: "https://victoriahealth.com/delivery-info/" },
    returns: { text: "Je kunt de meeste producten binnen 30 dagen retourneren. Mail eerst de klantenservice.", source: "https://victoriahealth.com/returns-policy/" },
    checked: "2026-12-29",
  },
  "cult-beauty": {
    about: "Cult Beauty is een Britse beautywebshop met ruim 300 merken voor huidverzorging, make-up, haar en geur, zoals Paula's Choice, The Ordinary en Charlotte Tilbury. De winkel is in het Engels, met prijzen in euro's.",
    shipping: { text: "Standaard verzending kost €3,95 binnen de EU, zonder extra kosten bij levering. Expresbezorging kost €7,50 en is gratis vanaf €200.", source: "https://www.cultbeauty.com/c/info/delivery-information/international-delivery/" },
    returns: { text: "Je kunt ongeopende producten binnen 30 dagen retourneren. Van buiten het VK betaal je de retourkosten zelf.", source: "https://www.cultbeauty.com/c/info/refunds-returns/" },
    checked: "2026-12-29",
  },
  "italian-style": {
    about: "Italian Style uit Urk verkoopt herenmode met een Italiaanse uitstraling, zoals overhemden, poloshirts, truien, jeans en winterjassen.",
    shipping: { text: "In onze test kostte verzending €6,95. Vanaf €59 is verzending gratis. Afhalen in Urk kan ook, op afspraak.", source: "https://italian-style.nl/" },
    returns: { text: "Je kunt ongedragen kleding met kaartjes binnen 14 dagen retourneren. De retourkosten betaal je zelf.", source: "https://italian-style.nl/ruilen-of-retourneren/" },
    checked: "2026-12-29",
  },
  "l-occitane": {
    about: "L'Occitane en Provence maakt handcrèmes, douchegels, geuren en gezichtsverzorging met ingrediënten uit de Provence, zoals sheaboter, amandel en lavendel.",
    shipping: { text: "Standaard levering kost €4,90 en is gratis vanaf €50. Afhalen in een winkel van L'Occitane is gratis.", source: "https://nl.loccitane.com/algemene-verkoopsvoorwaarden" },
    returns: { text: "Neem voor een retour of ruil eerst contact op met de klantenservice. De voorwaarden staan bij de verkoopvoorwaarden.", source: "https://nl.loccitane.com/algemene-verkoopsvoorwaarden" },
    checked: "2026-12-29",
  },
  "veltroni-uomo": {
    about: "Veltroni Uomo is een herenmodezaak in Rome met een webshop. Je vindt er overhemden, polo's, truien, pakken en schoenen, onder andere van Polo Ralph Lauren. De webshop is in het Engels of Italiaans.",
    shipping: { text: "In onze test kostte verzending naar Nederland €14, met levering in 4 tot 5 dagen. Boven €500 is verzending binnen de EU gratis.", source: "https://www.veltroniuomo.com/en/customer-care/shippings" },
    returns: { text: "Je kunt binnen 14 dagen na levering retourneren. De retourkosten betaal je zelf.", source: "https://www.veltroniuomo.com/en/customer-care/returns-and-refunds" },
    checked: "2026-12-29",
  },
  "vitaliano": {
    about: "Vitaliano 1947 uit Bologna maakt zijden stropdassen, vlinderstrikken en pochetten, met de hand gemaakt in Italië. De webshop is in het Engels of Italiaans.",
    shipping: { text: "Verzending naar Nederland kost €24,40. Bij een pochet van €55 is dat meer dan de korting; bij een das van €250 of duurder is de korting hoger dan de verzendkosten.", source: "https://www.vitaliano1947.com/en/shipping/" },
    returns: { text: "Je kunt binnen 14 dagen na levering retourneren, ongebruikt en met de labels eraan. Vraag eerst per mail een retournummer aan.", source: "https://www.vitaliano1947.com/en/returns-and-refunds/" },
    checked: "2026-12-29",
  },
  "hobbybricks": {
    about: "HobbyBricks uit Spanje maakt bouwsets, minifiguren, helmen en stickers van raceauto's voor fans van Formule 1 en GT3. De eigen sets zijn van bouwsteentjes en zijn geen officiële LEGO-producten. De winkel is in het Engels.",
    shipping: { text: "Bij een bestelling van €20 kostte verzending naar Nederland €11 met de post of €15 met UPS. Binnen de EU is verzending gratis vanaf €125.", source: "https://hobbybricks.net/politica-de-envio/" },
    returns: { text: "Je kunt ongebruikte producten binnen 14 dagen na ontvangst retourneren, op eigen kosten. Digitale bouwinstructies kun je niet terugsturen.", source: "https://hobbybricks.net/returns-exchanges/" },
    checked: "2026-12-29",
  },
  "vindicta-bijoux": {
    about: "Vindicta is een juwelier uit het Franse Rennes met zilveren ringen, kettingen, armbanden en oorbellen voor dames en heren. De sieraden zijn van 925 zilver, vaak met natuursteen. De webshop is in het Engels of Frans.",
    shipping: { text: "Verzending binnen de EU kost vanaf €6,90. Het precieze bedrag zie je voor je de bestelling bevestigt.", source: "https://vindicta-bijoux.com/en-us/policies/shipping-policy" },
    returns: { text: "Je hebt 30 dagen om ongedragen sieraden terug te sturen, op eigen kosten. Mail eerst de winkel voor toestemming.", source: "https://vindicta-bijoux.com/en-us/policies/refund-policy" },
    checked: "2026-12-29",
  },
  "wixez": {
    about: "Wixez verkoopt zonnebrillen, brilmonturen en horloges van merken als Carrera, Invicta en adidas. De winkel is in het Engels en verstuurt vanuit Florida in de Verenigde Staten.",
    shipping: { text: "Verzending naar Nederland kostte in onze test €13,95. Het pakket komt uit de VS, dus daar kunnen btw en invoerkosten bij komen.", source: "https://www.wixez.com/policies/shipping-policy" },
    returns: { text: "Je kunt ongebruikte producten binnen 30 dagen na levering terugsturen. Vraag de retour eerst aan en wacht op de instructies.", source: "https://www.wixez.com/policies/refund-policy" },
    checked: "2026-12-29",
  },
  "frnch": {
    about: "FRNCH is een damesmodemerk uit Parijs met jurken, blouses, truien, broeken en tassen, vaak in opvallende kleuren en prints. De webshop is ook in het Nederlands.",
    shipping: { text: "Verzending naar Nederland kost €5 naar een afhaalpunt of €8 thuisbezorgd. Reken op 3 tot 10 werkdagen.", source: "https://www.frnch.fr/en/policies/shipping-policy" },
    returns: { text: "Je hebt 30 dagen vanaf je bestelling om een retour aan te melden. Binnen Europa gaat er €5 retourkosten van je terugbetaling af.", source: "https://www.frnch.fr/en/policies/refund-policy" },
    checked: "2026-12-29",
  },
  "venezianico": {
    about: "Venezianico is een Italiaans horlogemerk van de broers Alberto en Alessandro Morelli, geïnspireerd op Venetië. Je vindt er mechanische horloges en losse banden. De winkel is in het Engels.",
    shipping: { text: "Verzending is wereldwijd gratis vanaf €230.", source: "https://www.venezianico.com/" },
    returns: { text: "Je kunt een ongedragen horloge binnen 14 dagen retourneren, met de originele verpakking en beschermfolie.", source: "https://www.venezianico.com/pages/terms-and-conditions" },
    checked: "2026-12-29",
  },
  "tweedchasse": {
    about: "TweedChasse verkoopt Engelse outdoor- en jachtkleding van tweed, zoals jassen, truien, petten en sokken. Het bedrijf zit in het Franse Tourcoing. De winkel is in het Engels of Frans.",
    shipping: { text: "In onze test kostte verzending naar Nederland €9,90. Bij een kleine bestelling is dat meer dan de korting.", source: "https://www.tweedchasse.com/en/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen retourneren voor geld terug en binnen 60 dagen ruilen. De retourkosten betaal je zelf.", source: "https://www.tweedchasse.com/en/policies/refund-policy" },
    checked: "2026-12-30",
  },
  "a-gallo-colors": {
    about: "A. Gallo Colors uit het Italiaanse Assisi maakt aquarelverf met de hand, in napjes en tubes. Je vindt er ook penselen en papier. De winkel is in het Engels.",
    shipping: { text: "In onze test kostte verzending naar Nederland €9,20.", source: "https://agallocolors.com/policies/shipping-policy" },
    returns: { text: "Meld een retour binnen 14 dagen na ontvangst. De retourkosten betaal je zelf.", source: "https://agallocolors.com/policies/refund-policy" },
    checked: "2026-12-30",
  },
  "amberta": {
    about: "Amberta uit Edinburgh maakt sieraden van zilver, goud en parels: kettingen, armbanden, oorbellen en hangers met een letter. De winkel is in het Engels.",
    shipping: { text: "Verzending zonder tracking is gratis vanaf £25. Met tracking is het gratis vanaf £100. Reken in Europa op 3 tot 14 dagen.", source: "https://amberta.com/pages/delivery-policy" },
    returns: { text: "Je kunt binnen 90 dagen retourneren. Van buiten het VK betaal je de retourkosten zelf, behalve bij schade of een verkeerd product.", source: "https://amberta.com/pages/returns-policy" },
    checked: "2026-12-30",
  },
  "fancime": {
    about: "Fancime uit New York verkoopt sieraden van zilver en goud, zoals kettingen, ringen en oorbellen. Je vindt er ook sieraden van Harry Potter. De winkel is in het Engels, Duits, Frans of Spaans.",
    shipping: { text: "In onze test kostte verzending naar Nederland rond de €9. Je bestelling is er volgens de winkel in 6 tot 10 werkdagen.", source: "https://fanci.me/policies/shipping-policy" },
    returns: { text: "Je kunt ongebruikte sieraden binnen 60 dagen retourneren, in de originele verpakking.", source: "https://fanci.me/policies/refund-policy" },
    checked: "2026-12-30",
  },
  "great-games": {
    about: "Great Games uit het Australische Brisbane maakt en verkoopt bordspellen, kaartspellen en puzzels, waaronder de eigen Vizzles-puzzels. De winkel is in het Engels.",
    shipping: { text: "In onze test kostte verzending naar Nederland €11,95. Bestellingen buiten Australië doen er na verzending 1 tot 4 weken over.", source: "https://greatgames.co/pages/delivery-info" },
    returns: { text: "Je kunt ongeopende spellen binnen 14 dagen retourneren, op eigen kosten.", source: "https://greatgames.co/policies/refund-policy" },
    checked: "2026-12-30",
  },
  "sunplusmoon": {
    about: "SunPlusMoon is een beautywinkel uit Seoul met Koreaanse huidverzorging, make-up en parfum. De winkel is in het Engels, met prijzen in dollars.",
    shipping: { text: "Verzending kostte in onze test $14,90 en is gratis vanaf $79. Het pakket komt uit Zuid-Korea; invoerkosten betaal je zelf.", source: "https://global.sunplusmoon.com/policies/shipping-policy" },
    returns: { text: "Je hebt 14 dagen om een retour aan te vragen.", source: "https://global.sunplusmoon.com/policies/refund-policy" },
    checked: "2026-12-30",
  },
  "glowstation": {
    about: "GlowStation verkoopt Koreaanse huidverzorging, zoals serums, crèmes, zonnebrand en gezichtsmaskers. Het bedrijf zit in Estland en de winkel is in het Engels.",
    shipping: { text: "Verzending binnen de EU is gratis vanaf €30.", source: "https://glowstation.com/" },
    returns: { text: "Je kunt ongeopende producten binnen 14 dagen retourneren, op eigen kosten.", source: "https://glowstation.com/policies/refund-policy" },
    checked: "2026-12-30",
  },
  "molis-co": {
    about: "Molis & Co uit Barcelona maakt babyslaapzakken, slaappakjes en speelkleden van foam. De winkel is in het Engels, Duits, Frans, Italiaans of Spaans.",
    shipping: { text: "Verzending naar Nederland kost €2,95 en is gratis vanaf €45. Reken op 4 tot 10 werkdagen.", source: "https://molisandco.com/en/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen retourneren, ongewassen en met de labels eraan. Er gaat €7,90 retourkosten van je terugbetaling af.", source: "https://molisandco.com/en/policies/refund-policy" },
    checked: "2026-12-30",
  },
  "clarindon": {
    about: "Clarindon Jewellers is een Britse juwelier met horloges, sieraden en accessoires voor horloges, zoals opbergdozen en watchwinders. De winkel is in het Engels.",
    shipping: { text: "In onze test kostte verzending naar Nederland €48,95. De korting is dus pas hoger dan de verzendkosten bij een bestelling vanaf ongeveer €490. Invoerkosten betaal je zelf.", source: "https://www.clarindon.co.uk/policies/shipping-policy" },
    returns: { text: "Je kunt ongedragen producten binnen 14 dagen retourneren. Dat geldt niet voor horlogebanden, oorbellen en speciaal bestelde producten.", source: "https://www.clarindon.co.uk/policies/refund-policy" },
    checked: "2026-12-30",
  },
  "tokki-shop": {
    about: "Tokki-Shop is een Duitse webshop voor K-pop: albums, lightsticks, photocards en merchandise van groepen als Stray Kids en TXT. De winkel is in het Engels, Duits, Frans of Spaans.",
    shipping: { text: "Verzending naar Nederland kost €8,95 en vanaf €60 nog €4,95. Vanaf €150 is het gratis. Het pakket komt uit Duitsland, dus je betaalt geen invoerkosten.", source: "https://tokki-shop.de/en/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen na ontvangst van je bestelling afzien.", source: "https://tokki-shop.de/en/policies/refund-policy" },
    checked: "2026-12-30",
  },
  "roli-online": {
    about: "Roli-online uit Roosendaal verkoopt spullen voor honden: speelgoed, snacks, tuigjes, riemen en hondenkussens.",
    shipping: { text: "Verzending naar Nederland en België kost €3,95 en is gratis vanaf €60.", source: "https://roli-online.nl/" },
    returns: { text: "Je kunt binnen 30 dagen retourneren, op eigen kosten.", source: "https://roli-online.nl/policies/refund-policy" },
    checked: "2026-12-30",
  },
  "petshoppie": {
    about: "Petshoppie uit Middelie verkoopt voer, snacks, speelgoed en verzorging voor honden en katten, van merken als CaroCroc.",
    shipping: { text: "In onze test kostte verzending in Nederland €4,95. Bij een bestelling onder ongeveer €100 is dat meer dan de korting.", source: "https://petshoppie.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen retourneren, op eigen kosten.", source: "https://petshoppie.com/policies/refund-policy" },
    checked: "2026-12-30",
  },
  "kaptein": {
    about: "Kaptein is een wielerwinkel in Amsterdam met racefietsen, fietskleding, onderdelen, trainers en sportvoeding. Je kunt er ook terecht voor een bikefit of onderhoud.",
    shipping: { text: "In onze test kostte verzending in Nederland €7,95.", source: "https://kaptein.cc/nl" },
    returns: { text: "Je kunt binnen 14 dagen na ontvangst retourneren, ook afgeprijsde producten. De retourkosten betaal je zelf.", source: "https://kaptein.cc/nl/policies/refund-policy" },
    checked: "2026-12-30",
  },
  "catsandmore": {
    about: "CatsandMore uit Hoevelaken is een kleine webshop met kattenspeelgoed, cadeauboxen, kattenmanden en verzorging. Een deel is met de hand gemaakt.",
    shipping: { text: "In onze test kostte verzending €4,95. Afhalen in Hoevelaken is gratis.", source: "https://catsandmore.nl/shop/" },
    returns: { text: "Je kunt binnen 14 dagen na ontvangst retourneren, op eigen kosten. Dat geldt niet voor producten die CatsandMore zelf met de hand maakt.", source: "https://catsandmore.nl/retourbeleid/" },
    checked: "2026-12-30",
  },
  "visser-chocolade": {
    about: "Visser Chocolade is een familiebedrijf uit het Limburgse Schimmert. Je bestelt er bonbons, repen en geschenkdozen, en je kunt zelf een doos samenstellen.",
    shipping: { text: "Verzending in Nederland kost €6,95 en is gratis vanaf €50.", source: "https://visserchocolade.nl/pages/verzending-levering" },
    returns: { text: "Chocolade kun je na verzending niet terugsturen. Is er iets beschadigd, mail dan binnen 3 dagen.", source: "https://visserchocolade.nl/policies/refund-policy" },
    checked: "2026-12-30",
  },
  "vescari": {
    about: "Vescari is een Nederlands horlogemerk met herenhorloges met chronograaf en losse leren banden. De winkel is er in het Nederlands en het Engels.",
    shipping: { text: "Verzending is gratis, ook naar het buitenland.", source: "https://vescari.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen retourneren als het product nog in de originele staat is.", source: "https://vescari.com/policies/refund-policy" },
    checked: "2026-12-31",
  },
  "labote": {
    about: "Laboté maakt huidverzorging in een eigen laboratorium in Parijs: crèmes, serums, reinigers en verzorging op maat. De winkel is in het Engels en Frans, niet in het Nederlands.",
    shipping: { text: "Verzending naar Nederland kost €10, ook bij een grote bestelling. Onder €100 is dat meer dan de korting.", source: "https://labote.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen retourneren, op eigen kosten.", source: "https://labote.com/policies/refund-policy" },
    checked: "2026-12-31",
  },
  "bechiva": {
    about: "Bechiva uit het Bulgaarse Plovdiv maakt leren halsbanden, tuigjes en riemen voor kleine honden en katten. Er zijn ook placemats en bureau-onderleggers van gerecycled leer. De winkel is in het Engels, niet in het Nederlands.",
    shipping: { text: "Verzending naar Nederland kost €9,90 en is gratis vanaf €100.", source: "https://www.bechiva.com/pages/shipping" },
    returns: { text: "Je kunt binnen 14 dagen retourneren, op eigen kosten.", source: "https://www.bechiva.com/pages/return-refund" },
    checked: "2026-12-31",
  },
  "atelier-poilu": {
    about: "Atelier Poilu is een Franse webshop voor honden, met jassen, tuigjes, halsbanden, manden en speelgoed. De winkel is niet in het Nederlands; wel in het Engels, Duits en Frans.",
    shipping: { text: "In onze test kostte verzending naar Nederland €9,90. Bij een bestelling onder ongeveer €100 is dat meer dan de korting.", source: "https://www.atelierpoilu.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen retourneren, op eigen kosten.", source: "https://www.atelierpoilu.com/policies/refund-policy" },
    checked: "2026-12-31",
  },
  "divoom": {
    about: "Divoom maakt pixelschermen, bluetoothspeakers en digitale fotolijsten, zoals de Pixoo en de Ditoo. Het bedrijf zit in Hongkong en de winkel is er ook in het Nederlands.",
    shipping: { text: "Standaardverzending naar Nederland was gratis in onze test. Komt het pakket uit China, dan duurt het 7 tot 15 werkdagen.", source: "https://divoom.com/nl-nl/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen na ontvangst retourneren, op eigen kosten.", source: "https://divoom.com/nl-nl/policies/refund-policy" },
    checked: "2026-12-31",
  },
  "holy-skin": {
    about: "Holy Skin is een Franse webshop met Koreaanse huidverzorging: toners, serums, maskers en zonnebrand van merken als I'm From. De winkel is in het Engels en Frans, niet in het Nederlands.",
    shipping: { text: "Verzending naar een afhaalpunt is gratis vanaf €60. Thuisbezorging in Nederland kostte in onze test €7,99.", source: "https://holyskin.fr/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen retourneren. De winkel betaalt de retourkosten.", source: "https://holyskin.fr/policies/refund-policy" },
    checked: "2026-12-31",
  },
  "murier": {
    about: "Mûrier is een kledingmerk uit het Franse Pau met jurken, tops, rokken en broeken, onder meer van zijde en Liberty-katoen. De winkel is in het Engels en Frans, niet in het Nederlands.",
    shipping: { text: "In onze test kostte verzending naar Nederland €8. Vanaf €250 is verzending gratis.", source: "https://murier.store/policies/shipping-policy" },
    returns: { text: "Je kunt retourneren tot 14 dagen na je aankoop, op eigen kosten. Die termijn begint dus al bij het bestellen.", source: "https://murier.store/policies/refund-policy" },
    checked: "2026-12-31",
  },
  "nali": {
    about: "Nalì is een Italiaans merk met sieraden, tassen en accessoires, zoals letterarmbanden en kettingen van roestvrij staal. De winkel is in het Engels en Italiaans, niet in het Nederlands.",
    shipping: { text: "In onze test kostte verzending naar Nederland €10. De winkel noemt gratis verzending vanaf €60 op de voorpagina en vanaf €80 in de voorwaarden; kijk dus bij het afrekenen.", source: "https://nalishop.eu/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen retourneren, op eigen kosten.", source: "https://nalishop.eu/pages/returns-refunds" },
    checked: "2026-12-31",
  },
  "qed": {
    about: "QED is een merk uit Litouwen met drie voedingssupplementen: Sleep, Energy en Hair, los of in een bundel. De winkel is in het Engels, niet in het Nederlands.",
    shipping: { text: "Volgens de winkel is verzending gratis vanaf €75.", source: "https://the-qed.com/" },
    returns: { text: "Je kunt binnen 14 dagen retourneren, op eigen kosten. Dat geldt niet voor geopende verpakkingen.", source: "https://the-qed.com/policies/refund-policy" },
    checked: "2026-12-31",
  },
  "taranis": {
    about: "Taranis verkoopt kinderschoenen van de eerste stapjes tot de tienerjaren: sneakers, sandalen, laarzen en wandelschoenen. Het bedrijf zit in Californië. De winkel is in het Engels, niet in het Nederlands.",
    shipping: { text: "Volgens de winkel is verzending gratis vanaf $60. In onze test was verzending naar Nederland gratis.", source: "https://taraniskids.com/pages/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen na ontvangst retourneren. De winkel houdt dan $10 in voor de retourzending.", source: "https://taraniskids.com/pages/return-policy" },
    checked: "2026-12-31",
  },
  "ecorain": {
    about: "EcoRain verkoopt waterbesparende douchekoppen, regendouches, handdouches en complete douchesets.",
    shipping: { text: "Verzending naar Nederland en België is gratis vanaf €49,95.", source: "https://www.ecorain.nl/policies/shipping-policy" },
    returns: { text: "Je hebt 60 dagen bedenktijd.", source: "https://www.ecorain.nl/policies/refund-policy" },
    checked: "2026-12-31",
  },
  "de-bonte-koe": {
    about: "De Bonte Koe uit Schiedam maakt met de hand bonbons, repen en chocoladecadeaus. Een deel past door de brievenbus.",
    shipping: { text: "Een brievenbuspakje kost €3,75 en een pakket €6,95. Vanaf €50 is verzending in Nederland gratis.", source: "https://debontekoe.nl/policies/shipping-policy" },
    returns: { text: "Chocolade kun je niet terugsturen. Merchandise, zoals mokken en tassen, wel: binnen 14 dagen en op eigen kosten.", source: "https://debontekoe.nl/policies/refund-policy" },
    checked: "2026-12-31",
  },
  "lune-living": {
    about: "Lune Living uit Enschede verkoopt woonaccessoires in rustige, natuurlijke tinten, zoals vazen, kandelaars, dienbladen en zijden bloemen.",
    shipping: { text: "Verzending is gratis vanaf €75.", source: "https://luneliving.nl/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen retourneren. Terugsturen kost ongeveer €7,25.", source: "https://luneliving.nl/policies/refund-policy" },
    checked: "2026-12-31",
  },
  "salimbeni": {
    about: "Salimbeni Profumi is een Italiaans parfummerk met eau de cologne, huisparfum, geurstokjes en autoparfum.",
    shipping: { text: "Verzending in Nederland is gratis vanaf €50.", source: "https://www.salimbeniprofumi.nl/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen retourneren. Dat geldt niet voor bestellingen onder €50.", source: "https://www.salimbeniprofumi.nl/policies/refund-policy" },
    checked: "2026-12-31",
  },
  "reef": {
    about: "Reef is bekend van slippers en sandalen voor strand en surf, en verkoopt ook schoenen en kleding. Dit is de officiële Europese webshop.",
    shipping: { text: "Verzending is gratis vanaf €70. Daaronder kost het €5,50 in Nederland en €7 naar België.", source: "https://www.reef.eu/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen retourneren, op eigen kosten.", source: "https://www.reef.eu/policies/refund-policy" },
    checked: "2026-12-31",
  },
  "allies-of-skin": {
    about: "Allies of Skin maakt huidverzorging met werkzame stoffen zoals peptiden, retinal en vitamine C: serums, crèmes, reinigers en lippenbalsem. De winkel is in het Engels, niet in het Nederlands.",
    shipping: { text: "Verzending is gratis vanaf €100. Daaronder betaalden we in onze test €5 naar Nederland.", source: "https://eu.allies.shop/" },
    returns: { text: "Je kunt binnen 30 dagen na ontvangst retourneren, alleen als het product ongebruikt is.", source: "https://eu.allies.shop/policies/refund-policy" },
    checked: "2027-01-02",
  },
  "lumio": {
    about: "Lumio ontwerpt lampen en speakers, zoals de Lito, een lamp die je openslaat als een boek, en de draagbare speaker Teno. Het bedrijf zit in de VS. De winkel is in het Engels, niet in het Nederlands.",
    shipping: { text: "Standaardverzending is wereldwijd gratis.", source: "https://www.hellolumio.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen na ontvangst retourneren, op eigen kosten.", source: "https://www.hellolumio.com/policies/refund-policy" },
    checked: "2027-01-02",
  },
  "pearl-smile": {
    about: "PearlSmile uit Düsseldorf verkoopt tandpoeder zonder fluoride om vlekken van je tanden te poetsen, los of in een set. De winkel is in het Duits en Engels, niet in het Nederlands.",
    shipping: { text: "Verzending is gratis binnen de EU, met DHL.", source: "https://www.pearlsmile.de/en/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen retourneren als het product ongeopend is. Vanuit Nederland betaal je de retour zelf.", source: "https://www.pearlsmile.de/en/policies/refund-policy" },
    checked: "2027-01-02",
  },
  "rb-atelier": {
    about: "RB Atelier uit Utrecht verkoopt piercingsieraden van zilver en van 9 en 14 karaat goud, zoals neusringen, knopjes en labrets. De winkel is in het Engels, niet in het Nederlands.",
    shipping: { text: "In onze test kostte verzending naar Nederland €5, ook boven €50.", source: "https://rbatelier.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen retourneren als het sieraad ongedragen is. Voor sieraden met een hygiënezegel gelden beperkingen.", source: "https://rbatelier.com/policies/refund-policy" },
    checked: "2027-01-02",
  },
  "doiy": {
    about: "DOIY is een ontwerpmerk uit Barcelona met speelse vazen, glazen, kandelaars en cadeaus. De winkel is in het Engels, Frans en Spaans, niet in het Nederlands.",
    shipping: { text: "In onze test was verzending naar Nederland gratis bij een bestelling van €72. Onder €50 betaalden we €9,95, meer dan de korting.", source: "https://doiydesign.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen na ontvangst retourneren, op eigen kosten.", source: "https://doiydesign.com/policies/refund-policy" },
    checked: "2027-01-02",
  },
  "tropicfeel": {
    about: "Tropicfeel is een Spaans reismerk met sneakers die tegen water kunnen, uitbreidbare rugzakken en jassen in laagjes. De winkel is in het Engels en Spaans, niet in het Nederlands.",
    shipping: { text: "Verzending naar Nederland was gratis in onze test, bij een bestelling van €170.", source: "https://shop.tropicfeel.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen retourneren. Vanuit Nederland gaat er €15 van je terugbetaling af.", source: "https://shop.tropicfeel.com/policies/refund-policy" },
    checked: "2027-01-02",
  },
  "lefrik": {
    about: "Lefrik uit Madrid maakt lichte rugzakken, tassen en reistassen van gerecyclede materialen. De winkel is in het Engels en Spaans, niet in het Nederlands.",
    shipping: { text: "Verzending naar Nederland is gratis vanaf €50. Daaronder kost het €9.", source: "https://www.lefrik.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 60 werkdagen retourneren als het product ongebruikt is.", source: "https://www.lefrik.com/policies/refund-policy" },
    checked: "2027-01-02",
  },
  "petsdojo": {
    about: "Petsdojo uit Karlsruhe verkoopt spullen voor honden en katten, zoals regenjassen, truien, manden, speelgoed en autostoelen. De winkel is er ook in het Nederlands.",
    shipping: { text: "Verzending binnen de EU kost €4,99 en is gratis vanaf €99. De levertijd is 5 tot 9 werkdagen.", source: "https://petsdojo.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen na ontvangst retourneren, op eigen kosten. Meld je retour eerst per e-mail.", source: "https://petsdojo.com/policies/refund-policy" },
    checked: "2027-01-02",
  },
  "theglowk": {
    about: "Theglowk verstuurt Koreaanse huidverzorging en make-up vanuit Zuid-Korea, van merken als Anua, Medicube en Round Lab. De prijzen zijn in dollars. De winkel is in het Engels, niet in het Nederlands.",
    shipping: { text: "Verzending naar de EU kost $15 en is gratis vanaf $70. Er kunnen invoerkosten bij komen; die betaal je zelf.", source: "https://theglowk.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 30 dagen een retour aanvragen, alleen voor ongeopende producten.", source: "https://theglowk.com/policies/refund-policy" },
    checked: "2027-01-02",
  },
  "hannah-turner": {
    about: "Hannah Turner is een Brits keramiekmerk met mokken, schalen, spaarpotten en wanddecoratie in de vorm van dieren. De winkel is in het Engels, niet in het Nederlands.",
    shipping: { text: "In onze test kostte verzending naar Nederland €21,95. Dat is meer dan de korting bij een bestelling onder ongeveer €220. Het pakket komt uit het Verenigd Koninkrijk.", source: "https://hannahturner.co.uk/" },
    returns: { text: "Je kunt binnen 30 dagen na ontvangst een retour aanvragen, als het product ongebruikt is.", source: "https://hannahturner.co.uk/policies/refund-policy" },
    checked: "2027-01-02",
  },
  "yumi-skincare": {
    about: "Yumi Skincare verkoopt Koreaanse huidverzorging, zoals serums, crèmes, reinigers en gezichtsmaskers. De winkel is in het Nederlands en Engels.",
    shipping: { text: "Verzending is gratis vanaf €50 in Nederland en vanaf €80 naar België. Daaronder kost het €4,95 tot €6,95 in Nederland en €9,95 naar België.", source: "https://www.yumiskincare.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen retourneren, op eigen kosten. Geopende producten kun je niet terugsturen.", source: "https://www.yumiskincare.com/policies/refund-policy" },
    checked: "2027-01-02",
  },
  "liore-home": {
    about: "Liore-Home verkoopt bijzettafels, lampen, kunstplanten, serviezen en andere woondecoratie.",
    shipping: { text: "Verzending in Nederland is gratis. Naar België betaalden we in onze test €12,95. De levertijd is meestal 3 tot 7 werkdagen.", source: "https://liore-home.com/policies/shipping-policy" },
    returns: { text: "Je hebt 30 dagen om een retour aan te vragen. Het product moet ongebruikt zijn.", source: "https://liore-home.com/policies/refund-policy" },
    checked: "2027-01-02",
  },
  "ekselans": {
    about: "Ekselans uit Amsterdam verkoopt servies, pannen, glazen, kachels en verzorging van vooral Turkse merken, zoals Karaca, Paşabahçe en Eyüp Sabri Tuncer.",
    shipping: { text: "Verzending kost €7,99 in Nederland en België en is gratis vanaf €99. Dat bedrag geldt na aftrek van de korting: in onze test betaalden we bij €90 wel verzendkosten.", source: "https://ekselansonline.com/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen na ontvangst retourneren, op eigen kosten.", source: "https://ekselansonline.com/policies/refund-policy" },
    checked: "2027-01-02",
  },
  "wolfgames": {
    about: "Wolfgames is een Belgische webshop uit Westerlo met bordspellen, uitbreidingen en Magic the Gathering-kaarten, veel daarvan in het Nederlands.",
    shipping: { text: "Verzending is gratis vanaf €125 naar Nederland en vanaf €75 in België. Daaronder betaalden we in onze test €10,95 naar Nederland en €6,95 in België.", source: "https://wolfgames.be/" },
    checked: "2027-01-02",
  },
  "welvana": {
    about: "Welvana uit Den Haag verkoopt spullen om thuis te ontspannen, zoals verzwaringsdekens, massageapparaten, warmtekussens en acupressuurmatten.",
    shipping: { text: "Verzending van Welvana-producten is in Nederland gratis vanaf €25, daaronder kost het €3,95. Producten van partnermerken worden apart verzonden voor €12,99.", source: "https://welvana.nl/policies/shipping-policy" },
    returns: { text: "Je kunt binnen 14 dagen na ontvangst retourneren, op eigen kosten.", source: "https://welvana.nl/policies/refund-policy" },
    checked: "2027-01-02",
  },
};
