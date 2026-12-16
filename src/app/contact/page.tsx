import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SocialIconLinks, WhatsAppIcon } from "@/components/SocialIcons";
import { EnquiryFormClient } from "@/components/contact/EnquiryFormClient";
import { SiteVisitTriggerButton } from "@/components/contact/SiteVisitTriggerButton";
import { ZAMRA_BRAND } from "@/data/zamra-data";
import { connectToDatabase } from "@/lib/mongodb";

export const metadata: Metadata = {
  title: "Contact, Private Tours & Venue Enquiries",
  description:
    "Book a private campus walkthrough, check date availability, enquire about halls, event management, or guest suites, and get Google Maps directions to Zamra International in Kalamassery, Kochi."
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
        breadcrumb="Contact"
        eyebrow="Private Tours, Bookings & Directions"
        title="Plan your occasion with our Kalamassery team."
        subtitle="Book a private walkthrough of the Main Hall, Banquet Floor, Mini Hall, and Suites, or check date availability and request an event proposal."
        image="/img/webp/carousel-1.webp"
        actions={
          <>
            <SiteVisitTriggerButton label="Book Private Tour" />
            <a
              href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-[#156038] hover:bg-[#1B7746] text-white text-sm font-semibold transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Desk</span>
            </a>
            <a
              href={ZAMRA_BRAND.location.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full border border-white/25 hover:border-zamra-gold text-white text-sm font-medium transition-colors"
            >
              <span>Directions</span>
              <ArrowUpRight className="w-4 h-4 text-zamra-gold-light" />
            </a>
          </>
        }
      />

      <section className="py-24 sm:py-32 bg-zamra-bg transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 5 Cols: Contact Cards & Private Tour Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2.5">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
                  Direct Bookings Desk
                </span>
                <h2 className="font-display text-4xl font-medium tracking-[-0.02em] text-zamra-text">
                  Reach us directly or visit in North Kalamassery.
                </h2>
                <p className="text-sm text-zamra-muted leading-relaxed">
                  Experiencing the pillarless scale of the Main Hall and
                  same-level dining floor in person makes stage and seating
                  decisions effortless.
                </p>
              </div>

              <div className="space-y-3.5">
                <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-5 shadow-card flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-zamra-gold/15 text-zamra-gold-deep flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-zamra-gold-deep">
                      Verified Phone Desk
                    </div>
                    <a
                      href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                      className="font-display text-2xl font-medium text-zamra-text hover:text-zamra-gold-deep block"
                    >
                      {ZAMRA_BRAND.contact.phonePrimary}
                    </a>
                    <a
                      href={`tel:${ZAMRA_BRAND.contact.phoneSecondaryTel}`}
                      className="text-xs text-zamra-muted hover:text-zamra-text block mt-0.5"
                    >
                      {ZAMRA_BRAND.contact.phoneSecondary}{" "}
                      <span className="italic">
                        (secondary desk — queued for active-line confirmation)
                      </span>
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-5 shadow-card flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-zamra-gold/15 text-zamra-gold-deep flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-zamra-gold-deep">
                      WhatsApp Concierge
                    </div>
                    <a
                      href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-2xl font-medium text-zamra-text hover:text-zamra-gold-deep block"
                    >
                      {ZAMRA_BRAND.contact.phonePrimary}
                    </a>
                    <span className="text-xs text-zamra-muted">
                      Fastest channel for instant date checks &amp; floorplans
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-5 shadow-card flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-zamra-gold/15 text-zamra-gold-deep flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-zamra-gold-deep">
                      Official Email
                    </div>
                    <a
                      href={`mailto:${ZAMRA_BRAND.contact.email}`}
                      className="text-sm font-semibold text-zamra-text hover:text-zamra-gold-deep block mt-0.5"
                    >
                      {ZAMRA_BRAND.contact.email}
                    </a>
                    <span className="text-xs text-zamra-muted">
                      Corporate RFPs, exhibition proposals &amp; documentation
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-5 shadow-card flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-zamra-gold/15 text-zamra-gold-deep flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold text-zamra-gold-deep">
                      Campus Address
                    </div>
                    <address className="not-italic text-sm text-zamra-text leading-relaxed">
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
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-zamra-gold-deep hover:underline pt-1"
                    >
                      <span>Launch Google Maps Directions</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="pt-1 flex items-center justify-between gap-4 px-1">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zamra-muted">
                    Social Channels
                  </span>
                  <SocialIconLinks variant="surface" />
                </div>
              </div>

              {/* Private Walkthrough Card */}
              <div className="rounded-2xl bg-[#141413] text-white p-7 border border-white/10 shadow-card space-y-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-light">
                  Guided Campus Tour
                </span>
                <h3 className="font-display text-2xl font-medium">
                  Walk the halls before you decide.
                </h3>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  Click below to pre-select{" "}
                  <strong className="text-white">Private Campus Tour</strong> so
                  our venue director reserves dedicated time for your visit.
                </p>
                <SiteVisitTriggerButton label="Book Private Tour" variant="dark" />
              </div>
            </div>

            {/* Right 7 Cols: Enquiry Form */}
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
          <div className="rounded-2xl bg-zamra-surface border border-zamra-border overflow-hidden shadow-card">
            <div className="p-6 border-b border-zamra-border flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-zamra-gold-deep block">
                  Kalamassery Location Map
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-zamra-text mt-0.5">
                  GS Business Park, Near Government Medical College, HMT Colony
                </h2>
              </div>
              <a
                href={ZAMRA_BRAND.location.mapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#121212] text-white hover:bg-[#242321] text-xs font-semibold transition-colors"
              >
                <span>Open Full Google Map</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zamra-gold-light" />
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
