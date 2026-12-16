"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const LAYOUTS = [
  {
    key: "theatre",
    tab: "01 / Theatre & Plenary",
    hall: "Main Convention Hall",
    title: "Grand Plenary & Wedding Ceremony Layout",
    capacity: "Up to 3,500 Seated / 5,250 Floating",
    notes:
      "Cushioned auditorium rows split by a central ceremonial aisle, camel-leather VIP front-row lounge sofas, and unbroken sightlines to the wide floral stage and twin LED projection walls."
  },
  {
    key: "banquet",
    tab: "02 / Banquet Reception",
    hall: "Main Hall & Integrated Dining Zone",
    title: "Round-Table Gala & Wedding Feast Configuration",
    capacity: "~800 Dining Guests / Sitting + Ceremony Seating",
    notes:
      "Ivory-and-gold round banquet tables paired with artisanal timber-pergola live buffet stations on the exact same floor level—allowing seamless rotational dining for multi-thousand-guest weddings."
  },
  {
    key: "exhibition",
    tab: "03 / Exhibition Stalls",
    hall: "Pillarless Exhibition Floor",
    title: "Multi-Aisle Commercial Trade Expo Grid",
    capacity: "Modular B2B Pavilions (~26,000 sq. ft. Precinct*)",
    notes:
      "Column-free marble floor supporting custom retail pavilions, overhead truss and track spotlighting, ground-level cargo loading, buyer registration foyer, and 100% generator backup."
  },
  {
    key: "intimate",
    tab: "04 / Mini Hall & Seminar",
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
    <div className="rounded-[6px] bg-white border border-zamra-sand overflow-hidden">
      <div
        className="grid grid-cols-2 lg:grid-cols-4 border-b border-zamra-sand"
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
              className={`text-left px-5 py-4 text-xs font-bold uppercase tracking-[0.13em] transition-colors border-b-2 ${
                active
                  ? "bg-zamra-obsidian text-zamra-gold border-zamra-gold"
                  : "bg-zamra-ivory/60 text-zamra-ink border-transparent hover:bg-zamra-ivory"
              }`}
            >
              {item.tab}
            </button>
          );
        })}
      </div>

      <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-zamra-gold-deep">
            {current.hall}
          </div>
          <h3 className="font-display text-3xl font-medium text-zamra-ink">
            {current.title}
          </h3>
          <p className="text-sm sm:text-[15px] text-zamra-muted leading-relaxed">
            {current.notes}
          </p>
        </div>

        <div className="lg:col-span-4">
          <div className="rounded-[4px] bg-zamra-ivory border border-zamra-sand p-5 space-y-3">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-zamra-muted">
              Indicative Capacity
            </div>
            <div className="font-display text-2xl sm:text-3xl font-semibold text-zamra-ink">
              {current.capacity}
            </div>
            <Link
              href="/contact?service=venue-and-events#enquiry-form"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-zamra-gold-deep hover:text-zamra-ink"
            >
              <span>Request Custom Floorplan</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
