"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HERO_SCENES } from "@/data/zamra-data";

const SCENE_DURATION_MS = 7500;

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
      className="relative min-h-[88svh] lg:min-h-[91svh] flex flex-col justify-between bg-zamra-obsidian text-zamra-ivory overflow-hidden"
      aria-labelledby="zamra-hero-heading"
    >
      {/* Full-Bleed Cinema Frame — Unobstructed Authentic Zamra Photography */}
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
              alt={currentScene.title}
              fill
              priority
              loading="eager"
              sizes="100vw"
              className="object-cover object-center animate-ken-burns"
            />
          </motion.div>
        </AnimatePresence>

        {/* Quiet-Luxury Directional Scrims: High Legibility on Left, Clear Stage Vista on Right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A09]/90 via-[#0A0A09]/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A09] via-[#0A0A09]/15 to-[#0A0A09]/40" />
      </div>

      {/* Top Spacer for Vertical Composure */}
      <div className="relative z-10 pt-6 sm:pt-10" />

      {/* Main Editorial Content — Clean, Restrained, Architectural */}
      <div className="relative z-20 max-w-[1360px] w-full mx-auto px-4 sm:px-8 py-10 sm:py-14">
        <div className="max-w-3xl space-y-6 sm:space-y-7">
          {/* Minimalist Architectural Pre-Header */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-zamra-gold"
          >
            <span className="w-8 h-px bg-zamra-gold" aria-hidden="true" />
            <span>Kalamassery, Kochi</span>
            <span className="hidden sm:inline text-white/30" aria-hidden="true">
              /
            </span>
            <span className="text-zamra-ivory/75 font-medium">
              The Venue &bull; Suites &bull; Event Management
            </span>
          </motion.div>

          {/* Monumental Display Serif Headline */}
          <motion.h1
            id="zamra-hero-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="font-display text-[2.75rem] sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-medium leading-[1.01] tracking-[-0.02em] text-zamra-ivory"
          >
            Where every occasion
            <span className="block italic font-normal gold-text-gradient mt-1">
              finds its space.
            </span>
          </motion.h1>

          {/* Concise Editorial Sub-Headline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="text-base sm:text-lg text-zamra-ivory/80 max-w-xl leading-relaxed font-normal"
          >
            Kochi’s landmark single-level celebration and convention
            precinct—uniting pillarless halls for up to 3,500 guests, private
            suites, and bespoke event production under one roof.
          </motion.p>

          {/* Two Iconic, Uncluttered Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
          >
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.16em] transition-all"
            >
              <span>Check Availability</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/venue"
              className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 rounded-[4px] bg-white/[0.06] hover:bg-zamra-ivory hover:text-zamra-obsidian backdrop-blur-md border border-white/25 text-zamra-ivory text-xs font-semibold uppercase tracking-[0.16em] transition-all"
            >
              <span>Explore the Venue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Bottom Hairline Scene & Walkthrough Rail — Zero Form Boxes, Pure Editorial Cinema */}
      <div className="relative z-20 border-t border-white/15 bg-[#0A0A09]/70 backdrop-blur-xl">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between">
          {/* Interactive Scene Chapters */}
          <div
            className="flex overflow-x-auto no-scrollbar divide-x divide-white/10"
            role="tablist"
            aria-label="Explore Zamra atmospheres"
          >
            {HERO_SCENES.map((scene, idx) => {
              const active = idx === sceneIdx;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSceneIdx(idx)}
                  className={`relative shrink-0 text-left px-4 sm:px-6 py-4 min-h-[56px] transition-colors focus:outline-none ${
                    active
                      ? "text-zamra-ivory bg-white/[0.04]"
                      : "text-zamra-ivory/45 hover:text-zamra-ivory/80"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`text-[10px] font-mono tracking-widest ${
                        active ? "text-zamra-gold" : "text-zamra-ivory/35"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap">
                      {scene.tag}
                    </span>
                  </div>
                  {active ? (
                    <motion.span
                      key={`bar-${scene.id}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: SCENE_DURATION_MS / 1000, ease: "linear" }}
                      style={{ transformOrigin: "left" }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-zamra-gold"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Subtle Right-Side Guided Tour Link */}
          <div className="hidden lg:flex items-center pl-6 py-3 shrink-0">
            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-zamra-gold hover:text-zamra-gold-light whitespace-nowrap"
            >
              <span>Book Private Tour</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
