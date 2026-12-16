"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Building2, BedDouble, Sparkles, Utensils } from "lucide-react";

export function SpaceFinderConcierge() {
  const [guests, setGuests] = useState(1200);
  const [serviceMode, setServiceMode] = useState<
    "venue-and-events" | "venue-only" | "event-management"
  >("venue-and-events");

  // Recommendation logic grounded in verified Zamra capacities
  const recommendation =
    guests <= 300
      ? {
          spaceKey: "mini-hall",
          hallTitle: "The Mini Hall + Private Suites",
          diningNote:
            "Single-sitting plated or buffet dining with intimate acoustic comfort.",
          roomNote: "Pair with on-site AC dressing or VIP green rooms as needed.",
          badge: "Intimate & Mid-Scale Perfection"
        }
      : guests <= 1500
      ? {
          spaceKey: "main-hall",
          hallTitle: "Main Convention Hall + Same-Level 800-Seat Banquet Zone",
          diningNote:
            "Smooth 1–2 sitting dining flow on the exact same floor with timber-pergola live counters.",
          roomNote:
            "Includes access to AC Bridal/Groom Suites with secure lockers.",
          badge: "Most Popular Celebration Configuration"
        }
      : {
          spaceKey: "full-precinct",
          hallTitle: "Full Precinct: Main Hall + Banquet Floor + Valet Forecourt",
          diningNote:
            "Continuous rotational banquet service (~800 guests per sitting) + 500+ car valet coordination.",
          roomNote:
            "Full suite & green room allocation plus North Kalamassery guest stay coordination.",
          badge: "Monumental Scale (Up to 3,500 Seated / 5,250 Floating)"
        };

  return (
    <section
      className="py-20 sm:py-24 bg-zamra-parchment border-y border-zamra-sand"
      aria-labelledby="space-finder-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-zamra-noir text-zamra-ivory p-6 sm:p-10 lg:p-12 shadow-luxe border border-zamra-gold/30">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Controls */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-zamra-gold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Interactive Celebration Configurator</span>
              </div>
              <h2
                id="space-finder-heading"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight"
              >
                Tailor Zamra to your guest list in seconds.
              </h2>
              <p className="text-sm text-zamra-ivory/70">
                Slide your expected guest count and choose whether you want the
                venue alone, Zamra’s event management team, or both together.
              </p>

              {/* Guest Slider */}
              <div className="space-y-3 pt-2">
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="concierge-guest-slider"
                    className="text-xs uppercase tracking-widest text-zamra-ivory/70 font-semibold"
                  >
                    Expected Attendance
                  </label>
                  <span className="font-display text-3xl sm:text-4xl font-bold text-zamra-gold">
                    {guests.toLocaleString()} Guests
                  </span>
                </div>
                <input
                  id="concierge-guest-slider"
                  type="range"
                  min={50}
                  max={5000}
                  step={50}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full accent-[#D4AF36] h-2 bg-white/15 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-zamra-ivory/45">
                  <span>50 (Intimate)</span>
                  <span>1,500 (Grand)</span>
                  <span>3,500 (Seated Max)</span>
                  <span>5,000+ (Floating)</span>
                </div>
              </div>

              {/* Service Preference Toggle */}
              <div className="space-y-2">
                <span className="block text-xs uppercase tracking-widest text-zamra-ivory/70 font-semibold">
                  Engagement Preference
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    {
                      id: "venue-and-events" as const,
                      label: "Venue + Event Mgmt"
                    },
                    { id: "venue-only" as const, label: "Venue Hire Only" },
                    {
                      id: "event-management" as const,
                      label: "Ask Zamra to Organise"
                    }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setServiceMode(opt.id)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                        serviceMode === opt.id
                          ? "bg-zamra-gold text-zamra-obsidian border-zamra-gold font-bold"
                          : "bg-white/5 text-zamra-ivory/80 border-white/15 hover:border-zamra-gold/45"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Dynamic Architectural Recommendation Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-gradient-to-br from-zamra-walnut to-zamra-obsidian border border-zamra-gold/40 p-6 sm:p-8 space-y-5">
                <span className="inline-block px-3 py-1 rounded-full bg-zamra-gold/15 border border-zamra-gold/40 text-[11px] font-bold uppercase tracking-wider text-zamra-gold-light">
                  {recommendation.badge}
                </span>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  {recommendation.hallTitle}
                </h3>

                <div className="space-y-3.5 text-sm text-zamra-ivory/80 pt-1">
                  <div className="flex items-start gap-3">
                    <Utensils className="w-4 h-4 text-zamra-gold shrink-0 mt-1" />
                    <span>{recommendation.diningNote}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <BedDouble className="w-4 h-4 text-zamra-gold shrink-0 mt-1" />
                    <span>{recommendation.roomNote}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building2 className="w-4 h-4 text-zamra-gold shrink-0 mt-1" />
                    <span>
                      {serviceMode === "venue-and-events"
                        ? "Turnkey Zamra production team managing stage, florals, AV, dining & valet."
                        : serviceMode === "venue-only"
                        ? "Space-only hire with full central AC, generator backup & vendor load-in support."
                        : "Dedicated Zamra planners designing & executing your complete run-of-show."}
                    </span>
                  </div>
                </div>

                <div className="pt-3 flex flex-wrap gap-3">
                  <Link
                    href={`/contact?service=${serviceMode}&space=${recommendation.spaceKey}&guests=${guests}#enquiry-form`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.12em] transition-all"
                  >
                    <span>Enquire This Exact Setup</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/venue"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-zamra-gold/35 text-zamra-ivory hover:border-zamra-gold text-xs font-semibold uppercase tracking-[0.1em] transition-all"
                  >
                    <span>Compare All Halls</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
