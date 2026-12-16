import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BedDouble,
  Building2,
  CalendarCheck,
  Car,
  Compass,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Zap
} from "lucide-react";
import { CelebrativeHero } from "@/components/home/CelebrativeHero";
import { OccasionTransformer } from "@/components/home/OccasionTransformer";
import { SpaceFinderConcierge } from "@/components/home/SpaceFinderConcierge";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const MARQUEE_ITEMS = [
  "Grand Weddings & Receptions",
  "Pillarless Air-Conditioned Halls",
  "Up to 3,500 Seated / 5,250 Floating",
  "Same-Level 800-Seat Banquet Dining",
  "Bridal & Guest Suites with Lockers",
  "Turnkey Event Management",
  "Multi-Stall B2B & Consumer Exhibitions",
  "500+ Vehicle Parking in Kalamassery, Kochi"
];

const JOURNEY_STEPS = [
  {
    time: "01 • The Arrival",
    title: "Beneath the Twilight Porte-Cochère",
    text: "Guests arrive inside GS Business Park in North Kalamassery onto a 500+ car forecourt, greeted under our wide covered canopy with welcome refreshments—rain or shine.",
    image: "/img/celebrations/twilight-porte-cochere.webp",
    alt: "Twilight champagne-tower welcome beneath Zamra International porte-cochère"
  },
  {
    time: "02 • Welcome Promenade",
    title: "Blossom Bars & Air-Conditioned Suites",
    text: "While families and VIP speakers prepare inside private air-conditioned suites with secure lockers, arriving guests mingle along our blossom-canopied welcome promenade.",
    image: "/img/celebrations/blossom-welcome-promenade.webp",
    alt: "Covered blossom-lined welcome drink promenade at Zamra International"
  },
  {
    time: "03 • The Grand Reveal",
    title: "Chandelier Stages & Confetti Moments",
    text: "Every seat enjoys an unbroken pillarless vista of custom chandelier arches, twin high-definition LED walls, and soaring ceilings built for confetti and drone shots.",
    image: "/img/celebrations/royal-gold-stage.webp",
    alt: "Royal chandelier wedding stage with illuminated golden steps and twin Zamra LED screens"
  },
  {
    time: "04 • The Feast",
    title: "Effortless Single-Level Banquet Hospitality",
    text: "Ceremony applause flows directly onto the 800-guest dining floor on the exact same level—no stairs, no bottlenecks, and chandelier-lit banquet pavilions with live buffet counters.",
    image: "/img/celebrations/draped-banquet-pavilion.webp",
    alt: "Chandelier-draped banquet reception pavilion and live buffet counter at Zamra International"
  }
];

export default function HomePage() {
  return (
    <>
      {/* 1. Flagship Celebrative Multi-Scene Hero + Live MongoDB Date Concierge */}
      <CelebrativeHero />

      {/* 2. Celebrative Gold Filigree Marquee Ribbon */}
      <div className="bg-zamra-noir border-y border-zamra-gold/25 py-3.5 overflow-hidden">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-6 px-4 text-xs uppercase tracking-[0.2em] text-zamra-gold-pale/85 font-medium whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="text-zamra-gold" aria-hidden="true">
                &#10022;
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Monumental Architectural Metrics Bar */}
      <section
        className="bg-zamra-ivory border-b border-zamra-sand py-14"
        aria-label="Zamra venue scale at a glance"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-zamra-sand">
            <div className="lg:px-6 first:lg:pl-0">
              <div className="font-display text-4xl sm:text-5xl font-bold text-zamra-ink">
                3,500
              </div>
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-zamra-gold-deep mt-1">
                Seated Auditorium
              </div>
              <p className="text-xs text-zamra-muted mt-1">
                Scaling up to 5,250 floating guests for grand receptions*
              </p>
            </div>

            <div className="lg:px-6">
              <div className="font-display text-4xl sm:text-5xl font-bold text-zamra-ink">
                ~800
              </div>
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-zamra-gold-deep mt-1">
                Same-Level Banquet
              </div>
              <p className="text-xs text-zamra-muted mt-1">
                Step-free dining per sitting with live buffet pergolas
              </p>
            </div>

            <div className="lg:px-6">
              <div className="font-display text-4xl sm:text-5xl font-bold text-zamra-ink">
                500+
              </div>
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-zamra-gold-deep mt-1">
                On-Site Car Parking
              </div>
              <p className="text-xs text-zamra-muted mt-1">
                Plus 250 two-wheelers, coach access &amp; valet support
              </p>
            </div>

            <div className="lg:px-6">
              <div className="font-display text-4xl sm:text-5xl font-bold text-zamra-ink">
                100% AC
              </div>
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-zamra-gold-deep mt-1">
                Climate &amp; Power Backup
              </div>
              <p className="text-xs text-zamra-muted mt-1">
                Heavy-duty automatic generators across every space
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Asymmetric Bento Showcase: Venue • Event Management • Rooms */}
      <section
        className="py-24 sm:py-28 bg-zamra-ivory"
        aria-labelledby="three-worlds-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-zamra-gold-deep">
                <span className="w-7 h-[1.5px] bg-zamra-gold" />
                <span>One Destination, Three Pillars</span>
              </span>
              <h2
                id="three-worlds-heading"
                className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] text-zamra-ink"
              >
                The venue, the suites, and the producers who orchestrate it all.
              </h2>
            </div>
            <p className="text-zamra-muted text-sm sm:text-base max-w-md leading-relaxed">
              Reserve our halls for your own creative team, invite Zamra’s
              in-house planners to design and run your occasion, or bring venue,
              rooms, and production together seamlessly.
            </p>
          </div>

          {/* Editorial Asymmetric Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Large Primary Bento: 01 The Venue */}
            <article className="lg:col-span-7 group relative rounded-3xl overflow-hidden bg-zamra-obsidian text-zamra-ivory min-h-[460px] flex flex-col justify-end p-7 sm:p-10 shadow-luxe border border-zamra-gold/25">
              <Image
                src="/img/celebrations/chandelier-aisle-arch.webp"
                alt="Zamra International Main Convention Hall ceremonial aisle and crystal floral archway"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zamra-obsidian via-zamra-obsidian/65 to-transparent" />

              <div className="relative z-10 space-y-3 max-w-xl">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zamra-obsidian/80 border border-zamra-gold/45 text-[11px] font-bold uppercase tracking-widest text-zamra-gold">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>01 &bull; The Venue Precinct</span>
                </span>
                <h3 className="font-display text-3xl sm:text-4xl font-semibold">
                  Four Adaptable Spaces on One Effortless Level
                </h3>
                <p className="text-sm text-zamra-ivory/80 leading-relaxed">
                  Main Convention Hall, Pillarless Commercial Exhibition Floor,
                  800-Guest Banquet Dining Zone, and an intimate Mini Hall—backed
                  by central climate control and 500+ car parking.
                </p>
                <div className="pt-2">
                  <Link
                    href="/venue"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-zamra-gold hover:text-zamra-gold-light"
                  >
                    <span>Explore Halls &amp; Capacities</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Right Stack: 02 Event Management & 03 Rooms (2-col on Tablet, stacked on Desktop) */}
            <div className="lg:col-span-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
              {/* 02 Event Management */}
              <article className="group relative rounded-3xl overflow-hidden bg-zamra-noir text-zamra-ivory p-7 sm:p-8 flex-1 flex flex-col justify-between border border-zamra-gold/30 shadow-xl">
                <div className="absolute inset-0 opacity-30">
                  <Image
                    src="/img/webp/gallery-16.webp"
                    alt="Multi-stall trade exhibition produced at Zamra International"
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-zamra-obsidian/95 via-zamra-noir/85 to-zamra-walnut/80" />

                <div className="relative z-10 space-y-3">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zamra-gold/15 border border-zamra-gold/40 text-[11px] font-bold uppercase tracking-widest text-zamra-gold-light">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>02 &bull; Bespoke Event Management</span>
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold">
                    Hire the Space, Ask Us to Organise, or Both
                  </h3>
                  <p className="text-sm text-zamra-ivory/75 leading-relaxed">
                    From custom floral stages, twin LED walls, and wedding feasts
                    to B2B expo booth grids and corporate AV production.
                  </p>
                </div>

                <div className="relative z-10 pt-5">
                  <Link
                    href="/events"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-zamra-gold hover:text-zamra-gold-light"
                  >
                    <span>Explore Event Services</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>

              {/* 03 Bridal Suites & Guest Rooms */}
              <article className="group rounded-3xl bg-white p-7 sm:p-8 flex-1 flex flex-col justify-between border border-zamra-sand hover:border-zamra-gold transition-colors shadow-lg">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zamra-parchment border border-zamra-gold/35 text-[11px] font-bold uppercase tracking-widest text-zamra-gold-deep">
                    <BedDouble className="w-3.5 h-3.5" />
                    <span>03 &bull; Rooms &amp; Private Suites</span>
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-zamra-ink">
                    Bridal Suites, VIP Green Rooms &amp; Guest Stays
                  </h3>
                  <p className="text-sm text-zamra-muted leading-relaxed">
                    Air-conditioned dressing suites with secure ornament lockers
                    steps from the main stage, plus guest accommodation and a
                    dedicated Room Enquiry desk.
                  </p>
                </div>

                <div className="pt-5 flex items-center justify-between">
                  <Link
                    href="/rooms"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-zamra-gold-deep hover:text-zamra-ink"
                  >
                    <span>View Rooms &amp; Enquire</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/contact?service=rooms&occasion=room-stay&space=rooms#enquiry-form"
                    className="text-xs font-semibold underline text-zamra-ink hover:text-zamra-gold-deep"
                  >
                    Room Desk
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Mood & Occasion Transformer Theatre */}
      <OccasionTransformer />

      {/* 6. Anatomy of a Celebration at Zamra — 4-Chapter Editorial Journey */}
      <section
        className="py-24 sm:py-28 bg-zamra-ivory"
        aria-labelledby="journey-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-zamra-gold-deep">
              <Sparkles className="w-3.5 h-3.5 text-zamra-gold" />
              <span>The Guest Experience</span>
            </span>
            <h2
              id="journey-heading"
              className="font-display text-4xl sm:text-5xl font-semibold text-zamra-ink"
            >
              Crafted around how a great evening actually unfolds.
            </h2>
            <p className="text-zamra-muted text-sm sm:text-base">
              Great venues don’t just hold crowds—they remove friction at every
              threshold, from car door to dining table.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {JOURNEY_STEPS.map((step) => (
              <article
                key={step.time}
                className="group rounded-2xl bg-white border border-zamra-sand hover:border-zamra-gold overflow-hidden flex flex-col shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-zamra-obsidian">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-zamra-obsidian/85 border border-zamra-gold/40 text-[10px] font-bold uppercase tracking-widest text-zamra-gold">
                    {step.time}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-2xl font-semibold text-zamra-ink mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-zamra-muted leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Interactive Guest-Count & Space Recommender */}
      <SpaceFinderConcierge />

      {/* 8. Strategic Kalamassery Advantage & Grand Gold Invitation Finale */}
      <section
        className="py-24 bg-zamra-ivory"
        aria-labelledby="finale-cta-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          {/* Why Kalamassery Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Compass,
                title: "Central North Kalamassery",
                desc: "Plot No. F, GS Business Park near Govt. Medical College—minutes from NH 544 & Kalamassery Metro."
              },
              {
                icon: Car,
                title: "Campus-Scale Parking",
                desc: "Paved forecourt for 500+ cars & 250 two-wheelers with coach turning clearance and valet."
              },
              {
                icon: Zap,
                title: "Uninterrupted Redundancy",
                desc: "Heavy-duty automatic generator backup safeguarding chillers, stage audio, LED walls & expo stalls."
              },
              {
                icon: ShieldCheck,
                title: "Single-Level Accessibility",
                desc: "Covered porte-cochère drop-off leading step-free into both the main auditorium and 800-seat dining hall."
              }
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-zamra-sand p-6 space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-zamra-gold/15 border border-zamra-gold/35 text-zamra-gold-deep flex items-center justify-center">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-zamra-ink">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-zamra-muted leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Grand Gold Invitation Card */}
          <div className="relative rounded-3xl overflow-hidden bg-zamra-obsidian text-zamra-ivory p-8 sm:p-12 lg:p-16 border border-zamra-gold/45 shadow-luxe">
            <div className="absolute inset-0 opacity-25">
              <Image
                src="/img/webp/carousel-1.webp"
                alt=""
                fill
                loading="eager"
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-zamra-obsidian via-zamra-obsidian/90 to-zamra-obsidian/70" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-zamra-gold">
                  <Award className="w-4 h-4" />
                  <span>Walk the Precinct With Our Team</span>
                </span>
                <h2
                  id="finale-cta-heading"
                  className="font-display text-4xl sm:text-5xl font-semibold leading-tight"
                >
                  Ready to see your occasion take shape at Zamra?
                </h2>
                <p className="text-zamra-ivory/75 text-sm sm:text-base max-w-2xl">
                  Schedule a private walkthrough of the Main Hall, Exhibition
                  Floor, Mini Hall, and Suites in Kalamassery, or check your
                  preferred dates online right now.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 lg:items-end">
                <Link
                  href="/contact#enquiry-form"
                  className="w-full sm:w-auto lg:w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.12em] shadow-gold transition-all"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Check Availability &amp; Enquire</span>
                </Link>
                <Link
                  href="/contact?service=site-visit#enquiry-form"
                  className="w-full sm:w-auto lg:w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-zamra-gold/45 text-zamra-ivory text-xs font-semibold uppercase tracking-[0.12em] transition-all"
                >
                  <span>Schedule a Guided Site Visit</span>
                </Link>
                <a
                  href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto lg:w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#156038] hover:bg-[#1B7746] text-white text-xs font-bold uppercase tracking-[0.12em] transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <p className="text-xs text-zamra-muted">
            *Indicative capacities reflect verified public venue configurations
            for Zamra International (up to 3,500 seated / 5,250 floating; ~800
            dining per sitting). Final counts depend on stage, stall, and dining
            floorplans confirmed during booking.
          </p>
        </div>
      </section>
    </>
  );
}
