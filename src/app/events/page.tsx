import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ENGAGEMENT_MODES } from "@/data/zamra-data";

export const metadata: Metadata = {
  title: "Events & Turnkey Event Management | Weddings, Summits & Expos",
  description:
    "Host weddings, receptions, private celebrations, corporate events, conferences, and trade exhibitions at Zamra International Kalamassery. Enquire for venue hire, Zamra event management, or both."
};

export default function EventsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Events & Production"
        eyebrow="Celebrations, Conventions & Trade Shows"
        title="Book the venue, ask Zamra to organise, or bring both together."
        subtitle="Warm and luminous for weddings and family milestones; composed, technical, and punctual for corporate summits, conferences, and multi-stall exhibitions."
        image="/img/celebrations/golden-lattice-chandeliers.webp"
        actions={
          <>
            <Link
              href="/contact?service=venue-and-events#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.15em] transition-colors"
            >
              <span>Plan Your Event</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="#engagement-modes"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-[4px] border border-white/25 hover:border-zamra-gold text-zamra-ivory text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
            >
              <span>Compare 3 Hosting Modes</span>
            </a>
          </>
        }
      />

      {/* 1. Three Flexible Ways to Work With Zamra */}
      <section
        id="engagement-modes"
        className="py-24 bg-zamra-parchment border-b border-zamra-sand"
        aria-labelledby="modes-heading"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-zamra-gold-deep">
              <span className="w-7 h-px bg-zamra-gold-deep" />
              <span>Three Engagement Models</span>
            </div>
            <h2
              id="modes-heading"
              className="font-display text-4xl sm:text-5xl font-medium text-zamra-ink"
            >
              Choose the space, the planning team, or both.
            </h2>
            <p className="text-zamra-muted text-sm sm:text-base">
              Whether you arrive with your own creative agency or want Zamra to
              orchestrate every floral stem, LED screen, and buffet counter, our
              team adapts to your way of working.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ENGAGEMENT_MODES.map((mode) => (
              <article
                key={mode.key}
                className={`rounded-[6px] p-8 flex flex-col justify-between border ${
                  mode.featured
                    ? "bg-zamra-obsidian text-zamra-ivory border-zamra-obsidian"
                    : "bg-white text-zamra-ink border-zamra-sand"
                }`}
              >
                <div className="space-y-4">
                  <div
                    className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
                      mode.featured ? "text-zamra-gold" : "text-zamra-gold-deep"
                    }`}
                  >
                    {mode.step} / {mode.label}
                  </div>
                  <h3 className="font-display text-3xl font-medium">
                    {mode.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      mode.featured ? "text-zamra-ivory/70" : "text-zamra-muted"
                    }`}
                  >
                    {mode.summary}
                  </p>

                  <ul className="space-y-2.5 pt-3 border-t border-current/10 text-sm">
                    {mode.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 mt-2 ${
                            mode.featured ? "bg-zamra-gold" : "bg-zamra-gold-deep"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <Link
                    href={`/contact?service=${mode.key}#enquiry-form`}
                    className={`w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-6 rounded-[4px] text-xs font-bold uppercase tracking-[0.15em] transition-colors ${
                      mode.featured
                        ? "bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian"
                        : "bg-zamra-obsidian hover:bg-zamra-walnut text-zamra-ivory"
                    }`}
                  >
                    <span>{mode.cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. WARM CELEBRATION TREATMENT: Weddings, Receptions & Private Celebrations */}
      <section
        className="py-24 sm:py-32 bg-zamra-ivory"
        aria-labelledby="warm-celebrations-heading"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-20">
          <div className="max-w-3xl space-y-3 pb-10 border-b border-zamra-sand">
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-zamra-gold-deep">
              <span className="w-7 h-px bg-zamra-gold-deep" />
              <span>Part I / Warmth &amp; Grandeur</span>
            </div>
            <h2
              id="warm-celebrations-heading"
              className="font-display text-4xl sm:text-5xl font-medium text-zamra-ink"
            >
              Weddings, Receptions &amp; Private Celebrations
            </h2>
            <p className="text-zamra-muted text-base leading-relaxed">
              Every family milestone at Zamra carries the warmth of arriving at
              a beautifully lit reception—where thousands of guests feel
              welcomed without crowding, and elders move step-free from vows to
              feast.
            </p>
          </div>

          {/* Weddings & Receptions */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 relative aspect-[3/2] rounded-[6px] overflow-hidden border border-zamra-sand bg-zamra-obsidian">
              <Image
                src="/img/celebrations/royal-gold-stage.webp"
                alt="Royal chandelier wedding stage with illuminated golden steps and twin Zamra LED walls"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep">
                01 / Weddings &amp; Evening Receptions
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-zamra-ink">
                A stage worthy of the vows—and an effortless feast right beside it.
              </h3>
              <p className="text-sm sm:text-[15px] text-zamra-muted leading-relaxed">
                Zamra hosts grand Muslim nikahs and receptions, Hindu vivahams
                with traditional sadhya rows, and Christian wedding banquets.
                Our wide stage accommodates extended family photo lines, floral
                mandaps or arches, live musicians, and twin LED walls, while
                air-conditioned bridal suites with lockers sit steps backstage.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/contact?service=venue-and-events&occasion=wedding#enquiry-form"
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.15em]"
                >
                  <span>Inquire for a Wedding</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/rooms"
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-[4px] border border-zamra-ink text-zamra-ink hover:bg-zamra-obsidian hover:text-zamra-ivory text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
                >
                  <span>Explore Bridal Suites</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Private Celebrations */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 lg:order-2 relative aspect-[3/2] rounded-[6px] overflow-hidden border border-zamra-sand bg-zamra-obsidian">
              <Image
                src="/img/celebrations/wedding-confetti-moment.webp"
                alt="Joyous family celebration beneath confetti shower and floral chandelier at Zamra"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-6 lg:order-1 space-y-5">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep">
                02 / Private Celebrations &amp; Milestones
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-zamra-ink">
                Engagements, pre-wedding evenings, anniversaries &amp; cultural galas.
              </h3>
              <p className="text-sm sm:text-[15px] text-zamra-muted leading-relaxed">
                Between our dedicated Mini Hall and tailored banquet floor
                partitions, families celebrate betrothals, haldi and mehendi
                nights, milestone birthdays, and musical evenings with warm
                hospitality, custom buffet stations, and stress-free guest
                parking.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact?service=venue-and-events&occasion=celebration#enquiry-form"
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-[4px] bg-zamra-obsidian hover:bg-zamra-walnut text-zamra-ivory text-xs font-bold uppercase tracking-[0.15em] transition-colors"
                >
                  <span>Plan a Private Celebration</span>
                  <ArrowUpRight className="w-4 h-4 text-zamra-gold" />
                </Link>
              </div>
            </div>
          </div>

          {/* 4-Photo Celebration Signature Craft Lookbook */}
          <div className="pt-8 border-t border-zamra-sand space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep">
                  Celebration Lookbook
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-zamra-ink mt-1">
                  Every space transformed around your family’s aesthetic.
                </h3>
              </div>
              <Link
                href="/gallery?occasion=weddings"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-zamra-ink hover:text-zamra-gold-deep"
              >
                <span>Open Full Celebration Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                <div key={shot.src} className="space-y-2.5">
                  <div className="relative aspect-[4/3] rounded-[6px] overflow-hidden bg-zamra-obsidian border border-zamra-sand">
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
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-zamra-gold-deep">
                      {shot.sub}
                    </div>
                    <div className="font-display text-xl font-medium text-zamra-ink">
                      {shot.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPOSED EXECUTIVE TREATMENT: Corporate Events, Conferences & Exhibitions */}
      <section
        className="py-24 sm:py-32 bg-zamra-slate text-zamra-ivory border-t border-white/10"
        aria-labelledby="composed-corporate-heading"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/10">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-zamra-gold">
                <span className="w-7 h-px bg-zamra-gold" />
                <span>Part II / Composed Precision for Business &amp; Trade</span>
              </div>
              <h2
                id="composed-corporate-heading"
                className="font-display text-4xl sm:text-5xl font-medium"
              >
                Corporate Events, Conferences &amp; Exhibitions
              </h2>
              <p className="text-zamra-ivory/70 text-base leading-relaxed">
                Structured floorplates, dependable generator backup, clear
                acoustics, and swift transit connectivity for Kochi’s business,
                medical, academic, and trade-show calendars.
              </p>
            </div>
            <Link
              href="/contact?service=venue-and-events&occasion=conference#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.15em] shrink-0"
            >
              <span>Request Corporate / Expo RFP</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                num: "03 / Corporate Events",
                title: "Product Launches, Dealers’ Meets & Award Nights",
                desc: "Pair high-impact stage reveals and dual LED projection walls with round-table gala dining, foyer brand activations, and VIP green rooms.",
                image: "/img/webp/gallery-04.webp",
                alt: "VIP leather lounge armchairs and convention hall setup at Zamra",
                href: "/contact?service=venue-and-events&occasion=corporate#enquiry-form"
              },
              {
                num: "04 / Conferences & Conventions",
                title: "Medical, Academic & Institutional Summits",
                desc: "Adjacent to Govt. Medical College and minutes from CUSAT & NUALS, offering plenary seating up to 3,500, protocol VIP lounges, and Mini Hall breakouts.",
                image: "/img/webp/gallery-09.webp",
                alt: "Speaker addressing full plenary audience from Zamra main stage podium",
                href: "/contact?service=venue-only&occasion=conference#enquiry-form"
              },
              {
                num: "05 / Exhibitions & Trade Fairs",
                title: "Multi-Day B2B Expos & Consumer Showcases",
                desc: "Pillarless marble exhibition floor supporting custom-lit stalls, overhead track spotlighting, buyer registration counters, and heavy-duty backup power.",
                image: "/img/webp/gallery-12.webp",
                alt: "Custom LED-lit commercial trade exhibition pavilion inside Zamra",
                href: "/contact?service=venue-and-events&occasion=exhibition#enquiry-form"
              }
            ].map((card) => (
              <article
                key={card.num}
                className="flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[3/2] rounded-[6px] overflow-hidden bg-zamra-obsidian border border-white/10">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-zamra-gold">
                      {card.num}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-white">
                      {card.title}
                    </h3>
                    <p className="text-sm text-zamra-ivory/70 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
                <Link
                  href={card.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-zamra-gold hover:text-zamra-gold-light pt-1"
                >
                  <span>Inquire Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
