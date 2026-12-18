"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Building2,
  Bus,
  Map as MapIcon,
  MapPin,
  Navigation,
  Plane,
  Route,
  TrainFront
} from "lucide-react";
import { ZAMRA_BRAND } from "@/data/zamra-data";

type LandmarkCategory = "metro" | "bus" | "highway" | "landmark";

interface ConnectivityStop {
  id: string;
  category: LandmarkCategory;
  name: string;
  shortLabel: string;
  distance: string;
  driveTime: string;
  detail: string;
  originQuery: string;
  /** SVG schematic coordinates (viewBox 0 0 680 430) */
  x: number;
  y: number;
  labelPos?: "top" | "bottom" | "left" | "right";
}

const ZAMRA_NODE = { x: 405, y: 215 };

const CONNECTIVITY_STOPS: ConnectivityStop[] = [
  {
    id: "kalamassery-metro",
    category: "metro",
    name: "Kalamassery Metro Station",
    shortLabel: "Kalamassery Metro",
    distance: "3.6 km",
    driveTime: "10 mins",
    detail: "Kochi Metro Blue Line station on NH 544 with feeder autos & buses.",
    originQuery: "Kalamassery Metro Station, Kochi, Kerala",
    x: 158,
    y: 138,
    labelPos: "right"
  },
  {
    id: "cusat-metro",
    category: "metro",
    name: "Cochin University (CUSAT) Metro",
    shortLabel: "CUSAT Metro",
    distance: "3.8 km",
    driveTime: "11 mins",
    detail: "Direct Metro rail link from Ernakulam South, MG Road & Edappally.",
    originQuery: "Cochin University Metro Station, Kochi, Kerala",
    x: 146,
    y: 256,
    labelPos: "right"
  },
  {
    id: "med-college-bus",
    category: "bus",
    name: "Govt. Medical College Bus Stand",
    shortLabel: "Medical College Bus",
    distance: "700 m",
    driveTime: "2 mins",
    detail: "Closest city & KSRTC bus stop right beside the campus approach road.",
    originQuery: "Government Medical College Ernakulam, Kalamassery",
    x: 342,
    y: 145,
    labelPos: "top"
  },
  {
    id: "hmt-bus-junction",
    category: "bus",
    name: "HMT Junction & Bus Stop",
    shortLabel: "HMT Bus Junction",
    distance: "2.1 km",
    driveTime: "6 mins",
    detail: "Major bus junction linking Kalamassery, NAD Road & Seaport–Airport Rd.",
    originQuery: "HMT Junction, Kalamassery, Kochi",
    x: 278,
    y: 235,
    labelPos: "bottom"
  },
  {
    id: "seaport-airport-rd",
    category: "highway",
    name: "Seaport–Airport Road",
    shortLabel: "Seaport–Airport Rd",
    distance: "1.8 km",
    driveTime: "5 mins",
    detail: "Fast eastern arterial corridor connecting Kakkanad InfoPark & Aluva.",
    originQuery: "Seaport Airport Road, Kalamassery, Kochi",
    x: 515,
    y: 278,
    labelPos: "bottom"
  },
  {
    id: "nh-544",
    category: "highway",
    name: "NH 544 (Salem–Kochi Highway)",
    shortLabel: "NH 544 Highway",
    distance: "3.5 km",
    driveTime: "10 mins",
    detail: "Primary 4-lane National Highway connecting Thrissur, Aluva & Edappally.",
    originQuery: "Premier Junction NH 544, Kalamassery, Kochi",
    x: 152,
    y: 196,
    labelPos: "left"
  },
  {
    id: "medical-college",
    category: "landmark",
    name: "Govt. Medical College, Ernakulam",
    shortLabel: "Govt. Medical College",
    distance: "650 m",
    driveTime: "2 mins",
    detail: "Well-known primary landmark directly adjacent to HMT Colony & GS Park.",
    originQuery: "Government Medical College, HMT Colony, Kalamassery",
    x: 422,
    y: 132,
    labelPos: "top"
  },
  {
    id: "kinfra-nuals",
    category: "landmark",
    name: "KINFRA Hi-Tech Park & NUALS",
    shortLabel: "KINFRA & NUALS",
    distance: "900 m",
    driveTime: "3 mins",
    detail: "Adjacent institutional & business campus zone inside Kinfra Park.",
    originQuery: "NUALS Kalamassery, Kochi, Kerala",
    x: 526,
    y: 178,
    labelPos: "right"
  },
  {
    id: "lulu-edappally",
    category: "landmark",
    name: "Edappally Junction & Lulu Mall (NH 66)",
    shortLabel: "Edappally / NH 66",
    distance: "6.5 km",
    driveTime: "16 mins",
    detail: "NH 66 & NH 544 interchange and Kochi’s primary shopping hub.",
    originQuery: "Lulu International Shopping Mall, Edappally, Kochi",
    x: 136,
    y: 365,
    labelPos: "right"
  },
  {
    id: "aluva-rail",
    category: "metro",
    name: "Aluva Railway Station",
    shortLabel: "Aluva Railway Stn",
    distance: "11 km",
    driveTime: "22 mins",
    detail: "Major intercity express railhead north of Kalamassery via NH 544.",
    originQuery: "Aluva Railway Station, Aluva, Kerala",
    x: 205,
    y: 66,
    labelPos: "right"
  },
  {
    id: "cok-airport",
    category: "landmark",
    name: "Cochin International Airport (COK)",
    shortLabel: "Cochin Airport (COK)",
    distance: "21 km",
    driveTime: "32 mins",
    detail: "Smooth northern highway approach without entering city-centre traffic.",
    originQuery: "Cochin International Airport, Nedumbassery, Kerala",
    x: 472,
    y: 56,
    labelPos: "left"
  }
];

const CATEGORY_META: Record<
  LandmarkCategory,
  {
    label: string;
    badgeBg: string;
    dotFill: string;
    icon: typeof TrainFront;
  }
> = {
  metro: {
    label: "Metro & Rail",
    badgeBg: "bg-sky-500/15 text-sky-300 border-sky-400/30",
    dotFill: "#38BDF8",
    icon: TrainFront
  },
  bus: {
    label: "Bus Stands",
    badgeBg: "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
    dotFill: "#34D399",
    icon: Bus
  },
  highway: {
    label: "National Highways",
    badgeBg: "bg-amber-500/15 text-amber-300 border-amber-400/30",
    dotFill: "#FBBF24",
    icon: Route
  },
  landmark: {
    label: "Landmarks & Airport",
    badgeBg: "bg-purple-500/15 text-purple-200 border-purple-400/30",
    dotFill: "#C084FC",
    icon: Building2
  }
};

function buildRouteFromOriginUrl(originQuery: string): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    originQuery
  )}&destination=${ZAMRA_BRAND.location.lat},${
    ZAMRA_BRAND.location.lng
  }&destination_place_id=ChIJ-QhHrU8NCDsRjdE_siPWUpg`;
}

export function CampusConnectivityMap({
  heading = "Connected to Kochi Metro, bus stands, highways & landmarks",
  eyebrow = "Location & Transit Guide"
}: {
  heading?: string;
  eyebrow?: string;
}) {
  const [mapMode, setMapMode] = useState<"schematic" | "google">("schematic");
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | LandmarkCategory
  >("all");
  const [selectedId, setSelectedId] = useState<string>("kalamassery-metro");

  const visibleStops =
    categoryFilter === "all"
      ? CONNECTIVITY_STOPS
      : CONNECTIVITY_STOPS.filter((s) => s.category === categoryFilter);

  const activeStop =
    CONNECTIVITY_STOPS.find((s) => s.id === selectedId) ??
    CONNECTIVITY_STOPS[0];

  return (
    <div className="space-y-8">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
            <span className="zamra-eyebrow text-zamra-gold-deep">
              {eyebrow}
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.06] tracking-[-0.02em] text-zamra-text">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-zamra-muted leading-relaxed">
            {ZAMRA_BRAND.location.line1}, {ZAMRA_BRAND.location.line2},
            Kalamassery &mdash; click any Metro station, bus stand, highway, or
            landmark below to check travel time and open turn-by-turn
            directions.
          </p>
        </div>

        {/* View Mode Toggle: Transit & Landmarks Schematic vs Live Google Map */}
        <div
          role="tablist"
          aria-label="Map view mode"
          className="inline-flex items-center p-1 rounded-[4px] bg-zamra-surface border border-zamra-border shadow-sm self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mapMode === "schematic"}
            onClick={() => setMapMode("schematic")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-[4px] text-xs font-semibold uppercase tracking-[0.1em] transition-all ${
              mapMode === "schematic"
                ? "bg-[#11100E] text-zamra-gold-light shadow-sm"
                : "text-zamra-muted hover:text-zamra-text"
            }`}
          >
            <Route className="w-3.5 h-3.5" />
            <span>Transit &amp; Landmarks</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mapMode === "google"}
            onClick={() => setMapMode("google")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-[4px] text-xs font-semibold uppercase tracking-[0.1em] transition-all ${
              mapMode === "google"
                ? "bg-[#11100E] text-zamra-gold-light shadow-sm"
                : "text-zamra-muted hover:text-zamra-text"
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>Live Google Map</span>
          </button>
        </div>
      </div>

      {/* Main 12-Col Interactive Map + Landmark Directory */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 Cols: Visual Schematic Transit Map OR Live Google Map */}
        <div className="lg:col-span-7 rounded-[8px] bg-[#11100E] text-white border border-zamra-border overflow-hidden shadow-card flex flex-col justify-between">
          {mapMode === "schematic" ? (
            <>
              {/* Legend Bar */}
              <div className="px-5 py-3.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 bg-white/[0.02]">
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-white/75">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-zamra-gold-light">
                    <span className="w-2.5 h-2.5 rounded-full bg-zamra-gold ring-2 ring-zamra-gold/40" />
                    Zamra Campus
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-sky-400" />
                    Metro / Rail
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Bus Stands
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    NH 544 &amp; Highways
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-purple-400" />
                    Landmarks
                  </span>
                </div>
                <span className="text-[11px] text-white/45 hidden sm:inline">
                  Click any pin to highlight route
                </span>
              </div>

              {/* Interactive SVG Corridor Schematic */}
              <div className="relative w-full aspect-[16/10.5] bg-[#141413] px-2 py-2">
                <svg
                  viewBox="0 0 680 430"
                  className="w-full h-full select-none"
                  role="img"
                  aria-label="Schematic transit map showing Zamra International in Kalamassery relative to Kalamassery Metro Station, Medical College Bus Stand, NH 544, Seaport-Airport Road, and Cochin Airport"
                >
                  <defs>
                    <radialGradient id="zamraPinGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#C9A227" stopOpacity="0.38" />
                      <stop offset="100%" stopColor="#C9A227" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Subtle Topographic Grid */}
                  <g stroke="rgba(255,255,255,0.035)" strokeWidth="1">
                    <line x1="0" y1="90" x2="680" y2="90" />
                    <line x1="0" y1="180" x2="680" y2="180" />
                    <line x1="0" y1="270" x2="680" y2="270" />
                    <line x1="0" y1="360" x2="680" y2="360" />
                    <line x1="160" y1="0" x2="160" y2="430" />
                    <line x1="340" y1="0" x2="340" y2="430" />
                    <line x1="520" y1="0" x2="520" y2="430" />
                  </g>

                  {/* Distance Concentric Rings around Zamra */}
                  <circle
                    cx={ZAMRA_NODE.x}
                    cy={ZAMRA_NODE.y}
                    r="85"
                    fill="none"
                    stroke="rgba(201,162,39,0.12)"
                    strokeDasharray="3 5"
                  />
                  <circle
                    cx={ZAMRA_NODE.x}
                    cy={ZAMRA_NODE.y}
                    r="175"
                    fill="none"
                    stroke="rgba(201,162,39,0.08)"
                    strokeDasharray="3 6"
                  />

                  {/* Corridor 1: NH 544 National Highway (Aluva -> Kalamassery -> Edappally / NH 66) */}
                  <path
                    d="M 215 24 Q 160 140 152 205 T 132 406"
                    fill="none"
                    stroke="rgba(251, 191, 36, 0.34)"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <text
                    x="86"
                    y="314"
                    fill="rgba(251,191,36,0.75)"
                    fontSize="9.5"
                    fontWeight="600"
                    letterSpacing="0.08em"
                  >
                    NH 544 HIGHWAY
                  </text>

                  {/* Corridor 2: Kochi Metro Blue Line along NH 544 */}
                  <path
                    d="M 225 24 Q 170 140 162 205 T 142 406"
                    fill="none"
                    stroke="rgba(56, 189, 248, 0.55)"
                    strokeWidth="2.5"
                    strokeDasharray="6 5"
                  />

                  {/* Corridor 3: Seaport-Airport Road (Eastern Arterial Highway) */}
                  <path
                    d="M 480 26 Q 535 160 520 272 T 465 408"
                    fill="none"
                    stroke="rgba(251, 191, 36, 0.28)"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                  <text
                    x="530"
                    y="335"
                    fill="rgba(251,191,36,0.72)"
                    fontSize="9.5"
                    fontWeight="600"
                    letterSpacing="0.06em"
                  >
                    SEAPORT–AIRPORT RD
                  </text>

                  {/* Corridor 4: HMT – Medical College – Kinfra Connector Road */}
                  <path
                    d="M 152 196 Q 260 240 342 165 T 526 178"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.22)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 278 235 Q 350 232 405 215 T 515 278"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.22)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Active Highlighted Route Line from Selected Stop -> Zamra */}
                  <line
                    x1={activeStop.x}
                    y1={activeStop.y}
                    x2={ZAMRA_NODE.x}
                    y2={ZAMRA_NODE.y}
                    stroke="#E5C558"
                    strokeWidth="2.5"
                    strokeDasharray="6 4"
                  />

                  {/* Directional Edge Pointers */}
                  <text x="165" y="20" fill="rgba(255,255,255,0.45)" fontSize="9.5">
                    &uarr; Towards Thrissur / Aluva
                  </text>
                  <text x="455" y="20" fill="rgba(255,255,255,0.45)" fontSize="9.5">
                    &uarr; Cochin Airport (COK)
                  </text>
                  <text x="82" y="420" fill="rgba(255,255,255,0.45)" fontSize="9.5">
                    &darr; Edappally / NH 66 / Ernakulam City
                  </text>
                  <text x="430" y="420" fill="rgba(255,255,255,0.45)" fontSize="9.5">
                    &darr; Kakkanad / InfoPark
                  </text>

                  {/* All Interactive Landmark Nodes */}
                  {CONNECTIVITY_STOPS.map((stop) => {
                    const isSelected = stop.id === activeStop.id;
                    const isDimmed =
                      categoryFilter !== "all" &&
                      stop.category !== categoryFilter &&
                      !isSelected;
                    const meta = CATEGORY_META[stop.category];

                    const textAnchor =
                      stop.labelPos === "left"
                        ? "end"
                        : stop.labelPos === "right"
                        ? "start"
                        : "middle";
                    const dx =
                      stop.labelPos === "left"
                        ? -13
                        : stop.labelPos === "right"
                        ? 13
                        : 0;
                    const dy =
                      stop.labelPos === "top"
                        ? -14
                        : stop.labelPos === "bottom"
                        ? 21
                        : 4;

                    return (
                      <g
                        key={stop.id}
                        onClick={() => setSelectedId(stop.id)}
                        style={{
                          cursor: "pointer",
                          opacity: isDimmed ? 0.3 : 1
                        }}
                      >
                        {isSelected ? (
                          <circle
                            cx={stop.x}
                            cy={stop.y}
                            r="15"
                            fill={meta.dotFill}
                            fillOpacity="0.22"
                            stroke={meta.dotFill}
                            strokeWidth="1.2"
                          />
                        ) : null}
                        <circle
                          cx={stop.x}
                          cy={stop.y}
                          r={isSelected ? "7.5" : "5.8"}
                          fill={meta.dotFill}
                          stroke="#121212"
                          strokeWidth="2"
                        />
                        <text
                          x={stop.x + dx}
                          y={stop.y + dy}
                          textAnchor={textAnchor}
                          fill={isSelected ? "#FFF3C4" : "rgba(255,255,255,0.84)"}
                          fontSize={isSelected ? "11" : "10"}
                          fontWeight={isSelected ? "700" : "500"}
                        >
                          {stop.shortLabel}
                        </text>
                      </g>
                    );
                  })}

                  {/* ZAMRA INTERNATIONAL CENTER GOLD BEACON */}
                  <g>
                    <circle
                      cx={ZAMRA_NODE.x}
                      cy={ZAMRA_NODE.y}
                      r="42"
                      fill="url(#zamraPinGlow)"
                    />
                    <circle
                      cx={ZAMRA_NODE.x}
                      cy={ZAMRA_NODE.y}
                      r="14"
                      fill="#C9A227"
                      stroke="#FFF6D6"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx={ZAMRA_NODE.x}
                      cy={ZAMRA_NODE.y}
                      r="4.5"
                      fill="#121212"
                    />
                    <rect
                      x={ZAMRA_NODE.x - 74}
                      y={ZAMRA_NODE.y + 19}
                      width="148"
                      height="24"
                      rx="12"
                      fill="#121212"
                      stroke="#C9A227"
                      strokeWidth="1.2"
                    />
                    <text
                      x={ZAMRA_NODE.x}
                      y={ZAMRA_NODE.y + 35}
                      textAnchor="middle"
                      fill="#F4E29E"
                      fontSize="10.5"
                      fontWeight="700"
                      letterSpacing="0.06em"
                    >
                      ZAMRA INTERNATIONAL
                    </text>
                  </g>
                </svg>
              </div>

              {/* Active Selected Landmark Action Strip */}
              <div className="p-4 sm:p-5 bg-white/[0.04] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${
                        CATEGORY_META[activeStop.category].badgeBg
                      }`}
                    >
                      {CATEGORY_META[activeStop.category].label}
                    </span>
                    <span className="font-num text-xs font-bold text-zamra-gold-light">
                      {activeStop.distance} &bull; ~{activeStop.driveTime}
                    </span>
                  </div>
                  <div className="text-base font-semibold text-white">
                    {activeStop.name} &rarr; Zamra International
                  </div>
                  <p className="text-xs text-white/65">{activeStop.detail}</p>
                </div>

                <a
                  href={buildRouteFromOriginUrl(activeStop.originQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-2 min-h-[42px] px-5 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-hover text-[#11100E] text-xs font-bold uppercase tracking-[0.12em] transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Route on Google Maps</span>
                </a>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col min-h-[420px]">
              <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-white/80">
                  <MapPin className="w-4 h-4 text-zamra-gold-light shrink-0" />
                  <span>
                    {ZAMRA_BRAND.location.line1}, {ZAMRA_BRAND.location.line2}
                  </span>
                </div>
                <a
                  href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-zamra-gold-light hover:underline shrink-0"
                >
                  <span>Open Full Map</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="flex-1 min-h-[380px] w-full">
                <iframe
                  title="Google Map of Zamra International Convention & Exhibition Centre in Kalamassery, Kochi"
                  src={ZAMRA_BRAND.location.mapsEmbedUrl}
                  className="w-full h-full min-h-[380px] block border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          )}
        </div>

        {/* Right 5 Cols: Interactive Filterable Transit & Landmark Cards */}
        <div className="lg:col-span-5 rounded-[8px] bg-zamra-surface border border-zamra-border p-5 sm:p-6 shadow-card flex flex-col justify-between gap-4">
          <div className="space-y-4">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "metro", label: "Metro & Rail" },
                  { id: "bus", label: "Bus Stands" },
                  { id: "highway", label: "Highways" },
                  { id: "landmark", label: "Landmarks & Airport" }
                ] as const
              ).map((tab) => {
                const active = categoryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategoryFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-[4px] text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                      active
                        ? "bg-[#11100E] text-zamra-gold-light"
                        : "bg-zamra-subtle text-zamra-muted hover:text-zamra-text border border-zamra-border"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Scrollable Stops Directory */}
            <div className="space-y-2 max-h-[410px] overflow-y-auto pr-1">
              {visibleStops.map((stop) => {
                const isSelected = stop.id === activeStop.id;
                const IconComp =
                  stop.id === "cok-airport"
                    ? Plane
                    : CATEGORY_META[stop.category].icon;
                return (
                  <div
                    key={stop.id}
                    onClick={() => {
                      setSelectedId(stop.id);
                      if (mapMode !== "schematic") setMapMode("schematic");
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(stop.id);
                      }
                    }}
                    className={`rounded-[6px] border p-3.5 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? "bg-zamra-gold/15 border-zamra-gold ring-1 ring-zamra-gold/60"
                        : "bg-zamra-bg/70 hover:bg-zamra-subtle border-zamra-border"
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className={`w-9 h-9 rounded-[4px] flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected
                            ? "bg-zamra-gold text-[#11100E]"
                            : "bg-zamra-surface border border-zamra-border text-zamra-gold-deep"
                        }`}
                      >
                        <IconComp className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-zamra-text leading-snug">
                          {stop.name}
                        </div>
                        <div className="font-num text-xs font-semibold text-zamra-gold-deep mt-0.5">
                          {stop.distance} &bull; ~{stop.driveTime} drive
                        </div>
                      </div>
                    </div>

                    <a
                      href={buildRouteFromOriginUrl(stop.originQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Directions from ${stop.name} to Zamra International`}
                      title="Open route in Google Maps"
                      className="shrink-0 w-8 h-8 rounded-[4px] bg-zamra-surface border border-zamra-border hover:border-zamra-gold hover:bg-zamra-gold hover:text-[#11100E] text-zamra-text inline-flex items-center justify-center transition-colors"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Direct Campus Directions Footer */}
          <div className="pt-3 border-t border-zamra-border flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-zamra-muted">
              500+ cars &amp; coach parking on campus
            </span>
            <a
              href={ZAMRA_BRAND.location.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zamra-gold-deep hover:underline"
            >
              <span>Direct GPS Navigation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
