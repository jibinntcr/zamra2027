"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarCheck,
  Check,
  ShieldCheck,
  Sparkles,
  type LucideIcon
} from "lucide-react";
import { emitCelebrationPulse } from "@/components/home/CelebrationFlowCanvas";

interface OverviewPillar {
  id: string;
  tab: string;
  eyebrow: string;
  title: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  points: readonly string[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  icon: LucideIcon;
}

const OVERVIEW_PILLARS: readonly OverviewPillar[] = [
  {
    id: "campus",
    tab: "Single-Level Campus",
    eyebrow: "GS Park, Kinfra • Kalamassery, Kochi",
    title: "Four interconnected spaces on one step-free floor.",
    description:
      "Connect our 3,500-seat pillarless air-conditioned auditorium directly to the 800-seat banquet dining hall, exhibition floor, and The Mini Hall—so elders, wedding guests, and delegates never climb a single stair.",
    metricValue: "100% Step-Free",
    metricLabel: "Auditorium • Dining • Expo • 500+ Parking",
    points: [
      "Up to 3,500 seated (5,250 floating*) in the pillarless Main Hall",
      "Same-level air-conditioned dining for ~800 guests per sitting",
      "Paved on-site parking for 500+ cars & wide coach bays"
    ],
    image: "/img/zamra-stages/champagne-mughlai-arches.webp",
    imageAlt:
      "Champagne ivory Mughlai arches, crystal chandeliers, and step-free central promenade inside Zamra International, Kalamassery, Kochi",
    ctaLabel: "Explore All Four Spaces",
    ctaHref: "/venue",
    icon: Building2
  },
  {
    id: "decor",
    tab: "Stage Decoration",
    eyebrow: "In-House Stage & Space Styling",
    title: "Bespoke stage architecture tailored to your theme.",
    description:
      "Ask Zamra’s in-house décor team to craft custom wedding stages, Mughlai arches, crystal chandelier canopies, and floral backdrops across the Main Convention Hall or The Mini Hall.",
    metricValue: "Custom Styling",
    metricLabel: "Stages • Chandeliers • Floral Themes",
    points: [
      "Custom wedding, nikah, and reception stage styling in your colours",
      "High-clearance acoustic ceiling built for grand chandelier rigging",
      "Option to use Zamra’s décor team or bring your own decorator"
    ],
    image: "/img/zamra-stages/sculptural-gold-wave-stage.webp",
    imageAlt:
      "Sculptural gold and ivory wave stage beneath twin crystal chandeliers inside Zamra International, Kochi",
    ctaLabel: "Explore Event Decoration",
    ctaHref: "/events#engagement-modes",
    icon: Sparkles
  },
  {
    id: "management",
    tab: "Event Management",
    eyebrow: "Planning & Day-Of Coordination",
    title: "Calm end-to-end planning and guest-flow coordination.",
    description:
      "From initial hall layout planning to on-the-day scheduling, stage readiness, and dining transitions, our Kalamassery team keeps large celebrations, conferences, and expos effortless.",
    metricValue: "In-House Team",
    metricLabel: "Weddings • Summits • Trade Exhibitions",
    points: [
      "Dedicated layout planning and event-day schedule coordination",
      "Seamless ceremony-to-banquet guest transitions on one floor",
      "Full generator power backup and twin HD LED stage projection"
    ],
    image: "/img/webp/carousel-2.webp",
    imageAlt:
      "Coordinated hall seating, central promenade, and dual LED projection walls at Zamra International",
    ctaLabel: "View Event Services",
    ctaHref: "/events",
    icon: CalendarCheck
  },
  {
    id: "suites",
    tab: "Dressing & Green Rooms",
    eyebrow: "Event-Day Backstage Hospitality",
    title: "Private air-conditioned dressing and VIP green rooms.",
    description:
      "Steps away from the main stage, private air-conditioned bridal dressing rooms and VIP speaker green rooms with built-in safe lockers give brides, grooms, and keynote dignitaries a calm space to prepare.",
    metricValue: "Stage-Side AC",
    metricLabel: "Built-In Safe Lockers • Direct Stage Access",
    points: [
      "Air-conditioned bridal & groom dressing rooms beside the stage",
      "Built-in lockable storage for jewellery and event-day valuables",
      "Quiet backstage green rooms for keynote speakers & performers"
    ],
    image: "/img/zamra-stages/ivory-gold-filigree-mandap.webp",
    imageAlt:
      "Intricate ivory and gold filigree ceremonial stage with backstage access at Zamra International",
    ctaLabel: "Explore Dressing & Green Rooms",
    ctaHref: "/rooms",
    icon: ShieldCheck
  }
] as const;

export function InteractiveOverviewSection() {
  const [activeId, setActiveId] = useState<string>(OVERVIEW_PILLARS[0].id);

  const activePillar =
    OVERVIEW_PILLARS.find((p) => p.id === activeId) ?? OVERVIEW_PILLARS[0];

  return (
    <section
      aria-labelledby="zamra-overview-heading"
      className="relative pt-28 pb-16 lg:pt-36 lg:pb-20"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 space-y-12 lg:space-y-14">
        {/* 1. Clean Centered Minimalist Editorial Header */}
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-zamra-surface/90 backdrop-blur-md border border-[#C9A227]/35 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-zamra-gold animate-pulse" />
            <span className="zamra-eyebrow text-[10.5px] text-zamra-gold-deep">
              Overview &bull; Kalamassery, Kochi
            </span>
          </div>

          <h2
            id="zamra-overview-heading"
            className="font-display text-4xl lg:text-[3.85rem] font-medium leading-[1.06] tracking-[-0.025em] text-zamra-text"
          >
            Grand architectural scale,{" "}
            <span className="block italic font-normal text-zamra-gold-deep mt-1">
              effortless single-level flow.
            </span>
          </h2>

          <p className="text-base lg:text-[17.5px] text-zamra-muted leading-[1.8] max-w-2xl mx-auto">
            Set at GS Park, Kinfra in Kalamassery, Kochi, Zamra International
            brings a 3,500-seat pillarless auditorium, an 800-seat banquet
            dining hall, custom in-house stage décor, and calm event
            coordination onto one step-free ground floor.
          </p>

          {/* Clean Dual Pill CTAs */}
          <div className="pt-1 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="/venue"
              className="group inline-flex items-center gap-2.5 min-h-[48px] px-7 rounded-full bg-[#12110E] hover:bg-[#1E1C17] text-white border border-[#12110E] shadow-[0_12px_28px_-8px_rgba(17,16,14,0.35)] text-xs font-semibold uppercase tracking-[0.16em] transition-all hover:-translate-y-0.5"
            >
              <span>Explore The Venue</span>
              <ArrowRight className="w-3.5 h-3.5 text-zamra-gold-light transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-zamra-surface/90 hover:bg-zamra-surface backdrop-blur-md border border-zamra-border hover:border-zamra-gold text-zamra-text text-xs font-semibold uppercase tracking-[0.16em] shadow-sm transition-all hover:-translate-y-0.5"
            >
              <span>Book a Venue Tour</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zamra-gold-deep" />
            </Link>
          </div>
        </div>

        {/* 2. Interactive 4-Pillar Floating Glass Capsule Switcher */}
        <div className="flex flex-col items-center space-y-7">
          <div
            role="tablist"
            aria-label="Explore Zamra International overview pillars"
            className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-full bg-zamra-surface/90 dark:bg-[#171512]/90 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] shadow-[0_14px_34px_-10px_rgba(17,16,14,0.12),inset_0_1px_0.5px_rgba(255,255,255,0.8)] dark:shadow-[0_16px_38px_rgba(0,0,0,0.45)]"
          >
            {OVERVIEW_PILLARS.map((pillar) => {
              const isActive = pillar.id === activePillar.id;
              const Icon = pillar.icon;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveId(pillar.id);
                    const rect = e.currentTarget.getBoundingClientRect();
                    emitCelebrationPulse(
                      rect.left + rect.width * 0.5,
                      rect.top + rect.height * 0.5,
                      0.95
                    );
                  }}
                  className={`relative px-5 py-2.5 rounded-full text-xs font-semibold tracking-[0.04em] transition-colors flex items-center gap-2 ${
                    isActive
                      ? "text-white dark:text-[#11100E]"
                      : "text-zamra-muted hover:text-zamra-text"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="zamra-antigravity-pillar-pill"
                      transition={{
                        type: "spring",
                        stiffness: 430,
                        damping: 32
                      }}
                      className="pointer-events-none absolute inset-0 rounded-full bg-[#12110E] dark:bg-zamra-gold shadow-[0_6px_16px_rgba(17,16,14,0.25)]"
                    />
                  ) : null}
                  <Icon
                    className={`w-3.5 h-3.5 relative z-10 ${
                      isActive
                        ? "text-zamra-gold-light dark:text-[#11100E]"
                        : "text-zamra-gold-deep"
                    }`}
                  />
                  <span className="relative z-10">{pillar.tab}</span>
                </button>
              );
            })}
          </div>

          {/* 3. Weightless Frosted-Glass Showcase Window */}
          <div className="w-full rounded-[32px] bg-zamra-surface/88 dark:bg-[#161411]/90 backdrop-blur-2xl border border-black/[0.07] dark:border-white/[0.1] p-3.5 lg:p-5 shadow-[0_32px_80px_-22px_rgba(17,16,14,0.16)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center"
              >
                <div className="lg:col-span-7">
                  <div className="group relative aspect-[16/10.5] rounded-[22px] overflow-hidden bg-[#12110E] ring-1 ring-black/[0.06] dark:ring-white/[0.1]">
                    <Image
                      src={activePillar.image}
                      alt={activePillar.imageAlt}
                      fill
                      quality={95}
                      sizes="(max-width: 1024px) 92vw, 56vw"
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#11100E]/80 backdrop-blur-md border border-white/15 text-white shadow-lg">
                        <span className="font-display italic text-base text-zamra-gold-light leading-none">
                          {activePillar.metricValue}
                        </span>
                        <span className="w-[1px] h-3 bg-white/20" />
                        <span className="text-[11px] text-white/85 font-medium">
                          {activePillar.metricLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 px-2 lg:px-0 lg:pr-4 py-2 space-y-5">
                  <div className="space-y-2.5">
                    <span className="zamra-eyebrow text-[10.5px] text-zamra-gold-deep block">
                      {activePillar.eyebrow}
                    </span>
                    <h3 className="font-display text-2xl lg:text-[2.1rem] font-medium leading-[1.14] tracking-[-0.02em] text-zamra-text">
                      {activePillar.title}
                    </h3>
                    <p className="text-sm lg:text-[15px] text-zamra-muted leading-[1.75]">
                      {activePillar.description}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-zamra-border/80 text-[13.5px] text-zamra-text">
                    {activePillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-zamra-gold/15 text-zamra-gold-deep inline-flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3" />
                        </span>
                        <span className="leading-snug">{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 flex items-center gap-4">
                    <Link
                      href={activePillar.ctaHref}
                      className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zamra-subtle hover:bg-[#12110E] border border-zamra-border hover:border-[#12110E] text-zamra-text hover:text-zamra-gold-light text-xs font-semibold uppercase tracking-[0.14em] transition-all"
                    >
                      <span>{activePillar.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Delicate Brass Diamond Flow Emblem Bridging Seamlessly Into Our Four Spaces Below */}
        <div
          aria-hidden="true"
          className="pt-4 flex items-center justify-center gap-3 select-none"
        >
          <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#C9A227]/50" />
          <span className="text-xs text-[#C9A227]">✦</span>
          <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#C9A227]/50" />
        </div>
      </div>
    </section>
  );
}
