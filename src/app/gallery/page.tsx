import { VenueStructuredData } from "@/components/VenueStructuredData";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { listGalleryPhotos } from "@/lib/backend-store";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata(
  "/gallery",
  "Wedding, Banquet & Event Gallery in Kochi | Zamra International",
  "Browse real photographs of wedding stages, crystal chandelier décor, step-free banquet layouts, conferences, and trade exhibitions hosted at Zamra International in Kalamassery, Kochi.",
  {
    url: "/img/celebrations/royal-gold-stage.webp",
    alt: "Wedding stage and chandeliers inside Zamra’s main convention hall in Kalamassery, Kochi"
  },
  [
    "Zamra convention centre photos",
    "Kerala wedding stage decoration photos",
    "luxury banquet hall interiors Kochi",
    "convention hall seating layout photos Ernakulam"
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

  return (
    <>
      <VenueStructuredData
        breadcrumbs={[{ name: "Event Gallery", path: "/gallery" }]}
      />
      <PageHero
        breadcrumb="Gallery"
        eyebrow="Real Events at Zamra"
        title="See how our spaces look for different occasions."
        subtitle="Browse real photos from Zamra International in Kalamassery, Kochi—including wedding stages, dining setups, conferences, and trade exhibitions."
        image="/img/celebrations/royal-gold-stage.webp"
        imageAlt="Wedding stage and chandeliers inside Zamra’s main convention hall"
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
