import type { MetadataRoute } from "next";
import { listBlogPosts } from "@/lib/backend-store";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

// Update the corresponding date after a substantive change to a public page.
const publicPages = [
  { path: "/", priority: 1, lastModified: "2026-12-17" },
  { path: "/venue", priority: 0.8, lastModified: "2026-12-17" },
  { path: "/rooms", priority: 0.8, lastModified: "2026-12-17" },
  { path: "/events", priority: 0.8, lastModified: "2026-12-17" },
  { path: "/gallery", priority: 0.8, lastModified: "2026-12-17" },
  { path: "/contact", priority: 0.8, lastModified: "2026-12-17" },
  { path: "/brand", priority: 0.5, lastModified: "2026-12-17" },
  { path: "/blog", priority: 0.7, lastModified: "2026-12-17" }
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { posts } = await listBlogPosts({ includeDrafts: false });
  const blogLastModified = posts.reduce(
    (latest, post) => post.updatedAt > latest ? post.updatedAt : latest,
    "2026-12-17"
  );

  return [
    ...publicPages.map(({ path, priority, lastModified }) => ({
      url: absoluteUrl(path),
      priority,
      lastModified: path === "/blog" ? blogLastModified : lastModified
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${encodeURIComponent(post.slug)}`),
      lastModified: post.updatedAt,
      priority: 0.6
    }))
  ];
}
