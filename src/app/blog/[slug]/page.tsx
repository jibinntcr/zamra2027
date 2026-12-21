import { VenueStructuredData } from "@/components/VenueStructuredData";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock
} from "lucide-react";
import { ArticleBodyRenderer } from "@/components/blog/ArticleBodyRenderer";
import { ArticleShareBar } from "@/components/blog/ArticleShareBar";
import { isServerAdminAuthenticated } from "@/lib/admin-auth";
import { getBlogPostBySlug, listBlogPosts } from "@/lib/backend-store";
import { ZAMRA_BRAND } from "@/data/zamra-data";

export const dynamic = "force-dynamic";

export async function generateMetadata(context: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await context.params;
  const post = await getBlogPostBySlug(slug, { includeDrafts: false });
  if (!post) {
    return { title: "Article Not Found", robots: { index: false, follow: false } };
  }
  const metadata = pageMetadata(
    `/blog/${encodeURIComponent(post.slug)}`,
    post.seoTitle || post.title,
    post.seoDescription || post.excerpt,
    post.coverImage
      ? { url: post.coverImage, alt: post.coverAlt || post.title }
      : undefined,
    post.tags
  );
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt
    }
  };
}

function formatFullDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  } catch {
    return "";
  }
}

export default async function BlogArticlePage(context: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await context.params;
  const isAdmin = await isServerAdminAuthenticated();
  const post = await getBlogPostBySlug(slug, { includeDrafts: isAdmin });

  if (!post) {
    notFound();
  }

  const { posts: allPublished } = await listBlogPosts({ includeDrafts: false });
  const related = allPublished
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  const articleUrl = absoluteUrl(`/blog/${encodeURIComponent(post.slug)}`);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: post.coverImage ? [absoluteUrl(post.coverImage)] : undefined,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.authorName || ZAMRA_BRAND.name
    },
    publisher: {
      "@type": "Organization",
      name: ZAMRA_BRAND.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/img/logo.png")
      }
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl
    },
    keywords: post.tags.join(", ")
  };

  return (
    <>
      <VenueStructuredData
        breadcrumbs={[
          { name: "Editorial & Event Guides", path: "/blog" },
          { name: post.title, path: `/blog/${encodeURIComponent(post.slug)}` }
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c")
        }}
      />
      {/* Obsidian Top Article Header — Centered Symmetrical Editorial Alignment */}
      <section className="relative bg-[#11100E] zamra-jaali-pattern text-white pt-24 sm:pt-36 lg:pt-44 pb-12 sm:pb-16 border-b border-[#C9A227]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-5 text-left">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-white/60"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-white transition-colors">
                Editorial
              </Link>
              <span>/</span>
              <span className="text-zamra-gold-light">{post.category}</span>
            </nav>

            <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-[#C9A227]/40 text-[11px] font-semibold text-[#F5DC84]">
              {post.category}
            </span>
          </div>

          {!post.published ? (
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-xs font-semibold text-amber-300">
              Draft Preview (Visible Only to Signed-In Studio Editors)
            </div>
          ) : null}

          <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.15rem] font-medium leading-[1.12] tracking-[-0.02em]">
            {post.title}
          </h1>

          {post.subtitle ? (
            <p className="text-base sm:text-lg text-white/75 leading-relaxed max-w-3xl">
              {post.subtitle}
            </p>
          ) : null}

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-white/70">
            <div>
              <span className="font-semibold text-white">{post.authorName}</span>
              <span className="text-white/50"> &bull; {post.authorRole}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-zamra-gold-light" />
                <span>{formatFullDate(post.publishedAt)}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-zamra-gold-light" />
                <span>{post.readTimeMinutes} min read</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Symmetrical Editorial Reading Body */}
      <article className="py-12 sm:py-20 bg-zamra-bg transition-colors">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-10">
          {/* Hero Cover Photograph */}
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#11100E] border border-zamra-border shadow-card">
            <Image
              src={post.coverImage}
              unoptimized={!post.coverImage.startsWith("/img/")}
              alt={post.coverAlt || post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          {/* Harmonious Reading Card Surface */}
          <div className="rounded-3xl bg-zamra-surface border border-zamra-border p-6 sm:p-10 lg:p-12 shadow-sm space-y-8">
            <ArticleShareBar title={post.title} url={articleUrl} />

            <ArticleBodyRenderer content={post.content} />

            <ArticleShareBar title={post.title} url={articleUrl} />

            {/* Tags & Back Link */}
            <div className="pt-6 border-t border-zamra-border flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-full bg-zamra-subtle border border-zamra-border text-xs font-medium text-zamra-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-zamra-gold-deep hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to All Guides</span>
              </Link>
            </div>
          </div>

          {/* End-of-Article Hospitality Invitation Card */}
          <div className="rounded-3xl bg-[#11100E] zamra-jaali-pattern border border-[#C9A227]/35 text-white p-6 sm:p-10 space-y-5 shadow-card-hover">
              <span className="zamra-eyebrow text-zamra-gold-light">
                {ZAMRA_BRAND.shortName} &bull; Kalamassery, Kochi
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-medium leading-snug">
                Explore our halls and event services in person.
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Check available dates for your wedding, conference, or
                exhibition—or ask our team about stage decoration, event
                management, and a guided campus walkthrough.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 sm:gap-3 pt-1">
                <Link
                  href="/contact#enquiry-form"
                  className="zamra-enquire-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full text-[#11100E] text-xs font-bold uppercase tracking-[0.14em] sm:tracking-[0.15em]"
                >
                  <span className="relative z-10">Enquire About Availability</span>
                  <ArrowUpRight className="w-4 h-4 relative z-10" />
                </Link>
                <Link
                  href="/venue"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full border border-white/25 hover:border-zamra-gold text-white text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.15em] transition-colors"
                >
                  <span>Explore Venue &amp; Halls</span>
                </Link>
              </div>
          </div>
        </div>
      </article>

      {/* Related Editorial Stories — Equal-Height Symmetrical 3-Col Grid */}
      {related.length > 0 ? (
        <section className="py-20 bg-zamra-subtle border-t border-zamra-border transition-colors">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep">
                  Continue Reading
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-medium text-zamra-text mt-1">
                  More from the Zamra Blog
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-zamra-gold-deep hover:underline"
              >
                <span>All Guides</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="group h-full rounded-2xl overflow-hidden bg-zamra-surface border border-zamra-border hover:border-[#C9A227]/70 shadow-card hover:shadow-card-hover transition-all flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-[#12110E] overflow-hidden shrink-0">
                    <Image
                      src={item.coverImage}
                      unoptimized={!item.coverImage.startsWith("/img/")}
                      alt={item.coverAlt || item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#12110E]/85 backdrop-blur-md border border-[#C9A227]/45 text-[10.5px] font-semibold text-[#F5DC84]">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-zamra-muted">
                        <span>{formatFullDate(item.publishedAt)}</span>
                        <span>{item.readTimeMinutes} min read</span>
                      </div>
                      <h3 className="font-display text-xl font-medium text-zamra-text group-hover:text-zamra-gold-deep transition-colors leading-snug line-clamp-2 min-h-[2.5em]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-zamra-muted line-clamp-2 leading-relaxed">
                        {item.excerpt}
                      </p>
                    </div>
                    <div className="pt-3.5 mt-auto border-t border-zamra-border flex items-center justify-between text-xs">
                      <span className="text-zamra-muted truncate">
                        {item.authorName}
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.11em] text-[11px] text-zamra-gold-deep shrink-0">
                        <span>Read</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
