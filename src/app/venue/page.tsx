import { VenueStructuredData } from "@/components/VenueStructuredData";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CampusConnectivityMap } from "@/components/location/CampusConnectivityMap";
import { InteractiveVenueWalkthrough } from "@/components/venue/InteractiveVenueWalkthrough";
import { LayoutExplorer } from "@/components/venue/LayoutExplorer";
import { HALLS_SEED } from "@/data/zamra-data";

export const metadata = pageMetadata(
  "/venue",
  "Pillarless Convention & Wedding Halls in Kochi | Zamra International",
  "Explore Zamra International’s pillarless convention halls at GS Park, Kinfra, Kalamassery, Kochi—featuring a 3,500-seat AC auditorium, step-free dining for ~800 guests, Exhibition Hall, The Mini Hall, and 500+ car parking.",
  {
    url: "/img/og-share.jpg",
    width: 1200,
    height: 630,
    alt: "Zamra International Convention & Exhibition Centre in Kalamassery, Kochi"
  },
  [
    "pillarless convention hall Kochi",
    "3500 seat auditorium Kerala",
    "step-free dining hall Kochi",
    "mini hall in Kalamassery",
    "exhibition hall Ernakulam",
    "wedding hall with 500 car parking Kochi",
    "air-conditioned marriage auditorium Kochi"
  ]
);

export default function VenuePage() {
  return (
    <>
      <VenueStructuredData
        breadcrumbs={[{ name: "The Venue & Capacities", path: "/venue" }]}
      />
      <PageHero
        breadcrumb="Venue"
        eyebrow="Halls, Capacities & Interactive Walkthrough"
        title="Spacious, air-conditioned halls on one ground level."
        subtitle="Four adaptable spaces at GS Park, Kinfra, Kalamassery—with pillarless views, step-free dining, generator power backup, and on-site parking for 500+ cars."
        image="/img/webp/carousel-2.webp"
        imageAlt="Wide view of Zamra’s pillarless main convention hall and elevated stage"
        actions={
          <>
            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="zamra-enquire-btn inline-flex items-center gap-2 min-h-[48px] px-4 sm:px-7 rounded-[4px] text-[#11100E] text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] whitespace-nowrap"
            >
              <span className="relative z-10">Book a Venue Tour</span>
              <ArrowUpRight className="w-4 h-4 relative z-10 shrink-0" />
            </Link>
            <a
              href="#venue-walkthrough"
              className="inline-flex items-center gap-2 min-h-[48px] px-4 sm:px-7 rounded-[4px] border border-white/25 hover:border-zamra-gold text-white text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.15em] whitespace-nowrap transition-colors"
            >
              <span>Start Interactive Walkthrough</span>
            </a>
          </>
        }
      />

      {/* 1. Interactive Spatial Campus Walkthrough (Supports /venue#mini-hall, #main-hall, #dining-hall, #exhibition-hall, #green-rooms) */}
      <InteractiveVenueWalkthrough />

      {/* 2. Detailed Hall Specifications */}
      <section
        className="py-10 sm:py-24 lg:py-32 bg-zamra-bg transition-colors"
        aria-labelledby="spaces-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-7 sm:space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-6">
            <div className="space-y-2 sm:space-y-3 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
                Our Four Spaces
              </span>
              <h2
                id="spaces-heading"
                className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-zamra-text"
              >
                Spaces for large and smaller occasions
              </h2>
            </div>
            <p className="hidden md:block text-sm text-zamra-muted max-w-md">
              All main spaces connect on a single step-free ground floor with
              central air conditioning and generator power backup.
            </p>
          </div>

          <div className="divide-y divide-zamra-border">
            {HALLS_SEED.map((hall, index) => {
              const reversed = index % 2 === 1;
              const shapeClass =
                index === 0 || index === 2
                  ? "zamra-arch-portal"
                  : index === 1
                  ? "zamra-couture-leaf-alt"
                  : "zamra-couture-leaf";
              return (
                <article
                  key={hall.slug}
                  id={`spec-${hall.slug}`}
                  className="py-8 sm:py-14 first:pt-2 last:pb-2"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-14 items-center">
                    <div
                      className={`lg:col-span-6 ${
                        reversed ? "lg:order-2" : ""
                      }`}
                    >
                      <div className="group relative pr-2.5 pb-2.5 sm:pr-3.5 sm:pb-3.5">
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 right-0 bottom-0 ${shapeClass} border border-[#C9A227]/45`}
                        />
                        <div
                          className={`relative aspect-[16/11] sm:aspect-[4/3.35] ${shapeClass} overflow-hidden bg-[#11100E] shadow-[0_24px_54px_-16px_rgba(17,16,14,0.24)]`}
                        >
                          <Image
                            src={hall.image}
                            alt={`${hall.name} at Zamra International Kalamassery`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover transition-transform duration-1000 group-hover:scale-[1.04]"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                          <span
                            className={`absolute bottom-4 ${
                              index === 1 ? "right-5" : "left-5"
                            } px-3.5 py-1 rounded-full bg-[#11100E]/85 backdrop-blur-md border border-[#C9A227]/45 text-[10.5px] font-semibold uppercase tracking-[0.15em] text-zamra-gold-light`}
                          >
                            {hall.badge}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-6 flex flex-col justify-center space-y-4 sm:space-y-6 ${
                        reversed ? "lg:order-1" : ""
                      }`}
                    >
                      <div className="space-y-1.5 sm:space-y-2">
                        <div className="flex items-center gap-3">
                          <span className="font-display italic text-2xl sm:text-3xl text-zamra-gold-deep leading-none">
                            0{index + 1}
                          </span>
                          <span className="h-[1px] w-7 bg-zamra-gold/55" />
                          <p className="text-xs sm:text-sm font-medium text-zamra-gold-deep">
                            {hall.subtitle}
                          </p>
                        </div>
                        <h3 className="font-display text-2xl sm:text-4xl font-medium text-zamra-text pt-0.5">
                          {hall.name}
                        </h3>
                        <p className="hidden md:block text-sm sm:text-[15px] text-zamra-muted leading-relaxed pt-1">
                          {hall.description}
                        </p>
                      </div>

                      {/* Mobile (< sm): Clean 2+1 Bento Tiles (Zero Text Bleed or Wrap on 360px Phones!) | Desktop (>= sm): 3-Col Architectural Bar */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-0 sm:divide-x sm:divide-zamra-border sm:border-y sm:border-zamra-border sm:py-4">
                        <div className="min-w-0 rounded-lg sm:rounded-none bg-zamra-surface sm:bg-transparent border sm:border-0 border-zamra-border px-3 py-2.5 sm:p-0 sm:pr-3">
                          <div className="text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.13em] text-zamra-muted">
                            Seated
                          </div>
                          <div className="font-num text-sm min-[390px]:text-base sm:text-xl font-bold text-zamra-text mt-0.5 tracking-tight">
                            {hall.seatedCapacity}
                          </div>
                        </div>

                        <div className="min-w-0 rounded-lg sm:rounded-none bg-zamra-surface sm:bg-transparent border sm:border-0 border-zamra-border px-3 py-2.5 sm:p-0 sm:px-3">
                          <div className="text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.13em] text-zamra-muted">
                            Floating
                          </div>
                          <div className="font-num text-sm min-[390px]:text-base sm:text-xl font-bold text-zamra-text mt-0.5 tracking-tight">
                            {hall.floatingCapacity}
                          </div>
                        </div>

                        <div className="col-span-2 sm:col-span-1 min-w-0 rounded-lg sm:rounded-none bg-zamra-surface sm:bg-transparent border sm:border-0 border-zamra-border px-3 py-2 sm:p-0 sm:pl-3 flex sm:block items-center justify-between gap-2">
                          <div className="text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.13em] text-zamra-muted">
                            {hall.footprintLabel}
                          </div>
                          <div className="font-num text-sm sm:text-xl font-bold text-zamra-text sm:mt-0.5 tracking-tight text-right sm:text-left">
                            {hall.footprintOrDining}
                          </div>
                        </div>
                      </div>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5 text-xs sm:text-sm text-zamra-text">
                        {hall.highlights.map((h, hIdx) => (
                          <li
                            key={h}
                            className={`${
                              hIdx >= 2 ? "hidden sm:flex" : "flex"
                            } items-start gap-2`}
                          >
                            <span className="w-5 h-5 rounded-full bg-zamra-gold/15 text-zamra-gold-deep inline-flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3 h-3" />
                            </span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      {hall.assetFlag ? (
                        <p className="text-[11.5px] text-zamra-muted leading-relaxed">
                          {hall.assetFlag}
                        </p>
                      ) : null}

                      <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap gap-2.5 sm:gap-3">
                        <Link
                          href={`/contact?service=site-visit&space=${
                            hall.slug === "dining-hall" ? "main-hall" : hall.slug
                          }#enquiry-form`}
                          className="zamra-enquire-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full text-[#11100E] text-xs font-bold uppercase tracking-[0.14em]"
                        >
                          <span className="relative z-10">Book a Venue Tour</span>
                          <ArrowUpRight className="w-4 h-4 relative z-10" />
                        </Link>
                        <Link
                          href={`/contact?service=venue-and-events&space=${
                            hall.slug === "dining-hall" ? "main-hall" : hall.slug
                          }#enquiry-form`}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full border border-zamra-border hover:border-zamra-gold text-zamra-text text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                        >
                          <span>Enquire About Availability</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Interactive Seating Layout Explorer & Matrix (Desktop/Tablet — Hidden on Mobile to Prevent Spreadsheet Clutter) */}
      <section className="hidden md:block py-24 bg-zamra-subtle border-y border-zamra-border transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
              Seating &amp; Floorplans
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-zamra-text">
              Compare configurations side by side.
            </h2>
          </div>

          <LayoutExplorer />

          <p className="md:hidden text-xs font-semibold text-zamra-gold-deep flex items-center justify-between px-1">
            <span>Compare all hall columns</span>
            <span>Swipe table &rarr;</span>
          </p>
          <div className="rounded-[8px] bg-zamra-surface border border-zamra-border overflow-x-auto shadow-card">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="bg-[#11100E] text-zamra-gold-light text-[11px] uppercase tracking-[0.16em]">
                  <th className="py-4 px-5">Space</th>
                  <th className="py-4 px-5">Seated Capacity</th>
                  <th className="py-4 px-5">Floating Capacity</th>
                  <th className="py-4 px-5">Dining / Stalls</th>
                  <th className="py-4 px-5">Cooling &amp; Power</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zamra-border text-sm text-zamra-text">
                <tr>
                  <td className="py-4 px-5 font-semibold">Main Convention Hall</td>
                  <td className="py-4 px-5 font-num">Up to 3,500</td>
                  <td className="py-4 px-5 font-num">Up to 5,250*</td>
                  <td className="py-4 px-5">Stage + Ceremony / Conference</td>
                  <td className="py-4 px-5">Central AC + Generator Backup</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold">Pillarless Exhibition Hall</td>
                  <td className="py-4 px-5">Configurable</td>
                  <td className="py-4 px-5 font-num">5,000+ Visitors*</td>
                  <td className="py-4 px-5">Multi-Stall Exhibition Layout</td>
                  <td className="py-4 px-5">Central AC + Generator Backup</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold">Same-Level Dining Hall</td>
                  <td className="py-4 px-5">&mdash;</td>
                  <td className="py-4 px-5">Rotational Dining</td>
                  <td className="py-4 px-5 font-num">~800 Guests per Sitting</td>
                  <td className="py-4 px-5">Air-Conditioned + Step-Free</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold">The Mini Hall</td>
                  <td className="py-4 px-5 font-num">~150–250*</td>
                  <td className="py-4 px-5 italic text-zamra-muted">Compact*</td>
                  <td className="py-4 px-5">Meetings &amp; Smaller Celebrations</td>
                  <td className="py-4 px-5">Central AC + Generator Backup</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-zamra-muted">
            *Exact hall dimensions, ceiling clearance, electrical load for
            exhibition equipment, and Mini Hall seat count per layout are
            confirmed directly by our Kalamassery bookings office.
          </p>
        </div>
      </section>

      {/* 4. Metro, Bus Stands, National Highways & Landmarks Map (Desktop/Tablet) */}
      <section className="hidden md:block py-24 sm:py-28 bg-zamra-bg transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <CampusConnectivityMap
            eyebrow="Parking, Highways & Transit"
            heading="Easy access via Metro, bus stands & NH 544"
          />
        </div>
      </section>
    </>
  );
}
