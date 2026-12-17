"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { HERO_SCENES } from "@/data/zamra-data";

const SCENE_DURATION_MS = 7200;

export function CelebrativeHero() {
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, SCENE_DURATION_MS);
    return () => clearInterval(timer);
  }, [sceneIdx]);

  const currentScene = HERO_SCENES[sceneIdx];

  return (
    <section
      className="relative min-h-[96svh] flex flex-col justify-end bg-[#121212] text-white overflow-hidden pt-28 pb-10 sm:pb-14"
      aria-labelledby="zamra-hero-heading"
    >
      {/* Edge-to-Edge Full-Viewport Photography (Starts at y=0 behind Floating Glass Nav) */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={currentScene.image}
              alt={currentScene.title}
              fill
              priority
              loading="eager"
              sizes="100vw"
              className="object-cover object-center animate-ken-burns"
            />
          </motion.div>
        </AnimatePresence>

        {/* Warm Hospitality Gradient Scrim — Lets Chandeliers Breathe While Grounding Text */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#121212]/90 via-[#121212]/55 to-[#121212]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/95 via-[#121212]/25 to-[#121212]/35" />
      </div>

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Left 8 Cols: Headline, Descriptor, Capacity Teaser & Primary Conversion CTAs */}
          <div className="lg:col-span-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex flex-wrap items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-white/90"
            >
              <MapPin className="w-3.5 h-3.5 text-zamra-gold-light shrink-0" />
              <span>North Kalamassery, Kochi</span>
              <span className="hidden sm:inline text-zamra-gold-light">&bull;</span>
              <span className="text-white/75">
                Convention Halls &bull; Exhibitions &bull; Décor &bull; Event Management
              </span>
            </motion.div>

            <motion.h1
              id="zamra-hero-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-display text-[2.85rem] sm:text-6xl lg:text-7xl xl:text-[5.35rem] font-medium leading-[1.04] tracking-[-0.025em] text-white"
            >
              Where every occasion
              <span className="block italic font-normal gold-text-gradient mt-1">
                finds its space.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              className="text-base sm:text-lg text-white/80 max-w-xl leading-relaxed"
            >
              Host your wedding, conference, exhibition or celebration at Zamra
              International in North Kalamassery, Kochi. Explore our pillarless
              air-conditioned halls and step-free dining floor, and ask our team
              about event décor, planning and coordination.
            </motion.p>

            {/* Primary & Secondary Pill CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-8 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all hover:-translate-y-0.5"
              >
                <span>Enquire About Availability</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/venue"
                className="inline-flex items-center justify-center gap-2 min-h-[52px] px-8 rounded-full bg-white/10 hover:bg-white hover:text-[#121212] backdrop-blur-md border border-white/25 text-white text-sm font-medium transition-all"
              >
                <span>Explore the Venue</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Subtle Glass Capacity Teaser Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.28 }}
              className="flex flex-wrap items-center gap-2 pt-3"
            >
              {[
                "Up to 3,500 Seated",
                "~800 Dining per Sitting",
                "500+ On-Site Parking",
                "Central AC & Power Backup"
              ].map((chip) => (
                <span
                  key={chip}
                  className="px-3.5 py-1.5 rounded-full bg-black/35 backdrop-blur-md border border-white/15 text-xs text-white/80"
                >
                  {chip}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right 4 Cols: Photography-Forward Scene Switcher Card */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end">
            <div className="w-full lg:max-w-[340px] rounded-2xl bg-black/45 backdrop-blur-xl border border-white/15 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs text-white/70">
                <span className="font-medium text-zamra-gold-light">
                  {currentScene.tag}
                </span>
                <span className="font-num font-semibold text-[11px]">
                  0{sceneIdx + 1} / 0{HERO_SCENES.length}
                </span>
              </div>
              <div className="text-sm font-medium text-white leading-snug">
                {currentScene.title}
              </div>

              {/* Thumbnail Strip */}
              <div
                className="grid grid-cols-5 gap-1.5 pt-1"
                role="tablist"
                aria-label="Preview venue atmospheres"
              >
                {HERO_SCENES.map((scene, idx) => {
                  const active = idx === sceneIdx;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Preview ${scene.tag}`}
                      onClick={() => setSceneIdx(idx)}
                      className={`relative aspect-[4/3] rounded-lg overflow-hidden border transition-all focus:outline-none ${
                        active
                          ? "border-zamra-gold ring-2 ring-zamra-gold/60 scale-105"
                          : "border-white/15 opacity-55 hover:opacity-90"
                      }`}
                    >
                      <Image
                        src={scene.image}
                        alt={scene.tag}
                        fill
                        loading="eager"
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
    </section>
  );
}
