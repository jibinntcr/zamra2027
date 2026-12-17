import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { PageHero } from "@/components/PageHero";
import { BlogIndexClient } from "@/components/blog/BlogIndexClient";
import { listBlogPosts } from "@/lib/backend-store";
import { ZAMRA_BRAND } from "@/data/zamra-data";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata(
  "/blog",
  "Event Planning Guides in Kochi | Zamra",
  "Read Zamra’s guides to wedding décor, event planning and venue layouts for celebrations and conferences in North Kalamassery, Kochi.",
  { url: "/img/celebrations/chandelier-aisle-arch.webp", alt: "Wedding aisle inside Zamra’s main convention hall" }
);

export default async function BlogPage() {
  const { posts } = await listBlogPosts({ includeDrafts: false });

  return (
    <>
      <PageHero
        breadcrumb="Blog"
        eyebrow="Zamra Editorial & Event Insights"
        title="Stories, planning guides, and campus updates."
        subtitle="Practical guides on hosting step-free weddings, stage decoration, event management, conferences, and multi-stall exhibitions in North Kalamassery, Kochi."
        image="/img/celebrations/chandelier-aisle-arch.webp"
        imageAlt="Wedding aisle inside Zamra’s main convention hall"
        actions={
          <>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
            >
              <span>Enquire About Availability</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full border border-white/20 hover:border-zamra-gold text-white text-sm font-medium transition-colors"
            >
              <span>Book a Venue Tour</span>
            </Link>
          </>
        }
      />

      <section
        className="py-24 sm:py-32 bg-zamra-bg transition-colors"
        aria-label="Zamra Blog Articles"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-24">
          <BlogIndexClient posts={posts} />

          {/* Final Enquiry Banner (Matched 1:1 to Homepage & Events) */}
          <div className="relative rounded-3xl overflow-hidden bg-[#121212] text-white p-8 sm:p-12 lg:p-16 shadow-card-hover">
            <Image
              src="/img/webp/carousel-1.webp"
              alt="Zamra International illuminated evening facade in Kalamassery"
              fill
              sizes="100vw"
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#121212]/95 via-[#121212]/80 to-[#121212]/45" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-zamra-gold-light">
                  North Kalamassery, Kochi &bull; Private Walkthroughs
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em]">
                  Plan your occasion with our team.
                </h2>
                <p className="text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
                  Check date availability for our convention and exhibition
                  halls, or speak with our team about stage decoration and event
                  management.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end">
                <Link
                  href="/contact#enquiry-form"
                  className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
                >
                  <span>Enquire About Availability</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Zamra International on WhatsApp"
                  title="Chat on WhatsApp"
                  className="w-[52px] h-[52px] rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white inline-flex items-center justify-center shrink-0 transition-all hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
