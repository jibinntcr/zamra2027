"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const LAYOUTS = [
  {
    key: "theatre",
    tab: "Theatre & Plenary",
    hall: "Main Convention Hall",
    title: "Grand Plenary & Wedding Ceremony Layout",
    capacity: "Up to 3,500 Seated / 5,250 Floating",
    notes:
      "Cushioned auditorium rows split by a central ceremonial aisle, camel-leather VIP front-row lounge sofas, and unbroken sightlines to the wide floral stage and twin LED projection walls."
  },
  {
    key: "banquet",
    tab: "Banquet Reception",
    hall: "Main Hall & Integrated Dining Zone",
    title: "Round-Table Gala & Wedding Feast Configuration",
    capacity: "~800 Dining Guests / Sitting + Ceremony Seating",
    notes:
      "Ivory-and-gold round banquet tables paired with artisanal timber-pergola live buffet stations on the exact same floor level—allowing seamless rotational dining for multi-thousand-guest weddings."
  },
  {
    key: "exhibition",
    tab: "Exhibition Stalls",
    hall: "Pillarless Exhibition Floor",
    title: "Multi-Aisle Commercial Trade Expo Grid",
    capacity: "Modular B2B Pavilions (~26,000 sq. ft. Precinct*)",
    notes:
      "Column-free marble floor supporting custom retail pavilions, overhead truss and track spotlighting, ground-level cargo loading, buyer registration foyer, and 100% generator backup."
  },
  {
    key: "intimate",
    tab: "Mini Hall & Seminar",
    hall: "The Mini Hall",
    title: "Boutique Celebrations, Boardrooms & Breakout Tracks",
    capacity: "Intimate & Mid-Scale (Client Confirming Exact Cap*)",
    notes:
      "Dedicated air-conditioned hall tailored for engagements, nikah, haldi/mehendi gatherings, medical/academic workshops, press briefings, and corporate training."
  }
] as const;

export function LayoutExplorer() {
  const [selected, setSelected] = useState<string>("theatre");
  const current = LAYOUTS.find((l) => l.key === selected) ?? LAYOUTS[0];

  return (
    <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-6 sm:p-9 shadow-card space-y-6">
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Seating and floor layouts"
      >
        {LAYOUTS.map((item) => {
          const active = item.key === selected;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(item.key)}
              className={`min-h-[40px] px-5 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all ${
                active
                  ? "bg-[#121212] text-zamra-gold-light shadow-sm"
                  : "bg-zamra-subtle text-zamra-text border border-zamra-border hover:border-zamra-gold"
              }`}
            >
              {item.tab}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
        <div className="lg:col-span-8 space-y-2.5">
          <div className="text-xs font-semibold uppercase tracking-[0.14em] text-zamra-gold-deep">
            {current.hall}
          </div>
          <h3 className="font-display text-3xl font-medium text-zamra-text">
            {current.title}
          </h3>
          <p className="text-sm sm:text-[15px] text-zamra-muted leading-relaxed">
            {current.notes}
          </p>
        </div>

        <div className="lg:col-span-4">
          <div className="rounded-2xl bg-zamra-subtle border border-zamra-border p-5 space-y-3">
            <div className="text-xs font-medium text-zamra-muted">
              Indicative Capacity
            </div>
            <div className="font-display text-2xl sm:text-3xl font-semibold text-zamra-text">
              {current.capacity}
            </div>
            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zamra-gold-deep hover:underline"
            >
              <span>Book Private Tour</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
