import { VenueStructuredData } from "@/components/VenueStructuredData";
import { ZAMRA_BRAND } from "@/data/zamra-data";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { listGalleryPhotos } from "@/lib/backend-store";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata(
  "/gallery",
  "Wedding, Banquet & Event Gallery in Kochi | Zamra International",
  "Browse real photographs of bespoke wedding stages, crystal chandelier décor, step-free banquet layouts, conferences, and trade exhibitions hosted at Zamra International in Kalamassery, Kochi.",
  {
    url: "/img/og-stage-share.jpg",
    width: 1200,
    height: 630,
    alt: "Sculptural gold and ivory wave wedding stage beneath twin crystal chandeliers at Zamra International, Kalamassery, Kochi"
  },
  [
    "Zamra convention centre photos",
    "Kerala wedding stage decoration photos",
    "luxury banquet hall interiors Kochi",
    "convention hall seating layout photos Ernakulam",
    "Kochi wedding stage design gallery"
  ]
);

export default async function GalleryPage({
  searchParams
}: {
  searchParams: Promise<{ occasion?: string }>;
}) {
  const [resolved, { items }] = await Promise.all([
    searchParams,
    listGalleryPhotos()
  ]);

  const galleryJsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": absoluteUrl("/gallery#image-gallery"),
    name: "Zamra International Event & Stage Decoration Gallery",
    description:
      "Real wedding stage decorations, chandelier setups, step-free banquet layouts, conferences, and exhibitions hosted at Zamra International in Kalamassery, Kochi.",
    url: absoluteUrl("/gallery"),
    about: { "@id": absoluteUrl("/#venue") },
    associatedMedia: items.slice(0, 24).map((photo) => ({
      "@type": "ImageObject",
      contentUrl: photo.webp.startsWith("http")
        ? photo.webp
        : absoluteUrl(photo.webp),
      name: photo.title,
      description: photo.caption,
      width: photo.width,
      height: photo.height,
      contentLocation: {
        "@type": "Place",
        name: `${photo.hall}, ${ZAMRA_BRAND.name}, Kalamassery, Kochi`
      }
    }))
  };

  return (
    <>
      <VenueStructuredData
        breadcrumbs={[{ name: "Event Gallery", path: "/gallery" }]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(galleryJsonLd).replace(/</g, "\\u003c")
        }}
      />
      <PageHero
        breadcrumb="Gallery"
        eyebrow="Real Events at Zamra"
        title="See how our spaces look for different occasions."
        subtitle="Browse real photos from Zamra International in Kalamassery, Kochi—including bespoke wedding stages, dining setups, conferences, and trade exhibitions."
        image="/img/zamra-stages/sculptural-gold-wave-stage.webp"
        imageAlt="Sculptural gold and ivory wave wedding stage beneath twin crystal chandeliers inside Zamra’s convention hall"
        actions={
          <Link
            href="/contact?service=site-visit#enquiry-form"
            className="zamra-enquire-btn inline-flex items-center gap-2 min-h-[48px] px-7 rounded-[4px] text-[#11100E] text-xs font-bold uppercase tracking-[0.15em]"
          >
            <span className="relative z-10">Book a Venue Tour</span>
            <ArrowUpRight className="w-4 h-4 relative z-10" />
          </Link>
        }
      />

      <section className="py-8 md:py-24 bg-zamra-bg transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <GalleryClient
            items={items}
            initialOccasion={resolved.occasion || "all"}
          />
        </div>
      </section>
    </>
  );
}
