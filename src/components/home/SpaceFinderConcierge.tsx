"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck,
  Check,
  CheckCircle2,
  LayoutGrid,
  Phone,
  Presentation,
  Send,
  Sparkles,
  Users
} from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { ZamraBrandLoader } from "@/components/ZamraBrandLoader";
import { ZAMRA_BRAND } from "@/data/zamra-data";

interface HallGuideOption {
  id: "wedding" | "celebration" | "conference" | "exhibition";
  tabLabel: string;
  icon: typeof Sparkles;
  hallBadge: string;
  hallTitle: string;
  plainSummary: string;
  image: string;
  spaceParam: string;
  venueHash: string;
  defaultGuestTier: string;
  facts: { label: string; value: string }[];
}

const HALL_GUIDE: HallGuideOption[] = [
  {
    id: "wedding",
    tabLabel: "Wedding & Reception",
    icon: Sparkles,
    hallBadge: "Most Popular for Weddings",
    hallTitle: "Main Convention Hall + Ground-Floor Dining",
    plainSummary:
      "Pillarless air-conditioned ceremony hall connected directly on the same ground floor to our 800-seat dining hall (zero stairs for elders), with AC bridal dressing rooms beside the stage.",
    image: "/img/zamra-stages/sculptural-gold-wave-stage.webp",
    spaceParam: "main-hall",
    venueHash: "main-hall",
    defaultGuestTier: "800-2000",
    facts: [
      { label: "Hall Seating", value: "Up to 3,500" },
      { label: "Dining / Sitting", value: "~800 Guests" },
      { label: "On-Site Parking", value: "500+ Cars" }
    ]
  },
  {
    id: "celebration",
    tabLabel: "Engagement / Small Function",
    icon: Users,
    hallBadge: "For Smaller Gatherings",
    hallTitle: "The Mini Hall (Air-Conditioned)",
    plainSummary:
      "Comfortable, intimately sized AC hall so engagements, nikah ceremonies, birthdays, and family get-togethers feel warm and full—with custom stage decoration available.",
    image: "/img/zamra-stages/champagne-mughlai-arches.webp",
    spaceParam: "mini-hall",
    venueHash: "mini-hall",
    defaultGuestTier: "up-to-250",
    facts: [
      { label: "Ideal Crowd", value: "~150–250*" },
      { label: "Stage Décor", value: "Available" },
      { label: "On-Site Parking", value: "500+ Cars" }
    ]
  },
  {
    id: "conference",
    tabLabel: "Conference / Meeting",
    icon: Presentation,
    hallBadge: "Corporate & Institutional",
    hallTitle: "Main Auditorium + Delegate Dining",
    plainSummary:
      "Clear pillarless view of the main stage and twin LED screens, front-row VIP sofa seating, speaker green rooms, and same-floor lunch dining near Kalamassery Metro & NH 544.",
    image: "/img/webp/carousel-2.webp",
    spaceParam: "main-hall",
    venueHash: "main-hall",
    defaultGuestTier: "250-800",
    facts: [
      { label: "Auditorium", value: "Up to 3,500" },
      { label: "VIP & Speakers", value: "Green Rooms" },
      { label: "Power & AC", value: "Full Backup" }
    ]
  },
  {
    id: "exhibition",
    tabLabel: "Exhibition / Trade Fair",
    icon: LayoutGrid,
    hallBadge: "B2B & Public Expos",
    hallTitle: "Pillarless Exhibition Hall",
    plainSummary:
      "Open, column-free indoor floor for multi-stall exhibitions, trade fairs, and product launches—with easy ground-level vehicle loading, generator backup, and 500+ car parking.",
    image: "/img/webp/gallery-13.webp",
    spaceParam: "exhibition-hall",
    venueHash: "exhibition-hall",
    defaultGuestTier: "2000-plus",
    facts: [
      { label: "Stall Layout", value: "Pillarless Floor" },
      { label: "Visitor Flow", value: "5,000+*" },
      { label: "Loading & Power", value: "Ground Access" }
    ]
  }
];

const GUEST_TIERS = [
  { id: "up-to-250", label: "Up to 250 guests", numeric: 200 },
  { id: "250-800", label: "250 – 800 guests", numeric: 600 },
  { id: "800-2000", label: "800 – 2,000 guests", numeric: 1500 },
  { id: "2000-plus", label: "2,000 – 3,500+ guests", numeric: 3000 }
] as const;

const NEED_OPTIONS = [
  { id: "hall", label: "Hall Booking" },
  { id: "decor", label: "Stage Decoration" },
  { id: "management", label: "Event Management" },
  { id: "visit", label: "Hall Visit / Tour" }
] as const;

interface SubmittedEnquiry {
  reference: string;
  fullName: string;
  phone: string;
  occasionLabel: string;
  hallTitle: string;
  eventDate: string;
  guestLabel: string;
  needsSummary: string;
}

export function SpaceFinderConcierge() {
  const [selectedId, setSelectedId] =
    useState<HallGuideOption["id"]>("wedding");
  const [guestTier, setGuestTier] = useState<string>("800-2000");
  const [eventDate, setEventDate] = useState<string>("");
  const [minDate, setMinDate] = useState<string>("");
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([
    "hall",
    "decor"
  ]);
  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");

  const [dateFeedback, setDateFeedback] = useState<{
    loading: boolean;
    text?: string;
  }>({ loading: false });

  const [errorMsg, setErrorMsg] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [confirmed, setConfirmed] = useState<SubmittedEnquiry | null>(null);

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  const currentHall =
    HALL_GUIDE.find((h) => h.id === selectedId) ?? HALL_GUIDE[0];
  const currentGuestObj =
    GUEST_TIERS.find((g) => g.id === guestTier) ?? GUEST_TIERS[2];

  function handleSelectOccasion(opt: HallGuideOption) {
    setSelectedId(opt.id);
    setGuestTier(opt.defaultGuestTier);
  }

  function toggleNeed(needId: string) {
    setSelectedNeeds((prev) =>
      prev.includes(needId)
        ? prev.length > 1
          ? prev.filter((x) => x !== needId)
          : prev
        : [...prev, needId]
    );
  }

  // Live soft calendar feedback when user picks a date
  useEffect(() => {
    if (!eventDate) {
      setDateFeedback({ loading: false });
      return;
    }
    let cancelled = false;
    setDateFeedback({ loading: true });
    fetch(
      `/api/availability?date=${encodeURIComponent(
        eventDate
      )}&space=${encodeURIComponent(currentHall.spaceParam)}`
    )
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        setDateFeedback({
          loading: false,
          text: data.ok ? data.message : undefined
        });
      })
      .catch(() => {
        if (!cancelled) setDateFeedback({ loading: false });
      });

    return () => {
      cancelled = true;
    };
  }, [eventDate, currentHall.spaceParam]);

  const needsSummary = NEED_OPTIONS.filter((n) =>
    selectedNeeds.includes(n.id)
  )
    .map((n) => n.label)
    .join(", ");

  const directWaMessage = [
    `Hello Zamra International, I would like to enquire about ${currentHall.tabLabel} (${currentHall.hallTitle}).`,
    eventDate ? `Preferred Date: ${eventDate}` : "",
    `Approx. Guests: ${currentGuestObj.label}`,
    needsSummary ? `Looking for: ${needsSummary}` : ""
  ]
    .filter(Boolean)
    .join("\n");

  const directWaHref = `https://wa.me/${
    ZAMRA_BRAND.contact.whatsappDigits
  }?text=${encodeURIComponent(directWaMessage)}`;

  async function handleInlineRegister(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (fullName.trim().length < 2) {
      setErrorMsg("Please enter your name so our bookings team can call you back.");
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      setErrorMsg("Please enter a valid 10-digit mobile or WhatsApp number.");
      return;
    }

    const hasDecorOrMgmt =
      selectedNeeds.includes("decor") || selectedNeeds.includes("management");
    const onlyVisit =
      selectedNeeds.length === 1 && selectedNeeds[0] === "visit";

    const requestedService = onlyVisit
      ? "site-visit"
      : hasDecorOrMgmt
      ? "venue-and-events"
      : "venue-only";

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "venue-concierge",
          requestedService,
          occasion: currentHall.id,
          preferredSpace: currentHall.spaceParam,
          guestCount: currentGuestObj.numeric,
          eventDate,
          fullName: fullName.trim(),
          phone: phone.trim(),
          notes: `Interested in: ${needsSummary} (${currentGuestObj.label}) — ${currentHall.hallTitle}`
        })
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            "Could not register right now. Please call or WhatsApp us directly."
        );
        return;
      }

      setConfirmed({
        reference: data.enquiry.reference,
        fullName: data.enquiry.fullName,
        phone: data.enquiry.phone,
        occasionLabel: currentHall.tabLabel,
        hallTitle: currentHall.hallTitle,
        eventDate,
        guestLabel: currentGuestObj.label,
        needsSummary
      });
    } catch {
      setErrorMsg(
        "Network error. Please call or WhatsApp +91 98471 33335 directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      className="py-24 sm:py-32 bg-zamra-subtle border-y border-zamra-border transition-colors"
      aria-labelledby="bespoke-planner-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Simple, Clear Layman Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-zamra-border">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
              <span className="zamra-eyebrow text-zamra-gold-deep">
                Check Dates &amp; Connect Directly
              </span>
            </div>
            <h2
              id="bespoke-planner-heading"
              className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
            >
              Book a hall or check dates{" "}
              <span className="italic font-normal text-zamra-gold-deep">
                directly with our office.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-zamra-muted max-w-md leading-relaxed">
            Pick your event type to see which hall suits you best—then call or
            WhatsApp our bookings manager directly, or leave your date and
            phone number for a quick callback.
          </p>
        </div>

        {/* 1-Click Occasion Tabs Across the Top (Simple & Instant for Any Layman) */}
        <div
          role="tablist"
          aria-label="Choose your event type"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {HALL_GUIDE.map((opt) => {
            const active = opt.id === selectedId;
            const Icon = opt.icon;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectOccasion(opt)}
                className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3.5 ${
                  active
                    ? "bg-[#11100E] border-[#C9A227] text-white shadow-md"
                    : "bg-zamra-surface border-zamra-border hover:border-zamra-gold/70 text-zamra-text"
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0 transition-colors ${
                    active
                      ? "bg-zamra-gold text-[#11100E]"
                      : "bg-zamra-gold/15 text-zamra-gold-deep"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-sm font-semibold leading-snug">
                  {opt.tabLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Clean 2-Column Split: Left = Visual Hall Match | Right = Direct Call/WhatsApp + Simple Online Date Registration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* LEFT 6 COLS: Sculpted Couture Visual Hall Preview in Plain Everyday English */}
          <div className="lg:col-span-6 rounded-3xl bg-zamra-surface border border-zamra-border overflow-hidden shadow-card flex flex-col justify-between">
            <div className="p-3.5 pb-0">
              <div className="relative aspect-[16/10] rounded-tl-[16px] rounded-bl-[16px] rounded-tr-[80px] rounded-br-[48px] bg-[#11100E] overflow-hidden ring-1 ring-[#C9A227]/35">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentHall.image}
                    initial={{ opacity: 0.3, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentHall.image}
                      alt={currentHall.hallTitle}
                      fill
                      quality={95}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                <span className="absolute top-3.5 left-4 px-3.5 py-1 rounded-full bg-[#11100E]/85 backdrop-blur-md border border-[#C9A227]/45 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zamra-gold-light">
                  {currentHall.hallBadge}
                </span>

                <div className="absolute bottom-4 left-5 right-10 text-white">
                  <span className="text-xs font-medium text-[#F5DC84] block">
                    Recommended Space for {currentHall.tabLabel}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium leading-tight mt-0.5">
                    {currentHall.hallTitle}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-5">
                {/* 3 Simple Numbers Anyone Can Understand at a Glance */}
                <div className="grid grid-cols-3 divide-x divide-zamra-border border-y border-zamra-border py-3.5">
                  {currentHall.facts.map((fact, idx) => (
                    <div
                      key={fact.label}
                      className={
                        idx === 0 ? "pr-3" : idx === 1 ? "px-3" : "pl-3"
                      }
                    >
                      <div className="text-[11px] font-medium text-zamra-muted">
                        {fact.label}
                      </div>
                      <div className="font-num text-base sm:text-lg font-bold text-zamra-text mt-0.5 tracking-tight">
                        {fact.value}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-sm sm:text-[15px] text-zamra-muted leading-relaxed">
                  {currentHall.plainSummary}
                </p>

                {/* Simple Reassurance of Services Available */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    "Book Hall Only or With Décor",
                    "In-House Stage Decoration",
                    "Day-Of Event Coordination"
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-zamra-subtle border border-zamra-border text-xs font-medium text-zamra-text"
                    >
                      <Check className="w-3.5 h-3.5 text-zamra-gold-deep shrink-0" />
                      <span>{pill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 sm:px-7 py-4 bg-zamra-subtle/60 border-t border-zamra-border flex items-center justify-between text-xs">
              <span className="text-zamra-muted">
                GS Park, Kinfra &bull; Kalamassery, Kochi
              </span>
              <Link
                href={`/venue#${currentHall.venueHash}`}
                className="inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.13em] text-zamra-gold-deep hover:text-zamra-text transition-colors"
              >
                <span>See Hall &amp; Floorplan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT 6 COLS: Direct Connect (Call / WhatsApp) + Simple Online Date Registration */}
          <div className="lg:col-span-6 relative overflow-hidden rounded-tl-[24px] rounded-tr-[24px] rounded-bl-[24px] rounded-br-[64px] bg-[#11100E] zamra-jaali-pattern text-white border border-[#C9A227]/35 p-6 sm:p-8 shadow-card-hover flex flex-col justify-between gap-6">
            {submitting ? (
              <ZamraBrandLoader
                variant="overlay"
                statusText="Registering Your Enquiry..."
              />
            ) : null}

            <div className="space-y-5">
              {/* PART 1: Instant Direct Connect (How Most Families & Organisers Connect!) */}
              <div className="rounded-[6px] bg-white/[0.05] border border-white/15 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zamra-gold-light block">
                    Talk Directly With Bookings Manager
                  </span>
                  <a
                    href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                    className="font-num text-xl sm:text-2xl font-bold text-white hover:text-zamra-gold-light transition-colors tracking-tight mt-0.5 block"
                  >
                    {ZAMRA_BRAND.contact.phonePrimary}
                  </a>
                  <span className="font-num text-xs text-white/60">
                    Office: {ZAMRA_BRAND.contact.phoneSecondary}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <a
                    href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                    aria-label={`Call ${ZAMRA_BRAND.contact.phonePrimary}`}
                    title="Call Bookings Manager"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-hover text-[#11100E] text-xs font-bold uppercase tracking-[0.12em] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={directWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat on WhatsApp"
                    title="Chat on WhatsApp"
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[4px] bg-[#1E8E4B] hover:bg-[#17733C] text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Clean Divider */}
              <div className="flex items-center gap-3">
                <span className="h-[1px] flex-1 bg-white/15" />
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/60">
                  Or Register Your Date Online for Callback
                </span>
                <span className="h-[1px] flex-1 bg-white/15" />
              </div>

              {/* PART 2: Dead-Simple Online Registration Form (Saved Straight to /api/enquiries!) */}
              {confirmed ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-[6px] bg-white/[0.06] border border-zamra-gold/50 p-6 space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#1E8E4B]/25 text-emerald-300 inline-flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-zamra-gold-light block">
                        Registered &bull; Ref {confirmed.reference}
                      </span>
                      <h3 className="font-display text-2xl font-medium text-white">
                        Thank you, {confirmed.fullName}.
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-white/80 leading-relaxed">
                    Our Kalamassery office has received your{" "}
                    <strong className="text-white">
                      {confirmed.occasionLabel}
                    </strong>{" "}
                    enquiry
                    {confirmed.eventDate ? ` for ${confirmed.eventDate}` : ""}{" "}
                    and will call you shortly on{" "}
                    <strong className="font-num text-white">
                      {confirmed.phone}
                    </strong>{" "}
                    after checking the booking diary.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={`https://wa.me/${
                        ZAMRA_BRAND.contact.whatsappDigits
                      }?text=${encodeURIComponent(
                        `Hello Zamra International, I registered an online enquiry (${confirmed.reference}) for ${confirmed.occasionLabel}${
                          confirmed.eventDate ? ` on ${confirmed.eventDate}` : ""
                        } (${confirmed.guestLabel}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-[4px] bg-[#1E8E4B] hover:bg-[#17733C] text-white text-xs font-bold uppercase tracking-[0.13em] transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmed(null)}
                      className="inline-flex items-center min-h-[44px] px-4 rounded-[4px] border border-white/20 hover:border-zamra-gold text-xs font-semibold text-white/85 transition-colors"
                    >
                      Check Another Date
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleInlineRegister}
                  noValidate
                  className="space-y-4"
                >
                  {errorMsg ? (
                    <div
                      role="alert"
                      className="rounded-[4px] bg-red-500/15 border border-red-400/40 px-3.5 py-2.5 flex items-center gap-2 text-xs text-red-200"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  ) : null}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="concierge-name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80 mb-1.5"
                      >
                        Your Name{" "}
                        <span className="text-zamra-gold-light">*</span>
                      </label>
                      <input
                        id="concierge-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Enter your name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full min-h-[46px] px-3.5 rounded-[4px] bg-white/[0.06] border border-white/15 focus:border-zamra-gold focus:outline-none text-sm text-white placeholder:text-white/40"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="concierge-phone"
                        className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80 mb-1.5"
                      >
                        Phone / WhatsApp{" "}
                        <span className="text-zamra-gold-light">*</span>
                      </label>
                      <input
                        id="concierge-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="+91 98XXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="font-num w-full min-h-[46px] px-3.5 rounded-[4px] bg-white/[0.06] border border-white/15 focus:border-zamra-gold focus:outline-none text-sm text-white placeholder:text-white/40"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="concierge-date"
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80 mb-1.5"
                      >
                        <CalendarCheck className="w-3.5 h-3.5 text-zamra-gold-light" />
                        <span>Event Date (Optional)</span>
                      </label>
                      <input
                        id="concierge-date"
                        type="date"
                        min={minDate || undefined}
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        style={{ colorScheme: "dark" }}
                        className="font-num w-full min-h-[46px] px-3.5 rounded-[4px] bg-white/[0.06] border border-white/15 focus:border-zamra-gold focus:outline-none text-sm text-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="concierge-guests"
                        className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80 mb-1.5"
                      >
                        Expected Guests
                      </label>
                      <select
                        id="concierge-guests"
                        value={guestTier}
                        onChange={(e) => setGuestTier(e.target.value)}
                        style={{ colorScheme: "dark" }}
                        className="w-full min-h-[46px] px-3.5 rounded-[4px] bg-[#1A1815] border border-white/15 focus:border-zamra-gold focus:outline-none text-sm text-white"
                      >
                        {GUEST_TIERS.map((g) => (
                          <option key={g.id} value={g.id}>
                            {g.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {dateFeedback.loading ? (
                    <p className="text-xs text-white/60">
                      Checking Kalamassery desk calendar...
                    </p>
                  ) : dateFeedback.text ? (
                    <p className="text-xs text-emerald-300 font-medium">
                      {dateFeedback.text}
                    </p>
                  ) : null}

                  {/* Simple 2x2 Untruncated Multi-Select Checkboxes: What Services Do You Want? */}
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80 mb-2">
                      What do you need help with? (Select one or more)
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      {NEED_OPTIONS.map((need) => {
                        const active = selectedNeeds.includes(need.id);
                        return (
                          <button
                            key={need.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleNeed(need.id)}
                            className={`px-3.5 py-2.5 rounded-[4px] border text-xs font-medium flex items-center gap-2.5 text-left transition-all ${
                              active
                                ? "bg-zamra-gold/20 border-zamra-gold text-zamra-gold-light"
                                : "bg-white/[0.04] border-white/15 text-white/75 hover:text-white hover:border-white/30"
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-[3px] border inline-flex items-center justify-center shrink-0 transition-colors ${
                                active
                                  ? "bg-zamra-gold border-zamra-gold text-[#11100E]"
                                  : "border-white/35 bg-transparent"
                              }`}
                            >
                              {active ? (
                                <Check className="w-3 h-3 stroke-[3]" />
                              ) : null}
                            </span>
                            <span>{need.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="zamra-enquire-btn w-full min-h-[50px] inline-flex items-center justify-center gap-2 px-6 rounded-[4px] text-[#11100E] text-xs font-bold uppercase tracking-[0.15em] disabled:opacity-60"
                  >
                    <Send className="w-4 h-4 relative z-10" />
                    <span className="relative z-10">
                      Register Date &amp; Request Callback
                    </span>
                  </button>
                </form>
              )}
            </div>

            <p className="text-[11.5px] text-white/55 border-t border-white/10 pt-3.5 leading-relaxed">
              No online advance payment required &bull; Our Kalamassery bookings
              office verifies your date and invites you for a hall visit before
              confirmation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
