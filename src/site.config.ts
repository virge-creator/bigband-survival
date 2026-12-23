/**
 * Central site configuration.
 * Everything that is "about the site" (name, URL, contact, form endpoints)
 * lives here so it only has to be changed in one place.
 */
export const SITE = {
  name: 'Bigband Survival',
  /** Public URL where the site is hosted. Must match `site` in astro.config.mjs and public/CNAME. */
  url: 'https://bigbandsurvival.nl/',
  description:
    'Bigband Survival is het projectorkest voor muziekschoolleerlingen en jonge muzikanten in Midden-Limburg. Speel mee in een echte bigband: swing, funk, latin en pop.',
  locale: 'nl_NL',
  email: 'bigbandsurvival@gmail.com',
  address: {
    street: 'Julianastraat 63',
    city: 'Stramproy',
    region: 'Limburg',
    country: 'NL',
  },
  /** Legal entity behind the band. Shown in the footer and privacy statement once filled in. */
  organization: {
    legalName: '',
    kvk: '',
  },
  /** Public profile URLs (Facebook, Instagram, YouTube), used as sameAs in the structured data. */
  profiles: [] as string[],
  /** GoatCounter site code (the part before .goatcounter.com). Empty means no statistics. */
  analytics: {
    goatcounter: 'bigbandsurvival',
  },
  /** Path (relative to base) of the default social sharing image. */
  ogImage: 'og-image.png',
  /**
   * Formspree form IDs. Create a form on https://formspree.io and paste the
   * ID (the part after /f/) here. Until then the forms will not deliver.
   */
  forms: {
    contact: 'xvkoyybr',
    aanmelden: 'xwlkzznq',
  },
  /** Community links. Fill in once the WhatsApp group and Discord server exist. */
  community: {
    whatsapp: '',
    discord: '',
  },
} as const;

/** Bigband instruments used in the sign-up form, grouped by section. */
export const INSTRUMENT_GROUPS = [
  {
    label: 'Saxofoons',
    options: [
      ['altsax', 'Altsaxofoon'],
      ['tenorsax', 'Tenorsaxofoon'],
      ['baritonsax', 'Baritonsaxofoon'],
      ['sopraansax', 'Sopraansaxofoon'],
    ],
  },
  {
    label: 'Trompetten',
    options: [
      ['trompet', 'Trompet'],
      ['bugel', 'Bugel / Flugelhorn'],
    ],
  },
  {
    label: 'Trombones',
    options: [
      ['trombone', 'Trombone'],
      ['bastrombone', 'Bastrombone'],
    ],
  },
  {
    label: 'Ritmesectie',
    options: [
      ['piano', 'Piano / Keyboard'],
      ['gitaar', 'Gitaar'],
      ['basgitaar', 'Basgitaar'],
      ['contrabas', 'Contrabas'],
      ['drums', 'Drums'],
      ['percussie', 'Percussie'],
    ],
  },
  {
    label: 'Overig',
    options: [
      ['zang', 'Zang'],
      ['klarinet', 'Klarinet'],
      ['dwarsfluit', 'Dwarsfluit'],
      ['hoorn', 'Hoorn'],
      ['tuba', 'Tuba'],
      ['anders', 'Anders'],
    ],
  },
] as const;

/** Music schools that take part. Logos live in public/partners/. */
export const PARTNERS = [
  {
    id: 'cultuurperron',
    name: 'CultuurPerron',
    place: 'Thorn',
    url: 'https://www.cultuurperron.nl/',
    lessonsUrl: 'https://www.cultuurperron.nl/muziekles',
    logo: 'partners/cultuurperron.svg',
    logoWidth: 181,
    logoHeight: 149,
    intro:
      'CultuurPerron verzorgt muziekonderwijs en cultuurprojecten in een werkgebied van Peel en Maas tot aan Sittard-Geleen. De naam staat voor een perron waar je op verschillende plekken in- en uitstapt: voor een kort project of voor een jarenlange muzikale reis.',
    highlights: [
      'Les in onder andere blaasmuziek, slagwerk, (bas)gitaar, viool en piano',
      'CP-TalentOrkest: projecten voor beginners',
      'Bigband Survival is de doorstart van de CP-Bigband, de bigband voor gevorderden van CultuurPerron',
    ],
    address: 'Wijngaard 8, 6017 AG Thorn',
    addressNote: 'Bezoek alleen op afspraak',
  },
  {
    id: 'rick',
    name: 'RICK',
    place: 'Weert',
    url: 'https://rickraakt.nl/',
    lessonsUrl: 'https://rickraakt.nl/indeamateurkunst/muziek/',
    logo: 'partners/rick.svg',
    logoWidth: 183,
    logoHeight: 60,
    intro:
      'RICK brengt kunst en cultuur naar het onderwijs en de samenleving, en geeft amateurtalent een podium om te stralen en te groeien. Er zijn muziekcursussen voor elke leeftijd en elk niveau, individueel en in een groep.',
    highlights: [
      'Bands en ensembles voor beginners en gevorderden',
      'Cursussen dirigeren, dj’en, muziekproductie en songwriting',
      'Leslocaties in de hele regio, ook in Stramproy',
    ],
    address: 'Wilhelminasingel 12, Weert',
    addressNote: '',
  },
  {
    id: 'eci-cultuurfabriek',
    name: 'ECI Cultuurfabriek',
    place: 'Roermond',
    url: 'https://ecicultuurfabriek.nl/',
    lessonsUrl: 'https://ecicultuurfabriek.nl/cursusoverzicht/muziek/',
    logo: 'partners/eci-cultuurfabriek.svg',
    logoWidth: 456,
    logoHeight: 475,
    intro:
      'De ECI Cultuurfabriek is dé plek in Roermond waar cultuur samenkomt: film, muziek, theater, exposities en een breed cursusaanbod onder één dak.',
    highlights: [
      'Cursussen voor onder andere blaasinstrumenten, toetsen, gitaar, slagwerk en zang',
      'Eigen cursusaanbod voor jazz en ensembles',
      'ECI Jazz Sessions: jammen en luisteren naar live jazz',
    ],
    address: 'ECI 13, 6041 MA Roermond',
    addressNote: '',
  },
  {
    id: 'co-de-cultuurontwikkelaar',
    name: 'Co de Cultuurontwikkelaar',
    place: 'Venlo',
    url: 'https://www.cultuurontwikkelaar.nl/',
    lessonsUrl: 'https://www.cultuurontwikkelaar.nl/cursussen-workshops/muziek/',
    logo: 'partners/co-de-cultuurontwikkelaar.svg',
    logoWidth: 677,
    logoHeight: 318,
    intro:
      'Co de Cultuurontwikkelaar biedt cursussen, workshops en projecten in muziek, dans en beeldende kunst. Naast de muzieklessen organiseert Co regelmatig optredens en kun je meedoen aan concoursen, concerten en projecten.',
    highlights: [
      'Instrumentles en zang voor jong en oud',
      'Samenspelen, bijvoorbeeld in het Next Gen Orchestra of met bandcoaching',
      'Gratis proeflessen (onder voorwaarden)',
    ],
    address: 'Het Goltzius, Goltziusstraat 21, 5911 AS Venlo',
    addressNote: '',
  },
] as const;

/** Sponsors, shown below the music schools on the partner page. */
export const SPONSORS = [
  {
    id: 'slim',
    name: 'SLIM',
    fullName: 'Stichting Limburg Geïmproviseerde Muziek',
    url: 'https://slimjazz.nl/',
    logo: 'partners/slim.png',
    logoWidth: 400,
    logoHeight: 464,
    intro:
      'SLIM maakt geïmproviseerde muziek in Limburg mogelijk. De stichting ondersteunt podia, concerten en jong talent, en brengt muzikanten, muziekscholen en publiek bij elkaar.',
  },
] as const;
