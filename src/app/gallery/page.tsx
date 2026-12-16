import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
        breadcrumb="Gallery"
        eyebrow="Authentic Zamra Photography"
        title="One landmark, dressed for every kind of occasion."
        subtitle="Filter real events hosted at Zamra International in Kalamassery to see how our pillarless halls transform from gold-draped wedding banquets to full-capacity conventions and commercial trade expos."
        image="/img/celebrations/royal-gold-stage.webp"
        actions={
          <Link
            href="/contact?service=site-visit#enquiry-form"
            className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
          >
            <span>Book Private Tour</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        }
      />

      <section className="py-24 bg-zamra-bg transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <GalleryClient
            items={GALLERY_SEED}
            initialOccasion={resolved.occasion || "all"}
          />
        </div>
      </section>
    </>
  );
}
