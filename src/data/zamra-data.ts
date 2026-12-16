export type OccasionCategory =
  | "weddings"
  | "conferences"
  | "exhibitions"
  | "venue";

export interface GalleryPhoto {
  id: string;
  src: string;
  webp: string;
  width: number;
  height: number;
  category: OccasionCategory;
  occasionLabel: string;
  hall: string;
  title: string;
  caption: string;
  featured?: boolean;
  objectPosition?: string;
}

export interface HallSpec {
  slug: string;
  badge: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  seatedCapacity: string;
  floatingCapacity: string;
  footprintOrDining: string;
  footprintLabel: string;
  highlights: string[];
  idealFor: string[];
  assetFlag?: string;
}

export interface RoomCategory {
  slug: string;
  eyebrow: string;
  name: string;
  description: string;
  amenities: string[];
  photoNeededTitle: string;
  photoNeededSpec: string;
  defaultOccasion: string;
}

export const ZAMRA_BRAND = {
  name: "Zamra International Convention & Exhibition Centre",
  shortName: "Zamra International",
  headline: "Where every occasion finds its space.",
  brandGoldHex: "#D4AF36",
  location: {
    short: "Kalamassery, Kochi",
    neighbourhood: "North Kalamassery, Kochi • Kerala",
    line1: "Plot No. F, GS Business Park",
    line2: "Near Government Medical College, HMT Colony P.O.",
    cityPin: "North Kalamassery, Kochi, Kerala 683503",
    full: "Plot No. F, GS Business Park, Near Government Medical College, HMT Colony P.O., North Kalamassery, Kochi, Kerala 683503",
    lat: 10.0587644,
    lng: 76.3594262,
    mapsShareUrl: "https://goo.gl/maps/3vGiw3vRcnv2FtWg8",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=10.0587644,76.3594262&destination_place_id=ChIJ-QhHrU8NCDsRjdE_siPWUpg",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15713.965460626907!2d76.3594262!3d10.0587644!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d4fad4708f9%3A0x9852d623b23fd18d!2sZamra%20International%20Convention%20%26%20Exhibition%20Centre!5e0!3m2!1sen!2sin!4v1673939912457!5m2!1sen!2sin"
  },
  contact: {
    phonePrimary: "+91 98471 44445",
    phonePrimaryTel: "+919847144445",
    phoneSecondary: "+91 98471 33335",
    phoneSecondaryTel: "+919847133335",
    phoneSecondaryPendingConfirm: true,
    whatsappDigits: "919847144445",
    whatsappDefaultUrl:
      "https://wa.me/919847144445?text=Hello%20Zamra%20International%2C%20I%20would%20like%20to%20enquire%20about%20dates%2C%20venue%20spaces%2C%20and%20event%20services.",
    email: "info@zamrainternational.com"
  },
  /**
   * Strictly confirmed official profiles (verified via https://linktr.ee/zamrainternational)
   * Unconfirmed YouTube / LinkedIn channels intentionally excluded.
   */
  socials: {
    instagram: "https://www.instagram.com/zamrainternational/",
    facebook: "https://www.facebook.com/zamrainternational",
    linktree: "https://linktr.ee/zamrainternational"
  }
} as const;

export const HERO_SCENES = [
  {
    id: "royal-stage",
    tag: "Royal Weddings & Receptions",
    title: "Chandelier Arches & Stepped Gold Stage",
    caption:
      "Bespoke chandelier mandap architecture flanked by Zamra’s twin high-definition LED walls inside our climate-controlled auditorium.",
    image: "/img/celebrations/royal-gold-stage.webp",
    fallback: "/img/celebrations/royal-gold-stage.webp",
    accentMood: "from-[#140F07]/85 via-[#120E08]/45 to-transparent"
  },
  {
    id: "crystal-aisle",
    tag: "Pillarless Ceremony Grandeur",
    title: "Crystal Floral Archways & Unbroken Sightlines",
    caption:
      "Walk beneath suspended floral chandeliers down a sweeping ceremonial aisle scaling up to 3,500 seated and 5,250 floating guests.",
    image: "/img/celebrations/chandelier-aisle-arch.webp",
    fallback: "/img/webp/gallery-01.webp",
    accentMood: "from-[#140F07]/85 via-[#120E08]/50 to-transparent"
  },
  {
    id: "confetti-vows",
    tag: "Unforgettable Celebration Moments",
    title: "Where Every Vow Fills the Air With Joy",
    caption:
      "Soaring ceilings built for floral chandeliers, confetti showers, dry-ice entries, and sweeping indoor crane cinematography.",
    image: "/img/celebrations/wedding-confetti-moment.webp",
    fallback: "/img/celebrations/wedding-confetti-moment.webp",
    accentMood: "from-[#14100B]/85 via-[#120F0B]/45 to-transparent"
  },
  {
    id: "arrival",
    tag: "Arriving in Kalamassery",
    title: "Twilight Welcome Under the Porte-Cochère",
    caption:
      "Champagne-tower hospitality beneath our iconic covered arrival canopy, backed by paved on-site parking for 500+ cars.",
    image: "/img/celebrations/twilight-porte-cochere.webp",
    fallback: "/img/webp/carousel-1.webp",
    accentMood: "from-[#0E0C0A]/85 via-[#110E0B]/45 to-transparent"
  },
  {
    id: "exhibition",
    tag: "International Summits & Expos",
    title: "Pillarless Precision for Global Trade",
    caption:
      "Gleaming marble floor plate engineered for multi-stall B2B exhibitions, medical conventions, and product launches.",
    image: "/img/webp/gallery-16.webp",
    fallback: "/img/webp/gallery-16.webp",
    accentMood: "from-[#0D1015]/85 via-[#0F1318]/50 to-transparent"
  }
] as const;

export const HALLS_SEED: HallSpec[] = [
  {
    slug: "main-hall",
    badge: "01 • Flagship Auditorium",
    name: "Main Convention Hall",
    subtitle: "Pillar-free architectural grandeur for monumental gatherings.",
    description:
      "Designed without intrusive interior columns so every guest enjoys a clear line of sight to the elevated main stage. High coffered acoustic ceilings support bespoke floral installations, concert-grade audio rigging, twin LED projection walls, and smooth indoor crane or drone videography.",
    image: "/img/celebrations/chandelier-aisle-arch.webp",
    seatedCapacity: "Up to 3,500",
    floatingCapacity: "Up to 5,250",
    footprintLabel: "Precinct Scale",
    footprintOrDining: "~26,000 sq. ft.*",
    highlights: [
      "Wide Elevated Stage with Dual Ramp Access",
      "Twin High-Definition LED Video Walls",
      "Front-Row Camel Leather VIP Lounge Sofas",
      "100% Central Air Conditioning & Generator Backup"
    ],
    idealFor: ["Grand Weddings", "Evening Receptions", "Plenary Summits", "Convocations"]
  },
  {
    slug: "exhibition-hall",
    badge: "02 • Trade & Expo Floor",
    name: "Pillarless Exhibition Hall",
    subtitle: "Engineered for commercial trade fairs, B2B pavilions, and brand launches.",
    description:
      "A high-load, gleaming marble floor plate that reconfigures rapidly into multi-aisle B2B and consumer exhibitions. Overhead truss and track spotlighting, dedicated stall power distribution, ground-level cargo load-in, and wide buyer promenades make multi-day expos effortless.",
    image: "/img/webp/gallery-16.webp",
    seatedCapacity: "Modular Grid",
    floatingCapacity: "5,000+ Footfall",
    footprintLabel: "Power & HVAC",
    footprintOrDining: "100% Redundant",
    highlights: [
      "Column-Free Multi-Stall Pavilion Grid",
      "Custom Track & Truss Spotlighting Support",
      "Ground-Level Exhibitor Loading Access",
      "Dedicated Registration Foyer & High-Speed Wi-Fi"
    ],
    idealFor: ["Apparel & Textile Expos", "Medical & Tech Fairs", "Auto & Lifestyle Launches"]
  },
  {
    slug: "dining-hall",
    badge: "03 • Culinary & Banquet Zone",
    name: "Same-Level Banquet & Dining Hall",
    subtitle: "Effortless, step-free transition from ceremony applause to dining hospitality.",
    description:
      "Positioned on the exact same floor level as the main auditorium so elders, families, and VIP delegates never climb or descend stairs to dine. Easily styled with chandelier-draped reception pavilions, gold-sashed round banquet tables, traditional Kerala sadhya rows, or artisanal timber-pergola live buffet stations.",
    image: "/img/celebrations/draped-banquet-pavilion.webp",
    seatedCapacity: "~800 / Sitting",
    floatingCapacity: "Continuous Flow",
    footprintLabel: "Accessibility",
    footprintOrDining: "Zero-Step Level",
    highlights: [
      "Artisanal Timber-Pergola Buffet Counters",
      "Supports In-House or Client-Chosen Caterers",
      "Air-Conditioned Dining Comfort",
      "Discrete Back-of-House Service Corridor"
    ],
    idealFor: ["Wedding Receptions", "Traditional Sadhya", "Corporate Gala Dinners"]
  },
  {
    slug: "mini-hall",
    badge: "04 • Intimate & Breakout Space",
    name: "The Mini Hall",
    subtitle: "Refined scale for pre-wedding ceremonies, private milestones, and seminars.",
    description:
      "Created for occasions that call for intimacy without sacrificing five-star climate control, wave acoustic ceiling baffles, backup power, or parking convenience. Host engagements, nikah ceremonies, haldi and mehendi evenings, press briefings, board meetings, or parallel conference breakout tracks.",
    image: "/img/celebrations/mini-hall-boutique-stage.webp",
    seatedCapacity: "Intimate Scale*",
    floatingCapacity: "Flexible Setup*",
    footprintLabel: "Configuration",
    footprintOrDining: "Standalone / Breakout",
    highlights: [
      "Central Air Conditioning & Wave Acoustic Ceiling",
      "Boutique Floral Stage & Presentation Ready",
      "Full Generator Power Redundancy",
      "Same 500+ Vehicle Parking Forecourt"
    ],
    idealFor: ["Engagements & Pre-Wedding", "Family Celebrations", "Corporate Workshops"],
    assetFlag:
      "Client Confirmation Note: Exact seated & floating capacity count for The Mini Hall is queued on the pre-launch sign-off checklist."
  }
];

export const ENGAGEMENT_MODES = [
  {
    key: "venue-only",
    step: "01",
    label: "Space & Infrastructure",
    title: "Venue Hire Only",
    summary:
      "Bring your own wedding planner, decorator, caterer, or exhibition contractor while enjoying Zamra’s air-conditioned halls, power redundancy, and parking team.",
    deliverables: [
      "Exclusive hire of selected hall(s) & dining zone",
      "Central HVAC, house lighting & automatic generator backup",
      "Smooth vendor load-in access & 500+ car parking supervision"
    ],
    cta: "Enquire for Venue Only",
    featured: false
  },
  {
    key: "venue-and-events",
    step: "02",
    label: "Signature Turnkey Experience",
    title: "Venue + Zamra Event Management",
    summary:
      "One accountable team uniting your halls, bridal & guest rooms, custom stage architecture, floral styling, sound & LED walls, dining flow, and guest reception.",
    deliverables: [
      "Synchronised hall, room & floorplan architecture",
      "Bespoke stage fabrication, florals, lighting & twin LED production",
      "End-to-end catering coordination, hospitality hosts & valet flow"
    ],
    cta: "Request Complete Package",
    featured: true
  },
  {
    key: "event-management",
    step: "03",
    label: "Dedicated Planning Desk",
    title: "Ask Zamra to Organise Your Event",
    summary:
      "Already secured your date or looking for seasoned producers in Kochi to conceptualise, design, and run your celebration, conference, or trade exhibition?",
    deliverables: [
      "Creative direction, stage design & ceremonial run-of-show",
      "Curated culinary partners (banquet, multi-cuisine buffet, sadhya)",
      "Expo stall fabrication, delegate registration & technical stage crew"
    ],
    cta: "Consult Our Event Planners",
    featured: false
  }
] as const;

export const ROOMS_SEED: RoomCategory[] = [
  {
    slug: "bridal-suites",
    eyebrow: "Weddings & Celebrations",
    name: "Air-Conditioned Bridal & Groom Suites",
    description:
      "Calm, private sanctuaries steps from the main stage—thoughtfully arranged for bridal styling teams, attire draping, secure jewellery storage in built-in lockers, and quiet family portraits before the grand entrance.",
    amenities: [
      "Dedicated Split Air Conditioning",
      "Built-In Lockers for Ornaments & Valuables",
      "Step-Free Private Access to Main Stage",
      "Attached Restroom & Dressing Lounge"
    ],
    photoNeededTitle: "Bridal & Groom Suite Interior",
    photoNeededSpec:
      "Approved interior photo needed before launch: vanity mirror lighting, lounge seating & suite finish (1600×1067 px).",
    defaultOccasion: "wedding"
  },
  {
    slug: "guest-rooms",
    eyebrow: "Families & Outstation Guests",
    name: "Family & Event Guest Accommodation",
    description:
      "On-site air-conditioned and non-AC guest rooms allowing immediate family elders, outstation relatives, and multi-day hosts to rest inside the venue—plus coordinated room blocks in North Kalamassery for larger wedding or conference delegations.",
    amenities: [
      "AC & Non-AC Room Configurations",
      "24/7 Generator Power Backup",
      "Reserved On-Premise Guest Parking",
      "Direct Indoor Access to Dining & Halls"
    ],
    photoNeededTitle: "Guest Accommodation Room",
    photoNeededSpec:
      "Approved interior photo needed before launch: bedding setup, wardrobe & attached bath (1600×1067 px).",
    defaultOccasion: "room-stay"
  },
  {
    slug: "vip-green-rooms",
    eyebrow: "Summits, Galas & Trade Expos",
    name: "VIP Speaker & Organiser Green Rooms",
    description:
      "Composed backstage holding rooms and organiser secretariat suites for keynote speakers, visiting dignitaries, performing artists, and multi-day exhibition command teams.",
    amenities: [
      "Controlled Backstage & Stage-Wing Entry",
      "High-Speed Wi-Fi & Briefing Seating",
      "Lockable Equipment & Collateral Storage",
      "Climate-Controlled Quiet Environment"
    ],
    photoNeededTitle: "VIP Green Room / Secretariat Lounge",
    photoNeededSpec:
      "Approved interior photo needed before launch: VIP lounge seating & backstage hospitality room (1600×1067 px).",
    defaultOccasion: "conference"
  }
];

export const GALLERY_SEED: GalleryPhoto[] = [
  {
    id: "gal-cel-01",
    src: "/img/celebrations/royal-gold-stage.webp",
    webp: "/img/celebrations/royal-gold-stage.webp",
    width: 1439,
    height: 959,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Stage",
    title: "Royal Chandelier Mandap & Illuminated Gold Steps",
    caption:
      "Opulent wedding reception stage featuring crystal chandeliers, warm under-lit golden steps, and twin Zamra International LED walls.",
    featured: true
  },
  {
    id: "gal-cel-08",
    src: "/img/celebrations/chandelier-aisle-arch.webp",
    webp: "/img/celebrations/chandelier-aisle-arch.webp",
    width: 1440,
    height: 842,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Hall",
    title: "Crystal Chandelier Floral Arch & Ceremonial Aisle",
    caption:
      "Sweeping pillarless view across white-draped ceremony seating and suspended crystal floral archway toward the illuminated main stage.",
    featured: true
  },
  {
    id: "gal-cel-02",
    src: "/img/celebrations/wedding-confetti-moment.webp",
    webp: "/img/celebrations/wedding-confetti-moment.webp",
    width: 1439,
    height: 959,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Stage Celebration",
    title: "Confetti Shower & Floral Chandelier Vows",
    caption:
      "Joyous wedding celebration beneath a suspended floral chandelier canopy with confetti and low-lying cloud effects.",
    featured: true
  },
  {
    id: "gal-cel-03",
    src: "/img/celebrations/golden-lattice-chandeliers.webp",
    webp: "/img/celebrations/golden-lattice-chandeliers.webp",
    width: 1440,
    height: 1080,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Stage",
    title: "Golden Jaali Lattice, Crystal Chandeliers & Tapers",
    caption:
      "Custom architectural lattice backdrop bathed in warm amber light with suspended chandeliers and lush rose arrangements.",
    featured: true
  },
  {
    id: "gal-cel-10",
    src: "/img/celebrations/draped-banquet-pavilion.webp",
    webp: "/img/celebrations/draped-banquet-pavilion.webp",
    width: 1440,
    height: 810,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Banquet Reception Pavilion",
    title: "Chandelier-Draped Gala Pavilion & Live Buffet",
    caption:
      "Pleated ivory ceiling canopy, luminous crystal chandelier rig, live culinary counters, and round-table celebration dining.",
    featured: true
  },
  {
    id: "gal-cel-11",
    src: "/img/celebrations/mini-hall-boutique-stage.webp",
    webp: "/img/celebrations/mini-hall-boutique-stage.webp",
    width: 1440,
    height: 810,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "The Mini Hall",
    title: "Boutique Floral Arch & Intimate Celebration Stage",
    caption:
      "Intimate engagement and pre-wedding stage inside The Mini Hall featuring wave acoustic ceiling baffles, stone columns, and pastel florals.",
    featured: true
  },
  {
    id: "gal-cel-04",
    src: "/img/celebrations/floral-arch-stage.webp",
    webp: "/img/celebrations/floral-arch-stage.webp",
    width: 1439,
    height: 959,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Hall",
    title: "Rose-Gold Draped Reception Framed Through Floral Arch",
    caption:
      "View down the ceremonial aisle through a fairy-lit floral archway toward the rose-draped wedding stage.",
    featured: true
  },
  {
    id: "gal-cel-05",
    src: "/img/celebrations/chandelier-gala-banquet.webp",
    webp: "/img/celebrations/chandelier-gala-banquet.webp",
    width: 1080,
    height: 1440,
    objectPosition: "50% 62%",
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Evening Gala Pavilion",
    title: "Radial Draped Canopy & Crystal Chiavari Banquet",
    caption:
      "Evening celebration dining under pleated radial ceiling drapery, crystal chandelier centrepiece, and shimmering table settings."
  },
  {
    id: "gal-cel-09",
    src: "/img/celebrations/couple-celebration-entry.webp",
    webp: "/img/celebrations/couple-celebration-entry.webp",
    width: 810,
    height: 1440,
    objectPosition: "50% 24%",
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Auditorium Walkway",
    title: "Grand Couple Entrance Beneath Falling Petals",
    caption:
      "Bride and groom welcomed down an illuminated celebration walkway beneath falling petals inside Zamra’s main hall."
  },
  {
    id: "gal-cel-06",
    src: "/img/celebrations/blossom-welcome-promenade.webp",
    webp: "/img/celebrations/blossom-welcome-promenade.webp",
    width: 1439,
    height: 959,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Covered Arrival Promenade",
    title: "Blossom-Canopied Welcome Drink & Mocktail Bar",
    caption:
      "Outdoor covered welcome hospitality promenade dressed with pink blossom trees and uniformed beverage attendants."
  },
  {
    id: "gal-cel-07",
    src: "/img/celebrations/twilight-porte-cochere.webp",
    webp: "/img/celebrations/twilight-porte-cochere.webp",
    width: 1440,
    height: 1076,
    category: "venue",
    occasionLabel: "Architecture & Arrival",
    hall: "Grand Porte-Cochère",
    title: "Twilight Porte-Cochère & Welcome Tower",
    caption:
      "Guests greeted beneath Zamra’s signature arched drop-off canopy with welcome refreshments and red-carpet entry into the hall.",
    featured: true
  },
  {
    id: "gal-01",
    src: "/img/webp/gallery-01.webp",
    webp: "/img/webp/gallery-01.webp",
    width: 970,
    height: 647,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Hall & Banquet Floor",
    title: "Gold & Ivory Reception Banquet with Stage Vista",
    caption:
      "Round-table reception dining dressed in gold sashes and ivory linens with clear sightlines to the floral stage and dual LED screens.",
    featured: true
  },
  {
    id: "gal-02",
    src: "/img/webp/gallery-02.webp",
    webp: "/img/webp/gallery-02.webp",
    width: 970,
    height: 647,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Stage",
    title: "Grand Floral Stage & Twin LED Projection Walls",
    caption:
      "Wide elevated ceremony stage framed by fresh red-and-ivory florals, dual high-definition LED walls, and carpeted central aisle.",
    featured: true
  },
  {
    id: "gal-06",
    src: "/img/webp/gallery-06.webp",
    webp: "/img/webp/gallery-06.webp",
    width: 970,
    height: 647,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Same-Level Dining Zone",
    title: "Artisanal Timber-Pergola Live Buffet Station",
    caption:
      "Warm crafted timber buffet canopy with gleaming chafing stations and gold-draped serving tables inside the air-conditioned dining zone.",
    featured: true
  },
  {
    id: "gal-03",
    src: "/img/webp/gallery-03.webp",
    webp: "/img/webp/gallery-03.webp",
    width: 970,
    height: 647,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Hall",
    title: "Single-Level Ceremony to Banquet Transition",
    caption:
      "Symmetrical central promenade connecting auditorium seating directly to the gold-dressed reception dining floor without stairs."
  },
  {
    id: "gal-08",
    src: "/img/webp/gallery-08.webp",
    webp: "/img/webp/gallery-08.webp",
    width: 970,
    height: 647,
    category: "conferences",
    occasionLabel: "Conferences & Conventions",
    hall: "Main Convention Hall",
    title: "Full-Capacity Plenary Assembly",
    caption:
      "Thousands of delegates seated comfortably under Zamra’s recessed architectural ceiling during a major convention in Kalamassery.",
    featured: true
  },
  {
    id: "gal-09",
    src: "/img/webp/gallery-09.webp",
    webp: "/img/webp/gallery-09.webp",
    width: 970,
    height: 647,
    category: "conferences",
    occasionLabel: "Conferences & Conventions",
    hall: "Main Stage Podium",
    title: "Keynote Address Overlooking the Pillarless Hall",
    caption:
      "View from the speaker’s podium showing unobstructed sightlines across VIP lounge seating and full auditorium rows."
  },
  {
    id: "gal-04",
    src: "/img/webp/gallery-04.webp",
    webp: "/img/webp/gallery-04.webp",
    width: 970,
    height: 647,
    category: "conferences",
    occasionLabel: "Conferences & Conventions",
    hall: "VIP Hospitality Row",
    title: "Front-Row VIP Leather Lounge & Delegate Seating",
    caption:
      "Plush camel-tan leather sofas reserved for keynote speakers, guests of honour, and family elders ahead of theatre rows."
  },
  {
    id: "gal-05",
    src: "/img/webp/gallery-05.webp",
    webp: "/img/webp/gallery-05.webp",
    width: 970,
    height: 647,
    category: "conferences",
    occasionLabel: "Conferences & Conventions",
    hall: "Main Convention Hall",
    title: "Expansive Column-Free Auditorium Grid",
    caption:
      "High-capacity theatre layout ready for academic convocations, medical congresses, and corporate town halls."
  },
  {
    id: "gal-10",
    src: "/img/webp/gallery-10.webp",
    webp: "/img/webp/gallery-10.webp",
    width: 970,
    height: 647,
    category: "conferences",
    occasionLabel: "Conferences & Conventions",
    hall: "VIP Seating Zone",
    title: "Protocol-Ready Dignitary Seating",
    caption:
      "Spacious front-row armchair seating during a high-attendance leadership summit at Zamra International."
  },
  {
    id: "gal-11",
    src: "/img/webp/gallery-11.webp",
    webp: "/img/webp/gallery-11.webp",
    width: 970,
    height: 647,
    category: "conferences",
    occasionLabel: "Conferences & Conventions",
    hall: "VIP Seating Zone",
    title: "Institutional & Civic Leadership Forum",
    caption:
      "Reserved front-row hospitality arrangement supporting civic, academic, and corporate summits in Kochi."
  },
  {
    id: "gal-07",
    src: "/img/webp/gallery-07.webp",
    webp: "/img/webp/gallery-07.webp",
    width: 970,
    height: 647,
    category: "conferences",
    occasionLabel: "Conferences & Conventions",
    hall: "Grand Foyer",
    title: "Official Inaugural Ribbon-Cutting Ceremony",
    caption:
      "Dignitaries officiating an inauguration with the custom Zamra International Convention & Exhibition Centre ribbon."
  },
  {
    id: "gal-16",
    src: "/img/webp/gallery-16.webp",
    webp: "/img/webp/gallery-16.webp",
    width: 970,
    height: 647,
    category: "exhibitions",
    occasionLabel: "Exhibitions & Trade Shows",
    hall: "Exhibition Hall Floor",
    title: "Elevated Panorama of Multi-Stall B2B Trade Expo",
    caption:
      "The entire pillarless hall transformed into a bright, multi-aisle commercial trade exhibition with custom brand booths and buyer desks.",
    featured: true
  },
  {
    id: "gal-12",
    src: "/img/webp/gallery-12.webp",
    webp: "/img/webp/gallery-12.webp",
    width: 970,
    height: 647,
    category: "exhibitions",
    occasionLabel: "Exhibitions & Trade Shows",
    hall: "Exhibition Hall Floor",
    title: "Custom-Lit Timber Pavilion & Digital Totem",
    caption:
      "Full-height architectural retail showcase stall powered by Zamra’s dedicated exhibition electrical distribution.",
    featured: true
  },
  {
    id: "gal-14",
    src: "/img/webp/gallery-14.webp",
    webp: "/img/webp/gallery-14.webp",
    width: 970,
    height: 647,
    category: "exhibitions",
    occasionLabel: "Exhibitions & Trade Shows",
    hall: "Exhibition Hall Floor",
    title: "Track-Lit Commercial Merchandise Promenade",
    caption:
      "Dedicated overhead spotlighting rigs illuminating product aisles during a multi-day B2B apparel exhibition."
  },
  {
    id: "gal-13",
    src: "/img/webp/gallery-13.webp",
    webp: "/img/webp/gallery-13.webp",
    width: 970,
    height: 647,
    category: "exhibitions",
    occasionLabel: "Exhibitions & Trade Shows",
    hall: "Exhibition Hall Floor",
    title: "Modular Brand Showcase & LED Display",
    caption:
      "High-visibility corner exhibition booth pairing modular framing with crisp track lighting and digital signage."
  },
  {
    id: "gal-15",
    src: "/img/webp/gallery-15.webp",
    webp: "/img/webp/gallery-15.webp",
    width: 970,
    height: 647,
    category: "exhibitions",
    occasionLabel: "Exhibitions & Trade Shows",
    hall: "Exhibition Hall Floor",
    title: "B2B Trade Consultation & Order Counters",
    caption:
      "Air-conditioned trade show booths equipped with buyer seating, laptops, and uninterrupted backup electricity."
  },
  {
    id: "gal-17",
    src: "/img/webp/gallery-17.webp",
    webp: "/img/webp/gallery-17.webp",
    width: 970,
    height: 647,
    category: "exhibitions",
    occasionLabel: "Exhibitions & Trade Shows",
    hall: "Exhibition Hall Floor",
    title: "Centre-Aisle Product Tables & Perimeter Pavilions",
    caption:
      "Generous floor circulation accommodating simultaneous centre-aisle displays and perimeter exhibition stalls."
  },
  {
    id: "gal-ext-01",
    src: "/img/webp/carousel-1.webp",
    webp: "/img/webp/carousel-1.webp",
    width: 1600,
    height: 900,
    category: "venue",
    occasionLabel: "Architecture & Arrival",
    hall: "Arrival Forecourt & Porte-Cochère",
    title: "Illuminated Evening Facade & Grand Porte-Cochère",
    caption:
      "Warm golden architectural wall-wash lighting, covered guest arrival canopy, and expansive paved parking grounds in Kalamassery.",
    featured: true
  },
  {
    id: "gal-ext-02",
    src: "/img/webp/facility3.webp",
    webp: "/img/webp/facility3.webp",
    width: 700,
    height: 467,
    category: "venue",
    occasionLabel: "Architecture & Arrival",
    hall: "Glass Concourse Entrance",
    title: "Concourse Glass Threshold Toward the Main Stage",
    caption:
      "Entering the climate-controlled foyer with a warm bokeh glimpse of the illuminated stage beyond."
  }
];
