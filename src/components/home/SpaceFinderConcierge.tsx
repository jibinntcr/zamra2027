"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const OCCASIONS = [
  { id: "wedding", label: "Wedding / Reception", tag: "Celebration" },
  { id: "celebration", label: "Engagement / Milestone", tag: "Intimate & Family" },
  { id: "conference", label: "Conference / Summit", tag: "Medical & Corporate" },
  { id: "exhibition", label: "Trade Exhibition / Expo", tag: "B2B & Consumer" },
  { id: "room-stay", label: "Bridal & Guest Suites", tag: "On-Site Stay" }
] as const;

const SCALES = [
  { id: "intimate", label: "Up to 300", guests: 250, desc: "Boutique / Breakout" },
  { id: "classic", label: "300 – 1,000", guests: 800, desc: "Single-Sitting Feast" },
  { id: "grand", label: "1,000 – 2,500", guests: 1800, desc: "Grand Auditorium" },
  { id: "monumental", label: "2,500 – 5,250", guests: 3500, desc: "Full Campus Scale" }
] as const;

const MODES = [
  {
    id: "venue-and-events",
    label: "Venue + Zamra Event Management",
    note: "Turnkey space, suites, stage/booth fabrication, AV & dining flow."
  },
  {
    id: "venue-only",
    label: "Venue Hire Only",
    note: "Bring your own planners & caterers with full AC, power & parking."
  },
  {
    id: "event-management",
    label: "Ask Zamra to Organise",
    note: "Dedicated Zamra producers conceptualising and running your occasion."
  },
  {
    id: "site-visit",
    label: "Book a Guided Walkthrough First",
    note: "Tour the halls, dining floor, Mini Hall, and suites in person."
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

  // Customer-centric spatial recommendation
  const blueprint =
    occasion === "room-stay"
      ? {
          spaceParam: "rooms",
          recommendedSpace: "Bridal & Groom Suites + On-Site Guest Rooms",
          spatialFlow:
            "Climate-controlled private dressing suites with ornament lockers steps from the main stage, plus family & VIP green rooms.",
          parkingAndSupport: "Reserved on-campus guest parking & 24/7 power redundancy."
        }
      : occasion === "exhibition"
      ? {
          spaceParam: "exhibition-hall",
          recommendedSpace: "Pillarless Exhibition Floor + Registration Foyer",
          spatialFlow:
            "100% column-free marble trade floor supporting custom brand pavilions, overhead truss spotlighting, and ground-level cargo access.",
          parkingAndSupport:
            "500+ visitor parking spaces, heavy-duty DG power backup & organizer green rooms."
        }
      : activeScale.id === "intimate"
      ? {
          spaceParam: "mini-hall",
          recommendedSpace: "The Mini Hall + Private Hospitality Suites",
          spatialFlow:
            "Acoustic wave-baffled boutique hall ideal for 100–300 guests with custom stage styling and single-sitting dining.",
          parkingAndSupport:
            "Full 500+ car campus forecourt & covered porte-cochère arrival."
        }
      : activeScale.id === "monumental"
      ? {
          spaceParam: "full-precinct",
          recommendedSpace: "Full Precinct: Main Hall + Same-Level 800-Seat Banquet",
          spatialFlow:
            "Up to 3,500 seated / 5,250 floating guests with continuous step-free rotational dining (~800 per sitting) on the exact same level.",
          parkingAndSupport:
            "Full suite allocation, dual LED walls, coach bays & 500+ car valet supervision."
        }
      : {
          spaceParam: "main-hall",
          recommendedSpace: "Main Convention Hall + Same-Level Banquet Zone",
          spatialFlow:
            "Unbroken sightlines to the elevated stage and twin LED walls, flowing step-free into our 800-seat air-conditioned dining zone.",
          parkingAndSupport:
            "Includes access to AC Bridal / VIP Suites with lockers & 500+ car parking."
        };

  const serviceParam = occasion === "room-stay" ? "rooms" : modeId;
  const enquiryHref = `/contact?service=${encodeURIComponent(
    serviceParam
  )}&occasion=${encodeURIComponent(occasion)}&space=${encodeURIComponent(
    blueprint.spaceParam
  )}&guests=${activeScale.guests}#enquiry-form`;

  const waMessage = `Hello Zamra International, we are planning a ${activeOccasion.label} (${activeScale.label} guests) and are interested in: ${activeMode.label}. Recommended setup: ${blueprint.recommendedSpace}. Please share availability and next steps.`;
  const waHref = `https://wa.me/${
    ZAMRA_BRAND.contact.whatsappDigits
  }?text=${encodeURIComponent(waMessage)}`;

  return (
    <section
      className="py-24 sm:py-32 bg-zamra-parchment border-y border-zamra-sand"
      aria-labelledby="bespoke-planner-heading"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="max-w-2xl space-y-3 mb-14">
          <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-zamra-gold-deep">
            <span className="w-7 h-px bg-zamra-gold-deep" />
            <span>Interactive Venue Concierge</span>
          </div>
          <h2
            id="bespoke-planner-heading"
            className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-medium leading-[1.06] text-zamra-ink"
          >
            Shape your occasion in three taps.
          </h2>
          <p className="text-sm sm:text-base text-zamra-muted leading-relaxed">
            No rigid forms before you are ready. Choose your occasion, guest
            scale, and how you want our team involved—then request a tailored
            proposal or chat directly with a Zamra producer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 7 Cols: Three Tactile Architectural Choices */}
          <div className="lg:col-span-7 bg-white border border-zamra-sand rounded-[6px] p-6 sm:p-9 space-y-8">
            {/* Step 1 */}
            <div className="space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-zamra-muted">
                01 / What Are You Hosting?
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {OCCASIONS.map((item) => {
                  const active = item.id === occasion;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setOccasion(item.id)}
                      className={`text-left px-4 py-3.5 rounded-[4px] border transition-all min-h-[54px] ${
                        active
                          ? "bg-zamra-obsidian text-zamra-ivory border-zamra-obsidian"
                          : "bg-zamra-ivory/60 text-zamra-ink border-zamra-sand hover:border-zamra-gold-deep"
                      }`}
                    >
                      <div
                        className={`text-[10px] uppercase tracking-[0.14em] ${
                          active ? "text-zamra-gold" : "text-zamra-muted"
                        }`}
                      >
                        {item.tag}
                      </div>
                      <div className="text-xs sm:text-[13px] font-semibold mt-0.5">
                        {item.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2 */}
            <div className="space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-zamra-muted">
                02 / Approximate Guest Scale
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {SCALES.map((sc) => {
                  const active = sc.id === scaleId;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setScaleId(sc.id)}
                      className={`text-left px-3.5 py-3.5 rounded-[4px] border transition-all min-h-[54px] ${
                        active
                          ? "bg-zamra-obsidian text-zamra-ivory border-zamra-obsidian"
                          : "bg-zamra-ivory/60 text-zamra-ink border-zamra-sand hover:border-zamra-gold-deep"
                      }`}
                    >
                      <div
                        className={`font-display text-lg sm:text-xl font-semibold leading-none ${
                          active ? "text-zamra-gold" : "text-zamra-ink"
                        }`}
                      >
                        {sc.label}
                      </div>
                      <div
                        className={`text-[10px] mt-1 ${
                          active ? "text-zamra-ivory/70" : "text-zamra-muted"
                        }`}
                      >
                        {sc.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3 */}
            <div className="space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-zamra-muted">
                03 / How Should Zamra Assist?
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {MODES.map((m) => {
                  const active = m.id === modeId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setModeId(m.id)}
                      className={`text-left px-4 py-3.5 rounded-[4px] border transition-all ${
                        active
                          ? "bg-zamra-obsidian text-zamra-ivory border-zamra-obsidian"
                          : "bg-zamra-ivory/60 text-zamra-ink border-zamra-sand hover:border-zamra-gold-deep"
                      }`}
                    >
                      <div
                        className={`text-xs sm:text-[13px] font-semibold ${
                          active ? "text-zamra-gold" : "text-zamra-ink"
                        }`}
                      >
                        {m.label}
                      </div>
                      <div
                        className={`text-[11px] mt-1 leading-snug ${
                          active ? "text-zamra-ivory/70" : "text-zamra-muted"
                        }`}
                      >
                        {m.note}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Live Architectural Blueprint & Zero-Friction Actions */}
          <div className="lg:col-span-5 bg-zamra-obsidian text-zamra-ivory rounded-[6px] p-7 sm:p-10 border border-zamra-gold/30 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-zamra-gold">
                  Recommended Zamra Blueprint
                </span>
                <span className="text-[11px] font-mono text-zamra-ivory/50">
                  {activeScale.label} Guests
                </span>
              </div>

              <div className="space-y-2">
                <div className="text-xs text-zamra-gold/90 font-medium">
                  {activeOccasion.label} &bull; {activeMode.label}
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-medium leading-tight text-zamra-ivory">
                  {blueprint.recommendedSpace}
                </h3>
              </div>

              <div className="space-y-4 pt-2 border-t border-white/10 text-sm text-zamra-ivory/75 leading-relaxed">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-zamra-ivory/45 mb-1">
                    Spatial Flow
                  </span>
                  {blueprint.spatialFlow}
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-zamra-ivory/45 mb-1">
                    Suites, Power &amp; Arrival
                  </span>
                  {blueprint.parkingAndSupport}
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <Link
                href={enquiryHref}
                className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 px-6 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.15em] transition-colors"
              >
                <span>Continue With This Setup</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 rounded-[4px] bg-[#156038] hover:bg-[#1B7746] text-white text-xs font-bold uppercase tracking-[0.15em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Discuss With Producer on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
