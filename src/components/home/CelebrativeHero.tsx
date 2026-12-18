"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass
} from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { HERO_SCENES, ZAMRA_BRAND } from "@/data/zamra-data";

const SCENE_DURATION_MS = 5800;

const DOCK_SPECS = [
  {
    eyebrow: "Main Auditorium",
    value: "3,500",
    sub: "Seated • 5,250 Floating*"
  },
  {
    eyebrow: "Same-Level Banquet",
    value: "~800",
    sub: "Diners per Sitting (Step-Free)"
  },
  {
    eyebrow: "Campus Forecourt",
    value: "500+",
    sub: "Car Spaces & Coach Bays"
  },
  {
    eyebrow: "Stage Protocol",
    value: "AC Suites",
    sub: "Bridal Dressing & VIP Green Rooms"
  }
] as const;

export function CelebrativeHero() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, SCENE_DURATION_MS);
    return () => clearInterval(timer);
  }, [sceneIdx, paused]);

  const currentScene = HERO_SCENES[sceneIdx];
  const nextPreloadScene = HERO_SCENES[(sceneIdx + 1) % HERO_SCENES.length];

  function prevScene() {
    setSceneIdx((prev) => (prev - 1 + HERO_SCENES.length) % HERO_SCENES.length);
  }

  function nextScene() {
    setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
  }

  return (
    <section
      aria-labelledby="zamra-hero-heading"
      className="relative bg-[#0E0D0B] text-white overflow-hidden flex flex-col justify-between min-h-[94svh]"
    >
      {/* 1. Full-Bleed Architectural Widescreen Cinema Canvas (Upper 65% Unobstructed!) */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={currentScene.image}
              alt={currentScene.alt}
              fill
              quality={95}
              priority={sceneIdx === 0}
              fetchPriority={sceneIdx === 0 ? "high" : undefined}
              sizes="(max-width: 768px) 100vw, 3840px"
              className="object-cover object-center animate-ken-burns"
            />
          </motion.div>
        </AnimatePresence>

        {/* Invisible 4K Preloader for the Upcoming Slide — Zero Low-Res Flash on Transition */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 -z-10 overflow-hidden"
        >
          <Image
            src={nextPreloadScene.image}
            alt=""
            fill
            quality={95}
            sizes="(max-width: 768px) 100vw, 3840px"
            className="object-cover object-center"
          />
        </div>

        {/* Calibrated Grand Hyatt / JWCC Architectural Framing Scrims — Chandeliers & Ceiling Stay Crystal Clear */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#0B0A08]/80 via-[#0B0A08]/30 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0D0B] via-[#0E0D0B]/40 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[68%] bg-gradient-to-r from-[#0E0D0B]/90 via-[#0E0D0B]/40 to-transparent" />
      </div>

      {/* Top Spacer for Fixed Architectural Header */}
      <div className="h-28 sm:h-36 shrink-0" />

      {/* 2. Editorial Spread Content (Anchored Cleanly in Lower-Left Quadrant) */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-10 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-5">
            {/* Wide-Tracked Editorial Eyebrow */}
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 sm:w-12 bg-zamra-gold shrink-0" />
              <span className="zamra-eyebrow text-zamra-gold-light">
                GS Park, Kinfra &bull; Kalamassery, Kochi
              </span>
            </div>

            <div className="space-y-2">
              <h1
                id="zamra-hero-heading"
                className="font-display text-[2.65rem] sm:text-6xl lg:text-[4.35rem] xl:text-[4.85rem] font-medium leading-[1.03] tracking-[-0.025em] text-white"
              >
                Convention &amp; Exhibition
                <span className="block mt-0.5">
                  Centre{" "}
                  <span className="italic font-normal gold-text-gradient">
                    in Kochi.
                  </span>
                </span>
              </h1>
              <p className="font-display italic text-lg sm:text-2xl text-white/90">
                Stages for grand weddings, conventions, and trade exhibitions.
              </p>
            </div>

            <p className="text-sm sm:text-base text-white/80 max-w-xl leading-relaxed">
              Experience 100% pillarless air-conditioned halls seating up to
              3,500 guests, connected step-free on one ground level to an
              800-seat banquet hall, 500+ car parking, in-house stage
              decoration, and event management.
            </p>

            {/* Architectural Conversion Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact#enquiry-form"
                className="zamra-enquire-btn inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 rounded-[4px] text-[#11100E] text-xs font-bold uppercase tracking-[0.16em]"
              >
                <span className="relative z-10">Enquire Availability</span>
                <ArrowUpRight className="w-4 h-4 relative z-10" />
              </Link>

              <Link
                href="/venue#venue-walkthrough"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-[4px] bg-black/45 hover:bg-white hover:text-[#11100E] backdrop-blur-md border border-white/30 text-white text-xs font-semibold uppercase tracking-[0.15em] transition-all"
              >
                <Compass className="w-4 h-4 text-zamra-gold-light group-hover:text-[#11100E]" />
                <span>Floorplan Walkthrough</span>
              </Link>

              <Link
                href="/venue"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-zamra-gold-light hover:text-white transition-colors"
              >
                <span>Explore Spaces</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <a
                href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Zamra International on WhatsApp"
                title="Chat on WhatsApp"
                className="w-[50px] h-[50px] rounded-[4px] bg-[#1E8E4B] hover:bg-[#17733C] text-white inline-flex items-center justify-center shrink-0 transition-all hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right 4 Cols: Active Architectural Scene Caption & Thumbnail Switcher */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="hidden sm:flex lg:col-span-4 flex-col items-start lg:items-end"
          >
            <div className="w-full lg:max-w-[360px] rounded-[6px] bg-[#11100E]/85 backdrop-blur-xl border border-[#C9A227]/30 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zamra-gold-light block">
                    {currentScene.tag}
                  </span>
                  <span className="text-xs sm:text-[13px] font-medium text-white truncate block mt-0.5">
                    {currentScene.title}
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={prevScene}
                    aria-label="Previous venue view"
                    className="w-7 h-7 rounded-[4px] border border-white/15 bg-white/[0.05] hover:border-zamra-gold text-white inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={nextScene}
                    aria-label="Next venue view"
                    className="w-7 h-7 rounded-[4px] border border-white/15 bg-white/[0.05] hover:border-zamra-gold text-white inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Curated venue views"
                className="grid grid-cols-6 gap-1.5"
              >
                {HERO_SCENES.map((scene, idx) => {
                  const active = idx === sceneIdx;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Preview ${scene.title}`}
                      onClick={() => setSceneIdx(idx)}
                      className={`relative aspect-[4/3] rounded-[3px] overflow-hidden border transition-all focus:outline-none ${
                        active
                          ? "border-zamra-gold ring-1 ring-zamra-gold opacity-100"
                          : "border-white/15 opacity-50 hover:opacity-85"
                      }`}
                    >
                      <Image
                        src={scene.image}
                        alt=""
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Anchored Architectural Venue Specification Ledger Bar (JWCC / Grand Hyatt Signature) */}
      <div className="relative z-10 bg-[#11100E]/95 backdrop-blur-xl border-t border-[#C9A227]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {DOCK_SPECS.map((spec, idx) => (
              <div
                key={spec.eyebrow}
                className={`py-5 sm:py-6 px-3 sm:px-6 ${
                  idx < 2 ? "border-t-0" : ""
                }`}
              >
                <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zamra-gold-light">
                  {spec.eyebrow}
                </div>
                <div className="font-display text-2xl sm:text-3xl font-medium text-white mt-1 tracking-tight">
                  <span className={/\d/.test(spec.value) ? "font-num font-semibold" : ""}>
                    {spec.value}
                  </span>
                </div>
                <div className="text-xs text-white/65 mt-0.5">{spec.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
