import type { MetadataRoute } from "next";
import { listBlogPosts } from "@/lib/backend-store";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

const publicPages: Array<{
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  lastModified: string;
}> = [
  { path: "/", priority: 1, changeFrequency: "weekly", lastModified: "2026-12-20" },
  { path: "/venue", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-20" },
  { path: "/events", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-20" },
  { path: "/gallery", priority: 0.85, changeFrequency: "weekly", lastModified: "2026-12-20" },
  { path: "/contact", priority: 0.85, changeFrequency: "monthly", lastModified: "2026-12-20" },
  { path: "/rooms", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-20" },
  { path: "/blog", priority: 0.75, changeFrequency: "weekly", lastModified: "2026-12-20" },
  { path: "/brand", priority: 0.5, changeFrequency: "yearly", lastModified: "2026-12-20" }
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { posts } = await listBlogPosts({ includeDrafts: false });
  const blogLastModified = posts.reduce(
    (latest, post) => (post.updatedAt > latest ? post.updatedAt : latest),
    "2026-12-20"
  );

  return [
    ...publicPages.map(({ path, priority, changeFrequency, lastModified }) => ({
      url: absoluteUrl(path),
      priority,
      changeFrequency,
      lastModified: path === "/blog" ? blogLastModified : lastModified
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${encodeURIComponent(post.slug)}`),
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.65
    }))
  ];
}
