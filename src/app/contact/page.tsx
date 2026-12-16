import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle } from "lucide-react";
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
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-[4px] bg-[#156038] hover:bg-[#1B7746] text-white text-xs font-bold uppercase tracking-[0.15em] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Desk</span>
            </a>
            <a
              href={ZAMRA_BRAND.location.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-[4px] border border-white/25 hover:border-zamra-gold text-zamra-ivory text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
            >
              <span>Directions</span>
              <ArrowUpRight className="w-4 h-4 text-zamra-gold" />
            </a>
          </>
        }
      />

      <section className="py-24 sm:py-32 bg-zamra-ivory">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 5 Cols: Clean Hairline Architectural Contact Index */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-zamra-gold-deep">
                  <span className="w-7 h-px bg-zamra-gold-deep" />
                  <span>Direct Bookings Desk</span>
                </div>
                <h2 className="font-display text-4xl font-medium text-zamra-ink">
                  Reach us directly or visit in North Kalamassery.
                </h2>
                <p className="text-sm text-zamra-muted leading-relaxed">
                  Experiencing the pillarless scale of the Main Hall and
                  same-level dining floor in person makes stage and seating
                  decisions effortless.
                </p>
              </div>

              <div className="divide-y divide-zamra-sand border-y border-zamra-sand">
                <div className="py-5 space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep">
                    01 / Verified Phone Desk
                  </div>
                  <a
                    href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                    className="font-display text-3xl font-medium text-zamra-ink hover:text-zamra-gold-deep block"
                  >
                    {ZAMRA_BRAND.contact.phonePrimary}
                  </a>
                  <a
                    href={`tel:${ZAMRA_BRAND.contact.phoneSecondaryTel}`}
                    className="text-xs text-zamra-muted hover:text-zamra-ink block"
                  >
                    {ZAMRA_BRAND.contact.phoneSecondary}{" "}
                    <span className="italic">
                      (secondary desk — queued for active-line confirmation)
                    </span>
                  </a>
                </div>

                <div className="py-5 space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep">
                    02 / WhatsApp Concierge
                  </div>
                  <a
                    href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-3xl font-medium text-zamra-ink hover:text-zamra-gold-deep block"
                  >
                    {ZAMRA_BRAND.contact.phonePrimary}
                  </a>
                  <span className="text-xs text-zamra-muted block">
                    Fastest channel for instant date checks &amp; floorplan PDFs
                  </span>
                </div>

                <div className="py-5 space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep">
                    03 / Official Email
                  </div>
                  <a
                    href={`mailto:${ZAMRA_BRAND.contact.email}`}
                    className="text-base font-medium text-zamra-ink hover:text-zamra-gold-deep block"
                  >
                    {ZAMRA_BRAND.contact.email}
                  </a>
                  <span className="text-xs text-zamra-muted block">
                    For corporate RFPs, exhibition proposals &amp; documentation
                  </span>
                </div>

                <div className="py-5 space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep">
                    04 / Campus Address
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
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-zamra-gold-deep hover:text-zamra-ink pt-1"
                  >
                    <span>Launch Turn-by-Turn Directions</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Site Visit Highlight Card */}
              <div className="rounded-[6px] bg-zamra-obsidian text-zamra-ivory p-7 border border-white/10 space-y-4">
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-zamra-gold">
                  Private Walkthrough
                </div>
                <h3 className="font-display text-2xl font-medium text-zamra-ivory">
                  Walk the halls before you decide.
                </h3>
                <p className="text-xs sm:text-sm text-zamra-ivory/70 leading-relaxed">
                  Select <strong className="text-white">Guided Site Visit</strong>{" "}
                  so our venue manager reserves time to tour the Main Hall,
                  Dining Zone, Mini Hall, and Suites with you.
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
          <div className="rounded-[6px] bg-white border border-zamra-sand overflow-hidden">
            <div className="p-6 border-b border-zamra-sand flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zamra-gold-deep block">
                  Kalamassery Location Map
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-zamra-ink mt-0.5">
                  GS Business Park, Near Government Medical College, HMT Colony
                </h2>
              </div>
              <a
                href={ZAMRA_BRAND.location.mapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-[4px] bg-zamra-obsidian text-zamra-ivory hover:bg-zamra-walnut text-xs font-bold uppercase tracking-[0.15em] transition-colors"
              >
                <span>Open Google Map</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-zamra-gold" />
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
