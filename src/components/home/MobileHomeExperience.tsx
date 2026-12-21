"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { ZAMRA_BRAND } from "@/data/zamra-data";

/**
 * 5 symmetrically aligned Instagram-style Gold-Ringed Highlights (Gallery is already in the bottom dock!)
 * Zero horizontal edge clipping on any mobile screen.
 */
const HIGHLIGHTS = [
  {
    label: "Weddings",
    href: "/events",
    img: "/img/zamra-stages/sculptural-gold-wave-stage.webp"
  },
  {
    label: "Main Hall",
    href: "/venue#main-hall",
    img: "/img/celebrations/royal-gold-stage.webp"
  },
  {
    label: "Banquet",
    href: "/venue#dining-hall",
    img: "/img/celebrations/draped-banquet-pavilion.webp"
  },
  {
    label: "Décor",
    href: "/events#engagement-modes",
    img: "/img/zamra-stages/champagne-mughlai-arches.webp"
  },
  {
    label: "Green Rooms",
    href: "/rooms",
    img: "/img/celebrations/zamra-grand-facade-4k.webp"
  }
] as const;

const MOBILE_SPACES = [
  {
    slug: "main-hall",
    tab: "Main Hall",
    name: "Main Convention Hall",
    badge: "Up to 3,500 Seated",
    meta: "5,250 Floating* • Twin HD LED Walls",
    sub: "100% pillarless air-conditioned auditorium with wide elevated stage and VIP front-row lounges.",
    img: "/img/celebrations/royal-gold-stage.webp",
    href: "/venue#main-hall"
  },
  {
    slug: "dining-hall",
    tab: "Banquet",
    name: "Step-Free Dining Hall",
    badge: "~800 / Sitting",
    meta: "Same Ground Level • Zero Stairs",
    sub: "Air-conditioned banquet pavilion right beside the main auditorium for effortless sadhya and buffet dining.",
    img: "/img/celebrations/draped-banquet-pavilion.webp",
    href: "/venue#dining-hall"
  },
  {
    slug: "mini-hall",
    tab: "Mini Hall",
    name: "The Mini Hall",
    badge: "~150–250 Guests*",
    meta: "Acoustic Ceiling • Central AC",
    sub: "Warm, boutique proportions tailored for engagements, pre-wedding ceremonies, and executive seminars.",
    img: "/img/zamra-stages/sage-gold-lantern-arches.webp",
    href: "/venue#mini-hall"
  },
  {
    slug: "exhibition-hall",
    tab: "Expo Floor",
    name: "Pillarless Exhibition Hall",
    badge: "5,000+ Visitors*",
    meta: "Ground Loading • Full Backup",
    sub: "Open column-free floor engineered for multi-stall B2B trade shows, consumer expos, and launches.",
    img: "/img/webp/gallery-13.webp",
    href: "/venue#exhibition-hall"
  }
] as const;

const MOBILE_SERVICES = [
  {
    icon: Building2,
    title: "Venue Hire",
    sub: "Pillarless AC halls, dining & 500+ parking",
    href: "/venue"
  },
  {
    icon: Sparkles,
    title: "Event Decoration",
    sub: "Custom stage, chandelier & floral styling",
    href: "/events"
  },
  {
    icon: CalendarCheck,
    title: "Event Management",
    sub: "Planning & calm on-the-day coordination",
    href: "/events"
  },
  {
    icon: ShieldCheck,
    title: "Bridal & VIP Green Rooms",
    sub: "Stage-side AC dressing rooms with lockers",
    href: "/rooms"
  }
] as const;

const QUICK_OCCASIONS = [
  { id: "wedding", label: "Wedding" },
  { id: "celebration", label: "Family" },
  { id: "conference", label: "Summit" },
  { id: "exhibition", label: "Expo" }
] as const;

const QUICK_SCALES = [
  { id: "intimate", label: "< 300", guests: 250 },
  { id: "classic", label: "300–1K", guests: 800 },
  { id: "grand", label: "1K–2.5K", guests: 1800 },
  { id: "monumental", label: "2.5K+", guests: 3500 }
] as const;

const FEATURED_MOMENT = {
  src: "/img/zamra-stages/sculptural-gold-wave-stage.webp",
  tag: "Bespoke Wedding Stages",
  title: "Sculptural Gold Wave & Twin Crystal Chandeliers"
} as const;

const GRID_MOMENTS = [
  {
    src: "/img/zamra-stages/champagne-mughlai-arches.webp",
    tag: "Stage Styling",
    title: "Champagne Mughlai Arches"
  },
  {
    src: "/img/zamra-stages/sage-gold-lantern-arches.webp",
    tag: "Nikah & Receptions",
    title: "Sage & Gold Lantern Arches"
  },
  {
    src: "/img/zamra-stages/velvet-crimson-rose-stage.webp",
    tag: "Evening Galas",
    title: "Crimson Velvet & Ivory Rose"
  },
  {
    src: "/img/celebrations/zamra-grand-facade-4k.webp",
    tag: "Arrival",
    title: "Grand Twilight Facade"
  }
] as const;

export function MobileHomeExperience() {
  const [spaceIdx, setSpaceIdx] = useState(0);
  const spaceTouchX = useRef<number | null>(null);

  const [occ, setOcc] = useState<string>("wedding");
  const [scale, setScale] = useState<string>("grand");

  const activeSpace = MOBILE_SPACES[spaceIdx] ?? MOBILE_SPACES[0];

  function prevSpace() {
    setSpaceIdx((p) => (p - 1 + MOBILE_SPACES.length) % MOBILE_SPACES.length);
  }

  function nextSpace() {
    setSpaceIdx((p) => (p + 1) % MOBILE_SPACES.length);
  }

  const activeScale =
    QUICK_SCALES.find((s) => s.id === scale) ?? QUICK_SCALES[2];
  const activeOccLabel =
    QUICK_OCCASIONS.find((o) => o.id === occ)?.label ?? "Wedding";

  const match =
    occ === "exhibition"
      ? {
          title: "Pillarless Exhibition Hall",
          meta: "Column-free booths • Ground loading • 500+ parking",
          space: "exhibition-hall",
          img: "/img/webp/gallery-13.webp"
        }
      : scale === "intimate"
      ? {
          title: "The Mini Hall",
          meta: "~150–250 seated* • Central AC • Custom stage décor",
          space: "mini-hall",
          img: "/img/zamra-stages/champagne-mughlai-arches.webp"
        }
      : occ === "conference"
      ? {
          title: "Main Auditorium + Delegate Dining",
          meta: "Up to 3,500 seated • VIP lounges • Green rooms",
          space: "main-hall",
          img: "/img/webp/carousel-2.webp"
        }
      : {
          title: "Main Hall + Step-Free Dining",
          meta: "Up to 3,500 seated • ~800 dining/sitting • AC green rooms",
          space: "main-hall",
          img: "/img/celebrations/royal-gold-stage.webp"
        };

  const enquireHref = `/contact?service=venue-and-events&occasion=${encodeURIComponent(
    occ
  )}&space=${encodeURIComponent(match.space)}&guests=${
    activeScale.guests
  }#enquiry-form`;

  const waText = `Hello Zamra International, I am enquiring for a ${activeOccLabel} (${activeScale.label} guests) — ${match.title}.`;
  const waHref = `https://wa.me/${
    ZAMRA_BRAND.contact.whatsappDigits
  }?text=${encodeURIComponent(waText)}`;

  return (
    <div className="md:hidden bg-zamra-bg text-zamra-text pb-6 space-y-7">
      {/* 1. Symmetrical 5-Circle Gold-Ringed Highlights + Glanceable 4-Metric Bar */}
      <section aria-label="Quick explore highlights" className="pt-4 px-4 space-y-4">
        <div className="grid grid-cols-5 gap-2">
          {HIGHLIGHTS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center gap-1.5 active:scale-95 transition-transform"
            >
              <span className="p-[2px] rounded-full bg-gradient-to-tr from-[#B8860B] via-[#E5C558] to-[#F4E29E] shadow-sm">
                <span className="block p-[2px] rounded-full bg-zamra-bg">
                  <span className="relative block w-[48px] h-[48px] min-[390px]:w-[52px] min-[390px]:h-[52px] rounded-full overflow-hidden bg-[#141310]">
                    <Image
                      src={item.img}
                      alt={item.label}
                      fill
                      quality={90}
                      sizes="180px"
                      className="object-cover"
                    />
                  </span>
                </span>
              </span>
              <span className="text-[10.5px] font-medium text-zamra-text tracking-tight text-center truncate w-full">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Contained Full-Width Interactive Space Viewer (Zero Half-Cut Overlapping Cards!) */}
      <section aria-labelledby="mobile-spaces-heading" className="px-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2
            id="mobile-spaces-heading"
            className="font-display text-2xl font-medium text-zamra-text"
          >
            Our Spaces
          </h2>
          <Link
            href="/venue"
            className="inline-flex items-center gap-1 text-xs font-semibold text-zamra-gold-deep"
          >
            <span>All Spaces</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* 4 Symmetrical Space Tabs — Unified 3D Pill Capsule Switcher */}
        <div
          role="tablist"
          aria-label="Select a Zamra space"
          className="grid grid-cols-4 gap-1 p-1 rounded-full bg-[#ECE8DF] dark:bg-white/[0.08] border border-black/[0.05] dark:border-white/[0.08] shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.08)]"
        >
          {MOBILE_SPACES.map((sp, idx) => {
            const active = idx === spaceIdx;
            return (
              <button
                key={sp.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSpaceIdx(idx)}
                className={`relative py-2 px-1 rounded-full text-[11px] font-semibold text-center truncate transition-colors active:scale-95 ${
                  active
                    ? "text-[#11100E] dark:text-zamra-gold-light"
                    : "text-zamra-muted"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="zamra-mobile-space-3d-pill"
                    transition={{ type: "spring", stiffness: 430, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white dark:bg-[#221F1A] shadow-[0_3px_10px_rgba(0,0,0,0.12),inset_0_1.5px_1px_rgba(255,255,255,1)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.5),inset_0_1px_0.5px_rgba(255,255,255,0.18)]"
                  />
                ) : null}
                <span className="relative z-10">{sp.tab}</span>
              </button>
            );
          })}
        </div>

        {/* Single Contained Full-Width Sculpted Arch Space Stage (Supports Touch Swipe + Arrows + Dots) */}
        <div
          onTouchStart={(e) => {
            spaceTouchX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (spaceTouchX.current === null) return;
            const delta =
              (e.changedTouches[0]?.clientX ?? spaceTouchX.current) -
              spaceTouchX.current;
            spaceTouchX.current = null;
            if (Math.abs(delta) > 40) {
              if (delta < 0) nextSpace();
              else prevSpace();
            }
          }}
          className="rounded-t-[118px] rounded-b-[26px] bg-zamra-surface border border-[#C9A227]/35 p-2.5 pb-0 overflow-hidden shadow-card"
        >
          <div className="relative aspect-[16/11.5] rounded-t-[108px] rounded-b-[18px] bg-[#141310] overflow-hidden ring-1 ring-[#C9A227]/30">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpace.slug}
                initial={{ opacity: 0.25, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={activeSpace.img}
                  alt={activeSpace.name}
                  fill
                  quality={95}
                  sizes="(max-width: 768px) 96vw, 600px"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />

            <span className="absolute top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#11100E]/85 backdrop-blur-md border border-[#C9A227]/45 font-num text-[10.5px] font-semibold text-zamra-gold-light whitespace-nowrap">
              {activeSpace.badge}
            </span>

            {/* 3D Floating Glass Prev / Next Controls Inside Frame */}
            <div className="absolute bottom-3 right-3 flex items-center gap-1 p-1 rounded-full bg-white/90 backdrop-blur-xl border border-white shadow-[0_8px_20px_rgba(0,0,0,0.28),inset_0_1.5px_1px_rgba(255,255,255,1)]">
              <button
                type="button"
                onClick={prevSpace}
                aria-label="Previous space"
                className="w-7 h-7 rounded-full text-[#11100E] hover:bg-black/5 inline-flex items-center justify-center active:scale-90 transition-transform"
              >
                <ChevronLeft className="w-4 h-4 stroke-[2.2]" />
              </button>
              <span className="w-[1px] h-3.5 bg-black/10" />
              <button
                type="button"
                onClick={nextSpace}
                aria-label="Next space"
                className="w-7 h-7 rounded-full text-[#11100E] hover:bg-black/5 inline-flex items-center justify-center active:scale-90 transition-transform"
              >
                <ChevronRight className="w-4 h-4 stroke-[2.2]" />
              </button>
            </div>

            {/* Clean 3D Glass Pagination Dots */}
            <div className="absolute bottom-3.5 left-3.5 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15">
              {MOBILE_SPACES.map((s, i) => (
                <button
                  key={s.slug}
                  type="button"
                  aria-label={`Show ${s.name}`}
                  onClick={() => setSpaceIdx(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === spaceIdx
                      ? "w-5 bg-zamra-gold"
                      : "w-1.5 bg-white/55"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="px-2 py-4 space-y-3">
            <div>
              <div className="text-[11px] font-semibold text-zamra-gold-deep">
                {activeSpace.meta}
              </div>
              <h3 className="font-display text-xl font-medium text-zamra-text mt-0.5">
                {activeSpace.name}
              </h3>
              <p className="text-xs text-zamra-muted leading-relaxed mt-1">
                {activeSpace.sub}
              </p>
            </div>

            <div className="pt-2.5 border-t border-zamra-border flex items-center justify-between gap-2">
              <Link
                href={activeSpace.href}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F1EFEA] dark:bg-white/[0.08] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.9),0_2px_6px_rgba(0,0,0,0.06)] text-[11px] font-bold uppercase tracking-[0.1em] text-zamra-text active:scale-95 transition-transform"
              >
                <span>Explore Space</span>
                <ArrowRight className="w-3.5 h-3.5 text-zamra-gold-deep" />
              </Link>

              <Link
                href={`/contact?service=venue-and-events&space=${
                  activeSpace.slug === "dining-hall"
                    ? "main-hall"
                    : activeSpace.slug
                }#enquiry-form`}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#11100E] text-zamra-gold-light text-[11px] font-semibold shadow-[0_6px_14px_rgba(17,16,14,0.22),inset_0_1px_0.5px_rgba(255,255,255,0.2)] active:scale-95 transition-transform"
              >
                <span>Check Dates</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Clean, Minimal 4-Row Services Card */}
      <section aria-labelledby="mobile-services-heading" className="px-4 space-y-3">
        <h2
          id="mobile-services-heading"
          className="font-display text-2xl font-medium text-zamra-text"
        >
          Services at Zamra
        </h2>

        <div className="rounded-2xl bg-zamra-surface border border-zamra-border divide-y divide-zamra-border shadow-card overflow-hidden">
          {MOBILE_SERVICES.map((srv) => {
            const Icon = srv.icon;
            return (
              <Link
                key={srv.title}
                href={srv.href}
                className="px-4 py-3.5 flex items-center justify-between gap-3 active:bg-zamra-subtle transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-zamra-gold/15 text-zamra-gold-deep inline-flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-zamra-text leading-snug">
                      {srv.title}
                    </div>
                    <div className="text-xs text-zamra-muted truncate mt-0.5">
                      {srv.sub}
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-zamra-muted shrink-0" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. One-Screen Compact Setup Finder */}
      <section aria-labelledby="mobile-quick-finder-heading" className="px-4">
        <div className="rounded-2xl bg-[#11100E] zamra-jaali-pattern text-white border border-[#C9A227]/35 p-4 space-y-4 shadow-card-hover">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zamra-gold-light block">
              Quick Setup Match
            </span>
            <h2
              id="mobile-quick-finder-heading"
              className="font-display text-xl font-medium text-white mt-0.5"
            >
              Find your ideal hall
            </h2>
          </div>

          {/* Occasion Chips — 3D Recessed Glass Capsule Track */}
          <div className="grid grid-cols-4 gap-1 p-1 rounded-full bg-white/[0.07] border border-white/10 shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.4)]">
            {QUICK_OCCASIONS.map((item) => {
              const active = item.id === occ;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setOcc(item.id)}
                  className={`relative py-2 px-1 rounded-full text-[11.5px] font-semibold text-center truncate transition-colors active:scale-95 ${
                    active ? "text-[#11100E]" : "text-white/75"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="zamra-mobile-occ-3d-pill"
                      transition={{ type: "spring", stiffness: 430, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-zamra-gold shadow-[0_4px_12px_rgba(201,162,39,0.4),inset_0_1.5px_1px_rgba(255,255,255,0.65)]"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Guest Scale Chips — 3D Recessed Glass Capsule Track */}
          <div className="grid grid-cols-4 gap-1 p-1 rounded-full bg-white/[0.05] border border-white/10 shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.4)]">
            {QUICK_SCALES.map((item) => {
              const active = item.id === scale;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScale(item.id)}
                  className={`relative py-2 rounded-full font-num text-xs font-bold transition-colors active:scale-95 ${
                    active ? "text-[#11100E]" : "text-white/75"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="zamra-mobile-scale-3d-pill"
                      transition={{ type: "spring", stiffness: 430, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.35),inset_0_1.5px_1px_rgba(255,255,255,1)]"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Compact Result Row + 1-Tap Actions */}
          <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3 flex items-center gap-3">
            <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-[#181613]">
              <Image
                src={match.img}
                alt={match.title}
                fill
                quality={90}
                sizes="160px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zamra-gold-light">
                Recommended
              </div>
              <div className="font-display text-base font-medium text-white truncate">
                {match.title}
              </div>
              <div className="text-[11px] text-white/65 truncate">
                {match.meta}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
              aria-label={`Call ${ZAMRA_BRAND.contact.phonePrimary}`}
              className="zamra-enquire-btn flex-1 min-h-[46px] inline-flex items-center justify-center gap-1.5 px-3.5 rounded-full text-[#11100E] text-xs font-bold uppercase tracking-[0.12em] shadow-[0_8px_20px_rgba(201,162,39,0.35),inset_0_1.5px_1px_rgba(255,255,255,0.65)] active:scale-95 transition-transform"
            >
              <Phone className="w-3.5 h-3.5 relative z-10 stroke-[2.2]" />
              <span className="relative z-10">Call Desk</span>
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire on WhatsApp"
              className="flex-1 min-h-[46px] rounded-full bg-[#1E8E4B] text-white text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-1.5 px-3.5 shadow-[0_8px_18px_rgba(30,142,75,0.38),inset_0_1.5px_1px_rgba(255,255,255,0.45)] active:scale-95 transition-transform"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
            <a
              href={`mailto:${ZAMRA_BRAND.contact.email}?subject=${encodeURIComponent(
                `Zamra International Enquiry — ${activeOccLabel}`
              )}`}
              aria-label={`Email ${ZAMRA_BRAND.contact.email}`}
              title={`Email ${ZAMRA_BRAND.contact.email}`}
              className="w-[46px] h-[46px] rounded-full bg-white/[0.1] border border-white/25 text-[#F5DC84] inline-flex items-center justify-center shrink-0 active:scale-90 transition-transform"
            >
              <Mail className="w-4 h-4" />
            </a>
            <Link
              href={enquireHref}
              aria-label="Open Contact & Enquiry Page"
              title="Contact & Enquiry Form"
              className="w-[46px] h-[46px] rounded-full bg-white/[0.1] border border-white/25 text-[#F5DC84] inline-flex items-center justify-center shrink-0 active:scale-90 transition-transform"
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Symmetrical Contained Event Moments Lookbook (1 Featured + 2x2 Grid — Zero Half-Cut Bleed!) */}
      <section aria-labelledby="mobile-moments-heading" className="px-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2
            id="mobile-moments-heading"
            className="font-display text-2xl font-medium text-zamra-text"
          >
            Event Moments
          </h2>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1 text-xs font-semibold text-zamra-gold-deep"
          >
            <span>All Photos</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="space-y-3.5">
          {/* Featured Full-Width 4K Moment in an Asymmetric Couture Curve + Offset Brass Contour */}
          <div className="relative pr-1.5 pb-1.5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1.5 left-1.5 right-0 bottom-0 zamra-couture-leaf border border-[#C9A227]/45"
            />
            <Link
              href="/gallery"
              className="block relative aspect-[16/10.5] w-full zamra-couture-leaf overflow-hidden bg-[#141310] shadow-card"
            >
              <Image
                src={FEATURED_MOMENT.src}
                alt={FEATURED_MOMENT.title}
                fill
                quality={95}
                sizes="(max-width: 768px) 96vw, 600px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-5 flex items-end justify-between gap-2 text-white">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#F5DC84] block">
                    {FEATURED_MOMENT.tag}
                  </span>
                  <span className="font-display text-lg font-medium leading-snug block mt-0.5">
                    {FEATURED_MOMENT.title}
                  </span>
                </div>
                <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 inline-flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </div>

          {/* Staggered Human-Curated Arch & Couture Mosaic (Zero Identical Box Grid!) */}
          <div className="grid grid-cols-2 gap-3 items-start">
            {/* Left Column: Tall Arch Portal + Sculpted Couture Vignette */}
            <div className="space-y-3">
              <Link
                href="/gallery"
                className="block relative aspect-[3/3.85] rounded-t-[92px] rounded-b-[16px] overflow-hidden bg-[#141310] ring-1 ring-[#C9A227]/35 shadow-card"
              >
                <Image
                  src={GRID_MOMENTS[0].src}
                  alt={GRID_MOMENTS[0].title}
                  fill
                  quality={95}
                  sizes="48vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 text-white">
                  <span className="text-[9.5px] font-semibold uppercase tracking-[0.13em] text-[#F5DC84] block">
                    {GRID_MOMENTS[0].tag}
                  </span>
                  <span className="font-display text-sm font-medium leading-tight block mt-0.5">
                    {GRID_MOMENTS[0].title}
                  </span>
                </div>
              </Link>

              <Link
                href="/gallery"
                className="block relative aspect-[4/3.35] rounded-tl-[38px] rounded-br-[38px] rounded-tr-[12px] rounded-bl-[12px] overflow-hidden bg-[#141310] ring-1 ring-zamra-border shadow-card"
              >
                <Image
                  src={GRID_MOMENTS[2].src}
                  alt={GRID_MOMENTS[2].title}
                  fill
                  quality={95}
                  sizes="48vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 text-white">
                  <span className="text-[9.5px] font-semibold uppercase tracking-[0.13em] text-[#F5DC84] block">
                    {GRID_MOMENTS[2].tag}
                  </span>
                  <span className="font-display text-sm font-medium leading-tight block mt-0.5">
                    {GRID_MOMENTS[2].title}
                  </span>
                </div>
              </Link>
            </div>

            {/* Right Column: Staggered Downward — Mirrored Couture Vignette + Tall Arch Portal */}
            <div className="space-y-3 pt-4">
              <Link
                href="/gallery"
                className="block relative aspect-[4/3.35] rounded-tr-[38px] rounded-bl-[38px] rounded-tl-[12px] rounded-br-[12px] overflow-hidden bg-[#141310] ring-1 ring-zamra-border shadow-card"
              >
                <Image
                  src={GRID_MOMENTS[1].src}
                  alt={GRID_MOMENTS[1].title}
                  fill
                  quality={95}
                  sizes="48vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 text-white">
                  <span className="text-[9.5px] font-semibold uppercase tracking-[0.13em] text-[#F5DC84] block">
                    {GRID_MOMENTS[1].tag}
                  </span>
                  <span className="font-display text-sm font-medium leading-tight block mt-0.5">
                    {GRID_MOMENTS[1].title}
                  </span>
                </div>
              </Link>

              <Link
                href="/gallery"
                className="block relative aspect-[3/3.85] rounded-t-[92px] rounded-b-[16px] overflow-hidden bg-[#141310] ring-1 ring-[#C9A227]/35 shadow-card"
              >
                <Image
                  src={GRID_MOMENTS[3].src}
                  alt={GRID_MOMENTS[3].title}
                  fill
                  quality={95}
                  sizes="48vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 text-white">
                  <span className="text-[9.5px] font-semibold uppercase tracking-[0.13em] text-[#F5DC84] block">
                    {GRID_MOMENTS[3].tag}
                  </span>
                  <span className="font-display text-sm font-medium leading-tight block mt-0.5">
                    {GRID_MOMENTS[3].title}
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Sculpted Arched Arrival & Direct Connect Card — 4K Porte-Cochère Arch + Pure Circular Symbols */}
      <section aria-label="Location and quick contact symbols" className="px-4">
        <div className="rounded-t-[98px] rounded-b-[26px] bg-zamra-surface border border-[#C9A227]/35 p-2.5 pb-0 overflow-hidden shadow-card">
          <div className="relative aspect-[16/9.5] rounded-t-[88px] rounded-b-[16px] bg-[#11100E] overflow-hidden ring-1 ring-[#C9A227]/30">
            <Image
              src="/img/celebrations/zamra-grand-facade-4k.webp"
              alt="Full twilight view of Zamra International facade and arrival forecourt in Kalamassery, Kochi"
              fill
              quality={95}
              sizes="(max-width: 768px) 96vw, 600px"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />
            <span className="absolute bottom-2.5 left-3.5 px-2.5 py-0.5 rounded-full bg-black/65 backdrop-blur-md border border-[#E5C558]/45 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5DC84]">
              Location &bull; Kalamassery, Kochi
            </span>
          </div>

          <div className="p-5 space-y-4">
            <div className="space-y-1.5">
              <h2 className="font-display text-xl font-medium text-zamra-text">
                GS Park, Kinfra, Kalamassery
              </h2>
              <p className="text-xs text-zamra-muted leading-relaxed">
                Near Govt. Medical College (1.3 km on HMT Road) &mdash; 13 mins
                from Kalamassery Metro, 20 mins from Edappally &amp; ~32 mins
                from Cochin Airport, with parking for 500+ cars.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-1.5 text-center">
              <div className="py-2 px-1 rounded-xl bg-zamra-subtle border border-zamra-border">
                <div className="font-num text-xs font-bold text-zamra-gold-deep">
                  3 Mins
                </div>
                <div className="text-[10px] text-zamra-muted">Med. College</div>
              </div>
              <div className="py-2 px-1 rounded-xl bg-zamra-subtle border border-zamra-border">
                <div className="font-num text-xs font-bold text-zamra-gold-deep">
                  13 Mins
                </div>
                <div className="text-[10px] text-zamra-muted">Metro &amp; NH</div>
              </div>
              <div className="py-2 px-1 rounded-xl bg-zamra-subtle border border-zamra-border">
                <div className="font-num text-xs font-bold text-zamra-gold-deep">
                  ~32 Mins
                </div>
                <div className="text-[10px] text-zamra-muted">COK Airport</div>
              </div>
            </div>

            {/* Symbol-Only Circular Action Dock (Phone, Green WhatsApp, Email, Google Maps Pin) */}
            <div className="pt-3.5 border-t border-zamra-border space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-zamra-muted">
                  Bookings Desk
                </span>
                <a
                  href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                  className="font-num text-sm font-bold text-zamra-text tracking-tight whitespace-nowrap"
                >
                  {ZAMRA_BRAND.contact.phonePrimary}
                </a>
              </div>

              <div
                className="grid grid-cols-4 gap-2 p-1.5 rounded-full bg-[#F1EFEA] dark:bg-white/[0.07] border border-black/[0.05] dark:border-white/[0.08] shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.08)]"
                aria-label="Direct contact symbols"
              >
                <a
                  href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                  aria-label={`Call ${ZAMRA_BRAND.contact.phonePrimary}`}
                  title={`Call ${ZAMRA_BRAND.contact.phonePrimary}`}
                  className="h-12 rounded-full bg-zamra-gold text-[#11100E] shadow-[0_6px_14px_rgba(201,162,39,0.34),inset_0_1.5px_1px_rgba(255,255,255,0.7)] inline-flex items-center justify-center active:scale-90 transition-transform"
                >
                  <Phone className="w-5 h-5 stroke-[2.1]" />
                </a>

                <a
                  href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  title="WhatsApp"
                  className="h-12 rounded-full bg-[#1E8E4B] text-white shadow-[0_6px_14px_rgba(30,142,75,0.32),inset_0_1.5px_1px_rgba(255,255,255,0.42)] inline-flex items-center justify-center active:scale-90 transition-transform"
                >
                  <WhatsAppIcon className="w-[21px] h-[21px]" />
                </a>

                <a
                  href={`mailto:${ZAMRA_BRAND.contact.email}`}
                  aria-label={`Email ${ZAMRA_BRAND.contact.email}`}
                  title={`Email ${ZAMRA_BRAND.contact.email}`}
                  className="h-12 rounded-full bg-white dark:bg-[#24211C] text-zamra-gold-deep dark:text-zamra-gold-light shadow-[0_4px_12px_rgba(0,0,0,0.09),inset_0_1.5px_1px_rgba(255,255,255,1)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.45),inset_0_1px_0.5px_rgba(255,255,255,0.18)] inline-flex items-center justify-center active:scale-90 transition-transform"
                >
                  <Mail className="w-5 h-5 stroke-[2.1]" />
                </a>

                <a
                  href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Google Maps Directions"
                  title="Google Maps Directions"
                  className="h-12 rounded-full bg-[#11100E] text-zamra-gold-light shadow-[0_6px_14px_rgba(17,16,14,0.28),inset_0_1px_0.5px_rgba(255,255,255,0.24)] inline-flex items-center justify-center active:scale-90 transition-transform"
                >
                  <MapPin className="w-5 h-5 stroke-[2.1]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
