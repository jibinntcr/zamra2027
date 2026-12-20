"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Clock, PenSquare, Search } from "lucide-react";
import type { BlogCategory, IBlogPostRecord } from "@/models/BlogPost";

const CATEGORIES: Array<"All" | BlogCategory> = [
  "All",
  "Weddings & Celebrations",
  "Conferences & Exhibitions",
  "Architecture & Planning",
  "Venue Updates"
];

function formatEditorialDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  } catch {
    return "";
  }
}

export function BlogIndexClient({ posts }: { posts: IBlogPostRecord[] }) {
  const [activeCategory, setActiveCategory] = useState<"All" | BlogCategory>(
    "All"
  );
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      if (activeCategory !== "All" && post.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, activeCategory, search]);

  const featuredPost =
    activeCategory === "All" && !search.trim()
      ? filtered.find((p) => p.featured) || filtered[0] || null
      : null;

  const gridPosts = featuredPost
    ? filtered.filter((p) => p.id !== featuredPost.id)
    : filtered;

  return (
    <div className="space-y-8 sm:space-y-14">
      {/* Filter Pills + Search + Editorial Studio Link */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-5 pb-5 sm:pb-6 border-b border-zamra-border">
        <div
          className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-2 pb-1 sm:pb-0"
          role="tablist"
          aria-label="Filter blog categories"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            const count =
              cat === "All"
                ? posts.length
                : posts.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all inline-flex items-center gap-1.5 ${
                  active
                    ? "bg-zamra-gold text-[#121212] font-semibold shadow-gold"
                    : "bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-zamra-muted hover:text-zamra-text"
                }`}
              >
                <span>{cat === "All" ? "All Articles" : cat}</span>
                <span
                  className={`font-num text-[11px] px-1.5 py-0.5 rounded-full ${
                    active
                      ? "bg-black/15 text-[#121212]"
                      : "bg-zamra-subtle text-zamra-muted"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-zamra-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search topics, halls, guides..."
              aria-label="Search blog articles"
              className="w-full pl-10 pr-4 py-2 rounded-full bg-zamra-surface border border-zamra-border text-sm text-zamra-text placeholder:text-zamra-muted focus:outline-none focus:border-zamra-gold"
            />
          </div>

          <Link
            href="/admin"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zamra-subtle border border-zamra-border hover:border-zamra-gold text-xs font-semibold text-zamra-text transition-colors shrink-0"
          >
            <PenSquare className="w-3.5 h-3.5 text-zamra-gold-deep" />
            <span>Manage Blog</span>
          </Link>
        </div>
      </div>

      {/* Featured Lead Editorial Story — Open Couture Magazine Spread */}
      {featuredPost ? (
        <Link
          href={`/blog/${featuredPost.slug}`}
          className="group grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center"
        >
          <div className="lg:col-span-7 relative pr-2.5 pb-2.5 sm:pr-3.5 sm:pb-3.5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5 right-0 bottom-0 zamra-couture-leaf border border-[#C9A227]/45 group-hover:border-[#C9A227] transition-colors"
            />
            <div className="relative aspect-[16/10.5] zamra-couture-leaf bg-[#121212] overflow-hidden shadow-[0_24px_54px_-16px_rgba(17,16,14,0.24)]">
              <Image
                src={featuredPost.coverImage}
                unoptimized={!featuredPost.coverImage.startsWith("/img/")}
                alt={featuredPost.coverAlt || featuredPost.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-5 px-3.5 py-1.5 rounded-full bg-[#121212]/85 backdrop-blur-md border border-[#C9A227]/45 text-xs font-medium text-zamra-gold-light">
                Featured Editorial &bull; {featuredPost.category}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-5 sm:gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs text-zamra-muted font-medium">
                <span>{formatEditorialDate(featuredPost.publishedAt)}</span>
                <span>&bull;</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-zamra-gold-deep" />
                  <span>{featuredPost.readTimeMinutes} min read</span>
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium leading-[1.14] tracking-[-0.02em] text-zamra-text group-hover:text-zamra-gold-deep transition-colors">
                {featuredPost.title}
              </h2>

              <p className="text-sm sm:text-base text-zamra-muted leading-relaxed">
                {featuredPost.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-zamra-border flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-zamra-text">
                  {featuredPost.authorName}
                </div>
                <div className="text-[11px] text-zamra-muted">
                  {featuredPost.authorRole}
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-zamra-gold-deep group-hover:translate-x-0.5 transition-transform">
                <span>Read Article</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </Link>
      ) : null}

      {/* Editorial Articles — Open Magazine Lookbook with Alternating Arch & Couture Frames */}
      {gridPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start pt-4">
          {gridPosts.map((post, idx) => {
            const shapeClass =
              idx % 3 === 1
                ? "zamra-arch-portal"
                : idx % 3 === 0
                ? "zamra-couture-leaf"
                : "zamra-couture-leaf-alt";
            return (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className={`group flex flex-col space-y-4 ${
                  idx % 3 === 1 ? "lg:mt-6" : ""
                }`}
              >
                <div className="relative pr-2 pb-2">
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-2 left-2 right-0 bottom-0 ${shapeClass} border border-[#C9A227]/40 group-hover:border-[#C9A227] transition-colors`}
                  />
                  <div
                    className={`relative aspect-[16/10.8] ${shapeClass} bg-[#121212] overflow-hidden shadow-card group-hover:shadow-card-hover transition-shadow`}
                  >
                    <Image
                      src={post.coverImage}
                      unoptimized={!post.coverImage.startsWith("/img/")}
                      alt={post.coverAlt || post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <span
                      className={`absolute bottom-3.5 ${
                        idx % 3 === 2 ? "right-4" : "left-4"
                      } px-3 py-1 rounded-full bg-[#121212]/85 backdrop-blur-md border border-[#C9A227]/40 text-[11px] font-medium text-zamra-gold-light`}
                    >
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="px-1 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2.5 text-xs text-zamra-muted">
                      <span>{formatEditorialDate(post.publishedAt)}</span>
                      <span>&bull;</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-zamra-gold-deep" />
                        <span>{post.readTimeMinutes} min read</span>
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-medium leading-snug text-zamra-text group-hover:text-zamra-gold-deep transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-sm text-zamra-muted leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zamra-border flex items-center justify-between text-xs font-semibold text-zamra-text">
                    <span className="text-zamra-muted font-medium truncate">
                      {post.authorName}
                    </span>
                    <span className="inline-flex items-center gap-1 text-zamra-gold-deep shrink-0">
                      <span>Read</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : !featuredPost ? (
        <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-12 text-center space-y-3">
          <h3 className="font-display text-2xl text-zamra-text">
            No matching articles found
          </h3>
          <p className="text-sm text-zamra-muted max-w-md mx-auto">
            Try clearing your search filter or choose another category above.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setSearch("");
            }}
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-zamra-gold text-[#121212] text-xs font-semibold"
          >
            Show All Articles
          </button>
        </div>
      ) : null}
    </div>
  );
}
