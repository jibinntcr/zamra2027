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
  MapPin
} from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { HERO_SCENES, ZAMRA_BRAND } from "@/data/zamra-data";

const SCENE_DURATION_MS = 5400;

const HERO_PROOF_STATS = [
  {
    value: "Up to 3,500",
    label: "Seated auditorium guests (5,250 floating*)"
  },
  {
    value: "~800",
    label: "Diners per sitting on the same floor"
  },
  {
    value: "500+",
    label: "On-site car parking spaces at GS Park"
  },
  {
    value: "Step-Free",
    label: "Ground-level hall & dining floor access"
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

  function prevScene() {
    setSceneIdx((prev) => (prev - 1 + HERO_SCENES.length) % HERO_SCENES.length);
  }

  function nextScene() {
    setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
  }

  return (
    <section
      aria-labelledby="zamra-hero-heading"
      className="bg-zamra-bg text-zamra-text transition-colors overflow-hidden"
    >
      {/* 1. Editorial Split Hero — Unobstructed Curated Venue Photography */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-28 sm:pt-36 pb-12 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 6 Cols: Crisp Editorial Typography, Actions & Photo Collection Controls */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-zamra-subtle border border-zamra-border text-xs font-semibold tracking-[0.1em] uppercase text-zamra-gold-deep">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>Kalamassery &bull; Kochi</span>
              </span>
              <span className="hidden sm:inline text-zamra-muted/50">|</span>
              <span className="text-zamra-muted normal-case tracking-normal font-medium">
                GS Park, Kinfra &bull; Near Govt. Medical College
              </span>
            </div>

            <div className="space-y-2.5">
              <h1
                id="zamra-hero-heading"
                className="font-display text-[2.75rem] sm:text-6xl xl:text-[4.45rem] font-medium leading-[1.04] tracking-[-0.025em] text-zamra-text"
              >
                Convention &amp;
                <span className="block mt-0.5">
                  Exhibition{" "}
                  <span className="italic font-normal text-zamra-gold-deep">
                    Centre
                  </span>
                </span>
              </h1>
              <p className="font-display italic text-lg sm:text-xl text-zamra-gold-deep">
                Where every occasion finds its space.
              </p>
            </div>

            <p className="text-base sm:text-[17px] text-zamra-muted max-w-xl leading-relaxed">
              Bring your guests together at Zamra International in Kalamassery,
              Kochi for a wedding, conference, exhibition, or family
              celebration. Our air-conditioned halls offer clear views from
              every row—with no pillars in the way—paired with step-free dining,
              stage decoration, and event management.
            </p>

            {/* Primary & Secondary Conversion Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/contact#enquiry-form"
                className="zamra-enquire-btn inline-flex items-center justify-center gap-2 min-h-[50px] px-7 rounded-full text-[#121212] text-sm font-semibold"
              >
                <span className="relative z-10">Enquire About Availability</span>
                <ArrowUpRight className="w-4 h-4 relative z-10" />
              </Link>

              <Link
                href="/venue"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-full bg-zamra-surface hover:border-zamra-gold border border-zamra-border text-zamra-text text-sm font-semibold shadow-sm transition-all"
              >
                <span>Explore the Venue</span>
                <ArrowRight className="w-4 h-4 text-zamra-gold-deep" />
              </Link>

              <a
                href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Zamra International on WhatsApp"
                title="Chat on WhatsApp"
                className="w-[50px] h-[50px] rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white inline-flex items-center justify-center shrink-0 shadow-sm transition-all hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
            </div>

            {/* Curated Venue Photo Collection Switcher */}
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="pt-3 border-t border-zamra-border/80 space-y-3 max-w-xl"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zamra-gold-deep block">
                    {currentScene.tag}
                  </span>
                  <span className="text-sm font-semibold text-zamra-text truncate block">
                    {currentScene.title}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={prevScene}
                    aria-label="Previous venue photograph"
                    className="w-8 h-8 rounded-full bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-zamra-text inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextScene}
                    aria-label="Next venue photograph"
                    className="w-8 h-8 rounded-full bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-zamra-text inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                className="grid grid-cols-6 gap-2"
                role="tablist"
                aria-label="Best photographs of Zamra International"
              >
                {HERO_SCENES.map((scene, idx) => {
                  const active = idx === sceneIdx;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show ${scene.title}`}
                      onClick={() => setSceneIdx(idx)}
                      className={`relative aspect-[4/3] rounded-xl overflow-hidden border transition-all focus:outline-none ${
                        active
                          ? "border-zamra-gold ring-2 ring-zamra-gold/55 scale-[1.03] shadow-sm"
                          : "border-zamra-border opacity-60 hover:opacity-95"
                      }`}
                    >
                      <Image
                        src={scene.image}
                        alt=""
                        fill
                        sizes="84px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 6 Cols: Architectural Arch Showcase Frame — 100% Unobstructed Venue Photography */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-[580px] lg:max-w-none p-2 sm:p-3 rounded-t-[190px] sm:rounded-t-[260px] rounded-b-[28px] bg-zamra-surface border border-zamra-gold/40 shadow-card-hover">
              <div className="relative aspect-[4/4.15] sm:aspect-[4/3.95] rounded-t-[180px] sm:rounded-t-[248px] rounded-b-2xl overflow-hidden bg-[#161513]">
                <AnimatePresence initial={false} mode="sync">
                  <motion.div
                    key={currentScene.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentScene.image}
                      alt={currentScene.alt}
                      fill
                      priority={sceneIdx === 0}
                      fetchPriority={sceneIdx === 0 ? "high" : undefined}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Feather-light bottom vignette solely for the discreet corner caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />

                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-white">
                  <span className="px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[11px] font-medium text-zamra-gold-light truncate">
                    {currentScene.title}
                  </span>
                  <Link
                    href="/gallery"
                    className="shrink-0 px-3 py-1 rounded-full bg-black/55 hover:bg-zamra-gold hover:text-[#121212] backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white transition-colors"
                  >
                    Full Gallery &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Signature Obsidian & Gold Architectural Key Capacities Bar */}
      <div className="bg-[#121212] text-white border-y border-zamra-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {HERO_PROOF_STATS.map((stat, idx) => (
              <div
                key={stat.value}
                className={`py-6 sm:py-8 px-3 sm:px-6 text-center space-y-1 ${
                  idx < 2 ? "border-t-0" : ""
                }`}
              >
                <div className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-medium text-zamra-gold-light tracking-tight">
                  <span className={/\d/.test(stat.value) ? "font-num font-semibold" : ""}>
                    {stat.value}
                  </span>
                </div>
                <div className="text-xs sm:text-[13px] text-white/75 leading-snug">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
