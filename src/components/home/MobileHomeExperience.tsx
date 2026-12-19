"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarCheck,
  ChevronRight,
  Compass,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const HIGHLIGHTS = [
  {
    label: "Weddings",
    href: "/events",
    img: "/img/celebrations/royal-gold-stage.webp"
  },
  {
    label: "Main Hall",
    href: "/venue#main-hall",
    img: "/img/webp/carousel-2.webp"
  },
  {
    label: "Banquet",
    href: "/venue#dining-hall",
    img: "/img/celebrations/draped-banquet-pavilion.webp"
  },
  {
    label: "Stage Décor",
    href: "/events#engagement-modes",
    img: "/img/celebrations/golden-lattice-chandeliers.webp"
  },
  {
    label: "Suites",
    href: "/rooms",
    img: "/img/celebrations/twilight-porte-cochere.webp"
  },
  {
    label: "Gallery",
    href: "/gallery",
    img: "/img/celebrations/chandelier-gala-banquet.webp"
  }
] as const;

const MOBILE_SPACES = [
  {
    slug: "main-hall",
    name: "Main Convention Hall",
    badge: "Up to 3,500 Seated",
    sub: "100% pillarless AC hall with twin LED walls",
    img: "/img/celebrations/royal-gold-stage.webp",
    href: "/venue#main-hall"
  },
  {
    slug: "dining-hall",
    name: "Step-Free Dining Hall",
    badge: "~800 / Sitting",
    sub: "Same-floor sadhya & banquet dining—zero stairs",
    img: "/img/celebrations/draped-banquet-pavilion.webp",
    href: "/venue#dining-hall"
  },
  {
    slug: "mini-hall",
    name: "The Mini Hall",
    badge: "~150–250 Guests*",
    sub: "Intimate engagements, pre-weddings & seminars",
    img: "/img/webp/gallery-01.webp",
    href: "/venue#mini-hall"
  },
  {
    slug: "exhibition-hall",
    name: "Pillarless Exhibition Hall",
    badge: "5,000+ Visitors*",
    sub: "Open B2B & trade expo floor with ground loading",
    img: "/img/webp/gallery-13.webp",
    href: "/venue#exhibition-hall"
  }
] as const;

const MOBILE_SERVICES = [
  {
    icon: Building2,
    title: "Venue Hire",
    sub: "Pillarless AC halls, dining & 500+ parking",
    href: "/venue"
  },
  {
    icon: Sparkles,
    title: "Event Decoration",
    sub: "Custom stage, chandelier & floral styling",
    href: "/events"
  },
  {
    icon: CalendarCheck,
    title: "Event Management",
    sub: "Planning & calm on-the-day coordination",
    href: "/events"
  },
  {
    icon: ShieldCheck,
    title: "Bridal & VIP Green Rooms",
    sub: "Stage-side AC suites with built-in lockers",
    href: "/rooms"
  }
] as const;

const QUICK_OCCASIONS = [
  { id: "wedding", label: "Wedding" },
  { id: "celebration", label: "Family" },
  { id: "conference", label: "Summit" },
  { id: "exhibition", label: "Expo" }
] as const;

const QUICK_SCALES = [
  { id: "intimate", label: "< 300", guests: 250 },
  { id: "classic", label: "300–1K", guests: 800 },
  { id: "grand", label: "1K–2.5K", guests: 1800 },
  { id: "monumental", label: "2.5K+", guests: 3500 }
] as const;

const MOBILE_MOMENTS = [
  {
    src: "/img/celebrations/royal-gold-stage.webp",
    tag: "Royal Weddings",
    title: "Grand Chandelier Mandap"
  },
  {
    src: "/img/celebrations/golden-lattice-chandeliers.webp",
    tag: "Stage Styling",
    title: "Golden Jaali & Chandeliers"
  },
  {
    src: "/img/celebrations/chandelier-gala-banquet.webp",
    tag: "Gala Dining",
    title: "Radial Draped Banquet"
  },
  {
    src: "/img/webp/carousel-2.webp",
    tag: "Conventions",
    title: "3,500-Seat Pillarless Hall"
  },
  {
    src: "/img/celebrations/twilight-porte-cochere.webp",
    tag: "Arrival",
    title: "Twilight Porte-Cochère"
  }
] as const;

export function MobileHomeExperience() {
  const [occ, setOcc] = useState<string>("wedding");
  const [scale, setScale] = useState<string>("grand");

  const activeScale =
    QUICK_SCALES.find((s) => s.id === scale) ?? QUICK_SCALES[2];
  const activeOccLabel =
    QUICK_OCCASIONS.find((o) => o.id === occ)?.label ?? "Wedding";

  const match =
    occ === "exhibition"
      ? {
          title: "Pillarless Exhibition Hall",
          meta: "Column-free booths • Ground loading • 500+ parking",
          space: "exhibition-hall",
          img: "/img/webp/gallery-13.webp"
        }
      : scale === "intimate"
      ? {
          title: "The Mini Hall",
          meta: "~150–250 seated* • Central AC • Custom stage décor",
          space: "mini-hall",
          img: "/img/webp/gallery-01.webp"
        }
      : occ === "conference"
      ? {
          title: "Main Auditorium + Delegate Dining",
          meta: "Up to 3,500 seated • VIP lounges • Green rooms",
          space: "main-hall",
          img: "/img/webp/carousel-2.webp"
        }
      : {
          title: "Main Hall + Step-Free Dining",
          meta: "Up to 3,500 seated • ~800 dining/sitting • AC suites",
          space: "main-hall",
          img: "/img/celebrations/royal-gold-stage.webp"
        };

  const enquireHref = `/contact?service=venue-and-events&occasion=${encodeURIComponent(
    occ
  )}&space=${encodeURIComponent(match.space)}&guests=${
    activeScale.guests
  }#enquiry-form`;

  const waText = `Hello Zamra International, I am enquiring for a ${activeOccLabel} (${activeScale.label} guests) — ${match.title}.`;
  const waHref = `https://wa.me/${
    ZAMRA_BRAND.contact.whatsappDigits
  }?text=${encodeURIComponent(waText)}`;

  return (
    <div className="md:hidden bg-zamra-bg text-zamra-text pb-6 space-y-7">
      {/* 1. Instagram-Style Gold-Ringed Story Highlights + Compact 4-Metric Bar */}
      <section aria-label="Quick explore highlights" className="pt-4 space-y-4">
        <div className="flex items-center gap-3.5 overflow-x-auto no-scrollbar px-4">
          {HIGHLIGHTS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center gap-1.5 shrink-0 active:scale-95 transition-transform"
            >
              <span className="p-[2px] rounded-full bg-gradient-to-tr from-[#B8860B] via-[#E5C558] to-[#F4E29E] shadow-sm">
                <span className="block p-[2px] rounded-full bg-zamra-bg">
                  <span className="relative block w-[56px] h-[56px] rounded-full overflow-hidden bg-[#141310]">
                    <Image
                      src={item.img}
                      alt={item.label}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </span>
                </span>
              </span>
              <span className="text-[11px] font-medium text-zamra-text tracking-tight">
                {item.label}
              </span>
            </Link>
          ))}
        </div>

        {/* Glanceable 4-Metric Pill Card */}
        <div className="px-4">
          <div className="rounded-2xl bg-zamra-surface border border-zamra-border py-3 px-2 shadow-card grid grid-cols-4 divide-x divide-zamra-border text-center">
            <div>
              <div className="font-num text-sm font-bold text-zamra-text">
                3,500
              </div>
              <div className="text-[10px] text-zamra-muted mt-0.5">Seated</div>
            </div>
            <div>
              <div className="font-num text-sm font-bold text-zamra-text">
                ~800
              </div>
              <div className="text-[10px] text-zamra-muted mt-0.5">Dining</div>
            </div>
            <div>
              <div className="font-num text-sm font-bold text-zamra-text">
                500+
              </div>
              <div className="text-[10px] text-zamra-muted mt-0.5">Parking</div>
            </div>
            <div>
              <div className="font-num text-sm font-bold text-zamra-gold-deep">
                AC
              </div>
              <div className="text-[10px] text-zamra-muted mt-0.5">Suites</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Swipeable Spaces Deck (Airbnb / Instagram Carousel Style) */}
      <section aria-labelledby="mobile-spaces-heading" className="space-y-3">
        <div className="px-4 flex items-center justify-between">
          <h2
            id="mobile-spaces-heading"
            className="font-display text-2xl font-medium text-zamra-text"
          >
            Our Spaces
          </h2>
          <Link
            href="/venue#venue-walkthrough"
            className="inline-flex items-center gap-1 text-xs font-semibold text-zamra-gold-deep"
          >
            <Compass className="w-3.5 h-3.5" />
            <span>3D Map</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3.5 px-4 pb-1">
          {MOBILE_SPACES.map((sp) => (
            <Link
              key={sp.slug}
              href={sp.href}
              className="w-[78vw] max-w-[300px] shrink-0 snap-start rounded-2xl bg-zamra-surface border border-zamra-border overflow-hidden shadow-card active:scale-[0.99] transition-transform"
            >
              <div className="relative aspect-[4/3] bg-[#141310]">
                <Image
                  src={sp.img}
                  alt={sp.name}
                  fill
                  sizes="300px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#11100E]/80 backdrop-blur-md border border-white/15 font-num text-[10.5px] font-semibold text-zamra-gold-light">
                  {sp.badge}
                </span>
              </div>
              <div className="p-3.5 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-medium text-zamra-text truncate">
                    {sp.name}
                  </h3>
                  <p className="text-xs text-zamra-muted truncate mt-0.5">
                    {sp.sub}
                  </p>
                </div>
                <span className="w-7 h-7 rounded-full bg-zamra-subtle border border-zamra-border text-zamra-gold-deep inline-flex items-center justify-center shrink-0">
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Clean, Minimal 4-Row Services Card (Zero Walls of Text) */}
      <section aria-labelledby="mobile-services-heading" className="px-4 space-y-3">
        <h2
          id="mobile-services-heading"
          className="font-display text-2xl font-medium text-zamra-text"
        >
          Services at Zamra
        </h2>

        <div className="rounded-2xl bg-zamra-surface border border-zamra-border divide-y divide-zamra-border shadow-card overflow-hidden">
          {MOBILE_SERVICES.map((srv) => {
            const Icon = srv.icon;
            return (
              <Link
                key={srv.title}
                href={srv.href}
                className="px-4 py-3.5 flex items-center justify-between gap-3 active:bg-zamra-subtle transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-zamra-gold/15 text-zamra-gold-deep inline-flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-zamra-text leading-snug">
                      {srv.title}
                    </div>
                    <div className="text-xs text-zamra-muted truncate mt-0.5">
                      {srv.sub}
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-zamra-muted shrink-0" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. One-Screen Compact Setup Finder */}
      <section aria-labelledby="mobile-quick-finder-heading" className="px-4">
        <div className="rounded-2xl bg-[#11100E] zamra-jaali-pattern text-white border border-[#C9A227]/35 p-4 space-y-4 shadow-card-hover">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zamra-gold-light block">
                Quick Setup Match
              </span>
              <h2
                id="mobile-quick-finder-heading"
                className="font-display text-xl font-medium text-white mt-0.5"
              >
                Find your ideal hall
              </h2>
            </div>
          </div>

          {/* Occasion Chips (4-Column Full-Width Grid — Zero Clipping) */}
          <div className="grid grid-cols-4 gap-1.5">
            {QUICK_OCCASIONS.map((item) => {
              const active = item.id === occ;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setOcc(item.id)}
                  className={`py-2 px-1 rounded-full text-[11.5px] font-semibold text-center truncate transition-all ${
                    active
                      ? "bg-zamra-gold text-[#11100E]"
                      : "bg-white/[0.07] text-white/75 border border-white/10"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Guest Scale Chips */}
          <div className="grid grid-cols-4 gap-1.5">
            {QUICK_SCALES.map((item) => {
              const active = item.id === scale;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScale(item.id)}
                  className={`py-2 rounded-xl font-num text-xs font-bold border transition-all ${
                    active
                      ? "bg-zamra-gold/20 border-zamra-gold text-zamra-gold-light"
                      : "bg-white/[0.04] border-white/10 text-white/75"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Compact Result Row + 1-Tap Actions */}
          <div className="rounded-xl bg-white/[0.05] border border-white/10 p-3 flex items-center gap-3">
            <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-[#181613]">
              <Image
                src={match.img}
                alt={match.title}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zamra-gold-light">
                Recommended
              </div>
              <div className="font-display text-base font-medium text-white truncate">
                {match.title}
              </div>
              <div className="text-[11px] text-white/65 truncate">
                {match.meta}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={enquireHref}
              className="zamra-enquire-btn flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 rounded-xl text-[#11100E] text-xs font-bold uppercase tracking-[0.12em]"
            >
              <span className="relative z-10">Check Availability</span>
              <ArrowUpRight className="w-3.5 h-3.5 relative z-10" />
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire on WhatsApp"
              className="w-[44px] h-[44px] rounded-xl bg-[#1E8E4B] text-white inline-flex items-center justify-center shrink-0"
            >
              <WhatsAppIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* 5. Swipeable Event Moments Lookbook (Instagram Portrait Cards) */}
      <section aria-labelledby="mobile-moments-heading" className="space-y-3">
        <div className="px-4 flex items-center justify-between">
          <h2
            id="mobile-moments-heading"
            className="font-display text-2xl font-medium text-zamra-text"
          >
            Event Moments
          </h2>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1 text-xs font-semibold text-zamra-gold-deep"
          >
            <span>All Photos</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3 px-4 pb-1">
          {MOBILE_MOMENTS.map((photo) => (
            <Link
              key={photo.src}
              href="/gallery"
              className="relative w-[64vw] max-w-[240px] aspect-[4/5] shrink-0 snap-start rounded-2xl overflow-hidden bg-[#141310] border border-zamra-border shadow-card"
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="240px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zamra-gold-light block">
                  {photo.tag}
                </span>
                <span className="font-display text-base font-medium leading-snug block mt-0.5">
                  {photo.title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Simple, Clean Location & Direct Contact Card */}
      <section aria-label="Location and quick contact" className="px-4">
        <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-4 space-y-3.5 shadow-card">
          <div className="flex items-start gap-3">
            <span className="w-9 h-9 rounded-xl bg-zamra-gold/15 text-zamra-gold-deep inline-flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-lg font-medium text-zamra-text">
                GS Park, Kinfra, Kalamassery
              </h2>
              <p className="text-xs text-zamra-muted leading-relaxed mt-0.5">
                Near Govt. Medical College, Kochi &bull; 500+ on-site car
                parking
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 text-[11px] font-medium text-zamra-muted">
            <span className="px-2.5 py-1 rounded-full bg-zamra-subtle border border-zamra-border">
              Medical College &bull; 2m
            </span>
            <span className="px-2.5 py-1 rounded-full bg-zamra-subtle border border-zamra-border">
              Metro &bull; 10m
            </span>
            <span className="px-2.5 py-1 rounded-full bg-zamra-subtle border border-zamra-border">
              NH 544 &bull; 10m
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-0.5">
            <a
              href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
              className="min-h-[42px] rounded-xl bg-zamra-subtle border border-zamra-border text-zamra-text text-xs font-semibold inline-flex items-center justify-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-zamra-gold-deep" />
              <span>Call</span>
            </a>
            <a
              href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] rounded-xl bg-[#1E8E4B] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
            <a
              href={ZAMRA_BRAND.location.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] rounded-xl bg-[#11100E] text-zamra-gold-light text-xs font-semibold inline-flex items-center justify-center gap-1.5"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Map</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
