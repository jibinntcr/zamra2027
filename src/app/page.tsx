import dynamic from "next/dynamic";
import { homeMetadata } from "@/lib/seo";
import { VenueStructuredData } from "@/components/VenueStructuredData";
import { CelebrationFlowCanvas } from "@/components/home/CelebrationFlowCanvas";
import { CelebrativeHero } from "@/components/home/CelebrativeHero";
import { FourSpacesShowcase } from "@/components/home/FourSpacesShowcase";
import { InteractiveOverviewSection } from "@/components/home/InteractiveOverviewSection";
import { MobileHomeExperience } from "@/components/home/MobileHomeExperience";
import { SignatureMarqueeFrieze } from "@/components/home/SignatureMarqueeFrieze";
import { SpaceFinderConcierge } from "@/components/home/SpaceFinderConcierge";

const ArrivalDestinationSection = dynamic(() =>
  import("@/components/home/ArrivalDestinationSection").then(
    (m) => m.ArrivalDestinationSection
  )
);

export const metadata = homeMetadata;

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

        {/* CHAPTER V: Interactive Twilight Arrival Canopy + Illuminated Kochi Transit Radar */}
        <ArrivalDestinationSection />
      </div>
    </>
  );
}
