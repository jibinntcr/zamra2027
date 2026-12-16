import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Camera,
  Check,
  ClipboardCheck,
  MessageCircle,
  Phone
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ROOMS_SEED, ZAMRA_BRAND } from "@/data/zamra-data";

export const metadata: Metadata = {
  title: "Rooms, Bridal Suites & Guest Accommodation",
  description:
    "On-site air-conditioned bridal and groom dressing suites, VIP speaker green rooms, locker storage, and guest accommodation enquiries at Zamra International in Kalamassery, Kochi."
};

export default function RoomsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Rooms & Suites"
        eyebrow="Sanctuary Inside the Precinct"
        title="Private suites & guest rooms steps from the main stage."
        subtitle="Give brides, grooms, elder family members, keynote speakers, and multi-day exhibition organisers a calm, climate-controlled space to rest, prepare, and secure valuables on-site."
        image="/img/webp/carousel-1.webp"
        actions={
          <>
            <Link
              href="/contact?service=rooms&occasion=room-stay&space=rooms#enquiry-form"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.12em] shadow-gold transition-all"
            >
              <BedDouble className="w-4 h-4" />
              <span>Make a Separate Room Enquiry</span>
            </Link>
            <a
              href="https://wa.me/919847144445?text=Hello%20Zamra%20International%2C%20I%20would%20like%20to%20enquire%20about%20rooms%20and%20bridal%2Fguest%20suites."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-zamra-ivory/40 text-zamra-ivory text-xs font-semibold uppercase tracking-[0.12em] transition-all"
            >
              <MessageCircle className="w-4 h-4 text-zamra-gold" />
              <span>WhatsApp Room Desk</span>
            </a>
          </>
        }
      />

      {/* Room Categories with Honest Approved-Photo-Needed Preview Flags */}
      <section className="py-24 bg-zamra-ivory" aria-labelledby="rooms-grid-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-zamra-gold-deep">
                On-Site Suites &amp; Hospitality Rooms
              </span>
              <h2
                id="rooms-grid-heading"
                className="font-display text-4xl sm:text-5xl font-semibold text-zamra-ink"
              >
                Comfort and privacy for the people at the centre of your occasion.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-zamra-muted max-w-md">
              We publish strictly authentic, approved Zamra photography. Room
              interior slots below are clearly flagged in this preview for
              approved photo upload prior to launch.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {ROOMS_SEED.map((room) => (
              <article
                key={room.slug}
                className="rounded-3xl bg-white border border-zamra-sand overflow-hidden shadow-md flex flex-col justify-between"
              >
                <div className="p-4 pb-0">
                  {/* Intentional Luxury Asset Flag Frame */}
                  <div className="rounded-2xl bg-gradient-to-br from-zamra-walnut to-zamra-obsidian border border-dashed border-zamra-gold/60 p-6 min-h-[220px] flex flex-col justify-center space-y-3 text-zamra-ivory">
                    <span className="inline-flex items-center gap-1.5 w-fit px-3 py-1 rounded-full bg-zamra-gold/20 border border-zamra-gold text-[11px] font-bold uppercase tracking-wider text-zamra-gold-light">
                      <Camera className="w-3.5 h-3.5" />
                      <span>Approved Photo Needed</span>
                    </span>
                    <h3 className="font-display text-2xl font-semibold">
                      {room.photoNeededTitle}
                    </h3>
                    <p className="text-xs text-zamra-ivory/70 leading-relaxed">
                      {room.photoNeededSpec}
                    </p>
                  </div>
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-zamra-gold-deep">
                      {room.eyebrow}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-zamra-ink">
                      {room.name}
                    </h3>
                    <p className="text-sm text-zamra-muted leading-relaxed">
                      {room.description}
                    </p>
                  </div>

                  <div className="space-y-5">
                    <ul className="space-y-2 text-xs sm:text-sm text-zamra-ink">
                      {room.amenities.map((am) => (
                        <li key={am} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-zamra-gold-deep shrink-0" />
                          <span>{am}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/contact?service=rooms&occasion=${room.defaultOccasion}&space=rooms#enquiry-form`}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-zamra-obsidian hover:bg-zamra-walnut text-zamra-gold text-xs font-bold uppercase tracking-[0.12em] transition-colors"
                    >
                      <span>Enquire About These Rooms</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Separate Room Enquiry & Pre-Launch Confirmation Callout */}
      <section className="py-20 bg-zamra-parchment border-t border-zamra-sand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-zamra-gold-deep">
              Dedicated Room Booking Desk
            </span>
            <h2 className="font-display text-4xl font-semibold text-zamra-ink">
              Enquiring exclusively about rooms—or adding suites to your event?
            </h2>
            <p className="text-sm sm:text-base text-zamra-muted leading-relaxed">
              Use our dedicated Room Enquiry option whether you are reserving
              additional guest rooms for an upcoming wedding at Zamra, booking
              organiser suites across a multi-day trade fair, or coordinating
              stays in North Kalamassery.
            </p>

            <div className="rounded-2xl bg-white border border-zamra-gold/45 p-4 flex items-start gap-3 text-xs sm:text-sm text-zamra-muted">
              <ClipboardCheck className="w-5 h-5 text-zamra-gold-deep shrink-0 mt-0.5" />
              <div>
                <strong className="text-zamra-ink block mb-0.5">
                  Client Pre-Launch Confirmation Item
                </strong>
                Exact room count, complimentary suite allocation bundled with
                Main Hall bookings, standalone overnight room tariff schedule,
                and check-in/check-out hours are flagged for management
                confirmation prior to publishing public room rates.
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact?service=rooms&occasion=room-stay&space=rooms#enquiry-form"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.12em]"
              >
                <span>Open Room Enquiry Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-zamra-ink text-zamra-ink hover:bg-zamra-obsidian hover:text-zamra-ivory text-xs font-semibold uppercase tracking-[0.12em] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>{ZAMRA_BRAND.contact.phonePrimary}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-zamra-obsidian text-zamra-ivory p-8 border border-zamra-gold/35 space-y-5">
              <h3 className="font-display text-3xl font-semibold text-zamra-gold-light">
                Why On-Site Suites Matter
              </h3>
              <ul className="space-y-4 text-sm text-zamra-ivory/80">
                <li className="border-b border-white/10 pb-3.5">
                  <strong className="text-white block">
                    Zero Weather or Traffic Anxiety
                  </strong>
                  Step straight from the dressing suite onto the air-conditioned
                  stage wing—no last-minute car transfers in Kerala rain or heat.
                </li>
                <li className="border-b border-white/10 pb-3.5">
                  <strong className="text-white block">
                    Built-In Lockers for Peace of Mind
                  </strong>
                  Keep bridal jewellery, ceremonial gifts, and summit laptops
                  locked safely inside private suites.
                </li>
                <li>
                  <strong className="text-white block">
                    Rest Space for Elders &amp; Children
                  </strong>
                  Give elder family members a quiet air-conditioned room during
                  day-long celebrations without leaving the celebration.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
