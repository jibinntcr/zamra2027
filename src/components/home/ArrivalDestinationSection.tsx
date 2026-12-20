"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Car,
  Compass,
  MapPin,
  Navigation,
  Plane,
  TrainFront
} from "lucide-react";
import { ZAMRA_BRAND } from "@/data/zamra-data";

interface ArrivalCorridor {
  id: string;
  time: string;
  distance: string;
  place: string;
  detail: string;
  routeNote: string;
  nodeX: number;
  nodeY: number;
  pathD: string;
  badgeLabel: string;
  kind: "landmark" | "metro" | "highway" | "airport";
}

const ARRIVAL_CORRIDORS: readonly ArrivalCorridor[] = [
  {
    id: "medical-college",
    time: "2 Mins",
    distance: "650 m",
    place: "Govt. Medical College",
    detail: "650 m • Primary HMT / Kinfra landmark",
    routeNote:
      "Immediate turn-in via GS Park, Kinfra—wide internal campus road for wedding coaches & VIP convoys.",
    nodeX: 74,
    nodeY: 78,
    pathD: "M 74 78 Q 180 86 306 56",
    badgeLabel: "HMT / Kinfra",
    kind: "landmark"
  },
  {
    id: "kalamassery-metro",
    time: "10 Mins",
    distance: "3.6 km",
    place: "Kalamassery Metro & NH 544",
    detail: "3.6 km • Kochi Metro Blue Line & highway",
    routeNote:
      "Direct approach from Kalamassery Metro Station and Salem–Kochi NH 544 without entering city traffic.",
    nodeX: 52,
    nodeY: 30,
    pathD: "M 52 30 Q 176 16 306 56",
    badgeLabel: "Metro & NH 544",
    kind: "metro"
  },
  {
    id: "edappally",
    time: "16 Mins",
    distance: "6.5 km",
    place: "Edappally Junction",
    detail: "6.5 km • NH 66 interchange & Lulu Mall",
    routeNote:
      "Smooth multi-lane corridor from Edappally / Lulu Mall interchange for guests arriving across Ernakulam.",
    nodeX: 158,
    nodeY: 88,
    pathD: "M 158 88 Q 236 90 306 56",
    badgeLabel: "Edappally / NH 66",
    kind: "highway"
  },
  {
    id: "cochin-airport",
    time: "~30 Mins",
    distance: "21 km",
    place: "Cochin International Airport",
    detail: "21 km • Smooth northern highway approach",
    routeNote:
      "Fast northern NH 544 approach from Cochin International Airport (COK) for out-of-town delegates & families.",
    nodeX: 174,
    nodeY: 20,
    pathD: "M 174 20 Q 246 20 306 56",
    badgeLabel: "COK Airport",
    kind: "airport"
  }
] as const;

const TWILIGHT_MOTES = [
  { left: "14%", top: "24%", size: 3, delay: "0s", dur: "4.6s" },
  { left: "26%", top: "18%", size: 2.5, delay: "1.1s", dur: "5.2s" },
  { left: "39%", top: "32%", size: 3.5, delay: "0.5s", dur: "4.2s" },
  { left: "51%", top: "22%", size: 3, delay: "1.9s", dur: "5.0s" },
  { left: "63%", top: "28%", size: 2.5, delay: "0.8s", dur: "4.8s" },
  { left: "76%", top: "20%", size: 3, delay: "1.5s", dur: "5.4s" },
  { left: "84%", top: "35%", size: 2.5, delay: "2.2s", dur: "4.5s" },
  { left: "47%", top: "48%", size: 4, delay: "0.3s", dur: "3.9s" }
] as const;

function CorridorIcon({ kind }: { kind: ArrivalCorridor["kind"] }) {
  switch (kind) {
    case "metro":
      return <TrainFront className="w-3.5 h-3.5" />;
    case "airport":
      return <Plane className="w-3.5 h-3.5" />;
    case "highway":
      return <Car className="w-3.5 h-3.5" />;
    default:
      return <Compass className="w-3.5 h-3.5" />;
  }
}

export function ArrivalDestinationSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const [activeIdx, setActiveIdx] = useState<number>(1); // Default highlight: Kalamassery Metro & NH 544
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [inView, setInView] = useState<boolean>(false);

  // Viewport observer so off-screen animations consume zero CPU/battery and zero load-time budget
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Gentle auto-cycle across the 4 Kochi arrival corridors only while visible & untouched
  useEffect(() => {
    if (!inView || isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ARRIVAL_CORRIDORS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [inView, isPaused, prefersReducedMotion]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  function handleStagePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1..1
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    const pctX = ((e.clientX - rect.left) / rect.width) * 100;
    const pctY = ((e.clientY - rect.top) / rect.height) * 100;

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!stageRef.current) return;
      stageRef.current.style.setProperty("--px", `${(-nx * 10).toFixed(2)}px`);
      stageRef.current.style.setProperty("--py", `${(-ny * 7).toFixed(2)}px`);
      stageRef.current.style.setProperty("--gx", `${pctX.toFixed(1)}%`);
      stageRef.current.style.setProperty("--gy", `${pctY.toFixed(1)}%`);
    });
  }

  function handleStagePointerLeave() {
    if (!stageRef.current) return;
    stageRef.current.style.setProperty("--px", "0px");
    stageRef.current.style.setProperty("--py", "0px");
    stageRef.current.style.setProperty("--gx", "50%");
    stageRef.current.style.setProperty("--gy", "48%");
  }

  function handleSheetPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !sheetRef.current) return;
    const rect = sheetRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    sheetRef.current.style.setProperty("--sx", `${x.toFixed(0)}px`);
    sheetRef.current.style.setProperty("--sy", `${y.toFixed(0)}px`);
  }

  const activeCorridor = ARRIVAL_CORRIDORS[activeIdx] ?? ARRIVAL_CORRIDORS[1];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="zamra-location-editorial-heading"
      className="py-24 lg:py-32 bg-zamra-bg relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Asymmetric Panoramic Couture Twilight Arch with Cursor-Reactive Canopy Glow */}
        <div className="relative pr-3 pb-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 right-0 bottom-0 zamra-panoramic-arch border border-[#C9A227]/45"
          />

          <div
            ref={stageRef}
            onPointerMove={handleStagePointerMove}
            onPointerLeave={handleStagePointerLeave}
            style={
              {
                "--px": "0px",
                "--py": "0px",
                "--gx": "50%",
                "--gy": "48%"
              } as React.CSSProperties
            }
            className="group relative aspect-[21/9.2] w-full zamra-panoramic-arch overflow-hidden bg-[#11100E] shadow-[0_30px_76px_-18px_rgba(17,16,14,0.32)]"
          >
            {/* GPU-Composited 3D Depth Parallax Photo Layer (Zero Extra Asset Download) */}
            <div
              className="absolute inset-0 will-change-transform transition-transform duration-500 ease-out"
              style={{
                transform:
                  "scale(1.045) translate3d(var(--px, 0px), var(--py, 0px), 0)"
              }}
            >
              <Image
                src="/img/celebrations/twilight-porte-cochere.webp"
                alt="Zamra International twilight porte-cochère entrance canopy and arrival forecourt in Kalamassery, Kochi"
                fill
                quality={95}
                loading="lazy"
                sizes="(max-width: 1280px) 96vw, 1240px"
                className="object-cover object-center"
              />
            </div>

            {/* Warm Architectural Chandelier & Porte-Cochère Illumination Aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-500"
              style={{
                background:
                  "radial-gradient(540px circle at var(--gx, 50%) var(--gy, 48%), rgba(245, 214, 122, 0.22), rgba(201, 162, 39, 0.06) 44%, transparent 72%)"
              }}
            />

            {/* Subtle Twilight Vignette for Architectural Depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0C0A]/70 via-transparent to-[#0D0C0A]/25"
            />

            {/* Pure CSS GPU Twilight Glints (Only Animate While Section Is In View) */}
            {inView && !prefersReducedMotion ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                {TWILIGHT_MOTES.map((mote, i) => (
                  <span
                    key={i}
                    style={{
                      left: mote.left,
                      top: mote.top,
                      width: `${mote.size}px`,
                      height: `${mote.size}px`,
                      animationDelay: mote.delay,
                      animationDuration: mote.dur
                    }}
                    className="absolute rounded-full bg-[#F7E39C] shadow-[0_0_10px_2px_rgba(245,220,132,0.75)] animate-pulse"
                  />
                ))}
              </div>
            ) : null}

            {/* Top-Left Architectural Parking & Forecourt Pill (Inset cleanly inside 136px top-left curve) */}
            <div className="absolute top-7 left-16 hidden lg:inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/90">
              <Car className="w-3.5 h-3.5 text-[#F5DC84]" />
              <span>500+ On-Site Parking &bull; Covered Drop-Off</span>
            </div>

            {/* Top-Right Live Campus Beacon Pill */}
            <div className="absolute top-7 right-8 flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-[#E5C558]/45 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5DC84]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F5DC84] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E5C558]" />
              </span>
              <MapPin className="w-3.5 h-3.5" />
              <span>GS Park, Kinfra &bull; Kalamassery, Kochi</span>
            </div>
          </div>
        </div>

        {/* Crisp Opaque Warm-Alabaster Architectural Sheet (Fixes Overlap Transparency & Adds Interactive Kochi Transit Radar) */}
        <div
          ref={sheetRef}
          onPointerMove={handleSheetPointerMove}
          style={
            {
              "--sx": "50%",
              "--sy": "0%"
            } as React.CSSProperties
          }
          className="relative z-10 -mt-14 lg:-mt-20 mx-4 lg:mx-10 rounded-tl-[52px] rounded-br-[52px] rounded-tr-[18px] rounded-bl-[18px] bg-zamra-surface border border-[#C9A227]/40 p-8 lg:p-12 shadow-[0_32px_80px_-20px_rgba(17,16,14,0.22)] overflow-hidden"
        >
          {/* Top Engraved Brass Inlay Accent Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A227]/75 to-transparent"
          />

          {/* Whisper-Soft Cursor Ambient Gold Glow Across Card Stock */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(480px circle at var(--sx, 50%) var(--sy, 0%), rgba(201, 162, 39, 0.07), transparent 70%)"
            }}
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT 6 COLS: Editorial Destination Copy & Actions */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
                <span className="zamra-eyebrow text-zamra-gold-deep">
                  Location &amp; Arrival
                </span>
              </div>

              <h2
                id="zamra-location-editorial-heading"
                className="font-display text-4xl lg:text-[2.95rem] font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
              >
                Minutes from Kochi Metro, NH 544{" "}
                <span className="italic font-normal text-zamra-gold-deep">
                  &amp; Cochin Airport.
                </span>
              </h2>

              <p className="text-[15.5px] lg:text-base text-zamra-muted leading-[1.82]">
                Strategically positioned at{" "}
                <strong className="font-medium text-zamra-text">
                  {ZAMRA_BRAND.location.line1}, {ZAMRA_BRAND.location.line2}
                </strong>{" "}
                in Kalamassery, Kochi, Zamra International offers paved on-site
                parking for 500+ cars and wide coach bays away from city-centre
                traffic.
              </p>

              {/* Dynamic Selected Corridor Approach Note */}
              <div className="rounded-2xl bg-zamra-subtle/80 border border-zamra-border px-4 py-3.5 flex items-start gap-3">
                <span className="mt-0.5 w-7 h-7 rounded-full bg-zamra-gold/15 border border-zamra-gold/40 text-zamra-gold-deep inline-flex items-center justify-center shrink-0">
                  <CorridorIcon kind={activeCorridor.kind} />
                </span>
                <div className="space-y-0.5">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zamra-gold-deep">
                    {activeCorridor.place} &bull; {activeCorridor.time} (
                    {activeCorridor.distance})
                  </div>
                  <p className="text-xs text-zamra-muted leading-relaxed">
                    {activeCorridor.routeNote}
                  </p>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zamra-enquire-btn inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full text-[#11100E] text-[11.5px] font-bold uppercase tracking-[0.15em]"
                >
                  <Navigation className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">Open Google Maps</span>
                </a>

                <Link
                  href="/contact?service=site-visit#enquiry-form"
                  className="group inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full border border-zamra-border hover:border-[#11100E] hover:bg-[#11100E] text-zamra-text hover:text-[#F5DC84] text-[11.5px] font-semibold uppercase tracking-[0.14em] transition-all"
                >
                  <span>Schedule a Venue Visit</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* RIGHT 6 COLS: Interactive Illuminated Kochi Transit Radar + 4 Clickable/Hoverable Milestones */}
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="lg:col-span-6 lg:border-l lg:border-zamra-border lg:pl-10 space-y-5"
            >
              {/* Lightweight Inline SVG Architectural Corridor Visualizer (0 KB Network Cost) */}
              <div className="relative rounded-2xl bg-[#13120F] text-white px-5 py-4 border border-[#C9A227]/35 shadow-inner overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 zamra-jaali-pattern opacity-40"
                />
                <div className="relative flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E8CF7A]/85 mb-1.5">
                  <span>Kochi Arrival Corridors</span>
                  <span className="text-white/60">
                    Hover or Tap Route &bull; Live View
                  </span>
                </div>

                <svg
                  viewBox="0 0 380 116"
                  className="w-full h-[102px] overflow-visible"
                  role="img"
                  aria-label="Schematic arrival corridors from Cochin Airport, Kalamassery Metro, Medical College, and Edappally into Zamra International"
                >
                  <defs>
                    <linearGradient
                      id="zamra-corridor-gold"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#DFBD4B" stopOpacity="0.35" />
                      <stop offset="65%" stopColor="#F5DC84" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#C9A227" stopOpacity="1" />
                    </linearGradient>
                  </defs>

                  {/* Base Corridor Arcs */}
                  {ARRIVAL_CORRIDORS.map((corridor, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <g key={corridor.id}>
                        <path
                          d={corridor.pathD}
                          fill="none"
                          stroke={
                            isActive
                              ? "url(#zamra-corridor-gold)"
                              : "rgba(255,255,255,0.16)"
                          }
                          strokeWidth={isActive ? 2.2 : 1.1}
                          strokeDasharray={isActive ? "none" : "3 4"}
                        />

                        {/* Animated Travelling Golden Light Pulse on Active Corridor */}
                        {isActive && !prefersReducedMotion ? (
                          <motion.path
                            key={`pulse-${corridor.id}`}
                            d={corridor.pathD}
                            fill="none"
                            stroke="#FFF3C4"
                            strokeWidth={2.8}
                            strokeLinecap="round"
                            initial={{ pathLength: 0.22, pathOffset: 0, opacity: 0.2 }}
                            animate={{
                              pathOffset: [0, 0.82],
                              opacity: [0.2, 1, 0.15]
                            }}
                            transition={{
                              duration: 1.85,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          />
                        ) : null}

                        {/* Origin Gateway Node */}
                        <g
                          onClick={() => setActiveIdx(idx)}
                          className="cursor-pointer"
                        >
                          {isActive ? (
                            <circle
                              cx={corridor.nodeX}
                              cy={corridor.nodeY}
                              r={9}
                              fill="rgba(229, 197, 88, 0.2)"
                            />
                          ) : null}
                          <circle
                            cx={corridor.nodeX}
                            cy={corridor.nodeY}
                            r={isActive ? 4.2 : 3}
                            fill={isActive ? "#F5DC84" : "rgba(255,255,255,0.48)"}
                          />
                          <text
                            x={corridor.nodeX}
                            y={
                              corridor.nodeY < 45
                                ? corridor.nodeY - 9
                                : corridor.nodeY + 14
                            }
                            textAnchor="middle"
                            fill={
                              isActive ? "#F5DC84" : "rgba(255,255,255,0.58)"
                            }
                            fontSize="8.5"
                            fontWeight={isActive ? "700" : "500"}
                            letterSpacing="0.06em"
                          >
                            {corridor.badgeLabel}
                          </text>
                        </g>
                      </g>
                    );
                  })}

                  {/* Destination Hub: ZAMRA INTERNATIONAL */}
                  <g transform="translate(306, 56)">
                    <circle
                      r="17"
                      fill="rgba(201, 162, 39, 0.16)"
                      stroke="rgba(245, 220, 132, 0.38)"
                      strokeWidth="1"
                    />
                    <circle r="10" fill="rgba(201, 162, 39, 0.32)" />
                    <circle r="5" fill="#F5DC84" />
                    <text
                      x="0"
                      y="30"
                      textAnchor="middle"
                      fill="#F5DC84"
                      fontSize="9"
                      fontWeight="700"
                      letterSpacing="0.14em"
                    >
                      ZAMRA
                    </text>
                  </g>
                </svg>
              </div>

              {/* 2x2 Interactive Milestone Cards with Spring Highlight Cushion */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ARRIVAL_CORRIDORS.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onFocus={() => setActiveIdx(idx)}
                      onClick={() => setActiveIdx(idx)}
                      className={`relative text-left rounded-2xl p-4 transition-colors border ${
                        isActive
                          ? "border-[#C9A227]/65 text-zamra-text"
                          : "border-zamra-border/80 hover:border-[#C9A227]/40 text-zamra-text"
                      }`}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="zamra-arrival-corridor-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32
                          }}
                          className="pointer-events-none absolute inset-0 rounded-2xl bg-zamra-gold/[0.08] shadow-[0_10px_28px_-12px_rgba(201,162,39,0.35)]"
                        />
                      ) : null}

                      <div className="relative space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="font-display italic text-[1.7rem] font-normal text-zamra-gold-deep leading-none">
                              {item.time}
                            </span>
                            <span
                              aria-hidden="true"
                              className={`text-[9px] transition-transform duration-300 ${
                                isActive
                                  ? "text-zamra-gold scale-125"
                                  : "text-zamra-gold/55"
                              }`}
                            >
                              ✦
                            </span>
                          </div>
                          <span
                            className={`text-[10px] font-semibold uppercase tracking-[0.12em] px-2 py-0.5 rounded-full ${
                              isActive
                                ? "bg-zamra-gold/20 text-zamra-gold-deep"
                                : "bg-zamra-subtle text-zamra-muted"
                            }`}
                          >
                            {item.distance}
                          </span>
                        </div>

                        <div className="text-[13.5px] font-semibold text-zamra-text pt-0.5">
                          {item.place}
                        </div>
                        <div className="text-[11.5px] text-zamra-muted leading-snug">
                          {item.detail}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
