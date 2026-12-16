import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Camera, Check, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ROOMS_SEED, ZAMRA_BRAND } from "@/data/zamra-data";

export const metadata: Metadata = {
  title: "Rooms & Suites | Bridal Suites & Guest Accommodation",
  description:
    "Explore on-site air-conditioned bridal and groom dressing suites, guest rooms, and VIP green rooms at Zamra International in North Kalamassery, Kochi."
};

export default function RoomsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Rooms & Suites"
        eyebrow="On-Site Rooms & Bridal Suites"
        title="Bridal suites and guest rooms right at the venue."
        subtitle="Private air-conditioned dressing suites with lockers near the main stage for brides, grooms, and speakers, plus on-site guest rooms for family members and event guests."
        image="/img/celebrations/twilight-porte-cochere.webp"
        actions={
          <>
            <Link
              href="/contact?service=site-visit&space=rooms#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
            >
              <span>Book a Venue Tour</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact?service=rooms&occasion=room-stay&space=rooms#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full border border-white/25 hover:border-zamra-gold text-white text-sm font-medium transition-colors"
            >
              <span>Enquire About Availability</span>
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
                Bridal Suites, Guest Rooms &amp; Green Rooms
              </span>
              <h2
                id="rooms-grid-heading"
                className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-zamra-text"
              >
                Comfortable on-site rooms for families, guests and organisers
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zamra-muted max-w-md">
              We publish only real, approved Zamra photos. Interior photos for
              our suites and guest rooms are flagged below for upload before
              launch.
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
                      <span>Enquire About Availability</span>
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
              Room &amp; Suite Enquiries
            </span>
            <h2 className="font-display text-4xl font-medium tracking-[-0.02em] text-zamra-text">
              Ask about bridal suites or guest rooms for your event
            </h2>
            <p className="text-sm sm:text-base text-zamra-muted leading-relaxed">
              Contact our team to reserve guest rooms alongside a wedding or
              conference at Zamra, ask about bridal suite access, or check room
              availability for multi-day exhibitions in North Kalamassery.
            </p>

            <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-5 text-xs sm:text-sm text-zamra-muted shadow-card">
              <strong className="text-zamra-text block mb-1">
                Details Pending Confirmation
              </strong>
              Total room count, whether suites are included with hall bookings
              or booked separately, overnight room rates, standalone room
              bookings, and check-in/check-out times are flagged for Zamra’s
              confirmation before publishing.
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact?service=rooms&occasion=room-stay&space=rooms#enquiry-form"
                className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
              >
                <span>Enquire About Availability</span>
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
                Why On-Site Rooms Help
              </span>
              <ul className="space-y-4 text-sm text-white/75">
                <li className="border-b border-white/10 pb-4">
                  <strong className="text-white block mb-1">
                    No Travel Delays on Event Day
                  </strong>
                  Walk straight from the dressing suite to the air-conditioned
                  stage area without dealing with traffic or rain.
                </li>
                <li className="border-b border-white/10 pb-4">
                  <strong className="text-white block mb-1">
                    Built-In Lockers in Suites
                  </strong>
                  Store wedding jewellery, gifts, or event equipment safely
                  inside private lockable suites.
                </li>
                <li>
                  <strong className="text-white block mb-1">
                    Quiet Rest Space for Elders &amp; Children
                  </strong>
                  Give family elders and young children a comfortable room on
                  campus to rest during full-day celebrations.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
