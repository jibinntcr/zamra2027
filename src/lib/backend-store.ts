import { promises as fs } from "fs";
import path from "path";
import { get, put } from "@vercel/blob";
import { connectToDatabase } from "@/lib/mongodb";
import {
  EnquiryModel,
  type EnquiryStatusType,
  type IEnquiryInput,
  type IEnquiryRecord
} from "@/models/Enquiry";
import {
  BlogPostModel,
  type IBlogPostInput,
  type IBlogPostRecord
} from "@/models/BlogPost";
import { GalleryItemModel } from "@/models/GalleryItem";
import { BLOG_POSTS_SEED } from "@/data/blog-seed";
import {
  GALLERY_SEED,
  type GalleryPhoto,
  type OccasionCategory
} from "@/data/zamra-data";
import {
  SOCIAL_PLAN_SEED,
  type SocialCampaignItem,
  type SocialPostStatus
} from "@/data/social-plan-seed";

export type ActiveStorageBackend = "mongodb" | "vercel-blob" | "local-json";

const BLOB_KEYS = {
  enquiries: "db/enquiries.json",
  blogPosts: "db/blog-posts.json",
  blogMeta: "db/blog-meta.json",
  gallery: "db/gallery-items.json",
  socialPlan: "db/social-plan.json"
} as const;

function hasVercelBlobConfig(): boolean {
  return Boolean(
    process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN
  );
}

function getLocalDataDir(): string {
  if (process.env.VERCEL) {
    return path.join("/tmp", "zamra2027-data");
  }
  return path.join(process.cwd(), ".data");
}

async function readLocalJson<T>(filename: string, fallback: T): Promise<T> {
  try {
    const file = path.join(getLocalDataDir(), filename);
    const raw = await fs.readFile(file, "utf-8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeLocalJson<T>(filename: string, data: T): Promise<void> {
  const dir = getLocalDataDir();
  await fs.mkdir(dir, { recursive: true });
  const file = path.join(dir, filename);
  await fs.writeFile(file, JSON.stringify(data, null, 2), "utf-8");
}

async function readPrivateBlobJson<T>(
  pathname: string,
  fallback: T
): Promise<{ ok: boolean; value: T }> {
  if (!hasVercelBlobConfig()) {
    return { ok: false, value: fallback };
  }
  try {
    const result = await get(pathname, {
      access: "private",
      useCache: false
    });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return { ok: true, value: fallback };
    }
    const text = await new Response(result.stream).text();
    return { ok: true, value: JSON.parse(text) as T };
  } catch {
    return { ok: false, value: fallback };
  }
}

async function writePrivateBlobJson<T>(
  pathname: string,
  data: T
): Promise<boolean> {
  if (!hasVercelBlobConfig()) return false;
  try {
    await put(pathname, JSON.stringify(data, null, 2), {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json"
    });
    return true;
  } catch {
    return false;
  }
}

export async function getBackendStorageInfo(): Promise<{
  backend: ActiveStorageBackend;
  label: string;
}> {
  const mongo = await connectToDatabase();
  if (mongo.connected) {
    return {
      backend: "mongodb",
      label: "MongoDB Live Database"
    };
  }
  if (hasVercelBlobConfig()) {
    return {
      backend: "vercel-blob",
      label: "Vercel Cloud Store (zamra2027-data • Private)"
    };
  }
  return {
    backend: "local-json",
    label: "Local Workspace Store (.data/)"
  };
}

// ---------------------------------------------------------------------------
// Enquiries Repository
// ---------------------------------------------------------------------------

function normalizeEnquiryRecord(
  raw: Partial<IEnquiryRecord> & { _id?: unknown; id?: string }
): IEnquiryRecord {
  const now = new Date().toISOString();
  return {
    id: String(raw.id || raw._id || `enq_${Date.now()}`),
    reference: String(raw.reference || ""),
    requestedService: raw.requestedService || "venue-and-events",
    occasion: raw.occasion || "",
    preferredSpace: String(raw.preferredSpace || "advise"),
    eventDate: String(raw.eventDate || ""),
    guestCount: Number(raw.guestCount || 0),
    fullName: String(raw.fullName || ""),
    phone: String(raw.phone || ""),
    email: String(raw.email || ""),
    notes: String(raw.notes || ""),
    status: raw.status || "new",
    source: raw.source || "contact-form",
    language: raw.language || "en",
    createdAt: raw.createdAt
      ? new Date(raw.createdAt).toISOString()
      : now,
    updatedAt: raw.updatedAt
      ? new Date(raw.updatedAt).toISOString()
      : now
  };
}

export async function createEnquiryRecord(
  input: IEnquiryInput
): Promise<{ record: IEnquiryRecord; backend: ActiveStorageBackend }> {
  const mongo = await connectToDatabase();
  if (mongo.connected) {
    const doc = await EnquiryModel.create(input);
    return {
      backend: "mongodb",
      record: normalizeEnquiryRecord({
        id: String(doc._id),
        reference: doc.reference,
        requestedService: doc.requestedService,
        occasion: doc.occasion,
        preferredSpace: doc.preferredSpace,
        eventDate: doc.eventDate,
        guestCount: doc.guestCount,
        fullName: doc.fullName,
        phone: doc.phone,
        email: doc.email,
        notes: doc.notes,
        status: doc.status,
        source: doc.source,
        language: doc.language,
        createdAt: doc.createdAt.toISOString(),
        updatedAt: doc.updatedAt.toISOString()
      })
    };
  }

  const now = new Date().toISOString();
  const record: IEnquiryRecord = normalizeEnquiryRecord({
    ...input,
    id: `enq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: now,
    updatedAt: now
  });

  const blobRead = await readPrivateBlobJson<IEnquiryRecord[]>(
    BLOB_KEYS.enquiries,
    []
  );
  if (blobRead.ok) {
    const next = [record, ...blobRead.value];
    const wrote = await writePrivateBlobJson(BLOB_KEYS.enquiries, next);
    if (wrote) {
      return { record, backend: "vercel-blob" };
    }
  }

  const localExisting = await readLocalJson<IEnquiryRecord[]>(
    "enquiries.json",
    []
  );
  await writeLocalJson("enquiries.json", [record, ...localExisting]);
  return { record, backend: "local-json" };
}

export async function listEnquiryRecords(): Promise<{
  items: IEnquiryRecord[];
  backend: ActiveStorageBackend;
}> {
  const mongo = await connectToDatabase();
  if (mongo.connected) {
    const docs = await EnquiryModel.find({})
      .sort({ createdAt: -1 })
      .limit(500)
      .lean();
    return {
      backend: "mongodb",
      items: docs.map((d) =>
        normalizeEnquiryRecord({
          ...(d as unknown as Partial<IEnquiryRecord>),
          id: String(d._id)
        })
      )
    };
  }

  const blobRead = await readPrivateBlobJson<IEnquiryRecord[]>(
    BLOB_KEYS.enquiries,
    []
  );
  if (blobRead.ok) {
    return {
      backend: "vercel-blob",
      items: blobRead.value.map((item) => normalizeEnquiryRecord(item))
    };
  }

  const local = await readLocalJson<IEnquiryRecord[]>("enquiries.json", []);
  return {
    backend: "local-json",
    items: local.map((item) => normalizeEnquiryRecord(item))
  };
}

export async function updateEnquiryStatusRecord(
  idOrRef: string,
  status: EnquiryStatusType
): Promise<IEnquiryRecord | null> {
  const mongo = await connectToDatabase();
  if (mongo.connected) {
    const query = mongoose.isValidObjectId(idOrRef)
      ? { $or: [{ _id: idOrRef }, { reference: idOrRef }] }
      : { reference: idOrRef };
    const updated = await EnquiryModel.findOneAndUpdate(
      query,
      { $set: { status } },
      { new: true }
    ).lean();
    if (!updated) return null;
    return normalizeEnquiryRecord({
      ...(updated as unknown as Partial<IEnquiryRecord>),
      id: String(updated._id)
    });
  }

  const blobRead = await readPrivateBlobJson<IEnquiryRecord[]>(
    BLOB_KEYS.enquiries,
    []
  );
  if (blobRead.ok) {
    let matched: IEnquiryRecord | null = null;
    const next = blobRead.value.map((raw) => {
      const item = normalizeEnquiryRecord(raw);
      if (item.id === idOrRef || item.reference === idOrRef) {
        matched = {
          ...item,
          status,
          updatedAt: new Date().toISOString()
        };
        return matched;
      }
      return item;
    });
    if (matched) {
      await writePrivateBlobJson(BLOB_KEYS.enquiries, next);
      return matched;
    }
  }

  const local = await readLocalJson<IEnquiryRecord[]>("enquiries.json", []);
  let matchedLocal: IEnquiryRecord | null = null;
  const nextLocal = local.map((raw) => {
    const item = normalizeEnquiryRecord(raw);
    if (item.id === idOrRef || item.reference === idOrRef) {
      matchedLocal = {
        ...item,
        status,
        updatedAt: new Date().toISOString()
      };
      return matchedLocal;
    }
    return item;
  });
  if (matchedLocal) {
    await writeLocalJson("enquiries.json", nextLocal);
  }
  return matchedLocal;
}

export async function updateEnquiryDetailsRecord(
  idOrRef: string,
  updates: Partial<
    Pick<
      IEnquiryInput,
      | "fullName"
      | "phone"
      | "email"
      | "occasion"
      | "eventDate"
      | "notes"
      | "language"
    >
  >
): Promise<{ record: IEnquiryRecord; backend: ActiveStorageBackend } | null> {
  const mongo = await connectToDatabase();
  if (mongo.connected) {
    const query = mongoose.isValidObjectId(idOrRef)
      ? { $or: [{ _id: idOrRef }, { reference: idOrRef }] }
      : { reference: idOrRef };
    const updated = await EnquiryModel.findOneAndUpdate(
      query,
      { $set: updates },
      { new: true }
    ).lean();
    if (!updated) return null;
    return {
      backend: "mongodb",
      record: normalizeEnquiryRecord({
        ...(updated as unknown as Partial<IEnquiryRecord>),
        id: String(updated._id)
      })
    };
  }

  const blobRead = await readPrivateBlobJson<IEnquiryRecord[]>(
    BLOB_KEYS.enquiries,
    []
  );
  if (blobRead.ok) {
    let matched: IEnquiryRecord | null = null;
    const next = blobRead.value.map((raw) => {
      const item = normalizeEnquiryRecord(raw);
      if (item.id === idOrRef || item.reference === idOrRef) {
        matched = normalizeEnquiryRecord({
          ...item,
          ...updates,
          updatedAt: new Date().toISOString()
        });
        return matched;
      }
      return item;
    });
    if (matched) {
      const wrote = await writePrivateBlobJson(BLOB_KEYS.enquiries, next);
      if (wrote) {
        return { record: matched, backend: "vercel-blob" };
      }
    }
  }

  const local = await readLocalJson<IEnquiryRecord[]>("enquiries.json", []);
  let matchedLocal: IEnquiryRecord | null = null;
  const nextLocal = local.map((raw) => {
    const item = normalizeEnquiryRecord(raw);
    if (item.id === idOrRef || item.reference === idOrRef) {
      matchedLocal = normalizeEnquiryRecord({
        ...item,
        ...updates,
        updatedAt: new Date().toISOString()
      });
      return matchedLocal;
    }
    return item;
  });
  if (matchedLocal) {
    await writeLocalJson("enquiries.json", nextLocal);
    return { record: matchedLocal, backend: "local-json" };
  }
  return null;
}

export async function deleteEnquiryRecord(idOrRef: string): Promise<boolean> {
  const mongo = await connectToDatabase();
  if (mongo.connected) {
    const query = mongoose.isValidObjectId(idOrRef)
      ? { $or: [{ _id: idOrRef }, { reference: idOrRef }] }
      : { reference: idOrRef };
    const res = await EnquiryModel.deleteOne(query);
    return res.deletedCount > 0;
  }

  const blobRead = await readPrivateBlobJson<IEnquiryRecord[]>(
    BLOB_KEYS.enquiries,
    []
  );
  if (blobRead.ok) {
    const next = blobRead.value.filter((raw) => {
      const item = normalizeEnquiryRecord(raw);
      return item.id !== idOrRef && item.reference !== idOrRef;
    });
    if (next.length !== blobRead.value.length) {
      await writePrivateBlobJson(BLOB_KEYS.enquiries, next);
      return true;
    }
  }

  const local = await readLocalJson<IEnquiryRecord[]>("enquiries.json", []);
  const nextLocal = local.filter((raw) => {
    const item = normalizeEnquiryRecord(raw);
    return item.id !== idOrRef && item.reference !== idOrRef;
  });
  if (nextLocal.length !== local.length) {
    await writeLocalJson("enquiries.json", nextLocal);
    return true;
  }
  return false;
}

export async function countStoredEnquiriesByDate(
  eventDate: string,
  preferredSpace?: string
): Promise<{ count: number; backend: ActiveStorageBackend }> {
  const { items, backend } = await listEnquiryRecords();
  const count = items.filter((item) => {
    if (item.eventDate !== eventDate) return false;
    if (
      preferredSpace &&
      preferredSpace !== "advise" &&
      item.preferredSpace !== "advise" &&
      item.preferredSpace !== preferredSpace
    ) {
      return false;
    }
    return true;
  }).length;
  return { count, backend };
}

// ---------------------------------------------------------------------------
// Blog CMS Repository (Auto-Seeds 4 Authentic Zamra Articles on First Run)
// ---------------------------------------------------------------------------

import mongoose from "mongoose";

function buildSeedBlogRecords(): IBlogPostRecord[] {
  return BLOG_POSTS_SEED.map((seed) => ({
    ...seed,
    id: `post_seed_${seed.slug}`,
    createdAt: seed.publishedAt,
    updatedAt: seed.publishedAt
  }));
}

const LEGACY_IMAGE_REPLACEMENTS: Record<string, string> = {
  "/img/webp/gallery-16.webp": "/img/webp/gallery-08.webp",
  "/img/webp/gallery-02.webp": "/img/webp/carousel-2.webp",
  "/img/webp/gallery-14.webp": "/img/webp/gallery-13.webp",
  "/img/webp/gallery-17.webp": "/img/webp/gallery-15.webp",
  "/img/celebrations/chandelier-aisle-arch.webp":
    "/img/celebrations/floral-arch-stage.webp",
  "/img/celebrations/mini-hall-boutique-stage.webp":
    "/img/zamra-stages/sage-gold-lantern-arches.webp",
  "/img/celebrations/wedding-confetti-moment.webp":
    "/img/celebrations/couple-celebration-entry.webp",
  "/img/celebrations/blossom-welcome-promenade.webp":
    "/img/celebrations/chandelier-gala-banquet.webp"
};

function repairLegacyImagePath(value: string, fallback = ""): string {
  const trimmed = String(value || "").trim();
  if (!trimmed) return fallback;
  return LEGACY_IMAGE_REPLACEMENTS[trimmed] || trimmed;
}

function repairLegacyInlineMarkdownImages(content: string): string {
  let next = String(content || "");
  for (const [legacyPath, replacementPath] of Object.entries(
    LEGACY_IMAGE_REPLACEMENTS
  )) {
    if (next.includes(legacyPath)) {
      next = next.split(legacyPath).join(replacementPath);
    }
  }
  return next;
}

function normalizeBlogRecord(
  raw: Partial<IBlogPostRecord> & { _id?: unknown; id?: string }
): IBlogPostRecord {
  const now = new Date().toISOString();
  return {
    id: String(raw.id || raw._id || `post_${Date.now()}`),
    slug: String(raw.slug || "")
      .trim()
      .toLowerCase(),
    title: String(raw.title || ""),
    subtitle: String(raw.subtitle || ""),
    excerpt: String(raw.excerpt || ""),
    content: repairLegacyInlineMarkdownImages(String(raw.content || "")),
    coverImage: repairLegacyImagePath(
      String(raw.coverImage || ""),
      "/img/celebrations/royal-gold-stage.webp"
    ),
    coverAlt: String(raw.coverAlt || raw.title || "Zamra International"),
    category: raw.category || "Weddings & Celebrations",
    tags: Array.isArray(raw.tags) ? raw.tags.map(String) : [],
    authorName: String(raw.authorName || "Zamra Editorial Desk"),
    authorRole: String(
      raw.authorRole || "Events & Hospitality Team • Kalamassery, Kochi"
    ),
    readTimeMinutes: Math.max(1, Number(raw.readTimeMinutes || 4)),
    featured: Boolean(raw.featured),
    published: raw.published !== undefined ? Boolean(raw.published) : true,
    seoTitle: String(raw.seoTitle || ""),
    seoDescription: String(raw.seoDescription || ""),
    publishedAt: raw.publishedAt
      ? new Date(raw.publishedAt).toISOString()
      : now,
    createdAt: raw.createdAt ? new Date(raw.createdAt).toISOString() : now,
    updatedAt: raw.updatedAt ? new Date(raw.updatedAt).toISOString() : now
  };
}

export function estimateReadTimeMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.min(30, Math.round(words / 185)));
}

export function slugifyTitle(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 96);
}

async function loadAllBlogPostsRaw(): Promise<{
  posts: IBlogPostRecord[];
  backend: ActiveStorageBackend;
}> {
  const seedRecords = buildSeedBlogRecords();

  const mongo = await connectToDatabase();
  if (mongo.connected) {
    const count = await BlogPostModel.countDocuments();
    if (count === 0) {
      await BlogPostModel.insertMany(BLOG_POSTS_SEED);
    } else {
      const existingDocs = await BlogPostModel.find({}, { slug: 1 }).lean();
      const existingSlugs = new Set(
        existingDocs.map((d) => String(d.slug || "").toLowerCase())
      );
      const missingSeeds = BLOG_POSTS_SEED.filter(
        (s) => !existingSlugs.has(s.slug.toLowerCase())
      );
      if (missingSeeds.length > 0) {
        // Only unset existing featured flag if no article is featured yet
        const toInsert = missingSeeds.map((s) => ({
          ...s,
          featured: existingSlugs.size === 0 ? s.featured : false
        }));
        await BlogPostModel.insertMany(toInsert, { ordered: false }).catch(
          () => null
        );
      }
    }
    const docs = await BlogPostModel.find({})
      .sort({ featured: -1, publishedAt: -1 })
      .lean();
    const normalizedDocs = docs.map((d) =>
      normalizeBlogRecord({
        ...(d as unknown as Partial<IBlogPostRecord>),
        id: String(d._id)
      })
    );
    await Promise.all(
      docs.map((d, idx) => {
        const repaired = normalizedDocs[idx];
        if (
          String(d.coverImage || "") !== repaired.coverImage ||
          String(d.content || "") !== repaired.content
        ) {
          return BlogPostModel.updateOne(
            { _id: d._id },
            {
              $set: {
                coverImage: repaired.coverImage,
                content: repaired.content
              }
            }
          ).catch(() => null);
        }
        return null;
      })
    );
    return {
      backend: "mongodb",
      posts: normalizedDocs
    };
  }

  const blobRead = await readPrivateBlobJson<IBlogPostRecord[] | null>(
    BLOB_KEYS.blogPosts,
    null
  );
  if (blobRead.ok) {
    if (!blobRead.value) {
      const wrote = await writePrivateBlobJson(BLOB_KEYS.blogPosts, seedRecords);
      await writePrivateBlobJson(BLOB_KEYS.blogMeta, {
        seededSlugs: seedRecords.map((s) => s.slug)
      });
      if (wrote) {
        return { backend: "vercel-blob", posts: seedRecords };
      }
    } else {
      const rawBlogList = blobRead.value;
      const current = rawBlogList.map((p) => normalizeBlogRecord(p));
      const wasBlogHealed = rawBlogList.some(
        (raw, idx) =>
          String(raw.coverImage || "") !== current[idx].coverImage ||
          String(raw.content || "") !== current[idx].content
      );
      const metaRead = await readPrivateBlobJson<{ seededSlugs?: string[] }>(
        BLOB_KEYS.blogMeta,
        {}
      );
      const knownSeeded = new Set(
        (metaRead.value?.seededSlugs || []).map((s) => s.toLowerCase())
      );
      const currentSlugs = new Set(current.map((p) => p.slug.toLowerCase()));
      const newHasFeatured = seedRecords.some(
        (s) =>
          s.featured &&
          !currentSlugs.has(s.slug.toLowerCase()) &&
          !knownSeeded.has(s.slug.toLowerCase())
      );

      const newSeedRecords = seedRecords.filter(
        (s) =>
          !currentSlugs.has(s.slug.toLowerCase()) &&
          !knownSeeded.has(s.slug.toLowerCase())
      );

      if (newSeedRecords.length > 0) {
        const updatedCurrent = newHasFeatured
          ? current.map((p) =>
              p.id === "post_seed_1" ? { ...p, featured: false } : p
            )
          : current;
        const merged = [...newSeedRecords, ...updatedCurrent];
        await writePrivateBlobJson(BLOB_KEYS.blogPosts, merged);
        await writePrivateBlobJson(BLOB_KEYS.blogMeta, {
          seededSlugs: Array.from(
            new Set([
              ...Array.from(knownSeeded),
              ...seedRecords.map((s) => s.slug.toLowerCase())
            ])
          )
        });
        return { backend: "vercel-blob", posts: merged };
      }

      if (wasBlogHealed) {
        await writePrivateBlobJson(BLOB_KEYS.blogPosts, current);
      }

      return {
        backend: "vercel-blob",
        posts: current
      };
    }
  }

  const local = await readLocalJson<IBlogPostRecord[] | null>(
    "blog-posts.json",
    null
  );
  if (!local) {
    await writeLocalJson("blog-posts.json", seedRecords);
    await writeLocalJson("blog-meta.json", {
      seededSlugs: seedRecords.map((s) => s.slug)
    });
    return { backend: "local-json", posts: seedRecords };
  }

  const currentLocal = local.map((p) => normalizeBlogRecord(p));
  const wasLocalBlogHealed = local.some(
    (raw, idx) =>
      String(raw.coverImage || "") !== currentLocal[idx].coverImage ||
      String(raw.content || "") !== currentLocal[idx].content
  );
  const localMeta = await readLocalJson<{ seededSlugs?: string[] }>(
    "blog-meta.json",
    {}
  );
  const knownLocalSeeded = new Set(
    (localMeta.seededSlugs || []).map((s) => s.toLowerCase())
  );
  const currentLocalSlugs = new Set(
    currentLocal.map((p) => p.slug.toLowerCase())
  );
  const hasLocalFeatured = currentLocal.some((p) => p.featured);
  const missingLocal = seedRecords
    .filter(
      (s) =>
        !currentLocalSlugs.has(s.slug.toLowerCase()) &&
        !knownLocalSeeded.has(s.slug.toLowerCase())
    )
    .map((s) =>
      hasLocalFeatured && s.featured ? { ...s, featured: false } : s
    );

  if (missingLocal.length > 0) {
    const mergedLocal = [...missingLocal, ...currentLocal];
    await writeLocalJson("blog-posts.json", mergedLocal);
    await writeLocalJson("blog-meta.json", {
      seededSlugs: Array.from(
        new Set([
          ...Array.from(knownLocalSeeded),
          ...seedRecords.map((s) => s.slug.toLowerCase())
        ])
      )
    });
    return { backend: "local-json", posts: mergedLocal };
  }

  if (wasLocalBlogHealed) {
    await writeLocalJson("blog-posts.json", currentLocal);
  }

  return {
    backend: "local-json",
    posts: currentLocal
  };
}

export async function listBlogPosts(options?: {
  includeDrafts?: boolean;
}): Promise<{
  posts: IBlogPostRecord[];
  backend: ActiveStorageBackend;
}> {
  const { posts, backend } = await loadAllBlogPostsRaw();
  const filtered = options?.includeDrafts
    ? posts
    : posts.filter((p) => p.published);

  filtered.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return (
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  });

  return { posts: filtered, backend };
}

export async function getBlogPostBySlug(
  slug: string,
  options?: { includeDrafts?: boolean }
): Promise<IBlogPostRecord | null> {
  const normalizedSlug = slug.trim().toLowerCase();
  const { posts } = await listBlogPosts({
    includeDrafts: options?.includeDrafts
  });
  return posts.find((p) => p.slug === normalizedSlug) || null;
}

export async function getBlogPostById(
  id: string
): Promise<IBlogPostRecord | null> {
  const { posts } = await loadAllBlogPostsRaw();
  return posts.find((p) => p.id === id || p.slug === id) || null;
}

export async function createBlogPostRecord(
  input: IBlogPostInput
): Promise<{ post: IBlogPostRecord; backend: ActiveStorageBackend }> {
  const mongo = await connectToDatabase();
  if (mongo.connected) {
    if (input.featured) {
      await BlogPostModel.updateMany({}, { $set: { featured: false } });
    }
    const existingSlug = await BlogPostModel.findOne({ slug: input.slug });
    const finalSlug = existingSlug
      ? `${input.slug}-${Math.floor(100 + Math.random() * 900)}`
      : input.slug;
    const created = await BlogPostModel.create({ ...input, slug: finalSlug });
    return {
      backend: "mongodb",
      post: normalizeBlogRecord({
        ...(created.toObject() as unknown as Partial<IBlogPostRecord>),
        id: String(created._id)
      })
    };
  }

  const { posts, backend } = await loadAllBlogPostsRaw();
  const slugTaken = posts.some((p) => p.slug === input.slug);
  const finalSlug = slugTaken
    ? `${input.slug}-${Math.floor(100 + Math.random() * 900)}`
    : input.slug;
  const now = new Date().toISOString();

  const record: IBlogPostRecord = normalizeBlogRecord({
    ...input,
    slug: finalSlug,
    id: `post_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: now,
    updatedAt: now
  });

  const nextPosts = [
    record,
    ...posts.map((p) => (input.featured ? { ...p, featured: false } : p))
  ];

  if (backend === "vercel-blob") {
    const wrote = await writePrivateBlobJson(BLOB_KEYS.blogPosts, nextPosts);
    if (wrote) return { post: record, backend: "vercel-blob" };
  }

  await writeLocalJson("blog-posts.json", nextPosts);
  return { post: record, backend: "local-json" };
}

export async function updateBlogPostRecord(
  id: string,
  updates: Partial<IBlogPostInput>
): Promise<{ post: IBlogPostRecord; backend: ActiveStorageBackend } | null> {
  const mongo = await connectToDatabase();
  if (mongo.connected) {
    if (updates.featured) {
      await BlogPostModel.updateMany(
        { _id: { $ne: id } },
        { $set: { featured: false } }
      );
    }
    const query = mongoose.isValidObjectId(id)
      ? { $or: [{ _id: id }, { slug: id }] }
      : { slug: id };
    const updated = await BlogPostModel.findOneAndUpdate(
      query,
      { $set: updates },
      { new: true }
    ).lean();
    if (!updated) return null;
    return {
      backend: "mongodb",
      post: normalizeBlogRecord({
        ...(updated as unknown as Partial<IBlogPostRecord>),
        id: String(updated._id)
      })
    };
  }

  const { posts, backend } = await loadAllBlogPostsRaw();
  const idx = posts.findIndex((p) => p.id === id || p.slug === id);
  if (idx === -1) return null;

  const existing = posts[idx];
  const candidateSlug = updates.slug
    ? slugifyTitle(updates.slug) || existing.slug
    : existing.slug;
  const slugConflict = posts.some(
    (p, i) => i !== idx && p.slug === candidateSlug
  );
  const finalSlug = slugConflict
    ? `${candidateSlug}-${Math.floor(100 + Math.random() * 900)}`
    : candidateSlug;

  const updatedRecord: IBlogPostRecord = normalizeBlogRecord({
    ...existing,
    ...updates,
    id: existing.id,
    slug: finalSlug,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString()
  });

  const nextPosts = posts.map((p, i) => {
    if (i === idx) return updatedRecord;
    if (updates.featured) return { ...p, featured: false };
    return p;
  });

  if (backend === "vercel-blob") {
    const wrote = await writePrivateBlobJson(BLOB_KEYS.blogPosts, nextPosts);
    await writePrivateBlobJson(BLOB_KEYS.blogMeta, {
      seededSlugs: BLOG_POSTS_SEED.map((s) => s.slug.toLowerCase())
    });
    if (wrote) return { post: updatedRecord, backend: "vercel-blob" };
  }

  await writeLocalJson("blog-posts.json", nextPosts);
  await writeLocalJson("blog-meta.json", {
    seededSlugs: BLOG_POSTS_SEED.map((s) => s.slug.toLowerCase())
  });
  return { post: updatedRecord, backend: "local-json" };
}

export async function deleteBlogPostRecord(id: string): Promise<boolean> {
  const mongo = await connectToDatabase();
  if (mongo.connected) {
    const query = mongoose.isValidObjectId(id)
      ? { $or: [{ _id: id }, { slug: id }] }
      : { slug: id };
    const res = await BlogPostModel.deleteOne(query);
    return res.deletedCount > 0;
  }

  const { posts, backend } = await loadAllBlogPostsRaw();
  const nextPosts = posts.filter((p) => p.id !== id && p.slug !== id);
  if (nextPosts.length === posts.length) return false;

  const allSeedSlugs = BLOG_POSTS_SEED.map((s) => s.slug.toLowerCase());

  if (backend === "vercel-blob") {
    const wrote = await writePrivateBlobJson(BLOB_KEYS.blogPosts, nextPosts);
    await writePrivateBlobJson(BLOB_KEYS.blogMeta, {
      seededSlugs: allSeedSlugs
    });
    if (wrote) return true;
  }

  await writeLocalJson("blog-posts.json", nextPosts);
  await writeLocalJson("blog-meta.json", {
    seededSlugs: allSeedSlugs
  });
  return true;
}

// ---------------------------------------------------------------------------
// Gallery Photos Repository (Auto-Seeds 30 Zamra Event Photos + Custom Uploads)
// ---------------------------------------------------------------------------

export const OCCASION_LABELS: Record<OccasionCategory, string> = {
  weddings: "Weddings & Receptions",
  conferences: "Conferences & Conventions",
  exhibitions: "Exhibitions & Trade Shows",
  venue: "Architecture & Arrival"
};

export interface IGalleryPhotoInput {
  src: string;
  webp?: string;
  width?: number;
  height?: number;
  category: OccasionCategory;
  occasionLabel?: string;
  hall: string;
  title: string;
  caption: string;
  featured?: boolean;
  objectPosition?: string;
}

const RETIRED_GALLERY_SEED_IDS = new Set([
  "gal-cel-08",
  "gal-cel-02",
  "gal-cel-11",
  "gal-cel-06",
  "gal-16",
  "gal-14",
  "gal-17"
]);

function normalizeGalleryPhoto(
  raw: Partial<GalleryPhoto> & { photoId?: string; _id?: unknown }
): GalleryPhoto {
  const id = String(raw.id || raw.photoId || raw._id || `gal_${Date.now()}`);
  const cat: OccasionCategory =
    raw.category === "weddings" ||
    raw.category === "conferences" ||
    raw.category === "exhibitions" ||
    raw.category === "venue"
      ? raw.category
      : "weddings";
  let imageUrl = repairLegacyImagePath(String(raw.webp || raw.src || ""));
  let srcUrl = repairLegacyImagePath(String(raw.src || imageUrl));
  if (id === "gal-ext-01" && imageUrl === "/img/webp/carousel-1.webp") {
    imageUrl = "/img/celebrations/zamra-grand-facade-4k.webp";
    srcUrl = "/img/celebrations/zamra-grand-facade-4k.webp";
  }
  return {
    id,
    src: srcUrl,
    webp: imageUrl,
    width: Number(raw.width || 1440),
    height: Number(raw.height || 960),
    category: cat,
    occasionLabel: String(raw.occasionLabel || OCCASION_LABELS[cat]),
    hall: String(raw.hall || "Main Convention Hall"),
    title: String(raw.title || "Zamra International Event"),
    caption: String(raw.caption || ""),
    featured: Boolean(raw.featured),
    ...(raw.objectPosition ? { objectPosition: String(raw.objectPosition) } : {})
  };
}

function healAndMergeGalleryPhotos(rawList: GalleryPhoto[]): {
  items: GalleryPhoto[];
  changed: boolean;
} {
  let changed = false;
  const activeNormalized: GalleryPhoto[] = [];

  for (const raw of rawList) {
    const rawId = String(raw.id || "");
    if (RETIRED_GALLERY_SEED_IDS.has(rawId)) {
      changed = true;
      continue;
    }
    const norm = normalizeGalleryPhoto(raw);
    if (
      String(raw.src || "") !== norm.src ||
      String(raw.webp || "") !== norm.webp
    ) {
      changed = true;
    }
    activeNormalized.push(norm);
  }

  const { merged, addedCount } = mergeMissingNewStageSeeds(activeNormalized);
  if (addedCount > 0) {
    changed = true;
  }

  return { items: merged, changed };
}

function mergeMissingNewStageSeeds(existing: GalleryPhoto[]): {
  merged: GalleryPhoto[];
  addedCount: number;
} {
  // One-time migration for the 'Zamra Images' collection (gal-zimg-01..15):
  // if none of gal-zimg-* exist yet in persisted storage, prepend them so live /gallery updates automatically.
  const hasNewStageBatch = existing.some(
    (item) =>
      item.id.startsWith("gal-zimg-") ||
      item.webp.startsWith("/img/zamra-stages/")
  );
  if (hasNewStageBatch) {
    return { merged: existing, addedCount: 0 };
  }
  const newStageItems = GALLERY_SEED.filter((g) =>
    g.id.startsWith("gal-zimg-")
  ).map((g) => normalizeGalleryPhoto(g));
  return {
    merged: [...newStageItems, ...existing],
    addedCount: newStageItems.length
  };
}

async function loadAllGalleryPhotosRaw(): Promise<{
  items: GalleryPhoto[];
  backend: ActiveStorageBackend;
}> {
  const mongo = await connectToDatabase();
  if (mongo.connected) {
    const count = await GalleryItemModel.countDocuments();
    if (count === 0) {
      await GalleryItemModel.insertMany(
        GALLERY_SEED.map((g) => ({
          photoId: g.id,
          src: g.src,
          webp: g.webp,
          width: g.width,
          height: g.height,
          category: g.category,
          occasionLabel: g.occasionLabel,
          hall: g.hall,
          title: g.title,
          caption: g.caption,
          featured: Boolean(g.featured)
        }))
      );
    } else {
      await GalleryItemModel.deleteMany({
        photoId: { $in: Array.from(RETIRED_GALLERY_SEED_IDS) }
      }).catch(() => null);

      const hasZimg = await GalleryItemModel.exists({
        photoId: { $regex: /^gal-zimg-/ }
      });
      if (!hasZimg) {
        const newSeeds = GALLERY_SEED.filter((g) =>
          g.id.startsWith("gal-zimg-")
        );
        if (newSeeds.length > 0) {
          await GalleryItemModel.insertMany(
            newSeeds.map((g) => ({
              photoId: g.id,
              src: g.src,
              webp: g.webp,
              width: g.width,
              height: g.height,
              category: g.category,
              occasionLabel: g.occasionLabel,
              hall: g.hall,
              title: g.title,
              caption: g.caption,
              featured: Boolean(g.featured)
            }))
          );
        }
      }
    }
    const docs = await GalleryItemModel.find({}).sort({ createdAt: -1 }).lean();
    const normalizedItems = docs.map((d) =>
      normalizeGalleryPhoto({
        ...(d as unknown as Partial<GalleryPhoto> & { photoId?: string }),
        id: d.photoId || String(d._id)
      })
    );
    await Promise.all(
      docs.map((d, idx) => {
        const norm = normalizedItems[idx];
        if (String(d.src || "") !== norm.src || String(d.webp || "") !== norm.webp) {
          return GalleryItemModel.updateOne(
            { _id: d._id },
            { $set: { src: norm.src, webp: norm.webp } }
          ).catch(() => null);
        }
        return null;
      })
    );
    return {
      backend: "mongodb",
      items: normalizedItems
    };
  }

  const blobRead = await readPrivateBlobJson<GalleryPhoto[] | null>(
    BLOB_KEYS.gallery,
    null
  );
  if (blobRead.ok) {
    if (!blobRead.value) {
      const seeded = GALLERY_SEED.map((g) => normalizeGalleryPhoto(g));
      const wrote = await writePrivateBlobJson(BLOB_KEYS.gallery, seeded);
      if (wrote) {
        return { backend: "vercel-blob", items: seeded };
      }
    } else {
      const { items: healedBlobItems, changed: blobChanged } =
        healAndMergeGalleryPhotos(blobRead.value);
      if (blobChanged) {
        await writePrivateBlobJson(BLOB_KEYS.gallery, healedBlobItems);
      }
      return {
        backend: "vercel-blob",
        items: healedBlobItems
      };
    }
  }

  const local = await readLocalJson<GalleryPhoto[] | null>(
    "gallery-items.json",
    null
  );
  if (!local) {
    const seeded = GALLERY_SEED.map((g) => normalizeGalleryPhoto(g));
    await writeLocalJson("gallery-items.json", seeded);
    return { backend: "local-json", items: seeded };
  }
  const { items: healedLocalItems, changed: localChanged } =
    healAndMergeGalleryPhotos(local);
  if (localChanged) {
    await writeLocalJson("gallery-items.json", healedLocalItems);
  }
  return {
    backend: "local-json",
    items: healedLocalItems
  };
}

export async function listGalleryPhotos(category?: string | null): Promise<{
  items: GalleryPhoto[];
  backend: ActiveStorageBackend;
}> {
  const { items, backend } = await loadAllGalleryPhotosRaw();
  const filtered =
    category && category !== "all"
      ? items.filter((item) => item.category === category)
      : items;
  return { items: filtered, backend };
}

export async function createGalleryPhotoRecord(
  input: IGalleryPhotoInput
): Promise<{ item: GalleryPhoto; backend: ActiveStorageBackend }> {
  const photoId = `gal_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const normalized = normalizeGalleryPhoto({
    ...input,
    id: photoId,
    webp: input.webp || input.src,
    occasionLabel: input.occasionLabel || OCCASION_LABELS[input.category]
  });

  const mongo = await connectToDatabase();
  if (mongo.connected) {
    await GalleryItemModel.create({
      photoId: normalized.id,
      src: normalized.src,
      webp: normalized.webp,
      width: normalized.width,
      height: normalized.height,
      category: normalized.category,
      occasionLabel: normalized.occasionLabel,
      hall: normalized.hall,
      title: normalized.title,
      caption: normalized.caption,
      featured: Boolean(normalized.featured)
    });
    return { item: normalized, backend: "mongodb" };
  }

  const { items, backend } = await loadAllGalleryPhotosRaw();
  const next = [normalized, ...items];

  if (backend === "vercel-blob") {
    const wrote = await writePrivateBlobJson(BLOB_KEYS.gallery, next);
    if (wrote) return { item: normalized, backend: "vercel-blob" };
  }

  await writeLocalJson("gallery-items.json", next);
  return { item: normalized, backend: "local-json" };
}

export async function updateGalleryPhotoRecord(
  id: string,
  updates: Partial<IGalleryPhotoInput>
): Promise<{ item: GalleryPhoto; backend: ActiveStorageBackend } | null> {
  const mongo = await connectToDatabase();
  if (mongo.connected) {
    const setDoc: Record<string, unknown> = {};
    if (updates.title !== undefined) setDoc.title = updates.title;
    if (updates.caption !== undefined) setDoc.caption = updates.caption;
    if (updates.hall !== undefined) setDoc.hall = updates.hall;
    if (updates.category !== undefined) {
      setDoc.category = updates.category;
      setDoc.occasionLabel =
        updates.occasionLabel || OCCASION_LABELS[updates.category];
    }
    if (updates.featured !== undefined) setDoc.featured = Boolean(updates.featured);
    if (updates.src !== undefined) {
      setDoc.src = updates.src;
      setDoc.webp = updates.webp || updates.src;
    }

    const updated = await GalleryItemModel.findOneAndUpdate(
      { photoId: id },
      { $set: setDoc },
      { new: true }
    ).lean();
    if (!updated) return null;
    return {
      backend: "mongodb",
      item: normalizeGalleryPhoto({
        ...(updated as unknown as Partial<GalleryPhoto> & { photoId?: string }),
        id: updated.photoId || String(updated._id)
      })
    };
  }

  const { items, backend } = await loadAllGalleryPhotosRaw();
  const idx = items.findIndex((g) => g.id === id);
  if (idx === -1) return null;

  const current = items[idx];
  const nextCat = updates.category || current.category;
  const updatedItem = normalizeGalleryPhoto({
    ...current,
    ...updates,
    id: current.id,
    category: nextCat,
    occasionLabel:
      updates.category && !updates.occasionLabel
        ? OCCASION_LABELS[nextCat]
        : updates.occasionLabel || current.occasionLabel,
    webp: updates.webp || updates.src || current.webp,
    src: updates.src || current.src
  });

  const next = items.map((g, i) => (i === idx ? updatedItem : g));

  if (backend === "vercel-blob") {
    const wrote = await writePrivateBlobJson(BLOB_KEYS.gallery, next);
    if (wrote) return { item: updatedItem, backend: "vercel-blob" };
  }

  await writeLocalJson("gallery-items.json", next);
  return { item: updatedItem, backend: "local-json" };
}

export async function deleteGalleryPhotoRecord(id: string): Promise<boolean> {
  const mongo = await connectToDatabase();
  if (mongo.connected) {
    const res = await GalleryItemModel.deleteOne({ photoId: id });
    return res.deletedCount > 0;
  }

  const { items, backend } = await loadAllGalleryPhotosRaw();
  const next = items.filter((g) => g.id !== id);
  if (next.length === items.length) return false;

  if (backend === "vercel-blob") {
    const wrote = await writePrivateBlobJson(BLOB_KEYS.gallery, next);
    if (wrote) return true;
  }

  await writeLocalJson("gallery-items.json", next);
  return true;
}

// ---------------------------------------------------------------------------
// Social Media Campaign Plan Repository (Persisted in Cloud / Local Store)
// ---------------------------------------------------------------------------

export async function listSocialPlanItems(): Promise<{
  items: SocialCampaignItem[];
  backend: ActiveStorageBackend;
}> {
  const blobRead = await readPrivateBlobJson<SocialCampaignItem[] | null>(
    BLOB_KEYS.socialPlan,
    null
  );
  if (blobRead.ok) {
    if (!blobRead.value) {
      await writePrivateBlobJson(BLOB_KEYS.socialPlan, SOCIAL_PLAN_SEED);
      return { backend: "vercel-blob", items: SOCIAL_PLAN_SEED };
    }
    const healedBlobSocial = blobRead.value.map((item) => ({
      ...item,
      visualAsset: repairLegacyImagePath(
        item.visualAsset,
        "/img/celebrations/royal-gold-stage.webp"
      )
    }));
    const socialBlobChanged = blobRead.value.some(
      (raw, idx) => raw.visualAsset !== healedBlobSocial[idx].visualAsset
    );
    if (socialBlobChanged) {
      await writePrivateBlobJson(BLOB_KEYS.socialPlan, healedBlobSocial);
    }
    return { backend: "vercel-blob", items: healedBlobSocial };
  }

  const local = await readLocalJson<SocialCampaignItem[] | null>(
    "social-plan.json",
    null
  );
  if (!local) {
    await writeLocalJson("social-plan.json", SOCIAL_PLAN_SEED);
    return { backend: "local-json", items: SOCIAL_PLAN_SEED };
  }
  const healedLocalSocial = local.map((item) => ({
    ...item,
    visualAsset: repairLegacyImagePath(
      item.visualAsset,
      "/img/celebrations/royal-gold-stage.webp"
    )
  }));
  const socialLocalChanged = local.some(
    (raw, idx) => raw.visualAsset !== healedLocalSocial[idx].visualAsset
  );
  if (socialLocalChanged) {
    await writeLocalJson("social-plan.json", healedLocalSocial);
  }
  return { backend: "local-json", items: healedLocalSocial };
}

export async function updateSocialPlanStatusRecord(
  id: string,
  status: SocialPostStatus
): Promise<SocialCampaignItem | null> {
  const { items, backend } = await listSocialPlanItems();
  let updated: SocialCampaignItem | null = null;
  const next = items.map((item) => {
    if (item.id === id) {
      updated = { ...item, status };
      return updated;
    }
    return item;
  });
  if (!updated) return null;

  if (backend === "vercel-blob") {
    await writePrivateBlobJson(BLOB_KEYS.socialPlan, next);
    return updated;
  }
  await writeLocalJson("social-plan.json", next);
  return updated;
}

export async function createSocialPlanItemRecord(
  input: Omit<SocialCampaignItem, "id">
): Promise<SocialCampaignItem> {
  const { items, backend } = await listSocialPlanItems();
  const created: SocialCampaignItem = {
    ...input,
    id: `soc_custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
  };
  const next = [created, ...items];
  if (backend === "vercel-blob") {
    await writePrivateBlobJson(BLOB_KEYS.socialPlan, next);
    return created;
  }
  await writeLocalJson("social-plan.json", next);
  return created;
}

export async function deleteSocialPlanItemRecord(id: string): Promise<boolean> {
  const { items, backend } = await listSocialPlanItems();
  const next = items.filter((i) => i.id !== id);
  if (next.length === items.length) return false;
  if (backend === "vercel-blob") {
    await writePrivateBlobJson(BLOB_KEYS.socialPlan, next);
    return true;
  }
  await writeLocalJson("social-plan.json", next);
  return true;
}
