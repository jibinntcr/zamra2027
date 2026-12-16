import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Camera, Check, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ROOMS_SEED, ZAMRA_BRAND } from "@/data/zamra-data";

export const metadata: Metadata = {
  title: "Suites, Bridal Rooms & Guest Accommodation",
  description:
    "On-site air-conditioned bridal and groom dressing suites, VIP speaker green rooms, locker storage, and guest accommodation enquiries at Zamra International in Kalamassery, Kochi."
};

export default function RoomsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Suites"
        eyebrow="Sanctuary Inside the Campus"
        title="Private suites & guest rooms steps from the main stage."
        subtitle="Give brides, grooms, elder family members, keynote speakers, and multi-day exhibition organisers a calm, climate-controlled space to rest, prepare, and secure valuables on-site."
        image="/img/celebrations/twilight-porte-cochere.webp"
        actions={
          <>
            <Link
              href="/contact?service=site-visit&space=rooms#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
            >
              <span>Book Private Tour</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact?service=rooms&occasion=room-stay&space=rooms#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full border border-white/25 hover:border-zamra-gold text-white text-sm font-medium transition-colors"
            >
              <span>Separate Room Enquiry</span>
            </Link>
          </>
        }
      />

      <section
        className="py-24 sm:py-32 bg-zamra-bg transition-colors"
        aria-labelledby="rooms-grid-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
                On-Site Suites &amp; Hospitality Rooms
              </span>
              <h2
                id="rooms-grid-heading"
                className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-zamra-text"
              >
                Privacy and comfort for the people at the heart of your occasion.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zamra-muted max-w-md">
              We publish strictly authentic, approved Zamra photography. Suite
              interior slots below are flagged for final approved interior
              uploads prior to launch.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ROOMS_SEED.map((room, idx) => (
              <article
                key={room.slug}
                className="rounded-2xl bg-zamra-surface border border-zamra-border shadow-card flex flex-col justify-between overflow-hidden"
              >
                <div className="p-4 pb-0">
                  <div className="rounded-xl bg-[#161615] text-white p-6 min-h-[195px] flex flex-col justify-between border border-white/10">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zamra-gold/15 text-zamra-gold-light font-medium">
                        <Camera className="w-3.5 h-3.5" />
                        <span>Approved Photo Needed</span>
                      </span>
                      <span className="font-mono text-white/40">0{idx + 1}</span>
                    </div>
                    <div className="space-y-1 pt-5">
                      <h3 className="font-display text-xl font-medium">
                        {room.photoNeededTitle}
                      </h3>
                      <p className="text-xs text-white/65 leading-relaxed">
                        {room.photoNeededSpec}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-2.5">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zamra-gold-deep">
                      {room.eyebrow}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-zamra-text">
                      {room.name}
                    </h3>
                    <p className="text-sm text-zamra-muted leading-relaxed">
                      {room.description}
                    </p>
                  </div>

                  <div className="space-y-6 pt-4 border-t border-zamra-border">
                    <ul className="space-y-2 text-xs sm:text-sm text-zamra-text">
                      {room.amenities.map((am) => (
                        <li key={am} className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-zamra-gold/15 text-zamra-gold-deep inline-flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{am}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/contact?service=rooms&occasion=${room.defaultOccasion}&space=rooms#enquiry-form`}
                      className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 rounded-full bg-[#121212] hover:bg-[#242321] text-white text-xs sm:text-[13px] font-semibold transition-colors"
                    >
                      <span>Inquire About Suites</span>
                      <ArrowUpRight className="w-4 h-4 text-zamra-gold-light" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-zamra-subtle border-t border-zamra-border transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
              Dedicated Room Booking Desk
            </span>
            <h2 className="font-display text-4xl font-medium tracking-[-0.02em] text-zamra-text">
              Enquiring exclusively about rooms—or adding suites to your event?
            </h2>
            <p className="text-sm sm:text-base text-zamra-muted leading-relaxed">
              Use our dedicated Room Enquiry option whether you are reserving
              additional guest rooms for an upcoming wedding at Zamra, booking
              organiser suites across a multi-day trade fair, or coordinating
              stays in North Kalamassery.
            </p>

            <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-5 text-xs sm:text-sm text-zamra-muted shadow-card">
              <strong className="text-zamra-text block mb-1">
                Client Pre-Launch Confirmation Item
              </strong>
              Exact room count, complimentary suite allocation bundled with Main
              Hall bookings, standalone overnight room tariff schedule, and
              check-in/check-out hours are flagged for management confirmation
              prior to publishing public room rates.
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact?service=rooms&occasion=room-stay&space=rooms#enquiry-form"
                className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
              >
                <span>Open Room Enquiry</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/919847144445?text=Hello%20Zamra%20International%2C%20I%20would%20like%20to%20enquire%20about%20rooms%20and%20bridal%2Fguest%20suites."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-[#156038] hover:bg-[#1B7746] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Room Desk</span>
              </a>
              <a
                href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full border border-zamra-border hover:border-zamra-gold text-zamra-text text-sm font-medium transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{ZAMRA_BRAND.contact.phonePrimary}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#141413] text-white p-8 border border-white/10 shadow-card space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-light">
                The On-Campus Advantage
              </span>
              <ul className="space-y-4 text-sm text-white/75">
                <li className="border-b border-white/10 pb-4">
                  <strong className="text-white block mb-1">
                    Zero Weather or Traffic Anxiety
                  </strong>
                  Step straight from the dressing suite onto the air-conditioned
                  stage wing—no last-minute transfers in Kerala rain or heat.
                </li>
                <li className="border-b border-white/10 pb-4">
                  <strong className="text-white block mb-1">
                    Built-In Lockers for Peace of Mind
                  </strong>
                  Keep bridal jewellery, ceremonial gifts, and summit laptops
                  locked safely inside private suites.
                </li>
                <li>
                  <strong className="text-white block mb-1">
                    Rest Space for Elders &amp; Children
                  </strong>
                  Give elder family members a quiet air-conditioned room during
                  day-long celebrations without leaving the campus.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
