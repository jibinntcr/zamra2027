import { homeMetadata } from "@/lib/seo";
import { VenueStructuredData } from "@/components/VenueStructuredData";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  MapPin,
  Navigation
} from "lucide-react";
import { CelebrativeHero } from "@/components/home/CelebrativeHero";
import { MobileHomeExperience } from "@/components/home/MobileHomeExperience";
import { SpaceFinderConcierge } from "@/components/home/SpaceFinderConcierge";
import { ZAMRA_BRAND } from "@/data/zamra-data";

export const metadata = homeMetadata;

const SIGNATURE_METRICS = [
  {
    value: "3,500",
    label: "Pillarless Auditorium",
    sub: "Seated • Up to 5,250 Floating*"
  },
  {
    value: "~800",
    label: "Same-Level Banquet",
    sub: "Guests per Sitting • Zero Stairs"
  },
  {
    value: "500+",
    label: "On-Site Parking",
    sub: "Cars, Valet Forecourt & Coaches"
  },
  {
    value: "In-House",
    label: "Décor & Coordination",
    sub: "Stage Styling + AC Bridal Suites"
  }
] as const;

const ARCHITECTURAL_VENUES = [
  {
    name: "Main Convention Hall",
    badge: "Up to 3,500 Seated",
    caption: "100% pillarless auditorium with elevated stage & twin HD LED walls.",
    image: "/img/celebrations/royal-gold-stage.webp",
    href: "/venue#main-hall"
  },
  {
    name: "Banquet & Dining Hall",
    badge: "~800 / Sitting",
    caption: "Step-free dining pavilion on the exact same ground floor.",
    image: "/img/celebrations/chandelier-gala-banquet.webp",
    objectPosition: "50% 62%",
    href: "/venue#dining-hall"
  },
  {
    name: "Pillarless Exhibition & Expo Floor",
    badge: "5,000+ Visitors*",
    caption: "Column-free indoor floor with ground-level loading & full backup.",
    image: "/img/webp/carousel-2.webp",
    href: "/venue#exhibition-hall"
  },
  {
    name: "The Mini Hall",
    badge: "~150–250 Seated*",
    caption: "Intimate air-conditioned wing for engagements, family events & meetings.",
    image: "/img/zamra-stages/sage-gold-lantern-arches.webp",
    href: "/venue#mini-hall"
  }
] as const;

const PROXIMITY_PILLARS = [
  {
    time: "2 Mins",
    place: "Govt. Medical College",
    detail: "650 m • Primary HMT / Kinfra landmark"
  },
  {
    time: "10 Mins",
    place: "Kalamassery Metro & NH 544",
    detail: "3.6 km • Kochi Metro Blue Line & highway"
  },
  {
    time: "16 Mins",
    place: "Edappally Junction",
    detail: "6.5 km • NH 66 interchange & Lulu Mall"
  },
  {
    time: "~30 Mins",
    place: "Cochin International Airport",
    detail: "21 km • Smooth northern highway approach"
  }
] as const;

export default function HomePage() {
  return (
    <>
      <VenueStructuredData />

      {/* CHAPTER I: Full-Bleed 4K UHD Cinema Hero (Single H1 for SEO) */}
      <CelebrativeHero />

      {/* MOBILE (< md): Clean Native-App Visual Experience */}
      <MobileHomeExperience />

      {/* DESKTOP & TABLET (>= md): Unhurried, World-Class Luxury Editorial Experience */}
      <div className="hidden md:block bg-zamra-bg text-zamra-text transition-colors">
        {/* Whisper-Clean Obsidian & Gold Architectural Capacity Ribbon */}
        <section
          aria-label="Zamra Signature Venue Capacities"
          className="bg-[#11100E] zamra-jaali-pattern text-white border-y border-[#C9A227]/30"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/10">
              {SIGNATURE_METRICS.map((item, idx) => (
                <div
                  key={item.label}
                  className={`py-6 lg:py-7 ${
                    idx === 0
                      ? "pr-6"
                      : idx === 1
                      ? "pl-6 lg:px-7"
                      : idx === 2
                      ? "pr-6 lg:px-7"
                      : "pl-6 lg:pl-7"
                  }`}
                >
                  <div className="font-display text-3xl font-medium text-zamra-gold-light leading-none">
                    {item.value}
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.15em] text-white mt-2">
                    {item.label}
                  </div>
                  <div className="text-xs text-white/60 mt-0.5">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER II: 50/50 Framed Architectural Checkerboard (Overview & One-Stop Destination) */}
        <section
          aria-labelledby="zamra-overview-heading"
          className="py-24 lg:py-32 bg-zamra-bg border-b border-zamra-border"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-20 lg:space-y-28">
            {/* Split 1: Framed 4K Champagne Mughlai Arch Photography Left + Calm Overview Prose Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6">
                <div className="group relative aspect-[4/3] overflow-hidden bg-[#141310] shadow-card-hover">
                  <Image
                    src="/img/zamra-stages/champagne-mughlai-arches.webp"
                    alt="Champagne ivory Mughlai arches, crystal chandeliers, and floral promenade inside Zamra International, Kalamassery, Kochi"
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                  />
                  {/* Signature Fine Inner Architectural Hairline Frame */}
                  <div className="pointer-events-none absolute inset-4 sm:inset-5 border border-white/55" />
                </div>
              </div>

              <div className="lg:col-span-6 lg:pl-6 space-y-6 max-w-xl">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
                  <span className="zamra-eyebrow text-zamra-gold-deep">
                    Overview &bull; Kalamassery, Kochi
                  </span>
                </div>

                <h2
                  id="zamra-overview-heading"
                  className="font-display text-4xl lg:text-[3.25rem] font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
                >
                  Grand architectural scale,{" "}
                  <span className="italic font-normal text-zamra-gold-deep">
                    effortless single-level flow.
                  </span>
                </h2>

                <p className="text-base lg:text-[17px] text-zamra-muted leading-[1.85]">
                  Set on a peaceful convention campus at GS Park, Kinfra in
                  Kalamassery, Kochi, Zamra International connects a 3,500-seat
                  pillarless air-conditioned auditorium, an 800-seat banquet
                  dining hall, an exhibition floor, and The Mini Hall on one
                  step-free ground floor—so family elders, wedding guests, and
                  conference delegates never climb a single stair.
                </p>

                <div className="pt-2">
                  <Link
                    href="/venue"
                    className="inline-flex items-center gap-3 min-h-[48px] px-8 border border-zamra-text hover:border-[#11100E] hover:bg-[#11100E] text-zamra-text hover:text-zamra-gold-light text-xs font-semibold uppercase tracking-[0.18em] transition-all"
                  >
                    <span>Explore The Venue</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Split 2: Calm One-Stop Destination Prose Left + Framed 4K Gala Banquet Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-6 lg:pr-6 space-y-6 max-w-xl order-2 lg:order-1">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
                  <span className="zamra-eyebrow text-zamra-gold-deep">
                    Your One-Stop Destination
                  </span>
                </div>

                <h2 className="font-display text-4xl lg:text-[3.25rem] font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text">
                  Venue, bespoke décor &amp;{" "}
                  <span className="italic font-normal text-zamra-gold-deep">
                    calm coordination.
                  </span>
                </h2>

                <p className="text-base lg:text-[17px] text-zamra-muted leading-[1.85]">
                  Whether it is an intimate gathering of 150 guests or a grand
                  wedding reception and convention for thousands, hire our
                  air-conditioned halls on their own or ask Zamra’s in-house
                  team for custom stage decoration, event planning, day-of
                  coordination, and stage-side AC bridal &amp; VIP green rooms.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/events"
                    className="inline-flex items-center gap-3 min-h-[48px] px-8 border border-zamra-text hover:border-[#11100E] hover:bg-[#11100E] text-zamra-text hover:text-zamra-gold-light text-xs font-semibold uppercase tracking-[0.18em] transition-all"
                  >
                    <span>Décor &amp; Event Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/rooms"
                    className="inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-zamra-gold-deep hover:text-zamra-text transition-colors"
                  >
                    <span>AC Bridal &amp; Green Rooms</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2">
                <div className="group relative aspect-[4/3] overflow-hidden bg-[#141310] shadow-card-hover">
                  <Image
                    src="/img/zamra-stages/sculptural-gold-wave-stage.webp"
                    alt="Sculptural gold and ivory wave stage beneath twin monumental crystal chandeliers at Zamra International, Kochi"
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                  />
                  {/* Signature Fine Inner Architectural Hairline Frame */}
                  <div className="pointer-events-none absolute inset-4 sm:inset-5 border border-white/55" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER III: Pure Photographic 4-Portrait Architectural Gallery (High Richness, Zero Table Clutter) */}
        <section
          aria-labelledby="zamra-spaces-portraits-heading"
          className="py-24 lg:py-32 bg-zamra-surface border-b border-zamra-border"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
                  <span className="zamra-eyebrow text-zamra-gold-deep">
                    Our Four Spaces
                  </span>
                </div>
                <h2
                  id="zamra-spaces-portraits-heading"
                  className="font-display text-4xl lg:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
                >
                  Spaces shaped around{" "}
                  <span className="italic font-normal text-zamra-gold-deep">
                    your occasion.
                  </span>
                </h2>
              </div>

              <div className="flex items-center gap-6">
                <Link
                  href="/venue#venue-walkthrough"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-zamra-gold-deep hover:text-zamra-text transition-colors"
                >
                  <Compass className="w-4 h-4" />
                  <span>Interactive Floorplan</span>
                </Link>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-zamra-text hover:text-zamra-gold-deep transition-colors"
                >
                  <span>Full Gallery</span>
                  <ArrowRight className="w-3.5 h-3.5 text-zamra-gold-deep" />
                </Link>
              </div>
            </div>

            {/* 4 Tall Portrait Architectural Frames */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {ARCHITECTURAL_VENUES.map((venue) => (
                <Link
                  key={venue.name}
                  href={venue.href}
                  className="group relative aspect-[3/4] overflow-hidden bg-[#11100E] shadow-card hover:shadow-card-hover transition-shadow"
                >
                  <Image
                    src={venue.image}
                    alt={venue.name}
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    style={
                      "objectPosition" in venue && venue.objectPosition
                        ? { objectPosition: venue.objectPosition }
                        : undefined
                    }
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(11,9,7,0.92) 0%, rgba(11,9,7,0.42) 44%, rgba(11,9,7,0.12) 100%)"
                    }}
                  />
                  {/* Delicate Inner Gold/Ivory Hairline Frame */}
                  <div className="pointer-events-none absolute inset-3 border border-white/30 group-hover:border-[#E5C558]/75 transition-colors" />

                  <span className="absolute top-6 left-6 px-2.5 py-1 bg-black/60 backdrop-blur-md border border-[#E5C558]/40 font-num text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#F5DC84]">
                    {venue.badge}
                  </span>

                  <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                    <h3 className="font-display text-2xl font-medium leading-tight">
                      {venue.name}
                    </h3>
                    <p className="text-xs text-white/75 leading-relaxed">
                      {venue.caption}
                    </p>
                    <span className="pt-1 inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#F5DC84]">
                      <span>Explore Space</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER IV: Simple Hall Guide, Direct Office Call/WhatsApp & Inline Date Registration */}
        <SpaceFinderConcierge />

        {/* CHAPTER V: Serene Chakolas-Inspired Location & Connectivity Spread */}
        <section
          aria-labelledby="zamra-location-editorial-heading"
          className="py-24 lg:py-32 bg-zamra-bg"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-14">
            {/* Wide Atmospheric 4K Arrival Photograph with Fine Inner Frame */}
            <div className="group relative aspect-[21/9] w-full overflow-hidden bg-[#11100E] shadow-card-hover">
              <Image
                src="/img/celebrations/twilight-porte-cochere.webp"
                alt="Zamra International twilight porte-cochère entrance canopy and arrival forecourt in Kalamassery, Kochi"
                fill
                quality={95}
                sizes="100vw"
                className="object-cover object-center transition-transform duration-1000 group-hover:scale-[1.02]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
              <div className="pointer-events-none absolute inset-5 border border-white/45" />
              <div className="absolute bottom-8 left-9 flex items-center gap-2.5 px-3.5 py-1.5 bg-black/65 backdrop-blur-md border border-[#E5C558]/45 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5DC84]">
                <MapPin className="w-3.5 h-3.5" />
                <span>GS Park, Kinfra &bull; Kalamassery, Kochi</span>
              </div>
            </div>

            {/* Calm Editorial Location Prose + Clean Proximity Pillars */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
                  <span className="zamra-eyebrow text-zamra-gold-deep">
                    Location &amp; Arrival
                  </span>
                </div>

                <h2
                  id="zamra-location-editorial-heading"
                  className="font-display text-4xl lg:text-5xl font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
                >
                  Minutes from Kochi Metro, NH 544{" "}
                  <span className="italic font-normal text-zamra-gold-deep">
                    &amp; Cochin Airport.
                  </span>
                </h2>

                <p className="text-base lg:text-[17px] text-zamra-muted leading-[1.85]">
                  Strategically positioned at{" "}
                  <strong className="font-medium text-zamra-text">
                    {ZAMRA_BRAND.location.line1}, {ZAMRA_BRAND.location.line2}
                  </strong>{" "}
                  in Kalamassery, Kochi, Zamra International offers paved
                  on-site parking for 500+ cars and wide coach bays away from
                  city-centre traffic—just 10 minutes from Kalamassery Metro
                  Station &amp; NH 544, 16 minutes from Edappally Junction, and
                  around 30 minutes from Cochin International Airport (COK).
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="zamra-enquire-btn inline-flex items-center gap-2.5 min-h-[48px] px-7 rounded-[4px] text-[#11100E] text-xs font-bold uppercase tracking-[0.16em]"
                  >
                    <Navigation className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">Open Google Maps</span>
                  </a>

                  <Link
                    href="/contact?service=site-visit#enquiry-form"
                    className="inline-flex items-center gap-3 min-h-[48px] px-7 border border-zamra-text hover:border-[#11100E] hover:bg-[#11100E] text-zamra-text hover:text-zamra-gold-light text-xs font-semibold uppercase tracking-[0.16em] transition-all"
                  >
                    <span>Schedule a Venue Visit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* 2x2 Minimal Architectural Travel-Time Grid */}
              <div className="lg:col-span-5 grid grid-cols-2 gap-px bg-zamra-border border border-zamra-border shadow-card">
                {PROXIMITY_PILLARS.map((item) => (
                  <div
                    key={item.place}
                    className="bg-zamra-surface p-6 space-y-1.5"
                  >
                    <div className="font-display text-3xl font-medium text-zamra-gold-deep leading-none">
                      {item.time}
                    </div>
                    <div className="text-sm font-semibold text-zamra-text pt-1">
                      {item.place}
                    </div>
                    <div className="text-xs text-zamra-muted leading-relaxed">
                      {item.detail}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
