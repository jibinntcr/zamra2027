import { VenueStructuredData } from "@/components/VenueStructuredData";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Info,
  Phone,
  ShieldCheck
} from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { PageHero } from "@/components/PageHero";
import { ROOMS_SEED, ZAMRA_BRAND } from "@/data/zamra-data";

export const metadata = pageMetadata(
  "/rooms",
  "Bridal Dressing & VIP Green Rooms in Kochi | Zamra International",
  "Explore stage-side air-conditioned bridal and groom dressing rooms with built-in lockers, plus backstage VIP speaker green rooms at Zamra International in Kalamassery, Kochi.",
  {
    url: "/img/zamra-social-preview-2027.jpg",
    width: 1200,
    height: 630,
    alt: "Stage-side bridal dressing and VIP green rooms at Zamra International in Kalamassery, Kochi"
  },
  [
    "bridal dressing room convention centre Kochi",
    "VIP green rooms auditorium Kerala",
    "wedding venue with bridal suite lockers Kochi",
    "conference backstage green rooms Ernakulam"
  ]
);

export default function RoomsPage() {
  return (
    <>
      <VenueStructuredData
        breadcrumbs={[
          { name: "Bridal Dressing & VIP Green Rooms", path: "/rooms" }
        ]}
      />
      <PageHero
        breadcrumb="Dressing & Green Rooms"
        eyebrow="Event-Day Backstage Facilities"
        title="Stage-side bridal dressing and VIP green rooms."
        subtitle="Air-conditioned dressing and green rooms with built-in lockers near the main stage—provided for brides, grooms, keynote speakers, and performers during events at Zamra."
        image="/img/celebrations/zamra-grand-facade-4k.webp"
        imageAlt="Full twilight view of Zamra International facade and porte-cochère entrance in Kalamassery, Kochi"
        actions={
          <>
            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="zamra-enquire-btn inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full text-[#11100E] text-xs font-bold uppercase tracking-[0.15em]"
            >
              <span className="relative z-10">Book a Venue Tour</span>
              <ArrowUpRight className="w-4 h-4 relative z-10" />
            </Link>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full border border-white/25 hover:border-zamra-gold text-white text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
            >
              <span>Enquire About Availability</span>
            </Link>
          </>
        }
      />

      <section
        className="py-10 sm:py-24 lg:py-32 bg-zamra-bg transition-colors"
        aria-labelledby="rooms-grid-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-7 sm:space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
            <div className="max-w-2xl space-y-2 sm:space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
                Event-Day Preparation &amp; Backstage Hospitality
              </span>
              <h2
                id="rooms-grid-heading"
                className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-zamra-text"
              >
                Air-conditioned dressing and green rooms beside the stage
              </h2>
            </div>
            <p className="hidden md:block text-xs sm:text-sm text-zamra-muted max-w-md">
              Zamra International is a dedicated convention and exhibition
              centre. Dressing and green rooms are provided for event-day
              preparation alongside hall bookings (no hotel or overnight guest
              accommodation).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {ROOMS_SEED.map((room, idx) => (
              <article
                key={room.slug}
                className="rounded-t-[84px] rounded-b-[26px] bg-zamra-surface border border-[#C9A227]/35 shadow-card flex flex-col justify-between overflow-hidden"
              >
                <div className="p-4 sm:p-5 pb-0">
                  <div className="rounded-t-[72px] rounded-b-[18px] bg-[#11100E] zamra-jaali-pattern text-white px-6 pt-8 pb-6 min-h-[195px] flex flex-col justify-between border border-[#C9A227]/35">
                    <div className="flex items-center justify-center sm:justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-zamra-gold/15 border border-zamra-gold/35 text-zamra-gold-light text-[10.5px] font-semibold uppercase tracking-[0.14em]">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Stage-Side Backstage Room 0{idx + 1}</span>
                      </span>
                    </div>
                    <div className="space-y-1.5 pt-5 text-center sm:text-left">
                      <h3 className="font-display text-xl sm:text-2xl font-medium">
                        {room.photoNeededTitle}
                      </h3>
                      <p className="text-xs text-white/70 leading-relaxed">
                        {room.photoNeededSpec}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-8 flex-1 flex flex-col justify-between space-y-5 sm:space-y-6">
                  <div className="space-y-2.5">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zamra-gold-deep">
                      {room.eyebrow}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-zamra-text">
                      {room.name}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-zamra-muted leading-relaxed">
                      {room.description}
                    </p>
                  </div>

                  <div className="space-y-6 pt-4 border-t border-zamra-border">
                    <ul className="space-y-2.5 text-xs sm:text-sm text-zamra-text">
                      {room.amenities.map((am) => (
                        <li key={am} className="flex items-center gap-2.5">
                          <span className="w-5 h-5 rounded-full bg-zamra-gold/15 text-zamra-gold-deep inline-flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{am}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/contact?occasion=${room.defaultOccasion}#enquiry-form`}
                      className="zamra-enquire-btn w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 rounded-full text-[#11100E] text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] whitespace-nowrap"
                    >
                      <span className="relative z-10">Enquire About Availability</span>
                      <ArrowUpRight className="w-4 h-4 relative z-10 shrink-0" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Convention Centre Clarification Card */}
          <div className="rounded-2xl bg-zamra-subtle border border-zamra-border p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-3.5 max-w-3xl">
              <span className="w-10 h-10 rounded-full bg-zamra-gold/15 text-zamra-gold-deep inline-flex items-center justify-center shrink-0 mt-0.5">
                <Info className="w-5 h-5" />
              </span>
              <div className="space-y-1.5">
                <h3 className="font-display text-xl sm:text-2xl font-medium text-zamra-text">
                  Dedicated Convention &amp; Exhibition Venue Facility
                </h3>
                <p className="text-xs sm:text-sm text-zamra-muted leading-relaxed">
                  Zamra International provides air-conditioned dressing and
                  green rooms (typically 2 main stage-side AC rooms with locker
                  storage) exclusively for event-day preparation during booked
                  functions. For overnight outstation hotel stays, business and
                  family hotels are conveniently reachable along the Kalamassery
                  and NH 544 corridor.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto shrink-0">
              <a
                href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
                className="w-[46px] h-[46px] rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white inline-flex items-center justify-center shrink-0 transition-all hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5" />
              </a>
              <a
                href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-zamra-text text-xs sm:text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4 text-zamra-gold-deep" />
                <span className="font-num">{ZAMRA_BRAND.contact.phonePrimary}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
