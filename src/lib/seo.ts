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
  alt: "Zamra International convention centre exterior in North Kalamassery, Kochi"
};

export const homeTitle = "Zamra International Convention Centre | Kalamassery, Kochi";
export const homeDescription =
  "Convention centre in North Kalamassery, Kochi with a pillarless hall for 3,500 seated or 5,250 floating guests, same-level dining for 800 and 500+ parking.";

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image: { url: string; alt: string; width?: number; height?: number } = shareImage
): Metadata {
  const url = absoluteUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_IN", siteName, url, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] }
  };
}

export const homeMetadata = pageMetadata("/", homeTitle, homeDescription);

export const brandTitle = "Zamra Brand Guidelines | Kalamassery, Kochi";
export const brandDescription =
  "Explore logo, typography, colours and photography guidelines for Zamra International, a convention and exhibition centre in North Kalamassery, Kochi.";
