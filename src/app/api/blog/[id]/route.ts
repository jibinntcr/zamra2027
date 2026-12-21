import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { metric } from "@vercel/functions";
import type { BlogCategory, IBlogPostInput } from "@/models/BlogPost";
import {
  deleteBlogPostRecord,
  estimateReadTimeMinutes,
  getBlogPostById,
  slugifyTitle,
  updateBlogPostRecord
} from "@/lib/backend-store";
import { isRequestAdminAuthenticated } from "@/lib/admin-auth";

const VALID_CATEGORIES = new Set<BlogCategory>([
  "Weddings & Celebrations",
  "Conferences & Exhibitions",
  "Architecture & Planning",
  "Venue Updates"
]);

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const post = await getBlogPostById(id);
  if (!post || (!post.published && !isRequestAdminAuthenticated(req))) {
    return NextResponse.json(
      { ok: false, error: "Article not found." },
      { status: 404 }
    );
  }
  return NextResponse.json({ ok: true, post });
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const startedAt = performance.now();

  if (!isRequestAdminAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized. Please sign in to Zamra Studio." },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const body = await req.json();
    const updates: Partial<IBlogPostInput> = {};

    if (body.title !== undefined) {
      const title = String(body.title).trim();
      if (title.length < 4) {
        return NextResponse.json(
          { ok: false, error: "Title must be at least 4 characters." },
          { status: 400 }
        );
      }
      updates.title = title;
    }
    if (body.slug !== undefined) {
      const slug = slugifyTitle(String(body.slug));
      if (slug) updates.slug = slug;
    }
    if (body.subtitle !== undefined) updates.subtitle = String(body.subtitle).trim();
    if (body.excerpt !== undefined) updates.excerpt = String(body.excerpt).trim();
    if (body.content !== undefined) {
      const content = String(body.content).trim();
      if (content.length < 20) {
        return NextResponse.json(
          { ok: false, error: "Article content is too short." },
          { status: 400 }
        );
      }
      updates.content = content;
      if (body.readTimeMinutes === undefined) {
        updates.readTimeMinutes = estimateReadTimeMinutes(content);
      }
    }
    if (body.readTimeMinutes !== undefined && Number(body.readTimeMinutes) > 0) {
      updates.readTimeMinutes = Number(body.readTimeMinutes);
    }
    if (body.coverImage !== undefined) {
      updates.coverImage =
        String(body.coverImage).trim() ||
        "/img/celebrations/royal-gold-stage.webp";
    }
    if (body.coverAlt !== undefined) updates.coverAlt = String(body.coverAlt).trim();
    if (body.category !== undefined) {
      const cat = String(body.category).trim() as BlogCategory;
      if (VALID_CATEGORIES.has(cat)) updates.category = cat;
    }
    if (body.tags !== undefined) {
      updates.tags = Array.isArray(body.tags)
        ? body.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
        : String(body.tags)
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);
    }
    if (body.authorName !== undefined) {
      updates.authorName = String(body.authorName).trim();
    }
    if (body.authorRole !== undefined) {
      updates.authorRole = String(body.authorRole).trim();
    }
    if (body.featured !== undefined) updates.featured = Boolean(body.featured);
    if (body.published !== undefined) updates.published = Boolean(body.published);
    if (body.seoTitle !== undefined) updates.seoTitle = String(body.seoTitle).trim();
    if (body.seoDescription !== undefined) {
      updates.seoDescription = String(body.seoDescription).trim();
    }
    if (body.publishedAt !== undefined && body.publishedAt) {
      updates.publishedAt = new Date(String(body.publishedAt)).toISOString();
    }

    const priorPost = await getBlogPostById(id);
    const result = await updateBlogPostRecord(id, updates);
    if (!result) {
      return NextResponse.json(
        { ok: false, error: "Article not found." },
        { status: 404 }
      );
    }

    revalidatePath("/blog");
    if (priorPost?.slug && priorPost.slug !== result.post.slug) {
      revalidatePath(`/blog/${priorPost.slug}`);
    }
    revalidatePath(`/blog/${result.post.slug}`);
    revalidatePath("/sitemap.xml");

    metric("blog.mutated", 1, { action: "update", outcome: "success" });

    return NextResponse.json({
      ok: true,
      storageMode: result.backend,
      post: result.post
    });
  } catch (error) {
    metric("blog.mutated", 1, { action: "update", outcome: "error" });
    const message =
      error instanceof Error ? error.message : "Failed to update article.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  } finally {
    metric("blog.duration_ms", performance.now() - startedAt);
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!isRequestAdminAuthenticated(req)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized." },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    const priorPost = await getBlogPostById(id);
    const deleted = await deleteBlogPostRecord(id);
    if (!deleted) {
      return NextResponse.json(
        { ok: false, error: "Article not found." },
        { status: 404 }
      );
    }
    revalidatePath("/blog");
    if (priorPost?.slug) {
      revalidatePath(`/blog/${priorPost.slug}`);
    }
    revalidatePath("/sitemap.xml");
    metric("blog.mutated", 1, { action: "delete", outcome: "success" });
    return NextResponse.json({ ok: true });
  } catch (error) {
    metric("blog.mutated", 1, { action: "delete", outcome: "error" });
    const message =
      error instanceof Error ? error.message : "Failed to delete article.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
