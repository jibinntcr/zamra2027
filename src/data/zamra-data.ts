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
    id: "sculptural-gold-wave",
    tag: "Bespoke Stage Styling",
    title: "Sculptural Gold Wave & Twin Crystal Chandeliers",
    caption:
      "Monumental crystal chandeliers, warm champagne jaali curves, and a candlelit marble aisle styled inside Zamra’s convention hall.",
    image: "/img/zamra-stages/sculptural-gold-wave-stage.webp",
    alt: "Sculptural ivory and gold wave wedding stage beneath twin crystal chandeliers at Zamra International in Kalamassery, Kochi",
    fallback: "/img/zamra-stages/sculptural-gold-wave-stage.webp",
    accentMood: "from-[#140F07]/85 via-[#120E08]/45 to-transparent"
  },
  {
    id: "royal-stage",
    tag: "Weddings & Receptions",
    title: "Grand Chandelier Stage & Twin HD LED Walls",
    caption:
      "Warm chandelier-lit main stage flanked by twin high-definition LED screens inside our air-conditioned convention hall.",
    image: "/img/celebrations/royal-gold-stage.webp",
    alt: "Wedding stage and twin Zamra International LED screens inside the main convention hall in Kalamassery, Kochi",
    fallback: "/img/celebrations/royal-gold-stage.webp",
    accentMood: "from-[#140F07]/85 via-[#120E08]/45 to-transparent"
  },
  {
    id: "champagne-mughlai-arches",
    tag: "Signature Reception Décor",
    title: "Champagne Mughlai Arches & Chandelier Canopy",
    caption:
      "Gold-trimmed champagne archways, pleated ivory ceiling drapery, and crystal chandeliers crafted by our stage decoration team.",
    image: "/img/zamra-stages/champagne-mughlai-arches.webp",
    alt: "Champagne ivory Mughlai arches, crystal chandeliers, and floral aisle at Zamra International, Kochi",
    fallback: "/img/zamra-stages/champagne-mughlai-arches.webp",
    accentMood: "from-[#14100B]/85 via-[#120F0B]/45 to-transparent"
  },
  {
    id: "sage-gold-lanterns",
    tag: "Nikah & Evening Galas",
    title: "Illuminated Gold Archways & Hanging Lanterns",
    caption:
      "Warm under-lit staircase, intricate gold lattice arches, white florals, and suspended brass lanterns for distinguished celebrations.",
    image: "/img/zamra-stages/sage-gold-lantern-arches.webp",
    alt: "Sage-olive and illuminated gold arch stage with white florals and hanging lanterns at Zamra International, Kochi",
    fallback: "/img/zamra-stages/sage-gold-lantern-arches.webp",
    accentMood: "from-[#140F07]/85 via-[#120E08]/45 to-transparent"
  },
  {
    id: "velvet-crimson-rose",
    tag: "Evening Receptions",
    title: "Crimson Velvet Drapery & Sculpted Rose Stage",
    caption:
      "Rich crimson ceiling canopy, warm crystal chandeliers, and an illuminated architectural rose backdrop for evening receptions.",
    image: "/img/zamra-stages/velvet-crimson-rose-stage.webp",
    alt: "Crimson velvet ceiling canopy, crystal chandeliers, and sculpted ivory rose reception stage at Zamra International",
    fallback: "/img/zamra-stages/velvet-crimson-rose-stage.webp",
    accentMood: "from-[#140A0A]/85 via-[#120B0B]/50 to-transparent"
  },
  {
    id: "covered-arrival",
    tag: "Arrival & 500+ Parking",
    title: "Grand Convention Facade & Arrival Forecourt",
    caption:
      "Full twilight view of Zamra International at GS Park, Kinfra, with covered porte-cochère drop-off and paved on-site parking for 500+ cars.",
    image: "/img/celebrations/zamra-grand-facade-4k.webp",
    alt: "Full twilight view of Zamra International Convention & Exhibition Centre facade, porte-cochère canopy, and arrival forecourt in Kalamassery, Kochi",
    fallback: "/img/celebrations/zamra-grand-facade-4k.webp",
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
    footprintLabel: "Architecture",
    footprintOrDining: "100% Pillarless",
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
    image: "/img/webp/gallery-13.webp",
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
    image: "/img/zamra-stages/champagne-mughlai-arches.webp",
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
      "*Exact seated count depends on your stage and table layout; confirmed directly by our bookings office."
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
    photoNeededTitle: "Private Stage-Side Preparation & Locker Suite",
    photoNeededSpec:
      "Located steps from the main convention stage with central air conditioning, dressing mirrors, lockable storage, and an attached private restroom—available to inspect during your guided venue tour.",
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
    photoNeededTitle: "Quiet Protocol & Keynote Briefing Suite",
    photoNeededSpec:
      "Positioned directly off the podium wing for speaker preparation, VIP hospitality, and calm backstage transitions—backed by 24/7 generator power.",
    defaultOccasion: "conference"
  }
];

export const GALLERY_SEED: GalleryPhoto[] = [
  {
    id: "gal-zimg-01",
    src: "/img/zamra-stages/sculptural-gold-wave-stage.webp",
    webp: "/img/zamra-stages/sculptural-gold-wave-stage.webp",
    width: 3840,
    height: 2161,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Stage",
    title: "Sculptural Ivory & Gold Wave Stage Beneath Twin Chandeliers",
    caption:
      "Contemporary layered champagne-gold jaali wave backdrop framed by twin monumental crystal chandeliers and a candlelit marble aisle at Zamra International.",
    featured: true
  },
  {
    id: "gal-zimg-02",
    src: "/img/zamra-stages/champagne-mughlai-arches.webp",
    webp: "/img/zamra-stages/champagne-mughlai-arches.webp",
    width: 3840,
    height: 3073,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Stage",
    title: "Champagne Mughlai Arches & Crystal Chandelier Canopy",
    caption:
      "Warm ivory pleated ceiling drapery, suspended crystal chandeliers, gold-trimmed Mughlai archways, and cream rose arrangements.",
    featured: true
  },
  {
    id: "gal-zimg-03",
    src: "/img/zamra-stages/sage-gold-lantern-arches.webp",
    webp: "/img/zamra-stages/sage-gold-lantern-arches.webp",
    width: 3840,
    height: 2244,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Stage",
    title: "Sage & Illuminated Gold Archways with Hanging Brass Lanterns",
    caption:
      "Architectural sage-olive and gold jaali arches paired with white floral garlands, warm brass lanterns, and an under-lit ceremonial staircase.",
    featured: true
  },
  {
    id: "gal-zimg-04",
    src: "/img/zamra-stages/velvet-crimson-rose-stage.webp",
    webp: "/img/zamra-stages/velvet-crimson-rose-stage.webp",
    width: 3840,
    height: 2162,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Stage",
    title: "Crimson Velvet Draped Canopy & Sculpted Ivory Rose Medallion",
    caption:
      "Dramatic evening reception stage featuring deep crimson ceiling drapery, multi-tier chandeliers, candlelit red florals, and a central sculpted ivory rose.",
    featured: true
  },
  {
    id: "gal-zimg-05",
    src: "/img/zamra-stages/crimson-canopy-ivory-jaali.webp",
    webp: "/img/zamra-stages/crimson-canopy-ivory-jaali.webp",
    width: 3840,
    height: 2157,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Stage",
    title: "Regal Carved Ivory Jaali Colonnade Under Pleated Crimson Drapery",
    caption:
      "Intricately carved ivory arch colonnade accented with red rose pillars and five suspended crystal chandeliers across Zamra’s wide elevated stage.",
    featured: true
  },
  {
    id: "gal-zimg-06",
    src: "/img/zamra-stages/golden-peacock-wisteria-stage.webp",
    webp: "/img/zamra-stages/golden-peacock-wisteria-stage.webp",
    width: 3840,
    height: 1707,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Stage",
    title: "Golden Peacock-Lattice Backdrop & Cascading Wisteria Canopy",
    caption:
      "Panoramic wedding stage dressed with an overhead white wisteria floral ceiling, eleven crystal chandeliers, and a golden lattice centrepiece."
  },
  {
    id: "gal-zimg-07",
    src: "/img/zamra-stages/ruby-mughlai-chandelier-stage.webp",
    webp: "/img/zamra-stages/ruby-mughlai-chandelier-stage.webp",
    width: 3840,
    height: 2880,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Stage",
    title: "Ruby-Red Gold-Trimmed Arches & Crystal Chandelier Rig",
    caption:
      "Rich ruby-red arched panels framed in mirror gold beneath tiered crystal chandeliers and crimson floral aisle planters."
  },
  {
    id: "gal-zimg-08",
    src: "/img/zamra-stages/ivory-jaali-crimson-rotunda.webp",
    webp: "/img/zamra-stages/ivory-jaali-crimson-rotunda.webp",
    width: 3840,
    height: 2160,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Stage",
    title: "Carved Ivory Jaali Alcoves & Hanging-Crystal Crimson Rotunda",
    caption:
      "Warm backlit filigree wall niches surrounding a circular hanging-crystal chandelier crown and lush red rose lounge."
  },
  {
    id: "gal-zimg-09",
    src: "/img/zamra-stages/emerald-gold-wisteria-panoramic.webp",
    webp: "/img/zamra-stages/emerald-gold-wisteria-panoramic.webp",
    width: 3840,
    height: 1731,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Stage",
    title: "Emerald & Gold Illuminated Arch Stage Under White Wisteria",
    caption:
      "Deep emerald-teal arched backdrop accented with warm chandelier alcoves, concentric halo lighting, and cascading white florals."
  },
  {
    id: "gal-zimg-10",
    src: "/img/zamra-stages/emerald-gold-mirror-walkway.webp",
    webp: "/img/zamra-stages/emerald-gold-mirror-walkway.webp",
    width: 3840,
    height: 2560,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Hall",
    title: "Reflective Gold Mirror Walkway & Pleated Ivory Ceiling Canopy",
    caption:
      "Ceremonial aisle view along a golden mirror platform flanked by white floral pedestals toward the emerald-and-gold reception stage."
  },
  {
    id: "gal-zimg-11",
    src: "/img/zamra-stages/champagne-concentric-arch-stage.webp",
    webp: "/img/zamra-stages/champagne-concentric-arch-stage.webp",
    width: 3840,
    height: 1536,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "The Mini Hall & Boutique Stage",
    title: "Soft Champagne Concentric Halo Arch & Blush Floral Towers",
    caption:
      "Refined champagne-ivory concentric arch backdrop with French lattice window panels and pastel blush floral columns."
  },
  {
    id: "gal-zimg-12",
    src: "/img/zamra-stages/orchid-lavender-classical-stage.webp",
    webp: "/img/zamra-stages/orchid-lavender-classical-stage.webp",
    width: 3840,
    height: 1896,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Hall",
    title: "Orchid-Lavender Classical Arches & Coordinated Aisle Seating",
    caption:
      "Pastel orchid-and-ivory floral stage paired with matching lavender carpet aisle and ribbon-dressed guest seating."
  },
  {
    id: "gal-zimg-13",
    src: "/img/zamra-stages/ivory-gold-filigree-mandap.webp",
    webp: "/img/zamra-stages/ivory-gold-filigree-mandap.webp",
    width: 3840,
    height: 2244,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Stage",
    title: "White Filigree Crown & Golden Alcove Stage",
    caption:
      "Luminous golden arch alcoves crowned with intricate white latticework, crystal chandeliers, and fresh ivory floral hedges."
  },
  {
    id: "gal-zimg-14",
    src: "/img/zamra-stages/crimson-wisteria-moroccan-stage.webp",
    webp: "/img/zamra-stages/crimson-wisteria-moroccan-stage.webp",
    width: 3840,
    height: 1730,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Stage",
    title: "Crimson Floral Canopy & Moroccan Geometric Arch Stage",
    caption:
      "Vibrant crimson hanging florals, glowing crystal chandeliers, and backlit geometric jaali arches across the elevated stage."
  },
  {
    id: "gal-zimg-15",
    src: "/img/zamra-stages/glass-led-walkway-peacock-stage.webp",
    webp: "/img/zamra-stages/glass-led-walkway-peacock-stage.webp",
    width: 3840,
    height: 2073,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Hall",
    title: "Illuminated Glass LED Walkway Toward Golden Lattice Stage",
    caption:
      "Under-lit glass ceremonial ramp bordered by crimson florals leading up to the golden peacock-lattice stage."
  },
  {
    id: "gal-cel-01",
    src: "/img/celebrations/royal-gold-stage.webp",
    webp: "/img/celebrations/royal-gold-stage.webp",
    width: 3840,
    height: 2560,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Convention Stage",
    title: "Royal Chandelier Mandap & Illuminated Gold Steps",
    caption:
      "Opulent wedding reception stage featuring crystal chandeliers, warm under-lit golden steps, and twin Zamra International LED walls.",
    featured: true
  },
  {
    id: "gal-cel-03",
    src: "/img/celebrations/golden-lattice-chandeliers.webp",
    webp: "/img/celebrations/golden-lattice-chandeliers.webp",
    width: 3840,
    height: 2880,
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
    width: 3840,
    height: 2160,
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Banquet Reception Pavilion",
    title: "Chandelier-Draped Gala Pavilion & Live Buffet",
    caption:
      "Pleated ivory ceiling canopy, luminous crystal chandelier rig, live culinary counters, and round-table celebration dining.",
    featured: true
  },
  {
    id: "gal-cel-04",
    src: "/img/celebrations/floral-arch-stage.webp",
    webp: "/img/celebrations/floral-arch-stage.webp",
    width: 3840,
    height: 2559,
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
    width: 2880,
    height: 3840,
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
    width: 2160,
    height: 3840,
    objectPosition: "50% 24%",
    category: "weddings",
    occasionLabel: "Weddings & Receptions",
    hall: "Main Auditorium Walkway",
    title: "Grand Couple Entrance Beneath Falling Petals",
    caption:
      "Bride and groom welcomed down an illuminated celebration walkway beneath falling petals inside Zamra’s main hall."
  },
  {
    id: "gal-cel-07",
    src: "/img/celebrations/twilight-porte-cochere.webp",
    webp: "/img/celebrations/twilight-porte-cochere.webp",
    width: 3840,
    height: 2560,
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
    width: 3840,
    height: 2561,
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
    src: "/img/webp/carousel-2.webp",
    webp: "/img/webp/carousel-2.webp",
    width: 3840,
    height: 2160,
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
    width: 3840,
    height: 2561,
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
    width: 3840,
    height: 2561,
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
    width: 3840,
    height: 2560,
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
    width: 3840,
    height: 2561,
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
    width: 3840,
    height: 2160,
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
    width: 3840,
    height: 2561,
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
    width: 3840,
    height: 2561,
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
    width: 3840,
    height: 2561,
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
    width: 3840,
    height: 2561,
    category: "conferences",
    occasionLabel: "Conferences & Conventions",
    hall: "Grand Foyer",
    title: "Official Inaugural Ribbon-Cutting Ceremony",
    caption:
      "Dignitaries officiating an inauguration with the custom Zamra International Convention & Exhibition Centre ribbon."
  },
  {
    id: "gal-12",
    src: "/img/webp/gallery-12.webp",
    webp: "/img/webp/gallery-12.webp",
    width: 3840,
    height: 2561,
    category: "exhibitions",
    occasionLabel: "Exhibitions & Trade Shows",
    hall: "Exhibition Hall Floor",
    title: "Custom-Lit Timber Pavilion & Digital Totem",
    caption:
      "Full-height architectural retail showcase stall powered by Zamra’s dedicated exhibition electrical distribution.",
    featured: true
  },
  {
    id: "gal-13",
    src: "/img/webp/gallery-13.webp",
    webp: "/img/webp/gallery-13.webp",
    width: 3840,
    height: 2561,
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
    width: 3840,
    height: 2561,
    category: "exhibitions",
    occasionLabel: "Exhibitions & Trade Shows",
    hall: "Exhibition Hall Floor",
    title: "B2B Trade Consultation & Order Counters",
    caption:
      "Air-conditioned trade show booths equipped with buyer seating, laptops, and uninterrupted backup electricity."
  },
  {
    id: "gal-ext-01",
    src: "/img/celebrations/zamra-grand-facade-4k.webp",
    webp: "/img/celebrations/zamra-grand-facade-4k.webp",
    width: 3840,
    height: 2160,
    category: "venue",
    occasionLabel: "Architecture & Arrival",
    hall: "Arrival Forecourt & Porte-Cochère",
    title: "Grand Twilight Facade & 500+ Parking Forecourt",
    caption:
      "Full blue-hour view of Zamra International’s golden-lit facade, covered porte-cochère drop-off canopy, and expansive paved parking grounds in Kalamassery.",
    featured: true
  },
  {
    id: "gal-ext-02",
    src: "/img/webp/facility3.webp",
    webp: "/img/webp/facility3.webp",
    width: 3840,
    height: 2560,
    category: "venue",
    occasionLabel: "Architecture & Arrival",
    hall: "Glass Concourse Entrance",
    title: "Concourse Glass Threshold Toward the Main Stage",
    caption:
      "Entering the climate-controlled foyer with a warm bokeh glimpse of the illuminated stage beyond."
  }
];
