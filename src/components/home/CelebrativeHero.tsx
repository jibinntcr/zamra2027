"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SCENES } from "@/data/zamra-data";

const SCENE_DURATION_MS = 6000;

export function CelebrativeHero() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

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

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 44) {
      if (delta < 0) nextScene();
      else prevScene();
    }
  }

  return (
    <section
      aria-labelledby="zamra-hero-heading"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative bg-[#0B0907] text-white overflow-hidden flex flex-col justify-end h-[64svh] min-h-[430px] max-h-[560px] md:h-[93svh] md:min-h-[540px] md:max-h-[980px]"
    >
      {/* 1. Unobstructed Full-Bleed 4K UHD Cinema Canvas — Upper & Center 70% Pure Luminous Richness */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={currentScene.image}
              alt={currentScene.alt}
              fill
              quality={95}
              priority={sceneIdx === 0}
              fetchPriority={sceneIdx === 0 ? "high" : undefined}
              sizes="(max-width: 768px) 220vw, 3840px"
              className="object-cover object-center animate-ken-burns contrast-[1.03] saturate-[1.06]"
            />
          </motion.div>
        </AnimatePresence>

        {/* Invisible 4K Preloader for Instant Next-Slide Transitions */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 -z-10 overflow-hidden"
        >
          <Image
            src={nextPreloadScene.image}
            alt=""
            fill
            quality={95}
            sizes="(max-width: 768px) 220vw, 3840px"
            className="object-cover object-center"
          />
        </div>

        {/* Calibrated Cinema Vignettes — Chandeliers Glow Above, High-Contrast Velvet Scrim Protects All Hero Text Below */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 sm:h-32 bg-gradient-to-b from-black/75 via-black/25 to-transparent" />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[66%] sm:h-[58%]"
          style={{
            background:
              "linear-gradient(to top, rgba(10,8,6,0.97) 0%, rgba(10,8,6,0.88) 38%, rgba(10,8,6,0.56) 68%, rgba(10,8,6,0) 100%)"
          }}
        />
      </div>

      {/* 2. Poised, High-Contrast Luxury Editorial Arrangement */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-5 sm:pb-12 pt-20">
        <div className="max-w-2xl space-y-2.5 sm:space-y-4">
          {/* High-Contrast Translucent Obsidian & Gold Overline Pill — 100% Legible on Bright Gold Stages */}
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#E5C558]/45 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F7E7A9] shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5C558]" />
              <span>Zamra International &bull; Kochi</span>
            </span>
          </div>

          {/* Concise, Regal 2-Line Headline */}
          <h1
            id="zamra-hero-heading"
            className="font-display text-[2.1rem] sm:text-6xl lg:text-[4.25rem] font-medium leading-[1.06] tracking-[-0.02em] text-white drop-shadow-[0_4px_22px_rgba(0,0,0,0.8)]"
          >
            Where grand occasions
            <span className="block mt-0.5 italic font-normal text-[#F3D778] drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)]">
              find their stage.
            </span>
          </h1>

          {/* Supporting Sentence — Shown on Tablet/Desktop; Hidden on Mobile for Pure Visual Calm */}
          <p className="hidden md:block text-base text-white/90 max-w-lg leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
            Pillarless convention halls, bespoke stage styling, and step-free
            banquet dining in Kalamassery.
          </p>
        </div>

        {/* Clean Horizon Baseline: Two Balanced Actions (Left) + Minimalist Gold Scene Switcher (Right) */}
        <div className="mt-4 sm:mt-8 flex flex-col md:flex-row md:items-end justify-between gap-3.5 sm:gap-5">
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <Link
              href="/contact#enquiry-form"
              className="zamra-enquire-btn flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[48px] sm:min-h-[50px] px-4 sm:px-7 rounded-full sm:rounded-[4px] text-[#11100E] text-[11px] sm:text-xs font-bold uppercase tracking-[0.13em] sm:tracking-[0.15em] whitespace-nowrap shadow-[0_10px_24px_rgba(201,162,39,0.35),inset_0_1.5px_1px_rgba(255,255,255,0.65)] sm:shadow-none active:scale-95 transition-transform"
            >
              <span className="relative z-10 sm:hidden">Enquire Now</span>
              <span className="relative z-10 hidden sm:inline">Enquire Availability</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 relative z-10 shrink-0" />
            </Link>

            <Link
              href="/venue"
              className="flex-1 sm:flex-none inline-flex items-center justify-center min-h-[48px] sm:min-h-[50px] px-4 sm:px-7 rounded-full sm:rounded-[4px] bg-white/[0.14] sm:bg-black/55 hover:bg-white hover:text-[#11100E] backdrop-blur-xl border border-white/40 text-white text-[11px] sm:text-xs font-semibold uppercase tracking-[0.13em] sm:tracking-[0.15em] whitespace-nowrap shadow-[0_10px_24px_rgba(0,0,0,0.35),inset_0_1px_0.5px_rgba(255,255,255,0.35)] sm:shadow-sm active:scale-95 transition-all"
            >
              <span>Explore Spaces</span>
            </Link>
          </div>

          {/* Whisper-Quiet Luxury Scene Progress & Caption */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="flex flex-col items-start md:items-end gap-2 md:min-w-[270px]"
          >
            <div className="w-full flex items-center justify-between md:justify-end gap-3">
              <div className="text-[11px] uppercase tracking-[0.15em] text-white/90 truncate drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
                <span className="text-[#F5DC84] font-semibold">
                  {currentScene.tag}
                </span>
                <span className="hidden sm:inline text-white/45 mx-2">&mdash;</span>
                <span className="hidden sm:inline text-white/90">
                  {currentScene.title}
                </span>
              </div>

              <div className="hidden sm:flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={prevScene}
                  aria-label="Previous venue photograph"
                  className="w-7 h-7 rounded-[4px] border border-white/20 bg-black/35 hover:border-zamra-gold text-white inline-flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={nextScene}
                  aria-label="Next venue photograph"
                  className="w-7 h-7 rounded-[4px] border border-white/20 bg-black/35 hover:border-zamra-gold text-white inline-flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 6 Minimalist Gold Hairline Progress Bars */}
            <div
              className="w-full md:w-[270px] grid grid-cols-6 gap-1.5"
              role="tablist"
              aria-label="Hero showcase scenes"
            >
              {HERO_SCENES.map((scene, idx) => {
                const active = idx === sceneIdx;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`View ${scene.title}`}
                    onClick={() => setSceneIdx(idx)}
                    className="group py-1.5 focus:outline-none"
                  >
                    <span className="block relative h-[2px] w-full rounded-full bg-white/25 overflow-hidden">
                      {active ? (
                        <motion.span
                          key={`${scene.id}-${paused ? "paused" : "play"}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: paused ? 0.25 : SCENE_DURATION_MS / 1000,
                            ease: "linear"
                          }}
                          style={{ transformOrigin: "left center" }}
                          className="absolute inset-0 bg-zamra-gold"
                        />
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
