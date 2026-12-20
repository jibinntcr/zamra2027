import { VenueStructuredData } from "@/components/VenueStructuredData";
import { pageMetadata } from "@/lib/seo";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { EnquiryFormClient } from "@/components/contact/EnquiryFormClient";
import { CampusConnectivityMap } from "@/components/location/CampusConnectivityMap";
import { SocialIconLinks, WhatsAppIcon } from "@/components/SocialIcons";
import { ZAMRA_BRAND } from "@/data/zamra-data";

export const metadata = pageMetadata(
  "/contact",
  "Contact Zamra International | Venue Tours & Bookings in Kalamassery, Kochi",
  "Contact Zamra International at GS Park, Kinfra, Kalamassery, Kochi (+91 98471 33335 / +91 98471 44445) to check hall date availability, schedule a private venue tour, or enquire about stage decoration and event management.",
  undefined,
  [
    "Zamra International contact number",
    "book convention centre Kochi",
    "Zamra Kalamassery address",
    "GS Park Kinfra Kalamassery directions",
    "wedding hall availability enquiry Kochi"
  ]
);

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
  const resolvedParams = await searchParams;

  return (
    <div className="bg-zamra-bg text-zamra-text transition-colors">
      <VenueStructuredData
        breadcrumbs={[{ name: "Contact & Enquiries", path: "/contact" }]}
      />
      {/* 1. Hero Section: Heading + Short Text + Prominent Row of Icon Buttons */}
      <section className="pt-20 md:pt-32 lg:pt-44 pb-7 sm:pb-14 border-b border-zamra-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3.5 sm:space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-6 sm:w-8 bg-zamra-gold shrink-0" />
              <span className="zamra-eyebrow text-zamra-gold-deep">
                Contact &amp; Enquiries &bull; GS Park, Kinfra, Kalamassery
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.06] tracking-[-0.02em] text-zamra-text">
              Get in touch with{" "}
              <span className="italic font-normal text-zamra-gold-deep">
                Zamra.
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-zamra-muted leading-relaxed">
              Contact our Kalamassery bookings team to enquire about hall
              availability, event decoration, event management, or to book a
              private venue tour.
            </p>

            {/* Prominent Row of 3D Tactile Capsule Icon CTA Buttons (Phone, Green WhatsApp, Email, Map/Directions) */}
            <div
              className="pt-1 sm:pt-2 inline-flex flex-wrap items-center gap-2.5 sm:gap-3.5 p-1.5 sm:p-0 rounded-full sm:rounded-none bg-white/80 sm:bg-transparent dark:bg-white/[0.06] sm:dark:bg-transparent border border-black/[0.06] sm:border-0 dark:border-white/[0.1] shadow-[0_10px_28px_rgba(17,16,14,0.1),inset_0_1.5px_1px_rgba(255,255,255,1)] sm:shadow-none"
              aria-label="Quick contact actions"
            >
              <a
                href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                aria-label={`Call ${ZAMRA_BRAND.contact.phonePrimary}`}
                title={`Call ${ZAMRA_BRAND.contact.phonePrimary}`}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] shadow-[0_6px_14px_rgba(201,162,39,0.34),inset_0_1.5px_1px_rgba(255,255,255,0.7)] inline-flex items-center justify-center transition-all active:scale-90 hover:-translate-y-0.5"
              >
                <Phone className="w-5 h-5 stroke-[2.1]" />
              </a>

              <a
                href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title={`WhatsApp ${ZAMRA_BRAND.contact.phonePrimary}`}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white shadow-[0_6px_14px_rgba(30,142,75,0.32),inset_0_1.5px_1px_rgba(255,255,255,0.42)] inline-flex items-center justify-center transition-all active:scale-90 hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>

              <a
                href={`mailto:${ZAMRA_BRAND.contact.email}`}
                aria-label={`Email ${ZAMRA_BRAND.contact.email}`}
                title={`Email ${ZAMRA_BRAND.contact.email}`}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-zamra-surface border border-zamra-border text-zamra-gold-deep hover:bg-zamra-gold hover:border-zamra-gold hover:text-[#121212] shadow-[0_4px_12px_rgba(0,0,0,0.08),inset_0_1.5px_1px_rgba(255,255,255,1)] inline-flex items-center justify-center transition-all active:scale-90 hover:-translate-y-0.5"
              >
                <Mail className="w-5 h-5 stroke-[2.1]" />
              </a>

              <a
                href="#campus-map"
                aria-label="View Metro, Bus, Highway & Campus Map"
                title="View Metro, Bus, Highway & Campus Map"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#11100E] sm:bg-zamra-surface border border-[#11100E] sm:border-zamra-border text-zamra-gold-light sm:text-zamra-gold-deep hover:bg-zamra-gold hover:border-zamra-gold hover:text-[#121212] shadow-[0_6px_14px_rgba(17,16,14,0.24),inset_0_1px_0.5px_rgba(255,255,255,0.25)] sm:shadow-card inline-flex items-center justify-center transition-all active:scale-90 hover:-translate-y-0.5"
              >
                <MapPin className="w-5 h-5 stroke-[2.1]" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Compact Contact Info + Simplified Form + Transit & Landmarks Map */}
      <section className="py-8 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10 sm:space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            {/* Left 5 Cols (Order 2 on Mobile so Form sits immediately in reach!): Updated Contact Details */}
            <div className="order-2 lg:order-1 lg:col-span-5 rounded-[8px] bg-zamra-surface border border-zamra-border p-5 sm:p-8 shadow-card space-y-5 sm:space-y-6">
              <div className="space-y-1.5">
                <span className="zamra-eyebrow text-zamra-gold-deep">
                  Direct Desk
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-zamra-text">
                  Contact details
                </h2>
              </div>

              <div className="divide-y divide-zamra-border">
                {/* Phone & Office Phone */}
                <div className="py-4 first:pt-1 flex items-start gap-3.5">
                  <a
                    href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                    aria-label="Call primary number"
                    className="w-10 h-10 rounded-full bg-zamra-gold/15 text-zamra-gold-deep hover:bg-zamra-gold hover:text-[#121212] flex items-center justify-center shrink-0 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                  <div className="min-w-0 space-y-1">
                    <div>
                      <span className="text-xs font-medium text-zamra-muted block">
                        Phone
                      </span>
                      <a
                        href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                        className="font-num text-base font-bold text-zamra-text hover:text-zamra-gold-deep transition-colors block"
                      >
                        {ZAMRA_BRAND.contact.phonePrimary}
                      </a>
                    </div>
                    <div>
                      <span className="text-[11px] font-medium text-zamra-muted block">
                        Office Phone
                      </span>
                      <a
                        href={`tel:${ZAMRA_BRAND.contact.phoneSecondaryTel}`}
                        className="font-num text-sm font-semibold text-zamra-text/85 hover:text-zamra-gold-deep transition-colors block"
                      >
                        {ZAMRA_BRAND.contact.phoneSecondary}
                      </a>
                    </div>
                  </div>
                </div>

                {/* WhatsApp (Green) */}
                <div className="py-4 flex items-start gap-3.5">
                  <a
                    href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat on WhatsApp"
                    className="w-10 h-10 rounded-full bg-[#1E8E4B]/15 text-[#1E8E4B] hover:bg-[#1E8E4B] hover:text-white flex items-center justify-center shrink-0 transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                  </a>
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-zamra-muted block">
                      WhatsApp
                    </span>
                    <a
                      href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-num text-base font-bold text-zamra-text hover:text-[#1E8E4B] transition-colors block"
                    >
                      {ZAMRA_BRAND.contact.phonePrimary}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="py-4 flex items-start gap-3.5">
                  <a
                    href={`mailto:${ZAMRA_BRAND.contact.email}`}
                    aria-label="Send email"
                    className="w-10 h-10 rounded-full bg-zamra-gold/15 text-zamra-gold-deep hover:bg-zamra-gold hover:text-[#121212] flex items-center justify-center shrink-0 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-zamra-muted block">
                      Email
                    </span>
                    <a
                      href={`mailto:${ZAMRA_BRAND.contact.email}`}
                      className="text-sm sm:text-base font-semibold text-zamra-text hover:text-zamra-gold-deep transition-colors break-all block"
                    >
                      {ZAMRA_BRAND.contact.email}
                    </a>
                  </div>
                </div>

                {/* Map / Address */}
                <div className="py-4 last:pb-1 flex items-start gap-3.5">
                  <a
                    href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Google Maps directions"
                    className="w-10 h-10 rounded-full bg-zamra-gold/15 text-zamra-gold-deep hover:bg-zamra-gold hover:text-[#121212] flex items-center justify-center shrink-0 transition-colors"
                  >
                    <MapPin className="w-4 h-4" />
                  </a>
                  <div className="space-y-1.5 min-w-0">
                    <span className="text-xs font-medium text-zamra-muted block">
                      Address
                    </span>
                    <address className="not-italic text-sm text-zamra-text leading-relaxed">
                      {ZAMRA_BRAND.location.line1},{" "}
                      {ZAMRA_BRAND.location.line2},{" "}
                      {ZAMRA_BRAND.location.cityPin}
                    </address>
                    <a
                      href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-zamra-gold-deep hover:underline"
                    >
                      <span>Get Directions</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* 5. Official Verified Social & Listing Channels (Instagram, Facebook, WhatsApp, Linktree, Google Maps) */}
              <div className="pt-5 border-t border-zamra-border flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zamra-muted">
                  Connect
                </span>
                <SocialIconLinks variant="surface" />
              </div>
            </div>

            {/* Right 7 Cols (Order 1 on Mobile!): Simplified 5-Field Form in a Clean Card */}
            <div id="enquiry-form" className="order-1 lg:order-2 lg:col-span-7">
              <EnquiryFormClient
                initialService={resolvedParams.service || ""}
                initialOccasion={resolvedParams.occasion || ""}
                initialSpace={resolvedParams.space || "advise"}
                initialDate={resolvedParams.date || ""}
                initialGuests={resolvedParams.guests || ""}
              />
            </div>
          </div>

          {/* 4. Mobile: Simple Live Google Map Card | Desktop: Full Interactive Transit & Landmarks Map */}
          <div id="campus-map">
            <div className="md:hidden rounded-2xl bg-zamra-surface border border-zamra-border overflow-hidden shadow-card">
              <div className="p-4 flex items-center justify-between gap-3 border-b border-zamra-border">
                <div className="min-w-0">
                  <div className="font-display text-lg font-medium text-zamra-text truncate">
                    GS Park, Kinfra, Kalamassery
                  </div>
                  <div className="text-xs text-zamra-muted">
                    Near Govt. Medical College &bull; 500+ Parking
                  </div>
                </div>
                <a
                  href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#11100E] text-zamra-gold-light text-xs font-semibold"
                >
                  <span>Open Map</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="h-[210px] w-full bg-[#181613]">
                <iframe
                  title="Google Map of Zamra International Convention & Exhibition Centre in Kalamassery, Kochi"
                  src={ZAMRA_BRAND.location.mapsEmbedUrl}
                  className="w-full h-full block border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="hidden md:block">
              <CampusConnectivityMap />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
