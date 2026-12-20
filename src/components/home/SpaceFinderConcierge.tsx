"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Phone
} from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { ZamraBrandLoader } from "@/components/ZamraBrandLoader";
import { ZAMRA_BRAND } from "@/data/zamra-data";

interface OccasionEditorialOption {
  id: "wedding" | "celebration" | "conference" | "exhibition";
  tabLabel: string;
  hallTitle: string;
  hallMeta: string;
  summary: string;
  image: string;
  spaceParam: string;
  venueHash: string;
  defaultGuestTier: string;
}

const OCCASION_OPTIONS: readonly OccasionEditorialOption[] = [
  {
    id: "wedding",
    tabLabel: "Weddings & Receptions",
    hallTitle: "Main Convention Hall & Same-Level Dining",
    hallMeta: "Up to 3,500 Seated • ~800 Dining / Sitting • AC Bridal Suites",
    summary:
      "Pillarless auditorium connected step-free on the same ground floor to our 800-seat banquet hall, with stage-side bridal dressing suites.",
    image: "/img/zamra-stages/sculptural-gold-wave-stage.webp",
    spaceParam: "main-hall",
    venueHash: "main-hall",
    defaultGuestTier: "800-2000"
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
    venueHash: "mini-hall",
    defaultGuestTier: "up-to-250"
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
    venueHash: "main-hall",
    defaultGuestTier: "250-800"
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
    venueHash: "exhibition-hall",
    defaultGuestTier: "2000-plus"
  }
];

const GUEST_TIERS = [
  { id: "up-to-250", label: "Up to 250 guests", numeric: 200 },
  { id: "250-800", label: "250 – 800 guests", numeric: 600 },
  { id: "800-2000", label: "800 – 2,000 guests", numeric: 1500 },
  { id: "2000-plus", label: "2,000 – 3,500+ guests", numeric: 3000 }
] as const;

const SERVICE_PILLS = [
  { id: "hall", label: "Venue Hire" },
  { id: "decor", label: "Stage Décor" },
  { id: "management", label: "Event Management" },
  { id: "visit", label: "Private Venue Tour" }
] as const;

interface SubmittedEnquiry {
  reference: string;
  fullName: string;
  phone: string;
  occasionLabel: string;
  eventDate: string;
  guestLabel: string;
}

export function SpaceFinderConcierge() {
  const [selectedId, setSelectedId] =
    useState<OccasionEditorialOption["id"]>("wedding");
  const [guestTier, setGuestTier] = useState<string>("800-2000");
  const [eventDate, setEventDate] = useState<string>("");
  const [minDate, setMinDate] = useState<string>("");
  const [selectedServices, setSelectedServices] = useState<string[]>([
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

  const currentOccasion =
    OCCASION_OPTIONS.find((h) => h.id === selectedId) ?? OCCASION_OPTIONS[0];
  const currentGuestObj =
    GUEST_TIERS.find((g) => g.id === guestTier) ?? GUEST_TIERS[2];

  function handleSelectOccasion(opt: OccasionEditorialOption) {
    setSelectedId(opt.id);
    setGuestTier(opt.defaultGuestTier);
  }

  function toggleService(serviceId: string) {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.length > 1
          ? prev.filter((x) => x !== serviceId)
          : prev
        : [...prev, serviceId]
    );
  }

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
      )}&space=${encodeURIComponent(currentOccasion.spaceParam)}`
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
  }, [eventDate, currentOccasion.spaceParam]);

  const servicesSummary = SERVICE_PILLS.filter((s) =>
    selectedServices.includes(s.id)
  )
    .map((s) => s.label)
    .join(", ");

  const directWaMessage = [
    `Hello Zamra International, I would like to enquire about ${currentOccasion.tabLabel} (${currentOccasion.hallTitle}).`,
    eventDate ? `Preferred Date: ${eventDate}` : "",
    `Approx. Guests: ${currentGuestObj.label}`,
    servicesSummary ? `Services: ${servicesSummary}` : ""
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
      setErrorMsg("Please enter your full name.");
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      setErrorMsg("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }

    const hasDecorOrMgmt =
      selectedServices.includes("decor") ||
      selectedServices.includes("management");
    const onlyVisit =
      selectedServices.length === 1 && selectedServices[0] === "visit";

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
          occasion: currentOccasion.id,
          preferredSpace: currentOccasion.spaceParam,
          guestCount: currentGuestObj.numeric,
          eventDate,
          fullName: fullName.trim(),
          phone: phone.trim(),
          notes: `Services: ${servicesSummary} (${currentGuestObj.label}) — ${currentOccasion.hallTitle}`
        })
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            "Unable to submit right now. Please call or WhatsApp our desk directly."
        );
        return;
      }

      setConfirmed({
        reference: data.enquiry.reference,
        fullName: data.enquiry.fullName,
        phone: data.enquiry.phone,
        occasionLabel: currentOccasion.tabLabel,
        eventDate,
        guestLabel: currentGuestObj.label
      });
    } catch {
      setErrorMsg(
        "Network interruption. Please call or WhatsApp +91 98471 33335 directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      className="py-24 lg:py-32 bg-zamra-subtle/75 border-y border-zamra-border transition-colors"
      aria-labelledby="private-events-desk-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Single Unified International-Standard Hospitality Sheet */}
        <div className="rounded-[36px] bg-zamra-surface border border-zamra-border/90 shadow-[0_30px_80px_-28px_rgba(17,16,14,0.12)] p-8 sm:p-11 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* LEFT 5 COLS: Serene Couture Venue Portrait + Personal Bookings Desk */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-7">
              <div className="relative pr-3 pb-3">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 right-0 bottom-0 zamra-couture-leaf border border-[#C9A227]/45"
                />
                <div className="relative aspect-[4/4.55] zamra-couture-leaf overflow-hidden bg-[#12110E] shadow-[0_24px_54px_-16px_rgba(17,16,14,0.25)]">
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

              {/* Composed Personal Bookings Desk Strip (Zero Loud Boxes) */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zamra-border pt-6">
                <div className="space-y-0.5">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zamra-muted block">
                    Direct Kalamassery Bookings Desk
                  </span>
                  <a
                    href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                    className="font-display text-2xl font-medium text-zamra-text hover:text-zamra-gold-deep transition-colors block"
                  >
                    {ZAMRA_BRAND.contact.phonePrimary}
                  </a>
                  <span className="text-xs text-zamra-muted block">
                    Office: {ZAMRA_BRAND.contact.phoneSecondary}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <a
                    href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                    aria-label={`Call ${ZAMRA_BRAND.contact.phonePrimary}`}
                    title="Call Bookings Desk"
                    className="inline-flex items-center gap-2 h-11 px-4 rounded-full border border-zamra-border hover:border-zamra-text text-zamra-text text-xs font-semibold tracking-[0.06em] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-zamra-gold-deep" />
                    <span>Call</span>
                  </a>

                  <a
                    href={directWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Enquire on WhatsApp"
                    title="Message on WhatsApp"
                    className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white text-xs font-semibold tracking-[0.06em] shadow-sm transition-colors"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT 7 COLS: International Luxury Atelier Date & Callback Sheet */}
            <div className="lg:col-span-7 relative space-y-8">
              {submitting ? (
                <ZamraBrandLoader
                  variant="overlay"
                  statusText="Sharing With Our Bookings Desk..."
                />
              ) : null}

              {/* Editorial Header */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
                  <span className="zamra-eyebrow text-zamra-gold-deep">
                    Private Events &amp; Date Enquiry
                  </span>
                </div>
                <h2
                  id="private-events-desk-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
                >
                  Enquire about dates{" "}
                  <span className="italic font-normal text-zamra-gold-deep">
                    &amp; personal venue tours.
                  </span>
                </h2>
                <p className="text-sm sm:text-[15.5px] text-zamra-muted leading-relaxed max-w-xl">
                  Select your occasion and leave your preferred date—our
                  Kalamassery hospitality desk checks the venue diary and calls
                  you back personally.
                </p>
              </div>

              {/* Clean Typographic Occasion Selector (Zero SaaS Icon Boxes) */}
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
                        onClick={() => handleSelectOccasion(opt)}
                        className={`relative shrink-0 whitespace-nowrap pb-3.5 text-[13px] font-medium transition-colors ${
                          active
                            ? "text-zamra-text font-semibold"
                            : "text-zamra-muted hover:text-zamra-text"
                        }`}
                      >
                        <span>{opt.tabLabel}</span>
                        {active ? (
                          <motion.span
                            layoutId="zamra-editorial-occasion-underline"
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

              {confirmed ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-3xl bg-zamra-subtle/75 border border-[#C9A227]/45 p-7 sm:p-8 space-y-5"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 inline-flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-5 h-5" />
                    </span>
                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep block">
                        Enquiry Received &bull; Ref {confirmed.reference}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-zamra-text">
                        Thank you, {confirmed.fullName}.
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-zamra-muted leading-relaxed">
                    Our Kalamassery desk has noted your{" "}
                    <strong className="text-zamra-text font-medium">
                      {confirmed.occasionLabel}
                    </strong>{" "}
                    enquiry
                    {confirmed.eventDate ? ` for ${confirmed.eventDate}` : ""}{" "}
                    and will reach out on{" "}
                    <strong className="font-num text-zamra-text font-medium">
                      {confirmed.phone}
                    </strong>{" "}
                    shortly.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={`https://wa.me/${
                        ZAMRA_BRAND.contact.whatsappDigits
                      }?text=${encodeURIComponent(
                        `Hello Zamra International, my enquiry reference is ${confirmed.reference} for ${confirmed.occasionLabel}${
                          confirmed.eventDate ? ` on ${confirmed.eventDate}` : ""
                        } (${confirmed.guestLabel}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-[#12110E] text-white text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#1F1D18] transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 text-[#4AE382]" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmed(null)}
                      className="inline-flex items-center min-h-[44px] px-5 rounded-full border border-zamra-border hover:border-zamra-gold text-xs font-semibold text-zamra-text transition-colors"
                    >
                      Enquire Another Date
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleInlineRegister}
                  noValidate
                  className="space-y-7"
                >
                  {errorMsg ? (
                    <div
                      role="alert"
                      className="rounded-2xl bg-red-500/10 border border-red-500/30 px-4 py-3 flex items-center gap-2.5 text-xs text-red-700 dark:text-red-300"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  ) : null}

                  {/* Minimalist Atelier Underline Inputs (Clean, Effortless & Unboxed) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                    <div>
                      <label
                        htmlFor="concierge-name"
                        className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zamra-muted mb-1.5"
                      >
                        Full Name <span className="text-zamra-gold-deep">*</span>
                      </label>
                      <input
                        id="concierge-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Your name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full py-2.5 bg-transparent border-0 border-b border-zamra-border focus:border-zamra-gold focus:outline-none text-[15px] text-zamra-text placeholder:text-zamra-muted/55 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="concierge-phone"
                        className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zamra-muted mb-1.5"
                      >
                        Phone or WhatsApp{" "}
                        <span className="text-zamra-gold-deep">*</span>
                      </label>
                      <input
                        id="concierge-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        placeholder="+91 98XXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="font-num w-full py-2.5 bg-transparent border-0 border-b border-zamra-border focus:border-zamra-gold focus:outline-none text-[15px] text-zamra-text placeholder:font-sans placeholder:text-zamra-muted/55 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="concierge-date"
                        className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zamra-muted mb-1.5"
                      >
                        Preferred Date{" "}
                        <span className="font-normal normal-case tracking-normal text-zamra-muted/75">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="concierge-date"
                        type="date"
                        min={minDate || undefined}
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="font-num w-full py-2.5 bg-transparent border-0 border-b border-zamra-border focus:border-zamra-gold focus:outline-none text-[15px] text-zamra-text transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="concierge-guests"
                        className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zamra-muted mb-1.5"
                      >
                        Approximate Guests
                      </label>
                      <select
                        id="concierge-guests"
                        value={guestTier}
                        onChange={(e) => setGuestTier(e.target.value)}
                        className="w-full py-2.5 bg-transparent border-0 border-b border-zamra-border focus:border-zamra-gold focus:outline-none text-[15px] text-zamra-text transition-colors cursor-pointer"
                      >
                        {GUEST_TIERS.map((g) => (
                          <option
                            key={g.id}
                            value={g.id}
                            className="bg-zamra-surface text-zamra-text"
                          >
                            {g.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {dateFeedback.loading ? (
                    <p className="text-xs text-zamra-muted">
                      Checking calendar availability...
                    </p>
                  ) : dateFeedback.text ? (
                    <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                      {dateFeedback.text}
                    </p>
                  ) : null}

                  {/* Quiet Pill Chips Instead of Heavy SaaS Checkbox Squares */}
                  <div className="space-y-2.5">
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zamra-muted">
                      Services of Interest
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {SERVICE_PILLS.map((srv) => {
                        const active = selectedServices.includes(srv.id);
                        return (
                          <button
                            key={srv.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleService(srv.id)}
                            className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                              active
                                ? "bg-[#12110E] dark:bg-zamra-gold text-[#F5DC84] dark:text-[#11100E] shadow-sm"
                                : "bg-zamra-subtle/80 hover:bg-zamra-subtle text-zamra-muted hover:text-zamra-text border border-zamra-border"
                            }`}
                          >
                            {srv.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Composed International CTA Row */}
                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex items-center justify-center gap-3 min-h-[50px] px-8 rounded-full bg-[#12110E] hover:bg-[#1E1C17] dark:bg-zamra-gold dark:hover:bg-zamra-gold-hover text-white dark:text-[#11100E] text-xs font-semibold uppercase tracking-[0.16em] shadow-[0_14px_30px_-10px_rgba(17,16,14,0.35)] transition-all hover:-translate-y-0.5 disabled:opacity-60"
                    >
                      <span>Request Date &amp; Callback</span>
                      <ArrowRight className="w-4 h-4 text-zamra-gold-light dark:text-[#11100E] transition-transform group-hover:translate-x-1" />
                    </button>

                    <span className="text-[11.5px] text-zamra-muted leading-snug max-w-[240px]">
                      Confirmed personally by our Kalamassery office &bull; No
                      online payment required.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
