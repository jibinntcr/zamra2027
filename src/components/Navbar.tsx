"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarCheck,
  Camera,
  ChevronDown,
  Compass,
  Layers,
  MapPin,
  Menu,
  MessageSquareText,
  Moon,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Utensils,
  X,
  type LucideIcon
} from "lucide-react";
import { SocialIconLinks, WhatsAppIcon } from "@/components/SocialIcons";
import { ZAMRA_BRAND } from "@/data/zamra-data";

interface NavPreviewSubItem {
  title: string;
  meta: string;
  badge: string;
  href: string;
  image: string;
  icon: LucideIcon;
}

interface NavItemConfig {
  id: string;
  href: string;
  label: string;
  deckEyebrow?: string;
  deckHeading?: string;
  deckFooterLabel?: string;
  deckFooterHref?: string;
  subItems?: NavPreviewSubItem[];
}

const NAV_ITEMS: NavItemConfig[] = [
  {
    id: "venue",
    href: "/venue",
    label: "The Venue",
    deckEyebrow: "Single-Level Pillarless Campus",
    deckHeading: "Explore our four interconnected spaces",
    deckFooterLabel: "Launch Interactive 3D Floorplan Walkthrough",
    deckFooterHref: "/venue#venue-walkthrough",
    subItems: [
      {
        title: "Main Convention Hall",
        meta: "100% pillarless auditorium with twin HD LED walls",
        badge: "Up to 3,500 Seated",
        href: "/venue#main-hall",
        image: "/img/celebrations/royal-gold-stage.webp",
        icon: Building2
      },
      {
        title: "Same-Level Banquet Hall",
        meta: "Step-free sadhya & buffet dining beside the auditorium",
        badge: "~800 / Sitting",
        href: "/venue#dining-hall",
        image: "/img/celebrations/draped-banquet-pavilion.webp",
        icon: Utensils
      },
      {
        title: "Pillarless Exhibition Floor",
        meta: "Column-free trade fair hall with ground-level loading",
        badge: "5,000+ Visitors*",
        href: "/venue#exhibition-hall",
        image: "/img/webp/carousel-2.webp",
        icon: Layers
      },
      {
        title: "The Mini Hall",
        meta: "Intimate AC wing for engagements, nikahs & meetings",
        badge: "~150–250 Guests*",
        href: "/venue#mini-hall",
        image: "/img/zamra-stages/sage-gold-lantern-arches.webp",
        icon: Users
      }
    ]
  },
  {
    id: "events",
    href: "/events",
    label: "Weddings & Events",
    deckEyebrow: "Bespoke Styling & Hosting",
    deckHeading: "Stage décor, coordination & venue hire",
    deckFooterLabel: "Check Preferred Event Dates With Our Desk",
    deckFooterHref: "/contact#enquiry-form",
    subItems: [
      {
        title: "In-House Stage Decoration",
        meta: "Custom Mughlai arches, chandeliers & floral themes",
        badge: "Stage & Space Styling",
        href: "/events#engagement-modes",
        image: "/img/zamra-stages/champagne-mughlai-arches.webp",
        icon: Sparkles
      },
      {
        title: "Event Management",
        meta: "Calm planning, timelines & on-the-day guest flow",
        badge: "Day-Of Coordination",
        href: "/events#engagement-modes",
        image: "/img/zamra-stages/sculptural-gold-wave-stage.webp",
        icon: CalendarCheck
      },
      {
        title: "Conferences & Conventions",
        meta: "Plenary assemblies, medical summits & product launches",
        badge: "Up to 3,500 Delegates",
        href: "/gallery?occasion=conferences",
        image: "/img/webp/gallery-08.webp",
        icon: Users
      },
      {
        title: "Venue Hire Only",
        meta: "Book our AC halls & 500+ parking with your own team",
        badge: "Flexible Hire",
        href: "/events#venue-hire-heading",
        image: "/img/zamra-stages/velvet-crimson-rose-stage.webp",
        icon: Building2
      }
    ]
  },
  {
    id: "rooms",
    href: "/rooms",
    label: "Green Rooms",
    deckEyebrow: "Event-Day Backstage Suites",
    deckHeading: "Stage-side AC dressing & VIP rooms",
    deckFooterLabel: "Book a Guided Tour of Halls & Backstage Suites",
    deckFooterHref: "/contact?service=site-visit#enquiry-form",
    subItems: [
      {
        title: "Bridal & Groom Dressing Suites",
        meta: "Private AC preparation steps from the stage with lockers",
        badge: "Built-In Safe Lockers",
        href: "/rooms",
        image: "/img/zamra-stages/ivory-gold-filigree-mandap.webp",
        icon: ShieldCheck
      },
      {
        title: "VIP Speaker & Performer Rooms",
        meta: "Quiet backstage lounges off the podium with full backup",
        badge: "Protocol Ready",
        href: "/rooms",
        image: "/img/webp/gallery-04.webp",
        icon: Users
      }
    ]
  },
  {
    id: "gallery",
    href: "/gallery",
    label: "Gallery",
    deckEyebrow: "38 Authentic 4K Photographs",
    deckHeading: "Browse real Zamra occasions by category",
    deckFooterLabel: "Open Complete 4K Exhibition Lookbook",
    deckFooterHref: "/gallery",
    subItems: [
      {
        title: "Weddings & Receptions",
        meta: "Bespoke floral stages, chandeliers & banquet dining",
        badge: "25 Photos • 4K",
        href: "/gallery?occasion=weddings",
        image: "/img/zamra-stages/sculptural-gold-wave-stage.webp",
        icon: Camera
      },
      {
        title: "Conferences & Summits",
        meta: "Full-hall plenaries, VIP rows & inaugural ceremonies",
        badge: "7 Photos • 4K",
        href: "/gallery?occasion=conferences",
        image: "/img/webp/gallery-08.webp",
        icon: Users
      },
      {
        title: "Exhibitions & Trade Fairs",
        meta: "Custom pavilions, retail stalls & B2B expo layouts",
        badge: "3 Photos • 4K",
        href: "/gallery?occasion=exhibitions",
        image: "/img/webp/gallery-13.webp",
        icon: Layers
      },
      {
        title: "Architecture & Arrival",
        meta: "Twilight porte-cochère canopy & paved forecourt",
        badge: "3 Photos • 4K",
        href: "/gallery?occasion=venue",
        image: "/img/celebrations/twilight-porte-cochere.webp",
        icon: Building2
      }
    ]
  },
  {
    id: "blog",
    href: "/blog",
    label: "Editorial"
  },
  {
    id: "contact",
    href: "/contact",
    label: "Contact"
  }
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Interactive 3D capsule hover & spatial preview deck states
  const [hoveredNavId, setHoveredNavId] = useState<string | null>(null);
  const [openDeckId, setOpenDeckId] = useState<string | null>(null);
  const [activeSubIdx, setActiveSubIdx] = useState(0);

  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const capsuleRef = useRef<HTMLDivElement | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    setIsDark(document.documentElement.classList.contains("dark"));
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDeckId(null);
    setHoveredNavId(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!openDeckId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDeckId(null);
        setHoveredNavId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openDeckId]);

  function clearCloseTimer() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function handleNavEnter(item: NavItemConfig) {
    clearCloseTimer();
    setHoveredNavId(item.id);
    if (item.subItems && item.subItems.length > 0) {
      if (openDeckId !== item.id) {
        setActiveSubIdx(0);
      }
      setOpenDeckId(item.id);
    } else {
      setOpenDeckId(null);
    }
  }

  function scheduleMenuClose() {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setHoveredNavId(null);
      setOpenDeckId(null);
    }, 150);
  }

  // Zero-rerender cursor-tracking 3D specular highlight on the floating capsule
  function handleCapsulePointerMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = capsuleRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--nav-mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--nav-my", `${e.clientY - rect.top}px`);
  }

  // Subtle 3D tilt physics on the spatial preview deck
  function handleDeckPointerMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = deckRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--deck-rx", `${(-ny * 3.2).toFixed(2)}deg`);
    el.style.setProperty("--deck-ry", `${(nx * 3.8).toFixed(2)}deg`);
    el.style.setProperty("--deck-mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--deck-my", `${e.clientY - rect.top}px`);
  }

  function resetDeckTilt() {
    const el = deckRef.current;
    if (!el) return;
    el.style.setProperty("--deck-rx", "0deg");
    el.style.setProperty("--deck-ry", "0deg");
  }

  function toggleTheme() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("zamra-theme", next ? "dark" : "light");
    } catch {}
  }

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const lightTopHero = pathname === "/contact";
  const activeDeckItem =
    NAV_ITEMS.find((i) => i.id === openDeckId && i.subItems?.length) ?? null;
  const activePreviewSub =
    activeDeckItem?.subItems?.[activeSubIdx] ??
    activeDeckItem?.subItems?.[0] ??
    null;

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 pointer-events-none"
      onMouseLeave={scheduleMenuClose}
    >
      {/* 1. Top Concierge Micro-Ribbon (Desktop lg+, collapses smoothly on scroll) */}
      <div
        className={`hidden lg:block pointer-events-auto bg-[#080706]/90 backdrop-blur-md text-white/75 border-b border-white/[0.08] transition-all duration-300 overflow-hidden ${
          scrolled ? "max-h-0 opacity-0 border-b-0" : "max-h-10 opacity-100"
        }`}
      >
        <div className="max-w-[1340px] mx-auto px-6 lg:px-8 h-9 flex items-center justify-between text-[10.5px] tracking-[0.14em] uppercase">
          <div className="flex items-center gap-3">
            <a
              href={ZAMRA_BRAND.location.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-zamra-gold-light hover:text-white transition-colors"
            >
              <MapPin className="w-3 h-3 text-zamra-gold" />
              <span>GS Park, Kinfra &bull; Kalamassery, Kochi</span>
            </a>
            <span className="text-white/20">|</span>
            <Link
              href="/venue#venue-walkthrough"
              className="group inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.05] hover:bg-zamra-gold/20 border border-white/10 hover:border-zamra-gold/45 text-white/85 hover:text-zamra-gold-light transition-all"
            >
              <Compass className="w-3 h-3 text-zamra-gold transition-transform duration-500 group-hover:rotate-45" />
              <span>3D Floorplan Walkthrough</span>
            </Link>
          </div>

          <div className="flex items-center gap-4 font-num tracking-[0.05em]">
            <a
              href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
              className="inline-flex items-center gap-1.5 hover:text-zamra-gold-light transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>
                Bookings:{" "}
                <strong className="text-white font-semibold">
                  {ZAMRA_BRAND.contact.phonePrimary}
                </strong>
              </span>
            </a>
            <span className="text-white/20">|</span>
            <a
              href={`tel:${ZAMRA_BRAND.contact.phoneSecondaryTel}`}
              className="hover:text-zamra-gold-light transition-colors"
            >
              Office: {ZAMRA_BRAND.contact.phoneSecondary}
            </a>
          </div>
        </div>
      </div>

      {/* 2. Floating 3D Liquid-Glass Navigation Capsule */}
      <div
        className={`max-w-[1340px] mx-auto px-3 sm:px-5 lg:px-6 transition-all duration-300 ${
          scrolled ? "pt-2 md:pt-2.5" : "pt-2.5 md:pt-3.5"
        }`}
      >
        <div
          ref={capsuleRef}
          onMouseMove={handleCapsulePointerMove}
          onMouseEnter={clearCloseTimer}
          style={
            {
              "--nav-mx": "50%",
              "--nav-my": "0px"
            } as React.CSSProperties
          }
          className={`pointer-events-auto relative rounded-full transition-all duration-300 ${
            scrolled || lightTopHero
              ? "bg-[#12100D]/[0.96] backdrop-blur-2xl border border-[#E5C558]/40 shadow-[0_22px_50px_-10px_rgba(0,0,0,0.45),0_4px_12px_rgba(0,0,0,0.26),inset_0_1.5px_1px_rgba(255,255,255,0.22),inset_0_-1.5px_2px_rgba(0,0,0,0.6)]"
              : "bg-gradient-to-b from-[#171512]/[0.78] via-[#12100D]/[0.72] to-[#0D0C09]/[0.84] backdrop-blur-2xl border border-white/[0.2] shadow-[0_20px_48px_-10px_rgba(0,0,0,0.62),0_3px_10px_rgba(0,0,0,0.35),inset_0_1.5px_1px_rgba(255,255,255,0.26),inset_0_-1.5px_2px_rgba(0,0,0,0.55)]"
          }`}
        >
          {/* Cursor-Reactive 3D Specular Glass Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute inset-0 rounded-full overflow-hidden"
          >
            <div
              className="absolute inset-0 opacity-75 transition-opacity duration-300"
              style={{
                background:
                  "radial-gradient(320px circle at var(--nav-mx) var(--nav-my), rgba(232, 202, 102, 0.16), transparent 65%)"
              }}
            />
            {/* Top 3D Crystal Rim Line */}
            <div className="absolute inset-x-8 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <div className="absolute inset-x-16 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A227]/45 to-transparent" />
          </div>

          <nav
            aria-label="Primary navigation"
            className={`relative z-10 px-3.5 sm:px-5 lg:px-5 xl:px-6 flex items-center justify-between gap-2 xl:gap-3 transition-all duration-300 ${
              scrolled ? "h-[52px] md:h-[60px]" : "h-[54px] md:h-[66px]"
            }`}
          >
            {/* Left: Original Gold Zamra Emblem & Wordmark */}
            <Link
              href="/"
              onMouseEnter={() => {
                setHoveredNavId(null);
                setOpenDeckId(null);
              }}
              className="group inline-flex items-center gap-2 pl-1 shrink-0 focus:outline-none"
              aria-label="Zamra International Home"
            >
              <Image
                src="/img/logo.png"
                alt="Zamra International"
                width={608}
                height={367}
                sizes="(min-width: 768px) 76px, 60px"
                loading="eager"
                className="h-8 md:h-10 xl:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>

            {/* Center (lg+): Recessed 3D Obsidian-Crystal Capsule Track with Dual Spring Pill Physics */}
            <ul
              className="hidden lg:flex items-center gap-0.5 p-1 xl:p-1.5 rounded-full bg-[#090806]/75 border border-white/[0.11] shadow-[inset_0_2.5px_6px_rgba(0,0,0,0.8),0_1px_0_rgba(255,255,255,0.12)] min-w-0"
              onMouseLeave={() => setHoveredNavId(null)}
            >
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);
                const isHovered = hoveredNavId === item.id;
                const isDeckOpen = openDeckId === item.id;
                const hasDeck = Boolean(item.subItems?.length);

                return (
                  <li
                    key={item.id}
                    onMouseEnter={() => handleNavEnter(item)}
                    className="relative"
                  >
                    <Link
                      href={item.href}
                      onFocus={() => handleNavEnter(item)}
                      onClick={() => {
                        setOpenDeckId(null);
                        setHoveredNavId(null);
                      }}
                      aria-current={isActive ? "page" : undefined}
                      aria-expanded={hasDeck ? isDeckOpen : undefined}
                      className={`group/link relative z-10 inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-1.5 xl:py-2 rounded-full text-[10px] xl:text-[11px] font-semibold uppercase tracking-[0.09em] xl:tracking-[0.13em] whitespace-nowrap transition-all duration-200 active:scale-95 ${
                        isActive
                          ? "text-[#F8E49C]"
                          : isHovered || isDeckOpen
                          ? "text-white -translate-y-[0.5px]"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      {/* 1. Active Route 3D Raised Gold-Bezel Cushion */}
                      {isActive ? (
                        <motion.span
                          layoutId="zamra-3d-nav-active-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32
                          }}
                          className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-[#2F281A] via-[#1F1A11] to-[#13100B] border border-[#E5C558]/60 shadow-[0_6px_14px_rgba(0,0,0,0.6),0_1.5px_0_rgba(201,162,39,0.28),inset_0_1.5px_1px_rgba(255,244,200,0.38)]"
                        />
                      ) : null}

                      {/* 2. Cursor-Following 3D Frosted Crystal Glider Cushion */}
                      {isHovered && !isActive ? (
                        <motion.span
                          layoutId="zamra-3d-nav-hover-pill"
                          transition={{
                            type: "spring",
                            stiffness: 460,
                            damping: 34
                          }}
                          className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/[0.17] to-white/[0.06] border border-white/[0.22] shadow-[0_6px_14px_rgba(0,0,0,0.42),inset_0_1.5px_1px_rgba(255,255,255,0.38)]"
                        />
                      ) : null}

                      <span className="relative z-10 flex items-center gap-1.5">
                        {isActive ? (
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F2D16B] shadow-[0_0_8px_#E5C558]" />
                        ) : null}
                        <span>{item.label}</span>
                        {hasDeck ? (
                          <ChevronDown
                            className={`w-3 h-3 text-zamra-gold-light/80 transition-transform duration-300 ${
                              isDeckOpen ? "rotate-180 text-zamra-gold-light" : ""
                            }`}
                          />
                        ) : null}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Right (lg+): 3D Tactile Orb Controls + 3D Beveled Brushed-Gold Capsule CTA */}
            <div
              className="hidden lg:flex items-center gap-2 shrink-0"
              onMouseEnter={() => {
                setHoveredNavId(null);
                setOpenDeckId(null);
              }}
            >
              {/* Recessed 3D Utility Orbs (WhatsApp + Theme Mode) */}
              <div className="flex items-center gap-1 p-1 rounded-full bg-[#090806]/65 border border-white/[0.11] shadow-[inset_0_2px_4px_rgba(0,0,0,0.7)]">
                <a
                  href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  title="WhatsApp Bookings Desk"
                  className="w-8 h-8 rounded-full bg-gradient-to-b from-white/[0.12] to-white/[0.03] hover:from-[#25D366]/30 hover:to-[#1E8E4B]/20 border border-white/[0.14] hover:border-[#25D366]/60 text-white/85 hover:text-[#4AE382] shadow-[0_3px_8px_rgba(0,0,0,0.35),inset_0_1px_0.5px_rgba(255,255,255,0.28)] inline-flex items-center justify-center transition-all active:scale-90"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={
                    isDark
                      ? "Switch to warm ivory mode"
                      : "Switch to evening obsidian mode"
                  }
                  title={isDark ? "Switch to light mode" : "Switch to dark mode"}
                  className="w-8 h-8 rounded-full bg-gradient-to-b from-white/[0.12] to-white/[0.03] hover:from-zamra-gold/25 hover:to-zamra-gold/10 border border-white/[0.14] hover:border-zamra-gold/60 text-white/85 hover:text-zamra-gold-light shadow-[0_3px_8px_rgba(0,0,0,0.35),inset_0_1px_0.5px_rgba(255,255,255,0.28)] inline-flex items-center justify-center transition-all active:scale-90"
                >
                  {isDark ? (
                    <Sun className="w-3.5 h-3.5 transition-transform duration-300 hover:rotate-45" />
                  ) : (
                    <Moon className="w-3.5 h-3.5 transition-transform duration-300 hover:-rotate-12" />
                  )}
                </button>
              </div>

              {/* 3D Beveled Brushed-Gold Jewel Pill CTA (Clean Sheen, Zero Awkward Arrow) */}
              <Link
                href="/contact#enquiry-form"
                className="zamra-enquire-btn group relative inline-flex items-center justify-center px-4 xl:px-5 py-2 xl:py-2.5 rounded-full bg-gradient-to-b from-[#F0D375] via-[#D4AF37] to-[#B78F1C] text-[#11100E] text-[10px] xl:text-[11px] font-bold uppercase tracking-[0.12em] xl:tracking-[0.14em] shadow-[0_3px_0_#7A5D0A,0_10px_22px_rgba(201,162,39,0.42),inset_0_1.5px_1px_rgba(255,253,235,0.9)] hover:brightness-105 hover:-translate-y-[1px] active:translate-y-[2px] active:shadow-[0_1px_0_#7A5D0A,0_4px_12px_rgba(201,162,39,0.35),inset_0_1px_1px_rgba(255,253,235,0.8)] transition-all whitespace-nowrap overflow-hidden"
              >
                <span className="relative z-10 xl:hidden">Enquire</span>
                <span className="relative z-10 hidden xl:inline">Enquire Now</span>
              </Link>
            </div>

            {/* Mobile (< md): 3D Floating Glass Top Control Capsule (Call, WhatsApp, Live Chat, Theme) */}
            <div className="flex md:hidden items-center gap-0.5 px-1.5 py-1 rounded-full bg-white/[0.1] backdrop-blur-xl border border-white/[0.16] shadow-[0_6px_18px_rgba(0,0,0,0.32),inset_0_1px_0.5px_rgba(255,255,255,0.28)]">
              <a
                href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                aria-label={`Call ${ZAMRA_BRAND.contact.phonePrimary}`}
                className="w-8 h-8 rounded-full text-white/95 hover:bg-white/10 hover:text-zamra-gold-light inline-flex items-center justify-center active:scale-90 transition-all"
              >
                <Phone className="w-[17px] h-[17px] stroke-[1.9]" />
              </a>
              <a
                href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-8 h-8 rounded-full text-white/95 hover:bg-white/10 hover:text-[#25D366] inline-flex items-center justify-center active:scale-90 transition-all"
              >
                <WhatsAppIcon className="w-[17px] h-[17px]" />
              </a>
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent("zamra:toggle-chat"))
                }
                aria-label="Open Zamra Live Chat (English & Malayalam)"
                className="relative w-8 h-8 rounded-full text-white/95 hover:bg-white/10 hover:text-zamra-gold-light inline-flex items-center justify-center active:scale-90 transition-all"
              >
                <MessageSquareText className="w-[17px] h-[17px] stroke-[1.9]" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400 ring-1 ring-[#11100E]" />
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                className="w-8 h-8 rounded-full text-white/90 hover:bg-white/10 hover:text-zamra-gold-light inline-flex items-center justify-center active:scale-90 transition-all"
              >
                {isDark ? (
                  <Sun className="w-[17px] h-[17px] stroke-[1.9]" />
                ) : (
                  <Moon className="w-[17px] h-[17px] stroke-[1.9]" />
                )}
              </button>
            </div>

            {/* Tablet Controls (md to lg) */}
            <div className="hidden md:flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.07] text-white/90 shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.25)] inline-flex items-center justify-center active:scale-90 transition-transform"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <Link
                href="/contact#enquiry-form"
                className="inline-flex items-center justify-center px-4 py-2 min-h-[38px] rounded-full bg-gradient-to-b from-[#F0D375] via-[#D4AF37] to-[#B78F1C] text-[#11100E] text-[11px] font-bold uppercase tracking-[0.13em] shadow-[0_2.5px_0_#7A5D0A,inset_0_1px_0.5px_rgba(255,253,235,0.85)]"
              >
                <span>Enquire</span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-expanded={mobileOpen}
                aria-controls="zamra-mobile-drawer"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-white/[0.08] text-white shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.25)] hover:border-zamra-gold transition-colors"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>
        </div>

        {/* 3. Interactive 3D Spatial Preview Showcase Deck (Desktop lg+) */}
        <div
          className="hidden lg:block [perspective:1400px]"
          onMouseEnter={clearCloseTimer}
        >
          <AnimatePresence>
            {activeDeckItem && activePreviewSub ? (
              <motion.div
                key={activeDeckItem.id}
                ref={deckRef}
                onMouseMove={handleDeckPointerMove}
                onMouseLeave={resetDeckTilt}
                initial={{ opacity: 0, y: 10, rotateX: -7, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, rotateX: -5, scale: 0.985 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                style={
                  {
                    "--deck-rx": "0deg",
                    "--deck-ry": "0deg",
                    "--deck-mx": "50%",
                    "--deck-my": "0px",
                    transform:
                      "rotateX(var(--deck-rx)) rotateY(var(--deck-ry))",
                    transformStyle: "preserve-3d"
                  } as React.CSSProperties
                }
                className="pointer-events-auto relative mt-2.5 mx-auto max-w-5xl rounded-[30px] bg-[#12100D]/95 backdrop-blur-2xl border border-[#E5C558]/35 shadow-[0_32px_80px_-14px_rgba(0,0,0,0.78),0_0_0_1px_rgba(255,255,255,0.06),inset_0_1.5px_1px_rgba(255,255,255,0.22)] overflow-hidden transition-transform duration-150 ease-out"
              >
                {/* Cursor-Tracking 3D Spotlight Across the Preview Deck */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-75"
                  style={{
                    background:
                      "radial-gradient(460px circle at var(--deck-mx) var(--deck-my), rgba(201, 162, 39, 0.14), transparent 70%)"
                  }}
                />

                <div className="relative z-10 p-5 grid grid-cols-12 gap-6 items-stretch">
                  {/* Left 5 Cols: Live 4K Couture Architectural Preview Window */}
                  <Link
                    href={activePreviewSub.href}
                    onClick={() => {
                      setOpenDeckId(null);
                      setHoveredNavId(null);
                    }}
                    className="col-span-5 group/preview relative rounded-tl-[64px] rounded-br-[52px] rounded-tr-[18px] rounded-bl-[18px] overflow-hidden bg-[#181612] ring-1 ring-[#E5C558]/40 shadow-[0_18px_40px_rgba(0,0,0,0.5)] min-h-[245px] flex flex-col justify-between p-4"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePreviewSub.image}
                        initial={{ opacity: 0.25, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.25 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={activePreviewSub.image}
                          alt={activePreviewSub.title}
                          fill
                          quality={90}
                          sizes="420px"
                          className="object-cover transition-transform duration-700 group-hover/preview:scale-105"
                        />
                      </motion.div>
                    </AnimatePresence>

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20" />

                    <div className="relative z-10 flex items-center justify-end">
                      <span className="px-3 py-1 rounded-full bg-[#11100E]/85 backdrop-blur-md border border-[#E5C558]/50 font-num text-[10.5px] font-semibold uppercase tracking-[0.13em] text-[#F5DC84] shadow-md">
                        {activePreviewSub.badge}
                      </span>
                    </div>

                    <div className="relative z-10 space-y-1 text-white pr-4">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zamra-gold-light block">
                        {activeDeckItem.deckEyebrow}
                      </span>
                      <div className="font-display text-2xl font-medium leading-tight">
                        {activePreviewSub.title}
                      </div>
                      <p className="text-xs text-white/75 leading-relaxed line-clamp-2">
                        {activePreviewSub.meta}
                      </p>
                    </div>
                  </Link>

                  {/* Right 7 Cols: 3D Tactile Destination Tiles + Quick Floorplan/Desk Bar */}
                  <div className="col-span-7 flex flex-col justify-between gap-4">
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-3 px-1">
                        <div>
                          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zamra-gold-light">
                            {activeDeckItem.deckEyebrow}
                          </div>
                          <div className="font-display text-xl text-white font-medium mt-0.5">
                            {activeDeckItem.deckHeading}
                          </div>
                        </div>

                        <Link
                          href={activeDeckItem.href}
                          onClick={() => {
                            setOpenDeckId(null);
                            setHoveredNavId(null);
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.07] hover:bg-zamra-gold hover:text-[#11100E] border border-white/[0.14] text-[10.5px] font-bold uppercase tracking-[0.13em] text-white transition-all shrink-0"
                        >
                          <span>Overview</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>

                      <div
                        className={`grid gap-2.5 ${
                          (activeDeckItem.subItems?.length ?? 0) <= 2
                            ? "grid-cols-1"
                            : "grid-cols-2"
                        }`}
                      >
                        {activeDeckItem.subItems?.map((sub, idx) => {
                          const Icon = sub.icon;
                          const isSelected = idx === activeSubIdx;
                          return (
                            <Link
                              key={sub.title}
                              href={sub.href}
                              onMouseEnter={() => setActiveSubIdx(idx)}
                              onFocus={() => setActiveSubIdx(idx)}
                              onClick={() => {
                                setOpenDeckId(null);
                                setHoveredNavId(null);
                              }}
                              className={`group/tile relative rounded-2xl p-3.5 transition-all duration-200 flex items-start gap-3 ${
                                isSelected
                                  ? "bg-gradient-to-b from-[#292318] to-[#1A1610] border border-[#E5C558]/55 shadow-[0_10px_24px_rgba(0,0,0,0.45),inset_0_1.5px_1px_rgba(255,244,200,0.28)] -translate-y-[1px]"
                                  : "bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.09] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.12)]"
                              }`}
                            >
                              <span
                                className={`w-9 h-9 rounded-xl inline-flex items-center justify-center shrink-0 transition-colors shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.25)] ${
                                  isSelected
                                    ? "bg-zamra-gold text-[#11100E]"
                                    : "bg-white/[0.08] text-zamra-gold-light"
                                }`}
                              >
                                <Icon className="w-4 h-4" />
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-1.5">
                                  <span className="text-[13px] font-semibold text-white leading-snug truncate">
                                    {sub.title}
                                  </span>
                                  <ArrowUpRight
                                    className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                                      isSelected
                                        ? "text-zamra-gold-light translate-x-0.5 -translate-y-0.5"
                                        : "text-white/35"
                                    }`}
                                  />
                                </div>
                                <p className="text-[11.5px] text-white/65 leading-snug mt-0.5 line-clamp-2">
                                  {sub.meta}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>

                    {/* Recessed Bottom Concierge Bar Inside 3D Deck */}
                    {activeDeckItem.deckFooterHref &&
                    activeDeckItem.deckFooterLabel ? (
                      <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-4 px-1">
                        <Link
                          href={activeDeckItem.deckFooterHref}
                          onClick={() => {
                            setOpenDeckId(null);
                            setHoveredNavId(null);
                          }}
                          className="group/foot inline-flex items-center gap-2 text-xs font-semibold text-zamra-gold-light hover:text-white transition-colors"
                        >
                          <Compass className="w-3.5 h-3.5 text-zamra-gold" />
                          <span>{activeDeckItem.deckFooterLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/foot:translate-x-1" />
                        </Link>

                        <a
                          href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                          className="font-num text-[11.5px] text-white/65 hover:text-zamra-gold-light transition-colors"
                        >
                          Desk: {ZAMRA_BRAND.contact.phonePrimary}
                        </a>
                      </div>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* 4. Tablet Floating 3D Glass Drawer (md to lg) */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              id="zamra-mobile-drawer"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto hidden md:block lg:hidden mt-2.5 max-h-[calc(100dvh-110px)] overflow-y-auto rounded-[28px] bg-[#11100E]/[0.96] backdrop-blur-2xl border border-[#E5C558]/35 shadow-[0_28px_64px_rgba(0,0,0,0.7),inset_0_1.5px_1px_rgba(255,255,255,0.22)] text-white"
            >
              <div className="px-6 py-6 space-y-6">
                <ul className="grid grid-cols-2 gap-2.5">
                  <li>
                    <Link
                      href="/"
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between p-3.5 rounded-2xl border text-xs font-semibold uppercase tracking-[0.16em] ${
                        pathname === "/"
                          ? "bg-[#262015] border-[#E5C558]/55 text-zamra-gold-light shadow-[inset_0_1px_0.5px_rgba(255,244,200,0.3)]"
                          : "bg-white/[0.04] border-white/10 text-white/90 hover:border-zamra-gold/45"
                      }`}
                    >
                      <span>Home</span>
                      <ArrowUpRight className="w-4 h-4 text-zamra-gold" />
                    </Link>
                  </li>
                  {NAV_ITEMS.map((item) => {
                    const isActive = pathname?.startsWith(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`flex items-center justify-between p-3.5 rounded-2xl border text-xs font-semibold uppercase tracking-[0.16em] ${
                            isActive
                              ? "bg-[#262015] border-[#E5C558]/55 text-zamra-gold-light shadow-[inset_0_1px_0.5px_rgba(255,244,200,0.3)]"
                              : "bg-white/[0.04] border-white/10 text-white/90 hover:border-zamra-gold/45"
                          }`}
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="w-4 h-4 text-zamra-gold" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Link
                    href="/contact#enquiry-form"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center min-h-[46px] px-5 rounded-full bg-gradient-to-b from-[#F0D375] via-[#D4AF37] to-[#B78F1C] text-[#11100E] text-xs font-bold uppercase tracking-[0.15em] shadow-[0_3px_0_#7A5D0A,inset_0_1.5px_1px_rgba(255,253,235,0.88)]"
                  >
                    <span>Enquire Availability</span>
                  </Link>
                  <a
                    href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full bg-[#1E8E4B] text-white text-xs font-semibold uppercase tracking-[0.14em] shadow-[0_4px_14px_rgba(30,142,75,0.35),inset_0_1px_0.5px_rgba(255,255,255,0.4)]"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-white/65">
                  <SocialIconLinks variant="dark" />
                  <a
                    href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                    className="font-num inline-flex items-center gap-1.5 text-zamra-gold-light font-semibold"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{ZAMRA_BRAND.contact.phonePrimary}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
