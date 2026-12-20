import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import type { BlogCategory, IBlogPostInput } from "@/models/BlogPost";
import {
  createBlogPostRecord,
  estimateReadTimeMinutes,
  listBlogPosts,
  slugifyTitle
} from "@/lib/backend-store";
import { isRequestAdminAuthenticated } from "@/lib/admin-auth";

const VALID_CATEGORIES = new Set<BlogCategory>([
  "Weddings & Celebrations",
  "Conferences & Exhibitions",
  "Architecture & Planning",
  "Venue Updates"
]);

export async function GET(req: NextRequest) {
  try {
    const wantsAll = req.nextUrl.searchParams.get("all") === "1";
    const includeDrafts = wantsAll && isRequestAdminAuthenticated(req);
    const { posts, backend } = await listBlogPosts({ includeDrafts });
    return NextResponse.json({
      ok: true,
      storageMode: backend,
      posts
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load blog posts.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const startedAt = performance.now();

  if (!isRequestAdminAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized. Please sign in to Zamra Studio." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();

    const title = String(body.title ?? "").trim();
    const subtitle = String(body.subtitle ?? "").trim();
    const excerpt = String(body.excerpt ?? "").trim();
    const content = String(body.content ?? "").trim();
    const coverImage =
      String(body.coverImage ?? "").trim() ||
      "/img/celebrations/royal-gold-stage.webp";
    const coverAlt = String(body.coverAlt ?? "").trim() || title;
    const rawCategory = String(body.category ?? "").trim() as BlogCategory;
    const category: BlogCategory = VALID_CATEGORIES.has(rawCategory)
      ? rawCategory
      : "Weddings & Celebrations";

    if (title.length < 4) {
      return NextResponse.json(
        { ok: false, error: "Please enter a blog title (at least 4 characters)." },
        { status: 400 }
      );
    }
    if (content.length < 20) {
      return NextResponse.json(
        { ok: false, error: "Please write article content before saving." },
        { status: 400 }
      );
    }

    const baseSlug = slugifyTitle(String(body.slug || title)) || `post-${Date.now()}`;
    const tags: string[] = Array.isArray(body.tags)
      ? body.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
      : String(body.tags ?? "")
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);

    const input: IBlogPostInput = {
      slug: baseSlug,
      title,
      subtitle,
      excerpt:
        excerpt ||
        content
          .replace(/[#>*_`!\[\]\(\)]/g, "")
          .slice(0, 180)
          .trim() + "…",
      content,
      coverImage,
      coverAlt,
      category,
      tags,
      authorName:
        String(body.authorName ?? "").trim() || "Zamra Editorial Desk",
      authorRole:
        String(body.authorRole ?? "").trim() ||
        "Events & Hospitality Team • Kalamassery, Kochi",
      readTimeMinutes:
        Number(body.readTimeMinutes) > 0
          ? Number(body.readTimeMinutes)
          : estimateReadTimeMinutes(content),
      featured: Boolean(body.featured),
      published: body.published !== undefined ? Boolean(body.published) : true,
      seoTitle: String(body.seoTitle ?? "").trim(),
      seoDescription: String(body.seoDescription ?? "").trim(),
      publishedAt: body.publishedAt
        ? new Date(String(body.publishedAt)).toISOString()
        : new Date().toISOString()
    };

    const { post, backend } = await createBlogPostRecord(input);

    revalidatePath("/blog");
    revalidatePath(`/blog/${post.slug}`);

    metric("blog.mutated", 1, { action: "create", outcome: "success" });

    return NextResponse.json(
      { ok: true, storageMode: backend, post },
      { status: 201 }
    );
  } catch (error) {
    metric("blog.mutated", 1, { action: "create", outcome: "error" });
    const message =
      error instanceof Error ? error.message : "Failed to create blog post.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  } finally {
    metric("blog.duration_ms", performance.now() - startedAt);
  }
}
