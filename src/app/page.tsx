import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Car,
  Check,
  ShieldCheck,
  Sparkles,
  Utensils
} from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { CelebrativeHero } from "@/components/home/CelebrativeHero";
import { OccasionTransformer } from "@/components/home/OccasionTransformer";
import { SpaceFinderConcierge } from "@/components/home/SpaceFinderConcierge";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const CHOREOGRAPHY_STEPS = [
  {
    icon: Car,
    stage: "Arrival",
    title: "Covered Drop-Off",
    text: "Guests arrive at our GS Business Park campus with on-site parking for 500+ cars and a wide covered entrance.",
    image: "/img/celebrations/twilight-porte-cochere.webp",
    alt: "Covered arrival entrance at Zamra International"
  },
  {
    icon: Sparkles,
    stage: "Welcome",
    title: "Welcome Foyer & Stage Green Rooms",
    text: "While the bride and groom or keynote speakers prepare in air-conditioned dressing and green rooms with lockers, guests gather in the welcome foyer.",
    image: "/img/celebrations/blossom-welcome-promenade.webp",
    alt: "Covered welcome area at Zamra International"
  },
  {
    icon: Building2,
    stage: "Main Hall",
    title: "Clear Pillarless Views",
    text: "Up to 3,500 seated guests enjoy an unobstructed view of the main stage and twin LED screens in air-conditioned comfort.",
    image: "/img/celebrations/royal-gold-stage.webp",
    alt: "Wedding stage and twin LED screens inside Zamra International"
  },
  {
    icon: Utensils,
    stage: "Dining",
    title: "Step-Free Dining for About 800 Guests per Sitting",
    text: "Guests walk straight from the main hall onto the air-conditioned dining floor on the same level, with no stairs to climb.",
    image: "/img/celebrations/draped-banquet-pavilion.webp",
    alt: "Same-level dining area at Zamra International"
  }
];

const GALLERY_PREVIEW = [
  {
    src: "/img/celebrations/royal-gold-stage.webp",
    tag: "Weddings",
    title: "Wedding Stage Styling",
    span: "md:col-span-2 md:row-span-2 aspect-[16/11] md:aspect-auto md:min-h-[420px]"
  },
  {
    src: "/img/celebrations/wedding-confetti-moment.webp",
    tag: "Celebrations",
    title: "Wedding Receptions",
    span: "aspect-[4/3]"
  },
  {
    src: "/img/webp/gallery-16.webp",
    tag: "Exhibitions",
    title: "Pillarless Exhibition Hall",
    span: "aspect-[4/3]"
  },
  {
    src: "/img/celebrations/mini-hall-boutique-stage.webp",
    tag: "The Mini Hall",
    title: "Pre-Wedding Stage Setup",
    span: "aspect-[4/3]"
  },
  {
    src: "/img/webp/gallery-08.webp",
    tag: "Conferences",
    title: "Conferences & Conventions",
    span: "aspect-[4/3]"
  }
];

export default function HomePage() {
  return (
    <>
      {/* 1 & 2. Floating Glass Nav + Full-Viewport Photography Hero */}
      <CelebrativeHero />

      {/* 3. Capacity Bento Grid (4 Modular Hospitality Cards — 16px Radius) */}
      <section
        className="py-24 sm:py-32 bg-zamra-bg transition-colors"
        aria-labelledby="capacity-bento-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
                Halls, Dining &amp; Services
              </span>
              <h2
                id="capacity-bento-heading"
                className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
              >
                Spaces for celebrations, conferences and exhibitions
              </h2>
            </div>
            <Link
              href="/venue"
              className="inline-flex items-center gap-2 text-sm font-semibold text-zamra-gold-deep hover:underline shrink-0"
            >
              <span>View hall details &amp; capacities</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 12-Column Modular Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Bento 1 (7 Cols): Main Auditorium 3,500 */}
            <article className="lg:col-span-7 group relative rounded-2xl overflow-hidden bg-[#121212] text-white min-h-[340px] sm:min-h-[380px] p-7 sm:p-9 flex flex-col justify-between shadow-card hover:shadow-card-hover transition-shadow">
              <Image
                src="/img/celebrations/chandelier-aisle-arch.webp"
                alt="Zamra International Main Convention Hall ceremonial aisle and crystal floral archway"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/70 to-[#121212]/20" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-xs font-medium text-zamra-gold-light">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Main Auditorium</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs text-white/85">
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
                <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed">
                  Accommodates up to <strong>5,250 floating guests*</strong>{" "}
                  with a clear pillarless view of the stage, twin LED screens,
                  and central air conditioning.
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
                  Step-free dining on the same floor as the main hall, seating
                  about 800 guests per sitting for wedding feasts and event
                  meals.
                </p>
              </div>

              <div className="relative aspect-[16/8] rounded-xl overflow-hidden bg-[#121212]">
                <Image
                  src="/img/celebrations/draped-banquet-pavilion.webp"
                  alt="Same-level banquet dining pavilion at Zamra"
                  fill
                  loading="eager"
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
                    GS Business Park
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
                  Paved on-site parking for 500+ cars and 250 two-wheelers, with
                  coach access and a covered drop-off at the entrance.
                </p>
              </div>

              <div className="relative aspect-[16/8] rounded-xl overflow-hidden bg-[#121212]">
                <Image
                  src="/img/celebrations/twilight-porte-cochere.webp"
                  alt="Covered drop-off entrance at Zamra International"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover"
                />
              </div>
            </article>

            {/* Bento 4 (7 Cols): Flexibility 3 Modes */}
            <article className="lg:col-span-7 rounded-2xl bg-[#161615] text-white p-7 sm:p-9 border border-white/10 shadow-card hover:shadow-card-hover transition-shadow flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zamra-gold/15 border border-zamra-gold/35 text-xs font-semibold text-zamra-gold-light">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Flexible Services</span>
                  </span>
                  <span className="text-xs text-white/55">
                    Choose what you need
                  </span>
                </div>

                <div className="flex items-baseline gap-2.5">
                  <span className="font-num text-4xl sm:text-5xl font-bold tracking-tight text-white">
                    3
                  </span>
                  <span className="font-display text-3xl sm:text-4xl font-medium text-white">
                    Services{" "}
                    <span className="text-xl sm:text-2xl font-normal italic text-zamra-gold-light">
                      in one place
                    </span>
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] text-white/75 max-w-xl leading-relaxed">
                  Hire our air-conditioned convention and exhibition halls on
                  their own, or ask Zamra’s team to help with stage decoration,
                  event planning, and on-the-day coordination.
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
                    href="/contact?service=site-visit#enquiry-form"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/20 hover:border-zamra-gold text-white text-xs font-medium transition-colors"
                  >
                    <span>Book a Venue Tour</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. “The Zamra Difference” & Campus Story — Visual Layered Collage + Modular Pillars */}
      <section
        className="pb-24 sm:pb-32 bg-zamra-bg transition-colors"
        aria-labelledby="zamra-difference-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left 6 Cols: Layered Photography Composition */}
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-card-hover bg-[#121212]">
                <Image
                  src="/img/celebrations/golden-lattice-chandeliers.webp"
                  alt="Golden jaali lattice wedding stage and crystal chandeliers at Zamra International"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Overlapping Boutique Hall Frame */}
              <div className="hidden sm:block w-56 lg:w-64 aspect-[4/3] relative -mt-24 ml-auto mr-4 rounded-2xl overflow-hidden border-4 border-zamra-bg shadow-card-hover bg-[#121212]">
                <Image
                  src="/img/celebrations/mini-hall-boutique-stage.webp"
                  alt="The Mini Hall boutique celebration setup at Zamra"
                  fill
                  loading="eager"
                  sizes="260px"
                  className="object-cover"
                />
              </div>

              {/* Floating Location Pill */}
              <div className="mt-4 sm:-mt-14 sm:ml-4 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-zamra-surface border border-zamra-border shadow-card text-xs font-medium text-zamra-text relative z-10">
                <span className="w-2 h-2 rounded-full bg-zamra-gold" />
                <span>North Kalamassery &bull; Near Govt. Medical College &amp; Metro</span>
              </div>
            </div>

            {/* Right 6 Cols: Concise Visual Cards (Zero Wall-of-Text) */}
            <div className="lg:col-span-6 space-y-7">
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
                  Why Host at Zamra
                </span>
                <h2
                  id="zamra-difference-heading"
                  className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
                >
                  Halls, dining, décor and coordination—
                  <span className="italic text-zamra-gold-deep">
                    all at one campus.
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-zamra-muted leading-relaxed">
                  Keep your ceremony, conference or exhibition, step-free
                  dining, and event support together in North Kalamassery
                  without moving guests across town.
                </p>
              </div>

              <div className="space-y-3.5">
                {[
                  {
                    icon: Building2,
                    title: "Four Spaces on One Ground Level",
                    desc: "Main Convention Hall, Pillarless Exhibition Hall, step-free dining for about 800 guests per sitting, and The Mini Hall.",
                    href: "/venue",
                    cta: "Explore Venue"
                  },
                  {
                    icon: Sparkles,
                    title: "Event Decoration & Event Management",
                    desc: "Hire the venue on its own, or ask Zamra’s team for stage decoration, event planning, and on-the-day coordination.",
                    href: "/events",
                    cta: "Event Services"
                  },
                  {
                    icon: ShieldCheck,
                    title: "Bridal Dressing & VIP Green Rooms",
                    desc: "Event-day air-conditioned dressing rooms with lockers near the main stage, plus backstage green rooms for speakers and performers.",
                    href: "/rooms",
                    cta: "View Green Rooms"
                  }
                ].map((pillar) => (
                  <Link
                    key={pillar.title}
                    href={pillar.href}
                    className="group flex items-start gap-4 rounded-2xl bg-zamra-surface border border-zamra-border hover:border-zamra-gold p-5 shadow-card transition-all"
                  >
                    <div className="w-11 h-11 rounded-xl bg-zamra-gold/15 text-zamra-gold-deep flex items-center justify-center shrink-0">
                      <pillar.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-medium text-zamra-text group-hover:text-zamra-gold-deep transition-colors">
                          {pillar.title}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 text-zamra-muted group-hover:text-zamra-gold-deep shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                      <p className="text-xs sm:text-sm text-zamra-muted mt-1 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. “One Campus, Four Worlds” + Warm Celebration Atmosphere */}
      <OccasionTransformer />

      {/* 6. Guest Choreography Flow (Arrival → Welcome → Grand Hall → Feast) — Connected Visual Timeline */}
      <section
        className="py-24 sm:py-32 bg-zamra-bg transition-colors"
        aria-labelledby="choreography-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
              Guest Flow
            </span>
            <h2
              id="choreography-heading"
              className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
            >
              Easy movement from arrival to dining
            </h2>
            <p className="text-sm sm:text-base text-zamra-muted">
              Simple, step-free access across the ground floor for elders,
              families, and delegates.
            </p>
          </div>

          {/* Connected Horizontal Visual Timeline */}
          <div className="relative">
            {/* Desktop Connecting Gold Hairline */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-5 left-[10%] right-[10%] h-px bg-zamra-border z-0"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 relative z-10">
              {CHOREOGRAPHY_STEPS.map((item) => (
                <article key={item.stage} className="group flex flex-col space-y-4">
                  {/* Timeline Step Pill Node */}
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-zamra-surface border-2 border-zamra-gold text-zamra-gold-deep inline-flex items-center justify-center shadow-sm">
                      <item.icon className="w-4 h-4" />
                    </span>
                    <span className="px-3 py-1 rounded-full bg-zamra-subtle border border-zamra-border text-xs font-semibold text-zamra-gold-deep">
                      {item.stage}
                    </span>
                  </div>

                  {/* Card */}
                  <div className="flex-1 rounded-2xl bg-zamra-surface border border-zamra-border overflow-hidden shadow-card group-hover:shadow-card-hover transition-shadow flex flex-col">
                    <div className="relative aspect-[4/3] bg-[#121212] overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        loading="eager"
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col space-y-2">
                      <h3 className="font-display text-2xl font-medium text-zamra-text leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zamra-muted leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7 & 8. Interactive Venue Concierge + Recommended Blueprint */}
      <SpaceFinderConcierge />

      {/* 9. Photography-Forward Gallery Preview Strip + Private Walkthrough CTA */}
      <section
        className="py-24 sm:py-32 bg-zamra-bg transition-colors"
        aria-labelledby="gallery-preview-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-20">
          {/* Gallery Preview Bento Strip */}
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
                    loading="eager"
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
              loading="eager"
              sizes="100vw"
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#121212]/95 via-[#121212]/80 to-[#121212]/45" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-zamra-gold-light">
                  Venue Tours &bull; North Kalamassery
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em]">
                  Visit Zamra in person before you book.
                </h2>
                <p className="text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
                  Walk through the Main Convention Hall, the step-free dining
                  area, Pillarless Exhibition Hall, and The Mini Hall at GS
                  Business Park.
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
                  className="w-[52px] h-[52px] rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white shadow-sm inline-flex items-center justify-center shrink-0 transition-all hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          <p className="text-xs text-zamra-muted text-center">
            *Capacities reflect standard configurations at Zamra International
            (up to 3,500 seated or 5,250 floating guests in the Main Hall; about
            800 dining guests per sitting). Final counts depend on your stage,
            stall, and seating layout.
          </p>
        </div>
      </section>
    </>
  );
}
