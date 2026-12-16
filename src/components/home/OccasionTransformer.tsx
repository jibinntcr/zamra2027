"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const WORLDS = [
  {
    key: "weddings",
    index: "01",
    tabLabel: "Weddings & Receptions",
    eyebrow: "Warm Celebration Atmosphere",
    title: "Dressed in golden light, florals, and family warmth.",
    description:
      "Three thousand well-wishers arrive beneath a rain-sheltered canopy, step into a cool auditorium where twin LED walls frame your stage—and walk straight onto the 800-seat dining floor without climbing a single stair.",
    stats: [
      { label: "Auditorium", value: "Up to 3,500" },
      { label: "Same-Level Feast", value: "~800 / Sitting" },
      { label: "Bridal Sanctuary", value: "AC + Lockers" }
    ],
    highlights: [
      "Nikah, Vivaham, Betrothals & Grand Evening Receptions",
      "Soaring coffered ceiling for floral chandeliers & indoor crane shots",
      "Sadhya rows or live timber-pergola buffet counters on the same floor"
    ],
    primaryImg: "/img/celebrations/royal-gold-stage.webp",
    primaryAlt: "Royal chandelier wedding stage and illuminated golden steps at Zamra",
    secondaryImg: "/img/celebrations/wedding-confetti-moment.webp",
    secondaryAlt: "Wedding couple celebrating beneath confetti shower and floral chandelier",
    tertiaryImg: "/img/celebrations/draped-banquet-pavilion.webp",
    tertiaryAlt: "Chandelier-draped reception banquet pavilion and live buffet hospitality at Zamra",
    enquiryHref: "/contact?service=venue-and-events&occasion=wedding#enquiry-form",
    enquiryLabel: "Plan a Wedding",
    galleryHref: "/gallery?occasion=weddings"
  },
  {
    key: "intimate",
    index: "02",
    tabLabel: "Pre-Wedding & Milestones",
    eyebrow: "Boutique Intimacy • The Mini Hall",
    title: "Intimate scale with the full poise of a five-star campus.",
    description:
      "Not every occasion calls for 3,000 seats. Our wave-baffled Mini Hall and tailored banquet partitions host engagements, haldi and mehendi nights, family anniversaries, and musical evenings with effortless 500+ car parking.",
    stats: [
      { label: "Dedicated Space", value: "The Mini Hall" },
      { label: "Acoustics & HVAC", value: "100% Central" },
      { label: "Production", value: "Boutique Stage" }
    ],
    highlights: [
      "Custom pastel floral arches, lounge seating & candlelit dining",
      "Private dressing & green room access for immediate family",
      "Book the hall alone or ask Zamra’s planners to style every detail"
    ],
    primaryImg: "/img/celebrations/mini-hall-boutique-stage.webp",
    primaryAlt: "Boutique floral arch stage inside The Mini Hall at Zamra International",
    secondaryImg: "/img/celebrations/chandelier-gala-banquet.webp",
    secondaryAlt: "Crystal Chiavari gala dining beneath radial draped chandelier canopy",
    tertiaryImg: "/img/celebrations/blossom-welcome-promenade.webp",
    tertiaryAlt: "Blossom-lined welcome mocktail bar at Zamra International",
    enquiryHref: "/contact?service=venue-and-events&occasion=celebration&space=mini-hall#enquiry-form",
    enquiryLabel: "Plan a Milestone",
    galleryHref: "/gallery?occasion=weddings"
  },
  {
    key: "conferences",
    index: "03",
    tabLabel: "Conferences & Summits",
    eyebrow: "Composed Executive Precision",
    title: "Protocol-ready command for congresses and convocations.",
    description:
      "Positioned in North Kalamassery beside Government Medical College and minutes from CUSAT and NUALS, Zamra delivers unobstructed sightlines, front-row VIP leather lounges, and rapid single-level delegate dining.",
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
    enquiryHref: "/contact?service=venue-and-events&occasion=conference#enquiry-form",
    enquiryLabel: "Request Summit RFP",
    galleryHref: "/gallery?occasion=conferences"
  },
  {
    key: "exhibitions",
    index: "04",
    tabLabel: "Exhibitions & Trade Fairs",
    eyebrow: "Pillarless Commercial Arena",
    title: "An unbroken marble canvas engineered for high-footfall trade.",
    description:
      "The column-free floor reconfigures into multi-aisle B2B and consumer expos supporting custom retail pavilions, overhead track spotlighting, ground-level cargo load-in, and heavy-duty generator backup.",
    stats: [
      { label: "Floor Geometry", value: "Pillarless" },
      { label: "Visitor Parking", value: "500+ Cars" },
      { label: "Power & Chiller", value: "100% Backup" }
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
    enquiryHref: "/contact?service=venue-and-events&occasion=exhibition&space=exhibition-hall#enquiry-form",
    enquiryLabel: "Inquire Expo Floor",
    galleryHref: "/gallery?occasion=exhibitions"
  }
] as const;

export function OccasionTransformer() {
  const [activeKey, setActiveKey] = useState<string>("weddings");
  const current = WORLDS.find((w) => w.key === activeKey) ?? WORLDS[0];
  const isExecutive = current.key === "conferences" || current.key === "exhibitions";

  return (
    <section
      className={`relative py-24 sm:py-32 transition-colors duration-700 ${
        isExecutive ? "bg-zamra-slate" : "bg-zamra-obsidian"
      } text-zamra-ivory`}
      aria-labelledby="transformer-heading"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-zamra-gold">
              <span className="w-7 h-px bg-zamra-gold" />
              <span>One Campus, Four Worlds</span>
            </div>
            <h2
              id="transformer-heading"
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.05] tracking-[-0.015em]"
            >
              See how Zamra transforms around{" "}
              <span className="italic text-zamra-gold">your occasion.</span>
            </h2>
          </div>
          <p className="text-sm text-zamra-ivory/60 max-w-sm">
            Select your event format below to inspect real photography, spatial
            capacities, and production capabilities.
          </p>
        </div>

        {/* Clean Architectural Hairline Tab Bar */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 border-b border-white/10 mb-14"
          role="tablist"
          aria-label="Select occasion type"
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
                className={`relative text-left py-5 px-3 sm:px-5 transition-colors focus:outline-none border-b-2 ${
                  active
                    ? "border-zamra-gold text-zamra-ivory bg-white/[0.03]"
                    : "border-transparent text-zamra-ivory/45 hover:text-zamra-ivory/80"
                }`}
              >
                <span
                  className={`block text-[10px] font-mono tracking-widest mb-1 ${
                    active ? "text-zamra-gold" : "text-zamra-ivory/35"
                  }`}
                >
                  {world.index}
                </span>
                <span className="block text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em]">
                  {world.tabLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Lookbook Spread */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
          >
            {/* Left 7 Cols: Crisp Gallery Frames */}
            <div className="lg:col-span-7 grid grid-cols-12 gap-3">
              <div className="col-span-12 relative aspect-[16/10] rounded-[6px] overflow-hidden bg-zamra-noir border border-white/10">
                <Image
                  src={current.primaryImg}
                  alt={current.primaryAlt}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div className="col-span-6 relative aspect-[3/2] rounded-[6px] overflow-hidden bg-zamra-noir border border-white/10">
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
              <div className="col-span-6 relative aspect-[3/2] rounded-[6px] overflow-hidden bg-zamra-noir border border-white/10">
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

            {/* Right 5 Cols: Editorial Story & Architectural Spec Table */}
            <div className="lg:col-span-5 space-y-7 lg:pt-2">
              <div className="space-y-3">
                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-zamra-gold">
                  {current.eyebrow}
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-medium text-zamra-ivory leading-[1.12]">
                  {current.title}
                </h3>
                <p className="text-zamra-ivory/70 text-sm sm:text-[15px] leading-relaxed">
                  {current.description}
                </p>
              </div>

              {/* Hairline Architectural Specs */}
              <div className="grid grid-cols-3 divide-x divide-white/10 border-y border-white/10 py-5">
                {current.stats.map((st, i) => (
                  <div key={st.label} className={i === 0 ? "pr-3" : "px-3.5"}>
                    <div className="text-[10px] uppercase tracking-[0.16em] text-zamra-ivory/45">
                      {st.label}
                    </div>
                    <div className="font-display text-xl sm:text-2xl font-semibold text-zamra-gold mt-1">
                      {st.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Clean Editorial List */}
              <ul className="space-y-3 text-sm text-zamra-ivory/80">
                {current.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-zamra-gold shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href={current.enquiryHref}
                  className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.15em] transition-colors"
                >
                  <span>{current.enquiryLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href={current.galleryHref}
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-[4px] border border-white/20 hover:border-zamra-gold text-zamra-ivory text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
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
