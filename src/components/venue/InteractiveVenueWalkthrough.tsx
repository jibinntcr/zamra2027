"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Footprints
} from "lucide-react";

interface WalkthroughPhoto {
  src: string;
  label: string;
  shortLabel?: string;
  alt: string;
}

interface WalkthroughStop {
  id: string;
  shortTab: string;
  zoneLabel: string;
  name: string;
  tagline: string;
  capacityBadge: string;
  description: string;
  highlights: string[];
  connectedIds: string[];
  enquirySpaceParam: string;
  photos: WalkthroughPhoto[];
  /** Floorplan zone box inside SVG viewBox 0 0 620 400 */
  box: { x: number; y: number; w: number; h: number; rx?: number };
}

const WALKTHROUGH_STOPS: WalkthroughStop[] = [
  {
    id: "arrival",
    shortTab: "Arrival & Parking",
    zoneLabel: "Arrival & Parking",
    name: "Covered Porte-Cochère & 500+ Parking",
    tagline: "Weather-protected guest drop-off off GS Park, Kinfra road.",
    capacityBadge: "500+ Cars • 250 Bikes",
    description:
      "Your guests enter the paved campus forecourt inside GS Park, Kinfra, step out under the wide covered canopy sheltered from sun or monsoon rain, and move indoors without climbing a single step.",
    highlights: [
      "Paved on-site parking for 500+ cars & 250 two-wheelers",
      "Wide turning radius for wedding coaches & delegate buses",
      "Wheelchair-accessible ramp & covered drop-off canopy"
    ],
    connectedIds: ["foyer", "exhibition-hall"],
    enquirySpaceParam: "main-hall",
    photos: [
      {
        src: "/img/celebrations/twilight-porte-cochere.webp",
        label: "Covered Drop-Off",
        alt: "Covered porte-cochère entrance canopy at Zamra International"
      },
      {
        src: "/img/webp/carousel-1.webp",
        label: "Evening Forecourt",
        alt: "Illuminated evening facade and parking forecourt at Zamra International"
      }
    ],
    box: { x: 24, y: 122, w: 112, h: 156, rx: 16 }
  },
  {
    id: "foyer",
    shortTab: "Welcome Foyer",
    zoneLabel: "Reception Concourse",
    name: "Grand Welcome Foyer",
    tagline: "Air-conditioned central hub linking auditorium, dining & expo.",
    capacityBadge: "Step-Free Concourse",
    description:
      "Immediately inside the covered entrance, the central concourse connects the Main Convention Hall, Exhibition Hall, Mini Hall, and Dining Floor on one continuous ground level—ideal for welcome desks and delegate registration.",
    highlights: [
      "Direct indoor access to all four event spaces",
      "Ample space for wedding welcome archways or badge desks",
      "Zero stairs between arrival, seating, and dining"
    ],
    connectedIds: ["arrival", "main-hall", "mini-hall", "exhibition-hall"],
    enquirySpaceParam: "main-hall",
    photos: [
      {
        src: "/img/webp/facility3.webp",
        label: "Main Entrance Doors",
        alt: "Branded glass entrance doors into Zamra International welcome foyer"
      },
      {
        src: "/img/celebrations/twilight-porte-cochere.webp",
        label: "Canopy Approach",
        alt: "Covered arrival leading into the welcome foyer"
      }
    ],
    box: { x: 148, y: 122, w: 86, h: 156, rx: 14 }
  },
  {
    id: "main-hall",
    shortTab: "Main Hall",
    zoneLabel: "Primary Auditorium",
    name: "Main Convention Hall",
    tagline: "100% pillarless sightlines for grand weddings & plenaries.",
    capacityBadge: "Up to 3,500 Seated • 5,250 Floating*",
    description:
      "Engineered without interior columns so every guest enjoys a clear view of the wide elevated stage and twin high-definition LED walls, cooled by high-capacity central air conditioning backed by full generator power.",
    highlights: [
      "Up to 3,500 seated or 5,250 floating guests*",
      "Elevated stage with ramp access & twin HD LED screens",
      "Plush front-row VIP leather lounge seating"
    ],
    connectedIds: ["foyer", "green-rooms", "dining-hall"],
    enquirySpaceParam: "main-hall",
    photos: [
      {
        src: "/img/zamra-stages/sculptural-gold-wave-stage.webp",
        label: "Gold Wave Stage",
        shortLabel: "Gold Wave",
        alt: "Sculptural gold and ivory wave stage beneath twin crystal chandeliers in Zamra Main Convention Hall"
      },
      {
        src: "/img/celebrations/royal-gold-stage.webp",
        label: "Twin LED Stage",
        shortLabel: "LED Stage",
        alt: "Grand wedding stage and twin LED walls in Zamra Main Convention Hall"
      },
      {
        src: "/img/webp/carousel-2.webp",
        label: "Full Auditorium",
        shortLabel: "Auditorium",
        alt: "Wide pillarless seating view across Zamra Main Convention Hall"
      },
      {
        src: "/img/webp/gallery-04.webp",
        label: "VIP Front Row",
        shortLabel: "VIP Row",
        alt: "Front-row VIP lounge sofas and auditorium seating"
      }
    ],
    box: { x: 246, y: 34, w: 222, h: 196, rx: 16 }
  },
  {
    id: "green-rooms",
    shortTab: "Green Rooms",
    zoneLabel: "Stage Backstage",
    name: "Bridal Dressing & VIP Green Rooms",
    tagline: "Private air-conditioned suites with lockers beside the stage.",
    capacityBadge: "Event-Day AC Suites + Lockers",
    description:
      "Positioned right next to the main stage for effortless backstage entry, our air-conditioned dressing and green rooms include built-in lockers for jewellery and event valuables plus attached private restrooms.",
    highlights: [
      "Immediate backstage access to the main elevated stage",
      "Built-in lockers for bridal jewellery & protocol items",
      "Air-conditioned comfort for brides, grooms & keynote speakers"
    ],
    connectedIds: ["main-hall"],
    enquirySpaceParam: "main-hall",
    photos: [
      {
        src: "/img/celebrations/royal-gold-stage.webp",
        label: "Stage Wing Access",
        alt: "Main convention stage flanked by private backstage dressing room access"
      },
      {
        src: "/img/webp/gallery-09.webp",
        label: "Speaker Stage Wing",
        alt: "Elevated convention podium adjacent to VIP speaker green rooms"
      }
    ],
    box: { x: 480, y: 34, w: 116, h: 112, rx: 14 }
  },
  {
    id: "dining-hall",
    shortTab: "Dining (~800)",
    zoneLabel: "Same-Level Banquet",
    name: "Step-Free Banquet & Dining Hall",
    tagline: "Walk straight from the ceremony to dining on the same floor.",
    capacityBadge: "~800 Guests per Sitting",
    description:
      "Connected directly alongside the Main Convention Hall on the exact same ground floor—elders, families, and conference delegates transition smoothly to sadhya, buffet, or round-table dining without stairs.",
    highlights: [
      "Accommodates about 800 dining guests per sitting",
      "Step-free level flow directly from the Main Hall",
      "Dedicated back-of-house catering & service access"
    ],
    connectedIds: ["main-hall", "exhibition-hall"],
    enquirySpaceParam: "main-hall",
    photos: [
      {
        src: "/img/celebrations/draped-banquet-pavilion.webp",
        label: "Draped Banquet",
        alt: "Chandelier-lit banquet dining setup on the same floor"
      },
      {
        src: "/img/webp/gallery-01.webp",
        label: "Round-Table Setup",
        alt: "Gold and ivory round-table dining setup at Zamra"
      },
      {
        src: "/img/webp/gallery-06.webp",
        label: "Buffet Counters",
        alt: "Dedicated buffet service counter inside Zamra dining hall"
      }
    ],
    box: { x: 480, y: 158, w: 116, h: 208, rx: 16 }
  },
  {
    id: "exhibition-hall",
    shortTab: "Expo Hall",
    zoneLabel: "Trade & Expo Floor",
    name: "Pillarless Exhibition Hall",
    tagline: "Column-free floor with ground-level loading for multi-stall expos.",
    capacityBadge: "5,000+ Visitors* • Custom Stalls",
    description:
      "An adaptable, air-conditioned pillarless floor engineered for B2B trade shows, medical & technology exhibitions, and consumer fairs, complete with direct ground-level vehicle loading and heavy-duty generator backup.",
    highlights: [
      "Unobstructed column-free grid for modular exhibition booths",
      "Ground-level loading bay for effortless stall fabrication",
      "Full diesel generator backup & overhead lighting support"
    ],
    connectedIds: ["foyer", "dining-hall", "arrival"],
    enquirySpaceParam: "exhibition-hall",
    photos: [
      {
        src: "/img/webp/gallery-13.webp",
        label: "Exhibition Aisles",
        alt: "Clean multi-stall exhibition aisles inside Zamra Exhibition Hall"
      },
      {
        src: "/img/webp/gallery-15.webp",
        label: "Pavilion Stalls",
        alt: "Custom exhibition booths inside Zamra International"
      },
      {
        src: "/img/webp/gallery-12.webp",
        label: "Brand Showcase",
        alt: "Retail and B2B brand stall display at Zamra"
      }
    ],
    box: { x: 246, y: 242, w: 222, h: 124, rx: 16 }
  },
  {
    id: "mini-hall",
    shortTab: "Mini Hall",
    zoneLabel: "Boutique Wing",
    name: "The Mini Hall",
    tagline: "Intimate air-conditioned space for smaller celebrations & breakouts.",
    capacityBadge: "~150–250 Seated*",
    description:
      "Proportioned for engagements, pre-wedding ceremonies, family milestones, corporate workshops, and conference breakout tracks—offering central air conditioning, acoustic ceilings, and access to the 500+ car parking campus.",
    highlights: [
      "Ideal for ~150–250 guests* so smaller events feel warm & full",
      "Works standalone or as a parallel conference breakout hall",
      "Optional in-house stage decoration & event coordination"
    ],
    connectedIds: ["foyer", "arrival"],
    enquirySpaceParam: "mini-hall",
    photos: [
      {
        src: "/img/zamra-stages/champagne-mughlai-arches.webp",
        label: "Champagne Arches",
        shortLabel: "Arches",
        alt: "Champagne ivory Mughlai arch stage and crystal chandeliers suited to celebrations at Zamra"
      },
      {
        src: "/img/zamra-stages/sage-gold-lantern-arches.webp",
        label: "Sage & Gold Stage",
        shortLabel: "Sage & Gold",
        alt: "Sage-olive and illuminated gold arch stage with white florals at Zamra International"
      },
      {
        src: "/img/zamra-stages/champagne-concentric-arch-stage.webp",
        label: "Halo Arch Décor",
        shortLabel: "Halo Arch",
        alt: "Soft champagne concentric halo arch and blush floral columns"
      }
    ],
    box: { x: 84, y: 290, w: 150, h: 76, rx: 14 }
  }
];

const HASH_ALIASES: Record<string, string> = {
  "arrival": "arrival",
  "parking": "arrival",
  "foyer": "foyer",
  "main-hall": "main-hall",
  "auditorium": "main-hall",
  "green-rooms": "green-rooms",
  "dressing-rooms": "green-rooms",
  "dining-hall": "dining-hall",
  "banquet": "dining-hall",
  "exhibition-hall": "exhibition-hall",
  "mini-hall": "mini-hall"
};

export function InteractiveVenueWalkthrough() {
  const [activeId, setActiveId] = useState<string>("main-hall");
  const [photoIdx, setPhotoIdx] = useState<number>(0);
  const [mobileMapOpen, setMobileMapOpen] = useState<boolean>(false);

  // Sync with URL hash (e.g. /venue#mini-hall) on load & hashchange
  useEffect(() => {
    const applyHash = () => {
      const raw = window.location.hash.replace(/^#/, "").trim().toLowerCase();
      const mapped = HASH_ALIASES[raw];
      if (mapped) {
        setActiveId(mapped);
        setPhotoIdx(0);
        const sectionEl = document.getElementById("venue-walkthrough");
        if (sectionEl) {
          sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  function selectStop(nextId: string, updateUrlHash = true) {
    setActiveId(nextId);
    setPhotoIdx(0);
    if (updateUrlHash && typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${nextId}`);
    }
  }

  const currentIndex = Math.max(
    0,
    WALKTHROUGH_STOPS.findIndex((s) => s.id === activeId)
  );
  const current = WALKTHROUGH_STOPS[currentIndex] ?? WALKTHROUGH_STOPS[0];
  const activePhoto = current.photos[photoIdx] ?? current.photos[0];

  function stepWalkthrough(delta: -1 | 1) {
    const nextIdx =
      (currentIndex + delta + WALKTHROUGH_STOPS.length) %
      WALKTHROUGH_STOPS.length;
    selectStop(WALKTHROUGH_STOPS[nextIdx].id);
  }

  return (
    <section
      id="venue-walkthrough"
      aria-labelledby="walkthrough-heading"
      className="py-10 sm:py-28 bg-zamra-bg border-b border-zamra-border transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6 sm:space-y-10">
        {/* Header + Quick Space Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
          <div className="space-y-2 sm:space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
              <Compass className="w-4 h-4" />
              <span>Interactive Campus Walkthrough</span>
            </span>
            <h2
              id="walkthrough-heading"
              className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
            >
              Walk through Zamra space by space
            </h2>
            <p className="hidden md:block text-sm sm:text-base text-zamra-muted leading-relaxed">
              Click any room on the ground-level campus map—or step from the
              covered entrance through the Main Hall, Green Rooms, Dining Floor,
              Exhibition Hall, and The Mini Hall.
            </p>
          </div>

          {/* Guided Tour Prev / Next Stepper */}
          <div className="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto sm:self-start">
            <button
              type="button"
              onClick={() => stepWalkthrough(-1)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 rounded-[4px] bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-xs font-semibold uppercase tracking-[0.1em] text-zamra-text transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => stepWalkthrough(1)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-5 rounded-[4px] bg-[#11100E] text-zamra-gold-light hover:bg-[#22201C] text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
            >
              <span>Next Space</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Space Selector Pill Bar (Contained Wrap on Mobile — Zero Half-Cut Tabs!) */}
        <div
          role="tablist"
          aria-label="Campus spaces"
          className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 sm:gap-2 sm:overflow-x-auto no-scrollbar pb-1"
        >
          {WALKTHROUGH_STOPS.map((stop) => {
            const active = stop.id === current.id;
            return (
              <button
                key={stop.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectStop(stop.id)}
                className={`shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 rounded-[4px] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.08em] sm:tracking-[0.1em] border transition-all ${
                  active
                    ? "bg-zamra-gold border-zamra-gold text-[#11100E] shadow-sm"
                    : "bg-zamra-surface border-zamra-border text-zamra-muted hover:text-zamra-text hover:border-zamra-gold/70"
                }`}
              >
                <span className="sm:hidden">{stop.shortTab}</span>
                <span className="hidden sm:inline">
                  {stop.name
                    .replace("Covered Porte-Cochère & 500+ Parking", "Arrival & Parking")
                    .replace("Step-Free Banquet & Dining Hall", "Dining Hall (~800)")
                    .replace("Bridal Dressing & VIP Green Rooms", "Dressing & Green Rooms")}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Floorplan Toggle Button (Single-Line Sleek Bar!) */}
        <div className="lg:hidden">
          <button
            type="button"
            aria-expanded={mobileMapOpen}
            onClick={() => setMobileMapOpen((v) => !v)}
            className="w-full min-h-[42px] px-3.5 rounded-[6px] bg-[#11100E] text-zamra-gold-light border border-[#C9A227]/35 text-[11px] font-semibold uppercase tracking-[0.1em] flex items-center justify-between gap-2"
          >
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span>
                {mobileMapOpen ? "Hide Floorplan Map" : "View Floorplan Map"}
              </span>
            </span>
            <span className="text-[10.5px] text-emerald-300 font-medium normal-case tracking-normal whitespace-nowrap">
              100% Step-Free
            </span>
          </button>
        </div>

        {/* Main 12-Col Split: Interactive Floorplan Map (Left 5) + Live Multi-Angle Space Viewport (Right 7) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch">
          {/* Left 5 Cols: Interactive Single-Level Architectural Floorplan */}
          <div
            className={`${
              mobileMapOpen ? "flex" : "hidden lg:flex"
            } lg:col-span-5 rounded-[8px] bg-[#11100E] text-white border border-zamra-border p-4 sm:p-6 shadow-card flex-col gap-5`}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zamra-gold-light block">
                  Single-Level Ground Floorplan
                </span>
                <span className="text-xs text-white/65">
                  Tap any room below to inspect
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-white/[0.07] border border-white/15 text-[11px] font-medium text-emerald-300">
                100% Step-Free Flow
              </span>
            </div>

            {/* Clickable Architectural Floorplan SVG */}
            <div className="relative w-full aspect-[620/400] rounded-xl bg-[#181816] border border-white/10 p-2">
              <svg
                viewBox="0 0 620 400"
                className="w-full h-full select-none"
                role="img"
                aria-label="Interactive ground-floor architectural diagram of Zamra International showing Covered Arrival, Welcome Foyer, Main Convention Hall, Green Rooms, Dining Hall, Exhibition Hall, and The Mini Hall"
              >
                {/* Step-Free Indoor Circulation Flow Paths */}
                <g
                  stroke="rgba(201,162,39,0.35)"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  fill="none"
                >
                  <line x1="136" y1="200" x2="148" y2="200" />
                  <line x1="234" y1="160" x2="246" y2="140" />
                  <line x1="234" y1="245" x2="246" y2="290" />
                  <line x1="185" y1="278" x2="175" y2="290" />
                  <line x1="468" y1="90" x2="480" y2="90" />
                  <line x1="468" y1="195" x2="480" y2="215" />
                  <line x1="468" y1="305" x2="480" y2="305" />
                </g>

                {WALKTHROUGH_STOPS.map((stop) => {
                  const isActive = stop.id === current.id;
                  const isConnected = current.connectedIds.includes(stop.id);
                  const { x, y, w, h, rx = 14 } = stop.box;
                  const cx = x + w / 2;
                  const cy = y + h / 2;

                  return (
                    <g
                      key={stop.id}
                      onClick={() => selectStop(stop.id)}
                      style={{ cursor: "pointer" }}
                    >
                      <rect
                        x={x}
                        y={y}
                        width={w}
                        height={h}
                        rx={rx}
                        fill={
                          isActive
                            ? "rgba(201, 162, 39, 0.24)"
                            : isConnected
                            ? "rgba(255, 255, 255, 0.07)"
                            : "rgba(255, 255, 255, 0.035)"
                        }
                        stroke={
                          isActive
                            ? "#E5C558"
                            : isConnected
                            ? "rgba(201, 162, 39, 0.5)"
                            : "rgba(255, 255, 255, 0.16)"
                        }
                        strokeWidth={isActive ? "2.4" : "1.2"}
                      />

                      {/* Elevated Stage Marker inside Main Hall */}
                      {stop.id === "main-hall" ? (
                        <rect
                          x={x + w - 42}
                          y={y + 38}
                          width="30"
                          height={h - 76}
                          rx="6"
                          fill="rgba(201,162,39,0.22)"
                          stroke="rgba(201,162,39,0.55)"
                          strokeWidth="1"
                        />
                      ) : null}

                      <text
                        x={stop.id === "main-hall" ? cx - 14 : cx}
                        y={cy - 4}
                        textAnchor="middle"
                        fill={isActive ? "#FFF4C8" : "#FFFFFF"}
                        fontSize={w < 125 ? "10.5" : "12"}
                        fontWeight="700"
                      >
                        {stop.id === "arrival" && "Covered Arrival"}
                        {stop.id === "foyer" && "Foyer"}
                        {stop.id === "main-hall" && "Main Convention Hall"}
                        {stop.id === "green-rooms" && "Green Rooms"}
                        {stop.id === "dining-hall" && "Dining Hall"}
                        {stop.id === "exhibition-hall" && "Exhibition Hall"}
                        {stop.id === "mini-hall" && "The Mini Hall"}
                      </text>

                      <text
                        x={stop.id === "main-hall" ? cx - 14 : cx}
                        y={cy + 13}
                        textAnchor="middle"
                        fill={
                          isActive
                            ? "#E5C558"
                            : "rgba(255, 255, 255, 0.58)"
                        }
                        fontSize="9.5"
                        fontWeight="500"
                      >
                        {stop.id === "arrival" && "500+ Parking"}
                        {stop.id === "foyer" && "Concourse"}
                        {stop.id === "main-hall" && "Up to 3,500 Seated"}
                        {stop.id === "green-rooms" && "AC + Lockers"}
                        {stop.id === "dining-hall" && "~800 / Sitting"}
                        {stop.id === "exhibition-hall" && "Pillarless Floor"}
                        {stop.id === "mini-hall" && "~150–250*"}
                      </text>

                      {/* Active "You Are Here" Gold Beacon */}
                      {isActive ? (
                        <circle
                          cx={x + 16}
                          cy={y + 16}
                          r="5"
                          fill="#E5C558"
                          stroke="#121212"
                          strokeWidth="1.5"
                        />
                      ) : null}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Walk Directly to Connected Adjacent Spaces */}
            <div className="mt-auto space-y-2.5 pt-4 border-t border-white/10">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/60">
                <Footprints className="w-3.5 h-3.5 text-zamra-gold-light" />
                <span>Connected Step-Free From Here:</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {current.connectedIds.map((cid) => {
                  const target = WALKTHROUGH_STOPS.find((s) => s.id === cid);
                  if (!target) return null;
                  return (
                    <button
                      key={cid}
                      type="button"
                      onClick={() => selectStop(cid)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.07] hover:bg-zamra-gold hover:text-[#121212] border border-white/15 text-xs font-medium text-white transition-colors"
                    >
                      <span>{target.zoneLabel}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Synchronized Sculpted Couture Photo Viewport + Spatial Details */}
          <div className="lg:col-span-7 rounded-3xl bg-zamra-surface border border-zamra-border overflow-hidden shadow-card flex flex-col justify-between">
            <div className="p-3 sm:p-4 pb-0">
              {/* Active Photograph + Multi-Angle Switcher */}
              <div className="relative aspect-[16/10.5] sm:aspect-[16/9.5] rounded-tl-[16px] rounded-bl-[16px] rounded-tr-[52px] sm:rounded-tr-[84px] rounded-br-[52px] sm:rounded-br-[84px] bg-[#141413] overflow-hidden ring-1 ring-[#C9A227]/35">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${current.id}-${activePhoto.src}`}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute top-3 sm:top-4 left-3.5 sm:left-4 right-14 sm:right-20 flex items-center justify-start gap-2">
                  <span className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-xs font-semibold text-zamra-gold-light">
                    {current.zoneLabel}
                  </span>
                  <span className="font-num px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-[11px] sm:text-xs font-semibold text-white truncate max-w-full">
                    {current.capacityBadge}
                  </span>
                </div>

                {/* Camera Angle Pills — Contained Single Row on 360px Mobile! */}
                {current.photos.length > 1 ? (
                  <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar">
                    {current.photos.map((ph, idx) => {
                      const active = idx === photoIdx;
                      return (
                        <button
                          key={ph.label}
                          type="button"
                          onClick={() => setPhotoIdx(idx)}
                          className={`shrink-0 px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold backdrop-blur-md border transition-colors ${
                            active
                              ? "bg-zamra-gold border-zamra-gold text-[#121212]"
                              : "bg-black/65 border-white/20 text-white hover:bg-black/80"
                          }`}
                        >
                          <span className="sm:hidden">
                            {ph.shortLabel || ph.label}
                          </span>
                          <span className="hidden sm:inline">{ph.label}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>

              {/* Space Description & Highlights */}
              <div className="p-5 sm:p-8 space-y-4 sm:space-y-5">
                <div className="space-y-1.5">
                  <h3 className="font-display text-2xl sm:text-4xl font-medium text-zamra-text leading-tight">
                    {current.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-zamra-gold-deep">
                    {current.tagline}
                  </p>
                  <p className="text-xs sm:text-[15px] text-zamra-muted leading-relaxed pt-1 line-clamp-2 md:line-clamp-none">
                    {current.description}
                  </p>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs sm:text-[13px] text-zamra-text">
                  {current.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-xl bg-zamra-subtle border border-zamra-border p-3 flex items-start gap-2"
                    >
                      <span className="w-4 h-4 rounded-full bg-zamra-gold/20 text-zamra-gold-deep inline-flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span className="leading-snug">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="px-5 sm:px-8 py-4 bg-zamra-subtle/70 border-t border-zamra-border flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3">
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 w-full sm:w-auto">
                <Link
                  href={`/contact?service=site-visit&space=${current.enquirySpaceParam}#enquiry-form`}
                  className="zamra-enquire-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 sm:px-6 rounded-[4px] text-[#11100E] text-xs font-bold uppercase tracking-[0.13em] sm:tracking-[0.14em]"
                >
                  <span className="relative z-10">Book a Tour of This Space</span>
                  <ArrowUpRight className="w-4 h-4 relative z-10" />
                </Link>
                <Link
                  href={`/contact?service=venue-and-events&space=${current.enquirySpaceParam}#enquiry-form`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-[4px] bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-zamra-text text-xs font-semibold uppercase tracking-[0.13em] transition-colors"
                >
                  <span>Check Dates</span>
                </Link>
              </div>

              <button
                type="button"
                onClick={() => stepWalkthrough(1)}
                className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-xs font-semibold text-zamra-gold-deep hover:underline pt-1 sm:pt-0"
              >
                <span>Continue Walkthrough</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
