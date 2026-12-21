"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarCheck,
  Mail,
  MapPin,
  Phone
} from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { ZAMRA_BRAND } from "@/data/zamra-data";

interface OccasionConnectOption {
  id: "wedding" | "celebration" | "conference" | "exhibition";
  tabLabel: string;
  hallTitle: string;
  hallMeta: string;
  summary: string;
  image: string;
  spaceParam: string;
  venueHash: string;
}

const OCCASION_OPTIONS: readonly OccasionConnectOption[] = [
  {
    id: "wedding",
    tabLabel: "Weddings & Receptions",
    hallTitle: "Main Convention Hall & Same-Level Dining",
    hallMeta: "Up to 3,500 Seated • ~800 Dining / Sitting • AC Green Rooms",
    summary:
      "Pillarless auditorium connected step-free on the same ground floor to our 800-seat banquet hall, with stage-side bridal dressing and green rooms.",
    image: "/img/zamra-stages/sculptural-gold-wave-stage.webp",
    spaceParam: "main-hall",
    venueHash: "main-hall"
  },
  {
    id: "celebration",
    tabLabel: "Family Celebrations",
    hallTitle: "The Mini Hall",
    hallMeta: "~150–250 Seated* • Central AC • Custom Stage Styling",
    summary:
      "Warm, intimate proportions suited to engagements, nikah ceremonies, family milestones, and private dinners.",
    image: "/img/zamra-stages/champagne-mughlai-arches.webp",
    spaceParam: "mini-hall",
    venueHash: "mini-hall"
  },
  {
    id: "conference",
    tabLabel: "Conferences",
    hallTitle: "Main Auditorium & Delegate Dining",
    hallMeta: "Up to 3,500 Delegates • Twin HD LED Walls • VIP Green Rooms",
    summary:
      "Unobstructed sightlines, front-row VIP lounges, podium-side speaker green rooms, and 500+ on-site parking near Kalamassery Metro.",
    image: "/img/webp/carousel-2.webp",
    spaceParam: "main-hall",
    venueHash: "main-hall"
  },
  {
    id: "exhibition",
    tabLabel: "Exhibitions",
    hallTitle: "Pillarless Exhibition Floor",
    hallMeta: "5,000+ Visitors* • Ground-Level Loading • Full Power Backup",
    summary:
      "Column-free indoor exhibition floor engineered for multi-stall trade fairs, consumer expos, and automotive or product launches.",
    image: "/img/webp/gallery-13.webp",
    spaceParam: "exhibition-hall",
    venueHash: "exhibition-hall"
  }
];

export function SpaceFinderConcierge() {
  const [selectedId, setSelectedId] =
    useState<OccasionConnectOption["id"]>("wedding");

  const currentOccasion =
    OCCASION_OPTIONS.find((h) => h.id === selectedId) ?? OCCASION_OPTIONS[0];

  const directWaMessage = `Hello Zamra International, I would like to connect regarding ${currentOccasion.tabLabel} (${currentOccasion.hallTitle}).`;
  const directWaHref = `https://wa.me/${
    ZAMRA_BRAND.contact.whatsappDigits
  }?text=${encodeURIComponent(directWaMessage)}`;

  const contactPageHref = `/contact?service=venue-and-events&occasion=${encodeURIComponent(
    currentOccasion.id
  )}&space=${encodeURIComponent(currentOccasion.spaceParam)}#enquiry-form`;

  return (
    <section
      className="py-24 lg:py-32 bg-zamra-subtle/75 border-y border-zamra-border transition-colors"
      aria-labelledby="zamra-direct-connect-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Unified Form-Free Hospitality Connect Spread */}
        <div className="rounded-[36px] bg-zamra-surface border border-zamra-border/90 shadow-[0_30px_80px_-28px_rgba(17,16,14,0.12)] p-8 sm:p-11 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* LEFT 5 COLS: Couture 4K Recommended Venue Portrait (Full Column Height) */}
            <div className="lg:col-span-5 flex">
              <div className="relative w-full pr-3 pb-3 flex">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 right-0 bottom-0 zamra-couture-leaf border border-[#C9A227]/45"
                />
                <div className="relative w-full min-h-[380px] lg:min-h-full zamra-couture-leaf overflow-hidden bg-[#12110E] shadow-[0_24px_54px_-16px_rgba(17,16,14,0.25)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentOccasion.image}
                      initial={{ opacity: 0.25, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.25 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={currentOccasion.image}
                        alt={currentOccasion.hallTitle}
                        fill
                        quality={95}
                        sizes="(max-width: 1024px) 92vw, 38vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  <div className="absolute inset-x-6 bottom-6 pr-8 text-white space-y-1.5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F5DC84] block">
                      Recommended Setting
                    </span>
                    <h3 className="font-display text-2xl lg:text-[1.7rem] font-medium leading-snug">
                      {currentOccasion.hallTitle}
                    </h3>
                    <p className="text-xs text-white/75 leading-relaxed">
                      {currentOccasion.hallMeta}
                    </p>
                    <div className="pt-1.5">
                      <Link
                        href={`/venue#${currentOccasion.venueHash}`}
                        className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F5DC84] hover:text-white transition-colors"
                      >
                        <span>View Space Specifications</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT 7 COLS: Effortless Direct Connection Options (Zero Form Fields on Homepage) */}
            <div className="lg:col-span-7 space-y-7">
              {/* Editorial Header */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
                  <span className="zamra-eyebrow text-zamra-gold-deep">
                    Connect With Zamra
                  </span>
                </div>
                <h2
                  id="zamra-direct-connect-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-[2.8rem] font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
                >
                  Speak directly with{" "}
                  <span className="italic font-normal text-zamra-gold-deep">
                    our Kalamassery desk.
                  </span>
                </h2>
                <p className="text-sm sm:text-[15.5px] text-zamra-muted leading-relaxed max-w-xl">
                  Choose your occasion to preview our recommended space, then
                  connect immediately by phone, WhatsApp, email, or schedule a
                  guided venue walkthrough.
                </p>
              </div>

              {/* Single-Row Typographic Occasion Selector */}
              <div className="space-y-3">
                <div
                  role="tablist"
                  aria-label="Select occasion type"
                  className="flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-zamra-border"
                >
                  {OCCASION_OPTIONS.map((opt) => {
                    const active = opt.id === selectedId;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedId(opt.id)}
                        className={`relative shrink-0 whitespace-nowrap pb-3.5 text-[13px] font-medium transition-colors ${
                          active
                            ? "text-zamra-text font-semibold"
                            : "text-zamra-muted hover:text-zamra-text"
                        }`}
                      >
                        <span>{opt.tabLabel}</span>
                        {active ? (
                          <motion.span
                            layoutId="zamra-connect-occasion-underline"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 34
                            }}
                            className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-zamra-gold"
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-zamra-muted leading-relaxed">
                  {currentOccasion.summary}
                </p>
              </div>

              {/* 2x2 Tactile 1-Click Direct Connection Cards (Phone, WhatsApp, Contact/Visit Page, Email) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* 1. Direct Phone Call */}
                <a
                  href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                  className="group relative rounded-2xl bg-zamra-subtle/65 hover:bg-zamra-subtle border border-zamra-border hover:border-[#C9A227]/70 p-5 flex items-start gap-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-16px_rgba(201,162,39,0.28)]"
                >
                  <span className="w-11 h-11 rounded-full bg-gradient-to-b from-[#DFBD4B] to-[#B9911B] text-[#11100E] shadow-[0_8px_18px_-6px_rgba(201,162,39,0.55),inset_0_1px_0_rgba(255,250,224,0.65)] inline-flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 stroke-[2.2]" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep block">
                      Call Bookings Desk
                    </span>
                    <span className="font-num text-lg font-bold text-zamra-text tracking-tight block group-hover:text-zamra-gold-deep transition-colors">
                      {ZAMRA_BRAND.contact.phonePrimary}
                    </span>
                    <span className="text-xs text-zamra-muted block">
                      Office:{" "}
                      <span className="font-num">
                        {ZAMRA_BRAND.contact.phoneSecondary}
                      </span>
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zamra-muted/60 group-hover:text-zamra-gold-deep transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </a>

                {/* 2. Instant WhatsApp Chat */}
                <a
                  href={directWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative rounded-2xl bg-zamra-subtle/65 hover:bg-zamra-subtle border border-zamra-border hover:border-[#1E8E4B]/55 p-5 flex items-start gap-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-16px_rgba(30,142,75,0.25)]"
                >
                  <span className="w-11 h-11 rounded-full bg-[#1E8E4B] text-white shadow-[0_8px_18px_-6px_rgba(30,142,75,0.55),inset_0_1px_0_rgba(255,255,255,0.35)] inline-flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-5 h-5" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1E8E4B] dark:text-[#4AE382] block">
                      Instant Messaging
                    </span>
                    <span className="font-display text-lg font-medium text-zamra-text block">
                      Chat on WhatsApp
                    </span>
                    <span className="text-xs text-zamra-muted block">
                      Fastest reply for dates &amp; halls
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zamra-muted/60 group-hover:text-[#1E8E4B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </a>

                {/* 3. Schedule Tour / Dedicated Contact Page Form */}
                <Link
                  href={contactPageHref}
                  className="group relative rounded-2xl bg-[#12110E] text-white border border-[#C9A227]/40 hover:border-[#E5C558] p-5 flex items-start gap-4 transition-all duration-300 hover:-translate-y-0.5 shadow-[0_18px_40px_-18px_rgba(17,16,14,0.5)]"
                >
                  <span className="w-11 h-11 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/45 text-[#F5DC84] inline-flex items-center justify-center shrink-0">
                    <CalendarCheck className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F5DC84] block">
                      Venue Tour &amp; Enquiry
                    </span>
                    <span className="font-display text-lg font-medium text-white block">
                      Visit Contact Desk
                    </span>
                    <span className="text-xs text-white/65 block">
                      Book a tour or send an online enquiry
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#F5DC84] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </Link>

                {/* 4. Direct Email for Proposals & Event Briefs */}
                <a
                  href={`mailto:${ZAMRA_BRAND.contact.email}`}
                  className="group relative rounded-2xl bg-zamra-subtle/65 hover:bg-zamra-subtle border border-zamra-border hover:border-[#C9A227]/70 p-5 flex items-start gap-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_-16px_rgba(201,162,39,0.22)]"
                >
                  <span className="w-11 h-11 rounded-full bg-zamra-surface border border-zamra-border text-zamra-gold-deep inline-flex items-center justify-center shrink-0 shadow-sm">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep block">
                      Email Proposals
                    </span>
                    <span className="text-[13.5px] font-semibold text-zamra-text break-all sm:break-normal block group-hover:text-zamra-gold-deep transition-colors">
                      {ZAMRA_BRAND.contact.email}
                    </span>
                    <span className="text-xs text-zamra-muted block">
                      Conferences, exhibitions &amp; event briefs
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zamra-muted/60 group-hover:text-zamra-gold-deep transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </a>
              </div>

              {/* Quiet Bottom Campus Walkthrough Strip */}
              <div className="pt-2 border-t border-zamra-border flex flex-wrap items-center justify-between gap-3 text-xs text-zamra-muted">
                <span>
                  Personal hall walkthroughs welcome daily at{" "}
                  <strong className="font-medium text-zamra-text">
                    GS Park, Kinfra, Kalamassery
                  </strong>
                  .
                </span>
                <a
                  href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-[11px] text-zamra-gold-deep hover:underline"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Google Maps Directions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
