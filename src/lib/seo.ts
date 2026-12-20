import type { Metadata } from "next";
import { ZAMRA_BRAND } from "@/data/zamra-data";

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://zamra2027.vercel.app"
).origin;

export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;

const siteName = ZAMRA_BRAND.name;
const shareImage = {
  url: "/img/og-share.jpg",
  width: 1200,
  height: 630,
  alt: "Zamra International Convention & Exhibition Centre in Kalamassery, Kochi"
};

export const CORE_SEO_KEYWORDS: string[] = [
  "Zamra International",
  "Zamra International Convention and Exhibition Centre",
  "Zamra Convention Centre Kochi",
  "convention centre in Kochi",
  "convention centre in Kalamassery",
  "wedding venues in Kochi",
  "luxury marriage hall Ernakulam",
  "pillarless auditorium Kochi",
  "exhibition centre in Kochi",
  "banquet hall with parking Kochi",
  "conference venue near Cochin Airport",
  "auditorium near Kalamassery Metro",
  "event stage decoration Kochi",
  "event management Kochi",
  "GS Park Kinfra Kalamassery"
];

export const homeTitle =
  "Zamra International Convention & Exhibition Centre | Kalamassery, Kochi";
export const homeDescription =
  "Luxury convention and exhibition centre at GS Park, Kinfra, Kalamassery, Kochi—featuring a 3,500-seat pillarless AC auditorium, step-free dining for ~800 guests, exhibition hall, Mini Hall, 500+ car parking, and in-house stage decoration & event management.";

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image: { url: string; alt: string; width?: number; height?: number } = shareImage,
  extraKeywords: string[] = []
): Metadata {
  const url = absoluteUrl(path);
  const mergedKeywords = Array.from(
    new Set([...extraKeywords, ...CORE_SEO_KEYWORDS])
  );

  return {
    title: { absolute: title },
    description,
    keywords: mergedKeywords,
    authors: [{ name: ZAMRA_BRAND.name, url: siteUrl }],
    creator: ZAMRA_BRAND.shortName,
    publisher: ZAMRA_BRAND.name,
    category: "Event Venue & Convention Centre",
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1
      }
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName,
      url,
      title,
      description,
      images: [image]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    },
    other: {
      "geo.region": "IN-KL",
      "geo.placename": "Kalamassery, Kochi, Ernakulam, Kerala",
      "geo.position": `${ZAMRA_BRAND.location.lat};${ZAMRA_BRAND.location.lng}`,
      ICBM: `${ZAMRA_BRAND.location.lat}, ${ZAMRA_BRAND.location.lng}`
    }
  };
}

export const homeMetadata = pageMetadata("/", homeTitle, homeDescription, shareImage, [
  "best convention centre in Kerala",
  "Kochi wedding and reception hall",
  "3500 seat convention hall Kochi",
  "step-free wedding venue Kerala",
  "trade fair venue Ernakulam"
]);

export const brandTitle = "Zamra Brand Guidelines | Kalamassery, Kochi";
export const brandDescription =
  "Explore official logo, typography, colour palette, and photography guidelines for Zamra International Convention & Exhibition Centre in Kalamassery, Kochi.";
