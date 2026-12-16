import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { LayoutExplorer } from "@/components/venue/LayoutExplorer";
import { HALLS_SEED, ZAMRA_BRAND } from "@/data/zamra-data";

export const metadata: Metadata = {
  title: "The Venue, Hall Capacities & Kalamassery Access",
  description:
    "Explore Zamra International’s Main Convention Hall (up to 3,500 seated / 5,250 floating), Pillarless Exhibition Floor, 800-seat Banquet Dining Zone, Mini Hall, and 500+ car parking in Kalamassery, Kochi."
};

export default function VenuePage() {
  return (
    <>
      <PageHero
        breadcrumb="The Venue"
        eyebrow="Spaces, Capacities & Infrastructure"
        title="Architectural scale engineered around guest comfort."
        subtitle="Four adaptable air-conditioned spaces within one single-level precinct in North Kalamassery—featuring pillar-free sightlines, heavy-duty generator backup, and parking for 500+ cars."
        image="/img/celebrations/chandelier-aisle-arch.webp"
        actions={
          <>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.15em] transition-colors"
            >
              <span>Check Hall Availability</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-[4px] border border-white/25 hover:border-zamra-gold text-zamra-ivory text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
            >
              <span>Schedule a Guided Walkthrough</span>
            </Link>
          </>
        }
      />

      {/* 1. Editorial Architectural Hall Showcases */}
      <section
        className="py-24 sm:py-32 bg-zamra-ivory"
        aria-labelledby="spaces-heading"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          <div className="pb-12 border-b border-zamra-sand mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-zamra-gold-deep">
                <span className="w-7 h-px bg-zamra-gold-deep" />
                <span>Our Four Spaces</span>
              </div>
              <h2
                id="spaces-heading"
                className="font-display text-4xl sm:text-5xl font-medium text-zamra-ink"
              >
                Every gathering sized with intention.
              </h2>
            </div>
            <p className="text-sm text-zamra-muted max-w-md">
              All primary spaces connect on a single step-free ground level
              supported by central climate control and 100% power redundancy.
            </p>
          </div>

          <div className="divide-y divide-zamra-sand">
            {HALLS_SEED.map((hall, index) => {
              const reversed = index % 2 === 1;
              const ctaLabel =
                hall.slug === "main-hall"
                  ? "Inquire Main Hall"
                  : hall.slug === "exhibition-hall"
                  ? "Inquire Exhibition Floor"
                  : hall.slug === "dining-hall"
                  ? "Inquire Banquet Dining"
                  : "Inquire Mini Hall";
              return (
                <article
                  key={hall.slug}
                  id={hall.slug}
                  className="py-16 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                >
                  <div
                    className={`lg:col-span-6 relative aspect-[16/10] rounded-[6px] overflow-hidden bg-zamra-obsidian border border-zamra-sand ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={hall.image}
                      alt={`${hall.name} at Zamra International Kalamassery`}
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      reversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep">
                        {hall.badge}
                      </div>
                      <h3 className="font-display text-3xl sm:text-4xl font-medium text-zamra-ink">
                        {hall.name}
                      </h3>
                      <p className="text-sm font-medium text-zamra-ink/80">
                        {hall.subtitle}
                      </p>
                      <p className="text-sm sm:text-[15px] text-zamra-muted leading-relaxed pt-1">
                        {hall.description}
                      </p>
                    </div>

                    {/* Hairline Capacity Metrics */}
                    <div className="grid grid-cols-3 divide-x divide-zamra-sand border-y border-zamra-sand py-4">
                      <div className="pr-3">
                        <div className="text-[10px] uppercase tracking-[0.16em] text-zamra-muted font-semibold">
                          Seated
                        </div>
                        <div className="font-display text-xl sm:text-2xl font-semibold text-zamra-ink mt-1">
                          {hall.seatedCapacity}
                        </div>
                      </div>
                      <div className="px-3.5">
                        <div className="text-[10px] uppercase tracking-[0.16em] text-zamra-muted font-semibold">
                          Floating
                        </div>
                        <div className="font-display text-xl sm:text-2xl font-semibold text-zamra-ink mt-1">
                          {hall.floatingCapacity}
                        </div>
                      </div>
                      <div className="pl-3.5">
                        <div className="text-[10px] uppercase tracking-[0.16em] text-zamra-muted font-semibold">
                          {hall.footprintLabel}
                        </div>
                        <div className="font-display text-xl sm:text-2xl font-semibold text-zamra-ink mt-1">
                          {hall.footprintOrDining}
                        </div>
                      </div>
                    </div>

                    {/* Clean Bullet Matrix */}
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-zamra-ink">
                      {hall.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-zamra-gold-deep shrink-0 mt-1.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {hall.assetFlag ? (
                      <p className="text-xs text-zamra-muted border-l-2 border-zamra-gold pl-3.5 py-0.5">
                        {hall.assetFlag}
                      </p>
                    ) : null}

                    <div className="pt-1">
                      <Link
                        href={`/contact?service=venue-and-events&space=${
                          hall.slug === "dining-hall" ? "main-hall" : hall.slug
                        }#enquiry-form`}
                        className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-[4px] bg-zamra-obsidian hover:bg-zamra-walnut text-zamra-ivory text-xs font-bold uppercase tracking-[0.15em] transition-colors"
                      >
                        <span>{ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4 text-zamra-gold" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Interactive Seating Layout Explorer & Matrix */}
      <section className="py-24 bg-zamra-parchment border-y border-zamra-sand">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-zamra-gold-deep">
              <span className="w-7 h-px bg-zamra-gold-deep" />
              <span>Seating &amp; Floorplans</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-zamra-ink">
              Compare configurations side by side.
            </h2>
          </div>

          <LayoutExplorer />

          <p className="md:hidden text-xs font-semibold text-zamra-gold-deep flex items-center justify-between px-1">
            <span>Compare all hall columns</span>
            <span>Swipe table &rarr;</span>
          </p>
          <div className="rounded-[6px] bg-white border border-zamra-sand overflow-x-auto">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="bg-zamra-obsidian text-zamra-gold text-[11px] uppercase tracking-[0.15em]">
                  <th className="py-4 px-5">Space</th>
                  <th className="py-4 px-5">Theatre / Seated</th>
                  <th className="py-4 px-5">Floating / Reception</th>
                  <th className="py-4 px-5">Banquet / Stalls</th>
                  <th className="py-4 px-5">Climate &amp; Power</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zamra-sand text-sm text-zamra-ink">
                <tr className="hover:bg-zamra-ivory/60">
                  <td className="py-4 px-5 font-semibold">Main Convention Hall</td>
                  <td className="py-4 px-5">Up to 3,500</td>
                  <td className="py-4 px-5">Up to 5,250</td>
                  <td className="py-4 px-5">Custom Stage + Banquet</td>
                  <td className="py-4 px-5">100% Central AC + Gen Backup</td>
                </tr>
                <tr className="hover:bg-zamra-ivory/60">
                  <td className="py-4 px-5 font-semibold">Pillarless Exhibition Floor</td>
                  <td className="py-4 px-5">Configurable</td>
                  <td className="py-4 px-5">5,000+ Footfall</td>
                  <td className="py-4 px-5">Multi-Stall B2B Pavilion Grid</td>
                  <td className="py-4 px-5">100% Central AC + Booth Power</td>
                </tr>
                <tr className="hover:bg-zamra-ivory/60">
                  <td className="py-4 px-5 font-semibold">Same-Level Dining Zone</td>
                  <td className="py-4 px-5">&mdash;</td>
                  <td className="py-4 px-5">Continuous Rotation</td>
                  <td className="py-4 px-5">~800 Guests / Sitting</td>
                  <td className="py-4 px-5">Air-Conditioned + Buffet Pergolas</td>
                </tr>
                <tr className="hover:bg-zamra-ivory/60">
                  <td className="py-4 px-5 font-semibold">The Mini Hall</td>
                  <td className="py-4 px-5 italic text-zamra-muted">Confirming exact cap*</td>
                  <td className="py-4 px-5 italic text-zamra-muted">Confirming exact cap*</td>
                  <td className="py-4 px-5">Boardroom / Boutique Stage</td>
                  <td className="py-4 px-5">100% AC + Gen Backup</td>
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
      <section className="py-24 sm:py-32 bg-zamra-obsidian text-zamra-ivory">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-zamra-gold">
                <span className="w-7 h-px bg-zamra-gold" />
                <span>Parking &amp; Connectivity</span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-medium leading-[1.06]">
                Campus-scale parking in Kochi’s northern institutional hub.
              </h2>
              <p className="text-zamra-ivory/70 text-sm sm:text-base leading-relaxed">
                Situated inside GS Business Park near Government Medical
                College, HMT Colony, Zamra spares your guests congested
                city-centre bottlenecks while connecting effortlessly to Metro,
                highway, and airport corridors.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/10 pt-8">
              {[
                {
                  tag: "01 / FORECOURT",
                  title: "500+ Cars & 250 Bikes",
                  desc: "Complimentary paved on-site parking with coach bus turning bays and valet supervision."
                },
                {
                  tag: "02 / REDUNDANCY",
                  title: "Automatic Power Backup",
                  desc: "High-capacity diesel generator redundancy for continuous HVAC, sound, and booth power."
                },
                {
                  tag: "03 / CORRIDOR",
                  title: "Metro & NH 544 Access",
                  desc: "Minutes from Kalamassery Metro Station, CUSAT, NUALS Junction, and Edappally–Aluva highway."
                },
                {
                  tag: "04 / NATIONAL",
                  title: "COK Airport Approach",
                  desc: "Direct northern approach from Cochin International Airport for outstation guests & exhibitors."
                }
              ].map((item) => (
                <div key={item.tag} className="space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-zamra-gold">
                    {item.tag}
                  </div>
                  <h3 className="font-display text-2xl font-medium text-zamra-ivory">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zamra-ivory/65 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="relative aspect-[16/10] rounded-[6px] overflow-hidden border border-white/15">
              <Image
                src="/img/webp/carousel-1.webp"
                alt="Illuminated evening facade and paved parking forecourt at Zamra International"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.15em] transition-colors"
              >
                <span>Google Maps Directions</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                href="/contact?service=site-visit#enquiry-form"
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-[4px] border border-white/25 hover:border-zamra-gold text-zamra-ivory text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
              >
                <span>Schedule a Site Visit</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
