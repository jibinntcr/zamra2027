import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { listGalleryPhotos } from "@/lib/backend-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Event Gallery | Weddings, Conferences & Exhibitions",
  description:
    "View real photos of weddings, receptions, stage decoration, conferences, and exhibitions hosted at Zamra International in North Kalamassery, Kochi."
};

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
      <PageHero
        breadcrumb="Gallery"
        eyebrow="Real Events at Zamra"
        title="See how our spaces look for different occasions."
        subtitle="Browse real photos from Zamra International in North Kalamassery—including wedding stages, dining setups, conferences, and trade exhibitions."
        image="/img/celebrations/royal-gold-stage.webp"
        actions={
          <Link
            href="/contact?service=site-visit#enquiry-form"
            className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
          >
            <span>Book a Venue Tour</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        }
      />

      <section className="py-24 bg-zamra-bg transition-colors">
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
