export type SocialPostStatus = "planned" | "in-production" | "published";

export type SocialPlatform =
  | "Instagram Reels"
  | "Instagram Carousel"
  | "Facebook & NRI"
  | "LinkedIn B2B"
  | "YouTube Shorts & Maps";

export interface SocialCampaignItem {
  id: string;
  week: 1 | 2 | 3 | 4;
  dayLabel: string;
  pillar:
    | "Couture Weddings & Stage Décor"
    | "Step-Free Comfort & Family Flow"
    | "Conferences, Medical & Expos"
    | "Walkthroughs & Availability";
  platform: SocialPlatform;
  title: string;
  visualAsset: string;
  shotDirection: string;
  caption: string;
  hashtags: string;
  cta: string;
  status: SocialPostStatus;
}

export const SOCIAL_STRATEGY_PILLARS = [
  {
    code: "01",
    share: "40%",
    name: "Couture Weddings & Stage Décor",
    audience: "Brides, Grooms, Parents & Wedding Planners across Kerala",
    focus:
      "4K slow-pan Reels & Carousels of Zamra’s real stage architecture (Champagne Mughlai Arches, Crimson Velvet, Sage-Gold Lanterns, Sculptural Gold Wave) positioning Venue + In-House Event Decoration + Event Management."
  },
  {
    code: "02",
    share: "25%",
    name: "Step-Free Comfort & Family Flow",
    audience: "Family WhatsApp Groups, Parents & Elder Decision-Makers",
    focus:
      "Highly shareable practical stories: grandparents moving zero-stair from covered car drop-off into the 3,500-seat hall and straight into the 800-seat sadhya hall, plus 500+ paved car parking even in heavy monsoon rain."
  },
  {
    code: "03",
    share: "20%",
    name: "Conferences, Medical & Expos",
    audience: "Medical Associations, Universities (CUSAT/NUALS), Trade Fair Organisers",
    focus:
      "LinkedIn & B2B showcases highlighting 100% pillarless plenary sightlines, twin HD LED walls, VIP speaker green rooms, ground-level exhibition loading, and 2-minute access from Govt. Medical College Kalamassery."
  },
  {
    code: "04",
    share: "15%",
    name: "Walkthroughs & Availability",
    audience: "NRI Families (GCC/UK/US) & Upcoming Season Hosts",
    focus:
      "6-hour stage transformation time-lapses, backstage AC bridal dressing & locker walkthroughs, auspicious wedding season date alerts, and direct WhatsApp / guided tour invitations (+91 98471 33335)."
  }
] as const;

export const SOCIAL_PLATFORM_PLAYBOOK = [
  {
    platform: "Instagram (@zamrainternational)",
    cadence: "4 Posts / Week + Daily Stories",
    formats: "3× 4K 9:16 Reels (14–22s) + 1× 5-Slide Saveable Checklist Carousel",
    goal: "High WhatsApp Shares & Saves among Kerala brides/families + DM-to-WhatsApp venue tour bookings"
  },
  {
    platform: "Facebook (Zamra International)",
    cadence: "3 Posts / Week + Occasion Albums",
    formats: "High-res Stage Galleries, NRI Family Guides & Click-to-WhatsApp Campaigns",
    goal: "Reach parents across Ernakulam/Thrissur & NRI Malayali families in UAE, Qatar, Saudi, UK & US"
  },
  {
    platform: "LinkedIn (Zamra Convention & Exhibition Centre)",
    cadence: "2 Posts / Week",
    formats: "Technical Floor Grids, Plenary Recaps & MICE Organiser Checklists",
    goal: "Medical congresses, university convocations, corporate town halls & B2B trade fair enquiries"
  },
  {
    platform: "Google Business Profile & YouTube Shorts",
    cadence: "2 Photo Updates + 1 Short / Week",
    formats: "Verified 4K Hall & Parking Photos + 30s Campus Arrival Shorts",
    goal: "Top-3 Google Maps Pack ranking for 'marriage venue in Kochi' & 'convention centre Kalamassery'"
  }
] as const;

export const SOCIAL_KPI_TARGETS = [
  {
    metric: "Monthly Qualified Leads",
    target: "120+ Direct Calls / WhatsApp",
    note: "Tracked via +91 98471 33335, Chatbot & /contact enquiries"
  },
  {
    metric: "Guided Campus Walkthroughs",
    target: "35–50 Tours / Month",
    note: "Primary conversion step before hall & décor confirmation"
  },
  {
    metric: "Reel Save & WhatsApp Share Rate",
    target: "> 4.5% of Reach",
    note: "Driven by family wedding checklists & stage colour guides"
  },
  {
    metric: "Google Maps Direction & Call Actions",
    target: "800+ Monthly Actions",
    note: "GS Park, Kinfra, Kalamassery local discovery dominance"
  }
] as const;

export const SOCIAL_PLAN_SEED: SocialCampaignItem[] = [
  {
    id: "soc-w1-01",
    week: 1,
    dayLabel: "Week 1 • Tue",
    pillar: "Couture Weddings & Stage Décor",
    platform: "Instagram Reels",
    title: "3,500 Seats, Zero Pillars: The Grand Stage Reveal",
    visualAsset: "/img/zamra-stages/sculptural-gold-wave-stage.webp",
    shotDirection:
      "Start from back row center aisle gliding forward toward the Sculptural Gold Wave stage beneath twin crystal chandeliers (16s, warm orchestral swell).",
    caption:
      "From the very last row to the elevated ceremonial stage—not a single pillar blocks your family’s view. Discover 3,500-seat pillarless grandeur, bespoke in-house stage styling, and step-free dining on one ground floor at Zamra International, Kalamassery, Kochi.\n\nCall or WhatsApp +91 98471 33335 to schedule a private venue walkthrough.",
    hashtags:
      "#ZamraInternational #KochiWeddings #KeralaWeddingVenue #MarriageVenueInKochi #Kalamassery #PillarlessHall #LuxuryWeddingsKerala",
    cta: "Book a Private Venue Walkthrough",
    status: "published"
  },
  {
    id: "soc-w1-02",
    week: 1,
    dayLabel: "Week 1 • Thu",
    pillar: "Step-Free Comfort & Family Flow",
    platform: "Instagram Carousel",
    title: "5 Things Parents Must Check Before Booking a Marriage Hall in Kochi",
    visualAsset: "/img/celebrations/floral-arch-stage.webp",
    shotDirection:
      "5-slide warm ivory & gold editorial carousel: (1) Cover hook, (2) Back-row pillar check, (3) Zero-stair auditorium-to-dining walk for elders, (4) Covered rain drop-off + 500+ paved car bays, (5) Stage-side AC bridal locker rooms.",
    caption:
      "Save & share this in your family WhatsApp group before visiting marriage venues in Kochi. When three generations gather under one roof, zero stairs, rain-sheltered car arrival, and 500+ on-site parking spaces matter just as much as the stage.",
    hashtags:
      "#KeralaBride #WeddingChecklistKerala #ErnakulamWeddings #KochiConventionCentre #StepFreeVenue #ZamraKochi",
    cta: "Save & Share With Family",
    status: "published"
  },
  {
    id: "soc-w1-03",
    week: 1,
    dayLabel: "Week 1 • Sat",
    pillar: "Conferences, Medical & Expos",
    platform: "LinkedIn B2B",
    title: "3 Minutes From Govt. Medical College: Built for State Congresses",
    visualAsset: "/img/webp/carousel-2.webp",
    shotDirection:
      "Wide architectural photograph of auditorium plenary with VIP front-row lounges, twin HD LED walls, and infographic overlay showing 1.3 km (3 mins) Medical College, 5.7 km (13 mins) Kalamassery Metro, 19 km (~32 mins) COK Airport.",
    caption:
      "Hosting an academic convocation, medical symposium, or association AGM in Kochi? Positioned at GS Park, Kinfra in Kalamassery—just 1.3 km (3–4 mins) past Govt. Medical College on HMT Road and ~13 minutes from Kochi Metro—Zamra International pairs a 3,500-seat pillarless plenary with podium-side VIP speaker green rooms and an 800-seat same-level delegate dining hall.",
    hashtags:
      "#KochiEvents #MICEKerala #MedicalConferenceIndia #Kalamassery #ConventionCentreKochi #ZamraInternational",
    cta: "Email office.zamra@gmail.com for Floor Specs",
    status: "in-production"
  },
  {
    id: "soc-w1-04",
    week: 1,
    dayLabel: "Week 1 • Sun",
    pillar: "Walkthroughs & Availability",
    platform: "YouTube Shorts & Maps",
    title: "Twilight Arrival at GS Park, Kinfra: 500+ Cars, Zero Street Traffic",
    visualAsset: "/img/celebrations/twilight-porte-cochere.webp",
    shotDirection:
      "20s dusk drone-to-forecourt glide under the illuminated porte-cochère arch showing wide coach bays and calm arrival off NH 544.",
    caption:
      "Your guests’ celebration begins the moment they turn through the gate. Paved on-site parking for 500+ cars, coach turning bays, and a wide covered drop-off in Kalamassery, Kochi.",
    hashtags: "#ZamraKochi #Kalamassery #KochiMarriageHall #WeddingParkingKochi",
    cta: "Tap Directions / Call +91 98471 33335",
    status: "planned"
  },
  {
    id: "soc-w2-01",
    week: 2,
    dayLabel: "Week 2 • Tue",
    pillar: "Couture Weddings & Stage Décor",
    platform: "Instagram Reels",
    title: "3 Real Wedding Stage Palettes Styled In-House at Zamra",
    visualAsset: "/img/zamra-stages/champagne-mughlai-arches.webp",
    shotDirection:
      "Beat-synced 18s transition across 3 real 4K stages: (1) Champagne Mughlai Arches, (2) Sage & Gold Brass Lanterns, (3) Crimson Velvet & Ivory Jaali.",
    caption:
      "Champagne Ivory, Sage & Brass Lanterns, or Regal Crimson Velvet—which palette matches your wedding attire? Zamra’s in-house Event Decoration team styles stages tailored specifically to our hall’s chandelier height and wide proportions.",
    hashtags:
      "#WeddingStageDecoration #NikahStageKerala #ReceptionDecorKochi #KeralaWeddingDecor #ZamraInternational",
    cta: "WhatsApp Us Your Preferred Theme",
    status: "in-production"
  },
  {
    id: "soc-w2-02",
    week: 2,
    dayLabel: "Week 2 • Thu",
    pillar: "Step-Free Comfort & Family Flow",
    platform: "Facebook & NRI",
    title: "Why Grandparents Smile Longer at Single-Level Weddings",
    visualAsset: "/img/zamra-stages/emerald-gold-mirror-walkway.webp",
    shotDirection:
      "Warm human-story post showing smooth level walkway from entrance canopy to front seating rows and straight across into the 800-seat air-conditioned dining hall.",
    caption:
      "No crowded lifts. No tiring staircases between ceremony and sadhya. At Zamra International in Kalamassery, grandparents walk effortlessly on one continuous ground floor from car door to stage blessings to the 800-seat dining hall.",
    hashtags:
      "#FamilyWeddingsKerala #ElderFriendlyVenue #KochiWeddings #MalayaliWedding #ZamraInternational",
    cta: "Bring Your Family for a Guided Walkthrough",
    status: "planned"
  },
  {
    id: "soc-w2-03",
    week: 2,
    dayLabel: "Week 2 • Sat",
    pillar: "Step-Free Comfort & Family Flow",
    platform: "Instagram Carousel",
    title: "Serving 2,400 Wedding Guests Without Dining Rush: How 800-Seat Rotations Work",
    visualAsset: "/img/celebrations/draped-banquet-pavilion.webp",
    shotDirection:
      "4-slide visual guide breaking down sadhya & evening buffet rotation math inside Zamra’s same-level air-conditioned Banquet & Dining Hall.",
    caption:
      "Worried about dining queues right after the ceremony? An ~800-seat air-conditioned banquet hall on the exact same floor rotates 2,400 guests comfortably in three calm sittings—with separate catering service entry behind the scenes.",
    hashtags:
      "#KeralaSadhya #WeddingBanquetKochi #WeddingPlanningKerala #ErnakulamConventionCentre #ZamraKochi",
    cta: "Enquire Dates on WhatsApp",
    status: "planned"
  },
  {
    id: "soc-w2-04",
    week: 2,
    dayLabel: "Week 2 • Sun",
    pillar: "Walkthroughs & Availability",
    platform: "Instagram Reels",
    title: "Inside Our Stage-Side AC Bridal Dressing Suites & Jewellery Lockers",
    visualAsset: "/img/zamra-stages/ivory-jaali-crimson-rotunda.webp",
    shotDirection:
      "Clean walkthrough from backstage bridal dressing room door (highlighting AC comfort, mirrors, private restroom, and built-in jewellery lockers) straight out onto the grand stage.",
    caption:
      "Calm, air-conditioned backstage preparation just steps from the main stage—complete with built-in lockers to keep wedding jewellery and valuables secure during ceremony transitions.",
    hashtags:
      "#KeralaBrideMakeup #BridalGreenRoom #WeddingDayCalm #KochiWeddingVenue #ZamraInternational",
    cta: "Inspect During Your Venue Visit",
    status: "planned"
  },
  {
    id: "soc-w3-01",
    week: 3,
    dayLabel: "Week 3 • Tue",
    pillar: "Couture Weddings & Stage Décor",
    platform: "Instagram Reels",
    title: "Intimate 200-Guest Celebrations: Inside The Mini Hall at Zamra",
    visualAsset: "/img/zamra-stages/champagne-concentric-arch-stage.webp",
    shotDirection:
      "Showcase boutique stage styling inside The Mini Hall (~150–250 seated*) paired with effortless 500+ car campus parking outside.",
    caption:
      "Planning an engagement, ring exchange, intimate nikah, or family milestone for 150–250 guests? Enjoy warm boutique proportions inside The Mini Hall—backed by central AC, custom stage styling, and Zamra’s 500+ car parking campus.",
    hashtags:
      "#MiniHallKochi #EngagementVenueKochi #NikahVenueKerala #IntimateWeddingKochi #Kalamassery",
    cta: "Check Mini Hall Dates",
    status: "planned"
  },
  {
    id: "soc-w3-02",
    week: 3,
    dayLabel: "Week 3 • Thu",
    pillar: "Step-Free Comfort & Family Flow",
    platform: "Instagram Carousel",
    title: "Monsoon Weddings in Kochi: Keeping Silk Sarees & 500+ Cars Completely Dry",
    visualAsset: "/img/celebrations/golden-lattice-chandeliers.webp",
    shotDirection:
      "4-slide rainy-season guide: covered porte-cochère canopy, paved campus roads, dehumidified central AC, and full generator power backup.",
    caption:
      "Planning a June-to-November wedding in Kerala? From rain-sheltered car drop-off and paved parking to indoor auditorium-to-dining flow and full generator backup, rain outside only adds to the warmth inside.",
    hashtags:
      "#MonsoonWeddingKerala #RainProofVenue #KochiMarriageVenue #IndoorWeddingKerala #ZamraInternational",
    cta: "Share With Upcoming Monsoon Brides",
    status: "planned"
  },
  {
    id: "soc-w3-03",
    week: 3,
    dayLabel: "Week 3 • Sat",
    pillar: "Conferences, Medical & Expos",
    platform: "LinkedIn B2B",
    title: "Ground-Level Loading & Column-Free Grids for Multi-Stall Kochi Exhibitions",
    visualAsset: "/img/webp/gallery-13.webp",
    shotDirection:
      "Crisp exhibition floor showcase highlighting uninterrupted stall sightlines, ground-level truck loading, generator backup, and 500+ visitor car bays.",
    caption:
      "Zero blind columns. Direct ground-level stall loading. Paved parking for 500+ visitor vehicles just off the NH 544 / Kalamassery Metro corridor. Book Zamra International’s Pillarless Exhibition Floor for B2B trade fairs, consumer lifestyle expos, and automotive launches.",
    hashtags:
      "#ExhibitionCentreKochi #TradeShowKerala #B2BExpoIndia #ProductLaunchKochi #ZamraInternational",
    cta: "Connect With Expo Operations Desk",
    status: "planned"
  },
  {
    id: "soc-w3-04",
    week: 3,
    dayLabel: "Week 3 • Sun",
    pillar: "Couture Weddings & Stage Décor",
    platform: "Instagram Reels",
    title: "Grand Couple Entry Under Falling Petals & Chandelier Glow",
    visualAsset: "/img/celebrations/couple-celebration-entry.webp",
    shotDirection:
      "Slow-motion celebration aisle entry highlighting wide camera angles made possible by 100% pillarless architecture and twin HD LED walls.",
    caption:
      "Why wedding cinematographers love shooting at Zamra: wide center-aisle runways, high chandelier ceilings, and zero concrete pillars interrupting family applause.",
    hashtags:
      "#CoupleEntry #KeralaWeddingPhotography #WeddingReelsKerala #GrandReceptionKochi #ZamraKochi",
    cta: "Explore Wedding & Event Services",
    status: "planned"
  },
  {
    id: "soc-w4-01",
    week: 4,
    dayLabel: "Week 4 • Tue",
    pillar: "Walkthroughs & Availability",
    platform: "Facebook & NRI",
    title: "Flying Home to Kochi for a Family Wedding? ~30 Mins From Cochin Airport",
    visualAsset: "/img/zamra-stages/golden-peacock-wisteria-stage.webp",
    shotDirection:
      "Targeted post for UAE, Qatar, UK & US Malayali families showing NH 544 / COK Airport approach + one-point Venue, Stage Décor & Event Management coordination.",
    caption:
      "Planning a Kerala wedding in Kochi while working abroad? Located ~30 minutes from Cochin International Airport (COK) along the smooth northern NH 544 approach, Zamra International lets you coordinate Venue Hire, Stage Decoration, and Day-Of Event Management through one trusted Kalamassery desk.",
    hashtags:
      "#NRIWeddingKerala #DubaiMalayali #UKMalayali #CochinAirport #KochiWeddingPlanner #ZamraInternational",
    cta: "Message Our Bookings Desk on WhatsApp",
    status: "planned"
  },
  {
    id: "soc-w4-02",
    week: 4,
    dayLabel: "Week 4 • Thu",
    pillar: "Couture Weddings & Stage Décor",
    platform: "Instagram Carousel",
    title: "Venue Hire Only vs Adding In-House Décor & Event Management: Your Choice",
    visualAsset: "/img/zamra-stages/crimson-canopy-ivory-jaali.webp",
    shotDirection:
      "Clear 4-slide service explainer clarifying standalone Venue Hire vs pairing Zamra’s Event Decoration and Event Management.",
    caption:
      "Bring your own family decorator, or ask Zamra’s team to handle custom Stage Decoration and calm on-the-day Event Management—every service at Zamra is modular around your family’s preference.",
    hashtags:
      "#EventManagementKochi #StageDecorationKerala #WeddingVenueErnakulam #ZamraInternational",
    cta: "Speak With Our Hospitality Desk",
    status: "planned"
  },
  {
    id: "soc-w4-03",
    week: 4,
    dayLabel: "Week 4 • Sat",
    pillar: "Couture Weddings & Stage Décor",
    platform: "Instagram Reels",
    title: "Evening Reception Drama: Crimson Velvet & Tiered Crystal Chandeliers",
    visualAsset: "/img/zamra-stages/velvet-crimson-rose-stage.webp",
    shotDirection:
      "Cinematic low-light gimbal reveal of the Crimson Velvet & Sculpted Ivory Rose evening stage transitioning to chandelier-draped gala dining.",
    caption:
      "When evening falls in Kalamassery, deep crimson drapery and crystal chandeliers turn the Main Convention Hall into a luminous celebration theatre.",
    hashtags:
      "#EveningReceptionKerala #LuxuryStageDecor #KochiReceptionVenue #ChristianWeddingKerala #MuslimWeddingKerala #HinduWeddingKerala",
    cta: "Enquire Upcoming Reception Dates",
    status: "planned"
  },
  {
    id: "soc-w4-04",
    week: 4,
    dayLabel: "Week 4 • Sun",
    pillar: "Walkthroughs & Availability",
    platform: "YouTube Shorts & Maps",
    title: "Upcoming Auspicious Muhurtham & Weekend Dates: Book Your Walkthrough",
    visualAsset: "/img/celebrations/royal-gold-stage.webp",
    shotDirection:
      "Crisp 20s campus highlight reel ending with GS Park, Kinfra pin and direct desk numbers (+91 98471 33335 / +91 98471 44445).",
    caption:
      "Shortlisting auspicious wedding, engagement, conference, or exhibition dates in Kochi? Visit Zamra International at GS Park, Kinfra, Near Govt. Medical College, Kalamassery for a guided walkthrough.",
    hashtags:
      "#ZamraInternational #KalamasseryKochi #MarriageHallBookingKochi #KochiEvents",
    cta: "Call +91 98471 33335 Today",
    status: "planned"
  }
];
