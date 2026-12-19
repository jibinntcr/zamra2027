import { homeMetadata } from "@/lib/seo";
import { VenueStructuredData } from "@/components/VenueStructuredData";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarCheck,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { CelebrativeHero } from "@/components/home/CelebrativeHero";
import { MobileHomeExperience } from "@/components/home/MobileHomeExperience";
import { VenuePortfolioShowcase } from "@/components/home/VenuePortfolioShowcase";
import { OccasionTransformer } from "@/components/home/OccasionTransformer";
import { SpaceFinderConcierge } from "@/components/home/SpaceFinderConcierge";
import { CampusConnectivityMap } from "@/components/location/CampusConnectivityMap";
import { ZAMRA_BRAND } from "@/data/zamra-data";

export const metadata = homeMetadata;

const SIGNATURE_PILLARS = [
  {
    icon: Building2,
    eyebrow: "Venue Booking",
    title: "Pillarless Halls & Step-Free Dining",
    desc: "Book our air-conditioned convention and exhibition halls with same-floor banquet dining (~800 per sitting), 500+ car parking, and full generator power backup—either standalone with your preferred team or paired with Zamra’s in-house services.",
    href: "/venue",
    cta: "Explore Halls & Floorplan"
  },
  {
    icon: Sparkles,
    eyebrow: "In-House Styling",
    title: "Bespoke Stage & Space Decoration",
    desc: "Zamra’s in-house design team crafts wedding stages, floral & chandelier backdrops, reception lounges, and conference podiums tailored to your occasion’s palette and scale.",
    href: "/events",
    cta: "Decoration Services"
  },
  {
    icon: CalendarCheck,
    eyebrow: "End-to-End Orchestration",
    title: "Event Planning & Day-Of Management",
    desc: "From pre-event layout planning to calm on-the-day vendor coordination, delegate flow, and backstage stage-side AC bridal dressing & VIP green rooms with lockers.",
    href: "/events",
    cta: "Event Management"
  }
] as const;

const HERO_SIGNATURE_SPECS = [
  {
    value: "3,500",
    label: "Pillarless Auditorium",
    sub: "Seated • Up to 5,250 Floating*"
  },
  {
    value: "~800",
    label: "Same-Level Banquet",
    sub: "Diners per Sitting • Zero Stairs"
  },
  {
    value: "500+",
    label: "Campus Forecourt",
    sub: "On-Site Cars & Coach Bays"
  },
  {
    value: "In-House",
    label: "Décor & Management",
    sub: "Stage Styling + AC Bridal Suites"
  }
] as const;

const LOOKBOOK_GALLERY = [
  {
    src: "/img/celebrations/royal-gold-stage.webp",
    tag: "Royal Weddings & Receptions",
    title: "Grand Chandelier Mandap & Illuminated Gold Risers",
    span: "md:col-span-7 aspect-[16/10]"
  },
  {
    src: "/img/celebrations/golden-lattice-chandeliers.webp",
    tag: "Bespoke Stage Styling",
    title: "Golden Jaali Lattice & Crystal Chandeliers",
    span: "md:col-span-5 aspect-[16/10] md:aspect-auto"
  },
  {
    src: "/img/celebrations/chandelier-gala-banquet.webp",
    tag: "Evening Gala Dining",
    title: "Radial Draped Canopy & Crystal Chiavari Banquet",
    span: "md:col-span-4 aspect-[4/3]"
  },
  {
    src: "/img/webp/carousel-2.webp",
    tag: "Conferences & Plenaries",
    title: "3,500-Seat Pillarless Main Convention Hall",
    span: "md:col-span-4 aspect-[4/3]"
  },
  {
    src: "/img/celebrations/twilight-porte-cochere.webp",
    tag: "Five-Star Arrival",
    title: "Twilight Porte-Cochère & Welcome Promenade",
    span: "md:col-span-4 aspect-[4/3]"
  }
] as const;

export default function HomePage() {
  return (
    <>
      <VenueStructuredData />

      {/* CHAPTER I: Uncluttered Full-Bleed 4K Cinema Hero (Shared Single H1 for SEO) */}
      <CelebrativeHero />

      {/* MOBILE (< md): Purpose-Built Instagram / Airbnb-Caliber Visual App Experience */}
      <MobileHomeExperience />

      {/* DESKTOP & TABLET (>= md): Full 7-Chapter Architectural Editorial Experience (100% Preserved) */}
      <div className="hidden md:block">
      {/* Signature Architectural Metrics Ribbon (Cleanly Separated Below Hero Fold) */}
      <section
        aria-label="Zamra Signature Venue Capacities"
        className="bg-[#11100E] zamra-jaali-pattern text-white border-y border-[#C9A227]/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/10">
            {HERO_SIGNATURE_SPECS.map((item, idx) => (
              <div
                key={item.label}
                className={`py-5 sm:py-7 ${
                  idx === 0
                    ? "pr-4 sm:pr-6"
                    : idx === 1
                    ? "pl-4 sm:px-6"
                    : idx === 2
                    ? "pr-4 sm:px-6"
                    : "pl-4 sm:pl-6"
                }`}
              >
                <div className="font-display text-2xl sm:text-3xl font-medium text-zamra-gold-light leading-none">
                  {item.value}
                </div>
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-white mt-2">
                  {item.label}
                </div>
                <div className="text-[11.5px] text-white/60 mt-0.5 leading-snug">
                  {item.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER II: Asymmetric Editorial Destination Narrative & 3 Signature Services */}
      <section
        aria-labelledby="destination-narrative-heading"
        className="py-16 sm:py-28 lg:py-32 bg-zamra-bg transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Asymmetric Magazine Spread (Grand Hyatt / JWCC Editorial Pattern) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
                <span className="zamra-eyebrow text-zamra-gold-deep">
                  The Destination &bull; Kalamassery, Kochi
                </span>
              </div>

              <h2
                id="destination-narrative-heading"
                className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-medium leading-[1.06] tracking-[-0.02em] text-zamra-text"
              >
                Where monumental scale meets{" "}
                <span className="italic font-normal text-zamra-gold-deep">
                  effortless single-level flow.
                </span>
              </h2>

              <p className="text-base sm:text-[17px] text-zamra-muted leading-relaxed">
                Set inside GS Park, Kinfra near Government Medical College in
                Kalamassery, Zamra International brings grand architecture and
                thoughtful guest comfort together on one continuous ground
                floor—away from downtown congestion yet minutes from Kochi
                Metro, NH 544, and Seaport–Airport Road.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-3 border-t border-zamra-border">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
                    Zero Stairs for Guests
                  </div>
                  <p className="text-xs sm:text-sm text-zamra-muted mt-1 leading-relaxed">
                    Covered drop-off, Main Auditorium, Exhibition Hall, and the
                    800-seat Dining Hall connect step-free on one floor.
                  </p>
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
                    Backstage Protocol Suites
                  </div>
                  <p className="text-xs sm:text-sm text-zamra-muted mt-1 leading-relaxed">
                    Event-day air-conditioned bridal dressing rooms with
                    lockers and VIP speaker green rooms right beside the stage.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <Link
                  href="/rooms"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-zamra-text hover:text-zamra-gold-deep transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-zamra-gold-deep" />
                  <span>Bridal Dressing &amp; VIP Green Rooms</span>
                  <ArrowRight className="w-3.5 h-3.5 text-zamra-gold-deep" />
                </Link>
              </div>
            </div>

            {/* Layered Editorial Architectural Imagery */}
            <div className="lg:col-span-6 relative">
              <div className="p-2 rounded-[8px] border border-zamra-border bg-zamra-surface shadow-card-hover">
                <div className="relative aspect-[4/3] rounded-[4px] overflow-hidden bg-[#141310]">
                  <Image
                    src="/img/celebrations/golden-lattice-chandeliers.webp"
                    alt="Golden jaali lattice stage and crystal chandeliers inside Zamra International"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Overlapping Exterior Canopy Architectural Detail */}
              <div className="hidden sm:block w-60 lg:w-64 p-1.5 rounded-[8px] bg-zamra-surface border border-zamra-gold/40 shadow-card-hover relative -mt-24 ml-auto mr-5 z-10">
                <div className="relative aspect-[16/10] rounded-[4px] overflow-hidden bg-[#141310]">
                  <Image
                    src="/img/celebrations/twilight-porte-cochere.webp"
                    alt="Covered porte-cochère arrival canopy at Zamra International"
                    fill
                    sizes="260px"
                    className="object-cover"
                  />
                </div>
                <div className="px-2.5 pt-2 pb-1 flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-[0.12em] text-zamra-muted">
                  <span>Covered Arrival</span>
                  <span className="font-num text-zamra-gold-deep">500+ Cars</span>
                </div>
              </div>
            </div>
          </div>

          {/* Three Signature In-House Services — Architectural Hairline Columns */}
          <div className="rounded-[8px] bg-zamra-surface border border-zamra-border shadow-card divide-y lg:divide-y-0 lg:divide-x divide-zamra-border grid grid-cols-1 lg:grid-cols-3">
            {SIGNATURE_PILLARS.map((item) => (
              <div
                key={item.title}
                className="p-7 sm:p-9 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="zamra-eyebrow text-zamra-gold-deep">
                      {item.eyebrow}
                    </span>
                    <span className="w-9 h-9 rounded-[4px] bg-zamra-subtle border border-zamra-border text-zamra-gold-deep inline-flex items-center justify-center">
                      <item.icon className="w-4 h-4" />
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-medium text-zamra-text leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zamra-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-zamra-text hover:text-zamra-gold-deep transition-colors pt-2"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-zamra-gold-deep" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER III: Filterable Venue Spaces & Capacity Ledger (Grand Hyatt / JWCC Benchmark) */}
      <VenuePortfolioShowcase />

      {/* CHAPTER IV: Dark Obsidian Curated Event Worlds */}
      <OccasionTransformer />

      {/* CHAPTER V: 3-Step Digital Event Planner & Proposal Configurator */}
      <SpaceFinderConcierge />

      {/* CHAPTER VI: Editorial Lookbook Gallery */}
      <section
        aria-labelledby="gallery-preview-heading"
        className="py-24 sm:py-32 bg-zamra-bg border-b border-zamra-border transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
                <span className="zamra-eyebrow text-zamra-gold-deep">
                  Event Lookbook
                </span>
              </div>
              <h2
                id="gallery-preview-heading"
                className="font-display text-4xl sm:text-5xl font-medium leading-[1.06] tracking-[-0.02em] text-zamra-text"
              >
                Real occasions hosted{" "}
                <span className="italic font-normal text-zamra-gold-deep">
                  at Zamra.
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#11100E] hover:bg-zamra-gold text-zamra-gold-light hover:text-[#11100E] text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <span>Explore Full Gallery</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-zamra-text text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <span>Planning Guides</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {LOOKBOOK_GALLERY.map((photo) => (
              <Link
                key={photo.src}
                href="/gallery"
                className={`group relative rounded-[6px] overflow-hidden bg-[#141310] border border-zamra-border shadow-card ${photo.span}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3 text-white">
                  <div>
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zamra-gold-light block">
                      {photo.tag}
                    </span>
                    <span className="font-display text-xl sm:text-2xl font-medium leading-snug mt-0.5 block">
                      {photo.title}
                    </span>
                  </div>
                  <span className="w-8 h-8 rounded-[4px] bg-white/15 backdrop-blur-md inline-flex items-center justify-center shrink-0 group-hover:bg-zamra-gold group-hover:text-[#11100E] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER VII: Kalamassery Transit, Metro & Highways Wayfinding + Direct Event Desk Banner */}
      <section
        aria-label="Kalamassery Transit Wayfinding and Direct Bookings Desk"
        className="py-24 sm:py-32 bg-zamra-bg transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <CampusConnectivityMap />

          {/* Grand Hyatt-Style Direct Event Specialists & Private Tour Desk */}
          <div className="relative rounded-[8px] overflow-hidden bg-[#11100E] zamra-jaali-pattern text-white border border-[#C9A227]/35 p-8 sm:p-12 lg:p-14 shadow-card-hover">
            <Image
              src="/img/webp/carousel-1.webp"
              alt="Zamra International illuminated evening facade in Kalamassery"
              fill
              sizes="100vw"
              className="object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#11100E]/95 via-[#11100E]/85 to-[#11100E]/65" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
                  <span className="zamra-eyebrow text-zamra-gold-light">
                    Begin Planning Your Event
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.06] tracking-[-0.02em]">
                  Schedule a private venue walkthrough with our Kalamassery
                  desk.
                </h2>
                <p className="text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
                  Inspect the Main Convention Hall, same-level 800-seat dining
                  floor, Exhibition Hall, and The Mini Hall in person, or speak
                  directly with our event planning and decoration team.
                </p>

                {/* Direct Human Contact Strip */}
                <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/85">
                  <a
                    href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                    className="font-num inline-flex items-center gap-2 hover:text-zamra-gold-light transition-colors"
                  >
                    <Phone className="w-4 h-4 text-zamra-gold-light" />
                    <span>
                      Bookings: <strong>{ZAMRA_BRAND.contact.phonePrimary}</strong>
                    </span>
                  </a>
                  <a
                    href={`tel:${ZAMRA_BRAND.contact.phoneSecondaryTel}`}
                    className="font-num inline-flex items-center gap-2 text-white/70 hover:text-zamra-gold-light transition-colors"
                  >
                    <span>Office: {ZAMRA_BRAND.contact.phoneSecondary}</span>
                  </a>
                  <a
                    href={`mailto:${ZAMRA_BRAND.contact.email}`}
                    className="inline-flex items-center gap-2 text-white/75 hover:text-zamra-gold-light transition-colors"
                  >
                    <Mail className="w-4 h-4 text-zamra-gold-light" />
                    <span>{ZAMRA_BRAND.contact.email}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end">
                <Link
                  href="/contact#enquiry-form"
                  className="zamra-enquire-btn inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-[4px] text-[#11100E] text-xs font-bold uppercase tracking-[0.15em]"
                >
                  <span className="relative z-10">Enquire Availability</span>
                  <ArrowUpRight className="w-4 h-4 relative z-10" />
                </Link>
                <Link
                  href="/contact?service=site-visit#enquiry-form"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-[4px] border border-white/25 hover:border-zamra-gold text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Book Venue Tour</span>
                </Link>
                <a
                  href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Zamra International on WhatsApp"
                  title="Chat on WhatsApp"
                  className="w-[52px] h-[52px] rounded-[4px] bg-[#1E8E4B] hover:bg-[#17733C] text-white inline-flex items-center justify-center shrink-0 transition-all hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
