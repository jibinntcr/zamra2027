import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { EnquiryFormClient } from "@/components/contact/EnquiryFormClient";
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon
} from "@/components/SocialIcons";
import { ZAMRA_BRAND } from "@/data/zamra-data";

export const metadata: Metadata = {
  title: "Contact & Enquiries | Venue, Décor, Event Management & Rooms",
  description:
    "Contact Zamra International in North Kalamassery, Kochi to enquire about venue availability, event decoration, event management, bridal suites and guest rooms, or to book a venue tour."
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
  const resolvedParams = await searchParams;

  return (
    <div className="bg-zamra-bg text-zamra-text transition-colors">
      {/* 1. Hero Section: Heading + Short Text + Prominent Row of Icon Buttons */}
      <section className="pt-32 sm:pt-36 pb-10 sm:pb-14 border-b border-zamra-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="max-w-2xl space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
              Contact &amp; Enquiries &bull; North Kalamassery, Kochi
            </span>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.08] tracking-[-0.02em] text-zamra-text">
              Get in touch with Zamra.
            </h1>

            <p className="text-base sm:text-lg text-zamra-muted leading-relaxed">
              Contact our North Kalamassery team to enquire about venue
              availability, event decoration, event management, bridal suites
              and guest rooms, or to book a venue tour.
            </p>

            {/* Prominent Row of Icon CTA Buttons (Phone, Green WhatsApp, Email, Map/Directions) */}
            <div
              className="pt-2 flex flex-wrap items-center gap-3.5"
              aria-label="Quick contact actions"
            >
              <a
                href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                aria-label={`Call ${ZAMRA_BRAND.contact.phonePrimary}`}
                title={`Call ${ZAMRA_BRAND.contact.phonePrimary}`}
                className="w-14 h-14 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] shadow-gold inline-flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <Phone className="w-5 h-5" />
              </a>

              <a
                href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title={`WhatsApp ${ZAMRA_BRAND.contact.phonePrimary}`}
                className="w-14 h-14 rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white shadow-sm inline-flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-6 h-6" />
              </a>

              <a
                href={`mailto:${ZAMRA_BRAND.contact.email}`}
                aria-label={`Email ${ZAMRA_BRAND.contact.email}`}
                title={`Email ${ZAMRA_BRAND.contact.email}`}
                className="w-14 h-14 rounded-full bg-zamra-surface border border-zamra-border text-zamra-gold-deep hover:bg-zamra-gold hover:border-zamra-gold hover:text-[#121212] shadow-card inline-flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <Mail className="w-5 h-5" />
              </a>

              <a
                href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get Google Maps Directions"
                title="Google Maps Directions"
                className="w-14 h-14 rounded-full bg-zamra-surface border border-zamra-border text-zamra-gold-deep hover:bg-zamra-gold hover:border-zamra-gold hover:text-[#121212] shadow-card inline-flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Compact Contact Info + Simplified Form + Map Section */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-14 sm:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left 5 Cols: Compact Contact Details with Icons + Social Symbols */}
            <div className="lg:col-span-5 rounded-2xl bg-zamra-surface border border-zamra-border p-6 sm:p-8 shadow-card space-y-6">
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
                  Direct Desk
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-zamra-text">
                  Contact details
                </h2>
              </div>

              <div className="divide-y divide-zamra-border">
                {/* Phone */}
                <div className="py-4 first:pt-1 flex items-start gap-3.5">
                  <a
                    href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                    aria-label="Call primary number"
                    className="w-10 h-10 rounded-full bg-zamra-gold/15 text-zamra-gold-deep hover:bg-zamra-gold hover:text-[#121212] flex items-center justify-center shrink-0 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-zamra-muted block">
                      Phone
                    </span>
                    <a
                      href={`tel:${ZAMRA_BRAND.contact.phonePrimaryTel}`}
                      className="text-base font-semibold text-zamra-text hover:text-zamra-gold-deep transition-colors block"
                    >
                      {ZAMRA_BRAND.contact.phonePrimary}
                    </a>
                    <a
                      href={`tel:${ZAMRA_BRAND.contact.phoneSecondaryTel}`}
                      className="text-xs text-zamra-muted hover:text-zamra-text transition-colors block mt-0.5"
                    >
                      {ZAMRA_BRAND.contact.phoneSecondary}
                    </a>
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
                      className="text-base font-semibold text-zamra-text hover:text-[#1E8E4B] transition-colors block"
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
                      Location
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

              {/* 5. Social Icons (Instagram, Facebook, WhatsApp) */}
              <div className="pt-5 border-t border-zamra-border flex items-center justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zamra-muted">
                  Connect
                </span>
                <div
                  className="flex items-center gap-2.5"
                  aria-label="Social channels"
                >
                  <a
                    href={ZAMRA_BRAND.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Zamra International on Instagram"
                    title="Instagram"
                    className="w-10 h-10 rounded-full border border-zamra-border bg-zamra-subtle text-zamra-text hover:bg-zamra-gold hover:border-zamra-gold hover:text-[#121212] inline-flex items-center justify-center transition-all hover:-translate-y-0.5"
                  >
                    <InstagramIcon className="w-[18px] h-[18px]" />
                  </a>
                  <a
                    href={ZAMRA_BRAND.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Zamra International on Facebook"
                    title="Facebook"
                    className="w-10 h-10 rounded-full border border-zamra-border bg-zamra-subtle text-zamra-text hover:bg-zamra-gold hover:border-zamra-gold hover:text-[#121212] inline-flex items-center justify-center transition-all hover:-translate-y-0.5"
                  >
                    <FacebookIcon className="w-[18px] h-[18px]" />
                  </a>
                  <a
                    href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat on WhatsApp"
                    title="WhatsApp"
                    className="w-10 h-10 rounded-full bg-[#1E8E4B]/15 text-[#1E8E4B] hover:bg-[#1E8E4B] hover:text-white inline-flex items-center justify-center transition-all hover:-translate-y-0.5"
                  >
                    <WhatsAppIcon className="w-[18px] h-[18px]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Simplified 5-Field Form in a Clean Card */}
            <div id="enquiry-form" className="lg:col-span-7">
              <EnquiryFormClient
                initialService={resolvedParams.service || ""}
                initialOccasion={resolvedParams.occasion || ""}
                initialSpace={resolvedParams.space || "advise"}
                initialDate={resolvedParams.date || ""}
                initialGuests={resolvedParams.guests || ""}
              />
            </div>
          </div>

          {/* 4. Map Section */}
          <div
            id="campus-map"
            className="rounded-2xl bg-zamra-surface border border-zamra-border overflow-hidden shadow-card"
          >
            <div className="p-5 sm:p-6 border-b border-zamra-border flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-zamra-gold/15 text-zamra-gold-deep flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-medium text-zamra-text">
                    North Kalamassery, Kochi
                  </h2>
                  <p className="text-xs sm:text-sm text-zamra-muted">
                    GS Business Park, Near Government Medical College, HMT
                    Colony
                  </p>
                </div>
              </div>

              <a
                href={ZAMRA_BRAND.location.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-xs sm:text-sm font-semibold shadow-gold transition-all"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>
            </div>

            <div className="h-[340px] sm:h-[400px] w-full">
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
    </div>
  );
}
