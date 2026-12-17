"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

const WORLDS = [
  {
    key: "weddings",
    tabLabel: "Weddings & Receptions",
    moodBadge: "Weddings & Receptions",
    title: "Warm, spacious halls for weddings and receptions.",
    description:
      "Guests arrive under a covered entrance, take their seats in an air-conditioned hall with twin LED screens framing the stage, and walk straight onto the dining floor on the same level without climbing stairs.",
    stats: [
      { label: "Seated Capacity", value: "Up to 3,500" },
      { label: "Dining / Sitting", value: "~800 Guests" },
      { label: "Dressing Rooms", value: "AC + Lockers" }
    ],
    highlights: [
      "Suitable for weddings, receptions, and large family gatherings",
      "Stage decoration and event management available on request",
      "Step-free dining area for sadhya or buffet service"
    ],
    primaryImg: "/img/celebrations/royal-gold-stage.webp",
    primaryAlt: "Wedding stage and twin LED screens at Zamra International",
    secondaryImg: "/img/celebrations/wedding-confetti-moment.webp",
    secondaryAlt: "Wedding couple celebrating on stage at Zamra International",
    tertiaryImg: "/img/celebrations/draped-banquet-pavilion.webp",
    tertiaryAlt: "Same-level dining area at Zamra International",
    tourHref: "/contact?service=site-visit&occasion=wedding#enquiry-form",
    galleryHref: "/gallery?occasion=weddings"
  },
  {
    key: "intimate",
    tabLabel: "Pre-Wedding & Mini Hall",
    moodBadge: "Smaller Family Events",
    title: "Comfortable spaces for engagements and family celebrations.",
    description:
      "The Mini Hall hosts engagements, pre-wedding events, birthdays, and compact seminars (~150–250 guests*) with central air conditioning, dressing room access, and parking for 500+ cars.",
    stats: [
      { label: "Space", value: "The Mini Hall" },
      { label: "Comfort", value: "Central AC" },
      { label: "Stage Styling", value: "Optional Décor" }
    ],
    highlights: [
      "Ideal for engagements, pre-wedding evenings, and family milestones",
      "Stage-side air-conditioned dressing and green rooms for event prep",
      "Hire the space alone, or ask Zamra about decoration and coordination"
    ],
    primaryImg: "/img/celebrations/mini-hall-boutique-stage.webp",
    primaryAlt: "Pre-wedding stage inside The Mini Hall at Zamra International",
    secondaryImg: "/img/celebrations/chandelier-gala-banquet.webp",
    secondaryAlt: "Banquet dining setup at Zamra International",
    tertiaryImg: "/img/celebrations/blossom-welcome-promenade.webp",
    tertiaryAlt: "Covered welcome area at Zamra International",
    tourHref: "/contact?service=site-visit&occasion=celebration&space=mini-hall#enquiry-form",
    galleryHref: "/gallery?occasion=weddings"
  },
  {
    key: "conferences",
    tabLabel: "Conferences & Summits",
    moodBadge: "Conferences & Conventions",
    title: "Clear sightlines and easy access for conferences.",
    description:
      "Located near Government Medical College and minutes from CUSAT and NUALS in North Kalamassery, Zamra offers pillarless seating, VIP front-row lounges, and step-free delegate dining.",
    stats: [
      { label: "Seated Capacity", value: "Up to 3,500" },
      { label: "Front Row", value: "VIP Lounges" },
      { label: "Breakout Room", value: "Mini Hall" }
    ],
    highlights: [
      "Twin LED presentation screens and clear hall acoustics",
      "On-site green rooms for speakers and event organisers",
      "Easy access from Kalamassery Metro, NH 544, and Cochin Airport"
    ],
    primaryImg: "/img/webp/gallery-08.webp",
    primaryAlt: "Delegates attending a convention at Zamra",
    secondaryImg: "/img/webp/gallery-09.webp",
    secondaryAlt: "Speaker at the main podium addressing delegates",
    tertiaryImg: "/img/webp/gallery-04.webp",
    tertiaryAlt: "Front-row VIP lounge seating at Zamra",
    tourHref: "/contact?service=site-visit&occasion=conference#enquiry-form",
    galleryHref: "/gallery?occasion=conferences"
  },
  {
    key: "exhibitions",
    tabLabel: "Exhibitions & Trade Fairs",
    moodBadge: "Exhibitions & Trade Fairs",
    title: "A pillarless floor built for exhibitions and trade shows.",
    description:
      "The open exhibition floor adapts easily for B2B and public trade fairs, with room for custom stalls, overhead lighting, ground-level loading access, and generator power backup.",
    stats: [
      { label: "Hall Layout", value: "Pillarless" },
      { label: "Visitor Parking", value: "500+ Cars" },
      { label: "Power & AC", value: "Full Backup" }
    ],
    highlights: [
      "Hosts apparel, medical, lifestyle, technology, and consumer expos",
      "Ground-level loading access and registration foyer",
      "Hire the hall alone, or ask Zamra about event coordination"
    ],
    primaryImg: "/img/webp/gallery-16.webp",
    primaryAlt: "Multi-stall trade exhibition at Zamra",
    secondaryImg: "/img/webp/gallery-12.webp",
    secondaryAlt: "Exhibition booth inside Zamra exhibition hall",
    tertiaryImg: "/img/webp/gallery-14.webp",
    tertiaryAlt: "Display aisles at Zamra exhibition hall",
    tourHref: "/contact?service=site-visit&occasion=exhibition&space=exhibition-hall#enquiry-form",
    galleryHref: "/gallery?occasion=exhibitions"
  }
] as const;

export function OccasionTransformer() {
  const [activeKey, setActiveKey] = useState<string>("weddings");
  const current = WORLDS.find((w) => w.key === activeKey) ?? WORLDS[0];

  return (
    <section
      className="py-24 sm:py-32 bg-zamra-subtle border-y border-zamra-border transition-colors"
      aria-labelledby="transformer-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header + Soft Pill Switcher */}
        <div className="space-y-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
              One Venue, Many Occasions
            </span>
            <h2
              id="transformer-heading"
              className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
            >
              Spaces suited to weddings, family events, conferences and exhibitions
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-zamra-surface border border-zamra-border shadow-card"
            role="tablist"
            aria-label="Select event format"
          >
            {WORLDS.map((world) => {
              const active = world.key === activeKey;
              return (
                <button
                  key={world.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveKey(world.key)}
                  className={`min-h-[40px] px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all ${
                    active
                      ? "bg-[#121212] text-zamra-gold-light shadow-sm"
                      : "text-zamra-muted hover:text-zamra-text"
                  }`}
                >
                  {world.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Photography + Modular Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* Left 7 Cols: Bento Photography Collage */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-4">
              <div className="col-span-12 relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#121212] shadow-card">
                <Image
                  src={current.primaryImg}
                  alt={current.primaryAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-[#121212]/75 backdrop-blur-md border border-white/15 text-xs font-medium text-zamra-gold-light">
                  {current.moodBadge}
                </div>
              </div>
              <div className="col-span-6 relative aspect-[3/2] rounded-2xl overflow-hidden bg-[#121212] shadow-card">
                <Image
                  src={current.secondaryImg}
                  alt={current.secondaryAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                  style={
                    current.secondaryImg.includes("chandelier-gala-banquet")
                      ? { objectPosition: "50% 62%" }
                      : undefined
                  }
                />
              </div>
              <div className="col-span-6 relative aspect-[3/2] rounded-2xl overflow-hidden bg-[#121212] shadow-card">
                <Image
                  src={current.tertiaryImg}
                  alt={current.tertiaryAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right 5 Cols: Elevated Modular Info Card */}
            <div className="lg:col-span-5 rounded-2xl bg-zamra-surface border border-zamra-border p-7 sm:p-9 shadow-card flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <h3 className="font-display text-3xl sm:text-4xl font-medium text-zamra-text leading-[1.14] tracking-[-0.015em]">
                  {current.title}
                </h3>
                <p className="text-zamra-muted text-sm sm:text-[15px] leading-relaxed">
                  {current.description}
                </p>

                {/* 3 Modular Stat Tiles */}
                <div className="grid grid-cols-3 gap-2.5">
                  {current.stats.map((st) => (
                    <div
                      key={st.label}
                      className="rounded-xl bg-zamra-subtle border border-zamra-border p-3"
                    >
                      <div className="text-[11px] text-zamra-muted font-medium">
                        {st.label}
                      </div>
                      <div className="font-num text-base sm:text-lg font-bold text-zamra-text mt-0.5 tracking-tight">
                        {st.value}
                      </div>
                    </div>
                  ))}
                </div>

                <ul className="space-y-2.5 text-sm text-zamra-text pt-1">
                  {current.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-zamra-gold/15 text-zamra-gold-deep inline-flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-zamra-border">
                <Link
                  href={current.tourHref}
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-[13px] font-semibold shadow-gold transition-all"
                >
                  <span>Book a Venue Tour</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href={current.galleryHref}
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full border border-zamra-border hover:border-zamra-gold text-zamra-text text-[13px] font-medium transition-colors"
                >
                  <span>View Gallery</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
