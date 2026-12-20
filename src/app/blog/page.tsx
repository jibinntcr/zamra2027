import { VenueStructuredData } from "@/components/VenueStructuredData";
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
  "Wedding, Conference & Event Planning Guides in Kochi | Zamra International",
  "Read Zamra International’s editorial guides on Kerala wedding stage decoration, step-free banquet layouts, conferences, and trade exhibitions in Kalamassery, Kochi.",
  {
    url: "/img/og-arches-share.jpg",
    width: 1200,
    height: 630,
    alt: "Champagne ivory Mughlai arches and crystal chandeliers inside Zamra’s main convention hall in Kalamassery, Kochi"
  },
  [
    "Kerala wedding venue planning guide",
    "Kochi conference venue planning",
    "exhibition venue checklist Kerala",
    "step-free wedding venue Kochi"
  ]
);

export default async function BlogPage() {
  const { posts } = await listBlogPosts({ includeDrafts: false });

  return (
    <>
      <VenueStructuredData
        breadcrumbs={[{ name: "Editorial & Event Guides", path: "/blog" }]}
      />
      <PageHero
        breadcrumb="Editorial"
        eyebrow="Zamra Editorial & Event Insights"
        title="Stories, planning guides, and campus updates."
        subtitle="Practical guides on hosting step-free weddings, stage decoration, event management, conferences, and multi-stall exhibitions in Kalamassery, Kochi."
        image="/img/celebrations/golden-lattice-chandeliers.webp"
        imageAlt="Golden lattice wedding stage and crystal chandeliers inside Zamra’s main convention hall"
        actions={
          <>
            <Link
              href="/contact#enquiry-form"
              className="zamra-enquire-btn inline-flex items-center gap-2 min-h-[48px] px-7 rounded-[4px] text-[#11100E] text-xs font-bold uppercase tracking-[0.15em]"
            >
              <span className="relative z-10">Enquire About Availability</span>
              <ArrowUpRight className="w-4 h-4 relative z-10" />
            </Link>
            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-[4px] border border-white/25 hover:border-zamra-gold text-white text-xs font-semibold uppercase tracking-[0.15em] transition-colors"
            >
              <span>Book a Venue Tour</span>
            </Link>
          </>
        }
      />

      <section
        className="py-10 sm:py-24 lg:py-32 bg-zamra-bg transition-colors"
        aria-label="Zamra Blog Articles"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-12 sm:space-y-24">
          <BlogIndexClient posts={posts} />

          {/* Final Enquiry Banner — Sculpted Couture Curve */}
          <div className="relative rounded-tl-[56px] rounded-br-[56px] rounded-tr-[18px] rounded-bl-[18px] overflow-hidden bg-[#11100E] zamra-jaali-pattern text-white border border-[#C9A227]/40 p-6 sm:p-12 lg:p-14 shadow-card-hover">
            <Image
              src="/img/webp/carousel-1.webp"
              alt="Zamra International illuminated evening facade in Kalamassery"
              fill
              sizes="100vw"
              className="object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#11100E]/95 via-[#11100E]/80 to-[#11100E]/50" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-3 sm:space-y-4">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="h-[1px] w-6 sm:w-8 bg-zamra-gold shrink-0" />
                  <span className="zamra-eyebrow text-[10px] sm:text-[11px] leading-snug text-zamra-gold-light">
                    GS Park, Kinfra, Kalamassery &bull; Private Walkthroughs
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.02em]">
                  Plan your occasion with our team.
                </h2>
                <p className="text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
                  Check date availability for our convention and exhibition
                  halls, or speak with our team about stage decoration and event
                  management.
                </p>
              </div>

              <div className="lg:col-span-5 flex items-center gap-2.5 sm:gap-3 lg:justify-end">
                <Link
                  href="/contact#enquiry-form"
                  className="zamra-enquire-btn flex-1 sm:flex-none inline-flex items-center justify-center gap-2 min-h-[50px] sm:min-h-[52px] px-4 sm:px-7 rounded-[4px] text-[#11100E] text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] whitespace-nowrap"
                >
                  <span className="relative z-10">Enquire Availability</span>
                  <ArrowUpRight className="w-4 h-4 relative z-10 shrink-0" />
                </Link>
                <a
                  href={ZAMRA_BRAND.contact.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Zamra International on WhatsApp"
                  title="Chat on WhatsApp"
                  className="w-[50px] h-[50px] sm:w-[52px] sm:h-[52px] rounded-[4px] bg-[#1E8E4B] hover:bg-[#17733C] text-white inline-flex items-center justify-center shrink-0 transition-all hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
