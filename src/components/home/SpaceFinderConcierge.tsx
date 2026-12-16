"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check, MessageCircle } from "lucide-react";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const OCCASIONS = [
  { id: "wedding", label: "Wedding & Reception", tag: "Celebration" },
  { id: "celebration", label: "Engagement / Family Event", tag: "Pre-Wedding & Family" },
  { id: "conference", label: "Conference / Convention", tag: "Corporate & Academic" },
  { id: "exhibition", label: "Exhibition / Trade Fair", tag: "B2B & Public Expo" },
  { id: "room-stay", label: "Rooms & Bridal Suites", tag: "On-Site Stay" }
] as const;

const SCALES = [
  { id: "intimate", label: "Up to 300", guests: 250, desc: "Smaller Event" },
  { id: "classic", label: "300 – 1,000", guests: 800, desc: "Mid-Sized Event" },
  { id: "grand", label: "1,000 – 2,500", guests: 1800, desc: "Large Event" },
  { id: "monumental", label: "2,500 – 5,250", guests: 3500, desc: "Seated / Floating*" }
] as const;

const MODES = [
  {
    id: "venue-and-events",
    label: "Venue + Décor & Event Management",
    note: "Hire the venue and ask Zamra for stage decoration, planning, and coordination."
  },
  {
    id: "venue-only",
    label: "Venue Hire Only",
    note: "Book the space and facilities, and work with your own decorator and event team."
  },
  {
    id: "event-management",
    label: "Decoration or Event Management",
    note: "Ask Zamra about stage styling or on-the-day coordination for your booking."
  },
  {
    id: "site-visit",
    label: "Book a Venue Tour",
    note: "Visit North Kalamassery to view the halls, dining area, and rooms in person."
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
          recommendedSpace: "On-Site Bridal Suites & Guest Rooms",
          spatialFlow:
            "Air-conditioned bridal and groom dressing suites with built-in lockers near the stage, plus on-site guest rooms and VIP green rooms.",
          parkingAndSupport: "On-site guest parking and 24/7 generator power backup."
        }
      : occasion === "exhibition"
      ? {
          spaceParam: "exhibition-hall",
          image: "/img/webp/gallery-16.webp",
          recommendedSpace: "Pillarless Exhibition Hall + Registration Foyer",
          spatialFlow:
            "Open pillarless floor for multi-stall exhibitions and trade fairs, with overhead lighting and ground-level loading access.",
          parkingAndSupport:
            "On-site parking for 500+ cars, generator power backup, and organiser green rooms."
        }
      : activeScale.id === "intimate"
      ? {
          spaceParam: "mini-hall",
          image: "/img/celebrations/mini-hall-boutique-stage.webp",
          recommendedSpace: "The Mini Hall + On-Site Suites",
          spatialFlow:
            "Air-conditioned hall suited to smaller celebrations and meetings (exact capacity being confirmed*), with optional stage decoration.",
          parkingAndSupport:
            "On-site parking for 500+ cars and covered drop-off at the entrance."
        }
      : activeScale.id === "monumental"
      ? {
          spaceParam: "full-precinct",
          image: "/img/celebrations/royal-gold-stage.webp",
          recommendedSpace: "Main Convention Hall + Step-Free Dining Hall",
          spatialFlow:
            "Up to 3,500 seated guests (or up to 5,250 floating guests*), with step-free dining accommodating about 800 guests per sitting on the same floor.",
          parkingAndSupport:
            "Bridal and VIP suites, twin LED screens, coach access, and 500+ car parking."
        }
      : {
          spaceParam: "main-hall",
          image: "/img/celebrations/chandelier-aisle-arch.webp",
          recommendedSpace: "Main Convention Hall + Same-Level Dining Area",
          spatialFlow:
            "Pillarless seating up to 3,500 with twin LED screens, connected step-free to our dining area (about 800 guests per sitting).",
          parkingAndSupport:
            "Access to air-conditioned bridal or VIP suites with lockers and 500+ car parking."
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

  const waMessage = `Hello Zamra International, we are planning a ${activeOccasion.label} (${activeScale.label} guests) and are interested in: ${activeMode.label}. Recommended setup: ${blueprint.recommendedSpace}. We would like to enquire about availability or book a venue tour.`;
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
            Event &amp; Space Planner
          </span>
          <h2
            id="bespoke-planner-heading"
            className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
          >
            Find the right setup in three steps
          </h2>
          <p className="text-sm sm:text-base text-zamra-muted leading-relaxed">
            Select your occasion, expected guest range, and the services you
            need to preview a recommended setup and enquire about availability.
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
                  Expected Guest Count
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
                  Services Needed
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
                    Recommended Setup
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
                      Space &amp; Capacity
                    </span>
                    {blueprint.spatialFlow}
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/45 mb-0.5">
                      Rooms, Power &amp; Parking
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
                <span>Book a Venue Tour</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href={enquiryHref}
                  className="min-h-[44px] inline-flex items-center justify-center px-3 text-center leading-tight rounded-full border border-white/20 hover:border-zamra-gold text-white text-xs font-medium transition-colors"
                >
                  Enquire About Availability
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
