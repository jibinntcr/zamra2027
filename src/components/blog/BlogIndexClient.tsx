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
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  active
                    ? "bg-zamra-gold text-[#121212] font-semibold shadow-gold"
                    : "bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-zamra-muted hover:text-zamra-text"
                }`}
              >
                {cat === "All" ? "All Articles" : cat}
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

      {/* Featured Lead Editorial Story */}
      {featuredPost ? (
        <Link
          href={`/blog/${featuredPost.slug}`}
          className="group grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-zamra-surface border border-zamra-border shadow-card hover:shadow-card-hover transition-all"
        >
          <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] bg-[#121212] overflow-hidden">
            <Image
              src={featuredPost.coverImage}
              unoptimized={!featuredPost.coverImage.startsWith("/img/")}
              alt={featuredPost.coverAlt || featuredPost.title}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#121212]/80 backdrop-blur-md border border-white/15 text-xs font-medium text-zamra-gold-light">
              Featured Editorial &bull; {featuredPost.category}
            </span>
          </div>

          <div className="lg:col-span-5 p-5 sm:p-10 lg:p-12 flex flex-col justify-between gap-5 sm:gap-6">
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

      {/* Editorial Articles Grid */}
      {gridPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {gridPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group rounded-2xl overflow-hidden bg-zamra-surface border border-zamra-border shadow-card hover:shadow-card-hover transition-all flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-[#121212] overflow-hidden">
                <Image
                  src={post.coverImage}
                  unoptimized={!post.coverImage.startsWith("/img/")}
                  alt={post.coverAlt || post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#121212]/80 backdrop-blur-md border border-white/15 text-[11px] font-medium text-zamra-gold-light">
                  {post.category}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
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

                <div className="pt-4 border-t border-zamra-border flex items-center justify-between text-xs font-semibold text-zamra-text">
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
          ))}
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
