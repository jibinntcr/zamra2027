import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ZAMRA_BRAND } from "@/data/zamra-data";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#121212"
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://zamra2027.vercel.app"
  ),
  title: {
    default:
      "Zamra International Convention & Exhibition Centre | Kalamassery, Kochi",
    template: "%s | Zamra International Kochi"
  },
  description:
    "Where every occasion finds its space. Kochi’s premier convention & exhibition centre in North Kalamassery uniting grand air-conditioned halls (up to 3,500 seated), bridal & guest suites, and turnkey event management.",
  keywords: [
    "Zamra International",
    "convention centre Kalamassery",
    "exhibition centre Kochi",
    "luxury wedding venue Kochi",
    "banquet hall Ernakulam",
    "event management Kochi",
    "trade fair venue Kerala"
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: ZAMRA_BRAND.shortName,
    title:
      "Zamra International Convention & Exhibition Centre | Kalamassery, Kochi",
    description:
      "Grand pillarless air-conditioned halls, bridal & guest suites, and full event management in North Kalamassery, Kochi.",
    images: [
      {
        url: "/img/og-share.jpg",
        width: 1200,
        height: 675,
        alt: ZAMRA_BRAND.name
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Zamra International Convention & Exhibition Centre | Kalamassery, Kochi",
    images: ["/img/og-share.jpg"]
  },
  icons: {
    icon: "/img/logo.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: ZAMRA_BRAND.name,
    description:
      "Pillarless air-conditioned convention and exhibition halls, on-site bridal and guest rooms, and turnkey event management in Kalamassery, Kochi.",
    telephone: ZAMRA_BRAND.contact.phonePrimary,
    email: ZAMRA_BRAND.contact.email,
    maximumAttendeeCapacity: 5250,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${ZAMRA_BRAND.location.line1}, ${ZAMRA_BRAND.location.line2}`,
      addressLocality: "North Kalamassery, Kochi",
      addressRegion: "Kerala",
      postalCode: "683503",
      addressCountry: "IN"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: ZAMRA_BRAND.location.lat,
      longitude: ZAMRA_BRAND.location.lng
    },
    sameAs: [
      ZAMRA_BRAND.socials.facebook,
      ZAMRA_BRAND.socials.instagram,
      ZAMRA_BRAND.socials.linktree
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('zamra-theme');if(t==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`
          }}
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-5 focus:py-2.5 focus:rounded-full focus:bg-zamra-gold focus:text-[#121212] focus:font-semibold"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
