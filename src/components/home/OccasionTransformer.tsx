"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";

const WORLDS = [
  {
    key: "weddings",
    tabLabel: "Weddings & Receptions",
    moodBadge: "Warm Celebration Atmosphere",
    themeBg: "from-[#21170A] via-[#15100A] to-[#0B0A09]",
    title: "Dressed in golden light, florals, and family warmth.",
    description:
      "Imagine 3,000 well-wishers arriving under a rain-sheltered canopy, stepping into a cool fragrance-filled hall with twin LED walls framing your floral stage—and walking straight onto the 800-seat banquet floor without climbing a single stair.",
    stats: [
      { label: "Ceremony Seating", value: "Up to 3,500" },
      { label: "Same-Level Banquet", value: "~800 / Sitting" },
      { label: "Bridal Suites", value: "AC + Lockers" }
    ],
    bullets: [
      "Multi-faith Kerala weddings: Nikah, Vivaham, Betrothals & Evening Receptions",
      "High ceiling clearance for aerial drone & jib-crane cinematography",
      "Artisanal timber-pergola live buffet stations & sadhya layouts"
    ],
    primaryImg: "/img/celebrations/royal-gold-stage.webp",
    primaryAlt: "Royal chandelier wedding stage and illuminated golden steps at Zamra",
    secondaryImg: "/img/celebrations/wedding-confetti-moment.webp",
    secondaryAlt: "Wedding couple celebrating beneath confetti shower and floral chandelier",
    tertiaryImg: "/img/celebrations/draped-banquet-pavilion.webp",
    tertiaryAlt: "Chandelier-draped reception banquet pavilion and live buffet hospitality at Zamra",
    enquiryHref: "/contact?service=venue-and-events&occasion=wedding#enquiry-form",
    galleryHref: "/gallery?occasion=weddings"
  },
  {
    key: "conferences",
    tabLabel: "Conferences & Plenaries",
    moodBadge: "Composed Executive Precision",
    themeBg: "from-[#101620] via-[#0E1218] to-[#0B0A09]",
    title: "Protocol-ready command for conventions and convocations.",
    description:
      "Steps from Government Medical College, CUSAT, and NUALS in North Kalamassery, Zamra hosts national medical congresses, university convocations, and corporate town halls with dignitary lounge seating and zero sightline obstructions.",
    stats: [
      { label: "Plenary Theatre", value: "Up to 3,500" },
      { label: "VIP Front Lounge", value: "Leather Sofas" },
      { label: "Breakout Space", value: "Mini Hall" }
    ],
    bullets: [
      "Clear stage podium sightlines & twin high-definition presentation LED walls",
      "VIP speaker holding green rooms & organiser secretariat suites",
      "High-volume delegate lunch turnarounds on the same floor"
    ],
    primaryImg: "/img/webp/gallery-08.webp",
    primaryAlt: "Thousands of delegates attending a live convention at Zamra",
    secondaryImg: "/img/webp/gallery-09.webp",
    secondaryAlt: "Keynote speaker at the main podium addressing delegates",
    tertiaryImg: "/img/webp/gallery-04.webp",
    tertiaryAlt: "Camel leather VIP lounge seating in the front row",
    enquiryHref: "/contact?service=venue-and-events&occasion=conference#enquiry-form",
    galleryHref: "/gallery?occasion=conferences"
  },
  {
    key: "exhibitions",
    tabLabel: "Trade Exhibitions & Expos",
    moodBadge: "Architectural Trade Floor",
    themeBg: "from-[#14171A] via-[#101214] to-[#0B0A09]",
    title: "A pillarless commercial canvas built for high-footfall expos.",
    description:
      "Watch the auditorium transform into a gleaming, column-free marble trade arena supporting custom-built retail pavilions, overhead track spotlighting, digital totems, and uninterrupted generator backup for multi-day B2B & consumer fairs.",
    stats: [
      { label: "Floor Geometry", value: "100% Pillarless" },
      { label: "Visitor Parking", value: "500+ Cars" },
      { label: "Power Redundancy", value: "Heavy-Duty Gen" }
    ],
    bullets: [
      "Proven host for apparel, textile, medical, lifestyle & tech exhibitions",
      "Ground-level cargo load-in & wide B2B buyer circulation aisles",
      "Strategic highway & Kalamassery Metro access from Cochin Airport"
    ],
    primaryImg: "/img/webp/gallery-16.webp",
    primaryAlt: "Panorama of multi-stall B2B trade exhibition at Zamra",
    secondaryImg: "/img/webp/gallery-12.webp",
    secondaryAlt: "Custom LED-lit timber retail booth at Zamra exhibition hall",
    tertiaryImg: "/img/webp/gallery-14.webp",
    tertiaryAlt: "Spotlighted commercial display aisles at Zamra expo",
    enquiryHref: "/contact?service=venue-and-events&occasion=exhibition#enquiry-form",
    galleryHref: "/gallery?occasion=exhibitions"
  }
] as const;

export function OccasionTransformer() {
  const [activeKey, setActiveKey] = useState<string>("weddings");
  const current = WORLDS.find((w) => w.key === activeKey) ?? WORLDS[0];

  return (
    <section
      className={`relative py-24 sm:py-28 bg-gradient-to-b ${current.themeBg} text-zamra-ivory transition-colors duration-700 overflow-hidden`}
      aria-labelledby="transformer-heading"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,54,0.12),transparent_55%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header + Mood Switcher Pills (Zero Clipping Across Desktop, Tablet & Mobile) */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-zamra-gold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>One Landmark, Infinite Transformations</span>
            </div>
            <h2
              id="transformer-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold leading-[1.08]"
            >
              See how the same hall shifts mood for every occasion.
            </h2>
          </div>

          <div
            className="flex flex-wrap sm:inline-flex w-full sm:w-auto gap-2 p-1.5 rounded-2xl bg-white/[0.06] border border-zamra-gold/30 shrink-0"
            role="tablist"
            aria-label="Select event atmosphere"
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
                  className={`flex-1 sm:flex-initial min-h-[44px] px-4 sm:px-5 py-2.5 rounded-xl text-[11px] sm:text-xs font-bold uppercase tracking-[0.09em] whitespace-nowrap transition-all ${
                    active
                      ? "bg-zamra-gold text-zamra-obsidian shadow-gold"
                      : "text-zamra-ivory/80 hover:text-zamra-ivory hover:bg-white/5"
                  }`}
                >
                  {world.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Asymmetric Triptych + Editorial Story */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            {/* Left 7 Cols: 3-Photo Editorial Collage */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-3.5">
              <div className="col-span-12 relative aspect-[16/10] rounded-2xl overflow-hidden border border-zamra-gold/30 shadow-luxe bg-zamra-obsidian">
                <Image
                  src={current.primaryImg}
                  alt={current.primaryAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-zamra-obsidian/80 backdrop-blur-md border border-zamra-gold/40 text-[11px] font-bold uppercase tracking-widest text-zamra-gold">
                  {current.moodBadge}
                </div>
              </div>
              <div className="col-span-6 relative aspect-[3/2] rounded-2xl overflow-hidden border border-zamra-gold/20 bg-zamra-obsidian">
                <Image
                  src={current.secondaryImg}
                  alt={current.secondaryAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 50vw, 28vw"
                  className="object-cover"
                />
              </div>
              <div className="col-span-6 relative aspect-[3/2] rounded-2xl overflow-hidden border border-zamra-gold/20 bg-zamra-obsidian">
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

            {/* Right 5 Cols: Specs & Actions */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-zamra-ivory leading-tight">
                {current.title}
              </h3>
              <p className="text-zamra-ivory/75 text-sm sm:text-base leading-relaxed">
                {current.description}
              </p>

              <div className="grid grid-cols-3 gap-3 py-4 px-4 rounded-2xl bg-white/[0.04] border border-zamra-gold/25">
                {current.stats.map((st) => (
                  <div key={st.label}>
                    <div className="text-[11px] uppercase tracking-wider text-zamra-ivory/55">
                      {st.label}
                    </div>
                    <div className="font-display text-xl sm:text-2xl font-bold text-zamra-gold mt-0.5">
                      {st.value}
                    </div>
                  </div>
                ))}
              </div>

              <ul className="space-y-2.5 text-sm text-zamra-ivory/85">
                {current.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-zamra-gold shrink-0 mt-1" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={current.enquiryHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.12em] transition-all"
                >
                  <span>Plan This Occasion</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={current.galleryHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-zamra-gold/40 hover:border-zamra-gold text-zamra-ivory text-xs font-semibold uppercase tracking-[0.12em] transition-all"
                >
                  <span>View Photos</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
