import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { CelebrativeHero } from "@/components/home/CelebrativeHero";
import { OccasionTransformer } from "@/components/home/OccasionTransformer";
import { SpaceFinderConcierge } from "@/components/home/SpaceFinderConcierge";
import { ZAMRA_BRAND } from "@/data/zamra-data";

const JOURNEY_CHAPTERS = [
  {
    num: "01",
    phase: "The Arrival",
    title: "Covered Twilight Porte-Cochère",
    text: "Cars and coaches glide onto our paved 500+ vehicle campus inside GS Business Park, dropping guests under a rain-sheltered canopy with welcome refreshments.",
    image: "/img/celebrations/twilight-porte-cochere.webp",
    alt: "Twilight champagne-tower welcome beneath Zamra International porte-cochère"
  },
  {
    num: "02",
    phase: "The Welcome",
    title: "Blossom Promenade & Private Suites",
    text: "While brides, grooms, and keynote speakers prepare inside air-conditioned suites with secure lockers, guests mingle along our blossom-lined welcome bar.",
    image: "/img/celebrations/blossom-welcome-promenade.webp",
    alt: "Covered blossom-lined welcome drink promenade at Zamra International"
  },
  {
    num: "03",
    phase: "The Grand Hall",
    title: "Unbroken Pillarless Sightlines",
    text: "Every guest—from front-row leather VIP lounges to the 3,500th seat—enjoys an unobstructed view of bespoke chandelier stages and twin high-definition LED walls.",
    image: "/img/celebrations/royal-gold-stage.webp",
    alt: "Royal chandelier wedding stage with illuminated golden steps and twin Zamra LED screens"
  },
  {
    num: "04",
    phase: "The Feast",
    title: "Zero-Step 800-Seat Banquet Flow",
    text: "Applause transitions straight onto the air-conditioned dining floor on the exact same ground level—no stairs for elders, no elevator queues, effortless hospitality.",
    image: "/img/celebrations/draped-banquet-pavilion.webp",
    alt: "Chandelier-draped banquet reception pavilion and live buffet counter at Zamra International"
  }
];

export default function HomePage() {
  return (
    <>
      {/* 1. Cinema-Grade Full-Bleed Editorial Hero (No Hotel Form Clutter) */}
      <CelebrativeHero />

      {/* 2. Architectural Hairline Proof Strip */}
      <section
        className="bg-zamra-ivory border-b border-zamra-sand"
        aria-label="Zamra architectural specifications at a glance"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zamra-sand">
            {[
              {
                idx: "01 / AUDITORIUM",
                figure: "3,500",
                note: "Seated guests (up to 5,250 floating*)"
              },
              {
                idx: "02 / BANQUET LEVEL",
                figure: "~800",
                note: "Same-level step-free dining per sitting"
              },
              {
                idx: "03 / FORECOURT",
                figure: "500+",
                note: "On-site car, bike & coach parking"
              },
              {
                idx: "04 / FLEXIBILITY",
                figure: "3 Modes",
                note: "Venue hire, event management, or both"
              }
            ].map((item, i) => (
              <div
                key={item.idx}
                className={`py-9 sm:py-11 ${
                  i === 0
                    ? "pr-4 sm:pr-8"
                    : "px-4 sm:px-8"
                }`}
              >
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep">
                  {item.idx}
                </div>
                <div className="font-display text-4xl sm:text-5xl font-semibold text-zamra-ink mt-2 leading-none">
                  {item.figure}
                </div>
                <p className="text-xs sm:text-[13px] text-zamra-muted mt-2">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The Core Idea of Zamra: Venue + Event Management + Suites Unified */}
      <section
        className="py-24 sm:py-32 bg-zamra-ivory"
        aria-labelledby="unified-pillars-heading"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 border-b border-zamra-sand">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-zamra-gold-deep">
                <span className="w-7 h-px bg-zamra-gold-deep" />
                <span>The Zamra Difference</span>
              </div>
              <h2
                id="unified-pillars-heading"
                className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-medium leading-[1.05] tracking-[-0.015em] text-zamra-ink"
              >
                One destination uniting{" "}
                <span className="italic text-zamra-gold-deep">
                  the space, the suites, and the producers.
                </span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-zamra-muted leading-relaxed">
              Instead of piecing together a hall, separate wedding or expo
              contractors, and distant dressing rooms across Kochi traffic,
              Zamra brings all three together on one calm campus in North
              Kalamassery.
            </p>
          </div>

          {/* 2026 Editorial Architectural Triptych */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-14">
            {/* Pillar 01: The Venue (7 Cols) */}
            <article className="lg:col-span-7 group flex flex-col justify-between space-y-6">
              <Link
                href="/venue"
                className="block relative aspect-[16/10] rounded-[6px] overflow-hidden bg-zamra-obsidian border border-zamra-sand"
              >
                <Image
                  src="/img/celebrations/chandelier-aisle-arch.webp"
                  alt="Zamra International Main Convention Hall ceremonial aisle and crystal floral archway"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A09]/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-zamra-ivory/90">
                  <span className="uppercase tracking-[0.18em] font-semibold text-[10px] text-zamra-gold">
                    Main Hall &bull; Exhibition Floor &bull; Banquet &bull; Mini Hall
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] font-semibold">
                    Explore <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>

              <div className="space-y-3 max-w-2xl">
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep">
                  01 / The Venue Precinct
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-medium text-zamra-ink">
                  Four adaptable air-conditioned spaces on one ground level.
                </h3>
                <p className="text-sm sm:text-[15px] text-zamra-muted leading-relaxed">
                  From a 3,500-seat pillarless auditorium and multi-stall
                  commercial exhibition arena to an 800-guest dining hall and
                  wave-baffled Mini Hall—engineered with 100% generator
                  redundancy.
                </p>
                <div className="pt-1">
                  <Link
                    href="/venue"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-zamra-ink hover:text-zamra-gold-deep transition-colors"
                  >
                    <span>View Capacities &amp; Floorplans</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Right 5 Cols: Pillar 02 Event Management + Pillar 03 Suites */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-10 lg:pl-8 lg:border-l lg:border-zamra-sand">
              {/* Pillar 02 */}
              <article className="group space-y-4">
                <Link
                  href="/events"
                  className="block relative aspect-[16/9] rounded-[6px] overflow-hidden bg-zamra-obsidian border border-zamra-sand"
                >
                  <Image
                    src="/img/celebrations/golden-lattice-chandeliers.webp"
                    alt="Bespoke golden lattice chandelier stage produced at Zamra International"
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep">
                    02 / Turnkey Event Management
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-zamra-ink">
                    Hire the space, ask Zamra to organise, or unite both.
                  </h3>
                  <p className="text-sm text-zamra-muted leading-relaxed">
                    Bring your preferred decorator and caterer, or let Zamra’s
                    in-house producers orchestrate stage architecture, florals,
                    sound, twin LED walls, feasts, and expo pavilions.
                  </p>
                  <Link
                    href="/events"
                    className="inline-flex items-center gap-2 pt-1 text-xs font-bold uppercase tracking-[0.16em] text-zamra-ink hover:text-zamra-gold-deep transition-colors"
                  >
                    <span>Explore 3 Hosting Options</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>

              <div className="h-px bg-zamra-sand" />

              {/* Pillar 03 */}
              <article className="space-y-3">
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep">
                  03 / Private Suites &amp; Guest Stays
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-zamra-ink">
                  Air-conditioned bridal suites, VIP green rooms &amp; stays.
                </h3>
                <p className="text-sm text-zamra-muted leading-relaxed">
                  Private dressing lounges with built-in ornament lockers steps
                  from the main stage wing—giving brides, elder family members,
                  and keynote dignitaries calm sanctuary inside the venue.
                </p>
                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <Link
                    href="/rooms"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-zamra-ink hover:text-zamra-gold-deep transition-colors"
                  >
                    <span>Explore Suites</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact?service=rooms&occasion=room-stay&space=rooms#enquiry-form"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-zamra-gold-deep hover:text-zamra-ink transition-colors"
                  >
                    <span>Separate Room Enquiry</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Editorial Lookbook: 4 Occasion Worlds */}
      <OccasionTransformer />

      {/* 5. Spatial Choreography: How an Occasion Unfolds at Zamra */}
      <section
        className="py-24 sm:py-32 bg-zamra-ivory"
        aria-labelledby="journey-heading"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-zamra-sand mb-14">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-zamra-gold-deep">
                <span className="w-7 h-px bg-zamra-gold-deep" />
                <span>Guest Choreography</span>
              </div>
              <h2
                id="journey-heading"
                className="font-display text-4xl sm:text-5xl font-medium leading-[1.06] text-zamra-ink"
              >
                Designed around how guests actually move.
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-zamra-ink hover:text-zamra-gold-deep shrink-0"
            >
              <span>Browse All 30 Venue Photographs</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {JOURNEY_CHAPTERS.map((step) => (
              <article key={step.num} className="group space-y-4">
                <div className="flex items-baseline justify-between border-b border-zamra-sand pb-2.5">
                  <span className="font-mono text-xs text-zamra-gold-deep font-semibold">
                    {step.num}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-zamra-muted">
                    {step.phase}
                  </span>
                </div>
                <div className="relative aspect-[4/3] rounded-[6px] overflow-hidden bg-zamra-obsidian border border-zamra-sand">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="space-y-2 pt-1">
                  <h3 className="font-display text-2xl font-medium text-zamra-ink leading-snug">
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

      {/* 6. Customer-First 3-Tap Interactive Venue Concierge */}
      <SpaceFinderConcierge />

      {/* 7. North Kalamassery Connectivity & Private Walkthrough Finale */}
      <section
        className="py-24 sm:py-32 bg-zamra-ivory"
        aria-labelledby="finale-cta-heading"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-16">
          {/* Strategic Kalamassery Corridor Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-16 border-b border-zamra-sand">
            {[
              {
                tag: "LOCATION",
                title: "GS Business Park, Kalamassery",
                desc: "Adjacent to Govt. Medical College, HMT Colony—minutes from CUSAT, NUALS & NH 544."
              },
              {
                tag: "TRANSIT",
                title: "Metro & Airport Approach",
                desc: "Direct northern corridor from Cochin International Airport (COK) and Kalamassery Metro."
              },
              {
                tag: "ACCESSIBILITY",
                title: "100% Single-Level Flow",
                desc: "Covered drop-off leading step-free into both the main auditorium and 800-seat dining hall."
              },
              {
                tag: "RELIABILITY",
                title: "Redundant Power & HVAC",
                desc: "Automatic heavy-duty generator sets backing chillers, concert audio, LED walls & expo booths."
              }
            ].map((item) => (
              <div key={item.tag} className="space-y-2">
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep">
                  {item.tag}
                </div>
                <h3 className="font-display text-2xl font-medium text-zamra-ink">
                  {item.title}
                </h3>
                <p className="text-sm text-zamra-muted leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Editorial Split Architectural Finale */}
          <div className="relative rounded-[6px] overflow-hidden bg-zamra-obsidian text-zamra-ivory border border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-between space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-zamra-gold">
                    <span className="w-7 h-px bg-zamra-gold" />
                    <span>Private Campus Walkthrough</span>
                  </div>
                  <h2
                    id="finale-cta-heading"
                    className="font-display text-4xl sm:text-5xl font-medium leading-[1.06]"
                  >
                    Walk the halls in person before you decide.
                  </h2>
                  <p className="text-zamra-ivory/70 text-sm sm:text-base max-w-xl leading-relaxed">
                    Seeing the unbroken span of the Main Hall, the zero-step
                    banquet transition, The Mini Hall, and private suites makes
                    every stage and seating decision effortless.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/contact?service=site-visit#enquiry-form"
                    className="inline-flex items-center gap-2 min-h-[50px] px-7 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.15em] transition-colors"
                  >
                    <span>Schedule a Site Visit</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/contact#enquiry-form"
                    className="inline-flex items-center gap-2 min-h-[50px] px-7 rounded-[4px] border border-white/25 hover:border-zamra-gold text-zamra-ivory text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
                  >
                    <span>Check Date Availability</span>
                  </Link>
                  <a
                    href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[50px] px-6 rounded-[4px] bg-[#156038] hover:bg-[#1B7746] text-white text-xs font-bold uppercase tracking-[0.15em] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full">
                <Image
                  src="/img/webp/carousel-1.webp"
                  alt="Zamra International illuminated evening architectural facade in Kalamassery"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-zamra-obsidian via-zamra-obsidian/20 to-transparent hidden lg:block" />
              </div>
            </div>
          </div>

          <p className="text-xs text-zamra-muted">
            *Indicative capacities reflect verified public configurations for
            Zamra International (up to 3,500 seated / 5,250 floating; ~800
            dining per sitting). Final counts adapt to your stage, stall, and
            banquet layout.
          </p>
        </div>
      </section>
    </>
  );
}
