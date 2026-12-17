import { VenueStructuredData } from "@/components/VenueStructuredData";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { LayoutExplorer } from "@/components/venue/LayoutExplorer";
import { HALLS_SEED, ZAMRA_BRAND } from "@/data/zamra-data";

export const metadata = pageMetadata(
  "/venue",
  "Pillarless Convention Halls in Kochi | Zamra",
  "Tour Zamra’s pillarless halls in North Kalamassery, Kochi. The auditorium seats 3,500, with same-level dining for about 800 and parking for 500+ cars.",
  { url: "/img/celebrations/chandelier-aisle-arch.webp", alt: "Ceremonial aisle and stage in Zamra’s pillarless main convention hall" }
);

export default function VenuePage() {
  return (
    <>
      <VenueStructuredData />
      <PageHero
        breadcrumb="Venue"
        eyebrow="Halls, Capacities & Facilities"
        title="Spacious, air-conditioned halls on one ground level."
        subtitle="Four adaptable spaces in North Kalamassery—with pillarless views, step-free dining, generator power backup, and on-site parking for 500+ cars."
        image="/img/celebrations/chandelier-aisle-arch.webp"
        imageAlt="Ceremonial aisle and stage in Zamra’s pillarless main convention hall"
        actions={
          <>
            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
            >
              <span>Book a Venue Tour</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full border border-white/25 hover:border-zamra-gold text-white text-sm font-medium transition-colors"
            >
              <span>Enquire About Availability</span>
            </Link>
          </>
        }
      />

      {/* 1. Modular Hall Showcases */}
      <section
        className="py-24 sm:py-32 bg-zamra-bg transition-colors"
        aria-labelledby="spaces-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
                Our Four Spaces
              </span>
              <h2
                id="spaces-heading"
                className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-zamra-text"
              >
                Spaces for large and smaller occasions
              </h2>
            </div>
            <p className="text-sm text-zamra-muted max-w-md">
              All main spaces connect on a single step-free ground floor with
              central air conditioning and generator power backup.
            </p>
          </div>

          <div className="space-y-10">
            {HALLS_SEED.map((hall, index) => {
              const reversed = index % 2 === 1;
              const ctaLabel = "Book a Venue Tour";
              return (
                <article
                  key={hall.slug}
                  id={hall.slug}
                  className="rounded-2xl bg-zamra-surface border border-zamra-border overflow-hidden shadow-card hover:shadow-card-hover transition-shadow"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div
                      className={`lg:col-span-6 relative min-h-[280px] sm:min-h-[380px] bg-[#121212] ${
                        reversed ? "lg:order-2" : ""
                      }`}
                    >
                      <Image
                        src={hall.image}
                        alt={`${hall.name} at Zamra International Kalamassery`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-xs font-medium text-zamra-gold-light">
                        {hall.badge}
                      </span>
                    </div>

                    <div
                      className={`lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6 ${
                        reversed ? "lg:order-1" : ""
                      }`}
                    >
                      <div className="space-y-2">
                        <h3 className="font-display text-3xl sm:text-4xl font-medium text-zamra-text">
                          {hall.name}
                        </h3>
                        <p className="text-sm font-medium text-zamra-gold-deep">
                          {hall.subtitle}
                        </p>
                        <p className="text-sm sm:text-[15px] text-zamra-muted leading-relaxed pt-1">
                          {hall.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div className="rounded-xl bg-zamra-subtle border border-zamra-border p-3.5">
                          <div className="text-[11px] text-zamra-muted font-medium">
                            Seated
                          </div>
                          <div className="font-num text-lg sm:text-xl font-bold text-zamra-text mt-0.5 tracking-tight">
                            {hall.seatedCapacity}
                          </div>
                        </div>
                        <div className="rounded-xl bg-zamra-subtle border border-zamra-border p-3.5">
                          <div className="text-[11px] text-zamra-muted font-medium">
                            Floating
                          </div>
                          <div className="font-num text-lg sm:text-xl font-bold text-zamra-text mt-0.5 tracking-tight">
                            {hall.floatingCapacity}
                          </div>
                        </div>
                        <div className="rounded-xl bg-zamra-subtle border border-zamra-border p-3.5">
                          <div className="text-[11px] text-zamra-muted font-medium">
                            {hall.footprintLabel}
                          </div>
                          <div className="font-num text-lg sm:text-xl font-bold text-zamra-text mt-0.5 tracking-tight">
                            {hall.footprintOrDining}
                          </div>
                        </div>
                      </div>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-zamra-text">
                        {hall.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <span className="w-5 h-5 rounded-full bg-zamra-gold/15 text-zamra-gold-deep inline-flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3 h-3" />
                            </span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      {hall.assetFlag ? (
                        <p className="text-xs text-zamra-muted rounded-xl bg-zamra-subtle border border-zamra-border p-3.5">
                          {hall.assetFlag}
                        </p>
                      ) : null}

                      <div className="pt-1 flex flex-wrap gap-3">
                        <Link
                          href={`/contact?service=site-visit&space=${
                            hall.slug === "dining-hall" ? "main-hall" : hall.slug
                          }#enquiry-form`}
                          className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-[13px] font-semibold shadow-gold transition-all"
                        >
                          <span>{ctaLabel}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/contact?service=venue-and-events&space=${
                            hall.slug === "dining-hall" ? "main-hall" : hall.slug
                          }#enquiry-form`}
                          className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-full border border-zamra-border hover:border-zamra-gold text-zamra-text text-[13px] font-medium transition-colors"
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

      {/* 2. Interactive Seating Layout Explorer & Matrix */}
      <section className="py-24 bg-zamra-subtle border-y border-zamra-border transition-colors">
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
          <div className="rounded-2xl bg-zamra-surface border border-zamra-border overflow-x-auto shadow-card">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="bg-[#121212] text-zamra-gold-light text-xs uppercase tracking-wider">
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
                  <td className="py-4 px-5">Up to 3,500</td>
                  <td className="py-4 px-5">Up to 5,250*</td>
                  <td className="py-4 px-5">Stage + Ceremony / Conference</td>
                  <td className="py-4 px-5">Central AC + Generator Backup</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold">Pillarless Exhibition Hall</td>
                  <td className="py-4 px-5">Configurable</td>
                  <td className="py-4 px-5">5,000+ Visitors*</td>
                  <td className="py-4 px-5">Multi-Stall Exhibition Layout</td>
                  <td className="py-4 px-5">Central AC + Generator Backup</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold">Same-Level Dining Hall</td>
                  <td className="py-4 px-5">&mdash;</td>
                  <td className="py-4 px-5">Rotational Dining</td>
                  <td className="py-4 px-5">~800 Guests per Sitting</td>
                  <td className="py-4 px-5">Air-Conditioned + Step-Free</td>
                </tr>
                <tr>
                  <td className="py-4 px-5 font-semibold">The Mini Hall</td>
                  <td className="py-4 px-5">~150–250*</td>
                  <td className="py-4 px-5 italic text-zamra-muted">Compact*</td>
                  <td className="py-4 px-5">Meetings &amp; Smaller Celebrations</td>
                  <td className="py-4 px-5">Central AC + Generator Backup</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-zamra-muted">
            *Launch Verification Note: Exact per-hall square footage, ceiling clearance, kVA load for heavy exhibition machinery, and Mini Hall seat count are queued on the client pre-launch confirmation checklist.
          </p>
        </div>
      </section>

      {/* 3. Parking, Utilities & Kalamassery Transit Connectivity */}
      <section className="py-24 sm:py-32 bg-[#121212] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-light">
                Parking &amp; Connectivity
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-medium leading-[1.08]">
                Easy parking and access in North Kalamassery.
              </h2>
              <p className="text-white/75 text-sm sm:text-base leading-relaxed">
                Located inside GS Business Park near Government Medical College,
                HMT Colony, Zamra avoids busy city-centre traffic while staying
                well connected to the Metro, NH 544, and Cochin Airport.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: "500+ Cars & 250 Bikes",
                  desc: "Complimentary paved on-site parking with coach bus turning bays and valet supervision."
                },
                {
                  title: "Automatic Power Backup",
                  desc: "High-capacity diesel generator redundancy for continuous HVAC, sound, and booth power."
                },
                {
                  title: "Metro & NH 544 Access",
                  desc: "Minutes from Kalamassery Metro Station, CUSAT, NUALS Junction, and Edappally–Aluva highway."
                },
                {
                  title: "COK Airport Approach",
                  desc: "Direct northern approach from Cochin International Airport for outstation guests & exhibitors."
                }
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 space-y-1.5"
                >
                  <h3 className="font-display text-xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/65 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 shadow-glass">
              <Image
                src="/img/webp/carousel-1.webp"
                alt="Illuminated evening facade and paved parking forecourt at Zamra International"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
              >
                <span>Google Maps Directions</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                href="/contact?service=site-visit#enquiry-form"
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full border border-white/25 hover:border-zamra-gold text-white text-sm font-medium transition-colors"
              >
                <span>Book a Venue Tour</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
