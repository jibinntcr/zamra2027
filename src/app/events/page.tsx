import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ENGAGEMENT_MODES } from "@/data/zamra-data";

export const metadata: Metadata = {
  title: "Events, Decoration & Event Management | Weddings, Conferences & Exhibitions",
  description:
    "Host weddings, receptions, family celebrations, conferences, and exhibitions at Zamra International in North Kalamassery, Kochi. Enquire about venue hire, event decoration, and event management."
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Events"
        eyebrow="Venue Hire, Decoration & Event Management"
        title="Hire the venue, or add event decoration and coordination."
        subtitle="Host weddings, family celebrations, conferences, and exhibitions in North Kalamassery. Work with your own event team, or ask Zamra to help with stage decoration, planning, and on-the-day coordination."
        image="/img/celebrations/golden-lattice-chandeliers.webp"
        actions={
          <>
            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
            >
              <span>Book a Venue Tour</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="#engagement-modes"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full border border-white/25 hover:border-zamra-gold text-white text-sm font-medium transition-colors"
            >
              <span>View Services &amp; Options</span>
            </a>
          </>
        }
      />

      {/* 1. Three Flexible Ways to Work With Zamra */}
      <section
        id="engagement-modes"
        className="py-24 bg-zamra-subtle border-b border-zamra-border transition-colors"
        aria-labelledby="modes-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
              Services at Zamra
            </span>
            <h2
              id="modes-heading"
              className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-zamra-text"
            >
              Venue hire, event decoration, and event management
            </h2>
            <p className="text-zamra-muted text-sm sm:text-base">
              Hire the space on its own and bring your own suppliers, or ask
              Zamra’s team to help with stage decoration, planning, and
              on-the-day coordination.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ENGAGEMENT_MODES.map((mode) => (
              <article
                key={mode.key}
                className={`rounded-2xl p-8 flex flex-col justify-between border shadow-card ${
                  mode.featured
                    ? "bg-[#141413] text-white border-zamra-gold/40 shadow-card-hover"
                    : "bg-zamra-surface text-zamra-text border-zamra-border"
                }`}
              >
                <div className="space-y-4">
                  <div
                    className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                      mode.featured ? "text-zamra-gold-light" : "text-zamra-gold-deep"
                    }`}
                  >
                    Option {mode.step} &bull; {mode.label}
                  </div>
                  <h3 className="font-display text-3xl font-medium">
                    {mode.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      mode.featured ? "text-white/75" : "text-zamra-muted"
                    }`}
                  >
                    {mode.summary}
                  </p>

                  <ul className="space-y-2.5 pt-3 border-t border-current/10 text-sm">
                    {mode.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className={`w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0 mt-0.5 ${
                            mode.featured
                              ? "bg-zamra-gold/20 text-zamra-gold-light"
                              : "bg-zamra-gold/15 text-zamra-gold-deep"
                          }`}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <Link
                    href={`/contact?service=${mode.key}#enquiry-form`}
                    className={`w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 rounded-full text-sm font-semibold transition-all ${
                      mode.featured
                        ? "bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] shadow-gold"
                        : "bg-[#121212] hover:bg-[#242321] text-white"
                    }`}
                  >
                    <span>{mode.cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="text-xs text-zamra-muted mt-8">
            *Service Note: Exact decoration, AV, catering, or supplier
            inclusions—and whether decoration or event management can be booked
            for events held outside Zamra—are confirmed directly with our team.
          </p>
        </div>
      </section>

      {/* 2. Weddings, Receptions & Private Celebrations */}
      <section
        className="py-24 sm:py-32 bg-zamra-bg transition-colors"
        aria-labelledby="warm-celebrations-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-20">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
              Celebrations at Zamra
            </span>
            <h2
              id="warm-celebrations-heading"
              className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-zamra-text"
            >
              Weddings, Receptions &amp; Private Celebrations
            </h2>
            <p className="text-zamra-muted text-base leading-relaxed">
              Spacious, air-conditioned halls where large wedding gatherings
              feel comfortable, and elders and families move step-free from the
              ceremony to dining.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 relative aspect-[3/2] rounded-2xl overflow-hidden shadow-card bg-[#121212]">
              <Image
                src="/img/celebrations/royal-gold-stage.webp"
                alt="Wedding stage with twin LED screens at Zamra International"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zamra-gold-deep">
                01 &bull; Weddings &amp; Receptions
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-zamra-text">
                Spacious ceremony seating with step-free dining next door.
              </h3>
              <p className="text-sm sm:text-[15px] text-zamra-muted leading-relaxed">
                Zamra hosts weddings and receptions across traditions, with a
                wide main stage, twin LED screens, and step-free dining for
                about 800 guests per sitting. Air-conditioned bridal suites with
                lockers sit close to the stage, and our team can assist with
                stage decoration and on-the-day coordination.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/contact?service=site-visit&occasion=wedding#enquiry-form"
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
                >
                  <span>Book a Venue Tour</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/rooms"
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full border border-zamra-border hover:border-zamra-gold text-zamra-text text-sm font-medium transition-colors"
                >
                  <span>View Rooms &amp; Suites</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 lg:order-2 relative aspect-[3/2] rounded-2xl overflow-hidden shadow-card bg-[#121212]">
              <Image
                src="/img/celebrations/wedding-confetti-moment.webp"
                alt="Family celebration on stage at Zamra International"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 lg:order-1 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zamra-gold-deep">
                02 &bull; Family Celebrations &amp; Pre-Wedding Events
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-zamra-text">
                Engagements, pre-wedding evenings, birthdays, and family gatherings.
              </h3>
              <p className="text-sm sm:text-[15px] text-zamra-muted leading-relaxed">
                Host smaller family occasions in The Mini Hall or configure our
                banquet spaces for engagements, pre-wedding functions,
                anniversaries, and cultural evenings—with on-site parking and
                optional stage decoration and event management from Zamra.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact?service=venue-and-events&occasion=celebration#enquiry-form"
                  className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-[#121212] hover:bg-[#242321] text-white text-sm font-semibold transition-colors"
                >
                  <span>Enquire About Availability</span>
                  <ArrowUpRight className="w-4 h-4 text-zamra-gold-light" />
                </Link>
              </div>
            </div>
          </div>

          {/* 4-Photo Celebration Signature Craft Bento */}
          <div className="pt-6 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
                  Stage &amp; Venue Setups
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-zamra-text mt-1">
                  Real celebration setups hosted at Zamra
                </h3>
              </div>
              <Link
                href="/gallery?occasion=weddings"
                className="inline-flex items-center gap-2 text-sm font-semibold text-zamra-gold-deep hover:underline"
              >
                <span>View Celebration Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  src: "/img/celebrations/golden-lattice-chandeliers.webp",
                  label: "Golden Jaali & Chandeliers",
                  sub: "Main Convention Stage",
                  pos: "center center"
                },
                {
                  src: "/img/celebrations/floral-arch-stage.webp",
                  label: "Illuminated Floral Aisle Arch",
                  sub: "Main Auditorium Vista",
                  pos: "center center"
                },
                {
                  src: "/img/celebrations/chandelier-gala-banquet.webp",
                  label: "Crystal Chiavari Gala Dining",
                  sub: "Draped Reception Pavilion",
                  pos: "center 60%"
                },
                {
                  src: "/img/celebrations/mini-hall-boutique-stage.webp",
                  label: "Boutique Pre-Wedding Stage",
                  sub: "The Mini Hall",
                  pos: "center center"
                }
              ].map((shot) => (
                <div
                  key={shot.src}
                  className="rounded-2xl bg-zamra-surface border border-zamra-border overflow-hidden shadow-card"
                >
                  <div className="relative aspect-[4/3] bg-[#121212]">
                    <Image
                      src={shot.src}
                      alt={`${shot.label} at Zamra International`}
                      fill
                      loading="eager"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      style={{ objectPosition: shot.pos }}
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-[11px] font-medium text-zamra-gold-deep">
                      {shot.sub}
                    </div>
                    <div className="font-display text-lg font-medium text-zamra-text">
                      {shot.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Corporate Events, Conferences & Exhibitions */}
      <section
        className="py-24 sm:py-32 bg-[#14181F] text-white border-t border-white/10"
        aria-labelledby="composed-corporate-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-light">
                Business, Academic &amp; Trade Events
              </span>
              <h2
                id="composed-corporate-heading"
                className="font-display text-4xl sm:text-5xl font-medium"
              >
                Corporate Events, Conferences &amp; Exhibitions
              </h2>
              <p className="text-white/75 text-base leading-relaxed">
                Pillarless halls, backup power, clear acoustics, and easy access
                from Kalamassery Metro, NH 544, and Cochin International
                Airport.
              </p>
            </div>
            <Link
              href="/contact?service=venue-and-events&occasion=conference#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold shrink-0"
            >
              <span>Enquire About Availability</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {[
              {
                num: "03 • Corporate Events",
                title: "Product Launches, Meetings & Award Evenings",
                desc: "Combine main-stage presentations and twin LED screens with banquet dining, foyer displays, and on-site VIP green rooms.",
                image: "/img/webp/gallery-04.webp",
                alt: "VIP front-row seating and convention hall setup at Zamra",
                href: "/contact?service=venue-and-events&occasion=corporate#enquiry-form"
              },
              {
                num: "04 • Conferences & Conventions",
                title: "Medical, Academic & Industry Conferences",
                desc: "Near Government Medical College, CUSAT, and NUALS, offering seated capacity up to 3,500, front-row VIP lounges, and Mini Hall breakout sessions.",
                image: "/img/webp/gallery-09.webp",
                alt: "Speaker addressing audience from Zamra main stage podium",
                href: "/contact?service=venue-only&occasion=conference#enquiry-form"
              },
              {
                num: "05 • Exhibitions & Trade Fairs",
                title: "Multi-Day B2B & Public Exhibitions",
                desc: "Open pillarless exhibition floor with space for custom stalls, overhead lighting, visitor registration, ground-level loading, and backup power.",
                image: "/img/webp/gallery-12.webp",
                alt: "Trade exhibition stall inside Zamra",
                href: "/contact?service=venue-and-events&occasion=exhibition#enquiry-form"
              }
            ].map((card) => (
              <article
                key={card.num}
                className="rounded-2xl bg-white/[0.04] border border-white/10 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[3/2] bg-[#121212]">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <div className="text-xs font-semibold text-zamra-gold-light">
                      {card.num}
                    </div>
                    <h3 className="font-display text-2xl font-medium text-white">
                      {card.title}
                    </h3>
                    <p className="text-sm text-white/70 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zamra-gold-light hover:underline"
                  >
                    <span>Enquire About Availability</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
