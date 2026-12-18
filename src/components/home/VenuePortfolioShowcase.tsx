"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Compass } from "lucide-react";

type SpaceFilterKey =
  | "all"
  | "weddings"
  | "conferences"
  | "exhibitions"
  | "boutique";

interface VenuePortfolioItem {
  slug: string;
  walkthroughHash: string;
  classification: string;
  name: string;
  summary: string;
  image: string;
  alt: string;
  tags: SpaceFilterKey[];
  specs: {
    label: string;
    value: string;
  }[];
}

const PORTFOLIO_SPACES: VenuePortfolioItem[] = [
  {
    slug: "main-hall",
    walkthroughHash: "main-hall",
    classification: "Primary Auditorium & Grand Ballroom",
    name: "Main Convention Hall",
    summary:
      "A monumental 100% pillarless auditorium with high acoustic ceilings, wide elevated stage with ramp access, twin high-definition LED walls, and plush VIP front-row lounge seating.",
    image: "/img/celebrations/royal-gold-stage.webp",
    alt: "Grand chandelier stage and twin LED walls inside Zamra Main Convention Hall",
    tags: ["all", "weddings", "conferences"],
    specs: [
      { label: "Seated", value: "Up to 3,500" },
      { label: "Floating", value: "Up to 5,250*" },
      { label: "Campus Area", value: "~26,000 sq. ft.*" }
    ]
  },
  {
    slug: "dining-hall",
    walkthroughHash: "dining-hall",
    classification: "Same-Level Culinary Pavilion",
    name: "Step-Free Banquet & Dining Hall",
    summary:
      "Positioned directly alongside the Main Convention Hall on the exact same ground floor—allowing elders, families, and delegates to dine without climbing a single stair.",
    image: "/img/celebrations/draped-banquet-pavilion.webp",
    alt: "Chandelier-lit same-level banquet dining hall at Zamra International",
    tags: ["all", "weddings", "conferences"],
    specs: [
      { label: "Per Sitting", value: "~800 Guests" },
      { label: "Circulation", value: "Zero-Stair Flow" },
      { label: "Formats", value: "Sadhya • Buffet • Rounds" }
    ]
  },
  {
    slug: "exhibition-hall",
    walkthroughHash: "exhibition-hall",
    classification: "Trade & Expo Pavilion",
    name: "Pillarless Exhibition Hall",
    summary:
      "An adaptable, column-free floor engineered for B2B trade shows, medical congresses, consumer expos, and product launches with ground-level loading access and generator backup.",
    image: "/img/webp/gallery-13.webp",
    alt: "Multi-stall exhibition aisles inside Zamra Pillarless Exhibition Hall",
    tags: ["all", "exhibitions", "conferences"],
    specs: [
      { label: "Floor Grid", value: "100% Pillarless" },
      { label: "Footfall", value: "5,000+ Visitors*" },
      { label: "Logistics", value: "Ground Loading Bay" }
    ]
  },
  {
    slug: "mini-hall",
    walkthroughHash: "mini-hall",
    classification: "Boutique Wing & Breakout Studio",
    name: "The Mini Hall",
    summary:
      "Intimately proportioned air-conditioned hall tailored for engagements, pre-wedding ceremonies, family milestones, executive board sessions, and parallel conference breakouts.",
    image: "/img/webp/gallery-01.webp",
    alt: "Gold and ivory round-table boutique setup at Zamra International",
    tags: ["all", "boutique", "weddings", "conferences"],
    specs: [
      { label: "Seated", value: "~150–250*" },
      { label: "Acoustics", value: "Treated Ceiling" },
      { label: "Parking", value: "500+ Campus Cars" }
    ]
  }
];

const FILTER_TABS: { id: SpaceFilterKey; label: string }[] = [
  { id: "all", label: "All Spaces (4)" },
  { id: "weddings", label: "Weddings & Galas" },
  { id: "conferences", label: "Conferences & Plenaries" },
  { id: "exhibitions", label: "Exhibitions & Trade Fairs" },
  { id: "boutique", label: "Intimate & Breakouts" }
];

export function VenuePortfolioShowcase() {
  const [filter, setFilter] = useState<SpaceFilterKey>("all");

  const visibleSpaces = PORTFOLIO_SPACES.filter((sp) =>
    sp.tags.includes(filter)
  );

  return (
    <section
      aria-labelledby="venue-portfolio-heading"
      className="py-24 sm:py-32 bg-zamra-subtle border-y border-zamra-border transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Header + Interactive Filter Ledger */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
              <span className="zamra-eyebrow text-zamra-gold-deep">
                The Venue Portfolio
              </span>
            </div>
            <h2
              id="venue-portfolio-heading"
              className="font-display text-4xl sm:text-5xl font-medium leading-[1.06] tracking-[-0.02em] text-zamra-text"
            >
              Four adaptable spaces on one{" "}
              <span className="italic font-normal text-zamra-gold-deep">
                seamless ground level.
              </span>
            </h2>
          </div>

          <Link
            href="/venue#venue-walkthrough"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-zamra-gold-deep hover:text-zamra-text transition-colors shrink-0"
          >
            <Compass className="w-4 h-4" />
            <span>Open Interactive Floorplan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Architectural Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter venue spaces by event format"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-zamra-border pb-4"
        >
          {FILTER_TABS.map((tab) => {
            const active = tab.id === filter;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`shrink-0 px-4 py-2 rounded-[4px] text-xs font-semibold uppercase tracking-[0.13em] border transition-all ${
                  active
                    ? "bg-[#11100E] border-[#11100E] text-zamra-gold-light"
                    : "bg-zamra-surface border-zamra-border text-zamra-muted hover:text-zamra-text hover:border-zamra-gold/70"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 2-Column Architectural Space Cards (Grand Hyatt / JWCC Specification Format) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visibleSpaces.map((space) => (
            <article
              key={space.slug}
              className="group rounded-[8px] bg-zamra-surface border border-zamra-border overflow-hidden shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between"
            >
              <div>
                {/* 16:10 Architectural Photograph */}
                <div className="relative aspect-[16/10] bg-[#141310] overflow-hidden">
                  <Image
                    src={space.image}
                    alt={space.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-[4px] bg-[#11100E]/85 backdrop-blur-md border border-[#C9A227]/35 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zamra-gold-light">
                    {space.classification}
                  </span>
                </div>

                {/* Editorial Copy & Technical Ledger */}
                <div className="p-6 sm:p-8 space-y-5">
                  <div className="space-y-2">
                    <h3 className="font-display text-3xl font-medium text-zamra-text tracking-[-0.015em]">
                      {space.name}
                    </h3>
                    <p className="text-sm text-zamra-muted leading-relaxed">
                      {space.summary}
                    </p>
                  </div>

                  {/* 3-Column Hairline Specification Ledger */}
                  <div className="grid grid-cols-3 divide-x divide-zamra-border border-y border-zamra-border py-3.5">
                    {space.specs.map((sp, idx) => (
                      <div
                        key={sp.label}
                        className={`${idx === 0 ? "pr-3" : idx === 1 ? "px-3" : "pl-3"}`}
                      >
                        <div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-zamra-muted">
                          {sp.label}
                        </div>
                        <div className="font-num text-sm sm:text-base font-bold text-zamra-text mt-0.5 tracking-tight">
                          {sp.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-6 sm:px-8 py-4 bg-zamra-bg/60 border-t border-zamra-border flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/venue#${space.walkthroughHash}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-zamra-text hover:text-zamra-gold-deep transition-colors"
                >
                  <span>Floorplan &amp; Capacities</span>
                  <ArrowRight className="w-3.5 h-3.5 text-zamra-gold-deep" />
                </Link>

                <Link
                  href={`/contact?service=venue-and-events&space=${
                    space.slug === "dining-hall" ? "main-hall" : space.slug
                  }#enquiry-form`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#11100E] hover:bg-zamra-gold text-zamra-gold-light hover:text-[#11100E] text-[11px] font-bold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Enquire Dates</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
