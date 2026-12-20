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
import {
  BrassFiligreeDivider,
  EditorialPlateCaption,
  ZamraHeritageMedallion
} from "@/components/ui/ArtisticEditorial";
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
    numeral: "01",
    name: "Main Convention Hall",
    badge: "Up to 3,500 Seated",
    caption:
      "100% pillarless auditorium with elevated stage & twin HD LED walls.",
    image: "/img/celebrations/royal-gold-stage.webp",
    shapeClass: "zamra-arch-portal",
    staggerClass: "lg:mt-0",
    href: "/venue#main-hall"
  },
  {
    numeral: "02",
    name: "Banquet & Dining Hall",
    badge: "~800 / Sitting",
    caption:
      "Step-free dining pavilion on the exact same ground floor.",
    image: "/img/celebrations/chandelier-gala-banquet.webp",
    objectPosition: "50% 62%",
    shapeClass: "zamra-couture-leaf-alt",
    staggerClass: "lg:mt-12",
    href: "/venue#dining-hall"
  },
  {
    numeral: "03",
    name: "Pillarless Exhibition & Expo Floor",
    badge: "5,000+ Visitors*",
    caption:
      "Column-free indoor floor with ground-level loading & full backup.",
    image: "/img/webp/carousel-2.webp",
    shapeClass: "zamra-arch-portal",
    staggerClass: "lg:mt-2",
    href: "/venue#exhibition-hall"
  },
  {
    numeral: "04",
    name: "The Mini Hall",
    badge: "~150–250 Seated*",
    caption:
      "Intimate air-conditioned wing for engagements, family events & meetings.",
    image: "/img/zamra-stages/sage-gold-lantern-arches.webp",
    shapeClass: "zamra-couture-leaf",
    staggerClass: "lg:mt-14",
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

      {/* MOBILE (< md): Hand-Crafted Editorial & Native Visual Experience */}
      <MobileHomeExperience />

      {/* DESKTOP & TABLET (>= md): Human-Art-Directed Luxury Architectural Monograph */}
      <div className="hidden md:block bg-zamra-bg text-zamra-text transition-colors">
        {/* Obsidian & Brass Architectural Frieze */}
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
                  <div className="flex items-baseline gap-2">
                    <span className="font-display italic text-3xl lg:text-[2.1rem] font-normal text-zamra-gold-light leading-none">
                      {item.value}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[10px] text-zamra-gold/65"
                    >
                      ✦
                    </span>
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

        {/* CHAPTER II: Layered Architectural Arch & Couture Collages (Zero Boxy Rectangles) */}
        <section
          aria-labelledby="zamra-overview-heading"
          className="py-24 lg:py-32 bg-zamra-bg border-b border-zamra-border overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-20 lg:space-y-24">
            {/* Composition 1: Grand Mughlai Arch Portal + Floating Twilight Vignette + Engraved Brass Seal */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="relative max-w-[520px] mx-auto lg:mx-0 pb-10 pr-5 sm:pr-8">
                  {/* Shifted Warm Brass Contour Arch */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3.5 left-3.5 right-1.5 sm:right-4 bottom-6 zamra-arch-portal border border-[#C9A227]/50"
                  />

                  {/* Main Tall Arch Canvas */}
                  <div className="group relative aspect-[4/4.35] zamra-arch-portal overflow-hidden bg-[#141310] shadow-[0_28px_64px_-16px_rgba(17,16,14,0.26)]">
                    <Image
                      src="/img/zamra-stages/champagne-mughlai-arches.webp"
                      alt="Champagne ivory Mughlai arches, crystal chandeliers, and floral promenade inside Zamra International, Kalamassery, Kochi"
                      fill
                      quality={95}
                      sizes="(max-width: 1024px) 92vw, 46vw"
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
                  </div>

                  {/* Engraved Brass Heritage Seal Positioned Cleanly at Bottom-Left Corner of the Arch */}
                  <ZamraHeritageMedallion className="absolute bottom-2 -left-3 lg:-left-5 z-20" />

                  {/* Overlapping Paper-Matted Arrival Vignette at Lower Right */}
                  <div className="group/inset absolute bottom-0 right-0 w-44 sm:w-52 aspect-[4/3] rounded-tl-[46px] rounded-br-[46px] rounded-tr-[14px] rounded-bl-[14px] overflow-hidden bg-[#11100E] ring-[8px] ring-zamra-bg shadow-[0_20px_44px_-10px_rgba(17,16,14,0.34)] z-10">
                    <Image
                      src="/img/celebrations/twilight-porte-cochere.webp"
                      alt="Covered arched porte-cochère entrance at Zamra International"
                      fill
                      quality={92}
                      sizes="240px"
                      className="object-cover transition-transform duration-700 group-hover/inset:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3.5 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#F5DC84]">
                      Arched Arrival
                    </span>
                  </div>
                </div>

                <EditorialPlateCaption
                  plate="Plate I"
                  caption="Champagne Mughlai arches & step-free promenade, Main Hall"
                />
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
                  className="font-display text-4xl lg:text-[3.35rem] font-medium leading-[1.07] tracking-[-0.02em] text-zamra-text"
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
                    className="group inline-flex items-center gap-3 min-h-[48px] px-8 rounded-full border border-zamra-text/80 hover:border-[#11100E] hover:bg-[#11100E] text-zamra-text hover:text-zamra-gold-light text-xs font-semibold uppercase tracking-[0.18em] transition-all"
                  >
                    <span>Explore The Venue</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>

            <BrassFiligreeDivider />

            {/* Composition 2: Asymmetric Couture Leaf Silhouette + Circular Filigree Detail Medallion */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
              <div className="lg:col-span-6 lg:pr-6 space-y-6 max-w-xl order-2 lg:order-1">
                <div className="flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
                  <span className="zamra-eyebrow text-zamra-gold-deep">
                    Your One-Stop Destination
                  </span>
                </div>

                <h2 className="font-display text-4xl lg:text-[3.35rem] font-medium leading-[1.07] tracking-[-0.02em] text-zamra-text">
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
                    className="group inline-flex items-center gap-3 min-h-[48px] px-8 rounded-full border border-zamra-text/80 hover:border-[#11100E] hover:bg-[#11100E] text-zamra-text hover:text-zamra-gold-light text-xs font-semibold uppercase tracking-[0.18em] transition-all"
                  >
                    <span>Décor &amp; Event Services</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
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

              <div className="lg:col-span-6 order-1 lg:order-2 space-y-4">
                <div className="relative pb-7 pl-6 sm:pl-9">
                  {/* Shifted Warm Brass Couture Contour */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-3.5 left-3 right-3.5 bottom-3.5 zamra-couture-leaf border border-[#C9A227]/50"
                  />

                  {/* Main Sculpted Couture Leaf Canvas */}
                  <div className="group relative aspect-[4/3.3] zamra-couture-leaf overflow-hidden bg-[#141310] shadow-[0_28px_64px_-16px_rgba(17,16,14,0.26)]">
                    <Image
                      src="/img/zamra-stages/sculptural-gold-wave-stage.webp"
                      alt="Sculptural gold and ivory wave stage beneath twin monumental crystal chandeliers at Zamra International, Kochi"
                      fill
                      quality={95}
                      sizes="(max-width: 1024px) 92vw, 48vw"
                      className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </div>

                  {/* Overlapping Circular Paper-Matted Stage Craftsmanship Inset */}
                  <div className="group/orb absolute -bottom-1 left-0 w-36 lg:w-44 h-36 lg:h-44 rounded-full overflow-hidden bg-[#11100E] ring-[8px] ring-zamra-bg shadow-[0_20px_44px_-10px_rgba(17,16,14,0.34)] z-10">
                    <Image
                      src="/img/zamra-stages/ivory-gold-filigree-mandap.webp"
                      alt="Intricate ivory and gold filigree ceremonial stage styling at Zamra"
                      fill
                      quality={92}
                      sizes="200px"
                      className="object-cover transition-transform duration-700 group-hover/orb:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-2 rounded-full border border-[#F5DC84]/45" />
                  </div>
                </div>

                <EditorialPlateCaption
                  plate="Plate II"
                  caption="Sculptural gold wave stage & custom chandelier rigging"
                  align="right"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER III: Staggered Editorial Quartet — Alternating Arch & Couture Silhouettes on Open Canvas */}
        <section
          aria-labelledby="zamra-spaces-portraits-heading"
          className="py-24 lg:py-32 bg-zamra-surface border-b border-zamra-border"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-14">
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

            {/* Staggered 4-Column Architectural Silhouettes with Open Monograph Captions */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-8 items-start">
              {ARCHITECTURAL_VENUES.map((venue) => (
                <Link
                  key={venue.name}
                  href={venue.href}
                  className={`group block space-y-4 ${venue.staggerClass}`}
                >
                  {/* Top Editorial Figure Number & Capacity Tag */}
                  <div className="flex items-center justify-between gap-2 px-1">
                    <span className="font-display italic text-2xl text-zamra-gold-deep leading-none">
                      {venue.numeral}
                    </span>
                    <span className="font-num text-[10.5px] font-semibold uppercase tracking-[0.13em] text-zamra-muted">
                      {venue.badge}
                    </span>
                  </div>

                  {/* Sculpted Non-Boxy Photo Silhouette + Offset Brass Contour */}
                  <div className="relative pr-2 pb-2">
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute top-2 left-2 right-0 bottom-0 ${venue.shapeClass} border border-[#C9A227]/40 group-hover:border-[#C9A227] transition-colors duration-500`}
                    />
                    <div
                      className={`relative aspect-[3/3.85] ${venue.shapeClass} overflow-hidden bg-[#11100E] shadow-[0_18px_42px_-14px_rgba(17,16,14,0.22)] group-hover:shadow-[0_26px_54px_-14px_rgba(17,16,14,0.3)] transition-shadow duration-500`}
                    >
                      <Image
                        src={venue.image}
                        alt={venue.name}
                        fill
                        quality={95}
                        sizes="(max-width: 1024px) 46vw, 24vw"
                        style={
                          "objectPosition" in venue && venue.objectPosition
                            ? { objectPosition: venue.objectPosition }
                            : undefined
                        }
                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity" />
                    </div>
                  </div>

                  {/* Open Book-Style Editorial Typography Below Image */}
                  <div className="px-1 space-y-1.5 pt-0.5">
                    <h3 className="font-display text-2xl font-medium leading-snug text-zamra-text group-hover:text-zamra-gold-deep transition-colors">
                      {venue.name}
                    </h3>
                    <p className="text-xs text-zamra-muted leading-relaxed">
                      {venue.caption}
                    </p>
                    <span className="pt-1 inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-zamra-gold-deep">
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

        {/* CHAPTER V: Sculpted Panoramic Arrival Spread + Overlapping Floating Editorial Sheet */}
        <section
          aria-labelledby="zamra-location-editorial-heading"
          className="py-24 lg:py-32 bg-zamra-bg"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {/* Asymmetric Panoramic Couture Curve with Offset Brass Contour */}
            <div className="relative pr-3 pb-3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 right-0 bottom-0 zamra-panoramic-arch border border-[#C9A227]/45"
              />
              <div className="group relative aspect-[21/9.4] w-full zamra-panoramic-arch overflow-hidden bg-[#11100E] shadow-[0_28px_68px_-16px_rgba(17,16,14,0.28)]">
                <Image
                  src="/img/celebrations/twilight-porte-cochere.webp"
                  alt="Zamra International twilight porte-cochère entrance canopy and arrival forecourt in Kalamassery, Kochi"
                  fill
                  quality={95}
                  sizes="100vw"
                  className="object-cover object-center transition-transform duration-1000 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15" />
                <div className="absolute top-7 right-9 flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-[#E5C558]/45 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5DC84]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>GS Park, Kinfra &bull; Kalamassery, Kochi</span>
                </div>
              </div>
            </div>

            {/* Overlapping Sculpted Paper-Ivory Location Sheet (Zero Spreadsheet Boxes) */}
            <div className="relative z-10 -mt-16 lg:-mt-24 mx-4 lg:mx-10 rounded-tl-[56px] rounded-br-[56px] rounded-tr-[18px] rounded-bl-[18px] bg-zamra-surface/95 backdrop-blur-xl border border-[#C9A227]/35 p-8 lg:p-12 shadow-[0_28px_72px_-18px_rgba(17,16,14,0.18)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="h-[1px] w-8 bg-zamra-gold shrink-0" />
                    <span className="zamra-eyebrow text-zamra-gold-deep">
                      Location &amp; Arrival
                    </span>
                  </div>

                  <h2
                    id="zamra-location-editorial-heading"
                    className="font-display text-4xl lg:text-[3.1rem] font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text"
                  >
                    Minutes from Kochi Metro, NH 544{" "}
                    <span className="italic font-normal text-zamra-gold-deep">
                      &amp; Cochin Airport.
                    </span>
                  </h2>

                  <p className="text-base lg:text-[16.5px] text-zamra-muted leading-[1.85]">
                    Strategically positioned at{" "}
                    <strong className="font-medium text-zamra-text">
                      {ZAMRA_BRAND.location.line1}, {ZAMRA_BRAND.location.line2}
                    </strong>{" "}
                    in Kalamassery, Kochi, Zamra International offers paved
                    on-site parking for 500+ cars and wide coach bays away from
                    city-centre traffic—just 10 minutes from Kalamassery Metro
                    Station &amp; NH 544, 16 minutes from Edappally Junction,
                    and around 30 minutes from Cochin International Airport
                    (COK).
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <a
                      href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="zamra-enquire-btn inline-flex items-center gap-2.5 min-h-[48px] px-7 rounded-full text-[#11100E] text-xs font-bold uppercase tracking-[0.16em]"
                    >
                      <Navigation className="w-3.5 h-3.5 relative z-10" />
                      <span className="relative z-10">Open Google Maps</span>
                    </a>

                    <Link
                      href="/contact?service=site-visit#enquiry-form"
                      className="inline-flex items-center gap-3 min-h-[48px] px-7 rounded-full border border-zamra-text/80 hover:border-[#11100E] hover:bg-[#11100E] text-zamra-text hover:text-zamra-gold-light text-xs font-semibold uppercase tracking-[0.16em] transition-all"
                    >
                      <span>Schedule a Venue Visit</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Airy Typographic Travel-Time Milestones with Fine Brass Hairlines */}
                <div className="lg:col-span-5 lg:border-l lg:border-zamra-border lg:pl-10 grid grid-cols-2 gap-x-7 gap-y-7">
                  {PROXIMITY_PILLARS.map((item) => (
                    <div key={item.place} className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-display italic text-3xl font-normal text-zamra-gold-deep leading-none">
                          {item.time}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-[9px] text-zamra-gold"
                        >
                          ✦
                        </span>
                      </div>
                      <div className="h-[1px] w-8 bg-zamra-gold/45" />
                      <div className="text-sm font-semibold text-zamra-text pt-0.5">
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
          </div>
        </section>
      </div>
    </>
  );
}
