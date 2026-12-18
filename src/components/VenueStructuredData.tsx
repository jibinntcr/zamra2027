import { ZAMRA_BRAND } from "@/data/zamra-data";
import { absoluteUrl, homeDescription } from "@/lib/seo";

const { name, location, contact, socials } = ZAMRA_BRAND;
const organizationId = absoluteUrl("/#organization");

const profiles = [socials.facebook, socials.instagram, socials.linktree].filter(
  Boolean
);
const address = {
  "@type": "PostalAddress",
  streetAddress: `${location.line1}, ${location.line2}`,
  addressLocality: "Kalamassery, Kochi",
  addressRegion: "Kerala",
  postalCode: "683503",
  addressCountry: "IN"
};
const businessDetails = {
  name,
  url: absoluteUrl("/"),
  telephone: contact.phonePrimary,
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: contact.phonePrimary,
      contactType: "reservations",
      areaServed: "IN",
      availableLanguage: ["en", "ml"]
    },
    {
      "@type": "ContactPoint",
      telephone: contact.phoneSecondary,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "ml"]
    }
  ],
  email: contact.email,
  address
};

const venueGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...businessDetails,
      "@type": ["EventVenue", "LocalBusiness"],
      "@id": absoluteUrl("/#venue"),
      description: homeDescription,
      image: absoluteUrl("/img/og-share.jpg"),
      geo: { "@type": "GeoCoordinates", latitude: location.lat, longitude: location.lng },
      maximumAttendeeCapacity: 5250,
      hasMap: location.mapsShareUrl,
      sameAs: [location.mapsShareUrl, ...profiles],
      parentOrganization: { "@id": organizationId },
      amenityFeature: [
        { name: "Central air conditioning", value: true },
        { name: "Generator backup", value: true },
        { name: "Pillarless main auditorium", value: true },
        { name: "On-site car parking", value: "500+ spaces" },
        { name: "Same-level banquet dining", value: "About 800 guests per sitting" },
        { name: "Event-day bridal dressing rooms and VIP green rooms", value: true }
      ].map((feature) => ({ "@type": "LocationFeatureSpecification", ...feature }))
    },
    {
      ...businessDetails,
      "@type": "Organization",
      "@id": organizationId,
      logo: absoluteUrl("/img/logo.png"),
      sameAs: profiles
    }
  ]
};

export function VenueStructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(venueGraph).replace(/</g, "\\u003c")
      }}
    />
  );
}
