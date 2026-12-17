"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const LAYOUTS = [
  {
    key: "theatre",
    tab: "Seated Hall",
    hall: "Main Convention Hall",
    title: "Wedding Ceremony & Conference Seating",
    capacity: "Up to 3,500 Seated / 5,250 Floating*",
    notes:
      "Cushioned auditorium seating with a central aisle, front-row VIP lounge sofas, and a clear pillarless view of the main stage and twin LED screens."
  },
  {
    key: "banquet",
    tab: "Dining Setup",
    hall: "Same-Level Dining Hall",
    title: "Step-Free Wedding Feast & Banquet Dining",
    capacity: "About 800 Dining Guests per Sitting",
    notes:
      "Located on the same floor level as the main hall—accommodating about 800 guests per sitting for sadhya, buffet, or round-table dining without stairs."
  },
  {
    key: "exhibition",
    tab: "Exhibition Stalls",
    hall: "Pillarless Exhibition Hall",
    title: "Multi-Aisle Exhibition & Trade Fair Floor",
    capacity: "Custom Stall Layout (~26,000 sq. ft.*)",
    notes:
      "Open pillarless floor supporting custom exhibition stalls, overhead lighting, ground-level loading access, registration foyer, and backup power."
  },
  {
    key: "intimate",
    tab: "Mini Hall & Meetings",
    hall: "The Mini Hall",
    title: "Smaller Celebrations, Meetings & Breakout Sessions",
    capacity: "Smaller Events (Confirming Exact Capacity*)",
    notes:
      "Air-conditioned hall suited to engagements, pre-wedding events, family dinners, workshops, and conference breakout sessions."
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
              Capacity Guide
            </div>
            <div className="font-num text-xl sm:text-2xl font-bold text-zamra-text tracking-tight">
              {current.capacity}
            </div>
            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zamra-gold-deep hover:underline"
            >
              <span>Book a Venue Tour</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
