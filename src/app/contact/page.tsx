import type { Metadata } from "next";
import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { EnquiryFormClient } from "@/components/contact/EnquiryFormClient";
import { SiteVisitTriggerButton } from "@/components/contact/SiteVisitTriggerButton";
import { ZAMRA_BRAND } from "@/data/zamra-data";
import { connectToDatabase } from "@/lib/mongodb";

export const metadata: Metadata = {
  title: "Contact, Directions & Venue Enquiries",
  description:
    "Check date availability, schedule a guided site visit, enquire about halls, event management, or guest rooms, and get Google Maps directions to Zamra International in Kalamassery, Kochi."
};

export default async function ContactPage({
  searchParams
}: {
  searchParams: Promise<{
    service?: string;
    occasion?: string;
    space?: string;
    date?: string;
    guests?: string;
  }>;
}) {
  const [resolvedParams, dbStatus] = await Promise.all([
    searchParams,
    connectToDatabase()
  ]);

  return (
    <>
      <PageHero
        breadcrumb="Contact & Enquiries"
        eyebrow="Bookings, Site Visits & Directions"
        title="Plan your occasion with our Kalamassery team."
        subtitle="Check hall or room availability, ask Zamra to organise your event, or book a private walkthrough of the Main Hall, Dining Zone, Mini Hall, and Suites."
        image="/img/webp/carousel-1.webp"
        actions={
          <>
            <SiteVisitTriggerButton label="Schedule a Site Visit" />
            <a
              href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#156038] hover:bg-[#1B7746] text-white text-xs font-bold uppercase tracking-[0.12em] transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message on WhatsApp</span>
            </a>
            <a
              href={ZAMRA_BRAND.location.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-zamra-ivory/40 text-zamra-ivory text-xs font-semibold uppercase tracking-[0.12em] transition-all"
            >
              <Navigation className="w-4 h-4 text-zamra-gold" />
              <span>Google Maps Directions</span>
            </a>
          </>
        }
      />

      <section className="py-20 sm:py-24 bg-zamra-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 5 Cols: Verified Contact Channels & Site Visit Box */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-zamra-gold-deep">
                  Direct Bookings Desk
                </span>
                <h2 className="font-display text-4xl font-semibold text-zamra-ink">
                  Reach us directly or visit in North Kalamassery.
                </h2>
                <p className="text-sm text-zamra-muted leading-relaxed">
                  Experiencing the pillarless scale of the Main Hall and
                  same-level dining floor in person makes stage and seating
                  decisions effortless.
                </p>
              </div>

              <div className="space-y-3.5">
                <div className="rounded-2xl bg-white border border-zamra-sand p-5 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-zamra-gold/15 border border-zamra-gold/35 text-zamra-gold-deep flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-widest text-zamra-gold-deep">
                      Verified Phone Desk
                    </div>
                    <a
                      href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                      className="font-display text-2xl font-bold text-zamra-ink hover:text-zamra-gold-deep block"
                    >
                      {ZAMRA_BRAND.contact.phonePrimary}
                    </a>
                    <a
                      href={`tel:${ZAMRA_BRAND.contact.phoneSecondaryTel}`}
                      className="text-xs text-zamra-muted hover:text-zamra-ink block mt-0.5"
                    >
                      {ZAMRA_BRAND.contact.phoneSecondary}{" "}
                      <span className="italic">
                        (secondary desk — queued for active-line confirmation)
                      </span>
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-zamra-sand p-5 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-zamra-gold/15 border border-zamra-gold/35 text-zamra-gold-deep flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-widest text-zamra-gold-deep">
                      Verified WhatsApp Concierge
                    </div>
                    <a
                      href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-2xl font-bold text-zamra-ink hover:text-zamra-gold-deep block"
                    >
                      {ZAMRA_BRAND.contact.phonePrimary}
                    </a>
                    <span className="text-xs text-zamra-muted">
                      Fastest channel for instant date checks &amp; floorplan PDFs
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-zamra-sand p-5 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-zamra-gold/15 border border-zamra-gold/35 text-zamra-gold-deep flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-widest text-zamra-gold-deep">
                      Official Email
                    </div>
                    <a
                      href={`mailto:${ZAMRA_BRAND.contact.email}`}
                      className="text-sm font-semibold text-zamra-ink hover:text-zamra-gold-deep block mt-0.5"
                    >
                      {ZAMRA_BRAND.contact.email}
                    </a>
                    <span className="text-xs text-zamra-muted">
                      For corporate RFPs, exhibition proposals &amp; documentation
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-zamra-sand p-5 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-zamra-gold/15 border border-zamra-gold/35 text-zamra-gold-deep flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-widest text-zamra-gold-deep">
                      Campus Address
                    </div>
                    <address className="not-italic text-sm text-zamra-ink leading-relaxed">
                      {ZAMRA_BRAND.location.line1},
                      <br />
                      {ZAMRA_BRAND.location.line2}
                      <br />
                      {ZAMRA_BRAND.location.cityPin}
                    </address>
                    <a
                      href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zamra-gold-deep hover:text-zamra-ink pt-1"
                    >
                      <span>Launch Turn-by-Turn Directions</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Site Visit Highlight Card */}
              <div className="rounded-3xl bg-zamra-obsidian text-zamra-ivory p-7 border border-zamra-gold/40 space-y-4">
                <h3 className="font-display text-2xl font-semibold text-zamra-gold-light">
                  Walk the halls before you decide
                </h3>
                <p className="text-xs sm:text-sm text-zamra-ivory/75 leading-relaxed">
                  Click below to pre-select{" "}
                  <strong className="text-white">Guided Site Visit</strong> in
                  the enquiry form so our venue manager reserves time to tour
                  the Main Hall, Dining Zone, Mini Hall, and Suites with you.
                </p>
                <SiteVisitTriggerButton
                  label="Schedule a Site Visit"
                  variant="dark"
                />
              </div>
            </div>

            {/* Right 7 Cols: MongoDB-Backed Enquiry Form */}
            <div id="enquiry-form" className="lg:col-span-7">
              <EnquiryFormClient
                dbConnected={dbStatus.connected}
                dbStatusMessage={dbStatus.statusMessage}
                initialService={resolvedParams.service || ""}
                initialOccasion={resolvedParams.occasion || ""}
                initialSpace={resolvedParams.space || "advise"}
                initialDate={resolvedParams.date || ""}
                initialGuests={resolvedParams.guests || ""}
              />
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="rounded-3xl bg-white border border-zamra-sand overflow-hidden shadow-md">
            <div className="p-5 sm:p-6 border-b border-zamra-sand flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-zamra-gold-deep block">
                  Kalamassery Location Map
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-zamra-ink">
                  GS Business Park, Near Government Medical College, HMT Colony
                </h2>
              </div>
              <a
                href={ZAMRA_BRAND.location.mapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zamra-obsidian text-zamra-gold hover:bg-zamra-walnut text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Open Full Google Map</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="h-[420px] w-full">
              <iframe
                title="Google Map of Zamra International Convention & Exhibition Centre in Kalamassery, Kochi"
                src={ZAMRA_BRAND.location.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
