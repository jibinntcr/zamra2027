import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { GALLERY_SEED } from "@/data/zamra-data";

export const metadata: Metadata = {
  title: "Event Gallery by Occasion | Weddings, Summits & Trade Expos",
  description:
    "Browse authentic event photography of Zamra International Convention & Exhibition Centre in Kalamassery, Kochi—organised by weddings & receptions, conferences, trade exhibitions, and arrival architecture."
};

export default async function GalleryPage({
  searchParams
}: {
  searchParams: Promise<{ occasion?: string }>;
}) {
  const resolved = await searchParams;

  return (
    <>
      <PageHero
        breadcrumb="Occasion Gallery"
        eyebrow="Authentic Zamra Photography"
        title="One landmark, dressed for every kind of occasion."
        subtitle="Filter real events hosted at Zamra International in Kalamassery to see how our pillarless halls transform from gold-draped wedding banquets to full-capacity conventions and commercial trade expos."
        image="/img/webp/gallery-16.webp"
      />

      <section className="py-20 sm:py-24 bg-zamra-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <GalleryClient
            items={GALLERY_SEED}
            initialOccasion={resolved.occasion || "all"}
          />
        </div>
      </section>
    </>
  );
}
