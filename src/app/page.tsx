import { homeMetadata } from "@/lib/seo";
import { VenueStructuredData } from "@/components/VenueStructuredData";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Navigation
} from "lucide-react";
import { CelebrationFlowCanvas } from "@/components/home/CelebrationFlowCanvas";
import { CelebrativeHero } from "@/components/home/CelebrativeHero";
import { FourSpacesShowcase } from "@/components/home/FourSpacesShowcase";
import { InteractiveOverviewSection } from "@/components/home/InteractiveOverviewSection";
import { MobileHomeExperience } from "@/components/home/MobileHomeExperience";
import { SignatureMarqueeFrieze } from "@/components/home/SignatureMarqueeFrieze";
import { SpaceFinderConcierge } from "@/components/home/SpaceFinderConcierge";
import { ZAMRA_BRAND } from "@/data/zamra-data";

export const metadata = homeMetadata;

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

      {/* SILK-GLIDE ARCHITECTURAL MARQUEE FRIEZE (Mughlai-Arch 4K Medallions + Metallic Gold Numerals) */}
      <SignatureMarqueeFrieze />

      {/* MOBILE (< md): Hand-Crafted Editorial & Native Visual Experience */}
      <MobileHomeExperience />

      {/* DESKTOP & TABLET (>= md): Human-Art-Directed Luxury Architectural Monograph */}
      <div className="hidden md:block bg-zamra-bg text-zamra-text transition-colors">
        {/* CHAPTERS II & III: Seamless Continuous Top-to-Bottom 24K Gold Celebration Cascade Across Overview & Our Four Spaces */}
        <CelebrationFlowCanvas>
          <InteractiveOverviewSection />
          <FourSpacesShowcase />
        </CelebrationFlowCanvas>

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
