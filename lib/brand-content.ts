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
    checked: "2026-12-08",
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
    checked: "2026-12-02",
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
    about: "Bamboo Basics verkoopt zachte basiskleding en ondergoed van bamboe.",
    checked: "2026-12-01",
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
    checked: "2026-12-01",
  },
  svensson: {
    about: "Svensson verkoopt supplementen en functionele voeding, ingedeeld per gezondheidsdoel.",
    shipping: {
      text: "Verzenden binnen Nederland en België kost €6; vanaf €50 is het gratis. Meestal heb je je bestelling binnen 1 tot 2 werkdagen.",
      source: "https://svensson.eu/policies/shipping-policy",
    },
    checked: "2026-12-01",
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
    checked: "2026-11-28",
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
      "Happy Size is een webshop voor dameskleding in grote maten. Je vindt er kleding voor elke gelegenheid, uit eigen collecties en van andere merken.",
    shipping: {
      text: "Artikelen die op voorraad zijn, worden binnen 3 tot 5 werkdagen geleverd.",
      source: "https://www.happy-size.nl/nl/leveringsvoorwaarden",
    },
    returns: {
      text: "Je hebt 14 dagen om te retourneren. Dat is gratis met het retourlabel dat in het pakket zit; je levert het pakket af bij een DHL-punt.",
      source: "https://www.happy-size.nl/nl/herroepingsrecht",
    },
    checked,
  },
  "xxl-nutrition": {
    about:
      "XXL Nutrition verkoopt sportvoeding en supplementen, zoals eiwitshakes en pre-workouts, voor krachtsporters en recreatieve sporters. De webshop levert in Nederland en België.",
    shipping: {
      text: "Verzenden kost €4,95; vanaf €60 is het gratis.",
      source: "https://xxlnutrition.com/nl/verzending",
    },
    savings: [
      {
        text: "Meld je aan voor de nieuwsbrief, dan krijg je een kortingscode van 10%.",
        source: "https://xxlnutrition.com/nl/xxl-nutrition-kortingscode",
      },
    ],
    checked,
  },
  "gina-tricot": {
    about:
      "Gina Tricot is een Zweeds modemerk uit Borås. Het verkoopt dameskleding zoals tops, breigoed, jeans, jassen en jurken, plus schoenen en accessoires, en heeft aparte lijnen voor tieners (Young) en petite.",
    shipping: {
      text: "Verzenden naar Nederland kost €4,90.",
      source: "https://www.ginatricot.com/nl/klantenservice/levering",
    },
    returns: {
      text: "Je kunt binnen 14 dagen retourneren. De retourkosten van €4,90 gaan van je terugbetaling af.",
      source: "https://www.ginatricot.com/nl/klantenservice/retourneren",
    },
    savings: [
      {
        text: "Nieuwe leden van de Gina Tricot club krijgen 10% korting op hun eerste aankoop. Die korting is 7 dagen geldig en geldt niet voor sieraden, collabs en cadeaubonnen.",
        source: "https://www.ginatricot.com/nl/member",
      },
      {
        text: "In de club spaar je stempels: na 5 aankopen krijg je een beloning. Leden krijgen ook verjaardagsaanbiedingen en eerder toegang tot de sale.",
        source: "https://www.ginatricot.com/nl/member",
      },
    ],
    checked,
  },
  aybl: {
    about:
      "AYBL is een sportkledingmerk voor vrouwen en mannen, met activewear en athleisure zoals leggings, sportbeha's, shorts, hoodies en joggers. Er zijn ook aparte collecties voor hardlopen en golf. Het merk verkoopt vooral online en via een eigen app.",
    shipping: {
      text: "Verzenden kost €6; vanaf €80 is het gratis. De levertijd is 1 tot 2 werkdagen.",
      source: "https://nl.aybl.com/pages/shipping",
    },
    returns: {
      text: "Retourneren kan binnen 30 dagen en is gratis in Nederland. Ruilen kan niet, en ondergoed en sokken zijn uitgesloten.",
      source: "https://nl.aybl.com/pages/returns",
    },
    savings: [
      {
        text: "Studenten krijgen 10% studentenkorting.",
        source: "https://nl.aybl.com/pages/student-discount",
      },
    ],
    checked,
  },
  "hang-eleven": {
    about:
      "Hang Eleven is een modemerk voor mannen met een eigen winkel aan de Haarlemmerdijk in Amsterdam. Het verkoopt onder meer truien, hoodies, jassen, overhemden, jeans en zwemkleding, plus accessoires zoals tassen en sokken.",
    shipping: {
      text: "Vanaf €150 is verzenden gratis. De levertijd is 1 tot 2 werkdagen.",
      source: "https://www.hang-eleven.com/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 14 dagen retourneren. Ruilen is gratis; wil je je geld terug, dan betaal je de retourverzending. Retourneren in de winkel in Amsterdam is gratis.",
      source: "https://www.hang-eleven.com/policies/refund-policy",
    },
    savings: [
      {
        text: "Kies je bij een retour voor winkeltegoed, dan krijg je 115% van de aankoopwaarde terug.",
        source: "https://www.hang-eleven.com/policies/refund-policy",
      },
      {
        text: "Met een account spaar je mee in het loyaliteitsprogramma.",
        source: "https://www.hang-eleven.com/pages/rewards",
      },
    ],
    checked,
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
    checked,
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
      text: "Verzenden kost €4,99; vanaf €75 is het gratis. Bestel je op een werkdag voor 23:00, dan wordt het de volgende werkdag bezorgd.",
      source: "https://www.loavies.com/nl/bezorgingen/",
    },
    returns: {
      text: "Je kunt binnen 14 dagen retourneren. De retourkosten gaan van je terugbetaling af: €2,99 voor de eerste drie artikelen en €0,99 per extra artikel (via een ServicePoint).",
      source: "https://www.loavies.com/nl/retouren/",
    },
    checked,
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
      text: "Vanaf €99 is verzenden gratis.",
      source: "https://eu.blakelyclothing.com/",
    },
    savings: [
      {
        text: "Met het gratis spaarprogramma myBlakely verdien je punten op je aankopen.",
        source: "https://eu.blakelyclothing.com/pages/loyalty-rewards",
      },
    ],
    checked,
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
      text: "Binnen de Benelux is de levertijd 1 tot 2 werkdagen; vanaf €150 is verzenden gratis.",
      source: "https://www.vedder-vedder.com/betaling-en-leveringsvoorwaarden",
    },
    returns: {
      text: "Niet-gepersonaliseerde sieraden met het label 'Retourneerbaar' kun je binnen 14 dagen na ontvangst ongedragen retourneren. Gepersonaliseerde sieraden kun je niet retourneren.",
      source: "https://www.vedder-vedder.com/retourneren",
    },
    checked,
  },
  "hippe-geboortekaartjes": {
    about:
      "Hippe Geboortekaartjes is een Nederlandse webshop voor geboortekaartjes, die ook in België levert. Daarnaast vind je er geboorteborden, enveloppen, stickers, traktaties, kraamcadeaus en zwangerschapsaankondigingen, veel daarvan op maat gemaakt.",
    shipping: {
      text: "Bestel je de definitieve kaartjes op een werkdag voor 18:00, dan worden ze binnen 1 tot 4 werkdagen geleverd. Andere producten duren meestal 3 tot 5 werkdagen.",
      source: "https://hippe-geboortekaartjes.nl/bezorging",
    },
    returns: {
      text: "Voor standaardproducten heb je 14 dagen herroepingsrecht. De meeste producten zijn maatwerk; die kun je niet retourneren.",
      source: "https://hippe-geboortekaartjes.nl/herroepingsrecht",
    },
    savings: [
      {
        text: "Je eerste proefdruk is gratis met de code GRATISPROEF.",
        source: "https://hippe-geboortekaartjes.nl/proefdruk",
      },
    ],
    checked,
  },
  lampen24: {
    about:
      "Lampen24 is een Nederlandse webshop voor verlichting voor binnen en buiten, van lampen en lichtbronnen tot slimme verlichting, kerstverlichting en plafondventilatoren. Er is ook een aparte afdeling voor zakelijke klanten.",
    shipping: {
      text: "Verzenden kost €2,95.",
      source: "https://www.lampen24.nl/verzendkosten",
    },
    returns: {
      text: "Je kunt binnen 30 dagen retourneren. Een retour kost €3,99 per aanmelding (€39,90 voor extra grote artikelen).",
      source: "https://www.lampen24.nl/service/retourneren",
    },
    savings: [
      {
        text: "Via de nieuwsbrief krijg je 10% korting op je eerste bestelling vanaf €99 (sommige merken zijn uitgesloten).",
        source: "https://www.lampen24.nl/",
      },
      {
        text: "Afgeprijsde lampen vind je in de sale en de outlet.",
        source: "https://www.lampen24.nl/c/outlet",
      },
    ],
    checked,
  },
  doonails: {
    about:
      "Doonails verkoopt nagelproducten voor thuis, zoals soft gel press-ons en UV-gelstrips, ook voor je teennagels, plus accessoires en nagelverzorging.",
    shipping: {
      text: "Verzenden kost €6,95 (€9,95 bij bestellingen tot €19,99); vanaf €59 is het gratis. De levertijd is 3 tot 5 werkdagen.",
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
    ],
    checked,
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
      text: "Verzenden kost €3,99; vanaf €50 is het gratis. Bestel je op een werkdag voor 17:00, dan heb je het de volgende dag.",
      source: "https://www.tessv.nl/service/verzending/",
    },
    returns: {
      text: "Je kunt binnen 14 dagen retourneren; de retourkosten (vanaf €4,99 via DHL) betaal je zelf. Ruilen kan zonder verzendkosten voor de nieuwe bestelling.",
      source: "https://www.tessv.nl/service/ruilen-retourneren",
    },
    savings: [
      {
        text: "Op je eerste bestelling krijg je €5 korting.",
        source: "https://www.tessv.nl/service/veelgestelde-vragen/",
      },
    ],
    checked,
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
      text: "Thuisbezorgen kost €4,90 (€4,95 naar een afhaalpunt); vanaf €49 is verzenden gratis.",
      source: "https://pinkgellac.com/policies/shipping-policy",
    },
    returns: {
      text: "Je kunt binnen 30 dagen retourneren; de retourzending betaal je zelf.",
      source: "https://pinkgellac.com/policies/refund-policy",
    },
    savings: [
      {
        text: "Meld je aan bij Join the club, dan krijg je 10% korting.",
        source: "https://www.pinkgellac.com",
      },
      {
        text: "Met het Pink Premium Club-programma spaar je voor beloningen.",
        source: "https://pinkgellac.com/pages/rewards",
      },
    ],
    checked,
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
      "Kapten & Son is een Duits merk voor rugzakken, tassen, horloges en zonnebrillen, met een casual, stedelijke stijl. Het verkoopt vooral via de eigen webshop.",
    checked,
  },
  karwei: {
    about:
      "Karwei is een Nederlandse bouwmarktketen voor klussen, verbouwen, tuin en wonen, met winkels door het hele land en een webshop met gereedschap, verf, bouwmaterialen en tuinartikelen. Karwei hoort net als Gamma bij Intergamma.",
    checked,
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
      text: "Vanaf €35 is verzenden gratis.",
      source: "https://www.rituals.com/nl-nl/faq-overview",
    },
    checked,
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
      "Body & Fit is een webshop voor sportvoeding, zoals eiwitshakes, repen en supplementen, en voor sportkleding en accessoires. Er zijn producten van het eigen merk en van andere merken.",
    shipping: {
      text: "Vanaf €49 is verzenden gratis.",
      source: "https://www.bodyandfit.com/nl-nl/customer-service",
    },
    savings: [
      {
        text: "Body & Fit heeft een eigen klantenprogramma: de Body&Fit Club.",
        source: "https://www.bodyandfit.com/nl-nl/customer-service",
      },
    ],
    checked,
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
      text: "Een bestelling wordt meestal binnen 3 tot 4 werkdagen bezorgd via PostNL.",
      source: "https://www.parfumdreams.nl/verzendkosten",
    },
    returns: {
      text: "Ongebruikte, ongeopende artikelen in de originele verpakking kun je binnen 180 dagen retourneren.",
      source: "https://www.parfumdreams.nl/180-dagen-recht-van-teruggave",
    },
    checked,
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
      text: "Standaard verzenden met PostNL kost €5,99 en duurt 2 tot 3 werkdagen; express met UPS kost €9,99.",
      source: "https://www.levi.com/NL/nl_NL/info/shipping",
    },
    returns: {
      text: "Je kunt binnen 28 dagen na bezorging gratis retourneren.",
      source: "https://www.levi.com/NL/nl_NL/legal/terms-and-conditions",
    },
    savings: [
      {
        text: "Studenten krijgen 20% korting op artikelen voor de volle prijs; dat is niet te combineren met andere acties.",
        source: "https://www.studentbeans.com/student-discount/nl/levi-s",
      },
      {
        text: "Nieuwe abonnees op de nieuwsbrief krijgen 10% korting.",
        source: "https://www.levi.com/NL/nl_NL/legal/terms-and-conditions",
      },
    ],
    checked,
  },
  nike: {
    about:
      "Nike is een Amerikaans sportmerk uit Oregon dat schoenen, kleding en accessoires maakt voor hardlopen, voetbal, basketbal, training en vrije tijd, met bekende lijnen als Air Max, Air Force 1 en Jordan.",
    shipping: {
      text: "Verzenden kost €5 en duurt 2 tot 6 werkdagen. Voor Nike Members is verzenden gratis vanaf €50, voor gasten vanaf €99.",
      source: "https://www.nike.com/nl/help/a/verzending-levering",
    },
    returns: {
      text: "Je kunt binnen 30 dagen gratis retourneren. Nike By You-producten kun je niet retourneren.",
      source: "https://www.nike.com/nl/help/a/retourbeleid",
    },
    savings: [
      {
        text: "Met een gratis Nike Membership krijg je gratis verzending vanaf €50, ledenacties en eerder toegang tot nieuwe releases.",
        source: "https://www.nike.com/nl/help/a/voordelen-voor-members",
      },
      {
        text: "Studenten krijgen korting nadat ze hun studentenstatus hebben bevestigd.",
        source: "https://www.nike.com/nl/help/a/voordelen-voor-members",
      },
    ],
    checked,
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
      text: "Bestel je voor 21:00, dan wordt je bestelling dezelfde dag verzonden.",
      source: "https://www.appelhoes.nl/",
    },
    returns: {
      text: "Je hebt 60 dagen bedenktijd en ruilen is gratis.",
      source: "https://www.appelhoes.nl/",
    },
    checked: "2026-11-30",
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
      "Clearsmile verkoopt producten voor tanden bleken en mondverzorging, zoals whitening strips, tandpasta en een elektrische tandenborstel.",
    checked: "2026-11-30",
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
    returns: {
      text: "Je moet het product binnen 30 dagen na verzending van je bestelling terugsturen. Retourneren via een DHL-punt met een FITT-retourlabel kost €5,00.",
      source: "https://fittwear.nl/en/return/",
    },
    checked: "2026-11-30",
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
    checked: "2026-11-30",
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
      "Guts & Gusto verkoopt dameskleding, vooral jeans, en daarnaast schoenen, sieraden en accessoires.",
    shipping: {
      text: "Verzenden binnen Nederland kost €4,95 per bestelling; vanaf €75 is het gratis.",
      source: "https://www.gutsgusto.com/nl/service/verzending/wat-zijn-jullie-verzendkosten",
    },
    returns: {
      text: "Je hebt 14 dagen vanaf ontvangst om je pakket te retourneren.",
      source: "https://www.gutsgusto.com/nl/service/retourneren/wat-is-de-retourtermijn",
    },
    checked: "2026-11-30",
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
      "heine verkoopt damesmode, schoenen, accessoires en woonproducten.",
    checked: "2026-11-30",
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
    checked: "2026-11-30",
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
      text: "Je hebt 30 dagen om artikelen te retourneren. Het terugsturen van je pakket is gratis.",
      source: "https://www.large.nl/customer-service/frequently-asked-questions/faq-retoure.html/",
    },
    savings: [
      {
        text: "Met een aanmelding voor de nieuwsbrief krijg je 15% korting op je volgende bestelling.",
        source: "https://large.nl/",
      },
      {
        text: "Large heeft een studentenkorting via ISIC.",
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
      text: "Producten worden digitaal geleverd en zijn direct beschikbaar nadat je betaald hebt. Bij bankoverschrijving duurt het 1 tot 2 werkdagen.",
      source: "https://licentie2go.com/bestellen-levering",
    },
    returns: {
      text: "Je kunt retourneren tot 30 dagen na aankoop, zolang je de verzegeling niet hebt verbroken. Je krijgt de waarde van je aankoop als shoptegoed.",
      source: "https://licentie2go.com/retourneren",
    },
    savings: [
      {
        text: "Met het vertel-een-vriendprogramma krijg je extra korting.",
        source: "https://licentie2go.com/",
      },
    ],
    checked: "2026-11-30",
  },
  livin24: {
    about:
      "Livin24 is een webshop voor meubels en woonaccessoires, zoals stoelen, banken, tafels, kasten en poefs.",
    shipping: {
      text: "In Nederland en België is bezorgen gratis vanaf €30. De actuele levertijd staat op de productpagina.",
      source: "https://www.livin24.com/service/shipping-returns/",
    },
    savings: [
      {
        text: "Met een aanmelding voor de nieuwsbrief krijg je €10 korting op je eerste bestelling.",
        source: "https://www.livin24.com/",
      },
    ],
    checked: "2026-11-30",
  },
  lookfantastic: {
    about:
      "Lookfantastic is een online beautywinkel met huidverzorging, haarproducten, make-up, parfum en lichaamsverzorging.",
    returns: {
      text: "Je hebt 30 dagen na ontvangst van je bestelling om een retour aan te vragen.",
      source: "https://www.lookfantastic.nl/c/info/refunds-returns/",
    },
    savings: [
      {
        text: "Studenten kunnen extra korting krijgen via de studentenpartners van de winkel.",
        source: "https://www.lookfantastic.nl/c/student-discount/",
      },
    ],
    checked: "2026-11-30",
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
      "Lounge verkoopt ondergoed, lingerie en loungekleding, vooral voor vrouwen.",
    checked: "2026-11-30",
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
    checked: "2026-11-30",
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
    checked: "2026-11-30",
  },
  "new-york-pizza": {
    about:
      "New York Pizza is een pizzaketen waar je online pizza kunt bestellen om te laten bezorgen of af te halen.",
    shipping: {
      text: "Voor bezorging geldt een minimale bestelwaarde van €9,99; in buitengebieden kan dat oplopen tot €19,99. De bezorgkosten verschillen per vestiging.",
      source: "https://service.newyorkpizza.nl/hc/nl/articles/25467984800797-Wat-is-de-bezorgbijdrage",
    },
    checked: "2026-11-30",
  },
  "ninja-kitchen": {
    about:
      "Ninja verkoopt keukenapparaten, zoals airfryers, blenders en multicookers.",
    checked: "2026-11-30",
  },
  nordvpn: {
    about:
      "NordVPN verkoopt abonnementen op een VPN-dienst voor online privacy en beveiliging.",
    checked: "2026-11-30",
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
      text: "Verzenden naar Nederland kost €5,49 aan huis of €4,99 naar een afhaalpunt; vanaf €100 is het gratis. Bestel je op een werkdag voor 23:59, dan wordt je bestelling dezelfde dag verzonden.",
      source: "https://oliviakate.nl/pages/veelgestelde-vragen",
    },
    returns: {
      text: "Je kunt binnen 14 dagen na ontvangst retourneren of ruilen. Retourneren met Returnista kost vanaf €6,95; retourneren in de winkel in Haarlem is gratis. De retourkosten krijg je niet terug.",
      source: "https://oliviakate.nl/pages/retour-aanmelden-olivia-kate",
    },
    savings: [
      {
        text: "Met een aanmelding voor de nieuwsbrief krijg je 15% korting op je eerste bestelling.",
        source: "https://www.oliviakate.nl",
      },
    ],
    checked: "2026-11-30",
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
      "Padeldirect is een webshop voor padelrackets, padelschoenen, kleding en tassen.",
    checked: "2026-11-30",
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
      text: "Bezorgen is altijd gratis. Je bestelt vanaf €45.",
      source: "https://picnic.app/nl/veelgestelde-vragen/",
    },
    returns: {
      text: "Is een product niet goed of ontbreekt het, dan meld je dat in de app en kies je voor geld terug. Dat staat binnen 3 werkdagen op je rekening.",
      source: "https://picnic.app/nl/veelgestelde-vragen/",
    },
    checked: "2026-11-30",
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
    savings: [
      {
        text: "Bij een nieuw jaarabonnement op een website krijg je 1 jaar gratis een eigen domeinnaam.",
        source: "https://www.squarespace.com",
      },
    ],
    checked: "2026-11-30",
  },
  stronger: {
    about:
      "Stronger is een sportkledingmerk met onder meer sportbeha's, leggings, tops, broeken, jassen en thermokleding.",
    returns: {
      text: "Je hebt 30 dagen na ontvangst om een retour aan te vragen. De retourkosten gaan van je terugbetaling af en de oorspronkelijke verzendkosten krijg je niet terug.",
      source: "https://www.strongerlabel.com/nl/return-exchanges-policy",
    },
    checked: "2026-11-30",
  },
  subdued: {
    about:
      "Subdued verkoopt kleding en accessoires, zoals truien, jassen, denim, jurken, hoodies en zwemkleding. Er is ook een cadeaukaart.",
    savings: [
      {
        text: "Met een aanmelding voor de nieuwsbrief krijg je 10% korting op je eerste bestelling.",
        source: "https://www.subdued.com/",
      },
    ],
    checked: "2026-11-30",
  },
  tennisdirect: {
    about:
      "Tennisdirect is een webshop voor tennisrackets, tennisschoenen, kleding en tassen.",
    checked: "2026-11-30",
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
    checked: "2026-11-30",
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
    returns: {
      text: "Je kunt je bestelling tot 14 dagen na ontvangst annuleren. De kosten van de retourzending zijn voor jou. Gepersonaliseerde producten kun je niet retourneren.",
      source: "https://www.yoursurprise.nl/retourneren-herroepingsrecht",
    },
    savings: [
      {
        text: "Met een aanmelding voor de nieuwsbrief krijg je 10% korting op je eerste aankoop.",
        source: "https://www.yoursurprise.nl/",
      },
    ],
    checked: "2026-11-30",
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
    about: "HelloChair verkoopt stoelen, eettafels, banken, verlichting en tuinmeubels, ook van merken als Vitra, HAY, Fermob en Zuiver. Er zijn winkels in Breda, Bussum, Culemborg en Delft.",
    shipping: {
      text: "Standaardverzending is gratis vanaf €50 en kost daaronder €3,95. Bezorgen op afspraak kost €34,95 (gratis bij een eettafel).",
      source: "https://hellochair.nl/pages/bestellen-bezorgen",
    },
    returns: {
      text: "Je vraagt een retour binnen 30 dagen aan. De retourkosten zijn meestal voor jou, van €7,50 voor een brievenbuspakket tot €75 voor tafels en banken.",
      source: "https://hellochair.nl/pages/retourneren-garantie",
    },
    checked: "2026-12-04",
  },
  "blush-fashionstore": {
    about: "Webshop voor dameskleding en accessoires: jurken, tops, broeken, schoenen, sieraden en parfum.",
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
    about: "Nederlandse familiezaak (sinds 2006) met merkkleding, schoenen en accessoires voor heren, dames en kinderen, onder meer Calvin Klein, Hugo Boss en Parajumpers.",
    shipping: {
      text: "Gratis verzending vanaf €60; de verzendkosten onder dat bedrag staan niet vermeld.",
      source: "https://www.jhpfashion.nl",
    },
    savings: [{ text: "Nieuwsbriefinschrijving geeft 10% korting; daarnaast is er het spaarprogramma JHP Loyalty.", source: "https://www.jhpfashion.nl" }],
    checked: "2026-12-06",
  },
  "wonderjeans": {
    about: "Nederlands jeansmerk voor vrouwen met onder meer relaxed, flared en high waist modellen in maat 34 tot 46, verkrijgbaar in winkels in Nederland en online.",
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
    about: "Sneakerwinkel uit Weert met onder meer Nike, Air Jordan, New Balance en Adidas, plus Fear of God Essentials-kleding en sneakeraccessoires.",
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
    about: "Modewinkel uit Geel (België) met damesmode in alle maten, zoals jurken, broeken, jassen, schoenen en accessoires.",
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
    about: "Nederlands make-upmerk uit Alkmaar met onder meer foundation, lipstick, mascara en bruiningsdruppels, ook verkrijgbaar bij geselecteerde winkels.",
    checked: "2026-12-06",
  },
  "a-bloom-skincare": {
    about: "Webshop met biologische huidverzorging (Slow Skincare): reinigers, serums, crèmes en SPF, gesorteerd op huidtype en huidprobleem.",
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
    about: "Webshop met natuurlijke huidverzorging met bioactives: reinigers, serums, crèmes en SPF30, met een huidtest om te kiezen.",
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
    about: "Nederlands merk uit Delft met voedingsproducten (crème, shake, smoothie bowl) en thuissport-abonnementen voor mensen die vitaal en fit ouder willen worden.",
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
    about: "Deens merk voor baby- en kinderproducten: kleding, speelgoed, eetspullen en babyspullen.",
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
    about: "Nederlands merk van handgemaakte schoenen (sneakers, loafers, laarzen) met ook kleding en accessoires, ontworpen in Nederland.",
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
    savings: [{ text: "De code is bedoeld voor je eerste bestelling.", source: "https://elaineserenum.com/" }],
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
    savings: [{ text: "De code is bedoeld voor je eerste bestelling.", source: "https://amorimori.com/en" }],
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
};
