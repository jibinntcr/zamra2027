"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bold,
  CheckCircle2,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Heading2,
  Heading3,
  ImagePlus,
  Inbox,
  Italic,
  List,
  Lock,
  LogOut,
  MessageSquareText,
  PenSquare,
  Phone,
  Plus,
  Quote,
  RefreshCw,
  Search,
  Sparkles,
  Star,
  Trash2,
  Upload,
  X
} from "lucide-react";
import { ArticleBodyRenderer } from "@/components/blog/ArticleBodyRenderer";
import { GALLERY_SEED, ZAMRA_BRAND } from "@/data/zamra-data";
import type { BlogCategory, IBlogPostRecord } from "@/models/BlogPost";
import type { IChatLogRecord } from "@/models/ChatLog";
import type { EnquiryStatusType, IEnquiryRecord } from "@/models/Enquiry";

const BLOG_CATEGORIES: BlogCategory[] = [
  "Weddings & Celebrations",
  "Conferences & Exhibitions",
  "Architecture & Planning",
  "Venue Updates"
];

const ENQUIRY_STATUS_LABELS: Record<EnquiryStatusType, string> = {
  new: "New",
  contacted: "Contacted",
  "site-visit-scheduled": "Tour Scheduled",
  confirmed: "Confirmed"
};

interface BlogDraftForm {
  id?: string;
  title: string;
  slug: string;
  subtitle: string;
  excerpt: string;
  content: string;
  coverImage: string;
  coverAlt: string;
  category: BlogCategory;
  tagsInput: string;
  authorName: string;
  authorRole: string;
  featured: boolean;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
}

const EMPTY_DRAFT: BlogDraftForm = {
  title: "",
  slug: "",
  subtitle: "",
  excerpt: "",
  content: `Write your opening paragraph here, introducing the occasion, hall setup, or planning insight at **Zamra International** in North Kalamassery, Kochi.\n\n## Key Highlights\n\n- Pillarless Main Convention Hall accommodating up to 3,500 seated guests\n- Same-level step-free Dining Hall seating about 800 guests per sitting\n- In-house Event Decoration, Event Management, and 500+ car parking\n\n> "Where every occasion finds its space in North Kalamassery, Kochi."`,
  coverImage: "/img/celebrations/royal-gold-stage.webp",
  coverAlt: "Zamra International Convention & Exhibition Centre",
  category: "Weddings & Celebrations",
  tagsInput: "Weddings, North Kalamassery, Event Planning",
  authorName: "Zamra Editorial Desk",
  authorRole: "Events & Hospitality Team • North Kalamassery",
  featured: false,
  published: true,
  seoTitle: "",
  seoDescription: ""
};

function clientSlugify(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 96);
}

function formatDateTime(iso?: string): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return iso;
  }
}

export function AdminStudioClient({
  initialAuthenticated,
  initialStorageLabel
}: {
  initialAuthenticated: boolean;
  initialStorageLabel: string;
}) {
  const searchParams = useSearchParams();

  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [storageLabel, setStorageLabel] = useState(initialStorageLabel);
  const [passcode, setPasscode] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const [activeTab, setActiveTab] = useState<"blog" | "enquiries" | "chat">(
    "blog"
  );
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState<string>("");

  // Blog state
  const [posts, setPosts] = useState<IBlogPostRecord[]>([]);
  const [editingOpen, setEditingOpen] = useState(false);
  const [editorView, setEditorView] = useState<"split" | "write" | "preview">(
    "split"
  );
  const [form, setForm] = useState<BlogDraftForm>(EMPTY_DRAFT);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [savingPost, setSavingPost] = useState(false);
  const [editorError, setEditorError] = useState("");
  const [photoModalMode, setPhotoModalMode] = useState<
    null | "cover" | "inline"
  >(null);
  const [uploadingCover, setUploadingCover] = useState(false);

  // Enquiries state
  const [enquiries, setEnquiries] = useState<IEnquiryRecord[]>([]);
  const [enquiryFilter, setEnquiryFilter] = useState<"all" | EnquiryStatusType>(
    "all"
  );
  const [enquirySearch, setEnquirySearch] = useState("");

  // Chat logs state
  const [chatLogs, setChatLogs] = useState<IChatLogRecord[]>([]);

  const contentRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? "" : curr));
    }, 3800);
  }

  const loadWorkspaceData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [blogRes, enqRes, chatRes] = await Promise.all([
        fetch("/api/blog?all=1"),
        fetch("/api/enquiries"),
        fetch("/api/admin/chat-logs")
      ]);

      if (blogRes.status === 401 || enqRes.status === 401) {
        setAuthenticated(false);
        return;
      }

      const [blogJson, enqJson, chatJson] = await Promise.all([
        blogRes.json(),
        enqRes.json(),
        chatRes.json()
      ]);

      if (blogJson.ok && Array.isArray(blogJson.posts)) {
        setPosts(blogJson.posts);
      }
      if (enqJson.ok && Array.isArray(enqJson.enquiries)) {
        setEnquiries(enqJson.enquiries);
      }
      if (chatJson.ok && Array.isArray(chatJson.logs)) {
        setChatLogs(chatJson.logs);
      }
    } catch {
      // ignore transient network errors
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadWorkspaceData();
    }
  }, [authenticated, loadWorkspaceData]);

  // Deep-link ?edit=<postId> from /blog/[slug]
  useEffect(() => {
    const editId = searchParams?.get("edit");
    if (!authenticated || !editId || posts.length === 0) return;
    const found = posts.find((p) => p.id === editId || p.slug === editId);
    if (found) {
      openEditPost(found);
    }
  }, [authenticated, searchParams, posts]);

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode })
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setAuthenticated(true);
        if (data.storage?.label) setStorageLabel(data.storage.label);
        setPasscode("");
      } else {
        setAuthError(data.error || "Incorrect Studio passcode.");
      }
    } catch {
      setAuthError("Unable to reach authentication endpoint.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleSignOut() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false);
    setEditingOpen(false);
  }

  // -------------------------------------------------------------------------
  // Blog Editor Actions
  // -------------------------------------------------------------------------

  function openNewPost() {
    setForm(EMPTY_DRAFT);
    setSlugManuallyEdited(false);
    setEditorError("");
    setEditingOpen(true);
    setActiveTab("blog");
  }

  function openEditPost(post: IBlogPostRecord) {
    setForm({
      id: post.id,
      title: post.title,
      slug: post.slug,
      subtitle: post.subtitle || "",
      excerpt: post.excerpt,
      content: post.content,
      coverImage: post.coverImage,
      coverAlt: post.coverAlt || post.title,
      category: post.category,
      tagsInput: post.tags.join(", "),
      authorName: post.authorName,
      authorRole: post.authorRole,
      featured: post.featured,
      published: post.published,
      seoTitle: post.seoTitle || "",
      seoDescription: post.seoDescription || ""
    });
    setSlugManuallyEdited(true);
    setEditorError("");
    setEditingOpen(true);
    setActiveTab("blog");
  }

  function insertMarkdownSnippet(
    prefix: string,
    suffix = "",
    placeholder = "text"
  ) {
    const el = contentRef.current;
    if (!el) {
      setForm((prev) => ({
        ...prev,
        content: `${prev.content}\n${prefix}${placeholder}${suffix}`
      }));
      return;
    }

    const start = el.selectionStart ?? form.content.length;
    const end = el.selectionEnd ?? form.content.length;
    const selected = form.content.slice(start, end) || placeholder;
    const nextContent =
      form.content.slice(0, start) +
      prefix +
      selected +
      suffix +
      form.content.slice(end);

    setForm((prev) => ({ ...prev, content: nextContent }));
    requestAnimationFrame(() => {
      el.focus();
      const cursor = start + prefix.length + selected.length;
      el.setSelectionRange(cursor, cursor);
    });
  }

  async function handleImageFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    setEditorError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd
      });
      const data = await res.json();
      if (res.ok && data.ok && data.url) {
        setForm((prev) => ({ ...prev, coverImage: data.url }));
        showToast("Cover photograph uploaded to backend storage.");
      } else {
        setEditorError(data.error || "Image upload failed.");
      }
    } catch {
      setEditorError("Network error while uploading image.");
    } finally {
      setUploadingCover(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function saveArticle(publishOverride?: boolean) {
    setEditorError("");
    if (form.title.trim().length < 4) {
      setEditorError("Please enter an article title (at least 4 characters).");
      return;
    }
    if (form.content.trim().length < 20) {
      setEditorError("Please write your article content before saving.");
      return;
    }

    const published =
      publishOverride !== undefined ? publishOverride : form.published;

    setSavingPost(true);
    try {
      const payload = {
        title: form.title.trim(),
        slug: form.slug.trim() || clientSlugify(form.title),
        subtitle: form.subtitle.trim(),
        excerpt: form.excerpt.trim(),
        content: form.content.trim(),
        coverImage: form.coverImage.trim(),
        coverAlt: form.coverAlt.trim() || form.title.trim(),
        category: form.category,
        tags: form.tagsInput
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        authorName: form.authorName.trim(),
        authorRole: form.authorRole.trim(),
        featured: form.featured,
        published,
        seoTitle: form.seoTitle.trim(),
        seoDescription: form.seoDescription.trim()
      };

      const isEdit = Boolean(form.id);
      const res = await fetch(
        isEdit ? `/api/blog/${encodeURIComponent(form.id!)}` : "/api/blog",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }
      );
      const data = await res.json();

      if (res.ok && data.ok && data.post) {
        await loadWorkspaceData();
        setForm((prev) => ({
          ...prev,
          id: data.post.id,
          slug: data.post.slug,
          published: data.post.published
        }));
        showToast(
          published
            ? "Article published live to /blog!"
            : "Draft saved to backend."
        );
      } else {
        setEditorError(data.error || "Unable to save article.");
      }
    } catch {
      setEditorError("Network error while saving article.");
    } finally {
      setSavingPost(false);
    }
  }

  async function togglePostQuickFlag(
    post: IBlogPostRecord,
    field: "published" | "featured"
  ) {
    const res = await fetch(`/api/blog/${encodeURIComponent(post.id)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: !post[field] })
    });
    if (res.ok) {
      await loadWorkspaceData();
      showToast(
        field === "published"
          ? !post.published
            ? "Article published live."
            : "Article moved to drafts."
          : !post.featured
          ? "Marked as featured lead story."
          : "Removed featured badge."
      );
    }
  }

  async function deleteArticle(post: IBlogPostRecord) {
    const confirmed = window.confirm(
      `Delete "${post.title}" permanently from the blog?`
    );
    if (!confirmed) return;

    const res = await fetch(`/api/blog/${encodeURIComponent(post.id)}`, {
      method: "DELETE"
    });
    if (res.ok) {
      if (form.id === post.id) setEditingOpen(false);
      await loadWorkspaceData();
      showToast("Article deleted.");
    }
  }

  // -------------------------------------------------------------------------
  // Enquiries Actions
  // -------------------------------------------------------------------------

  async function handleEnquiryStatusChange(
    id: string,
    status: EnquiryStatusType
  ) {
    setEnquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    const res = await fetch("/api/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status })
    });
    if (res.ok) {
      showToast(`Enquiry marked as ${ENQUIRY_STATUS_LABELS[status]}.`);
    } else {
      await loadWorkspaceData();
    }
  }

  function exportEnquiriesCsv() {
    const headers = [
      "Reference",
      "Full Name",
      "Phone",
      "Email",
      "Occasion",
      "Service",
      "Preferred Date",
      "Guests",
      "Status",
      "Source",
      "Language",
      "Notes",
      "Created At"
    ];
    const rows = enquiries.map((e) =>
      [
        e.reference,
        e.fullName,
        e.phone,
        e.email || "",
        e.occasion || "",
        e.requestedService,
        e.eventDate || "",
        String(e.guestCount || ""),
        e.status || "new",
        e.source || "contact-form",
        e.language || "en",
        (e.notes || "").replace(/\r?\n/g, " "),
        e.createdAt
      ]
        .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `zamra-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const filteredEnquiries = useMemo(() => {
    const q = enquirySearch.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (enquiryFilter !== "all" && item.status !== enquiryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.reference.toLowerCase().includes(q) ||
        (item.occasion || "").toLowerCase().includes(q) ||
        (item.notes || "").toLowerCase().includes(q)
      );
    });
  }, [enquiries, enquiryFilter, enquirySearch]);

  const wordCount = useMemo(
    () => form.content.trim().split(/\s+/).filter(Boolean).length,
    [form.content]
  );
  const estimatedReadMin = Math.max(2, Math.round(wordCount / 185));
  const newEnquiryCount = enquiries.filter((e) => e.status === "new").length;

  // -------------------------------------------------------------------------
  // Sign-In Screen
  // -------------------------------------------------------------------------

  if (!authenticated) {
    return (
      <section className="min-h-[85vh] pt-32 pb-20 px-4 sm:px-8 bg-zamra-bg flex items-center justify-center">
        <div className="w-full max-w-md rounded-2xl bg-zamra-surface border border-zamra-border shadow-card-hover overflow-hidden">
          <div className="bg-[#121212] text-white p-7 space-y-2 border-b border-white/10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-medium text-zamra-gold-light">
              <Lock className="w-3.5 h-3.5" />
              <span>Zamra Backend &amp; Editorial Studio</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-medium">
              Sign in to manage Blog &amp; Enquiries
            </h1>
            <p className="text-xs text-white/65 leading-relaxed">
              Publish and edit blog articles, review customer enquiries, and
              monitor bilingual chat concierge conversations.
            </p>
          </div>

          <form onSubmit={handleSignIn} className="p-7 space-y-5">
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-zamra-subtle border border-zamra-border text-xs text-zamra-muted">
              <Database className="w-4 h-4 text-zamra-gold-deep shrink-0" />
              <span className="truncate">
                Storage: <strong className="text-zamra-text">{storageLabel}</strong>
              </span>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="studio-passcode"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-zamra-muted"
              >
                Studio Passcode
              </label>
              <input
                id="studio-passcode"
                type="password"
                required
                autoFocus
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter Studio passcode"
                className="w-full px-4 py-3 rounded-xl bg-zamra-bg border border-zamra-border text-sm text-zamra-text focus:outline-none focus:border-zamra-gold"
              />
            </div>

            {authError ? (
              <p className="text-xs text-red-600 font-medium">{authError}</p>
            ) : null}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full min-h-[48px] rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all disabled:opacity-60"
            >
              {authLoading ? "Verifying..." : "Open Zamra Studio"}
            </button>

            <div className="text-center">
              <Link
                href="/blog"
                className="text-xs text-zamra-muted hover:text-zamra-gold-deep underline"
              >
                Return to Public Blog
              </Link>
            </div>
          </form>
        </div>
      </section>
    );
  }

  // -------------------------------------------------------------------------
  // Authenticated Backend Studio Workspace
  // -------------------------------------------------------------------------

  return (
    <section className="min-h-screen pt-28 sm:pt-32 pb-24 bg-zamra-bg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-8">
        {/* Studio Top Control Bar */}
        <div className="rounded-2xl bg-[#121212] text-white p-6 sm:p-8 shadow-card-hover flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-[11px] font-semibold text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>{storageLabel}</span>
              </span>
              <span className="text-xs text-white/50">
                North Kalamassery Backend Workspace
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-medium">
              Zamra Editorial &amp; Enquiries Studio
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={openNewPost}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-xs sm:text-sm font-semibold shadow-gold transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>New Blog Article</span>
            </button>

            <Link
              href="/blog"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-medium text-white transition-colors"
            >
              <span>Live Blog</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={loadWorkspaceData}
              title="Refresh data"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 inline-flex items-center justify-center text-white transition-colors"
            >
              <RefreshCw
                className={`w-4 h-4 ${loadingData ? "animate-spin" : ""}`}
              />
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              title="Sign out"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/15 hover:border-red-400/60 text-xs text-white/75 hover:text-white transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Toast Notification */}
        {toast ? (
          <div className="rounded-xl bg-emerald-950 text-emerald-200 border border-emerald-500/40 px-4 py-3 text-xs sm:text-sm font-medium flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{toast}</span>
            </span>
            <button
              type="button"
              onClick={() => setToast("")}
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : null}

        {/* Workspace Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-zamra-border pb-4">
          <button
            type="button"
            onClick={() => setActiveTab("blog")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              activeTab === "blog"
                ? "bg-zamra-gold text-[#121212] shadow-gold"
                : "bg-zamra-surface border border-zamra-border text-zamra-muted hover:text-zamra-text"
            }`}
          >
            <PenSquare className="w-4 h-4" />
            <span>Blog Editor &amp; Articles ({posts.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("enquiries");
              setEditingOpen(false);
            }}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              activeTab === "enquiries"
                ? "bg-zamra-gold text-[#121212] shadow-gold"
                : "bg-zamra-surface border border-zamra-border text-zamra-muted hover:text-zamra-text"
            }`}
          >
            <Inbox className="w-4 h-4" />
            <span>Enquiries Inbox ({enquiries.length})</span>
            {newEnquiryCount > 0 ? (
              <span className="px-2 py-0.5 rounded-full bg-[#121212] text-zamra-gold-light text-[11px]">
                {newEnquiryCount} new
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("chat");
              setEditingOpen(false);
            }}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              activeTab === "chat"
                ? "bg-zamra-gold text-[#121212] shadow-gold"
                : "bg-zamra-surface border border-zamra-border text-zamra-muted hover:text-zamra-text"
            }`}
          >
            <MessageSquareText className="w-4 h-4" />
            <span>Chat Concierge Logs ({chatLogs.length})</span>
          </button>
        </div>

        {/* ================================================================= */}
        {/* TAB 1: BLOG EDITING WINDOW & ARTICLE LIBRARY                      */}
        {/* ================================================================= */}
        {activeTab === "blog" ? (
          editingOpen ? (
            <div className="space-y-6">
              {/* Editor Top Toolbar */}
              <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-4 sm:p-5 shadow-card flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingOpen(false)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-zamra-subtle border border-zamra-border hover:border-zamra-gold text-xs font-semibold text-zamra-text"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>All Articles</span>
                  </button>

                  <span className="text-sm font-semibold text-zamra-text">
                    {form.id ? "Editing Article" : "New Blog Article"}
                  </span>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                      form.published
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                    }`}
                  >
                    {form.published ? "Published" : "Draft"}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* View Mode Switcher */}
                  <div className="inline-flex rounded-full bg-zamra-subtle border border-zamra-border p-0.5 text-xs font-semibold">
                    {(["write", "split", "preview"] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setEditorView(mode)}
                        className={`px-3 py-1.5 rounded-full capitalize transition-colors ${
                          editorView === mode
                            ? "bg-[#121212] text-white"
                            : "text-zamra-muted hover:text-zamra-text"
                        }`}
                      >
                        {mode === "split" ? "Split Window" : mode}
                      </button>
                    ))}
                  </div>

                  {form.slug && form.id ? (
                    <Link
                      href={`/blog/${form.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zamra-subtle border border-zamra-border hover:border-zamra-gold text-xs font-semibold text-zamra-text"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Open Page</span>
                    </Link>
                  ) : null}

                  <button
                    type="button"
                    disabled={savingPost}
                    onClick={() => saveArticle(false)}
                    className="px-4 py-2 rounded-full bg-zamra-subtle border border-zamra-border hover:border-zamra-gold text-xs font-semibold text-zamra-text disabled:opacity-50"
                  >
                    Save as Draft
                  </button>

                  <button
                    type="button"
                    disabled={savingPost}
                    onClick={() => saveArticle(true)}
                    className="px-6 py-2 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-xs sm:text-sm font-semibold shadow-gold transition-all disabled:opacity-50"
                  >
                    {savingPost
                      ? "Saving..."
                      : form.id
                      ? "Publish Update"
                      : "Publish Article"}
                  </button>
                </div>
              </div>

              {editorError ? (
                <div className="rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-700 px-4 py-3 text-xs sm:text-sm text-red-700 dark:text-red-300 font-medium">
                  {editorError}
                </div>
              ) : null}

              {/* Article Metadata & Cover Image Setup */}
              <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-6 sm:p-8 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-7">
                <div className="lg:col-span-8 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-8 space-y-1.5">
                      <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-zamra-muted">
                        Article Title *
                      </label>
                      <input
                        type="text"
                        value={form.title}
                        onChange={(e) => {
                          const nextTitle = e.target.value;
                          setForm((prev) => ({
                            ...prev,
                            title: nextTitle,
                            slug: slugManuallyEdited
                              ? prev.slug
                              : clientSlugify(nextTitle)
                          }));
                        }}
                        placeholder="e.g. Hosting a 3,000-Guest Wedding Reception in North Kalamassery"
                        className="w-full px-4 py-2.5 rounded-xl bg-zamra-bg border border-zamra-border text-base font-medium text-zamra-text focus:outline-none focus:border-zamra-gold"
                      />
                    </div>

                    <div className="sm:col-span-4 space-y-1.5">
                      <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-zamra-muted">
                        Category
                      </label>
                      <select
                        value={form.category}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            category: e.target.value as BlogCategory
                          }))
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zamra-bg border border-zamra-border text-sm text-zamra-text focus:outline-none focus:border-zamra-gold"
                      >
                        {BLOG_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-zamra-muted">
                        URL Slug (/blog/...)
                      </label>
                      <input
                        type="text"
                        value={form.slug}
                        onChange={(e) => {
                          setSlugManuallyEdited(true);
                          setForm((prev) => ({
                            ...prev,
                            slug: clientSlugify(e.target.value)
                          }));
                        }}
                        placeholder="auto-generated-from-title"
                        className="w-full px-3.5 py-2 rounded-xl bg-zamra-bg border border-zamra-border text-xs font-mono text-zamra-text focus:outline-none focus:border-zamra-gold"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-zamra-muted">
                        Tags (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={form.tagsInput}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            tagsInput: e.target.value
                          }))
                        }
                        placeholder="Weddings, Stage Décor, Kalamassery"
                        className="w-full px-3.5 py-2 rounded-xl bg-zamra-bg border border-zamra-border text-xs text-zamra-text focus:outline-none focus:border-zamra-gold"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-zamra-muted">
                      Subtitle (shown below headline)
                    </label>
                    <input
                      type="text"
                      value={form.subtitle}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          subtitle: e.target.value
                        }))
                      }
                      placeholder="Optional editorial dek / subtitle..."
                      className="w-full px-3.5 py-2 rounded-xl bg-zamra-bg border border-zamra-border text-sm text-zamra-text focus:outline-none focus:border-zamra-gold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-zamra-muted">
                      Card Summary / Excerpt
                    </label>
                    <textarea
                      rows={2}
                      value={form.excerpt}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          excerpt: e.target.value
                        }))
                      }
                      placeholder="Short 1–2 sentence summary shown on /blog cards..."
                      className="w-full px-3.5 py-2 rounded-xl bg-zamra-bg border border-zamra-border text-sm text-zamra-text focus:outline-none focus:border-zamra-gold"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                    <div className="space-y-1">
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-zamra-muted">
                        Author Name
                      </label>
                      <input
                        type="text"
                        value={form.authorName}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            authorName: e.target.value
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl bg-zamra-bg border border-zamra-border text-xs text-zamra-text"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-zamra-muted">
                        Author Role
                      </label>
                      <input
                        type="text"
                        value={form.authorRole}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            authorRole: e.target.value
                          }))
                        }
                        className="w-full px-3 py-2 rounded-xl bg-zamra-bg border border-zamra-border text-xs text-zamra-text"
                      />
                    </div>
                    <div className="flex items-end pb-1 gap-4">
                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-zamra-text cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.featured}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              featured: e.target.checked
                            }))
                          }
                          className="rounded accent-[#C9A227]"
                        />
                        <span>Featured Lead Story</span>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Cover Image Selector */}
                <div className="lg:col-span-4 space-y-3">
                  <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-zamra-muted">
                    Cover Photograph
                  </label>
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#121212] border border-zamra-border">
                    <Image
                      src={
                        form.coverImage ||
                        "/img/celebrations/royal-gold-stage.webp"
                      }
                      alt={form.coverAlt || "Cover preview"}
                      fill
                      sizes="400px"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setPhotoModalMode("cover")}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-zamra-subtle border border-zamra-border hover:border-zamra-gold text-xs font-semibold text-zamra-text"
                    >
                      <ImagePlus className="w-3.5 h-3.5 text-zamra-gold-deep" />
                      <span>Zamra Library</span>
                    </button>

                    <button
                      type="button"
                      disabled={uploadingCover}
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-zamra-subtle border border-zamra-border hover:border-zamra-gold text-xs font-semibold text-zamra-text disabled:opacity-50"
                    >
                      <Upload className="w-3.5 h-3.5 text-zamra-gold-deep" />
                      <span>
                        {uploadingCover ? "Uploading..." : "Upload Photo"}
                      </span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/avif"
                      onChange={handleImageFileUpload}
                      className="hidden"
                    />
                  </div>

                  <input
                    type="text"
                    value={form.coverImage}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        coverImage: e.target.value
                      }))
                    }
                    placeholder="/img/celebrations/royal-gold-stage.webp"
                    aria-label="Cover image path or URL"
                    className="w-full px-3 py-1.5 rounded-xl bg-zamra-bg border border-zamra-border text-[11px] font-mono text-zamra-muted focus:outline-none focus:border-zamra-gold"
                  />
                </div>
              </div>

              {/* Split-Pane Editing & Live Preview Window */}
              <div className="rounded-2xl bg-zamra-surface border border-zamra-border shadow-card overflow-hidden">
                {/* Formatting Toolbar */}
                <div className="px-4 py-3 bg-zamra-subtle border-b border-zamra-border flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        insertMarkdownSnippet("\n## ", "\n", "Section Heading")
                      }
                      title="Insert Heading 2"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-xs font-medium text-zamra-text"
                    >
                      <Heading2 className="w-3.5 h-3.5" />
                      <span>H2</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        insertMarkdownSnippet(
                          "\n### ",
                          "\n",
                          "Subheading"
                        )
                      }
                      title="Insert Heading 3"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-xs font-medium text-zamra-text"
                    >
                      <Heading3 className="w-3.5 h-3.5" />
                      <span>H3</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        insertMarkdownSnippet("**", "**", "important phrase")
                      }
                      title="Bold"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-xs font-medium text-zamra-text"
                    >
                      <Bold className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        insertMarkdownSnippet("*", "*", "emphasis")
                      }
                      title="Italic"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-xs font-medium text-zamra-text"
                    >
                      <Italic className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        insertMarkdownSnippet(
                          '\n> "',
                          '"\n',
                          "Memorable editorial pull-quote here."
                        )
                      }
                      title="Insert Gold Pull-Quote"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-xs font-medium text-zamra-text"
                    >
                      <Quote className="w-3.5 h-3.5 text-zamra-gold-deep" />
                      <span>Quote</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        insertMarkdownSnippet(
                          "\n- ",
                          "\n- Second point\n",
                          "First highlight"
                        )
                      }
                      title="Insert Bullet List"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-xs font-medium text-zamra-text"
                    >
                      <List className="w-3.5 h-3.5" />
                      <span>List</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhotoModalMode("inline")}
                      title="Insert Approved Zamra Photograph"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-xs font-medium text-zamra-text"
                    >
                      <ImagePlus className="w-3.5 h-3.5 text-zamra-gold-deep" />
                      <span>Insert Photo</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        insertMarkdownSnippet(
                          "\n:::callout\n",
                          "\n:::\n",
                          "Schedule a private walkthrough of Zamra International in North Kalamassery with our events desk."
                        )
                      }
                      title="Insert Concierge Invitation Box"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-xs font-medium text-zamra-text"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-zamra-gold-deep" />
                      <span>Callout</span>
                    </button>
                  </div>

                  <div className="text-xs text-zamra-muted">
                    {wordCount} words &bull; ~{estimatedReadMin} min read
                  </div>
                </div>

                {/* Editor + Live Preview Columns */}
                <div
                  className={`grid grid-cols-1 ${
                    editorView === "split" ? "lg:grid-cols-2" : ""
                  } divide-y lg:divide-y-0 lg:divide-x divide-zamra-border`}
                >
                  {editorView !== "preview" ? (
                    <div className="p-4 sm:p-6">
                      <textarea
                        ref={contentRef}
                        rows={22}
                        value={form.content}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            content: e.target.value
                          }))
                        }
                        placeholder="Write your article using the toolbar above..."
                        className="w-full min-h-[480px] bg-transparent text-sm sm:text-[15px] leading-relaxed text-zamra-text font-mono focus:outline-none resize-y"
                      />
                    </div>
                  ) : null}

                  {editorView !== "write" ? (
                    <div className="p-6 sm:p-8 bg-zamra-bg max-h-[680px] overflow-y-auto space-y-6">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zamra-gold-deep">
                        Live Editorial Preview &bull; {form.category}
                      </div>
                      <h2 className="font-display text-2xl sm:text-4xl font-medium leading-tight text-zamra-text">
                        {form.title || "Untitled Zamra Article"}
                      </h2>
                      {form.subtitle ? (
                        <p className="text-sm sm:text-base text-zamra-muted">
                          {form.subtitle}
                        </p>
                      ) : null}
                      <ArticleBodyRenderer content={form.content} />
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          ) : (
            /* Blog Articles Management List */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="rounded-2xl bg-zamra-surface border border-zamra-border shadow-card overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/9] bg-[#121212]">
                      <Image
                        src={post.coverImage}
                        alt={post.coverAlt || post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md ${
                            post.published
                              ? "bg-emerald-950/85 text-emerald-300 border border-emerald-400/35"
                              : "bg-amber-950/85 text-amber-300 border border-amber-400/35"
                          }`}
                        >
                          {post.published ? "Published" : "Draft"}
                        </span>
                        {post.featured ? (
                          <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#121212]/85 text-zamra-gold-light border border-zamra-gold/45">
                            Featured Lead
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <div className="p-6 space-y-2.5">
                      <div className="text-xs font-semibold text-zamra-gold-deep">
                        {post.category} &bull; {post.readTimeMinutes} min read
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl font-medium text-zamra-text leading-snug">
                        {post.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-zamra-muted line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-zamra-subtle border-t border-zamra-border flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditPost(post)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-xs font-semibold transition-colors"
                      >
                        <PenSquare className="w-3.5 h-3.5" />
                        <span>Edit in Window</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => togglePostQuickFlag(post, "published")}
                        className="px-3.5 py-2 rounded-full bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-xs font-medium text-zamra-text"
                      >
                        {post.published ? "Unpublish" : "Publish"}
                      </button>

                      <button
                        type="button"
                        onClick={() => togglePostQuickFlag(post, "featured")}
                        title="Toggle Featured Lead Story"
                        className={`w-8 h-8 rounded-full border inline-flex items-center justify-center transition-colors ${
                          post.featured
                            ? "bg-zamra-gold/20 border-zamra-gold text-zamra-gold-deep"
                            : "bg-zamra-surface border-zamra-border text-zamra-muted hover:border-zamra-gold"
                        }`}
                      >
                        <Star className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        title="View article"
                        className="w-8 h-8 rounded-full bg-zamra-surface border border-zamra-border hover:border-zamra-gold inline-flex items-center justify-center text-zamra-text"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => deleteArticle(post)}
                        title="Delete article"
                        className="w-8 h-8 rounded-full bg-zamra-surface border border-zamra-border hover:border-red-500 hover:text-red-600 inline-flex items-center justify-center text-zamra-muted transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : null}

        {/* ================================================================= */}
        {/* TAB 2: ENQUIRIES INBOX (CRM)                                      */}
        {/* ================================================================= */}
        {activeTab === "enquiries" ? (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-5">
                <div className="text-xs text-zamra-muted">Total Enquiries</div>
                <div className="font-display text-3xl text-zamra-text mt-1">
                  {enquiries.length}
                </div>
              </div>
              <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-5">
                <div className="text-xs text-zamra-muted">New / Unread</div>
                <div className="font-display text-3xl text-zamra-gold-deep mt-1">
                  {newEnquiryCount}
                </div>
              </div>
              <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-5">
                <div className="text-xs text-zamra-muted">Venue Tours</div>
                <div className="font-display text-3xl text-zamra-text mt-1">
                  {
                    enquiries.filter(
                      (e) =>
                        e.requestedService === "site-visit" ||
                        e.status === "site-visit-scheduled"
                    ).length
                  }
                </div>
              </div>
              <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-5">
                <div className="text-xs text-zamra-muted">
                  From Chat Concierge
                </div>
                <div className="font-display text-3xl text-zamra-text mt-1">
                  {enquiries.filter((e) => e.source === "chat-engine").length}
                </div>
              </div>
            </div>

            {/* Filter & CSV Export Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    "all",
                    "new",
                    "contacted",
                    "site-visit-scheduled",
                    "confirmed"
                  ] as const
                ).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setEnquiryFilter(st)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                      enquiryFilter === st
                        ? "bg-[#121212] text-white"
                        : "bg-zamra-surface border border-zamra-border text-zamra-muted hover:text-zamra-text"
                    }`}
                  >
                    {st === "all" ? "All Statuses" : ENQUIRY_STATUS_LABELS[st]}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <div className="relative flex-1 sm:w-60">
                  <Search className="w-4 h-4 text-zamra-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={enquirySearch}
                    onChange={(e) => setEnquirySearch(e.target.value)}
                    placeholder="Search name, phone, ref..."
                    className="w-full pl-9 pr-3 py-2 rounded-full bg-zamra-surface border border-zamra-border text-xs text-zamra-text focus:outline-none focus:border-zamra-gold"
                  />
                </div>
                <button
                  type="button"
                  onClick={exportEnquiriesCsv}
                  disabled={enquiries.length === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-xs font-semibold text-zamra-text disabled:opacity-45"
                >
                  <Download className="w-3.5 h-3.5 text-zamra-gold-deep" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Enquiries Cards */}
            {filteredEnquiries.length === 0 ? (
              <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-12 text-center space-y-2">
                <FileText className="w-8 h-8 text-zamra-gold-deep mx-auto" />
                <h3 className="font-display text-2xl text-zamra-text">
                  No enquiries recorded yet
                </h3>
                <p className="text-sm text-zamra-muted">
                  Submissions from the Contact form and Bilingual Chat Concierge
                  appear here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredEnquiries.map((enq) => {
                  const cleanDigits = enq.phone.replace(/\D/g, "");
                  const waDigits =
                    cleanDigits.length === 10
                      ? `91${cleanDigits}`
                      : cleanDigits || ZAMRA_BRAND.contact.whatsappDigits;

                  return (
                    <div
                      key={enq.id}
                      className="rounded-2xl bg-zamra-surface border border-zamra-border p-6 shadow-card flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono font-semibold text-zamra-gold-deep bg-zamra-subtle px-2.5 py-0.5 rounded-md border border-zamra-border">
                            {enq.reference}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full bg-zamra-subtle text-zamra-muted font-medium">
                            {enq.source === "chat-engine"
                              ? `Chat Concierge (${
                                  enq.language === "ml" ? "മലയാളം" : "EN"
                                })`
                              : "Contact Form"}
                          </span>
                          <span className="text-zamra-muted">
                            {formatDateTime(enq.createdAt)}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-baseline gap-3">
                          <h3 className="font-display text-xl font-medium text-zamra-text">
                            {enq.fullName}
                          </h3>
                          <span className="text-sm font-semibold text-zamra-text">
                            {enq.phone}
                          </span>
                          {enq.email ? (
                            <span className="text-xs text-zamra-muted">
                              {enq.email}
                            </span>
                          ) : null}
                        </div>

                        <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-zamra-muted">
                          <span>
                            Occasion:{" "}
                            <strong className="text-zamra-text capitalize">
                              {enq.occasion || "General"}
                            </strong>
                          </span>
                          <span>
                            Preferred Date:{" "}
                            <strong className="text-zamra-text">
                              {enq.eventDate || "Flexible"}
                            </strong>
                          </span>
                          <span>
                            Service:{" "}
                            <strong className="text-zamra-text">
                              {enq.requestedService}
                            </strong>
                          </span>
                          {enq.guestCount > 0 ? (
                            <span>
                              Guests:{" "}
                              <strong className="text-zamra-text">
                                {enq.guestCount}
                              </strong>
                            </span>
                          ) : null}
                        </div>

                        {enq.notes ? (
                          <p className="text-xs sm:text-sm text-zamra-muted bg-zamra-bg rounded-xl px-3.5 py-2 border border-zamra-border">
                            {enq.notes}
                          </p>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <a
                          href={`tel:${enq.phone}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-zamra-subtle border border-zamra-border hover:border-zamra-gold text-xs font-semibold text-zamra-text"
                        >
                          <Phone className="w-3.5 h-3.5 text-zamra-gold-deep" />
                          <span>Call</span>
                        </a>

                        <a
                          href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                            `Hello ${enq.fullName}, thank you for contacting Zamra International (Ref: ${enq.reference}).`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#156038] hover:bg-[#1B7746] text-white text-xs font-semibold"
                        >
                          <span>WhatsApp Reply</span>
                        </a>

                        <select
                          value={enq.status || "new"}
                          onChange={(e) =>
                            handleEnquiryStatusChange(
                              enq.id,
                              e.target.value as EnquiryStatusType
                            )
                          }
                          aria-label="Update enquiry status"
                          className="px-3.5 py-2 rounded-full bg-zamra-bg border border-zamra-gold/50 text-xs font-semibold text-zamra-text focus:outline-none focus:border-zamra-gold"
                        >
                          {(
                            Object.keys(
                              ENQUIRY_STATUS_LABELS
                            ) as EnquiryStatusType[]
                          ).map((st) => (
                            <option key={st} value={st}>
                              {ENQUIRY_STATUS_LABELS[st]}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : null}

        {/* ================================================================= */}
        {/* TAB 3: BILINGUAL CHAT CONCIERGE ACTIVITY                          */}
        {/* ================================================================= */}
        {activeTab === "chat" ? (
          <div className="space-y-4">
            {chatLogs.length === 0 ? (
              <div className="rounded-2xl bg-zamra-surface border border-zamra-border p-12 text-center space-y-2">
                <MessageSquareText className="w-8 h-8 text-zamra-gold-deep mx-auto" />
                <h3 className="font-display text-2xl text-zamra-text">
                  No chat conversations logged yet
                </h3>
                <p className="text-sm text-zamra-muted">
                  Questions asked in English or മലയാളം via the live Zamra
                  Concierge appear here.
                </p>
              </div>
            ) : (
              chatLogs.map((log) => (
                <div
                  key={log.id}
                  className="rounded-2xl bg-zamra-surface border border-zamra-border p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zamra-muted">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-zamra-gold/20 text-zamra-gold-deep font-semibold">
                        {log.language === "ml" ? "മലയാളം" : "English"}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-zamra-subtle border border-zamra-border">
                        Intent: {log.intent}
                      </span>
                    </div>
                    <span>{formatDateTime(log.createdAt)}</span>
                  </div>
                  <div className="text-sm font-semibold text-zamra-text">
                    Guest: &ldquo;{log.userMessage}&rdquo;
                  </div>
                  <div className="text-xs sm:text-sm text-zamra-muted bg-zamra-bg rounded-xl p-3.5 border border-zamra-border whitespace-pre-line">
                    {log.assistantReply}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : null}
      </div>

      {/* Approved Zamra Event Photography Picker Modal */}
      {photoModalMode ? (
        <div
          role="dialog"
          aria-label="Choose Approved Zamra Event Photo"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
        >
          <div className="w-full max-w-4xl max-h-[85vh] rounded-2xl bg-zamra-surface border border-zamra-border shadow-2xl flex flex-col overflow-hidden">
            <div className="px-6 py-4 bg-[#121212] text-white flex items-center justify-between">
              <div>
                <h3 className="font-display text-xl font-medium">
                  {photoModalMode === "cover"
                    ? "Select Cover Photograph"
                    : "Insert Approved Zamra Photograph"}
                </h3>
                <p className="text-xs text-white/65">
                  30 verified Zamra International event, hall, and campus
                  photographs
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPhotoModalMode(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 inline-flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {GALLERY_SEED.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => {
                    if (photoModalMode === "cover") {
                      setForm((prev) => ({
                        ...prev,
                        coverImage: photo.webp,
                        coverAlt: photo.title
                      }));
                    } else {
                      insertMarkdownSnippet(
                        `\n![${photo.title}](${photo.webp})\n`,
                        "",
                        ""
                      );
                    }
                    setPhotoModalMode(null);
                  }}
                  className="group text-left rounded-xl overflow-hidden border border-zamra-border hover:border-zamra-gold bg-zamra-bg transition-all"
                >
                  <div className="relative aspect-[4/3] bg-[#121212]">
                    <Image
                      src={photo.webp}
                      alt={photo.title}
                      fill
                      sizes="220px"
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-2.5">
                    <div className="text-[11px] font-semibold text-zamra-text line-clamp-1">
                      {photo.title}
                    </div>
                    <div className="text-[10px] text-zamra-muted">
                      {photo.hall}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
