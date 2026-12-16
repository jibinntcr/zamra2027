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
import {
  ChatLogModel,
  type IChatLogInput,
  type IChatLogRecord
} from "@/models/ChatLog";
import { BLOG_POSTS_SEED } from "@/data/blog-seed";

export type ActiveStorageBackend = "mongodb" | "vercel-blob" | "local-json";

const BLOB_KEYS = {
  enquiries: "db/enquiries.json",
  blogPosts: "db/blog-posts.json",
  chatLogs: "db/chat-logs.json"
} as const;

function hasVercelBlobConfig(): boolean {
  return Boolean(
    (process.env.BLOB_STORE_ID && process.env.VERCEL_OIDC_TOKEN) ||
      process.env.BLOB_READ_WRITE_TOKEN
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
  return BLOG_POSTS_SEED.map((seed, index) => ({
    ...seed,
    id: `post_seed_${index + 1}`,
    createdAt: seed.publishedAt,
    updatedAt: seed.publishedAt
  }));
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
    content: String(raw.content || ""),
    coverImage: String(
      raw.coverImage || "/img/celebrations/royal-gold-stage.webp"
    ),
    coverAlt: String(raw.coverAlt || raw.title || "Zamra International"),
    category: raw.category || "Weddings & Celebrations",
    tags: Array.isArray(raw.tags) ? raw.tags.map(String) : [],
    authorName: String(raw.authorName || "Zamra Editorial Desk"),
    authorRole: String(
      raw.authorRole || "Events & Hospitality Team • North Kalamassery"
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
  const mongo = await connectToDatabase();
  if (mongo.connected) {
    const count = await BlogPostModel.countDocuments();
    if (count === 0) {
      await BlogPostModel.insertMany(BLOG_POSTS_SEED);
    }
    const docs = await BlogPostModel.find({})
      .sort({ featured: -1, publishedAt: -1 })
      .lean();
    return {
      backend: "mongodb",
      posts: docs.map((d) =>
        normalizeBlogRecord({
          ...(d as unknown as Partial<IBlogPostRecord>),
          id: String(d._id)
        })
      )
    };
  }

  const blobRead = await readPrivateBlobJson<IBlogPostRecord[] | null>(
    BLOB_KEYS.blogPosts,
    null
  );
  if (blobRead.ok) {
    if (!blobRead.value) {
      const seeded = buildSeedBlogRecords();
      const wrote = await writePrivateBlobJson(BLOB_KEYS.blogPosts, seeded);
      if (wrote) {
        return { backend: "vercel-blob", posts: seeded };
      }
    } else {
      return {
        backend: "vercel-blob",
        posts: blobRead.value.map((p) => normalizeBlogRecord(p))
      };
    }
  }

  const local = await readLocalJson<IBlogPostRecord[] | null>(
    "blog-posts.json",
    null
  );
  if (!local) {
    const seeded = buildSeedBlogRecords();
    await writeLocalJson("blog-posts.json", seeded);
    return { backend: "local-json", posts: seeded };
  }
  return {
    backend: "local-json",
    posts: local.map((p) => normalizeBlogRecord(p))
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
    if (wrote) return { post: updatedRecord, backend: "vercel-blob" };
  }

  await writeLocalJson("blog-posts.json", nextPosts);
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

  if (backend === "vercel-blob") {
    const wrote = await writePrivateBlobJson(BLOB_KEYS.blogPosts, nextPosts);
    if (wrote) return true;
  }

  await writeLocalJson("blog-posts.json", nextPosts);
  return true;
}

// ---------------------------------------------------------------------------
// Chat Engine Logs Repository
// ---------------------------------------------------------------------------

export async function appendChatLogRecord(
  input: IChatLogInput
): Promise<void> {
  try {
    const mongo = await connectToDatabase();
    if (mongo.connected) {
      await ChatLogModel.create(input);
      return;
    }

    const record: IChatLogRecord = {
      ...input,
      id: `chat_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString()
    };

    const blobRead = await readPrivateBlobJson<IChatLogRecord[]>(
      BLOB_KEYS.chatLogs,
      []
    );
    if (blobRead.ok) {
      const next = [record, ...blobRead.value].slice(0, 250);
      const wrote = await writePrivateBlobJson(BLOB_KEYS.chatLogs, next);
      if (wrote) return;
    }

    const local = await readLocalJson<IChatLogRecord[]>("chat-logs.json", []);
    await writeLocalJson("chat-logs.json", [record, ...local].slice(0, 250));
  } catch {
    // Non-blocking audit log
  }
}

export async function listChatLogRecords(): Promise<{
  items: IChatLogRecord[];
  backend: ActiveStorageBackend;
}> {
  const mongo = await connectToDatabase();
  if (mongo.connected) {
    const docs = await ChatLogModel.find({})
      .sort({ createdAt: -1 })
      .limit(150)
      .lean();
    return {
      backend: "mongodb",
      items: docs.map((d) => ({
        id: String(d._id),
        sessionId: d.sessionId,
        language: d.language,
        userMessage: d.userMessage,
        assistantReply: d.assistantReply,
        intent: d.intent,
        engine: d.engine,
        createdAt: new Date(d.createdAt).toISOString()
      }))
    };
  }

  const blobRead = await readPrivateBlobJson<IChatLogRecord[]>(
    BLOB_KEYS.chatLogs,
    []
  );
  if (blobRead.ok) {
    return {
      backend: "vercel-blob",
      items: blobRead.value
    };
  }

  const local = await readLocalJson<IChatLogRecord[]>("chat-logs.json", []);
  return {
    backend: "local-json",
    items: local
  };
}
