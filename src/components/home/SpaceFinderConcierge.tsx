"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  CalendarCheck,
  Car,
  Check,
  LayoutGrid,
  Presentation,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils
} from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const OCCASIONS = [
  {
    id: "wedding",
    label: "Wedding & Reception",
    sub: "Grand Stage, Ceremony & Feast",
    icon: Sparkles
  },
  {
    id: "celebration",
    label: "Engagement / Family Event",
    sub: "Pre-Wedding & Family Milestones",
    icon: Users
  },
  {
    id: "conference",
    label: "Conference / Convention",
    sub: "Summits, Plenaries & Convocations",
    icon: Presentation
  },
  {
    id: "exhibition",
    label: "Exhibition / Trade Fair",
    sub: "Multi-Stall B2B & Public Expos",
    icon: LayoutGrid
  }
] as const;

const SCALES = [
  {
    id: "intimate",
    label: "Up to 300",
    guests: 250,
    badge: "Compact Gathering",
    hint: "Suited to The Mini Hall"
  },
  {
    id: "classic",
    label: "300 – 1,000",
    guests: 800,
    badge: "Mid-Sized Event",
    hint: "Main Hall + Single-Sitting Dining"
  },
  {
    id: "grand",
    label: "1,000 – 2,500",
    guests: 1800,
    badge: "Large Celebration",
    hint: "Full Pillarless Main Hall"
  },
  {
    id: "monumental",
    label: "2,500 – 5,250*",
    guests: 3500,
    badge: "Full Campus Scale",
    hint: "Seated & Rotational Flow"
  }
] as const;

const MODES = [
  {
    id: "venue-and-events",
    serviceParam: "venue-and-events",
    label: "Venue + Decoration & Event Management",
    popular: true,
    note: "Complete peace of mind: hall booking paired with Zamra’s in-house stage styling, planning, and day-of coordination."
  },
  {
    id: "venue-and-decor",
    serviceParam: "event-management",
    label: "Venue + Stage Decoration",
    popular: false,
    note: "Book the space and have Zamra’s team style the stage and hall around your preferred theme and colours."
  },
  {
    id: "venue-only",
    serviceParam: "venue-only",
    label: "Venue Hire Only",
    popular: false,
    note: "Book our air-conditioned halls, step-free dining area, and 500+ car parking, and bring your own event team."
  }
] as const;

export function SpaceFinderConcierge() {
  const [occasion, setOccasion] = useState<string>("wedding");
  const [scaleId, setScaleId] = useState<string>("grand");
  const [modeId, setModeId] = useState<string>("venue-and-events");

  // Optional instant date check inside the card
  const [checkDate, setCheckDate] = useState<string>("");
  const [minDate, setMinDate] = useState<string>("");
  const [dateFeedback, setDateFeedback] = useState<{
    loading: boolean;
    status?: string;
    text?: string;
  }>({ loading: false });

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  const activeOccasion =
    OCCASIONS.find((o) => o.id === occasion) ?? OCCASIONS[0];
  const activeScale = SCALES.find((s) => s.id === scaleId) ?? SCALES[2];
  const activeMode = MODES.find((m) => m.id === modeId) ?? MODES[0];

  const blueprint =
    occasion === "exhibition"
      ? {
          key: "expo",
          spaceParam: "exhibition-hall",
          image: "/img/webp/gallery-13.webp",
          recommendedSpace: "Pillarless Exhibition Hall + Concourse Foyer",
          summary:
            "Uninterrupted column-free floor engineered for custom modular stalls, brand pavilions, and high visitor circulation.",
          stats: [
            {
              icon: Building2,
              label: "Floor Grid",
              value: "100% Pillarless"
            },
            {
              icon: Users,
              label: "Visitor Flow",
              value: "5,000+ Visitors*"
            },
            {
              icon: Car,
              label: "On-Site Parking",
              value: "500+ Cars"
            },
            {
              icon: ShieldCheck,
              label: "Power & Loading",
              value: "Ground Access"
            }
          ],
          reasons: [
            "Ground-level loading access for fast stall fabrication and merchandise entry",
            "Overhead exhibition lighting support with full diesel generator backup",
            "Organiser green rooms and wide registration foyer near Kalamassery highway"
          ]
        }
      : occasion === "conference"
      ? {
          key: `conf-${activeScale.id}`,
          spaceParam: activeScale.id === "intimate" ? "mini-hall" : "main-hall",
          image: "/img/webp/gallery-09.webp",
          recommendedSpace:
            activeScale.id === "intimate"
              ? "The Mini Hall — Executive Seminar Setup"
              : "Main Convention Auditorium + Delegate Dining",
          summary:
            activeScale.id === "intimate"
              ? "Quiet, acoustic-treated air-conditioned hall tailored for focused workshops, board meetings, and academic sessions."
              : "Unobstructed sightlines from every seat toward the elevated podium and twin HD LED presentation walls.",
          stats: [
            {
              icon: Building2,
              label: "Auditorium",
              value:
                activeScale.id === "intimate" ? "~150–250*" : "Up to 3,500"
            },
            {
              icon: Utensils,
              label: "Delegate Dining",
              value: "~800 / Sitting"
            },
            {
              icon: Car,
              label: "Campus Parking",
              value: "500+ Cars"
            },
            {
              icon: ShieldCheck,
              label: "Protocol Ready",
              value: "VIP Green Rooms"
            }
          ],
          reasons: [
            "Plush front-row VIP lounge seating and stage-side speaker green rooms",
            "Step-free same-floor dining keeps conference lunch breaks strictly on time",
            "Easy delegate arrival near Govt. Medical College, Metro & NH 544"
          ]
        }
      : activeScale.id === "intimate"
      ? {
          key: "mini-celebration",
          spaceParam: "mini-hall",
          image: "/img/webp/gallery-01.webp",
          recommendedSpace: "The Mini Hall — Boutique Celebration Setup",
          summary:
            "Warm, intimate proportions with wave-acoustic ceilings and central air conditioning so smaller gatherings never feel lost in an oversized hall.",
          stats: [
            {
              icon: Users,
              label: "Ideal Scale",
              value: "~150–250*"
            },
            {
              icon: Sparkles,
              label: "Stage Styling",
              value: "Custom Décor"
            },
            {
              icon: Car,
              label: "On-Site Parking",
              value: "500+ Cars"
            },
            {
              icon: ShieldCheck,
              label: "Comfort",
              value: "AC + Full Backup"
            }
          ],
          reasons: [
            "Designed specifically for engagements, pre-wedding evenings, and family milestones",
            "Covered porte-cochère entrance shelters guests during rain or evening arrivals",
            activeMode.id === "venue-only"
              ? "Bring your preferred decorator, or ask Zamra’s team anytime"
              : "Styled and coordinated directly by Zamra’s in-house stage decoration team"
          ]
        }
      : {
          key: `grand-${activeScale.id}`,
          spaceParam:
            activeScale.id === "monumental" ? "full-precinct" : "main-hall",
          image:
            activeScale.id === "monumental"
              ? "/img/celebrations/royal-gold-stage.webp"
              : "/img/celebrations/golden-lattice-chandeliers.webp",
          recommendedSpace: "Main Convention Hall + Step-Free Dining Hall",
          summary:
            "Grand pillarless sightlines for the ceremony paired with direct, zero-stair movement onto the 800-seat banquet floor right next door.",
          stats: [
            {
              icon: Building2,
              label: "Seated / Floating",
              value: "3,500 / 5,250*"
            },
            {
              icon: Utensils,
              label: "Step-Free Dining",
              value: "~800 / Sitting"
            },
            {
              icon: Car,
              label: "Campus Parking",
              value: "500+ Cars"
            },
            {
              icon: ShieldCheck,
              label: "Stage Backstage",
              value: "AC Dressing Rooms"
            }
          ],
          reasons: [
            "Zero stairs from covered car drop-off to auditorium seating to sadhya/banquet dining",
            "Private stage-side AC bridal & groom dressing rooms with built-in jewellery lockers",
            activeMode.id === "venue-only"
              ? "Full hall, twin LED wall & generator support ready for your event team"
              : "In-house stage decoration and calm day-of guest flow managed under one roof"
          ]
        };

  useEffect(() => {
    if (!checkDate) {
      setDateFeedback({ loading: false });
      return;
    }
    let cancelled = false;
    setDateFeedback({ loading: true });
    fetch(
      `/api/availability?date=${encodeURIComponent(
        checkDate
      )}&space=${encodeURIComponent(blueprint.spaceParam)}`
    )
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        if (data.ok) {
          setDateFeedback({
            loading: false,
            status: data.availabilityStatus,
            text: data.message
          });
        } else {
          setDateFeedback({ loading: false });
        }
      })
      .catch(() => {
        if (!cancelled) setDateFeedback({ loading: false });
      });

    return () => {
      cancelled = true;
    };
  }, [checkDate, blueprint.spaceParam]);

  const dateQuery = checkDate ? `&date=${encodeURIComponent(checkDate)}` : "";
  const enquiryHref = `/contact?service=${encodeURIComponent(
    activeMode.serviceParam
  )}&occasion=${encodeURIComponent(occasion)}&space=${encodeURIComponent(
    blueprint.spaceParam
  )}&guests=${activeScale.guests}${dateQuery}#enquiry-form`;

  const tourHref = `/contact?service=site-visit&occasion=${encodeURIComponent(
    occasion
  )}&space=${encodeURIComponent(blueprint.spaceParam)}&guests=${
    activeScale.guests
  }${dateQuery}#enquiry-form`;

  const waMessage = `Hello Zamra International, we are planning a ${
    activeOccasion.label
  } (${activeScale.label} guests)${
    checkDate ? ` around ${checkDate}` : ""
  } and are interested in: ${activeMode.label} (${
    blueprint.recommendedSpace
  }). We would like to check availability.`;
  const waHref = `https://wa.me/${
    ZAMRA_BRAND.contact.whatsappDigits
  }?text=${encodeURIComponent(waMessage)}`;

  return (
    <section
      className="py-24 sm:py-32 bg-zamra-subtle border-y border-zamra-border transition-colors"
      aria-labelledby="bespoke-planner-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-zamra-border">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
              <span className="zamra-eyebrow text-zamra-gold-deep">
                Digital Event Brief &amp; Configurator
              </span>
            </div>
            <h2
              id="bespoke-planner-heading"
              className="font-display text-4xl sm:text-5xl font-medium leading-[1.06] tracking-[-0.02em] text-zamra-text"
            >
              Find the right setup in{" "}
              <span className="italic font-normal text-zamra-gold-deep">
                three steps.
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zamra-muted max-w-md leading-relaxed">
            Tailor Zamra’s halls and in-house services to your guest count,
            check a preferred date instantly, and enquire in one click.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Cols: Intuitive 3-Step Interactive Selector */}
          <div className="lg:col-span-7 rounded-[8px] bg-zamra-surface border border-zamra-border p-6 sm:p-9 shadow-card flex flex-col justify-between space-y-8">
            {/* Choice 1: Occasion */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="zamra-eyebrow text-zamra-gold-deep">
                  Step One &bull; Choose Your Occasion
                </span>
                <span className="text-xs text-zamra-muted hidden sm:inline">
                  {activeOccasion.label}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OCCASIONS.map((item) => {
                  const active = item.id === occasion;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setOccasion(item.id)}
                      className={`group relative text-left p-4 rounded-[6px] border transition-all flex items-start gap-3.5 ${
                        active
                          ? "bg-[#11100E] text-white border-[#C9A227]/60 shadow-md"
                          : "bg-zamra-bg/70 hover:bg-zamra-surface border-zamra-border hover:border-zamra-gold/70 text-zamra-text"
                      }`}
                    >
                      <span
                        className={`w-10 h-10 rounded-[4px] inline-flex items-center justify-center shrink-0 transition-colors ${
                          active
                            ? "bg-zamra-gold text-[#11100E]"
                            : "bg-zamra-gold/15 text-zamra-gold-deep group-hover:bg-zamra-gold/25"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold leading-snug">
                            {item.label}
                          </span>
                          {active ? (
                            <span className="w-4 h-4 rounded-full bg-zamra-gold text-[#121212] inline-flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                          ) : null}
                        </div>
                        <span
                          className={`block text-xs mt-0.5 leading-snug ${
                            active ? "text-white/70" : "text-zamra-muted"
                          }`}
                        >
                          {item.sub}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Choice 2: Guest Scale (Spacious 2x2 Grid — Zero Wrapping!) */}
            <div className="space-y-3.5 pt-2 border-t border-zamra-border/70">
              <div className="flex items-center justify-between">
                <span className="zamra-eyebrow text-zamra-gold-deep">
                  Step Two &bull; Expected Guest Count
                </span>
                <span className="font-num text-xs font-semibold text-zamra-muted hidden sm:inline">
                  {activeScale.label} Guests
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SCALES.map((sc) => {
                  const active = sc.id === scaleId;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setScaleId(sc.id)}
                      className={`text-left px-4 py-3.5 rounded-[6px] border transition-all flex flex-col gap-1.5 ${
                        active
                          ? "bg-zamra-gold/15 border-zamra-gold ring-1 ring-zamra-gold shadow-sm"
                          : "bg-zamra-bg/70 hover:bg-zamra-surface border-zamra-border hover:border-zamra-gold/70"
                      }`}
                    >
                      <div className="w-full flex items-center justify-between gap-2">
                        <span className="font-num text-lg sm:text-xl font-bold text-zamra-text tracking-tight whitespace-nowrap">
                          {sc.label}
                        </span>
                        <span
                          className={`shrink-0 px-2 py-0.5 rounded-[4px] text-[10.5px] font-semibold uppercase tracking-[0.08em] ${
                            active
                              ? "bg-zamra-gold text-[#11100E]"
                              : "bg-zamra-subtle text-zamra-muted border border-zamra-border"
                          }`}
                        >
                          {sc.badge}
                        </span>
                      </div>

                      <div className="text-xs text-zamra-muted leading-snug">
                        {sc.hint}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Choice 3: Hosting & Event Support */}
            <div className="space-y-3.5 pt-2 border-t border-zamra-border/70">
              <span className="block zamra-eyebrow text-zamra-gold-deep">
                Step Three &bull; Select Support Level
              </span>

              <div className="space-y-2.5">
                {MODES.map((m) => {
                  const active = m.id === modeId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setModeId(m.id)}
                      className={`w-full text-left px-4 py-3.5 rounded-[6px] border transition-all flex items-start gap-3.5 ${
                        active
                          ? "bg-zamra-gold/15 border-zamra-gold ring-1 ring-zamra-gold shadow-sm"
                          : "bg-zamra-bg/70 hover:bg-zamra-surface border-zamra-border hover:border-zamra-gold/70"
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-[4px] border flex items-center justify-center shrink-0 transition-colors ${
                          active
                            ? "bg-zamra-gold border-zamra-gold text-[#11100E]"
                            : "border-zamra-muted/45"
                        }`}
                      >
                        {active ? (
                          <Check className="w-3 h-3 stroke-[3]" />
                        ) : null}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-zamra-text">
                            {m.label}
                          </span>
                          {m.popular ? (
                            <span className="px-2 py-0.5 rounded-[4px] bg-[#11100E] text-zamra-gold-light text-[10px] font-semibold uppercase tracking-[0.12em]">
                              Recommended
                            </span>
                          ) : null}
                        </div>
                        <p className="text-xs text-zamra-muted mt-1 leading-relaxed">
                          {m.note}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Cols: High-Conviction Live Venue Recommendation Card */}
          <div className="lg:col-span-5 rounded-[8px] bg-[#11100E] zamra-jaali-pattern text-white border border-[#C9A227]/35 shadow-card-hover overflow-hidden flex flex-col justify-between">
            <div>
              {/* Animated Space Photography Header */}
              <div className="relative aspect-[16/10] w-full bg-[#181817] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={blueprint.image}
                    initial={{ opacity: 0.35, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={blueprint.image}
                      alt={blueprint.recommendedSpace}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/30 to-black/25" />

                <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-[4px] bg-[#11100E]/85 backdrop-blur-md border border-[#C9A227]/40 text-[10.5px] font-semibold uppercase tracking-[0.15em] text-zamra-gold-light">
                    Recommended Setup
                  </span>
                  <span className="px-3 py-1 rounded-[4px] bg-[#11100E]/85 backdrop-blur-md border border-white/15 font-num text-[11px] font-semibold text-white">
                    {activeScale.label} Guests
                  </span>
                </div>

                <div className="absolute bottom-3 left-6 right-6">
                  <div className="text-xs font-medium text-zamra-gold-light">
                    {activeOccasion.label} &bull; {activeMode.label}
                  </div>
                  <h3 className="font-display text-2xl sm:text-[1.75rem] font-medium leading-tight text-white mt-1">
                    {blueprint.recommendedSpace}
                  </h3>
                </div>
              </div>

              {/* Concrete Proof Metrics + Tailored Highlights */}
              <div className="px-6 sm:px-7 pt-5 pb-6 space-y-5">
                <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                  {blueprint.summary}
                </p>

                {/* 4 Concrete Venue Proof Badges */}
                <div className="grid grid-cols-2 gap-2.5">
                  {blueprint.stats.map((st) => {
                    const StatIcon = st.icon;
                    return (
                      <div
                        key={st.label}
                        className="rounded-[6px] bg-white/[0.04] border border-white/10 px-3.5 py-2.5"
                      >
                        <div className="flex items-center gap-1.5 text-[11px] text-white/55">
                          <StatIcon className="w-3.5 h-3.5 text-zamra-gold-light shrink-0" />
                          <span className="truncate">{st.label}</span>
                        </div>
                        <div className="font-num text-sm font-bold text-white mt-0.5 tracking-tight">
                          {st.value}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 3 Convincing Checkmarks */}
                <ul className="space-y-2 pt-1">
                  {blueprint.reasons.map((reason) => (
                    <li
                      key={reason}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-white/80 leading-snug"
                    >
                      <span className="w-4 h-4 rounded-full bg-zamra-gold/20 text-zamra-gold-light inline-flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>

                {/* Optional Instant Date Availability Checker */}
                <div className="rounded-[6px] bg-white/[0.04] border border-white/10 p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="planner-quick-date"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-zamra-gold-light"
                    >
                      <CalendarCheck className="w-3.5 h-3.5" />
                      <span>Check a Preferred Date (Optional)</span>
                    </label>
                    {checkDate ? (
                      <button
                        type="button"
                        onClick={() => setCheckDate("")}
                        className="text-[11px] text-white/50 hover:text-white"
                      >
                        Clear
                      </button>
                    ) : null}
                  </div>
                  <input
                    id="planner-quick-date"
                    type="date"
                    min={minDate || undefined}
                    value={checkDate}
                    onChange={(e) => setCheckDate(e.target.value)}
                    style={{ colorScheme: "dark" }}
                    className="w-full px-3.5 py-2 rounded-[4px] bg-black/50 border border-white/15 font-num text-xs text-white focus:outline-none focus:border-zamra-gold"
                  />
                  {dateFeedback.loading ? (
                    <p className="text-[11px] text-white/60">
                      Checking North Kalamassery desk calendar...
                    </p>
                  ) : dateFeedback.text ? (
                    <p className="text-[11px] text-emerald-300 font-medium leading-snug">
                      {dateFeedback.text}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>

            {/* Conversion Action Footer */}
            <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-3 space-y-2.5 border-t border-white/10">
              <Link
                href={enquiryHref}
                className="zamra-enquire-btn w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 rounded-[4px] text-[#11100E] text-xs font-bold uppercase tracking-[0.15em]"
              >
                <span className="relative z-10">Enquire About Availability</span>
                <ArrowUpRight className="w-4 h-4 relative z-10" />
              </Link>

              <div className="flex items-center gap-2.5">
                <Link
                  href={tourHref}
                  className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-1.5 px-4 text-center leading-tight rounded-[4px] border border-white/25 hover:border-zamra-gold text-white text-xs font-semibold uppercase tracking-[0.13em] transition-colors"
                >
                  <span>Book a Venue Tour</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zamra-gold-light" />
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Zamra International on WhatsApp"
                  title="Chat on WhatsApp"
                  className="w-[46px] h-[46px] rounded-[4px] bg-[#1E8E4B] hover:bg-[#17733C] text-white inline-flex items-center justify-center shrink-0 transition-all hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
