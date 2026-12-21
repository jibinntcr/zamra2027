import { VenueStructuredData } from "@/components/VenueStructuredData";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { ZAMRA_BRAND } from "@/data/zamra-data";

export const metadata = pageMetadata(
  "/events",
  "Wedding Stage Décor & Event Management in Kochi | Zamra International",
  "Plan weddings, receptions, conferences, and trade exhibitions at Zamra International in Kalamassery, Kochi—with in-house stage decoration, event planning, and day-of coordination.",
  {
    url: "/img/og-stage-share.jpg",
    width: 1200,
    height: 630,
    alt: "Sculptural gold wave wedding stage and twin crystal chandeliers inside Zamra International in Kalamassery, Kochi"
  },
  [
    "wedding stage decoration Kochi",
    "event management convention centre Kochi",
    "wedding reception venue Kalamassery",
    "corporate conference venue Kochi",
    "trade fair and exhibition venue Ernakulam",
    "engagement and pre-wedding hall Kochi",
    "nikah and sadhya wedding hall Kerala"
  ]
);

const CORE_SERVICES = [
  {
    badge: "Stage & Space Styling",
    title: "Event Decoration",
    description:
      "Zamra’s team can style the stage and event space to suit your occasion, using your preferred theme and colours.",
    image: "/img/zamra-stages/champagne-mughlai-arches.webp",
    alt: "Champagne ivory Mughlai arches, crystal chandeliers, and floral stage styling inside Zamra International, Kochi",
    points: [
      "Stage styling and backdrop setups suited to weddings, receptions, and celebrations",
      "Theme and colour coordination for the Main Convention Hall and The Mini Hall",
      "Specific décor items and setup inclusions confirmed for your event brief*"
    ],
    href: "/contact?service=venue-and-events#enquiry-form"
  },
  {
    badge: "Planning & Coordination",
    title: "Event Management",
    description:
      "Zamra can help plan your event and coordinate the arrangements on the day.",
    image: "/img/webp/carousel-2.webp",
    alt: "Coordinated hall seating and ceremonial stage setup at Zamra International",
    points: [
      "Planning support from initial layout discussions through event day",
      "On-the-day schedule, hall readiness, and guest flow coordination",
      "Available for celebrations, conferences, and exhibitions hosted at Zamra*"
    ],
    href: "/contact?service=event-management#enquiry-form"
  }
] as const;

const EVENT_GALLERY_CARDS = [
  {
    src: "/img/zamra-stages/sage-gold-lantern-arches.webp",
    tag: "Weddings & Celebrations",
    title: "Weddings, Receptions & Family Events",
    href: "/gallery?occasion=weddings"
  },
  {
    src: "/img/webp/gallery-08.webp",
    tag: "Conferences & Corporate",
    title: "Conferences, Meetings & Launches",
    href: "/gallery?occasion=conferences"
  },
  {
    src: "/img/webp/gallery-13.webp",
    tag: "Exhibitions & Trade Fairs",
    title: "Pillarless B2B & Public Expos",
    href: "/gallery?occasion=exhibitions"
  }
] as const;

export default function EventsPage() {
  return (
    <>
      <VenueStructuredData
        breadcrumbs={[{ name: "Weddings, Décor & Events", path: "/events" }]}
      />
      {/* 1. Split Hero (Preserved) */}
      <PageHero
        breadcrumb="Events"
        eyebrow="Event Decoration, Event Management & Venue Hire"
        title="Decoration, coordination, and venue hire in one place."
        subtitle="Host weddings, family celebrations, conferences, and exhibitions in Kalamassery, Kochi—ask Zamra’s team for stage decoration and event management, or hire the venue on its own."
        image="/img/zamra-stages/sculptural-gold-wave-stage.webp"
        imageAlt="Sculptural gold and ivory wave wedding stage with twin crystal chandeliers inside Zamra’s convention hall"
        actions={
          <>
            <Link
              href="/contact#enquiry-form"
              className="zamra-enquire-btn inline-flex items-center gap-2 min-h-[48px] px-5 sm:px-7 rounded-full text-[#11100E] text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] whitespace-nowrap"
            >
              <span className="relative z-10">Enquire About Availability</span>
              <ArrowUpRight className="w-4 h-4 relative z-10 shrink-0" />
            </Link>
            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-5 sm:px-7 rounded-full border border-white/25 hover:border-zamra-gold text-white text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.15em] whitespace-nowrap transition-colors"
            >
              <span>Book a Venue Tour</span>
            </Link>
          </>
        }
      />

      {/* 2. Two Equal Service Panels: Event Decoration & Event Management */}
      <section
        id="engagement-modes"
        className="py-10 sm:py-24 lg:py-32 bg-zamra-bg transition-colors"
        aria-labelledby="event-services-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-2xl space-y-2 sm:space-y-3 mb-7 sm:mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
              In-House Event Services
            </span>
            <h2
              id="event-services-heading"
              className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
            >
              Event decoration and event management
            </h2>
            <p className="hidden md:block text-sm sm:text-base text-zamra-muted leading-relaxed">
              Ask Zamra for stage decoration, event management, or both
              alongside your venue booking in Kalamassery, Kochi.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-10 items-stretch">
            {CORE_SERVICES.map((service, idx) => {
              const shapeClass =
                idx === 0 ? "zamra-couture-leaf" : "zamra-couture-leaf-alt";
              return (
                <article
                  key={service.title}
                  className="group rounded-3xl bg-zamra-surface border border-zamra-border overflow-hidden shadow-card hover:shadow-card-hover transition-shadow flex flex-col justify-between p-3.5 sm:p-5"
                >
                  <div>
                    <div className="relative pr-2 pb-2">
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute top-2 left-2 right-0 bottom-0 ${shapeClass} border border-[#C9A227]/40 group-hover:border-[#C9A227] transition-colors`}
                      />
                      <div
                        className={`relative aspect-[16/10.2] ${shapeClass} bg-[#11100E] overflow-hidden`}
                      >
                        <Image
                          src={service.image}
                          alt={service.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                        <span
                          className={`absolute bottom-3.5 ${
                            idx === 1 ? "right-4" : "left-4"
                          } px-3.5 py-1 rounded-full bg-[#11100E]/85 backdrop-blur-md border border-[#C9A227]/45 text-[10.5px] font-semibold uppercase tracking-[0.15em] text-zamra-gold-light`}
                        >
                          {service.badge}
                        </span>
                      </div>
                    </div>

                    <div className="px-2 sm:px-4 pt-6 pb-4 space-y-5">
                      <div className="space-y-2.5">
                        <div className="flex items-baseline gap-3">
                          <span className="font-display italic text-2xl text-zamra-gold-deep">
                            0{idx + 1}
                          </span>
                          <h3 className="font-display text-2xl sm:text-4xl font-medium text-zamra-text leading-[1.12] tracking-[-0.015em]">
                            {service.title}
                          </h3>
                        </div>
                        <p className="text-sm sm:text-[15px] text-zamra-muted leading-relaxed">
                          {service.description}
                        </p>
                      </div>

                      <ul className="space-y-2.5 pt-4 border-t border-zamra-border text-xs sm:text-sm text-zamra-text">
                        {service.points.map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span className="w-5 h-5 rounded-full bg-zamra-gold/15 text-zamra-gold-deep inline-flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3 h-3" />
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-2 sm:px-4 pb-2 sm:pb-4 pt-2">
                    <Link
                      href={service.href}
                      className="zamra-enquire-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-5 sm:px-7 rounded-full text-[#11100E] text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] whitespace-nowrap"
                    >
                      <span className="relative z-10">Enquire About Availability</span>
                      <ArrowUpRight className="w-4 h-4 relative z-10 shrink-0" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="text-xs text-zamra-muted mt-6">
            *Exact stage decoration, audio-visual, and coordination inclusions
            are tailored to your event brief and confirmed directly with our
            Kalamassery bookings team.
          </p>
        </div>
      </section>

      {/* 3. Three Event Gallery Cards (Swipeable Carousel on Mobile, 3-Col Grid on Desktop) */}
      <section
        className="py-10 sm:py-24 lg:py-32 bg-zamra-subtle border-y border-zamra-border transition-colors"
        aria-labelledby="events-gallery-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6 sm:space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-6">
            <div className="space-y-1.5 sm:space-y-2.5 max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
                Occasions at Zamra
              </span>
              <h2
                id="events-gallery-heading"
                className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
              >
                Spaces for celebrations, conferences and expos
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-zamra-text text-xs font-semibold uppercase tracking-[0.15em] shadow-card transition-all shrink-0 self-start sm:self-auto"
            >
              <span>View Event Gallery</span>
              <ArrowRight className="w-4 h-4 text-zamra-gold-deep" />
            </Link>
          </div>

          {/* Architectural Triptych: Couture Leaf Left + Elevated Center Arch Portal + Mirrored Couture Leaf Right */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-7 items-start">
            {EVENT_GALLERY_CARDS.map((card, idx) => {
              const shapeClass =
                idx === 1
                  ? "zamra-arch-portal"
                  : idx === 0
                  ? "zamra-couture-leaf"
                  : "zamra-couture-leaf-alt";
              const staggerClass = idx === 1 ? "md:mt-0" : "md:mt-7";
              return (
                <Link
                  key={card.src}
                  href={card.href}
                  className={`group block relative pr-2 pb-2 ${staggerClass}`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-2 left-2 right-0 bottom-0 ${shapeClass} border border-[#C9A227]/40 group-hover:border-[#C9A227] transition-colors`}
                  />
                  <div
                    className={`relative aspect-[16/10] md:aspect-[4/4.3] ${shapeClass} overflow-hidden bg-[#11100E] shadow-card group-hover:shadow-card-hover transition-shadow`}
                  >
                    <Image
                      src={card.src}
                      alt={card.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <div
                      className={`absolute bottom-4 ${
                        idx === 2 ? "left-9 sm:left-11" : "left-5"
                      } ${
                        idx === 0 ? "right-10 sm:right-11" : "right-5"
                      } flex items-end justify-between gap-2 text-white`}
                    >
                      <div>
                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zamra-gold-light block">
                          {card.tag}
                        </span>
                        <span className="font-display text-lg sm:text-2xl font-medium leading-snug">
                          {card.title}
                        </span>
                      </div>
                      <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 inline-flex items-center justify-center shrink-0 group-hover:bg-zamra-gold group-hover:text-[#11100E] transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Compact Venue Hire Section + 5. Final Enquiry Banner (Matched to Homepage) */}
      <section
        className="py-10 sm:py-24 lg:py-32 bg-zamra-bg transition-colors"
        aria-labelledby="venue-hire-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10 sm:space-y-20">
          {/* Compact Venue Hire Card */}
          <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-6 sm:p-10 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="zamra-eyebrow text-zamra-gold-deep">
                Space &amp; Facilities
              </span>
              <h2
                id="venue-hire-heading"
                className="font-display text-3xl sm:text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-zamra-text"
              >
                Venue Hire
              </h2>
              <p className="text-sm sm:text-base text-zamra-muted leading-relaxed">
                Book the space and work with your own event team, or ask Zamra
                about decoration and event management. Venue hire includes your
                selected air-conditioned hall(s), step-free dining area (about
                800 guests per sitting), generator power backup, and on-site
                parking for 500+ cars.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row sm:flex-wrap lg:justify-end gap-2.5 sm:gap-3">
              <Link
                href="/contact?service=venue-only#enquiry-form"
                className="zamra-enquire-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-5 sm:px-7 rounded-full text-[#11100E] text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] whitespace-nowrap"
              >
                <span className="relative z-10">Enquire About Availability</span>
                <ArrowUpRight className="w-4 h-4 relative z-10 shrink-0" />
              </Link>
              <Link
                href="/venue"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-5 sm:px-6 rounded-full bg-zamra-subtle border border-zamra-border hover:border-zamra-gold text-zamra-text text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] whitespace-nowrap transition-colors"
              >
                <span>Explore Halls &amp; Capacities</span>
                <ArrowRight className="w-4 h-4 text-zamra-gold-deep shrink-0" />
              </Link>
            </div>
          </div>

          {/* Final Enquiry Banner — Sculpted Couture Curve */}
          <div className="relative rounded-tl-[56px] rounded-br-[56px] rounded-tr-[18px] rounded-bl-[18px] overflow-hidden bg-[#11100E] zamra-jaali-pattern text-white border border-[#C9A227]/40 p-6 sm:p-12 lg:p-14 shadow-card-hover">
            <Image
              src="/img/webp/carousel-1.webp"
              alt="Zamra International illuminated evening facade in Kalamassery"
              fill
              sizes="100vw"
              className="object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#11100E]/95 via-[#11100E]/80 to-[#11100E]/50" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-3 sm:space-y-4">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="h-[1px] w-6 sm:w-8 bg-zamra-gold shrink-0" />
                  <span className="zamra-eyebrow text-[10px] sm:text-[11px] leading-snug text-zamra-gold-light">
                    Events &amp; Venue Tours &bull; Kalamassery, Kochi
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em]">
                  Check dates or visit Zamra in person.
                </h2>
                <p className="text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
                  Ask our Kalamassery team about hall availability, event
                  decoration, or event management—or book a venue tour at GS
                  Park, Kinfra.
                </p>
              </div>

              <div className="lg:col-span-5 flex items-center gap-2.5 sm:gap-3 lg:justify-end">
                <Link
                  href="/contact#enquiry-form"
                  className="zamra-enquire-btn flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[50px] sm:min-h-[52px] px-5 sm:px-7 rounded-full text-[#11100E] text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] whitespace-nowrap"
                >
                  <span className="relative z-10">Enquire Availability</span>
                  <ArrowUpRight className="w-4 h-4 relative z-10 shrink-0" />
                </Link>
                <a
                  href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Zamra International on WhatsApp"
                  title="Chat on WhatsApp"
                  className="w-[50px] h-[50px] sm:w-[52px] sm:h-[52px] rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white inline-flex items-center justify-center shrink-0 transition-all hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
