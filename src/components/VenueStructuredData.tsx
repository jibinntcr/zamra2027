import { ZAMRA_BRAND } from "@/data/zamra-data";
import { absoluteUrl, homeDescription } from "@/lib/seo";

const { name, shortName, location, contact, socials } = ZAMRA_BRAND;
const organizationId = absoluteUrl("/#organization");
const venueId = absoluteUrl("/#venue");
const websiteId = absoluteUrl("/#website");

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
  alternateName: [
    shortName,
    "Zamra Convention Centre Kochi",
    "Zamra International Kalamassery"
  ],
  url: absoluteUrl("/"),
  telephone: contact.phonePrimary,
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: contact.phonePrimary,
      contactType: "reservations",
      areaServed: ["Kochi", "Ernakulam", "Kerala", "IN"],
      availableLanguage: ["en", "ml"]
    },
    {
      "@type": "ContactPoint",
      telephone: contact.phoneSecondary,
      contactType: "customer service",
      areaServed: ["Kochi", "Ernakulam", "Kerala", "IN"],
      availableLanguage: ["en", "ml"]
    }
  ],
  email: contact.email,
  address
};

const baseGraph = [
  {
    "@type": "WebSite",
    "@id": websiteId,
    url: absoluteUrl("/"),
    name,
    alternateName: shortName,
    inLanguage: ["en-IN", "ml-IN"],
    publisher: { "@id": organizationId }
  },
  {
    ...businessDetails,
    "@type": ["EventVenue", "LocalBusiness"],
    "@id": venueId,
    description: homeDescription,
    image: [
      absoluteUrl("/img/zamra-social-preview-2027.jpg"),
      absoluteUrl("/img/zamra-stages/sculptural-gold-wave-stage.webp"),
      absoluteUrl("/img/zamra-stages/champagne-mughlai-arches.webp"),
      absoluteUrl("/img/zamra-stages/sage-gold-lantern-arches.webp"),
      absoluteUrl("/img/celebrations/royal-gold-stage.webp"),
      absoluteUrl("/img/celebrations/draped-banquet-pavilion.webp"),
      absoluteUrl("/img/celebrations/zamra-grand-facade-4k.webp"),
      absoluteUrl("/img/celebrations/twilight-porte-cochere.webp")
    ],
    geo: {
      "@type": "GeoCoordinates",
      latitude: location.lat,
      longitude: location.lng
    },
    maximumAttendeeCapacity: 5250,
    publicAccess: true,
    isAccessibleForFree: false,
    hasMap: location.mapsShareUrl,
    sameAs: [location.mapsShareUrl, ...profiles],
    parentOrganization: { "@id": organizationId },
    areaServed: [
      { "@type": "City", name: "Kochi" },
      { "@type": "AdministrativeArea", name: "Ernakulam" },
      { "@type": "City", name: "Kalamassery" },
      { "@type": "State", name: "Kerala" }
    ],
    amenityFeature: [
      { name: "100% pillarless main convention hall", value: "Up to 3,500 seated / 5,250 floating" },
      { name: "Same-level step-free banquet dining hall", value: "About 800 guests per sitting" },
      { name: "Pillarless exhibition and trade fair floor", value: true },
      { name: "The Mini Hall for engagements and meetings", value: "About 150–250 seated" },
      { name: "Paved on-site car and coach parking", value: "500+ cars and 250 two-wheelers" },
      { name: "Central air conditioning and generator backup", value: true },
      { name: "Wheelchair-accessible step-free ground level", value: true },
      { name: "Event-day AC bridal dressing rooms with lockers and VIP green rooms", value: true },
      { name: "In-house stage decoration and event management", value: true }
    ].map((feature) => ({
      "@type": "LocationFeatureSpecification",
      ...feature
    })),
    containsPlace: [
      {
        "@type": "EventVenue",
        name: "Main Convention Hall",
        url: absoluteUrl("/venue#main-hall"),
        maximumAttendeeCapacity: 3500,
        description:
          "100% pillarless air-conditioned auditorium seating up to 3,500 guests (up to 5,250 floating) with elevated stage and twin HD LED walls."
      },
      {
        "@type": "EventVenue",
        name: "Same-Level Banquet & Dining Hall",
        url: absoluteUrl("/venue#dining-hall"),
        maximumAttendeeCapacity: 800,
        description:
          "Step-free air-conditioned dining pavilion on the same ground floor as the main auditorium, accommodating about 800 guests per sitting."
      },
      {
        "@type": "EventVenue",
        name: "Pillarless Exhibition Hall",
        url: absoluteUrl("/venue#exhibition-hall"),
        maximumAttendeeCapacity: 5000,
        description:
          "Column-free indoor exhibition floor with ground-level loading access and generator backup for trade fairs and B2B expos."
      },
      {
        "@type": "EventVenue",
        name: "The Mini Hall",
        url: absoluteUrl("/venue#mini-hall"),
        maximumAttendeeCapacity: 250,
        description:
          "Intimate air-conditioned hall for engagements, smaller celebrations, workshops, and conference breakout sessions."
      }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Zamra International Venue & Event Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Convention, Wedding & Exhibition Venue Hire",
            description:
              "Air-conditioned pillarless convention, banquet, exhibition, and mini halls with 500+ on-site car parking in Kalamassery, Kochi."
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "In-House Event & Stage Decoration",
            description:
              "Custom wedding stage styling, floral and chandelier backdrops, and themed space decoration."
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Event Planning & On-the-Day Management",
            description:
              "Pre-event layout planning, run-of-show scheduling, and calm day-of guest flow coordination."
          }
        }
      ]
    }
  },
  {
    ...businessDetails,
    "@type": "Organization",
    "@id": organizationId,
    logo: absoluteUrl("/img/logo.png"),
    sameAs: profiles
  }
];

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function VenueStructuredData({
  breadcrumbs
}: {
  breadcrumbs?: BreadcrumbItem[];
} = {}) {
  const graph: Record<string, unknown>[] = [...baseGraph];

  if (breadcrumbs && breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: absoluteUrl("/")
        },
        ...breadcrumbs.map((b, idx) => ({
          "@type": "ListItem",
          position: idx + 2,
          name: b.name,
          item: absoluteUrl(b.path)
        }))
      ]
    });
  }

  const payload = {
    "@context": "https://schema.org",
    "@graph": graph
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(payload).replace(/</g, "\\u003c")
      }}
    />
  );
}
