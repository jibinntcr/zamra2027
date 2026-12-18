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
    neighbourhood: "Kalamassery, Kochi • Kerala",
    line1: "12-3D, 12-3D2, GS Park, Kinfra",
    line2: "Near Govt. Medical College, HMT Colony P.O.",
    cityPin: "Kalamassery, Kochi, Kerala 683503, India",
    full: "12-3D, 12-3D2, GS Park, Kinfra, Near Govt. Medical College, HMT Colony P.O., Kalamassery, Kochi, Kerala 683503, India",
    lat: 10.0587644,
    lng: 76.3594262,
    mapsShareUrl: "https://goo.gl/maps/3vGiw3vRcnv2FtWg8",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=10.0587644,76.3594262&destination_place_id=ChIJ-QhHrU8NCDsRjdE_siPWUpg",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15713.965460626907!2d76.3594262!3d10.0587644!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d4fad4708f9%3A0x9852d623b23fd18d!2sZamra%20International%20Convention%20%26%20Exhibition%20Centre!5e0!3m2!1sen!2sin!4v1673939912457!5m2!1sen!2sin"
  },
  contact: {
    phonePrimary: "+91 98471 33335",
    phonePrimaryTel: "+919847133335",
    phoneSecondary: "+91 98471 44445",
    phoneSecondaryTel: "+919847144445",
    phoneSecondaryPendingConfirm: false,
    whatsappDigits: "919847133335",
    whatsappDefaultUrl:
      "https://wa.me/919847133335?text=Hello%20Zamra%20International%2C%20I%20would%20like%20to%20enquire%20about%20dates%2C%20venue%20spaces%2C%20and%20event%20services.",
    email: "office.zamra@gmail.com"
  },
  /**
   * Confirmed official profiles (verified via https://linktr.ee/zamrainternational & Google Maps).
   * Paste official linkedin / youtube URLs below when created to activate their icons automatically.
   */
  socials: {
    instagram: "https://www.instagram.com/zamrainternational/",
    facebook: "https://www.facebook.com/zamrainternational",
    linktree: "https://linktr.ee/zamrainternational",
    googleMaps: "https://goo.gl/maps/3vGiw3vRcnv2FtWg8",
    linkedin: "",
    youtube: ""
  }
} as const;

export const HERO_SCENES = [
  {
    id: "royal-stage",
    tag: "Weddings & Receptions",
    title: "Grand Wedding Stage & Twin LED Screens",
    caption:
      "Warm chandelier-lit main stage flanked by twin high-definition LED screens inside our air-conditioned convention hall.",
    image: "/img/celebrations/royal-gold-stage.webp",
    alt: "Wedding stage and twin LED screens inside Zamra’s main convention hall",
    fallback: "/img/celebrations/royal-gold-stage.webp",
    accentMood: "from-[#140F07]/85 via-[#120E08]/45 to-transparent"
  },
  {
    id: "golden-chandeliers",
    tag: "Stage Styling & Décor",
    title: "Crystal Chandeliers & Custom Stage Styling",
    caption:
      "High acoustic ceilings suited to bespoke floral, lattice, and chandelier stage setups tailored to your occasion.",
    image: "/img/celebrations/golden-lattice-chandeliers.webp",
    alt: "Gold lattice wedding stage and crystal chandeliers inside Zamra’s convention hall",
    fallback: "/img/celebrations/golden-lattice-chandeliers.webp",
    accentMood: "from-[#14100B]/85 via-[#120F0B]/45 to-transparent"
  },
  {
    id: "pillarless-auditorium",
    tag: "Main Convention Hall",
    title: "Pillarless Seating for Up to 3,500 Guests",
    caption:
      "Unobstructed sightlines from every row across our air-conditioned auditorium, accommodating up to 3,500 seated or 5,250 floating guests*.",
    image: "/img/webp/carousel-2.webp",
    alt: "Wide view of Zamra’s pillarless main convention hall and elevated stage",
    fallback: "/img/webp/carousel-2.webp",
    accentMood: "from-[#140F07]/85 via-[#120E08]/50 to-transparent"
  },
  {
    id: "step-free-dining",
    tag: "Same-Level Dining",
    title: "Step-Free Banquet Floor for ~800 per Sitting",
    caption:
      "Air-conditioned dining hall on the exact same ground floor as the main auditorium—no stairs for elders or families.",
    image: "/img/celebrations/draped-banquet-pavilion.webp",
    alt: "Chandelier-lit same-level banquet dining hall at Zamra International",
    fallback: "/img/celebrations/draped-banquet-pavilion.webp",
    accentMood: "from-[#140F07]/85 via-[#120E08]/45 to-transparent"
  },
  {
    id: "vip-conferences",
    tag: "Conferences & Conventions",
    title: "VIP Front-Row Lounges & Plenary Layouts",
    caption:
      "Plush front-row lounge seating, clear hall acoustics, and stage-side speaker green rooms for conferences and convocations.",
    image: "/img/webp/gallery-04.webp",
    alt: "Front-row VIP lounge seating and auditorium chairs inside Zamra’s convention hall",
    fallback: "/img/webp/gallery-04.webp",
    accentMood: "from-[#0D1015]/85 via-[#0F1318]/50 to-transparent"
  },
  {
    id: "covered-arrival",
    tag: "Arrival & 500+ Parking",
    title: "Covered Drop-Off & 500+ Car Campus Parking",
    caption:
      "Wide covered porte-cochère entrance at GS Park, Kinfra, with paved on-site parking for 500+ cars and coach access.",
    image: "/img/celebrations/twilight-porte-cochere.webp",
    alt: "Covered drop-off entrance canopy at Zamra’s convention centre in Kalamassery",
    fallback: "/img/webp/carousel-1.webp",
    accentMood: "from-[#0E0C0A]/85 via-[#110E0B]/45 to-transparent"
  }
] as const;

export const HALLS_SEED: HallSpec[] = [
  {
    slug: "main-hall",
    badge: "Main Auditorium",
    name: "Main Convention Hall",
    subtitle: "Pillarless air-conditioned hall for large weddings and conferences.",
    description:
      "Built without interior pillars so guests have a clear view of the main stage from across the hall. High acoustic ceilings support custom stage decoration, twin LED screens, central air conditioning, and full generator power backup.",
    image: "/img/webp/carousel-2.webp",
    seatedCapacity: "Up to 3,500",
    floatingCapacity: "Up to 5,250*",
    footprintLabel: "Campus Area",
    footprintOrDining: "~26,000 sq. ft.*",
    highlights: [
      "Wide Elevated Stage with Ramp Access",
      "Twin High-Definition LED Screens",
      "Front-Row VIP Lounge Seating",
      "Central Air Conditioning & Generator Backup"
    ],
    idealFor: ["Weddings", "Receptions", "Conferences", "Convocations"]
  },
  {
    slug: "exhibition-hall",
    badge: "Exhibition Space",
    name: "Pillarless Exhibition Hall",
    subtitle: "Open floor for trade fairs, exhibitions, and product launches.",
    description:
      "An open, pillarless floor that adapts easily for multi-stall B2B and public exhibitions. Supports custom booth layouts, overhead lighting, ground-level loading access, and reliable backup power.",
    image: "/img/webp/gallery-14.webp",
    seatedCapacity: "Custom Stalls",
    floatingCapacity: "5,000+ Visitors*",
    footprintLabel: "Power & AC",
    footprintOrDining: "Full Backup",
    highlights: [
      "Pillarless Multi-Stall Floor Layout",
      "Overhead Exhibition Lighting Support",
      "Ground-Level Loading Access",
      "Registration Foyer & On-Site Parking"
    ],
    idealFor: ["Trade Fairs", "Medical & Tech Expos", "Consumer Exhibitions"]
  },
  {
    slug: "dining-hall",
    badge: "Dining Area",
    name: "Same-Level Banquet & Dining Hall",
    subtitle: "Step-free dining on the same floor as the main hall.",
    description:
      "Located on the same floor level as the main convention hall so elders, families, and delegates never need to use stairs to dine. Accommodates about 800 guests per sitting for sadhya, buffet, or round-table banquet meals.",
    image: "/img/celebrations/draped-banquet-pavilion.webp",
    seatedCapacity: "~800 / Sitting",
    floatingCapacity: "Rotational Flow",
    footprintLabel: "Access",
    footprintOrDining: "Step-Free Floor",
    highlights: [
      "Seats About 800 Guests per Sitting",
      "Suited to Sadhya, Buffet, or Banquet Dining",
      "Air-Conditioned Dining Area",
      "Separate Service Access for Caterers"
    ],
    idealFor: ["Wedding Feasts", "Traditional Sadhya", "Conference Lunches"]
  },
  {
    slug: "mini-hall",
    badge: "Smaller Events & Meetings",
    name: "The Mini Hall",
    subtitle: "Air-conditioned hall for smaller celebrations, meetings, and breakouts.",
    description:
      "Designed for smaller family events and business sessions, with central air conditioning, acoustic ceiling panels, generator backup, and access to the main 500+ car parking area.",
    image: "/img/webp/gallery-01.webp",
    seatedCapacity: "~150–250*",
    floatingCapacity: "Compact*",
    footprintLabel: "Use",
    footprintOrDining: "Standalone / Breakout",
    highlights: [
      "Central Air Conditioning & Acoustic Ceiling",
      "Suitable for Stage Décor or Presentations",
      "Generator Power Backup",
      "Access to 500+ Car Campus Parking"
    ],
    idealFor: ["Engagements & Pre-Wedding", "Family Gatherings", "Workshops & Meetings"],
    assetFlag:
      "Confirmation Note: Public venue directories list ~150–250 attendees for The Mini Hall; exact seated count per layout is confirmed directly by the bookings desk."
  }
];

export const ENGAGEMENT_MODES = [
  {
    key: "venue-only",
    step: "01",
    label: "Space & Facilities",
    title: "Venue Hire",
    summary:
      "Book the space and work with your own event team, or ask Zamra about decoration and event management.",
    deliverables: [
      "Use of your selected hall(s) and same-level dining area",
      "Central air conditioning, house lighting, and generator backup",
      "Covered guest drop-off and on-site parking for 500+ cars"
    ],
    cta: "Enquire About Availability",
    featured: false
  },
  {
    key: "venue-and-events",
    step: "02",
    label: "Stage & Space Styling",
    title: "Event Decoration",
    summary:
      "Zamra’s team can style the stage and event space to suit your occasion, using your preferred theme and colours.",
    deliverables: [
      "Stage styling and backdrop setups tailored to your occasion",
      "Theme and colour coordination for the halls or Mini Hall",
      "Specific décor items and inclusions confirmed per event brief*"
    ],
    cta: "Enquire About Availability",
    featured: true
  },
  {
    key: "event-management",
    step: "03",
    label: "Planning & Coordination",
    title: "Event Management",
    summary:
      "Zamra can help plan your event and coordinate the arrangements on the day.",
    deliverables: [
      "Event planning support leading up to your date at Zamra",
      "On-the-day schedule and guest flow coordination",
      "Can be booked alongside venue hire and event decoration*"
    ],
    cta: "Enquire About Availability",
    featured: false
  }
] as const;

export const ROOMS_SEED: RoomCategory[] = [
  {
    slug: "bridal-dressing-rooms",
    eyebrow: "Event-Day Preparation • Weddings & Receptions",
    name: "Bridal & Groom Dressing Rooms",
    description:
      "Private air-conditioned changing and dressing rooms close to the main stage where the bride, groom, and stylists can prepare during the event and store jewellery or valuables in built-in lockers.",
    amenities: [
      "Air-Conditioned Event-Day Dressing Rooms",
      "Built-In Lockers for Jewellery & Valuables",
      "Step-Free Stage-Side Indoor Access",
      "Attached Restroom & Dressing Mirrors"
    ],
    photoNeededTitle: "Bridal & Groom Dressing Room Interior",
    photoNeededSpec:
      "Approved interior photo queued before launch: dressing mirror, locker wardrobe, seating, and attached restroom (1600×1067 px).",
    defaultOccasion: "wedding"
  },
  {
    slug: "vip-green-rooms",
    eyebrow: "Event-Day Backstage • Conferences, Cultural & Expos",
    name: "VIP Speaker & Performer Green Rooms",
    description:
      "Quiet stage-side air-conditioned green rooms reserved during events for keynote speakers, visiting dignitaries, cultural performers, and conference or exhibition organisers.",
    amenities: [
      "Direct Backstage & Podium Access",
      "Seating for Speaker Briefings & Prep",
      "Lockable Storage Wardrobe",
      "Air-Conditioned with Full Generator Backup"
    ],
    photoNeededTitle: "VIP Green Room Interior",
    photoNeededSpec:
      "Approved interior photo queued before launch: lounge seating and backstage room finish (1600×1067 px).",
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
