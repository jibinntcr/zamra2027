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
    moodBadge: "Grand Celebrations",
    title: "Monumental stages and effortless flow for weddings.",
    description:
      "Guests arrive beneath a covered porte-cochère, take their seats in a 100% pillarless air-conditioned auditorium framed by twin LED walls, and walk straight onto the 800-seat banquet floor on the same ground level without climbing a single stair.",
    stats: [
      { label: "Seated", value: "Up to 3,500" },
      { label: "Dining / Sitting", value: "~800 Guests" },
      { label: "Bridal Suites", value: "AC + Lockers" }
    ],
    highlights: [
      "Bespoke in-house stage decoration & chandelier styling available",
      "Private stage-side bridal & groom AC dressing rooms with lockers",
      "Same-level dining pavilion suited to traditional sadhya or gala buffets"
    ],
    primaryImg: "/img/celebrations/royal-gold-stage.webp",
    primaryAlt: "Wedding stage and twin LED screens at Zamra International",
    secondaryImg: "/img/celebrations/golden-lattice-chandeliers.webp",
    secondaryAlt: "Gold lattice stage and crystal chandeliers at Zamra International",
    tertiaryImg: "/img/celebrations/draped-banquet-pavilion.webp",
    tertiaryAlt: "Same-level dining area at Zamra International",
    tourHref: "/contact?service=site-visit&occasion=wedding#enquiry-form",
    galleryHref: "/gallery?occasion=weddings"
  },
  {
    key: "conferences",
    tabLabel: "Conferences & Summits",
    moodBadge: "Conventions & Plenaries",
    title: "Commanding sightlines for summits and medical congresses.",
    description:
      "Positioned at GS Park, Kinfra—minutes from Government Medical College, CUSAT, NUALS, and Kalamassery Metro—Zamra pairs unobstructed plenary seating with VIP front-row lounges, backstage speaker green rooms, and punctual same-floor dining.",
    stats: [
      { label: "Auditorium", value: "Up to 3,500" },
      { label: "Front Row", value: "VIP Lounges" },
      { label: "Breakout Wing", value: "Mini Hall" }
    ],
    highlights: [
      "Twin high-definition LED presentation walls & acoustic ceiling treatment",
      "Private air-conditioned speaker & protocol green rooms flanking the stage",
      "Fast approach from Kalamassery Metro, NH 544 & Cochin Airport (COK)"
    ],
    primaryImg: "/img/webp/gallery-09.webp",
    primaryAlt: "Speaker addressing delegates across Zamra’s pillarless convention hall",
    secondaryImg: "/img/webp/gallery-04.webp",
    secondaryAlt: "Front-row VIP lounge seating at Zamra",
    tertiaryImg: "/img/webp/carousel-2.webp",
    tertiaryAlt: "Pillarless auditorium and twin presentation screens at Zamra",
    tourHref: "/contact?service=site-visit&occasion=conference#enquiry-form",
    galleryHref: "/gallery?occasion=conferences"
  },
  {
    key: "exhibitions",
    tabLabel: "Exhibitions & Trade Fairs",
    moodBadge: "B2B & Public Expos",
    title: "A column-free pavilion engineered for heavy-footfall expos.",
    description:
      "Our open exhibition floor adapts cleanly for multi-stall B2B trade shows, medical and engineering exhibitions, and consumer expos—supported by ground-level loading access, registration concourse, and full diesel generator redundancy.",
    stats: [
      { label: "Floor Grid", value: "Pillarless" },
      { label: "Campus Parking", value: "500+ Cars" },
      { label: "HVAC & Power", value: "Full Backup" }
    ],
    highlights: [
      "Hosts medical, apparel, lifestyle, engineering, and consumer trade fairs",
      "Direct ground-level loading access for fast booth fabrication",
      "Book the exhibition floor standalone or with Zamra day-of coordination"
    ],
    primaryImg: "/img/webp/gallery-13.webp",
    primaryAlt: "Exhibition display aisles inside Zamra exhibition hall",
    secondaryImg: "/img/webp/gallery-15.webp",
    secondaryAlt: "Finished exhibition stalls at Zamra International",
    tertiaryImg: "/img/webp/gallery-12.webp",
    tertiaryAlt: "Exhibition booth inside Zamra exhibition hall",
    tourHref: "/contact?service=site-visit&occasion=exhibition&space=exhibition-hall#enquiry-form",
    galleryHref: "/gallery?occasion=exhibitions"
  },
  {
    key: "intimate",
    tabLabel: "Pre-Wedding & Mini Hall",
    moodBadge: "Boutique Gatherings",
    title: "Refined proportions for engagements and executive sessions.",
    description:
      "The Mini Hall hosts engagements, pre-wedding celebrations, family milestones, and executive workshops (~150–250 guests*) with central air conditioning, optional stage styling, and full access to the 500+ car campus forecourt.",
    stats: [
      { label: "Boutique Wing", value: "Mini Hall" },
      { label: "Ideal Scale", value: "~150–250*" },
      { label: "Stage Décor", value: "In-House Team" }
    ],
    highlights: [
      "Proportioned so intimate gatherings feel warm, full, and celebratory",
      "Serves standalone or as a parallel conference breakout studio",
      "Hire the space alone, or pair with Zamra decoration and management"
    ],
    primaryImg: "/img/webp/gallery-01.webp",
    primaryAlt: "Warm gold and ivory banquet table setup at Zamra International",
    secondaryImg: "/img/celebrations/chandelier-gala-banquet.webp",
    secondaryAlt: "Chandelier banquet dining setup at Zamra International",
    tertiaryImg: "/img/webp/gallery-06.webp",
    tertiaryAlt: "Catering and buffet counter setup inside Zamra dining hall",
    tourHref: "/contact?service=site-visit&occasion=celebration&space=mini-hall#enquiry-form",
    galleryHref: "/gallery?occasion=weddings"
  }
] as const;

export function OccasionTransformer() {
  const [activeKey, setActiveKey] = useState<string>("weddings");
  const current = WORLDS.find((w) => w.key === activeKey) ?? WORLDS[0];

  return (
    <section
      className="py-24 sm:py-32 bg-[#11100E] zamra-jaali-pattern text-white border-y border-[#C9A227]/25 overflow-hidden"
      aria-labelledby="transformer-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header + Architectural Underline Tab Bar */}
        <div className="space-y-8">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
              <span className="zamra-eyebrow text-zamra-gold-light">
                Curated Event Worlds
              </span>
            </div>
            <h2
              id="transformer-heading"
              className="font-display text-4xl sm:text-5xl font-medium leading-[1.06] tracking-[-0.02em] text-white"
            >
              One landmark campus,{" "}
              <span className="italic font-normal gold-text-gradient">
                tailored to every occasion.
              </span>
            </h2>
          </div>

          <div
            className="flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar border-b border-white/15"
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
                  className={`relative shrink-0 pb-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "text-zamra-gold-light"
                      : "text-white/55 hover:text-white/90"
                  }`}
                >
                  <span>{world.tabLabel}</span>
                  {active ? (
                    <motion.span
                      layoutId="zamra-world-tab-line"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-zamra-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Spread + Specification Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
          >
            {/* Left 7 Cols: Architectural 3-Image Spread */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-3.5">
              <div className="col-span-12 relative aspect-[16/9.8] rounded-[6px] overflow-hidden bg-[#181613] border border-white/10">
                <Image
                  src={current.primaryImg}
                  alt={current.primaryAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 px-3.5 py-1 rounded-[4px] bg-[#11100E]/85 backdrop-blur-md border border-[#C9A227]/35 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zamra-gold-light">
                  {current.moodBadge}
                </div>
              </div>
              <div className="col-span-6 relative aspect-[3/2] rounded-[6px] overflow-hidden bg-[#181613] border border-white/10">
                <Image
                  src={current.secondaryImg}
                  alt={current.secondaryAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                  style={
                    current.secondaryImg.includes("chandelier-gala-banquet")
                      ? { objectPosition: "50% 62%" }
                      : undefined
                  }
                />
              </div>
              <div className="col-span-6 relative aspect-[3/2] rounded-[6px] overflow-hidden bg-[#181613] border border-white/10">
                <Image
                  src={current.tertiaryImg}
                  alt={current.tertiaryAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right 5 Cols: Obsidian & Gold Editorial Ledger */}
            <div className="lg:col-span-5 rounded-[8px] bg-[#181613]/95 border border-[#C9A227]/30 p-7 sm:p-9 flex flex-col justify-between space-y-7">
              <div className="space-y-5">
                <h3 className="font-display text-3xl sm:text-[2.2rem] font-medium text-white leading-[1.12] tracking-[-0.015em]">
                  {current.title}
                </h3>
                <p className="text-white/75 text-sm sm:text-[15px] leading-relaxed">
                  {current.description}
                </p>

                {/* 3-Column Hairline Spec Row */}
                <div className="grid grid-cols-3 divide-x divide-white/15 border-y border-white/15 py-4">
                  {current.stats.map((st, idx) => (
                    <div
                      key={st.label}
                      className={idx === 0 ? "pr-3" : idx === 1 ? "px-3" : "pl-3"}
                    >
                      <div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white/55">
                        {st.label}
                      </div>
                      <div className="font-num text-base sm:text-lg font-bold text-zamra-gold-light mt-0.5 tracking-tight">
                        {st.value}
                      </div>
                    </div>
                  ))}
                </div>

                <ul className="space-y-2.5 text-sm text-white/85 pt-1">
                  {current.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-[4px] bg-zamra-gold/15 border border-zamra-gold/35 text-zamra-gold-light inline-flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </span>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-white/10">
                <Link
                  href={current.tourHref}
                  className="zamra-enquire-btn inline-flex items-center gap-2 min-h-[46px] px-6 rounded-[4px] text-[#11100E] text-xs font-bold uppercase tracking-[0.14em]"
                >
                  <span className="relative z-10">Schedule Walkthrough</span>
                  <ArrowUpRight className="w-4 h-4 relative z-10" />
                </Link>
                <Link
                  href={current.galleryHref}
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-[4px] border border-white/20 hover:border-zamra-gold text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>View Photos</span>
                  <ArrowRight className="w-3.5 h-3.5 text-zamra-gold-light" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
