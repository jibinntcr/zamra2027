"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const OCCASIONS = [
  { id: "wedding", label: "Wedding & Reception", tag: "Celebration" },
  { id: "celebration", label: "Engagement / Milestone", tag: "Family & Pre-Wedding" },
  { id: "conference", label: "Conference / Summit", tag: "Medical & Corporate" },
  { id: "exhibition", label: "Trade Exhibition / Expo", tag: "B2B & Consumer" },
  { id: "room-stay", label: "Bridal & Guest Suites", tag: "On-Campus Stay" }
] as const;

const SCALES = [
  { id: "intimate", label: "Up to 300", guests: 250, desc: "Boutique / Breakout" },
  { id: "classic", label: "300 – 1,000", guests: 800, desc: "Single-Sitting Feast" },
  { id: "grand", label: "1,000 – 2,500", guests: 1800, desc: "Grand Auditorium" },
  { id: "monumental", label: "2,500 – 5,250", guests: 3500, desc: "Full Precinct Scale" }
] as const;

const MODES = [
  {
    id: "venue-and-events",
    label: "Venue + Zamra Event Management",
    note: "Turnkey space, suites, stage/booth styling, AV & dining flow."
  },
  {
    id: "venue-only",
    label: "Venue Hire Only",
    note: "Bring your own planners & caterers with full AC, power & parking."
  },
  {
    id: "event-management",
    label: "Ask Zamra to Organise",
    note: "Dedicated Zamra producers designing and running your occasion."
  },
  {
    id: "site-visit",
    label: "Guided Private Tour First",
    note: "Walk the halls, dining floor, Mini Hall, and suites in person."
  }
] as const;

export function SpaceFinderConcierge() {
  const [occasion, setOccasion] = useState<string>("wedding");
  const [scaleId, setScaleId] = useState<string>("grand");
  const [modeId, setModeId] = useState<string>("venue-and-events");

  const activeOccasion =
    OCCASIONS.find((o) => o.id === occasion) ?? OCCASIONS[0];
  const activeScale = SCALES.find((s) => s.id === scaleId) ?? SCALES[2];
  const activeMode = MODES.find((m) => m.id === modeId) ?? MODES[0];

  const blueprint =
    occasion === "room-stay"
      ? {
          spaceParam: "rooms",
          image: "/img/celebrations/twilight-porte-cochere.webp",
          recommendedSpace: "Bridal & Groom Suites + On-Site Guest Rooms",
          spatialFlow:
            "Climate-controlled private dressing suites with built-in ornament lockers steps from the main stage, plus family & VIP green rooms.",
          parkingAndSupport: "Reserved on-campus guest parking & 24/7 power redundancy."
        }
      : occasion === "exhibition"
      ? {
          spaceParam: "exhibition-hall",
          image: "/img/webp/gallery-16.webp",
          recommendedSpace: "Pillarless Exhibition Floor + Registration Foyer",
          spatialFlow:
            "100% column-free marble trade floor supporting custom brand pavilions, overhead truss spotlighting, and ground-level cargo access.",
          parkingAndSupport:
            "500+ visitor parking spaces, heavy-duty DG power backup & organizer green rooms."
        }
      : activeScale.id === "intimate"
      ? {
          spaceParam: "mini-hall",
          image: "/img/celebrations/mini-hall-boutique-stage.webp",
          recommendedSpace: "The Mini Hall + Private Hospitality Suites",
          spatialFlow:
            "Acoustic wave-baffled boutique hall ideal for 100–300 guests with custom stage styling and single-sitting dining.",
          parkingAndSupport:
            "Full 500+ car campus forecourt & covered porte-cochère arrival."
        }
      : activeScale.id === "monumental"
      ? {
          spaceParam: "full-precinct",
          image: "/img/celebrations/royal-gold-stage.webp",
          recommendedSpace: "Full Precinct: Main Hall + Same-Level 800-Seat Banquet",
          spatialFlow:
            "Up to 3,500 seated / 5,250 floating guests with continuous step-free rotational dining (~800 per sitting) on the exact same level.",
          parkingAndSupport:
            "Full suite allocation, dual LED walls, coach bays & 500+ car valet supervision."
        }
      : {
          spaceParam: "main-hall",
          image: "/img/celebrations/chandelier-aisle-arch.webp",
          recommendedSpace: "Main Convention Hall + Same-Level Banquet Zone",
          spatialFlow:
            "Unbroken sightlines to the elevated stage and twin LED walls, flowing step-free into our 800-seat air-conditioned dining zone.",
          parkingAndSupport:
            "Includes access to AC Bridal / VIP Suites with lockers & 500+ car parking."
        };

  const serviceParam = occasion === "room-stay" ? "rooms" : modeId;
  const tourHref = `/contact?service=site-visit&occasion=${encodeURIComponent(
    occasion
  )}&space=${encodeURIComponent(blueprint.spaceParam)}&guests=${
    activeScale.guests
  }#enquiry-form`;
  const enquiryHref = `/contact?service=${encodeURIComponent(
    serviceParam
  )}&occasion=${encodeURIComponent(occasion)}&space=${encodeURIComponent(
    blueprint.spaceParam
  )}&guests=${activeScale.guests}#enquiry-form`;

  const waMessage = `Hello Zamra International, we are planning a ${activeOccasion.label} (${activeScale.label} guests) and are interested in: ${activeMode.label}. Recommended setup: ${blueprint.recommendedSpace}. We would love to check dates or book a private tour.`;
  const waHref = `https://wa.me/${
    ZAMRA_BRAND.contact.whatsappDigits
  }?text=${encodeURIComponent(waMessage)}`;

  return (
    <section
      className="py-24 sm:py-32 bg-zamra-subtle border-y border-zamra-border transition-colors"
      aria-labelledby="bespoke-planner-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-2xl space-y-3 mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
            Interactive Venue Concierge
          </span>
          <h2
            id="bespoke-planner-heading"
            className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
          >
            Tailor Zamra to your occasion in three steps.
          </h2>
          <p className="text-sm sm:text-base text-zamra-muted leading-relaxed">
            Select your occasion, guest count range, and preferred hosting
            support to preview your recommended campus blueprint and book a
            private walkthrough.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Cols: Polished Multi-Step Selection UI */}
          <div className="lg:col-span-7 rounded-2xl bg-zamra-surface border border-zamra-border p-6 sm:p-9 shadow-card space-y-8">
            {/* Step 1 */}
            <div className="space-y-3.5">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-zamra-gold/20 text-zamra-gold-deep text-xs font-bold inline-flex items-center justify-center">
                  1
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-zamra-muted">
                  Choose Your Occasion
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {OCCASIONS.map((item) => {
                  const active = item.id === occasion;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setOccasion(item.id)}
                      className={`relative text-left px-4 py-3.5 rounded-2xl border transition-all min-h-[58px] ${
                        active
                          ? "bg-zamra-gold/15 border-zamra-gold ring-1 ring-zamra-gold shadow-sm"
                          : "bg-zamra-subtle/70 border-zamra-border hover:border-zamra-gold/60"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] text-zamra-muted font-medium">
                          {item.tag}
                        </span>
                        {active ? (
                          <span className="w-4 h-4 rounded-full bg-zamra-gold text-[#121212] inline-flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                        ) : null}
                      </div>
                      <div className="text-[13px] font-semibold text-zamra-text mt-0.5">
                        {item.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 */}
            <div className="space-y-3.5">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-zamra-gold/20 text-zamra-gold-deep text-xs font-bold inline-flex items-center justify-center">
                  2
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-zamra-muted">
                  Expected Guest Scale
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {SCALES.map((sc) => {
                  const active = sc.id === scaleId;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setScaleId(sc.id)}
                      className={`text-left px-4 py-3.5 rounded-2xl border transition-all min-h-[64px] ${
                        active
                          ? "bg-zamra-gold/15 border-zamra-gold ring-1 ring-zamra-gold shadow-sm"
                          : "bg-zamra-subtle/70 border-zamra-border hover:border-zamra-gold/60"
                      }`}
                    >
                      <div className="font-display text-lg sm:text-xl font-semibold text-zamra-text leading-tight">
                        {sc.label}
                      </div>
                      <div className="text-[11px] text-zamra-muted mt-1">
                        {sc.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3 */}
            <div className="space-y-3.5">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-zamra-gold/20 text-zamra-gold-deep text-xs font-bold inline-flex items-center justify-center">
                  3
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-zamra-muted">
                  How Should Zamra Assist?
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {MODES.map((m) => {
                  const active = m.id === modeId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setModeId(m.id)}
                      className={`text-left px-4 py-3.5 rounded-2xl border transition-all ${
                        active
                          ? "bg-zamra-gold/15 border-zamra-gold ring-1 ring-zamra-gold shadow-sm"
                          : "bg-zamra-subtle/70 border-zamra-border hover:border-zamra-gold/60"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-semibold text-zamra-text">
                          {m.label}
                        </span>
                        {active ? (
                          <span className="w-4 h-4 rounded-full bg-zamra-gold text-[#121212] inline-flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                        ) : null}
                      </div>
                      <div className="text-xs text-zamra-muted mt-1 leading-snug">
                        {m.note}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Photography-Integrated Recommended Blueprint Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#141413] text-white border border-white/10 shadow-card-hover overflow-hidden flex flex-col justify-between">
            <div>
              {/* Live Space Preview Photo */}
              <div className="relative aspect-[16/9] w-full bg-[#121212]">
                <Image
                  src={blueprint.image}
                  alt={blueprint.recommendedSpace}
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141413] via-[#141413]/25 to-transparent" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-zamra-gold-light">
                    Recommended Blueprint
                  </span>
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[11px] text-white/85">
                    {activeScale.label} Guests
                  </span>
                </div>
              </div>

              <div className="p-7 sm:p-8 space-y-5">
                <div className="space-y-1.5">
                  <div className="text-xs text-zamra-gold-light font-medium">
                    {activeOccasion.label} &bull; {activeMode.label}
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium leading-snug text-white">
                    {blueprint.recommendedSpace}
                  </h3>
                </div>

                <div className="space-y-3.5 pt-3 border-t border-white/10 text-sm text-white/75 leading-relaxed">
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45 mb-0.5">
                      Spatial Flow
                    </span>
                    {blueprint.spatialFlow}
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45 mb-0.5">
                      Suites, Power &amp; Arrival
                    </span>
                    {blueprint.parkingAndSupport}
                  </div>
                </div>
              </div>
            </div>

            <div className="px-7 sm:px-8 pb-7 sm:pb-8 space-y-2.5">
              <Link
                href={tourHref}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
              >
                <span>Book Private Tour for This Setup</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href={enquiryHref}
                  className="min-h-[44px] inline-flex items-center justify-center px-4 rounded-full border border-white/20 hover:border-zamra-gold text-white text-xs font-medium transition-colors"
                >
                  Check Dates
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 rounded-full bg-[#156038] hover:bg-[#1B7746] text-white text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
