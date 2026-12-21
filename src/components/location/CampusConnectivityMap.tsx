"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Bus,
  Car,
  CheckCircle2,
  Compass,
  MapPin,
  Navigation,
  Plane,
  Route,
  TrainFront
} from "lucide-react";
import { ZAMRA_BRAND } from "@/data/zamra-data";

type RouteCorridorId = "edappally" | "metro-nh544" | "kakkanad" | "airport-aluva";
type LandmarkCategory = "landmark" | "metro" | "highway";

interface RouteMilestone {
  step: string;
  title: string;
  sub: string;
  legAfter?: string;
  isDestination?: boolean;
}

interface CommonRouteGuide {
  id: RouteCorridorId;
  tabLabel: string;
  badgeTime: string;
  badgeDistance: string;
  modeNote: string;
  driverTip: string;
  originQuery: string;
  icon: typeof Car;
  milestones: readonly [
    RouteMilestone,
    RouteMilestone,
    RouteMilestone,
    RouteMilestone
  ];
}

interface ValidatedStop {
  id: string;
  category: LandmarkCategory;
  name: string;
  distance: string;
  driveTime: string;
  roadVia: string;
  originQuery: string;
  icon: typeof Building2;
}

/**
 * 4 Simple Everyday Route Guides — Written & Illustrated for Any Common Visitor or Driver
 * All distances validated against actual Kochi road routing to Zamra (10.0587644, 76.3594262).
 */
const COMMON_ROUTE_GUIDES: readonly CommonRouteGuide[] = [
  {
    id: "metro-nh544",
    tabLabel: "Kalamassery Metro / NH 544",
    badgeTime: "~13 mins",
    badgeDistance: "5.7 km",
    modeNote: "Closest Kochi Metro Blue Line station + short auto / cab ride",
    driverTip:
      "From Kalamassery Metro or Premier/HMT Junction on NH 544, take HMT Road past Govt. Medical College main gate (1.3 km straight) into GS Park, Kinfra.",
    originQuery: "Kalamassery Metro Station, Kochi, Kerala",
    icon: TrainFront,
    milestones: [
      {
        step: "01 • Start",
        title: "Kalamassery Metro (NH 544)",
        sub: "Exit station / NH 544 highway",
        legAfter: "0.3 km"
      },
      {
        step: "02 • Main Turn",
        title: "Turn onto HMT Road",
        sub: "At HMT Junction towards Medical College",
        legAfter: "4.1 km"
      },
      {
        step: "03 • Landmark",
        title: "Govt. Medical College Gate",
        sub: "Pass Medical College & KINFRA Park",
        legAfter: "1.3 km"
      },
      {
        step: "04 • Arrive",
        title: "Zamra International",
        sub: "GS Park, Kinfra • 500+ Car Parking",
        isDestination: true
      }
    ]
  },
  {
    id: "edappally",
    tabLabel: "Edappally / Ernakulam",
    badgeTime: "~20 mins",
    badgeDistance: "9.2 km",
    modeNote: "Smooth 4-lane NH 544 drive from Lulu Mall / Edappally Junction",
    driverTip:
      "Drive north from Edappally / Lulu Mall along NH 544 to HMT Junction, turn right onto HMT Road, pass Govt. Medical College, and enter GS Park, Kinfra.",
    originQuery: "Lulu International Shopping Mall, Edappally, Kochi",
    icon: Car,
    milestones: [
      {
        step: "01 • Start",
        title: "Edappally / Lulu Mall",
        sub: "Take NH 544 towards Aluva",
        legAfter: "3.8 km on NH 544"
      },
      {
        step: "02 • Main Turn",
        title: "Right at HMT Junction",
        sub: "Enter HMT – Medical College Road",
        legAfter: "4.1 km"
      },
      {
        step: "03 • Landmark",
        title: "Govt. Medical College",
        sub: "Continue straight past main gate",
        legAfter: "1.3 km"
      },
      {
        step: "04 • Arrive",
        title: "Zamra International",
        sub: "GS Park, Kinfra • Covered Drop-Off",
        isDestination: true
      }
    ]
  },
  {
    id: "kakkanad",
    tabLabel: "Kakkanad & InfoPark",
    badgeTime: "~18 mins",
    badgeDistance: "8.1 km",
    modeNote: "Fast eastern approach without entering Edappally or city traffic",
    driverTip:
      "Drive straight north on Seaport–Airport Road past Vallathol Junction to the Medical College / HMT Road junction, then drive 1.8 km past Medical College to GS Park.",
    originQuery: "InfoPark Kakkanad, Kochi, Kerala",
    icon: Route,
    milestones: [
      {
        step: "01 • Start",
        title: "Kakkanad / InfoPark",
        sub: "Take Seaport–Airport Road north",
        legAfter: "6.3 km straight"
      },
      {
        step: "02 • Main Turn",
        title: "HMT / Medical College Rd",
        sub: "Turn towards Govt. Medical College",
        legAfter: "0.5 km"
      },
      {
        step: "03 • Landmark",
        title: "Govt. Medical College & NUALS",
        sub: "Continue straight along HMT Road",
        legAfter: "1.3 km"
      },
      {
        step: "04 • Arrive",
        title: "Zamra International",
        sub: "GS Park, Kinfra • 500+ Car Parking",
        isDestination: true
      }
    ]
  },
  {
    id: "airport-aluva",
    tabLabel: "Aluva Rail & Airport",
    badgeTime: "~17–32 mins",
    badgeDistance: "7.2 / 19 km",
    modeNote: "7.2 km from Aluva Railway Stn • 19 km from Cochin Airport (COK)",
    driverTip:
      "Guests arriving from Thrissur, Cochin Airport (COK), or Aluva Railway Station can reach Kalamassery directly from the north without entering Ernakulam city traffic.",
    originQuery: "Cochin International Airport, Nedumbassery, Kerala",
    icon: Plane,
    milestones: [
      {
        step: "01 • Start",
        title: "Cochin Airport / Aluva",
        sub: "19 km (COK) or 7.2 km (Aluva Rail)",
        legAfter: "South via NH 544 / Aluva Rd"
      },
      {
        step: "02 • Corridor",
        title: "North Kalamassery / HMT Rd",
        sub: "Approach via HMT / NAD corridor",
        legAfter: "Direct campus road"
      },
      {
        step: "03 • Landmark",
        title: "Near Govt. Medical College",
        sub: "Adjacent to KINFRA & GS Park",
        legAfter: "1.3 km"
      },
      {
        step: "04 • Arrive",
        title: "Zamra International",
        sub: "GS Park, Kinfra • Coach & Car Bays",
        isDestination: true
      }
    ]
  }
] as const;

/**
 * 100% Real-Road Validated Distances to Zamra International (10.0587644, 76.3594262)
 * Verified via turn-by-turn road routing along HMT Road, Seaport-Airport Road, and NH 544.
 */
const VALIDATED_STOPS: readonly ValidatedStop[] = [
  {
    id: "medical-college",
    category: "landmark",
    name: "Govt. Medical College & Bus Stop",
    distance: "1.3 km",
    driveTime: "3–4 mins",
    roadVia: "Closest major landmark & bus stop straight on HMT Road",
    originQuery: "Government Medical College Ernakulam, Kalamassery",
    icon: Building2
  },
  {
    id: "kinfra-nuals",
    category: "landmark",
    name: "NUALS & KINFRA Hi-Tech Park",
    distance: "1.6 km",
    driveTime: "4 mins",
    roadVia: "Via Kinfra Hi-Tech Park Road & HMT Road",
    originQuery: "NUALS Kalamassery, Kochi, Kerala",
    icon: Compass
  },
  {
    id: "seaport-airport-rd",
    category: "highway",
    name: "Seaport–Airport Rd (Medical College Jn)",
    distance: "1.8 km",
    driveTime: "5 mins",
    roadVia: "Direct link to HMT / Medical College Road",
    originQuery: "Seaport Airport Road, Kalamassery, Kochi",
    icon: Route
  },
  {
    id: "hmt-junction",
    category: "highway",
    name: "HMT Junction & Bus Stand (NH 544)",
    distance: "5.4 km",
    driveTime: "12 mins",
    roadVia: "Main NH 544 turn-off onto HMT Road",
    originQuery: "HMT Junction, Kalamassery, Kochi",
    icon: Bus
  },
  {
    id: "kalamassery-metro",
    category: "metro",
    name: "Kalamassery Metro Station",
    distance: "5.7 km",
    driveTime: "13 mins",
    roadVia: "Closest Kochi Metro Blue Line stop + auto / cab via HMT Rd",
    originQuery: "Kalamassery Metro Station, Kochi, Kerala",
    icon: TrainFront
  },
  {
    id: "cusat-metro",
    category: "metro",
    name: "Cochin University (CUSAT) Metro",
    distance: "6.5 km",
    driveTime: "15 mins",
    roadVia: "Kochi Metro Blue Line on NH 544 via HMT Road",
    originQuery: "Cochin University Metro Station, Kochi, Kerala",
    icon: TrainFront
  },
  {
    id: "aluva-rail",
    category: "metro",
    name: "Aluva Railway Station",
    distance: "7.2 km",
    driveTime: "17 mins",
    roadVia: "Nearest major express railway station north of Kalamassery",
    originQuery: "Aluva Railway Station, Aluva, Kerala",
    icon: TrainFront
  },
  {
    id: "kakkanad-infopark",
    category: "landmark",
    name: "Kakkanad & InfoPark",
    distance: "8.1 km",
    driveTime: "18 mins",
    roadVia: "Straight north via Seaport–Airport Road",
    originQuery: "InfoPark Kakkanad, Kochi, Kerala",
    icon: Building2
  },
  {
    id: "lulu-edappally",
    category: "highway",
    name: "Edappally Junction & Lulu Mall (NH 66)",
    distance: "9.2 km",
    driveTime: "20 mins",
    roadVia: "Via NH 544 north & HMT – Medical College Road",
    originQuery: "Lulu International Shopping Mall, Edappally, Kochi",
    icon: Car
  },
  {
    id: "cok-airport",
    category: "highway",
    name: "Cochin International Airport (COK)",
    distance: "19 km",
    driveTime: "32 mins",
    roadVia: "Smooth northern approach avoiding city-centre traffic",
    originQuery: "Cochin International Airport, Nedumbassery, Kerala",
    icon: Plane
  }
] as const;

function buildRouteFromOriginUrl(originQuery: string): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    originQuery
  )}&destination=${ZAMRA_BRAND.location.lat},${
    ZAMRA_BRAND.location.lng
  }&destination_place_id=ChIJ-QhHrU8NCDsRjdE_siPWUpg`;
}

export function CampusConnectivityMap({
  heading = "Easy directions, landmark turns & live map",
  eyebrow = "Location & Verified Road Distances"
}: {
  heading?: string;
  eyebrow?: string;
}) {
  const [activeRouteId, setActiveRouteId] =
    useState<RouteCorridorId>("metro-nh544");
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | LandmarkCategory
  >("all");

  const activeGuide =
    COMMON_ROUTE_GUIDES.find((g) => g.id === activeRouteId) ??
    COMMON_ROUTE_GUIDES[0];

  const visibleStops =
    categoryFilter === "all"
      ? VALIDATED_STOPS
      : VALIDATED_STOPS.filter((s) => s.category === categoryFilter);

  return (
    <div className="space-y-8">
      {/* Clean Section Heading */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
            <span className="zamra-eyebrow text-zamra-gold-deep">
              {eyebrow}
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-zamra-muted leading-relaxed">
            {ZAMRA_BRAND.location.line1}, {ZAMRA_BRAND.location.line2},
            Kalamassery &mdash; just{" "}
            <strong className="font-semibold text-zamra-text">
              1.3 km (3–4 mins) past Govt. Medical College
            </strong>{" "}
            on HMT Road, with paved on-site parking for 500+ cars and buses.
          </p>
        </div>

        <a
          href={ZAMRA_BRAND.location.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="zamra-enquire-btn self-start lg:self-auto inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full text-[#11100E] text-xs font-bold uppercase tracking-[0.14em] shrink-0"
        >
          <Navigation className="w-3.5 h-3.5 relative z-10" />
          <span className="relative z-10">Open GPS Navigation</span>
        </a>
      </div>

      {/* ONE UNIFIED HOSPITALITY WAYFINDING & LIVE MAP CARD */}
      <div className="rounded-3xl bg-zamra-surface border border-zamra-border shadow-card overflow-hidden">
        {/* PART 1: COMMON-MAN STEP-BY-STEP VISUAL LANDMARK JOURNEY ILLUSTRATION */}
        <div className="p-5 sm:p-8 bg-zamra-subtle/55 border-b border-zamra-border space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-zamra-gold-deep">
                Step-by-Step Visual Route Guide
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-medium text-zamra-text">
                Where are you travelling from?
              </h3>
            </div>

            {/* 4 Everyday Origin Direction Pills */}
            <div
              role="tablist"
              aria-label="Choose starting direction"
              className="flex flex-wrap gap-2"
            >
              {COMMON_ROUTE_GUIDES.map((guide) => {
                const active = guide.id === activeGuide.id;
                const IconComp = guide.icon;
                return (
                  <button
                    key={guide.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveRouteId(guide.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all ${
                      active
                        ? "bg-[#12110E] text-[#F5DC84] shadow-md ring-1 ring-[#C9A227]/60"
                        : "bg-zamra-surface text-zamra-text border border-zamra-border hover:border-zamra-gold"
                    }`}
                  >
                    <IconComp
                      className={`w-3.5 h-3.5 shrink-0 ${
                        active ? "text-[#F5DC84]" : "text-zamra-gold-deep"
                      }`}
                    />
                    <span>{guide.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clear 4-Step Highway Landmark Signboard Illustration (Zero Confusing Dark Radar!) */}
          <div className="relative">
            {/* Desktop Horizontal Road Connector Line Behind the 4 Milestone Cards */}
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute left-16 right-16 top-1/2 -translate-y-1/2 h-[3px] bg-gradient-to-r from-zamra-border via-[#C9A227] to-[#C9A227]"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 lg:gap-5 relative z-10">
              {activeGuide.milestones.map((ms, idx) => (
                <div key={ms.title} className="relative flex flex-col">
                  <div
                    className={`flex-1 rounded-2xl p-4 sm:p-5 border transition-all flex flex-col justify-between gap-2.5 ${
                      ms.isDestination
                        ? "bg-[#12110E] text-white border-[#C9A227] shadow-[0_14px_34px_-14px_rgba(17,16,14,0.45)]"
                        : "bg-zamra-surface text-zamra-text border-zamra-border shadow-sm"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10.5px] font-bold uppercase tracking-[0.14em] ${
                          ms.isDestination
                            ? "text-[#F5DC84]"
                            : "text-zamra-gold-deep"
                        }`}
                      >
                        {ms.step}
                      </span>
                      {ms.isDestination ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#C9A227]/20 border border-[#C9A227]/50 text-[10px] font-bold text-[#F5DC84]">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Destination</span>
                        </span>
                      ) : ms.legAfter ? (
                        <span className="font-num inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-zamra-subtle border border-zamra-border text-[10.5px] font-semibold text-zamra-text whitespace-nowrap shrink-0">
                          <span>{ms.legAfter}</span>
                          <ArrowRight className="w-2.5 h-2.5 text-zamra-gold-deep shrink-0" />
                        </span>
                      ) : null}
                    </div>

                    <div className="space-y-1">
                      <div
                        className={`text-sm sm:text-[15px] font-bold leading-snug ${
                          ms.isDestination ? "text-white" : "text-zamra-text"
                        }`}
                      >
                        {idx === 3 ? "★ " : ""}
                        {ms.title}
                      </div>
                      <p
                        className={`text-xs leading-relaxed ${
                          ms.isDestination
                            ? "text-white/75"
                            : "text-zamra-muted"
                        }`}
                      >
                        {ms.sub}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Plain-Language Driver / Auto Tip + Direct Turn-by-Turn Route CTA */}
          <div className="rounded-2xl bg-zamra-surface border border-zamra-border px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="w-9 h-9 rounded-full bg-zamra-gold/15 border border-zamra-gold/35 text-zamra-gold-deep inline-flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-4 h-4" />
              </span>
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-zamra-text">
                  <span>Easy Landmark Tip for Drivers &amp; Guests</span>
                  <span className="font-num px-2 py-0.5 rounded-full bg-zamra-gold/15 text-zamra-gold-deep text-[11px]">
                    {activeGuide.badgeDistance} &bull; {activeGuide.badgeTime}
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-zamra-muted leading-relaxed">
                  {activeGuide.driverTip}
                </p>
              </div>
            </div>

            <a
              href={buildRouteFromOriginUrl(activeGuide.originQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 min-h-[42px] px-5 rounded-full bg-[#12110E] hover:bg-zamra-gold text-[#F5DC84] hover:text-[#11100E] text-xs font-bold uppercase tracking-[0.12em] transition-colors"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>View Route on Map</span>
            </a>
          </div>
        </div>

        {/* PART 2: LIVE INTERACTIVE GOOGLE MAP + ROAD-VALIDATED DISTANCES SIDE BY SIDE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-zamra-border">
          {/* Left 7 Cols: Real Live Interactive Google Map (Always Visible!) */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-zamra-surface">
            <div className="px-5 sm:px-6 py-3.5 border-b border-zamra-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-zamra-text">
                <span className="w-2.5 h-2.5 rounded-full bg-zamra-gold ring-4 ring-zamra-gold/20 shrink-0" />
                <span>
                  Live Campus Map &bull; GS Park, Kinfra, Near Govt. Medical
                  College
                </span>
              </div>
              <a
                href={ZAMRA_BRAND.location.mapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-zamra-gold-deep hover:underline"
              >
                <span>Open Larger Map</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="relative flex-1 min-h-[260px] sm:min-h-[380px] lg:min-h-[480px] w-full bg-[#ECE7DD]">
              <iframe
                title="Live Google Map of Zamra International Convention & Exhibition Centre in Kalamassery, Kochi"
                src={ZAMRA_BRAND.location.mapsEmbedUrl}
                className="w-full h-full min-h-[260px] sm:min-h-[380px] lg:min-h-[480px] block border-0"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="px-5 sm:px-6 py-3.5 bg-zamra-subtle/60 border-t border-zamra-border flex flex-wrap items-center justify-between gap-2 text-xs text-zamra-muted">
              <span>
                <strong className="font-semibold text-zamra-text">
                  500+ Paved Car Parking
                </strong>{" "}
                &bull; 250 Two-Wheelers &bull; Wide Wedding Bus Turnaround
              </span>
              <span className="font-num font-medium text-zamra-gold-deep">
                PIN 683503 &bull; HMT Road
              </span>
            </div>
          </div>

          {/* Right 5 Cols: GPS Road-Validated Distances from Key Kochi Landmarks */}
          <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-4 bg-zamra-surface">
            <div className="space-y-3.5">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-zamra-gold-deep">
                  Verified Road Distances
                </div>
                <p className="text-xs text-zamra-muted">
                  Actual driving distance along HMT Road, Seaport–Airport Road
                  &amp; NH 544 (click any point for turn-by-turn GPS route).
                </p>
              </div>

              {/* Clean Filter Pills */}
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "all", label: "All Points" },
                    { id: "landmark", label: "Landmarks" },
                    { id: "metro", label: "Metro & Train" },
                    { id: "highway", label: "Highways & Airport" }
                  ] as const
                ).map((tab) => {
                  const active = categoryFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCategoryFilter(tab.id)}
                      className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                        active
                          ? "bg-[#12110E] text-[#F5DC84]"
                          : "bg-zamra-subtle text-zamra-muted hover:text-zamra-text border border-zamra-border"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Scrollable Verified Stops List */}
              <div className="space-y-2 max-h-[476px] overflow-y-auto pr-1 pb-1">
                {visibleStops.map((stop) => {
                  const IconComp = stop.icon;
                  return (
                    <a
                      key={stop.id}
                      href={buildRouteFromOriginUrl(stop.originQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-xl border border-zamra-border bg-zamra-bg/65 hover:bg-zamra-subtle hover:border-zamra-gold p-3.5 transition-all flex items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-lg bg-zamra-surface border border-zamra-border group-hover:bg-zamra-gold group-hover:border-zamra-gold group-hover:text-[#11100E] text-zamra-gold-deep flex items-center justify-center shrink-0 mt-0.5 transition-colors">
                          <IconComp className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-zamra-text leading-snug">
                            {stop.name}
                          </div>
                          <div className="font-num text-xs font-bold text-zamra-gold-deep mt-0.5">
                            {stop.distance} &bull; ~{stop.driveTime}
                          </div>
                          <div className="text-[11.5px] text-zamra-muted leading-snug mt-0.5">
                            {stop.roadVia}
                          </div>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="shrink-0 w-8 h-8 rounded-full bg-zamra-surface border border-zamra-border group-hover:border-zamra-gold group-hover:bg-zamra-gold group-hover:text-[#11100E] text-zamra-text inline-flex items-center justify-center transition-colors"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-zamra-border flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-zamra-muted">
                Need directions over WhatsApp?
              </span>
              <a
                href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1E8E4B] hover:underline"
              >
                <span>Message Bookings Desk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
