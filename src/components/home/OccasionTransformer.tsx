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
    moodBadge: "Warm Celebration Atmosphere",
    title: "Dressed in golden light, florals, and family warmth.",
    description:
      "Three thousand well-wishers arrive under a rain-sheltered canopy, step into a cool auditorium where twin LED walls frame your floral stage—and move straight onto the 800-seat banquet floor without climbing a single stair.",
    stats: [
      { label: "Ceremony Seating", value: "Up to 3,500" },
      { label: "Same-Level Feast", value: "~800 / Sitting" },
      { label: "Bridal Sanctuary", value: "AC + Lockers" }
    ],
    highlights: [
      "Nikah, Vivaham, Betrothals & Grand Evening Receptions",
      "High coffered ceiling for suspended florals & indoor crane shots",
      "Traditional sadhya rows or artisanal timber-pergola live buffets"
    ],
    primaryImg: "/img/celebrations/royal-gold-stage.webp",
    primaryAlt: "Royal chandelier wedding stage and illuminated golden steps at Zamra",
    secondaryImg: "/img/celebrations/wedding-confetti-moment.webp",
    secondaryAlt: "Wedding couple celebrating beneath confetti shower and floral chandelier",
    tertiaryImg: "/img/celebrations/draped-banquet-pavilion.webp",
    tertiaryAlt: "Chandelier-draped reception banquet pavilion and live buffet hospitality at Zamra",
    tourHref: "/contact?service=site-visit&occasion=wedding#enquiry-form",
    galleryHref: "/gallery?occasion=weddings"
  },
  {
    key: "intimate",
    tabLabel: "Pre-Wedding & Mini Hall",
    moodBadge: "Boutique Intimacy",
    title: "Intimate celebrations with five-star campus poise.",
    description:
      "Our wave-baffled Mini Hall and tailored banquet partitions host engagements, haldi and mehendi evenings, milestone birthdays, and family dinners with private dressing access and 500+ car parking.",
    stats: [
      { label: "Boutique Venue", value: "The Mini Hall" },
      { label: "Climate & Sound", value: "Wave Baffles" },
      { label: "Event Styling", value: "Custom Stage" }
    ],
    highlights: [
      "Pastel floral arches, lounge seating & warm candlelit dining",
      "On-site AC dressing suites for immediate family elders & hosts",
      "Hire the space alone or ask Zamra’s planners to style every detail"
    ],
    primaryImg: "/img/celebrations/mini-hall-boutique-stage.webp",
    primaryAlt: "Boutique floral arch stage inside The Mini Hall at Zamra International",
    secondaryImg: "/img/celebrations/chandelier-gala-banquet.webp",
    secondaryAlt: "Crystal Chiavari gala dining beneath radial draped chandelier canopy",
    tertiaryImg: "/img/celebrations/blossom-welcome-promenade.webp",
    tertiaryAlt: "Blossom-lined welcome mocktail bar at Zamra International",
    tourHref: "/contact?service=site-visit&occasion=celebration&space=mini-hall#enquiry-form",
    galleryHref: "/gallery?occasion=weddings"
  },
  {
    key: "conferences",
    tabLabel: "Conferences & Summits",
    moodBadge: "Composed Executive Precision",
    title: "Protocol-ready command for congresses and convocations.",
    description:
      "Adjacent to Government Medical College and minutes from CUSAT and NUALS in North Kalamassery, Zamra delivers unobstructed sightlines, camel-leather VIP front lounges, and rapid single-level delegate dining.",
    stats: [
      { label: "Plenary Theatre", value: "Up to 3,500" },
      { label: "Front Protocol", value: "VIP Lounges" },
      { label: "Breakout Track", value: "Mini Hall" }
    ],
    highlights: [
      "Twin high-definition presentation LED walls & clear podium acoustics",
      "Speaker holding green rooms & organiser secretariat suites",
      "Direct Metro, NH 544 & Cochin International Airport connectivity"
    ],
    primaryImg: "/img/webp/gallery-08.webp",
    primaryAlt: "Thousands of delegates attending a live convention at Zamra",
    secondaryImg: "/img/webp/gallery-09.webp",
    secondaryAlt: "Keynote speaker at the main podium addressing delegates",
    tertiaryImg: "/img/webp/gallery-04.webp",
    tertiaryAlt: "Camel leather VIP lounge seating in the front row",
    tourHref: "/contact?service=site-visit&occasion=conference#enquiry-form",
    galleryHref: "/gallery?occasion=conferences"
  },
  {
    key: "exhibitions",
    tabLabel: "Exhibitions & Trade Fairs",
    moodBadge: "Pillarless Commercial Arena",
    title: "An unbroken marble canvas built for high-footfall trade.",
    description:
      "The column-free floor reconfigures rapidly into multi-aisle B2B and consumer expos supporting custom retail pavilions, overhead track spotlighting, ground-level cargo load-in, and heavy-duty generator backup.",
    stats: [
      { label: "Floor Geometry", value: "100% Pillarless" },
      { label: "Visitor Parking", value: "500+ Cars" },
      { label: "Power & HVAC", value: "Full Backup" }
    ],
    highlights: [
      "Proven host for apparel, textile, medical, lifestyle & tech expos",
      "Dedicated booth electrical distribution & registration foyer",
      "Optional booth fabrication & turnkey expo management by Zamra"
    ],
    primaryImg: "/img/webp/gallery-16.webp",
    primaryAlt: "Panorama of multi-stall B2B trade exhibition at Zamra",
    secondaryImg: "/img/webp/gallery-12.webp",
    secondaryAlt: "Custom LED-lit timber retail booth at Zamra exhibition hall",
    tertiaryImg: "/img/webp/gallery-14.webp",
    tertiaryAlt: "Spotlighted commercial display aisles at Zamra expo",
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
              One Campus, Four Worlds
            </span>
            <h2
              id="transformer-heading"
              className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
            >
              See how the same landmark shifts mood for every occasion.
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
                      <div className="font-display text-lg sm:text-xl font-semibold text-zamra-text mt-0.5">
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
                  <span>Book Private Tour</span>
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
