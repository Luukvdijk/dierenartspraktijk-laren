// All copy for the concept lives here. Texts come from daplaren.nl (2026-12-17),
// shortened and updated: no "ruim 21 jaar" (written in 2018), "u" throughout like the current site.

export const practice = {
  name: "Dierenartspraktijk Laren",
  owner: "Jan Mulder",
  street: "'t Paadje 36",
  city: "1251 RJ Laren",
  region: "Laren, Blaricum en Eemnes",
  phone: "035 531 5358",
  phoneHref: "tel:+31355315358",
  email: "info@dierenartslaren.nl",
  routeHref:
    "https://www.google.com/maps/dir/?api=1&destination=Dierenartspraktijk+Laren,+Het+Paadje+36,+1251+RJ+Laren",
  mapEmbed: "https://www.google.com/maps?q=Dierenartspraktijk+Laren+-+Jan+Mulder,+Het+Paadje+36,+Laren&z=16&output=embed",
  since: 1997,
};

export const emergency = {
  clinic: "Spoedkliniek Gezelschapsdieren Midden Nederland",
  clinicPlace: "Utrecht",
  clinicPhone: "0900 222 3000",
  clinicHref: "tel:+319002223000",
  alt: "Nova Spoedkliniek",
  altPlace: "Baarn",
  altPhone: "035 782 0900",
  altHref: "tel:+31357820900",
};

// day: 0 = Sunday. Practice open 9:00 to 12:00 and 13:00 to 18:00 on weekdays, phone from 8:30.
export type Day = { day: number; label: string; blocks?: [string, string][] };
export const hours: Day[] = [
  { day: 1, label: "Maandag", blocks: [["09:00", "12:00"], ["13:00", "18:00"]] },
  { day: 2, label: "Dinsdag", blocks: [["09:00", "12:00"], ["13:00", "18:00"]] },
  { day: 3, label: "Woensdag", blocks: [["09:00", "12:00"], ["13:00", "18:00"]] },
  { day: 4, label: "Donderdag", blocks: [["09:00", "12:00"], ["13:00", "18:00"]] },
  { day: 5, label: "Vrijdag", blocks: [["09:00", "12:00"], ["13:00", "18:00"]] },
  { day: 6, label: "Zaterdag" },
  { day: 0, label: "Zondag" },
];
export const phoneHours = { from: "08:30", to: "18:00" };

export const hero = {
  title: "Rustige, uitgebreide zorg voor uw huisdier",
  intro:
    "Sinds 1997 de dierenarts van Laren, Blaricum en Eemnes. Voor honden, katten, konijnen en knaagdieren, met eigen röntgen, laboratorium en operatiekamer.",
  image: "/img/da2.jpg",
  imageAlt: "Dierenarts Jan Mulder in de behandelkamer met twee honden en een kat op de tafel",
};

export const services = [
  {
    title: "Consult en vaccinatie",
    body: "Voor controles, vaccinaties, klachten en advies. Wij werken alleen op afspraak, zodat er tijd is voor u en uw dier.",
  },
  {
    title: "Onderzoek in eigen huis",
    body: "Röntgen, bloed-, urine- en microscopisch onderzoek doen we grotendeels zelf. Uitslagen van bloedonderzoek heeft u vaak dezelfde dag.",
  },
  {
    title: "Gebitsbehandeling",
    body: "Gebitsreiniging en extracties onder narcose, met gasanesthesie en bewaking door een anesthesie-assistente.",
  },
  {
    title: "Operaties",
    body: "Sterilisaties, castraties en tumoroperaties in onze eigen operatiekamer, met een aparte recovery voor kleine dieren.",
  },
  {
    title: "Specialistische chirurgie",
    body: "Orthopedisch chirurg Franc Viehoff opereert wekelijks bij ons: knieën, heupen, ellebogen, fracturen en weke delen.",
  },
  {
    title: "Voeding en medicijnen",
    body: "Dieetvoeding, ontwormings- en vlooienmiddelen haalt u bij ons af. Herhaalrecepten kunt u telefonisch of online aanvragen.",
  },
];

export const diagnostics = [
  { title: "Bloedonderzoek", body: "Eigen bloedanalyse, dus snel de belangrijkste waarden. Voor nader onderzoek schakelen we een extern lab in." },
  { title: "Röntgen", body: "Voor botten, gewrichten, borst en buik. Ook goede pre-screening van heupen en ellebogen voor officiële foto's." },
  { title: "Echo", body: "Van blaas, lever, nieren, hart en meer, door specialisten uit Amsterdam en Utrecht." },
  { title: "Bloeddruk", body: "Vooral bij oudere katten, in een zo rustig mogelijke ruimte zodat de meting klopt." },
  { title: "Allergietest", body: "Huidtest plus bloedonderzoek op antistoffen, waarna een gerichte therapie kan starten. Bij katten niet betrouwbaar." },
];

export const surgeon = {
  name: "Franc Viehoff",
  role: "Specialist orthopedische en weke delen chirurgie",
  image: "/img/chirurgie.jpg",
  imageAlt: "Franc Viehoff en Jan Mulder samen aan het opereren",
  body: [
    "Franc studeerde in 1988 af als dierenarts en volgde daarna de opleiding Specialistische Chirurgie aan de Universiteitskliniek voor Gezelschapsdieren in Utrecht.",
    "Hij is elke week in Laren voor orthopedisch advies en gespecialiseerde operaties. Uw dier hoeft dus niet naar een kliniek ver weg.",
  ],
  groups: [
    {
      title: "Knie, heup en elleboog",
      items: [
        "TTA (Tibial Tuberosity Advancement)",
        "Patella luxatie (loszittende knieschijf)",
        "Kniechirurgie",
        "HD (heupdysplasie)",
        "Femurkopexcisie",
        "Herstel heupluxatie",
        "ED (elleboogdysplasie)",
        "LPC (los processus coronoïdeus)",
        "LPA (los processus anconeus)",
        "Ulnectomie",
        "Tendinopathie bicepspees",
      ],
    },
    {
      title: "Botten en ledematen",
      items: ["Herstel fracturen", "Pootamputatie"],
    },
    {
      title: "Weke delen",
      items: [
        "Verwijderen van tumoren",
        "Reconstructie",
        "Huidplastieken",
        "Huidtransplantaties",
        "Hernia perinealis",
        "Urethrostomie",
        "Long-lever resecties",
        "Darmoperaties",
      ],
    },
  ],
};

export const narcoseSteps = [
  { title: "Gesprek en controle", body: "We bespreken de gezondheid van uw dier en kijken het na voordat er iets gebeurt." },
  { title: "Rustig worden", body: "Een kalmerende injectie. Vanaf nu blijft er altijd een medewerker bij uw dier." },
  { title: "Gasanesthesie", body: "Elk dier wordt geïntubeerd en krijgt gasnarcose met extra zuurstof, aangesloten op bewakingsapparatuur." },
  { title: "Bewaking", body: "De anesthesie-assistente houdt uw dier de hele ingreep in de gaten en houdt een verslag bij." },
  { title: "Warm bijkomen", body: "Katten, konijnen, knaagdieren en kleine honden komen bij in een recovery box met warmte en zuurstof." },
  { title: "Wij bellen u", body: "Zodra uw dier wakker is hoort u hoe het ging. Meestal mag het een paar uur later weer naar huis." },
];

export const team = [
  {
    name: "Jan Mulder",
    role: "Dierenarts en eigenaar",
    image: "/img/da2.jpg",
    imageAlt: "Jan Mulder met twee honden en een kat",
    body: "Dierenarts sinds 1992, eerst bij de faculteit in Utrecht en de spoedkliniek in Amsterdam. In 1997 begon hij zijn eigen praktijk op 't Paadje. Zelf heeft hij twee honden en een kat.",
  },
  {
    name: "Franc Viehoff",
    role: "Orthopedisch chirurg",
    image: "/img/chirurgie.jpg",
    imageAlt: "Franc Viehoff tijdens een operatie",
    body: "Specialist orthopedische en weke delen chirurgie. Elke week in de praktijk voor advies en operaties.",
  },
  {
    name: "Sandra",
    role: "Assistente",
    image: "/img/sandra.jpg",
    imageAlt: "Sandra met haar hond Lola",
    body: "Sinds 2006 aan de balie en in de behandelkamer, elke dag behalve woensdag. \"Ik zorg voor ze zoals ik dat voor mijn eigen dieren zou doen.\"",
  },
];

export const reviews = {
  score: "4,9",
  count: 17,
  url: "https://www.google.com/maps?cid=16487968043877634697",
  items: [
    {
      name: "Anna de Vries",
      when: "2025",
      text: "Neemt altijd rustig de tijd en de liefde voor dieren is echt te zien. Ook onze honden gaan nog steeds mee naar binnen en zijn blij Jan weer te zien, ondanks dat ze de behandelingen natuurlijk niet leuk vinden.",
    },
    {
      name: "Rachel",
      when: "2026",
      text: "Mijn dier werd super fijn en snel geholpen, met duidelijke uitleg en oprechte aandacht. Op advies van mijn eigen dierenarts ben ik helemaal vanuit Zoetermeer hierheen gereden, en dat was het absoluut waard.",
    },
    {
      name: "Lisa de Gunst",
      when: "2026",
      text: "Zeer vriendelijke en professionele dierenarts. Aanrader!",
    },
  ],
};

export const faq = [
  {
    q: "Heeft u een inloopspreekuur?",
    a: "Nee, wij werken alleen op afspraak. Zo heeft de dierenarts genoeg tijd en aandacht voor u en uw dier. U maakt een afspraak online, telefonisch of aan de balie.",
  },
  {
    q: "Wat doe ik bij spoed buiten openingstijden?",
    a: `Bel de ${emergency.clinic} in ${emergency.clinicPlace}: ${emergency.clinicPhone}. U kunt ook terecht bij de ${emergency.alt} in ${emergency.altPlace}: ${emergency.altPhone}.`,
  },
  {
    q: "Kan ik medicijnen ophalen zonder afspraak?",
    a: "Alleen herhaalrecepten. Net als een apotheek voor mensen mogen wij medicijnen alleen meegeven op voorschrift van de dierenarts. Een antibioticakuur, ook oog- en oorzalf met antibiotica, kan alleen als de dierenarts uw dier heeft gezien.",
  },
  {
    q: "Maakt u officiële heup- en elleboogfoto's?",
    a: "Nee, maar wel goede pre-screeningsfoto's. Daarmee ziet u vaak al of het zin heeft om officiële foto's te laten maken.",
  },
  {
    q: "Hoe lang blijft mijn dier na een operatie?",
    a: "Meestal een paar uur. Zodra uw dier wakker is bellen wij u, en het mag naar huis zodra het stabiel is.",
  },
  {
    q: "Komen jullie uit Blaricum of Eemnes ook?",
    a: "Ja. De praktijk ligt in Laren, maar veel van onze patiënten komen uit Blaricum, Eemnes en de rest van het Gooi.",
  },
];

export const usefulLinks = [
  { name: "Spoedkliniek Gezelschapsdieren Midden Nederland", phone: "0900 222 3000" },
  { name: "Nova Spoedkliniek Baarn", phone: "035 782 0900" },
  { name: "Medisch Centrum voor Dieren", phone: "020 740 0600" },
  { name: "Dierenambulance Hilversum", phone: "035 683 0300" },
  { name: "Dierenambulance Eemland", phone: "06 5386 0600" },
  { name: "Amivedi (vermiste en gevonden dieren)", phone: "088 006 4600" },
  { name: "Dierenasiel Almere", phone: "088 200 2100" },
  { name: "Vogelhospitaal Midden Nederland", phone: "035 694 5658" },
  { name: "Egelbescherming", phone: "035 646 8669" },
];
