import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Building2,
  Car,
  MessageCircle,
  Sparkles,
  Utensils
} from "lucide-react";
import { CelebrativeHero } from "@/components/home/CelebrativeHero";
import { OccasionTransformer } from "@/components/home/OccasionTransformer";
import { SpaceFinderConcierge } from "@/components/home/SpaceFinderConcierge";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const CHOREOGRAPHY_STEPS = [
  {
    step: "01",
    stage: "Arrival",
    title: "Covered Porte-Cochère Drop-Off",
    text: "Guests glide into our paved 500+ car campus in GS Business Park, greeted beneath a wide rain-sheltered canopy with welcome refreshments.",
    image: "/img/celebrations/twilight-porte-cochere.webp",
    alt: "Twilight champagne-tower welcome beneath Zamra International porte-cochère"
  },
  {
    step: "02",
    stage: "Welcome",
    title: "Blossom Promenade & Private Suites",
    text: "While families and speakers prepare in air-conditioned suites with built-in lockers, guests mingle along our blossom-canopied welcome bar.",
    image: "/img/celebrations/blossom-welcome-promenade.webp",
    alt: "Covered blossom-lined welcome drink promenade at Zamra International"
  },
  {
    step: "03",
    stage: "Grand Hall",
    title: "Unbroken Pillarless Sightlines",
    text: "Every guest—from front-row leather VIP lounges to the 3,500th seat—enjoys an unobstructed vista of bespoke stages and twin LED walls.",
    image: "/img/celebrations/royal-gold-stage.webp",
    alt: "Royal chandelier wedding stage with illuminated golden steps and twin Zamra LED screens"
  },
  {
    step: "04",
    stage: "Feast",
    title: "Zero-Step 800-Seat Banquet Flow",
    text: "Ceremony applause flows straight onto the air-conditioned dining floor on the exact same level—no stairs for elders, effortless hospitality.",
    image: "/img/celebrations/draped-banquet-pavilion.webp",
    alt: "Chandelier-draped banquet reception pavilion and live buffet counter at Zamra International"
  }
];

const GALLERY_PREVIEW = [
  {
    src: "/img/celebrations/royal-gold-stage.webp",
    tag: "Weddings",
    title: "Royal Chandelier Mandap",
    span: "md:col-span-2 md:row-span-2 aspect-[16/11] md:aspect-auto md:min-h-[420px]"
  },
  {
    src: "/img/celebrations/wedding-confetti-moment.webp",
    tag: "Celebrations",
    title: "Confetti & Floral Canopy",
    span: "aspect-[4/3]"
  },
  {
    src: "/img/webp/gallery-16.webp",
    tag: "Exhibitions",
    title: "Multi-Stall Trade Expo Arena",
    span: "aspect-[4/3]"
  },
  {
    src: "/img/celebrations/mini-hall-boutique-stage.webp",
    tag: "The Mini Hall",
    title: "Boutique Pre-Wedding Stage",
    span: "aspect-[4/3]"
  },
  {
    src: "/img/webp/gallery-08.webp",
    tag: "Conventions",
    title: "Full-Capacity Plenary Summit",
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
                Scale &amp; Infrastructure
              </span>
              <h2
                id="capacity-bento-heading"
                className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
              >
                Monumental capacity, thoughtfully proportioned.
              </h2>
            </div>
            <Link
              href="/venue"
              className="inline-flex items-center gap-2 text-sm font-semibold text-zamra-gold-deep hover:underline shrink-0"
            >
              <span>Inspect full floorplans &amp; specs</span>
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
                <div className="font-display text-5xl sm:text-6xl font-semibold tracking-[-0.03em] text-white">
                  3,500{" "}
                  <span className="text-xl sm:text-2xl font-normal italic text-zamra-gold-light">
                    seated
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed">
                  Scales up to <strong>5,250 floating guests*</strong> with
                  unobstructed sightlines, twin high-definition LED walls, and
                  central climate control.
                </p>
              </div>
            </article>

            {/* Bento 2 (5 Cols): Same-Level Banquet ~800 */}
            <article className="lg:col-span-5 rounded-2xl bg-zamra-surface border border-zamra-border p-7 sm:p-8 shadow-card hover:shadow-card-hover transition-shadow flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zamra-subtle text-xs font-semibold text-zamra-gold-deep">
                    <Utensils className="w-3.5 h-3.5" />
                    <span>Same-Level Banquet</span>
                  </span>
                  <span className="text-xs font-medium text-zamra-muted">
                    Zero Stairs
                  </span>
                </div>
                <div className="font-display text-5xl font-semibold tracking-[-0.03em] text-zamra-text pt-1">
                  ~800{" "}
                  <span className="text-xl font-normal italic text-zamra-muted">
                    / sitting
                  </span>
                </div>
                <p className="text-sm text-zamra-muted leading-relaxed">
                  Step-free dining on the exact same floor as the main hall—with
                  live timber-pergola buffets or traditional sadhya layouts.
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
                    <span>Arrival &amp; Forecourt</span>
                  </span>
                  <span className="text-xs font-medium text-zamra-muted">
                    GS Business Park
                  </span>
                </div>
                <div className="font-display text-5xl font-semibold tracking-[-0.03em] text-zamra-text pt-1">
                  500+{" "}
                  <span className="text-xl font-normal italic text-zamra-muted">
                    cars
                  </span>
                </div>
                <p className="text-sm text-zamra-muted leading-relaxed">
                  Paved campus parking plus 250 two-wheelers, coach turning
                  bays, valet supervision, and covered canopy drop-off.
                </p>
              </div>

              <div className="relative aspect-[16/8] rounded-xl overflow-hidden bg-[#121212]">
                <Image
                  src="/img/celebrations/twilight-porte-cochere.webp"
                  alt="Covered porte-cochère arrival at Zamra International"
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
                    <span>Hosting Flexibility</span>
                  </span>
                  <span className="text-xs text-white/55">
                    Tailored to how you plan
                  </span>
                </div>

                <div className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-white">
                  3 Modes{" "}
                  <span className="text-xl sm:text-2xl font-normal italic text-zamra-gold-light">
                    of engagement
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] text-white/75 max-w-xl leading-relaxed">
                  Bring your own decorator and caterer, ask Zamra’s in-house
                  event producers to design and run your entire occasion, or
                  unite venue, suites, and production under one desk.
                </p>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { num: "01", title: "Venue Hire Only" },
                    { num: "02", title: "Venue + Event Mgmt" },
                    { num: "03", title: "Event Production Desk" }
                  ].map((m) => (
                    <div
                      key={m.num}
                      className="rounded-xl bg-white/[0.05] border border-white/10 px-4 py-3"
                    >
                      <span className="text-[11px] font-mono text-zamra-gold-light">
                        {m.num}
                      </span>
                      <div className="text-xs sm:text-[13px] font-semibold text-white mt-0.5">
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
                    <span>Compare Hosting Modes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/contact?service=site-visit#enquiry-form"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/20 hover:border-zamra-gold text-white text-xs font-medium transition-colors"
                  >
                    <span>Book Private Tour</span>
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
                  The Zamra Difference
                </span>
                <h2
                  id="zamra-difference-heading"
                  className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
                >
                  The venue, the suites, and the producers—
                  <span className="italic text-zamra-gold-deep">
                    all on one calm campus.
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-zamra-muted leading-relaxed">
                  No splitting guests across stairs, distant hotels, or
                  disconnected vendors across Kochi traffic.
                </p>
              </div>

              <div className="space-y-3.5">
                {[
                  {
                    icon: Building2,
                    title: "Four Spaces on One Ground Level",
                    desc: "Main Hall, Pillarless Expo Arena, 800-Seat Banquet Zone, and The Mini Hall—backed by 100% DG power redundancy.",
                    href: "/venue",
                    cta: "Explore Venue"
                  },
                  {
                    icon: BedDouble,
                    title: "Bridal Suites & Green Rooms With Lockers",
                    desc: "Air-conditioned dressing suites steps from the main stage wing with built-in ornament lockers, plus guest stays.",
                    href: "/rooms",
                    cta: "View Suites"
                  },
                  {
                    icon: Sparkles,
                    title: "In-House Event Management Optional",
                    desc: "Bring your own creative team or let Zamra orchestrate bespoke stages, twin LED walls, feasts, and expo booths.",
                    href: "/events",
                    cta: "Event Services"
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
              Guest Choreography
            </span>
            <h2
              id="choreography-heading"
              className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
            >
              Designed around how a great evening unfolds.
            </h2>
            <p className="text-sm sm:text-base text-zamra-muted">
              Friction removed at every threshold—from covered arrival to
              same-level banquet hospitality.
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
                <article key={item.step} className="group flex flex-col space-y-4">
                  {/* Timeline Step Pill Node */}
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-zamra-surface border-2 border-zamra-gold text-zamra-text font-mono text-xs font-bold inline-flex items-center justify-center shadow-sm">
                      {item.step}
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
                  Real Moments at Zamra
                </span>
                <h2
                  id="gallery-preview-heading"
                  className="font-display text-4xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
                >
                  A canvas dressed for every milestone.
                </h2>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-zamra-text text-xs sm:text-sm font-semibold shadow-card transition-all shrink-0"
              >
                <span>Explore All 30 Event Photos</span>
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
                  Private Campus Walkthrough &bull; North Kalamassery
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em]">
                  Experience the scale of Zamra in person.
                </h2>
                <p className="text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
                  Walk the pillarless Main Hall, step onto the same-level
                  banquet floor, and inspect The Mini Hall and private suites
                  with our venue director in GS Business Park.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:justify-end">
                <Link
                  href="/contact?service=site-visit#enquiry-form"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
                >
                  <span>Book Private Tour</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-full bg-[#156038] hover:bg-[#1B7746] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </div>
          </div>

          <p className="text-xs text-zamra-muted text-center">
            *Indicative capacities reflect verified configurations for Zamra
            International (up to 3,500 seated / 5,250 floating; ~800 dining per
            sitting). Final counts adapt to your custom stage, stall, and dining
            floorplan.
          </p>
        </div>
      </section>
    </>
  );
}
