import { homeMetadata } from "@/lib/seo";
import { VenueStructuredData } from "@/components/VenueStructuredData";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Car,
  Check,
  Compass,
  Sparkles,
  Utensils
} from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { CelebrativeHero } from "@/components/home/CelebrativeHero";
import { OccasionTransformer } from "@/components/home/OccasionTransformer";
import { SpaceFinderConcierge } from "@/components/home/SpaceFinderConcierge";
import { CampusConnectivityMap } from "@/components/location/CampusConnectivityMap";
import { ZAMRA_BRAND } from "@/data/zamra-data";

export const metadata = homeMetadata;

const GALLERY_PREVIEW = [
  {
    src: "/img/celebrations/royal-gold-stage.webp",
    tag: "Weddings & Receptions",
    title: "Grand Chandelier Stage & Twin LED Walls",
    span: "md:col-span-2 md:row-span-2 aspect-[16/11] md:aspect-auto md:min-h-[420px]"
  },
  {
    src: "/img/celebrations/golden-lattice-chandeliers.webp",
    tag: "Stage Decoration",
    title: "Golden Lattice & Crystal Chandeliers",
    span: "aspect-[4/3]"
  },
  {
    src: "/img/celebrations/draped-banquet-pavilion.webp",
    tag: "Same-Level Banquet",
    title: "Step-Free Dining Floor (~800 / Sitting)",
    span: "aspect-[4/3]"
  },
  {
    src: "/img/webp/gallery-09.webp",
    tag: "Conferences",
    title: "Pillarless Convention & Plenary Seating",
    span: "aspect-[4/3]"
  },
  {
    src: "/img/webp/gallery-14.webp",
    tag: "Exhibitions",
    title: "Multi-Stall Trade & Expo Floor",
    span: "aspect-[4/3]"
  }
];

export default function HomePage() {
  return (
    <>
      <VenueStructuredData />

      {/* 1. Split Editorial Hero with Curated Venue Photo Collection + Key Capacities Ribbon */}
      <CelebrativeHero />

      {/* 2. Spaces & Services Bento Showcase (Curated High-Appeal Photography) */}
      <section
        className="py-24 sm:py-32 bg-zamra-bg transition-colors"
        aria-labelledby="capacity-bento-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
                Halls, Dining &amp; Event Services
              </span>
              <h2
                id="capacity-bento-heading"
                className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
              >
                Spaces for celebrations, conferences and exhibitions
              </h2>
            </div>
            <Link
              href="/venue#venue-walkthrough"
              className="inline-flex items-center gap-2 text-sm font-semibold text-zamra-gold-deep hover:underline shrink-0"
            >
              <Compass className="w-4 h-4" />
              <span>Take the interactive venue walkthrough</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 12-Column Modular Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Bento 1 (7 Cols): Main Auditorium 3,500 */}
            <article className="lg:col-span-7 group relative rounded-2xl overflow-hidden bg-[#121212] text-white min-h-[340px] sm:min-h-[380px] p-7 sm:p-9 flex flex-col justify-between shadow-card hover:shadow-card-hover transition-shadow">
              <Image
                src="/img/webp/carousel-2.webp"
                alt="Wide view of Zamra International’s pillarless main convention hall and elevated stage"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/60 to-[#121212]/15" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-xs font-medium text-zamra-gold-light">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Main Convention Hall</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/10 text-xs text-white/90">
                  100% Pillarless
                </span>
              </div>

              <div className="relative z-10 space-y-2 max-w-lg">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-num text-5xl sm:text-6xl font-bold tracking-tight text-white">
                    3,500
                  </span>
                  <span className="font-display text-xl sm:text-2xl font-normal italic text-zamra-gold-light">
                    seated
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed">
                  Accommodates up to <strong>5,250 floating guests*</strong>{" "}
                  with an unobstructed view of the elevated stage, twin LED
                  screens, VIP lounge row, and central air conditioning.
                </p>
              </div>
            </article>

            {/* Bento 2 (5 Cols): Same-Level Banquet ~800 */}
            <article className="lg:col-span-5 rounded-2xl bg-zamra-surface border border-zamra-border p-7 sm:p-8 shadow-card hover:shadow-card-hover transition-shadow flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zamra-subtle text-xs font-semibold text-zamra-gold-deep">
                    <Utensils className="w-3.5 h-3.5" />
                    <span>Same-Level Dining</span>
                  </span>
                  <span className="text-xs font-medium text-zamra-muted">
                    Step-Free
                  </span>
                </div>
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="font-num text-5xl font-bold tracking-tight text-zamra-text">
                    ~800
                  </span>
                  <span className="font-display text-xl font-normal italic text-zamra-muted">
                    / sitting
                  </span>
                </div>
                <p className="text-sm text-zamra-muted leading-relaxed">
                  Step-free dining on the same ground floor as the main hall,
                  seating about 800 guests per sitting for wedding feasts and
                  delegate meals.
                </p>
              </div>

              <div className="relative aspect-[16/8.5] rounded-xl overflow-hidden bg-[#121212]">
                <Image
                  src="/img/celebrations/draped-banquet-pavilion.webp"
                  alt="Same-level banquet dining pavilion at Zamra"
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover"
                />
              </div>
            </article>

            {/* Bento 3 (5 Cols): Campus Forecourt 500+ */}
            <article className="lg:col-span-5 rounded-2xl bg-zamra-subtle border border-zamra-border p-7 sm:p-8 shadow-card hover:shadow-card-hover transition-shadow flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zamra-surface text-xs font-semibold text-zamra-gold-deep">
                    <Car className="w-3.5 h-3.5" />
                    <span>Parking &amp; Arrival</span>
                  </span>
                  <span className="text-xs font-medium text-zamra-muted">
                    GS Park, Kinfra
                  </span>
                </div>
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="font-num text-5xl font-bold tracking-tight text-zamra-text">
                    500+
                  </span>
                  <span className="font-display text-xl font-normal italic text-zamra-muted">
                    cars
                  </span>
                </div>
                <p className="text-sm text-zamra-muted leading-relaxed">
                  Paved on-site parking for 500+ cars and 250 two-wheelers near
                  Govt. Medical College, with coach turning bays and a covered
                  drop-off entrance.
                </p>
              </div>

              <div className="relative aspect-[16/8.5] rounded-xl overflow-hidden bg-[#121212]">
                <Image
                  src="/img/celebrations/twilight-porte-cochere.webp"
                  alt="Covered drop-off entrance at Zamra International"
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover"
                />
              </div>
            </article>

            {/* Bento 4 (7 Cols): Flexibility 3 Services */}
            <article className="lg:col-span-7 rounded-2xl bg-[#161615] text-white p-7 sm:p-9 border border-white/10 shadow-card hover:shadow-card-hover transition-shadow flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zamra-gold/15 border border-zamra-gold/35 text-xs font-semibold text-zamra-gold-light">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Venue, Décor &amp; Coordination</span>
                  </span>
                  <span className="text-xs text-white/55">
                    Stage-side AC dressing &amp; green rooms included
                  </span>
                </div>

                <div className="flex items-baseline gap-2.5">
                  <span className="font-num text-4xl sm:text-5xl font-bold tracking-tight text-white">
                    3
                  </span>
                  <span className="font-display text-3xl sm:text-4xl font-medium text-white">
                    Services{" "}
                    <span className="text-xl sm:text-2xl font-normal italic text-zamra-gold-light">
                      under one roof
                    </span>
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] text-white/75 max-w-xl leading-relaxed">
                  Hire our air-conditioned convention and exhibition halls on
                  their own, or ask Zamra’s in-house team to handle stage
                  decoration, event planning, and day-of coordination.
                </p>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { title: "Venue Hire" },
                    { title: "Event Decoration" },
                    { title: "Event Management" }
                  ].map((m) => (
                    <div
                      key={m.title}
                      className="rounded-xl bg-white/[0.05] border border-white/10 px-4 py-3 flex items-center gap-2.5"
                    >
                      <span className="w-5 h-5 rounded-full bg-zamra-gold/20 text-zamra-gold-light inline-flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </span>
                      <div className="text-xs sm:text-[13px] font-semibold text-white">
                        {m.title}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/events#engagement-modes"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-xs font-semibold transition-colors"
                  >
                    <span>Explore Event Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/venue#venue-walkthrough"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/20 hover:border-zamra-gold text-white text-xs font-medium transition-colors"
                  >
                    <span>Interactive Venue Walkthrough</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. “One Venue, Many Occasions” Interactive Switcher */}
      <OccasionTransformer />

      {/* 4. Interactive 3-Step Setup Finder */}
      <SpaceFinderConcierge />

      {/* 5. Kalamassery Metro, Bus Stands, Highways & Landmarks Connectivity Map */}
      <section
        className="py-24 sm:py-28 bg-zamra-bg border-b border-zamra-border transition-colors"
        aria-label="Kalamassery Transit and Landmarks Map"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <CampusConnectivityMap />
        </div>
      </section>

      {/* 6. Curated Venue Photo Strip + Private Walkthrough CTA */}
      <section
        className="py-24 sm:py-32 bg-zamra-bg transition-colors"
        aria-labelledby="gallery-preview-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-20">
          <div className="space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-2.5 max-w-xl">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
                  Real Events at Zamra
                </span>
                <h2
                  id="gallery-preview-heading"
                  className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
                >
                  See how our spaces look across occasions
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-zamra-text text-xs sm:text-sm font-semibold shadow-card transition-all shrink-0"
              >
                <span>View Event Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {GALLERY_PREVIEW.map((photo) => (
                <Link
                  key={photo.src}
                  href="/gallery"
                  className={`group relative rounded-2xl overflow-hidden bg-[#121212] shadow-card ${photo.span}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-white">
                    <div>
                      <span className="text-[11px] font-medium text-zamra-gold-light block">
                        {photo.tag}
                      </span>
                      <span className="font-display text-lg sm:text-xl font-medium leading-snug">
                        {photo.title}
                      </span>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md inline-flex items-center justify-center shrink-0 group-hover:bg-zamra-gold group-hover:text-[#121212] transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Dedicated Private Campus Walkthrough Invitation Card */}
          <div className="relative rounded-3xl overflow-hidden bg-[#121212] text-white p-8 sm:p-12 lg:p-16 shadow-card-hover">
            <Image
              src="/img/webp/carousel-1.webp"
              alt="Zamra International illuminated evening facade in Kalamassery"
              fill
              sizes="100vw"
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#121212]/95 via-[#121212]/80 to-[#121212]/45" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-zamra-gold-light">
                  Venue Tours &bull; GS Park, Kinfra, Kalamassery
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em]">
                  Visit Zamra in person before you book.
                </h2>
                <p className="text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
                  Walk through the Main Convention Hall, the step-free dining
                  area, Pillarless Exhibition Hall, and The Mini Hall with our
                  Kalamassery team.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end">
                <Link
                  href="/contact?service=site-visit#enquiry-form"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
                >
                  <span>Book a Venue Tour</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Zamra International on WhatsApp"
                  title="Chat on WhatsApp"
                  className="w-[52px] h-[52px] rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white inline-flex items-center justify-center shrink-0 transition-all hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
