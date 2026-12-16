import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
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
        breadcrumb="Events & Management"
        eyebrow="Celebrations, Conventions & Trade Shows"
        title="Book the venue, ask Zamra to organise your event, or bring both together."
        subtitle="Warm and luminous for weddings and family milestones; composed, technical, and punctual for corporate summits, conferences, and multi-stall exhibitions."
        image="/img/celebrations/golden-lattice-chandeliers.webp"
        actions={
          <>
            <Link
              href="/contact?service=venue-and-events#enquiry-form"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.12em] shadow-gold transition-all"
            >
              <span>Plan Your Event With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#engagement-modes"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-zamra-ivory/40 text-zamra-ivory text-xs font-semibold uppercase tracking-[0.12em] transition-all"
            >
              <span>Compare 3 Booking Options</span>
            </a>
          </>
        }
      />

      {/* 1. Three Flexible Ways to Work With Zamra */}
      <section
        id="engagement-modes"
        className="py-20 sm:py-24 bg-zamra-parchment border-b border-zamra-sand"
        aria-labelledby="modes-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-zamra-gold-deep">
              <Sparkles className="w-3.5 h-3.5 text-zamra-gold" />
              <span>Flexible Engagement Models</span>
            </span>
            <h2
              id="modes-heading"
              className="font-display text-4xl sm:text-5xl font-semibold text-zamra-ink"
            >
              Choose the space, the planning team, or both.
            </h2>
            <p className="text-zamra-muted text-sm sm:text-base">
              Whether you arrive with a full production agency or want Zamra to
              handle every floral stem, buffet counter, and spotlight, our desk
              adapts to you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {ENGAGEMENT_MODES.map((mode) => (
              <article
                key={mode.key}
                className={`rounded-3xl p-8 flex flex-col justify-between border transition-all ${
                  mode.featured
                    ? "bg-zamra-obsidian text-zamra-ivory border-zamra-gold shadow-luxe lg:-translate-y-2"
                    : "bg-white text-zamra-ink border-zamra-sand shadow-md"
                }`}
              >
                <div className="space-y-4">
                  <div
                    className={`text-xs font-bold uppercase tracking-[0.16em] ${
                      mode.featured ? "text-zamra-gold" : "text-zamra-gold-deep"
                    }`}
                  >
                    Option {mode.step} &bull; {mode.label}
                  </div>
                  <h3 className="font-display text-3xl font-semibold">
                    {mode.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed ${
                      mode.featured ? "text-zamra-ivory/75" : "text-zamra-muted"
                    }`}
                  >
                    {mode.summary}
                  </p>

                  <ul className="space-y-2.5 pt-2 text-sm">
                    {mode.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            mode.featured
                              ? "text-zamra-gold"
                              : "text-zamra-gold-deep"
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
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-xs font-bold uppercase tracking-[0.12em] transition-all ${
                      mode.featured
                        ? "bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian shadow-gold"
                        : "bg-zamra-obsidian hover:bg-zamra-walnut text-zamra-ivory"
                    }`}
                  >
                    <span>{mode.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. WARM CELEBRATION TREATMENT: Weddings, Receptions & Private Celebrations */}
      <section
        className="py-24 bg-zamra-ivory"
        aria-labelledby="warm-celebrations-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-20">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-zamra-gold-deep">
              Part I &bull; Warmth &amp; Grandeur
            </span>
            <h2
              id="warm-celebrations-heading"
              className="font-display text-4xl sm:text-5xl font-semibold text-zamra-ink"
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 relative aspect-[3/2] rounded-3xl overflow-hidden shadow-xl border border-zamra-gold/30">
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
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-zamra-gold-deep">
                01 &bull; Weddings &amp; Evening Receptions
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-zamra-ink">
                A stage worthy of the vows—and an effortless feast right beside it.
              </h3>
              <p className="text-sm sm:text-base text-zamra-muted leading-relaxed">
                Zamra hosts grand Muslim nikahs and receptions, Hindu vivahams
                with traditional sadhya rows, and Christian wedding banquets.
                Our wide stage accommodates extended family photo lines, floral
                mandaps or arches, live musicians, and twin LED walls, while
                air-conditioned bridal suites with lockers sit steps backstage.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/contact?service=venue-and-events&occasion=wedding#enquiry-form"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.12em]"
                >
                  <span>Enquire for a Wedding</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/rooms"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-zamra-ink text-zamra-ink hover:bg-zamra-obsidian hover:text-zamra-ivory text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
                >
                  <span>Explore Bridal Suites</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Private Celebrations */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 lg:order-2 relative aspect-[3/2] rounded-3xl overflow-hidden shadow-xl border border-zamra-gold/30">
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
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-zamra-gold-deep">
                02 &bull; Private Celebrations &amp; Milestones
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-zamra-ink">
                Engagements, pre-wedding evenings, anniversaries &amp; cultural galas.
              </h3>
              <p className="text-sm sm:text-base text-zamra-muted leading-relaxed">
                Between our dedicated Mini Hall and tailored banquet floor
                partitions, families celebrate betrothals, haldi and mehendi
                nights, milestone birthdays, and musical evenings with warm
                hospitality, custom buffet stations, and stress-free guest
                parking.
              </p>
              <div className="pt-2">
                  <Link
                    href="/contact?service=venue-and-events&occasion=celebration#enquiry-form"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-zamra-obsidian hover:bg-zamra-walnut text-zamra-gold text-xs font-bold uppercase tracking-[0.12em] transition-colors"
                  >
                    <span>Plan a Private Celebration</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

          {/* 4-Photo Celebration Signature Craft Showcase */}
          <div className="pt-4 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-zamra-gold-deep">
                  Signature Celebration Craft
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-zamra-ink mt-1">
                  Every space transformed around your family’s aesthetic.
                </h3>
              </div>
              <Link
                href="/gallery?occasion=weddings"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-zamra-gold-deep hover:text-zamra-ink"
              >
                <span>Explore Full Celebration Gallery</span>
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
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-zamra-obsidian border border-zamra-gold/30 shadow-md"
                >
                  <Image
                    src={shot.src}
                    alt={`${shot.label} at Zamra International`}
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    style={{ objectPosition: shot.pos }}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zamra-obsidian/90 via-zamra-obsidian/20 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-zamra-gold">
                      {shot.sub}
                    </div>
                    <div className="font-display text-lg font-semibold text-zamra-ivory leading-snug">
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
        className="py-24 bg-zamra-slate text-zamra-ivory border-t border-zamra-gold/25"
        aria-labelledby="composed-corporate-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-zamra-gold">
                Part II &bull; Composed Precision for Business &amp; Trade
              </span>
              <h2
                id="composed-corporate-heading"
                className="font-display text-4xl sm:text-5xl font-semibold"
              >
                Corporate Events, Conferences &amp; Exhibitions
              </h2>
              <p className="text-zamra-ivory/75 text-base leading-relaxed">
                Structured floorplates, dependable generator backup, clear
                acoustics, and swift transit connectivity for Kochi’s business,
                medical, academic, and trade-show calendars.
              </p>
            </div>
            <Link
              href="/contact?service=venue-and-events&occasion=conference#enquiry-form"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.12em] shrink-0"
            >
              <span>Request Corporate / Expo RFP</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {[
              {
                num: "03 • Corporate Events",
                title: "Product Launches, Dealers’ Meets & Award Nights",
                desc: "Pair high-impact stage reveals and dual LED projection walls with plated or round-table gala dining, foyer brand activations, and VIP green rooms.",
                image: "/img/webp/gallery-04.webp",
                alt: "VIP leather lounge armchairs and convention hall setup at Zamra",
                href: "/contact?service=venue-and-events&occasion=corporate#enquiry-form"
              },
              {
                num: "04 • Conferences & Conventions",
                title: "Medical, Academic & Institutional Summits",
                desc: "Adjacent to Govt. Medical College and minutes from CUSAT & NUALS, offering plenary seating up to 3,500, protocol VIP lounges, and Mini Hall breakouts.",
                image: "/img/webp/gallery-09.webp",
                alt: "Speaker addressing full plenary audience from Zamra main stage podium",
                href: "/contact?service=venue-only&occasion=conference#enquiry-form"
              },
              {
                num: "05 • Exhibitions & Trade Fairs",
                title: "Multi-Day B2B Expos & Consumer Showcases",
                desc: "Pillarless marble exhibition floor supporting custom-lit stalls, overhead track spotlighting, buyer registration counters, and heavy-duty backup power.",
                image: "/img/webp/gallery-12.webp",
                alt: "Custom LED-lit commercial trade exhibition pavilion inside Zamra",
                href: "/contact?service=venue-and-events&occasion=exhibition#enquiry-form"
              }
            ].map((card) => (
              <article
                key={card.num}
                className="rounded-3xl bg-white/[0.04] border border-zamra-gold/20 hover:border-zamra-gold/55 overflow-hidden flex flex-col transition-all"
              >
                <div className="relative aspect-[3/2] bg-zamra-obsidian">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-[0.14em] text-zamra-gold">
                      {card.num}
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="text-sm text-zamra-ivory/75 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-zamra-gold hover:text-zamra-gold-light"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="w-4 h-4" />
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
