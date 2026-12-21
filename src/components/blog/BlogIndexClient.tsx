"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  Search,
  Sparkles
} from "lucide-react";
import type { BlogCategory, IBlogPostRecord } from "@/models/BlogPost";

const CATEGORY_TABS: ReadonlyArray<{
  key: "All" | BlogCategory;
  shortLabel: string;
}> = [
  { key: "All", shortLabel: "All Guides" },
  { key: "Weddings & Celebrations", shortLabel: "Weddings & Celebrations" },
  { key: "Conferences & Exhibitions", shortLabel: "Conferences & Expos" },
  { key: "Architecture & Planning", shortLabel: "Architecture & Planning" },
  { key: "Venue Updates", shortLabel: "Venue Updates" }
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

const FALLBACK_BLOG_COVER = "/img/celebrations/royal-gold-stage.webp";

export function BlogIndexClient({ posts }: { posts: IBlogPostRecord[] }) {
  const [activeCategory, setActiveCategory] = useState<"All" | BlogCategory>(
    "All"
  );
  const [search, setSearch] = useState("");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const resolveCoverSrc = (post: IBlogPostRecord) =>
    failedImages[post.id] || !post.coverImage?.trim()
      ? FALLBACK_BLOG_COVER
      : post.coverImage.trim();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      if (activeCategory !== "All" && post.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        (post.subtitle || "").toLowerCase().includes(q) ||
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
    <div className="space-y-10 sm:space-y-14">
      {/* 1. Symmetrical Single-Row Filter & Search Toolbar (Zero Orphan Wrapped Pill on Desktop!) */}
      <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-3 sm:p-4 shadow-sm flex flex-col xl:flex-row xl:items-center justify-between gap-3.5">
        <div
          className="flex overflow-x-auto no-scrollbar sm:flex-wrap items-center gap-1.5 sm:gap-2"
          role="tablist"
          aria-label="Filter blog categories"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = activeCategory === tab.key;
            const count =
              tab.key === "All"
                ? posts.length
                : posts.filter((p) => p.category === tab.key).length;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab.key)}
                className={`shrink-0 h-10 px-3.5 rounded-full text-xs font-semibold transition-all inline-flex items-center gap-1.5 whitespace-nowrap ${
                  active
                    ? "bg-[#12110E] text-[#F5DC84] shadow-sm ring-1 ring-[#C9A227]/50"
                    : "bg-zamra-subtle/75 border border-zamra-border hover:border-zamra-gold text-zamra-muted hover:text-zamra-text"
                }`}
              >
                <span>{tab.shortLabel}</span>
                <span
                  className={`font-num text-[10.5px] px-1.5 py-0.5 rounded-full leading-none ${
                    active
                      ? "bg-[#C9A227] text-[#12110E] font-bold"
                      : "bg-zamra-surface text-zamra-muted border border-zamra-border/80"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full xl:w-64 shrink-0">
          <Search className="w-4 h-4 text-zamra-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search guides & topics..."
            aria-label="Search blog articles"
            className="w-full h-10 pl-9 pr-4 rounded-full bg-zamra-subtle/70 border border-zamra-border text-xs sm:text-sm text-zamra-text placeholder:text-zamra-muted focus:bg-zamra-surface focus:outline-none focus:border-zamra-gold transition-colors"
          />
        </div>
      </div>

      {/* 2. Symmetrical Elevated Featured Lead Story Card */}
      {featuredPost ? (
        <Link
          href={`/blog/${featuredPost.slug}`}
          className="group rounded-3xl bg-zamra-surface border border-zamra-border hover:border-[#C9A227]/70 shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          {/* Left 7 Cols: Flush Edge-to-Edge 4K Cover Image */}
          <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[410px] bg-[#12110E] overflow-hidden">
            <Image
              src={resolveCoverSrc(featuredPost)}
              unoptimized={!resolveCoverSrc(featuredPost).startsWith("/img/")}
              alt={featuredPost.coverAlt || featuredPost.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              onError={() =>
                setFailedImages((prev) =>
                  prev[featuredPost.id]
                    ? prev
                    : { ...prev, [featuredPost.id]: true }
                )
              }
              className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
            <div className="absolute top-4 left-4 sm:top-5 sm:left-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#12110E]/90 backdrop-blur-md border border-[#C9A227]/55 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5DC84]">
                <Sparkles className="w-3 h-3" />
                <span>Featured Guide</span>
              </span>
              <span className="px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white/95">
                {featuredPost.category}
              </span>
            </div>
          </div>

          {/* Right 5 Cols: Balanced Vertical Editorial Column */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs text-zamra-muted font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-zamra-gold-deep" />
                  <span>{formatEditorialDate(featuredPost.publishedAt)}</span>
                </span>
                <span>&bull;</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-zamra-gold-deep" />
                  <span>{featuredPost.readTimeMinutes} min read</span>
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-medium leading-[1.18] tracking-[-0.02em] text-zamra-text group-hover:text-zamra-gold-deep transition-colors">
                {featuredPost.title}
              </h2>

              <p className="text-sm sm:text-[15px] text-zamra-muted leading-[1.72] line-clamp-4">
                {featuredPost.excerpt}
              </p>
            </div>

            <div className="pt-5 border-t border-zamra-border flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-zamra-text truncate">
                  {featuredPost.authorName}
                </div>
                <div className="text-[11px] text-zamra-muted truncate">
                  {featuredPost.authorRole}
                </div>
              </div>

              <span className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zamra-gold group-hover:bg-zamra-gold-hover text-[#12110E] text-xs font-bold uppercase tracking-[0.12em] transition-colors">
                <span>Read Guide</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </Link>
      ) : null}

      {/* 3. Strictly Symmetrical Equal-Height 3-Column Editorial Grid */}
      {gridPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {gridPosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group h-full rounded-2xl bg-zamra-surface border border-zamra-border hover:border-[#C9A227]/70 shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Uniform 16:10 Image Header Across Every Card */}
              <div className="relative aspect-[16/10] w-full bg-[#12110E] overflow-hidden shrink-0">
                <Image
                  src={resolveCoverSrc(post)}
                  unoptimized={!resolveCoverSrc(post).startsWith("/img/")}
                  alt={post.coverAlt || post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  onError={() =>
                    setFailedImages((prev) =>
                      prev[post.id] ? prev : { ...prev, [post.id]: true }
                    )
                  }
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15" />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#12110E]/85 backdrop-blur-md border border-[#C9A227]/45 text-[10.5px] font-semibold tracking-[0.04em] text-[#F5DC84]">
                  {post.category}
                </span>
              </div>

              {/* Uniform Equal-Height Card Body With Bottom-Pinned Footer */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-zamra-muted font-medium">
                    <span>{formatEditorialDate(post.publishedAt)}</span>
                    <span className="inline-flex items-center gap-1 font-num">
                      <Clock className="w-3.5 h-3.5 text-zamra-gold-deep" />
                      <span>{post.readTimeMinutes} min read</span>
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-[1.32rem] font-medium leading-[1.26] text-zamra-text group-hover:text-zamra-gold-deep transition-colors line-clamp-2 min-h-[2.52em]">
                    {post.title}
                  </h3>

                  <p className="text-[13.5px] text-zamra-muted leading-[1.66] line-clamp-3 min-h-[4.95em]">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-3.5 mt-auto border-t border-zamra-border flex items-center justify-between gap-3 text-xs">
                  <span className="text-zamra-muted font-medium truncate">
                    {post.authorName}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.11em] text-[11px] text-zamra-gold-deep shrink-0">
                    <span>Read Guide</span>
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
