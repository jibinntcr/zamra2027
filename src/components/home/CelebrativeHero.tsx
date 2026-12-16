"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Loader2,
  MapPin,
  Sparkles,
  Users
} from "lucide-react";
import { HERO_SCENES } from "@/data/zamra-data";
import { CelebrationSparkles } from "./CelebrationSparkles";

interface AvailabilityReply {
  ok: boolean;
  availabilityStatus: "open" | "high_interest" | "limited";
  message: string;
}

export function CelebrativeHero() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [burstCount, setBurstCount] = useState(0);

  // Live Hero Celebration & Date Concierge State
  const [occasion, setOccasion] = useState("wedding");
  const [service, setService] = useState("venue-and-events");
  const [date, setDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [guests, setGuests] = useState("1200");
  const [checking, setChecking] = useState(false);
  const [availability, setAvailability] = useState<AvailabilityReply | null>(
    null
  );

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 6800);
    return () => clearInterval(timer);
  }, []);

  const currentScene = HERO_SCENES[sceneIdx];

  const handleSceneSelect = (index: number) => {
    setSceneIdx(index);
    setBurstCount((c) => c + 1);
  };

  async function handleQuickCheck(e: React.FormEvent) {
    e.preventDefault();
    if (!date) return;
    setChecking(true);
    setAvailability(null);
    try {
      const res = await fetch(
        `/api/availability?date=${encodeURIComponent(date)}`
      );
      const data = await res.json();
      if (data.ok) {
        setAvailability(data);
        setBurstCount((c) => c + 1);
      }
    } catch {
      // Fallback straight to contact page if offline
    } finally {
      setChecking(false);
    }
  }

  const prefilledContactHref = `/contact?service=${encodeURIComponent(
    service
  )}&occasion=${encodeURIComponent(occasion)}${
    date ? `&date=${encodeURIComponent(date)}` : ""
  }${guests ? `&guests=${encodeURIComponent(guests)}` : ""}#enquiry-form`;

  return (
    <section
      className="relative min-h-[92vh] flex flex-col justify-between bg-zamra-obsidian text-zamra-ivory overflow-hidden"
      aria-labelledby="zamra-hero-heading"
    >
      {/* Crossfading Authentic Zamra Scene Photography */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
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
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Multi-layer Celebration Lighting Vignette — crisp contrast on left, luminous stage on right */}
        <div
          className={`absolute inset-0 bg-gradient-to-r ${currentScene.accentMood} transition-colors duration-1000`}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0A09]/92 via-[#0B0A09]/68 to-[#0B0A09]/18" />
        <div className="absolute inset-0 bg-gradient-to-t from-zamra-obsidian via-zamra-obsidian/25 to-zamra-obsidian/55" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_38%,rgba(212,175,54,0.18),transparent_52%)]" />
      </div>

      {/* Golden Chandelier Bokeh & Celebration Sparkles */}
      <CelebrationSparkles burstKey={burstCount} />

      {/* Architectural Gold Hairline Frame Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute inset-7 border border-zamra-gold/15 rounded-3xl z-10"
      />

      {/* Main Hero Editorial Content */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-9 sm:pt-14 lg:pt-20 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8 space-y-5 sm:space-y-6">
            {/* Kalamassery Location & Celebration Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex flex-wrap items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-zamra-obsidian/75 backdrop-blur-md border border-zamra-gold/45 text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.16em] text-zamra-gold-pale"
            >
              <MapPin className="w-3.5 h-3.5 text-zamra-gold shrink-0" />
              <span>Kalamassery, Kochi</span>
              <span className="hidden sm:inline text-zamra-gold">&bull;</span>
              <span className="text-zamra-ivory/80">
                Venue &bull; Suites &bull; Event Management
              </span>
            </motion.div>

            {/* Monumental Display Headline */}
            <motion.h1
              id="zamra-hero-heading"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08 }}
              className="font-display text-[2.45rem] sm:text-6xl lg:text-7xl xl:text-[5.15rem] font-semibold leading-[1.04] tracking-tight text-zamra-ivory"
            >
              Where every occasion{" "}
              <span className="block italic font-normal gold-text-gradient">
                finds its space.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16 }}
              className="text-base sm:text-lg text-zamra-ivory/85 max-w-2xl leading-relaxed"
            >
              Step beneath a warmly lit porte-cochère into Kochi’s grandest
              single-level celebration and convention precinct—uniting
              air-conditioned halls for up to 3,500 seated guests, private
              bridal &amp; guest suites, and bespoke event production.
            </motion.p>

            {/* Primary Hero Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2"
            >
              <Link
                href={prefilledContactHref}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs sm:text-sm font-bold uppercase tracking-[0.12em] shadow-gold transition-all hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Check Availability</span>
              </Link>
              <Link
                href="/venue"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-zamra-obsidian/70 hover:bg-zamra-ivory hover:text-zamra-obsidian backdrop-blur-md border border-zamra-gold/55 text-zamra-ivory text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-all"
              >
                <span>Explore the Venue</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Live Celebration Scene Switcher Card */}
          <div className="lg:col-span-4">
            <div className="gold-hairline-card rounded-2xl bg-zamra-obsidian/70 backdrop-blur-xl p-5 space-y-4">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-zamra-gold">
                <span>Live Atmosphere at Zamra</span>
                <span>
                  0{sceneIdx + 1} / 0{HERO_SCENES.length}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScene.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="space-y-1.5"
                >
                  <div className="text-xs font-semibold text-zamra-gold-light">
                    {currentScene.tag}
                  </div>
                  <h2 className="font-display text-2xl text-zamra-ivory font-semibold">
                    {currentScene.title}
                  </h2>
                  <p className="text-xs text-zamra-ivory/75 leading-relaxed">
                    {currentScene.caption}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Scene Selector Pills (44px Touch Hit Area) */}
              <div
                className="flex items-center gap-2 pt-1"
                role="tablist"
                aria-label="Switch hero celebration atmosphere"
              >
                {HERO_SCENES.map((scene, idx) => {
                  const active = idx === sceneIdx;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show scene: ${scene.title}`}
                      onClick={() => handleSceneSelect(idx)}
                      className="flex-1 py-2.5 group focus:outline-none"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all ${
                          active
                            ? "bg-zamra-gold shadow-gold"
                            : "bg-white/25 group-hover:bg-white/50"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Floating Glassmorphic Celebration & MongoDB Live Date Concierge Bar */}
      <div className="relative z-20 max-w-7xl w-full mx-auto px-4 sm:px-6 pb-8 sm:pb-12">
        <div className="gold-hairline-card rounded-2xl bg-zamra-noir/90 backdrop-blur-2xl p-4 sm:p-6 shadow-luxe">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-zamra-gold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instant Celebration &amp; Date Concierge</span>
            </span>
            <span className="text-xs text-zamra-ivory/60">
              Check your preferred date live, then reserve halls, event planning, or suites
            </span>
          </div>

          <form
            onSubmit={handleQuickCheck}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-3 items-end"
          >
            <div className="md:col-span-2 lg:col-span-3">
              <label
                htmlFor="hero-occasion"
                className="block text-[11px] uppercase tracking-wider text-zamra-ivory/65 mb-1.5"
              >
                Occasion
              </label>
              <select
                id="hero-occasion"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full min-h-[46px] rounded-xl bg-white/5 border border-zamra-gold/25 px-3.5 py-2.5 text-base sm:text-sm text-zamra-ivory focus:border-zamra-gold"
              >
                <option value="wedding" className="bg-zamra-noir">
                  Wedding &amp; Reception
                </option>
                <option value="celebration" className="bg-zamra-noir">
                  Private Family Celebration
                </option>
                <option value="conference" className="bg-zamra-noir">
                  Conference / Convention
                </option>
                <option value="exhibition" className="bg-zamra-noir">
                  Trade Exhibition / Expo
                </option>
                <option value="corporate" className="bg-zamra-noir">
                  Corporate Gala / Launch
                </option>
                <option value="room-stay" className="bg-zamra-noir">
                  Bridal Suites &amp; Guest Rooms
                </option>
              </select>
            </div>

            <div className="md:col-span-2 lg:col-span-3">
              <label
                htmlFor="hero-service"
                className="block text-[11px] uppercase tracking-wider text-zamra-ivory/65 mb-1.5"
              >
                How Can Zamra Help?
              </label>
              <select
                id="hero-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full min-h-[46px] rounded-xl bg-white/5 border border-zamra-gold/25 px-3.5 py-2.5 text-base sm:text-sm text-zamra-ivory focus:border-zamra-gold"
              >
                <option value="venue-and-events" className="bg-zamra-noir">
                  Venue + Event Management
                </option>
                <option value="venue-only" className="bg-zamra-noir">
                  Venue Hire Only
                </option>
                <option value="event-management" className="bg-zamra-noir">
                  Ask Zamra to Organise
                </option>
                <option value="rooms" className="bg-zamra-noir">
                  Rooms &amp; Suites Only
                </option>
              </select>
            </div>

            <div className="md:col-span-2 lg:col-span-2">
              <label
                htmlFor="hero-date"
                className="block text-[11px] uppercase tracking-wider text-zamra-ivory/65 mb-1.5"
              >
                Event Date
              </label>
              <div className="relative">
                <input
                  id="hero-date"
                  type="date"
                  value={date}
                  min={minDate || undefined}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setAvailability(null);
                  }}
                  required
                  className="w-full min-h-[46px] rounded-xl bg-white/5 border border-zamra-gold/25 px-3 py-2.5 text-base sm:text-sm text-zamra-ivory focus:border-zamra-gold [color-scheme:dark]"
                />
              </div>
            </div>

            <div className="md:col-span-1 lg:col-span-2">
              <label
                htmlFor="hero-guests"
                className="block text-[11px] uppercase tracking-wider text-zamra-ivory/65 mb-1.5"
              >
                Expected Guests
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-zamra-gold/70 absolute left-3 top-3.5 pointer-events-none" />
                <input
                  id="hero-guests"
                  type="number"
                  min={1}
                  max={15000}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full min-h-[46px] rounded-xl bg-white/5 border border-zamra-gold/25 pl-9 pr-3 py-2.5 text-base sm:text-sm text-zamra-ivory focus:border-zamra-gold"
                />
              </div>
            </div>

            <div className="sm:col-span-2 md:col-span-1 lg:col-span-2">
              <button
                type="submit"
                disabled={checking}
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian font-bold text-xs uppercase tracking-[0.1em] py-3 px-4 transition-all"
              >
                {checking ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Checking...</span>
                  </>
                ) : (
                  <>
                    <Calendar className="w-4 h-4" />
                    <span>Check Date</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Instant Live Date Status Result */}
          <AnimatePresence>
            {availability ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 pt-3.5 border-t border-zamra-gold/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2.5 text-sm text-zamra-gold-pale">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    <strong className="text-white">{date}:</strong>{" "}
                    {availability.message}
                  </span>
                </div>
                <Link
                  href={prefilledContactHref}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zamra-gold/20 border border-zamra-gold text-zamra-gold-light hover:bg-zamra-gold hover:text-zamra-obsidian text-xs font-bold uppercase tracking-wider transition-all shrink-0"
                >
                  <span>Complete Priority Enquiry</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
