"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { emitCelebrationPulse } from "@/components/home/CelebrationFlowCanvas";

interface ArchitecturalSpaceItem {
  numeral: string;
  name: string;
  shortName: string;
  compactBadge: string;
  expandedBadge: string;
  caption: string;
  image: string;
  objectPosition?: string;
  href: string;
  enquireHref: string;
}

const ARCHITECTURAL_VENUES: readonly ArchitecturalSpaceItem[] = [
  {
    numeral: "01",
    name: "Main Convention Hall",
    shortName: "Main Hall",
    compactBadge: "Up to 3,500",
    expandedBadge: "Up to 3,500 Seated · Grand Weddings & Conventions",
    caption:
      "100% pillarless air-conditioned auditorium with elevated stage, twin HD LED walls, and step-free guest entry.",
    image: "/img/celebrations/royal-gold-stage.webp",
    objectPosition: "50% 45%",
    href: "/venue#main-hall",
    enquireHref: "/contact?space=main-hall#enquiry-form"
  },
  {
    numeral: "02",
    name: "Banquet & Dining Hall",
    shortName: "Dining Hall",
    compactBadge: "~800 / Sitting",
    expandedBadge: "~800 / Sitting · Zero-Stair Sadhya & Gala Feasts",
    caption:
      "Step-free dining pavilion on the exact same ground floor so elders and wedding guests move effortlessly from ceremony to feast.",
    image: "/img/celebrations/chandelier-gala-banquet.webp",
    objectPosition: "50% 58%",
    href: "/venue#dining-hall",
    enquireHref: "/contact?space=dining-hall#enquiry-form"
  },
  {
    numeral: "03",
    name: "Pillarless Exhibition & Expo Floor",
    shortName: "Exhibition Floor",
    compactBadge: "5,000+ Expo*",
    expandedBadge: "5,000+ Visitors* · B2B Trade Fairs & Product Launches",
    caption:
      "Column-free indoor floor with wide ground-level loading access, 500+ on-site car parking, and full generator power backup.",
    image: "/img/webp/carousel-2.webp",
    objectPosition: "50% 48%",
    href: "/venue#exhibition-hall",
    enquireHref: "/contact?space=exhibition-hall#enquiry-form"
  },
  {
    numeral: "04",
    name: "The Mini Hall",
    shortName: "The Mini Hall",
    compactBadge: "~150–250*",
    expandedBadge: "~150–250 Seated* · Intimate Nikahs & Executive Seminars",
    caption:
      "Intimate air-conditioned wing tailored for engagements, nikahs, family celebrations, corporate workshops, and board meetings.",
    image: "/img/zamra-stages/sage-gold-lantern-arches.webp",
    objectPosition: "50% 46%",
    href: "/venue#mini-hall",
    enquireHref: "/contact?space=mini-hall#enquiry-form"
  }
];

export function FourSpacesShowcase() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  function activateSpace(
    idx: number,
    el?: HTMLElement | null,
    emitPulse = true
  ) {
    if (idx === activeIdx) return;
    setActiveIdx(idx);
    if (emitPulse && el) {
      const rect = el.getBoundingClientRect();
      emitCelebrationPulse(
        rect.left + rect.width * 0.5,
        rect.top + rect.height * 0.42,
        0.55
      );
    }
  }

  return (
    <section
      aria-labelledby="zamra-spaces-portraits-heading"
      className="relative pt-12 pb-28 lg:pt-14 lg:pb-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-11">
        {/* Section Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
              <span className="zamra-eyebrow text-zamra-gold-deep">
                Our Four Spaces
              </span>
            </div>
            <h2
              id="zamra-spaces-portraits-heading"
              className="font-display text-4xl lg:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
            >
              From intimate ceremonies{" "}
              <span className="italic font-normal text-zamra-gold-deep">
                to 3,500-seat conventions.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/venue"
              className="px-4 py-2.5 rounded-full bg-zamra-surface/85 hover:bg-zamra-surface backdrop-blur-md border border-zamra-border hover:border-zamra-gold text-xs font-bold uppercase tracking-[0.15em] text-zamra-gold-deep hover:text-zamra-text shadow-sm transition-all"
            >
              <span>All Halls &amp; Capacities</span>
            </Link>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#12110E] hover:bg-[#1E1C17] border border-[#C9A227]/35 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-sm transition-all"
            >
              <span>Full Gallery</span>
              <ArrowRight className="w-3.5 h-3.5 text-zamra-gold-light transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Interactive 4-Panel Expanding Architectural Accordion (Zamra Gold & Obsidian Theme) */}
        <div
          role="region"
          aria-label="Interactive showcase of Zamra International's four event spaces"
          className="flex flex-col lg:flex-row gap-3 lg:h-[clamp(470px,46vw,550px)]"
        >
          {ARCHITECTURAL_VENUES.map((venue, idx) => {
            const isActive = activeIdx === idx;

            return (
              <article
                key={venue.numeral}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                aria-label={`${venue.numeral} ${venue.name} — ${venue.compactBadge}`}
                onClick={(e) => activateSpace(idx, e.currentTarget)}
                onPointerEnter={(e) => {
                  if (
                    typeof window !== "undefined" &&
                    window.matchMedia("(hover: hover)").matches
                  ) {
                    activateSpace(idx, e.currentTarget);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    activateSpace(idx, e.currentTarget);
                  }
                }}
                style={{
                  flexGrow: isActive ? 4.2 : 1,
                  flexShrink: 1,
                  flexBasis: "0%"
                }}
                className={`group relative overflow-hidden rounded-2xl bg-[#11100E] text-left select-none outline-none focus-visible:ring-2 focus-visible:ring-[#C9A227] focus-visible:ring-offset-2 transition-[flex-grow,height,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                  isActive
                    ? "min-h-[360px] lg:min-h-0 cursor-default border border-[#C9A227]/80 shadow-[0_28px_64px_-16px_rgba(17,16,14,0.42)]"
                    : "min-h-[96px] lg:min-h-0 cursor-pointer border border-[#C9A227]/25 hover:border-[#C9A227]/60 shadow-[0_14px_32px_-14px_rgba(17,16,14,0.22)]"
                }`}
              >
                {/* 4K Space Photograph (Fixed High-Res sizes Across All 4 Panels for Instant Zero-Blur Hover Expansion) */}
                <Image
                  src={venue.image}
                  alt={venue.name}
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 96vw, 62vw"
                  style={
                    venue.objectPosition
                      ? { objectPosition: venue.objectPosition }
                      : undefined
                  }
                  className={`object-cover transition-[transform,filter] duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                    isActive
                      ? "scale-100 brightness-100"
                      : "scale-[1.05] brightness-[0.82] group-hover:brightness-[0.94]"
                  }`}
                />

                {/* Warm Obsidian & Champagne Silk Gradient Vignette (100% Zamra Palette) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                    isActive
                      ? "bg-[linear-gradient(180deg,rgba(14,12,9,0.46)_0%,rgba(14,12,9,0.06)_34%,rgba(13,11,8,0.68)_58%,rgba(11,10,8,0.94)_82%,rgba(9,8,6,0.98)_100%)]"
                      : "bg-[linear-gradient(180deg,rgba(14,12,9,0.52)_0%,rgba(14,12,9,0.18)_42%,rgba(11,10,8,0.92)_100%)]"
                  }`}
                />

                {/* Subtle Brushed 24K Gold Top Hairline Highlight on Active Panel */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#E5C558] to-transparent transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Top Micro-Metadata Bar (.mc) */}
                <div className="absolute top-4 left-4 right-4 sm:top-5 sm:left-5 sm:right-5 z-10 flex items-center justify-between gap-3">
                  {isActive ? (
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#12110E]/85 backdrop-blur-md border border-[#C9A227]/60 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#F5DC84] shadow-md truncate">
                      <Sparkles className="w-3 h-3 text-zamra-gold shrink-0" />
                      <span className="truncate">{venue.expandedBadge}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#12110E]/75 backdrop-blur-md border border-[#C9A227]/40 font-num text-[10px] font-bold uppercase tracking-[0.11em] text-[#F5DC84] shadow-sm truncate">
                      {venue.compactBadge}
                    </span>
                  )}

                  {isActive ? (
                    <span className="hidden sm:inline-flex font-num px-2.5 py-1 rounded-full bg-[#12110E]/75 backdrop-blur-md border border-white/20 text-[10.5px] font-semibold tracking-[0.14em] text-white/90 shrink-0">
                      {venue.numeral} / 04
                    </span>
                  ) : null}
                </div>

                {/* Bottom Editorial Content Stage (.tx) */}
                <div
                  className={`absolute z-10 transition-all duration-500 ${
                    isActive
                      ? "left-6 right-6 bottom-6 sm:left-8 sm:right-8 sm:bottom-7"
                      : "left-5 right-4 bottom-5"
                  }`}
                >
                  {/* Monumental Editorial Numeral (.n) */}
                  <div className="flex items-baseline justify-between gap-3">
                    <span
                      className={`font-display leading-none tracking-[-0.03em] transition-all duration-500 ${
                        isActive
                          ? "text-[clamp(44px,4.6vw,68px)] gold-text-gradient font-medium"
                          : "text-[clamp(34px,3.2vw,48px)] text-[#E5C558]/85 group-hover:text-[#F5DC84]"
                      }`}
                    >
                      {venue.numeral}
                    </span>
                  </div>

                  {/* Hall Title */}
                  <h3
                    className={`font-display font-medium text-white leading-[1.16] transition-all duration-500 ${
                      isActive
                        ? "text-2xl sm:text-[1.85rem] mt-1.5"
                        : "text-lg xl:text-[1.2rem] mt-1 text-white/92 group-hover:text-white"
                    }`}
                  >
                    <span className={isActive ? "inline" : "hidden sm:inline lg:hidden"}>
                      {venue.name}
                    </span>
                    <span className={isActive ? "hidden" : "inline sm:hidden lg:inline"}>
                      {venue.shortName}
                    </span>
                  </h3>

                  {/* Delayed Smooth-Reveal Description + CTAs on Active Panel Only */}
                  <div
                    className={`overflow-hidden transition-all ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                      isActive
                        ? "max-h-44 opacity-100 translate-y-0 mt-2.5 duration-500 delay-200"
                        : "max-h-0 opacity-0 translate-y-2.5 mt-0 duration-150 delay-0 pointer-events-none"
                    }`}
                  >
                    <div className="min-w-[280px] sm:min-w-[340px] space-y-4">
                      <p
                        style={{ color: "rgba(255, 251, 243, 0.9)" }}
                        className="text-sm sm:text-[15px] leading-relaxed max-w-[46ch] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
                      >
                        {venue.caption}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-0.5">
                        <Link
                          href={venue.href}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#12110E] text-[11px] font-bold uppercase tracking-[0.14em] shadow-md transition-all"
                        >
                          <span>Explore Space</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>

                        <Link
                          href={venue.enquireHref}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/18 backdrop-blur-md border border-[#C9A227]/40 text-white text-[11px] font-semibold uppercase tracking-[0.13em] transition-colors"
                        >
                          <span>Enquire Availability</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
