import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Car,
  Check,
  Navigation,
  Plane,
  Train,
  Zap
} from "lucide-react";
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
        image="/img/webp/gallery-05.webp"
        actions={
          <>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.12em] shadow-gold transition-all"
            >
              <span>Check Hall Availability</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-zamra-ivory/40 text-zamra-ivory text-xs font-semibold uppercase tracking-[0.12em] transition-all"
            >
              <span>Schedule a Guided Walkthrough</span>
            </Link>
          </>
        }
      />

      {/* 1. Alternating Architectural Hall Showcases */}
      <section className="py-20 sm:py-24 bg-zamra-ivory" aria-labelledby="spaces-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-zamra-gold-deep">
              Our Spaces
            </span>
            <h2
              id="spaces-heading"
              className="font-display text-4xl sm:text-5xl font-semibold text-zamra-ink"
            >
              Every gathering sized with intention.
            </h2>
          </div>

          <div className="space-y-12">
            {HALLS_SEED.map((hall, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={hall.slug}
                  id={hall.slug}
                  className="rounded-3xl bg-white border border-zamra-sand overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div
                      className={`lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] bg-zamra-obsidian ${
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
                      <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-zamra-obsidian/85 backdrop-blur-md border border-zamra-gold/40 text-[11px] font-bold uppercase tracking-widest text-zamra-gold">
                        {hall.badge}
                      </span>
                    </div>

                    <div
                      className={`lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6 ${
                        reversed ? "lg:order-1" : ""
                      }`}
                    >
                      <div className="space-y-2">
                        <h3 className="font-display text-3xl sm:text-4xl font-semibold text-zamra-ink">
                          {hall.name}
                        </h3>
                        <p className="text-sm font-semibold text-zamra-gold-deep">
                          {hall.subtitle}
                        </p>
                        <p className="text-sm sm:text-base text-zamra-muted leading-relaxed pt-1">
                          {hall.description}
                        </p>
                      </div>

                      {hall.assetFlag ? (
                        <div className="flex items-start gap-2.5 rounded-xl bg-amber-50 border border-zamra-gold/45 p-3.5 text-xs text-amber-900 font-medium">
                          <Camera className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                          <span>{hall.assetFlag}</span>
                        </div>
                      ) : null}

                      {/* Capacity Mini Grid */}
                      <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-zamra-ivory border border-zamra-sand">
                        <div>
                          <div className="text-[11px] uppercase tracking-wider text-zamra-muted font-semibold">
                            Seated
                          </div>
                          <div className="font-display text-xl sm:text-2xl font-bold text-zamra-ink">
                            {hall.seatedCapacity}
                          </div>
                        </div>
                        <div>
                          <div className="text-[11px] uppercase tracking-wider text-zamra-muted font-semibold">
                            Floating
                          </div>
                          <div className="font-display text-xl sm:text-2xl font-bold text-zamra-ink">
                            {hall.floatingCapacity}
                          </div>
                        </div>
                        <div>
                          <div className="text-[11px] uppercase tracking-wider text-zamra-muted font-semibold">
                            {hall.footprintLabel}
                          </div>
                          <div className="font-display text-xl sm:text-2xl font-bold text-zamra-ink">
                            {hall.footprintOrDining}
                          </div>
                        </div>
                      </div>

                      {/* Key Features */}
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-zamra-ink">
                        {hall.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <Check className="w-4 h-4 text-zamra-gold-deep shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <Link
                          href={`/contact?service=venue-and-events&space=${
                            hall.slug === "dining-hall" ? "main-hall" : hall.slug
                          }#enquiry-form`}
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zamra-obsidian hover:bg-zamra-walnut text-zamra-gold text-xs font-bold uppercase tracking-[0.12em] transition-colors"
                        >
                          <span>
                            {hall.slug === "main-hall"
                              ? "Enquire Main Hall"
                              : hall.slug === "exhibition-hall"
                              ? "Enquire Exhibition Floor"
                              : hall.slug === "dining-hall"
                              ? "Enquire Banquet Dining"
                              : "Enquire Mini Hall"}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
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
      <section className="py-20 bg-zamra-parchment border-y border-zamra-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-zamra-gold-deep">
              Seating &amp; Floorplans
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-zamra-ink">
              Compare configurations side by side.
            </h2>
          </div>

          <LayoutExplorer />

          <p className="md:hidden text-xs font-semibold text-zamra-gold-deep flex items-center justify-between px-1">
            <span>Compare all hall columns</span>
            <span>Swipe table &rarr;</span>
          </p>
          <div className="rounded-2xl bg-white border border-zamra-sand overflow-x-auto shadow-sm">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="bg-zamra-obsidian text-zamra-gold text-xs uppercase tracking-wider">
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
      <section className="py-24 bg-zamra-obsidian text-zamra-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-zamra-gold">
              Parking &amp; Connectivity
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold">
              Campus-scale parking in Kochi’s northern institutional hub.
            </h2>
            <p className="text-zamra-ivory/75 text-sm sm:text-base leading-relaxed">
              Situated inside GS Business Park near Government Medical College,
              HMT Colony, Zamra spares your guests congested downtown bottlenecks
              while connecting effortlessly to Metro, highway, and airport
              corridors.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl bg-white/[0.04] border border-zamra-gold/25 p-5 space-y-2">
                <Car className="w-5 h-5 text-zamra-gold" />
                <h3 className="font-display text-2xl font-semibold">
                  500+ Cars &amp; 250 Bikes
                </h3>
                <p className="text-xs text-zamra-ivory/70 leading-relaxed">
                  Complimentary paved on-site parking with coach bus turning bays
                  and valet support.
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.04] border border-zamra-gold/25 p-5 space-y-2">
                <Zap className="w-5 h-5 text-zamra-gold" />
                <h3 className="font-display text-2xl font-semibold">
                  Automatic Power Backup
                </h3>
                <p className="text-xs text-zamra-ivory/70 leading-relaxed">
                  High-capacity diesel generator redundancy for continuous HVAC,
                  sound, and booth power.
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.04] border border-zamra-gold/25 p-5 space-y-2">
                <Train className="w-5 h-5 text-zamra-gold" />
                <h3 className="font-display text-2xl font-semibold">
                  Metro &amp; NH 544 Access
                </h3>
                <p className="text-xs text-zamra-ivory/70 leading-relaxed">
                  Minutes from Kalamassery Metro Station, CUSAT, NUALS Junction,
                  and the Edappally–Aluva corridor.
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.04] border border-zamra-gold/25 p-5 space-y-2">
                <Plane className="w-5 h-5 text-zamra-gold" />
                <h3 className="font-display text-2xl font-semibold">
                  Airport Approach
                </h3>
                <p className="text-xs text-zamra-ivory/70 leading-relaxed">
                  Direct northern approach from Cochin International Airport (COK)
                  for outstation guests &amp; exhibitors.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-zamra-gold/35 shadow-luxe">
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
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.12em] transition-all"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Google Maps Directions</span>
              </a>
              <Link
                href="/contact?service=site-visit#enquiry-form"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-zamra-gold/40 hover:border-zamra-gold text-zamra-ivory text-xs font-semibold uppercase tracking-[0.12em] transition-all"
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
