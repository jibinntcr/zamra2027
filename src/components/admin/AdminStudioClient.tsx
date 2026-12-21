"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BookOpen,
  CalendarRange,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FolderOpen,
  Heading2,
  Image as ImageIcon,
  ImagePlus,
  Inbox,
  LayoutDashboard,
  List,
  Lock,
  LogOut,
  Mail,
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
  Type,
  Upload,
  User,
  X
} from "lucide-react";
import { BrandGuideView } from "@/components/admin/BrandGuideView";
import { SocialMediaPlanView } from "@/components/admin/SocialMediaPlanView";
import { ArticleBodyRenderer } from "@/components/blog/ArticleBodyRenderer";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { ZamraBrandLoader } from "@/components/ZamraBrandLoader";
import type {
  SocialCampaignItem,
  SocialPostStatus
} from "@/data/social-plan-seed";
import {
  ZAMRA_BRAND,
  type GalleryPhoto,
  type OccasionCategory
} from "@/data/zamra-data";
import type { BlogCategory, IBlogPostRecord } from "@/models/BlogPost";
import type { EnquiryStatusType, IEnquiryRecord } from "@/models/Enquiry";

// ---------------------------------------------------------------------------
// Constants & Helpers
// ---------------------------------------------------------------------------

const BLOG_CATEGORIES: BlogCategory[] = [
  "Weddings & Celebrations",
  "Conferences & Exhibitions",
  "Architecture & Planning",
  "Venue Updates"
];

const GALLERY_CATEGORIES: {
  key: OccasionCategory;
  label: string;
  helper: string;
}[] = [
  {
    key: "weddings",
    label: "Weddings & Receptions",
    helper: "Wedding stages, receptions, dining & family events"
  },
  {
    key: "conferences",
    label: "Conferences & Conventions",
    helper: "Seminars, medical congresses, podiums & seating"
  },
  {
    key: "exhibitions",
    label: "Exhibitions & Trade Shows",
    helper: "Stalls, expos, product launches & trade fairs"
  },
  {
    key: "venue",
    label: "Venue & Exterior",
    helper: "Building facade, entrance canopy, foyer & parking"
  }
];

const HALL_CHOICES = [
  "Main Convention Hall",
  "Main Convention Stage",
  "Same-Level Dining Hall",
  "Pillarless Exhibition Hall",
  "The Mini Hall",
  "Arrival Forecourt & Parking",
  "Grand Foyer"
];

const ENQUIRY_STATUS_LABELS: Record<EnquiryStatusType, string> = {
  new: "New",
  contacted: "Contacted",
  "site-visit-scheduled": "Tour Scheduled",
  confirmed: "Confirmed"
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

/**
 * Automatically resizes/compresses large phone or camera photos in the browser
 * (up to max 1600px wide WebP) so non-technical users can upload any photo
 * without hitting serverless file-size limits.
 */
async function optimizeImageFileForUpload(
  file: File
): Promise<{ file: File; width: number; height: number }> {
  if (typeof window === "undefined") {
    return { file, width: 1440, height: 960 };
  }
  return new Promise((resolve) => {
    const img = new window.Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const maxDim = 1600;
      let width = img.naturalWidth || 1440;
      let height = img.naturalHeight || 960;

      if (width <= maxDim && height <= maxDim && file.size <= 1.8 * 1024 * 1024) {
        resolve({ file, width, height });
        return;
      }

      if (width > height && width > maxDim) {
        height = Math.round((height * maxDim) / width);
        width = maxDim;
      } else if (height >= width && height > maxDim) {
        width = Math.round((width * maxDim) / height);
        height = maxDim;
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve({ file, width, height });
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            resolve({ file, width, height });
            return;
          }
          const baseName = file.name.replace(/\.[^.]+$/, "") || "zamra-photo";
          const optimized = new File([blob], `${baseName}.webp`, {
            type: "image/webp"
          });
          resolve({ file: optimized, width, height });
        },
        "image/webp",
        0.86
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve({ file, width: 1440, height: 960 });
    };
    img.src = objectUrl;
  });
}

// ---------------------------------------------------------------------------
// Zero-Code Visual Block Parser & Serializer for Layman Blog Editing
// ---------------------------------------------------------------------------

type VisualBlock =
  | { id: string; type: "heading"; text: string }
  | { id: string; type: "subheading"; text: string }
  | { id: string; type: "paragraph"; text: string }
  | { id: string; type: "image"; src: string; caption: string }
  | { id: string; type: "list"; ordered?: boolean; items: string[] }
  | { id: string; type: "quote"; text: string }
  | { id: string; type: "callout"; text: string };

function makeBlockId(): string {
  return `blk_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function markdownToVisualBlocks(markdown: string): VisualBlock[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: VisualBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    if (line.startsWith(":::callout")) {
      const calloutLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith(":::")) {
        if (lines[i].trim()) calloutLines.push(lines[i].trim());
        i++;
      }
      i++;
      blocks.push({
        id: makeBlockId(),
        type: "callout",
        text: calloutLines.join(" ")
      });
      continue;
    }

    const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      blocks.push({
        id: makeBlockId(),
        type: "image",
        caption: imgMatch[1].trim(),
        src: imgMatch[2].trim()
      });
      i++;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push({
        id: makeBlockId(),
        type: "subheading",
        text: line.slice(4).trim()
      });
      i++;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push({
        id: makeBlockId(),
        type: "heading",
        text: line.slice(3).trim()
      });
      i++;
      continue;
    }

    if (line.startsWith(">")) {
      const qLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        qLines.push(
          lines[i]
            .trim()
            .replace(/^>\s?/, "")
            .replace(/^"|"$/g, "")
        );
        i++;
      }
      blocks.push({
        id: makeBlockId(),
        type: "quote",
        text: qLines.join(" ")
      });
      continue;
    }

    if (/^[-•]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-•]\s+/, ""));
        i++;
      }
      blocks.push({
        id: makeBlockId(),
        type: "list",
        ordered: false,
        items
      });
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push({
        id: makeBlockId(),
        type: "list",
        ordered: true,
        items
      });
      continue;
    }

    const paraLines: string[] = [line];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith(">") &&
      !lines[i].trim().startsWith(":::") &&
      !lines[i].trim().startsWith("![") &&
      !/^[-•]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push({
      id: makeBlockId(),
      type: "paragraph",
      text: paraLines.join(" ")
    });
  }

  if (blocks.length === 0) {
    blocks.push({
      id: makeBlockId(),
      type: "paragraph",
      text: ""
    });
  }

  return blocks;
}

function visualBlocksToMarkdown(blocks: VisualBlock[]): string {
  return blocks
    .map((b) => {
      switch (b.type) {
        case "heading":
          return b.text.trim() ? `## ${b.text.trim()}` : "";
        case "subheading":
          return b.text.trim() ? `### ${b.text.trim()}` : "";
        case "paragraph":
          return b.text.trim();
        case "image":
          return b.src.trim()
            ? `![${b.caption.trim() || "Zamra International"}](${b.src.trim()})`
            : "";
        case "list": {
          const clean = b.items.map((x) => x.trim()).filter(Boolean);
          return clean
            .map((x, idx) => (b.ordered ? `${idx + 1}. ${x}` : `- ${x}`))
            .join("\n");
        }
        case "quote":
          return b.text.trim() ? `> "${b.text.trim().replace(/^"|"$/g, "")}"` : "";
        case "callout":
          return b.text.trim() ? `:::callout\n${b.text.trim()}\n:::` : "";
      }
    })
    .filter(Boolean)
    .join("\n\n");
}

interface BlogEditorState {
  id?: string;
  title: string;
  slug: string;
  subtitle: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  category: BlogCategory;
  tagsInput: string;
  authorName: string;
  authorRole: string;
  featured: boolean;
  published: boolean;
  blocks: VisualBlock[];
}

function createDefaultBlogState(): BlogEditorState {
  return {
    title: "",
    slug: "",
    subtitle: "",
    excerpt: "",
    coverImage: "/img/celebrations/royal-gold-stage.webp",
    coverAlt: "Zamra International Convention & Exhibition Centre",
    category: "Weddings & Celebrations",
    tagsInput: "Weddings, Kalamassery, Event Planning",
    authorName: "Zamra Editorial Desk",
    authorRole: "Events & Hospitality Team • Kalamassery",
    featured: false,
    published: true,
    blocks: [
      {
        id: makeBlockId(),
        type: "paragraph",
        text: "Write your opening paragraph here about the event, hall setup, or planning tip at Zamra International in Kalamassery, Kochi."
      },
      {
        id: makeBlockId(),
        type: "heading",
        text: "Key Highlights"
      },
      {
        id: makeBlockId(),
        type: "list",
        items: [
          "Pillarless Main Convention Hall for up to 3,500 seated guests",
          "Step-free Dining Hall on the same floor (~800 guests per sitting)",
          "On-site parking for 500+ cars, stage decoration, and event management"
        ]
      }
    ]
  };
}

// ---------------------------------------------------------------------------
// Main Standard Admin Dashboard Component
// ---------------------------------------------------------------------------

export function AdminStudioClient({
  initialAuthenticated,
  initialStorageLabel,
  adminId = "zamra.admin"
}: {
  initialAuthenticated: boolean;
  initialStorageLabel: string;
  adminId?: string;
}) {
  const searchParams = useSearchParams();

  // Auth (Login ID + Password)
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [storageLabel, setStorageLabel] = useState(initialStorageLabel);
  const [currentAdminId, setCurrentAdminId] = useState(adminId);
  const [loginId, setLoginId] = useState("");
  const [passcode, setPasscode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  // Navigation
  const [activeSection, setActiveSection] = useState<
    | "overview"
    | "form-enquiries"
    | "chat-leads"
    | "social-plan"
    | "brand-guide"
    | "blog"
    | "gallery"
  >("overview");
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState("");

  // Social Media Plan State
  const [socialItems, setSocialItems] = useState<SocialCampaignItem[]>([]);

  // Gallery Photos State
  const [galleryItems, setGalleryItems] = useState<GalleryPhoto[]>([]);
  const [galleryFilter, setGalleryFilter] = useState<"all" | OccasionCategory>(
    "all"
  );
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [galSrc, setGalSrc] = useState("");
  const [galWidth, setGalWidth] = useState(1440);
  const [galHeight, setGalHeight] = useState(960);
  const [galCategory, setGalCategory] = useState<OccasionCategory>("weddings");
  const [galHall, setGalHall] = useState("Main Convention Hall");
  const [galTitle, setGalTitle] = useState("");
  const [galCaption, setGalCaption] = useState("");
  const [galUploading, setGalUploading] = useState(false);
  const [galSaving, setGalSaving] = useState(false);
  const [galError, setGalError] = useState("");

  // Blog Editor State
  const [posts, setPosts] = useState<IBlogPostRecord[]>([]);
  const [blogSearch, setBlogSearch] = useState("");
  const [blogCategoryFilter, setBlogCategoryFilter] = useState<
    "all" | BlogCategory
  >("all");
  const [blogEditorOpen, setBlogEditorOpen] = useState(false);
  const [blogPreviewOpen, setBlogPreviewOpen] = useState(false);
  const [blogForm, setBlogForm] = useState<BlogEditorState>(
    createDefaultBlogState
  );
  const [savingPost, setSavingPost] = useState(false);
  const [blogError, setBlogError] = useState("");
  const [uploadingBlogImg, setUploadingBlogImg] = useState(false);
  const [photoPickerTarget, setPhotoPickerTarget] = useState<
    null | { kind: "cover" } | { kind: "block"; blockId: string }
  >(null);

  // Enquiries & Chatbot Visitor Leads State (Kept Separate in UI)
  const [enquiries, setEnquiries] = useState<IEnquiryRecord[]>([]);
  const [enquiryFilter, setEnquiryFilter] = useState<"all" | EnquiryStatusType>(
    "all"
  );
  const [enquirySearch, setEnquirySearch] = useState("");

  const galleryFileRef = useRef<HTMLInputElement | null>(null);
  const blogCoverFileRef = useRef<HTMLInputElement | null>(null);
  const blogBlockFileRef = useRef<HTMLInputElement | null>(null);
  const [uploadTargetBlockId, setUploadTargetBlockId] = useState<string | null>(
    null
  );

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? "" : curr));
    }, 3800);
  }

  const loadWorkspaceData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [galRes, blogRes, enqRes, socRes] = await Promise.all([
        fetch("/api/gallery"),
        fetch("/api/blog?all=1"),
        fetch("/api/enquiries"),
        fetch("/api/admin/social-plan")
      ]);

      if (
        blogRes.status === 401 ||
        enqRes.status === 401 ||
        socRes.status === 401
      ) {
        setAuthenticated(false);
        return;
      }

      const [galJson, blogJson, enqJson, socJson] = await Promise.all([
        galRes.json(),
        blogRes.json(),
        enqRes.json(),
        socRes.json()
      ]);

      if (galJson.ok && Array.isArray(galJson.items)) {
        setGalleryItems(galJson.items);
      }
      if (blogJson.ok && Array.isArray(blogJson.posts)) {
        setPosts(blogJson.posts);
      }
      if (enqJson.ok && Array.isArray(enqJson.enquiries)) {
        setEnquiries(enqJson.enquiries);
      }
      if (socJson.ok && Array.isArray(socJson.items)) {
        setSocialItems(socJson.items);
      }
    } catch {
      // ignore transient errors
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadWorkspaceData();
    }
  }, [authenticated, loadWorkspaceData]);

  // Support deep link ?tab=form-enquiries | chat-leads | social-plan | brand-guide | blog | gallery
  useEffect(() => {
    const tab = searchParams?.get("tab");
    if (tab === "enquiries" || tab === "form-enquiries") {
      setActiveSection("form-enquiries");
    } else if (tab === "chat-leads") {
      setActiveSection("chat-leads");
    } else if (
      tab === "overview" ||
      tab === "social-plan" ||
      tab === "brand-guide" ||
      tab === "blog" ||
      tab === "gallery"
    ) {
      setActiveSection(tab);
    }
  }, [searchParams]);

  // Support deep link ?edit=<postId>
  useEffect(() => {
    const editId = searchParams?.get("edit");
    if (!authenticated || !editId || posts.length === 0) return;
    const found = posts.find((p) => p.id === editId || p.slug === editId);
    if (found) {
      openEditBlogPost(found);
    }
  }, [authenticated, searchParams, posts]);

  // -------------------------------------------------------------------------
  // Auth Handlers
  // -------------------------------------------------------------------------

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ loginId: loginId.trim(), password: passcode })
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setAuthenticated(true);
        if (data.adminId) setCurrentAdminId(data.adminId);
        if (data.storage?.label) setStorageLabel(data.storage.label);
        setPasscode("");
      } else {
        setAuthError(
          data.error || "Invalid Login ID or Password. Please try again."
        );
      }
    } catch {
      setAuthError("Could not connect. Please try again.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleSocialStatusChange(
    id: string,
    status: SocialPostStatus
  ) {
    const res = await fetch("/api/admin/social-plan", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status })
    });
    if (res.ok) {
      setSocialItems((prev) =>
        prev.map((i) => (i.id === id ? { ...i, status } : i))
      );
      showToast("Social media campaign status saved!");
    }
  }

  async function handleAddSocialPost(
    payload: Omit<SocialCampaignItem, "id">
  ) {
    const res = await fetch("/api/admin/social-plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (res.ok && data.ok && data.item) {
      setSocialItems((prev) => [data.item, ...prev]);
      showToast("New campaign post saved to calendar!");
    }
  }

  async function handleDeleteSocialPost(id: string) {
    const res = await fetch(
      `/api/admin/social-plan?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setSocialItems((prev) => prev.filter((i) => i.id !== id));
      showToast("Campaign post removed.");
    }
  }

  async function handleSignOut() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthenticated(false);
    setBlogEditorOpen(false);
    setGalleryModalOpen(false);
  }

  // -------------------------------------------------------------------------
  // Gallery Handlers (Upload, Add, Edit, Delete)
  // -------------------------------------------------------------------------

  function openAddGalleryModal() {
    setEditingGalleryId(null);
    setGalSrc("");
    setGalWidth(1440);
    setGalHeight(960);
    setGalCategory("weddings");
    setGalHall("Main Convention Hall");
    setGalTitle("");
    setGalCaption("");
    setGalError("");
    setGalleryModalOpen(true);
    setActiveSection("gallery");
  }

  function openEditGalleryModal(photo: GalleryPhoto) {
    setEditingGalleryId(photo.id);
    setGalSrc(photo.webp || photo.src);
    setGalWidth(photo.width || 1440);
    setGalHeight(photo.height || 960);
    setGalCategory(photo.category);
    setGalHall(photo.hall);
    setGalTitle(photo.title);
    setGalCaption(photo.caption);
    setGalError("");
    setGalleryModalOpen(true);
  }

  async function handleGalleryFilePicked(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const rawFile = e.target.files?.[0];
    if (!rawFile) return;

    setGalError("");
    setGalUploading(true);
    try {
      const { file, width, height } = await optimizeImageFileForUpload(rawFile);
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "gallery");

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd
      });
      const data = await res.json();
      if (res.ok && data.ok && data.url) {
        setGalSrc(data.url);
        setGalWidth(width);
        setGalHeight(height);
        if (!galTitle.trim()) {
          const cleanName = rawFile.name
            .replace(/\.[^.]+$/, "")
            .replace(/[-_]+/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
          if (cleanName.length >= 3 && !/^img\s*\d+/i.test(cleanName)) {
            setGalTitle(cleanName);
          }
        }
      } else {
        setGalError(data.error || "Could not upload photo. Please try again.");
      }
    } catch {
      setGalError("Network error while uploading photo.");
    } finally {
      setGalUploading(false);
      if (galleryFileRef.current) galleryFileRef.current.value = "";
    }
  }

  async function handleSaveGalleryPhoto(e: React.FormEvent) {
    e.preventDefault();
    setGalError("");

    if (!galSrc) {
      setGalError("Please upload a photo from your device first.");
      return;
    }
    if (galTitle.trim().length < 2) {
      setGalError("Please enter a short title for this photo.");
      return;
    }

    setGalSaving(true);
    try {
      const isEdit = Boolean(editingGalleryId);
      const url = isEdit
        ? `/api/gallery/${encodeURIComponent(editingGalleryId!)}`
        : "/api/gallery";
      const res = await fetch(url, {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          src: galSrc,
          webp: galSrc,
          width: galWidth,
          height: galHeight,
          category: galCategory,
          hall: galHall,
          title: galTitle.trim(),
          caption:
            galCaption.trim() ||
            `${galTitle.trim()} at Zamra International, Kalamassery.`
        })
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setGalleryModalOpen(false);
        await loadWorkspaceData();
        showToast(
          isEdit
            ? "Gallery photo details updated!"
            : "New photo added to the live website gallery!"
        );
      } else {
        setGalError(data.error || "Could not save photo.");
      }
    } catch {
      setGalError("Network error while saving photo.");
    } finally {
      setGalSaving(false);
    }
  }

  async function handleDeleteGalleryPhoto(photo: GalleryPhoto) {
    const ok = window.confirm(
      `Remove "${photo.title}" from the website gallery?`
    );
    if (!ok) return;

    const res = await fetch(`/api/gallery/${encodeURIComponent(photo.id)}`, {
      method: "DELETE"
    });
    if (res.ok) {
      await loadWorkspaceData();
      showToast("Photo removed from gallery.");
    }
  }

  // -------------------------------------------------------------------------
  // Layman Visual Blog Editor Handlers
  // -------------------------------------------------------------------------

  function openNewBlogPost() {
    setBlogForm(createDefaultBlogState());
    setBlogError("");
    setBlogEditorOpen(true);
    setActiveSection("blog");
  }

  function openEditBlogPost(post: IBlogPostRecord) {
    setBlogForm({
      id: post.id,
      title: post.title,
      slug: post.slug,
      subtitle: post.subtitle || "",
      excerpt: post.excerpt,
      coverImage: post.coverImage,
      coverAlt: post.coverAlt || post.title,
      category: post.category,
      tagsInput: post.tags.join(", "),
      authorName: post.authorName,
      authorRole: post.authorRole,
      featured: post.featured,
      published: post.published,
      blocks: markdownToVisualBlocks(post.content)
    });
    setBlogError("");
    setBlogEditorOpen(true);
    setActiveSection("blog");
  }

  function addVisualBlock(type: VisualBlock["type"]) {
    const id = makeBlockId();
    let newBlock: VisualBlock;
    if (type === "heading") {
      newBlock = { id, type: "heading", text: "" };
    } else if (type === "subheading") {
      newBlock = { id, type: "subheading", text: "" };
    } else if (type === "image") {
      newBlock = {
        id,
        type: "image",
        src: "/img/zamra-stages/champagne-mughlai-arches.webp",
        caption: ""
      };
    } else if (type === "list") {
      newBlock = { id, type: "list", items: ["", ""] };
    } else if (type === "quote") {
      newBlock = { id, type: "quote", text: "" };
    } else if (type === "callout") {
      newBlock = {
        id,
        type: "callout",
        text: "Planning an upcoming event in Kochi? Book a venue tour with our Kalamassery team."
      };
    } else {
      newBlock = { id, type: "paragraph", text: "" };
    }

    setBlogForm((prev) => ({
      ...prev,
      blocks: [...prev.blocks, newBlock]
    }));
  }

  function updateVisualBlock(id: string, updater: (b: VisualBlock) => VisualBlock) {
    setBlogForm((prev) => ({
      ...prev,
      blocks: prev.blocks.map((b) => (b.id === id ? updater(b) : b))
    }));
  }

  function moveVisualBlock(index: number, direction: -1 | 1) {
    const target = index + direction;
    setBlogForm((prev) => {
      if (target < 0 || target >= prev.blocks.length) return prev;
      const copy = [...prev.blocks];
      const [item] = copy.splice(index, 1);
      copy.splice(target, 0, item);
      return { ...prev, blocks: copy };
    });
  }

  function removeVisualBlock(id: string) {
    setBlogForm((prev) => {
      const next = prev.blocks.filter((b) => b.id !== id);
      return {
        ...prev,
        blocks:
          next.length > 0
            ? next
            : [{ id: makeBlockId(), type: "paragraph", text: "" }]
      };
    });
  }

  async function uploadImageForBlog(
    rawFile: File,
    onUrl: (url: string) => void
  ) {
    setUploadingBlogImg(true);
    setBlogError("");
    try {
      const { file } = await optimizeImageFileForUpload(rawFile);
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "blog");

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd
      });
      const data = await res.json();
      if (res.ok && data.ok && data.url) {
        onUrl(data.url);
        showToast("Photo uploaded!");
      } else {
        setBlogError(data.error || "Photo upload failed.");
      }
    } catch {
      setBlogError("Network error while uploading photo.");
    } finally {
      setUploadingBlogImg(false);
    }
  }

  async function saveBlogArticle(publishOverride?: boolean) {
    setBlogError("");
    if (blogForm.title.trim().length < 4) {
      setBlogError("Please enter a Blog Title at the top.");
      return;
    }

    const compiledMarkdown = visualBlocksToMarkdown(blogForm.blocks);
    if (compiledMarkdown.trim().length < 20) {
      setBlogError("Please write at least one paragraph in your blog post.");
      return;
    }

    const published =
      publishOverride !== undefined ? publishOverride : blogForm.published;

    setSavingPost(true);
    try {
      const payload = {
        title: blogForm.title.trim(),
        slug: blogForm.slug.trim() || clientSlugify(blogForm.title),
        subtitle: blogForm.subtitle.trim(),
        excerpt: blogForm.excerpt.trim(),
        content: compiledMarkdown,
        coverImage: blogForm.coverImage.trim(),
        coverAlt: blogForm.coverAlt.trim() || blogForm.title.trim(),
        category: blogForm.category,
        tags: blogForm.tagsInput
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        authorName: blogForm.authorName.trim() || "Zamra Editorial Desk",
        authorRole:
          blogForm.authorRole.trim() ||
          "Events & Hospitality Team • Kalamassery",
        featured: blogForm.featured,
        published
      };

      const isEdit = Boolean(blogForm.id);
      const res = await fetch(
        isEdit
          ? `/api/blog/${encodeURIComponent(blogForm.id!)}`
          : "/api/blog",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }
      );
      const data = await res.json();

      if (res.ok && data.ok && data.post) {
        await loadWorkspaceData();
        setBlogForm((prev) => ({
          ...prev,
          id: data.post.id,
          slug: data.post.slug,
          published: data.post.published
        }));
        setBlogEditorOpen(false);
        showToast(
          published
            ? "Blog post is now live on the website!"
            : "Blog post saved as a draft."
        );
      } else {
        setBlogError(data.error || "Could not save blog post.");
      }
    } catch {
      setBlogError("Network error while saving blog post.");
    } finally {
      setSavingPost(false);
    }
  }

  async function togglePostFlag(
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
            ? "Blog post is now visible on the website."
            : "Blog post hidden (saved as draft)."
          : !post.featured
          ? "Set as the top featured blog story."
          : "Removed featured highlight."
      );
    }
  }

  async function deleteBlogPost(post: IBlogPostRecord) {
    if (!window.confirm(`Delete "${post.title}" permanently?`)) return;
    const res = await fetch(`/api/blog/${encodeURIComponent(post.id)}`, {
      method: "DELETE"
    });
    if (res.ok) {
      await loadWorkspaceData();
      showToast("Blog post deleted.");
    }
  }

  // -------------------------------------------------------------------------
  // Enquiries Handlers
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
      showToast(`Status changed to ${ENQUIRY_STATUS_LABELS[status]}.`);
    } else {
      await loadWorkspaceData();
    }
  }

  async function handleDeleteEnquiry(enq: IEnquiryRecord) {
    if (
      !window.confirm(
        `Delete enquiry ${enq.reference} from ${enq.fullName}?`
      )
    ) {
      return;
    }
    const res = await fetch(
      `/api/enquiries?id=${encodeURIComponent(enq.id)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      setEnquiries((prev) => prev.filter((item) => item.id !== enq.id));
      showToast("Enquiry deleted.");
    }
  }

  const formEnquiries = useMemo(
    () => enquiries.filter((e) => e.source !== "chat-engine"),
    [enquiries]
  );
  const chatLeads = useMemo(
    () => enquiries.filter((e) => e.source === "chat-engine"),
    [enquiries]
  );

  function exportRecordsCsv(mode: "form" | "chat") {
    const sourceRecords = mode === "chat" ? chatLeads : formEnquiries;
    const headers = [
      "Reference",
      "Customer Name",
      "Phone / WhatsApp",
      "Email Address",
      "Occasion",
      "Preferred Date",
      "Status",
      "Source",
      "Message",
      "Received At"
    ];
    const rows = sourceRecords.map((e) =>
      [
        e.reference,
        e.fullName,
        e.phone,
        e.email || "",
        e.occasion || "General",
        e.eventDate || "Flexible",
        ENQUIRY_STATUS_LABELS[e.status || "new"],
        mode === "chat" ? "Website Chatbot" : "Contact Form",
        (e.notes || "").replace(/\r?\n/g, " "),
        formatDateTime(e.createdAt)
      ]
        .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `zamra-${
      mode === "chat" ? "chat-user-data" : "form-enquiries"
    }-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const visibleGallery = useMemo(
    () =>
      galleryFilter === "all"
        ? galleryItems
        : galleryItems.filter((g) => g.category === galleryFilter),
    [galleryItems, galleryFilter]
  );

  const activeModeRecords =
    activeSection === "chat-leads" ? chatLeads : formEnquiries;

  const filteredActiveRecords = useMemo(() => {
    const q = enquirySearch.trim().toLowerCase();
    return activeModeRecords.filter((item) => {
      if (enquiryFilter !== "all" && item.status !== enquiryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.fullName.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        (item.email || "").toLowerCase().includes(q) ||
        item.reference.toLowerCase().includes(q) ||
        (item.occasion || "").toLowerCase().includes(q) ||
        (item.notes || "").toLowerCase().includes(q)
      );
    });
  }, [activeModeRecords, enquiryFilter, enquirySearch]);

  const formEnquiryCount = formEnquiries.length;
  const chatbotLeadCount = chatLeads.length;
  const newFormEnquiryCount = formEnquiries.filter(
    (e) => (e.status || "new") === "new"
  ).length;
  const newChatLeadCount = chatLeads.filter(
    (e) => (e.status || "new") === "new"
  ).length;
  const compiledPreviewMarkdown = useMemo(
    () => visualBlocksToMarkdown(blogForm.blocks),
    [blogForm.blocks]
  );

  // -------------------------------------------------------------------------
  // 1. Executive Private Sign-In Screen (/zadmin — Login ID + Password)
  // -------------------------------------------------------------------------

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#11100E] zamra-jaali-pattern text-[#111827] flex flex-col items-center justify-center p-4">
        <div className="relative w-full max-w-md bg-white rounded-3xl border border-[#C9A227]/45 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)] overflow-hidden">
          {authLoading ? (
            <ZamraBrandLoader
              variant="overlay"
              statusText="Signing In to Zamra Portal..."
            />
          ) : null}
          <div className="bg-[#12110E] text-white px-7 py-6 border-b border-[#C9A227]/30 flex items-center gap-4">
            <Image
              src="/img/logo.png"
              alt="Zamra International"
              width={608}
              height={367}
              className="h-11 w-auto object-contain"
            />
            <div className="border-l border-white/15 pl-4">
              <div className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F5DC84]">
                Private Management Portal
              </div>
              <div className="font-display text-lg font-medium text-white">
                Zamra Executive Studio
              </div>
            </div>
          </div>

          <form onSubmit={handleSignIn} className="p-7 space-y-5">
            <div className="space-y-1.5">
              <label
                htmlFor="studio-login-id"
                className="block text-xs font-bold uppercase tracking-[0.12em] text-gray-700"
              >
                Login ID
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="studio-login-id"
                  type="text"
                  required
                  autoFocus
                  autoComplete="username"
                  value={loginId}
                  onChange={(e) => setLoginId(e.target.value)}
                  placeholder="Enter admin Login ID"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/20"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="studio-passcode"
                className="block text-xs font-bold uppercase tracking-[0.12em] text-gray-700"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="studio-passcode"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full pl-10 pr-11 py-3 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 p-1"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {authError ? (
              <p className="text-xs text-red-700 font-medium bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                {authError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full min-h-[48px] rounded-xl bg-gradient-to-b from-[#1E1C17] to-[#11100E] hover:from-[#2A2720] hover:to-[#181612] text-[#F5DC84] text-xs font-bold uppercase tracking-[0.16em] shadow-md transition-all disabled:opacity-60"
            >
              {authLoading ? "Verifying Credentials..." : "Sign In to Portal"}
            </button>

            <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
              <span>Unlisted Private Access &bull; /zadmin</span>
              <span>Kalamassery, Kochi</span>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // 2. Clean Professional Sidebar + Executive Workspace UI
  // -------------------------------------------------------------------------

  const navItems = [
    {
      id: "overview" as const,
      label: "Dashboard Home",
      icon: LayoutDashboard,
      badge: ""
    },
    {
      id: "form-enquiries" as const,
      label: "Form Enquiries",
      icon: Inbox,
      badge:
        newFormEnquiryCount > 0
          ? `${newFormEnquiryCount} new`
          : String(formEnquiryCount)
    },
    {
      id: "chat-leads" as const,
      label: "Chat User Data",
      icon: MessageSquareText,
      badge:
        newChatLeadCount > 0
          ? `${newChatLeadCount} new`
          : String(chatbotLeadCount)
    },
    {
      id: "social-plan" as const,
      label: "Social Media Plan",
      icon: CalendarRange,
      badge: String(socialItems.length || 16)
    },
    {
      id: "brand-guide" as const,
      label: "Brand Guide",
      icon: BookOpen,
      badge: "2027"
    },
    {
      id: "blog" as const,
      label: "Blog Posts",
      icon: PenSquare,
      badge: String(posts.length)
    },
    {
      id: "gallery" as const,
      label: "Gallery Photos",
      icon: ImageIcon,
      badge: String(galleryItems.length)
    }
  ];

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111827] flex flex-col lg:flex-row">
      {/* Left Sidebar (Desktop) */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-[#121212] text-white border-r border-white/10 z-30">
        <div className="px-6 py-5 border-b border-white/10 flex items-center gap-3">
          <Image
            src="/img/logo.png"
            alt="Zamra International"
            width={608}
            height={367}
            className="h-9 w-auto object-contain"
          />
          <div>
            <div className="text-sm font-semibold leading-tight">
              Zamra Admin
            </div>
            <div className="text-[11px] text-white/55">Website Manager</div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1" aria-label="Admin sections">
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveSection(item.id);
                  if (
                    item.id === "form-enquiries" ||
                    item.id === "chat-leads"
                  ) {
                    setEnquiryFilter("all");
                    setEnquirySearch("");
                  }
                  if (item.id !== "blog") setBlogEditorOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#C9A227] text-[#121212] font-semibold"
                    : "text-white/75 hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                <span className="inline-flex items-center gap-3">
                  <item.icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.badge ? (
                  <span
                    className={`font-num text-[11px] px-2 py-0.5 rounded-full ${
                      active
                        ? "bg-[#121212]/15 text-[#121212] font-bold"
                        : item.badge.includes("new")
                        ? "bg-[#C9A227] text-[#121212] font-bold"
                        : "bg-white/10 text-white/75"
                    }`}
                  >
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2.5">
          <div className="px-3 py-2 rounded-xl bg-white/[0.05] text-[11px] text-white/75 space-y-1">
            <div className="flex items-center gap-2 font-semibold text-[#F5DC84]">
              <User className="w-3 h-3 shrink-0" />
              <span className="truncate">{currentAdminId}</span>
            </div>
            <div className="flex items-center gap-2 text-white/60">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
              <span className="truncate">{storageLabel}</span>
            </div>
          </div>

          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors"
          >
            <span>Open Live Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs text-white/65 hover:text-white hover:bg-white/5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-20 bg-white border-b border-gray-200 px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="lg:hidden flex items-center gap-2 pr-2 border-r border-gray-200">
              <Image
                src="/img/logo.png"
                alt="Zamra"
                width={608}
                height={367}
                className="h-7 w-auto object-contain bg-[#121212] rounded-md px-1.5 py-0.5"
              />
            </div>
            <h1 className="text-base sm:text-lg font-bold text-gray-900">
              {activeSection === "overview" && "Executive Dashboard"}
              {activeSection === "form-enquiries" &&
                "Submitted Contact Form Enquiries"}
              {activeSection === "chat-leads" && "Chatbot User Data"}
              {activeSection === "social-plan" &&
                "Zamra Social Media Strategy & Calendar"}
              {activeSection === "brand-guide" &&
                "Zamra International Brand Guidelines"}
              {activeSection === "gallery" && "Gallery Photos"}
              {activeSection === "blog" &&
                (blogEditorOpen ? "Blog Post Editor" : "Blog Posts")}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {(activeSection === "overview" || activeSection === "gallery") && (
              <button
                type="button"
                onClick={openAddGalleryModal}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 text-xs font-semibold transition-colors"
              >
                <ImagePlus className="w-4 h-4 text-[#8A6D12]" />
                <span>+ Add Photo</span>
              </button>
            )}

            {(activeSection === "overview" || activeSection === "blog") && (
              <button
                type="button"
                onClick={openNewBlogPost}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C9A227] hover:bg-[#B8961F] text-[#121212] text-xs font-semibold transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>New Blog Post</span>
              </button>
            )}

            <button
              type="button"
              onClick={loadWorkspaceData}
              title="Refresh"
              aria-label="Refresh data"
              className="w-9 h-9 rounded-xl border border-gray-200 hover:bg-gray-50 inline-flex items-center justify-center text-gray-600"
            >
              <RefreshCw
                className={`w-4 h-4 ${loadingData ? "animate-spin" : ""}`}
              />
            </button>

            <Link
              href="/"
              target="_blank"
              className="lg:hidden w-9 h-9 rounded-xl border border-gray-200 inline-flex items-center justify-center text-gray-700"
              title="Open Website"
            >
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </header>

        {/* Mobile Section Switcher Tabs */}
        <div className="lg:hidden bg-white border-b border-gray-200 px-3 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveSection(item.id);
                  if (
                    item.id === "form-enquiries" ||
                    item.id === "chat-leads"
                  ) {
                    setEnquiryFilter("all");
                    setEnquirySearch("");
                  }
                  if (item.id !== "blog") setBlogEditorOpen(false);
                }}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  active
                    ? "bg-[#121212] text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                <item.icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Workspace Body */}
        <div className="flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto space-y-6">
          {/* Toast Banner */}
          {toast ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 px-4 py-3 text-sm font-medium flex items-center justify-between gap-3 shadow-sm">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{toast}</span>
              </span>
              <button
                type="button"
                onClick={() => setToast("")}
                aria-label="Close alert"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : null}

          {loadingData && galleryItems.length === 0 && posts.length === 0 ? (
            <ZamraBrandLoader
              variant="section"
              statusText="Syncing Gallery, Blog & Enquiries..."
            />
          ) : null}

          {/* =============================================================== */}
          {/* SECTION 1: OVERVIEW (SIMPLE LAYMAN HOME SCREEN)                 */}
          {/* =============================================================== */}
          {activeSection === "overview" ? (
            <div className="space-y-8">
              {/* Friendly Welcome Banner */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1.5">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Welcome to the Zamra Website Manager
                  </h2>
                  <p className="text-sm text-gray-600 max-w-xl">
                    Add new event photos to the Gallery, write or edit Blog
                    posts without any coding, and reply to customer enquiries.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={openAddGalleryModal}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#121212] hover:bg-[#262626] text-white text-sm font-semibold transition-colors"
                  >
                    <ImagePlus className="w-4 h-4 text-[#DFBD4B]" />
                    <span>Add Gallery Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={openNewBlogPost}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C9A227] hover:bg-[#B8961F] text-[#121212] text-sm font-semibold transition-colors"
                  >
                    <PenSquare className="w-4 h-4" />
                    <span>Write Blog Post</span>
                  </button>
                </div>
              </div>

              {/* 4 Clean Summary Cards: Form Enquiries, Chat User Data, Blog, Gallery */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setEnquiryFilter("all");
                    setEnquirySearch("");
                    setActiveSection("form-enquiries");
                  }}
                  className="text-left bg-white hover:border-[#C9A227] rounded-2xl border border-gray-200 p-5 shadow-sm transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
                    <Inbox className="w-5 h-5" />
                  </div>
                  <div className="font-num text-3xl font-bold text-gray-900">
                    {formEnquiryCount}
                  </div>
                  <div className="text-sm font-semibold text-gray-800 mt-0.5">
                    Form Enquiries
                  </div>
                  <div className="text-xs text-emerald-700 font-medium mt-1">
                    Submitted contact form records &rarr;
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEnquiryFilter("all");
                    setEnquirySearch("");
                    setActiveSection("chat-leads");
                  }}
                  className="text-left bg-white hover:border-[#C9A227] rounded-2xl border border-gray-200 p-5 shadow-sm transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center mb-3">
                    <MessageSquareText className="w-5 h-5" />
                  </div>
                  <div className="font-num text-3xl font-bold text-gray-900">
                    {chatbotLeadCount}
                  </div>
                  <div className="text-sm font-semibold text-gray-800 mt-0.5">
                    Chat User Data
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Live chatbot visitor leads &rarr;
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSection("blog")}
                  className="text-left bg-white hover:border-[#C9A227] rounded-2xl border border-gray-200 p-5 shadow-sm transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mb-3">
                    <PenSquare className="w-5 h-5" />
                  </div>
                  <div className="font-num text-3xl font-bold text-gray-900">
                    {posts.length}
                  </div>
                  <div className="text-sm font-semibold text-gray-800 mt-0.5">
                    Blog Posts
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Write or edit SEO articles &rarr;
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSection("gallery")}
                  className="text-left bg-white hover:border-[#C9A227] rounded-2xl border border-gray-200 p-5 shadow-sm transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#8A6D12] flex items-center justify-center mb-3">
                    <ImageIcon className="w-5 h-5" />
                  </div>
                  <div className="font-num text-3xl font-bold text-gray-900">
                    {galleryItems.length}
                  </div>
                  <div className="text-sm font-semibold text-gray-800 mt-0.5">
                    Gallery Photos
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    Upload or manage photos &rarr;
                  </div>
                </button>
              </div>

              {/* 2 Executive Feature Cards: Social Media Plan + Designed Brand Guide */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <button
                  type="button"
                  onClick={() => setActiveSection("social-plan")}
                  className="text-left rounded-2xl bg-[#11100E] zamra-jaali-pattern text-white border border-[#C9A227]/45 p-6 shadow-md hover:border-[#F5DC84] transition-all space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5DC84]">
                      <CalendarRange className="w-4 h-4" />
                      <span>Marketing &amp; Growth</span>
                    </span>
                    <span className="font-num text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-[#F5DC84]">
                      {socialItems.length || 16} Campaign Posts
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-medium">
                    Zamra Social Media Plan
                  </h3>
                  <p className="text-xs text-white/70 leading-relaxed">
                    4 content pillars, Instagram/Facebook/LinkedIn cadence,
                    monthly KPIs, and a 30-day execution calendar with 1-click
                    copy captions &amp; status tracking.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveSection("brand-guide")}
                  className="text-left rounded-2xl bg-[#F8F5EF] border border-[#C9A227]/45 p-6 shadow-sm hover:border-[#8A6B10] transition-all space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8A6B10]">
                      <BookOpen className="w-4 h-4" />
                      <span>Official Identity System</span>
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white border border-[#E2DBD0] text-[#171614]">
                      Edition 2027 + PDF
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-medium text-[#171614]">
                    Designed Brand Guidelines
                  </h3>
                  <p className="text-xs text-[#5A564F] leading-relaxed">
                    Interactive 24K gold &amp; alabaster colour swatches,
                    typography specimens, logo clear-space rules, factual
                    guardrails, and 6 campaign poster specimens.
                  </p>
                </button>
              </div>

              {/* Two Separate Quick-View Panels: Latest Form Enquiries vs Latest Chat User Data */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-gray-900">
                      Latest Form Enquiries
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setEnquiryFilter("all");
                        setEnquirySearch("");
                        setActiveSection("form-enquiries");
                      }}
                      className="text-xs font-semibold text-[#8A6D12] hover:underline"
                    >
                      Open Form Enquiries &rarr;
                    </button>
                  </div>

                  {formEnquiries.length === 0 ? (
                    <p className="text-sm text-gray-500 py-4">
                      No contact form enquiries yet. Submissions from the
                      Contact page will appear here.
                    </p>
                  ) : (
                    <div className="divide-y divide-gray-100">
                      {formEnquiries.slice(0, 4).map((enq) => {
                        const cleanDigits = enq.phone.replace(/\D/g, "");
                        const waDigits =
                          cleanDigits.length === 10
                            ? `91${cleanDigits}`
                            : cleanDigits || ZAMRA_BRAND.contact.whatsappDigits;
                        const mail = (enq.email || "").trim();
                        return (
                          <div
                            key={enq.id}
                            className="py-3 flex flex-wrap items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-gray-900">
                                {enq.fullName}{" "}
                                <span className="font-num font-normal text-gray-500">
                                  &bull; {enq.phone}
                                </span>
                              </div>
                              <div className="text-xs text-gray-500 truncate">
                                {mail ? `${mail} • ` : ""}
                                <span className="capitalize">
                                  {enq.occasion || "General Enquiry"}
                                </span>{" "}
                                &bull; Date: {enq.eventDate || "Flexible"}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F4F2ED] border border-black/[0.05]">
                                <a
                                  href={`tel:${enq.phone}`}
                                  aria-label={`Call ${enq.phone}`}
                                  title={`Call ${enq.phone}`}
                                  className="w-8 h-8 rounded-full bg-[#C9A227] hover:bg-[#B8961F] text-[#121212] shadow-sm inline-flex items-center justify-center transition-transform hover:-translate-y-0.5 active:scale-90"
                                >
                                  <Phone className="w-3.5 h-3.5 stroke-[2.2]" />
                                </a>
                                <a
                                  href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                                    `Hello ${enq.fullName}, thank you for your enquiry at Zamra International (Ref: ${enq.reference}).`
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label="Chat on WhatsApp"
                                  title={`WhatsApp ${enq.phone}`}
                                  className="w-8 h-8 rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white shadow-sm inline-flex items-center justify-center transition-transform hover:-translate-y-0.5 active:scale-90"
                                >
                                  <WhatsAppIcon className="w-3.5 h-3.5" />
                                </a>
                                {mail ? (
                                  <a
                                    href={`mailto:${mail}?subject=${encodeURIComponent(
                                      `Zamra International Enquiry (${enq.reference})`
                                    )}`}
                                    aria-label={`Email ${mail}`}
                                    title={`Email ${mail}`}
                                    className="w-8 h-8 rounded-full bg-white hover:bg-[#C9A227] border border-gray-200 hover:border-[#C9A227] text-[#8A6D12] hover:text-[#121212] shadow-sm inline-flex items-center justify-center transition-all hover:-translate-y-0.5 active:scale-90"
                                  >
                                    <Mail className="w-3.5 h-3.5 stroke-[2.1]" />
                                  </a>
                                ) : (
                                  <span
                                    title="No email provided"
                                    className="w-8 h-8 rounded-full bg-white/60 border border-gray-200/70 text-gray-300 inline-flex items-center justify-center cursor-not-allowed"
                                  >
                                    <Mail className="w-3.5 h-3.5" />
                                  </span>
                                )}
                              </div>
                              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
                                {ENQUIRY_STATUS_LABELS[enq.status || "new"]}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-gray-900">
                      Latest Chat User Data
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        setEnquiryFilter("all");
                        setEnquirySearch("");
                        setActiveSection("chat-leads");
                      }}
                      className="text-xs font-semibold text-[#8A6D12] hover:underline"
                    >
                      Open Chat User Data &rarr;
                    </button>
                  </div>

                  {chatLeads.length === 0 ? (
                    <p className="text-sm text-gray-500 py-4">
                      No chatbot visitor records yet. Visitors starting live
                      chat will appear here separately.
                    </p>
                  ) : (
                    <div className="divide-y divide-gray-100">
                      {chatLeads.slice(0, 4).map((enq) => {
                        const cleanDigits = enq.phone.replace(/\D/g, "");
                        const waDigits =
                          cleanDigits.length === 10
                            ? `91${cleanDigits}`
                            : cleanDigits || ZAMRA_BRAND.contact.whatsappDigits;
                        const mail = (enq.email || "").trim();
                        return (
                          <div
                            key={enq.id}
                            className="py-3 flex flex-wrap items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-gray-900">
                                {enq.fullName}{" "}
                                <span className="font-num font-normal text-gray-500">
                                  &bull; {enq.phone}
                                </span>
                              </div>
                              <div className="text-xs text-gray-500 truncate">
                                {mail ? `${mail} • ` : ""}
                                {enq.language === "ml" ? "മലയാളം" : "English"}{" "}
                                &bull; {formatDateTime(enq.createdAt)}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F4F2ED] border border-black/[0.05]">
                                <a
                                  href={`tel:${enq.phone}`}
                                  aria-label={`Call ${enq.phone}`}
                                  title={`Call ${enq.phone}`}
                                  className="w-8 h-8 rounded-full bg-[#C9A227] hover:bg-[#B8961F] text-[#121212] shadow-sm inline-flex items-center justify-center transition-transform hover:-translate-y-0.5 active:scale-90"
                                >
                                  <Phone className="w-3.5 h-3.5 stroke-[2.2]" />
                                </a>
                                <a
                                  href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                                    `Hello ${enq.fullName}, thank you for connecting with Zamra International (Ref: ${enq.reference}).`
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label="Chat on WhatsApp"
                                  title={`WhatsApp ${enq.phone}`}
                                  className="w-8 h-8 rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white shadow-sm inline-flex items-center justify-center transition-transform hover:-translate-y-0.5 active:scale-90"
                                >
                                  <WhatsAppIcon className="w-3.5 h-3.5" />
                                </a>
                                {mail ? (
                                  <a
                                    href={`mailto:${mail}?subject=${encodeURIComponent(
                                      `Zamra International Enquiry (${enq.reference})`
                                    )}`}
                                    aria-label={`Email ${mail}`}
                                    title={`Email ${mail}`}
                                    className="w-8 h-8 rounded-full bg-white hover:bg-[#C9A227] border border-gray-200 hover:border-[#C9A227] text-[#8A6D12] hover:text-[#121212] shadow-sm inline-flex items-center justify-center transition-all hover:-translate-y-0.5 active:scale-90"
                                  >
                                    <Mail className="w-3.5 h-3.5 stroke-[2.1]" />
                                  </a>
                                ) : (
                                  <span
                                    title="No email provided"
                                    className="w-8 h-8 rounded-full bg-white/60 border border-gray-200/70 text-gray-300 inline-flex items-center justify-center cursor-not-allowed"
                                  >
                                    <Mail className="w-3.5 h-3.5" />
                                  </span>
                                )}
                              </div>
                              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
                                {ENQUIRY_STATUS_LABELS[enq.status || "new"]}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : null}

          {/* =============================================================== */}
          {/* SECTION 2: GALLERY PHOTOS MANAGER                               */}
          {/* =============================================================== */}
          {activeSection === "gallery" ? (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Website Event Gallery ({galleryItems.length} Photos)
                  </h2>
                  <p className="text-sm text-gray-600">
                    Upload new photos from weddings, conferences, or exhibitions
                    directly to the{" "}
                    <Link
                      href="/gallery"
                      target="_blank"
                      className="text-[#8A6D12] font-semibold underline"
                    >
                      live Gallery page
                    </Link>
                    .
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openAddGalleryModal}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#C9A227] hover:bg-[#B8961F] text-[#121212] text-sm font-semibold shrink-0 shadow-sm transition-colors"
                >
                  <ImagePlus className="w-4 h-4" />
                  <span>Add Photo to Gallery</span>
                </button>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGalleryFilter("all")}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    galleryFilter === "all"
                      ? "bg-[#121212] text-white"
                      : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  All Photos ({galleryItems.length})
                </button>
                {GALLERY_CATEGORIES.map((cat) => {
                  const count = galleryItems.filter(
                    (g) => g.category === cat.key
                  ).length;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setGalleryFilter(cat.key)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                        galleryFilter === cat.key
                          ? "bg-[#121212] text-white"
                          : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {cat.label} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Photo Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {visibleGallery.map((photo) => (
                  <div
                    key={photo.id}
                    className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[3/2] bg-gray-900">
                        <Image
                          unoptimized
                          src={photo.webp || photo.src}
                          alt={photo.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-black/75 text-white text-[11px] font-medium">
                          {photo.occasionLabel}
                        </span>
                      </div>
                      <div className="p-4 space-y-1">
                        <div className="text-[11px] font-semibold text-[#8A6D12]">
                          {photo.hall}
                        </div>
                        <h3 className="text-sm font-bold text-gray-900 leading-snug">
                          {photo.title}
                        </h3>
                        <p className="text-xs text-gray-500 line-clamp-2">
                          {photo.caption}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => openEditGalleryModal(photo)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 hover:border-gray-300 text-xs font-semibold text-gray-800"
                      >
                        <PenSquare className="w-3.5 h-3.5" />
                        <span>Edit Details</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteGalleryPhoto(photo)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* =============================================================== */}
          {/* SECTION 3: LAYMAN ZERO-CODE BLOG EDITOR & POSTS LIST            */}
          {/* =============================================================== */}
          {activeSection === "blog" ? (
            blogEditorOpen ? (
              <div className="space-y-6">
                {/* Sticky Simple Top Action Bar */}
                <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setBlogEditorOpen(false)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-800"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Blog Posts</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setBlogPreviewOpen(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-800"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Preview Article</span>
                    </button>

                    <button
                      type="button"
                      disabled={savingPost}
                      onClick={() => saveBlogArticle(false)}
                      className="px-4 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 disabled:opacity-50"
                    >
                      Save as Draft
                    </button>

                    <button
                      type="button"
                      disabled={savingPost}
                      onClick={() => saveBlogArticle(true)}
                      className="px-6 py-2.5 rounded-xl bg-[#C9A227] hover:bg-[#B8961F] text-[#121212] text-xs sm:text-sm font-bold shadow-sm disabled:opacity-50"
                    >
                      {savingPost ? "Saving..." : "Publish to Website"}
                    </button>
                  </div>
                </div>

                {blogError ? (
                  <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 font-medium">
                    {blogError}
                  </div>
                ) : null}

                {/* Step 1: Basic Details & Cover Photo */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-6">
                  <div className="border-b border-gray-100 pb-3">
                    <h2 className="text-base font-bold text-gray-900">
                      1. Main Details &amp; Cover Photo
                    </h2>
                    <p className="text-xs text-gray-500">
                      Fill in the title, choose a category, and pick a main
                      photo for your article.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
                    <div className="lg:col-span-7 space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                          Blog Title <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={blogForm.title}
                          onChange={(e) =>
                            setBlogForm((prev) => ({
                              ...prev,
                              title: e.target.value
                            }))
                          }
                          placeholder="Example: How We Styled a Grand Reception at Zamra"
                          className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-300 text-base font-semibold text-gray-900 focus:bg-white focus:outline-none focus:border-[#C9A227]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                            Topic / Category
                          </label>
                          <select
                            value={blogForm.category}
                            onChange={(e) =>
                              setBlogForm((prev) => ({
                                ...prev,
                                category: e.target.value as BlogCategory
                              }))
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:border-[#C9A227]"
                          >
                            {BLOG_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                            Written By
                          </label>
                          <input
                            type="text"
                            value={blogForm.authorName}
                            onChange={(e) =>
                              setBlogForm((prev) => ({
                                ...prev,
                                authorName: e.target.value
                              }))
                            }
                            placeholder="Zamra Team"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:border-[#C9A227]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                          Subtitle{" "}
                          <span className="text-xs font-normal text-gray-500">
                            (optional — shown below the title on the article
                            page)
                          </span>
                        </label>
                        <input
                          type="text"
                          value={blogForm.subtitle}
                          onChange={(e) =>
                            setBlogForm((prev) => ({
                              ...prev,
                              subtitle: e.target.value
                            }))
                          }
                          placeholder="Optional supporting line beneath the main headline..."
                          className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:border-[#C9A227]"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                          Short Summary{" "}
                          <span className="text-xs font-normal text-gray-500">
                            (1–2 lines shown on the Blog listing page)
                          </span>
                        </label>
                        <textarea
                          rows={2}
                          value={blogForm.excerpt}
                          onChange={(e) =>
                            setBlogForm((prev) => ({
                              ...prev,
                              excerpt: e.target.value
                            }))
                          }
                          placeholder="Write a brief 1–2 sentence summary..."
                          className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:border-[#C9A227]"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-800 mb-1.5">
                          SEO Keywords / Tags{" "}
                          <span className="text-xs font-normal text-gray-500">
                            (comma-separated)
                          </span>
                        </label>
                        <input
                          type="text"
                          value={blogForm.tagsInput}
                          onChange={(e) =>
                            setBlogForm((prev) => ({
                              ...prev,
                              tagsInput: e.target.value
                            }))
                          }
                          placeholder="Marriage Venue in Kochi, Kalamassery Convention Centre, Stage Decoration"
                          className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:border-[#C9A227]"
                        />
                      </div>

                      <label className="inline-flex items-center gap-2.5 pt-1 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={blogForm.featured}
                          onChange={(e) =>
                            setBlogForm((prev) => ({
                              ...prev,
                              featured: e.target.checked
                            }))
                          }
                          className="w-4 h-4 rounded accent-[#C9A227]"
                        />
                        <span className="text-sm font-medium text-gray-800">
                          Highlight as the Top Featured Story on the Blog page
                        </span>
                      </label>
                    </div>

                    {/* Easy Cover Photo Box */}
                    <div className="lg:col-span-5 space-y-3">
                      <label className="block text-sm font-semibold text-gray-800">
                        Main Cover Photo
                      </label>
                      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-gray-900 border border-gray-200">
                        {uploadingBlogImg ? (
                          <ZamraBrandLoader
                            variant="overlay"
                            statusText="Optimizing & Uploading Photo..."
                          />
                        ) : null}
                        <Image
                          unoptimized
                          src={
                            blogForm.coverImage ||
                            "/img/celebrations/royal-gold-stage.webp"
                          }
                          alt="Cover preview"
                          fill
                          sizes="420px"
                          className="object-cover"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          disabled={uploadingBlogImg}
                          onClick={() => blogCoverFileRef.current?.click()}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#121212] hover:bg-[#242424] text-white text-xs font-semibold disabled:opacity-50"
                        >
                          <Upload className="w-3.5 h-3.5 text-[#DFBD4B]" />
                          <span>
                            {uploadingBlogImg
                              ? "Uploading..."
                              : "Upload from Device"}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setPhotoPickerTarget({ kind: "cover" })
                          }
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold"
                        >
                          <FolderOpen className="w-3.5 h-3.5 text-[#8A6D12]" />
                          <span>Pick from Gallery</span>
                        </button>
                      </div>

                      <input
                        ref={blogCoverFileRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) {
                            uploadImageForBlog(f, (url) =>
                              setBlogForm((prev) => ({
                                ...prev,
                                coverImage: url
                              }))
                            );
                          }
                          e.target.value = "";
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Step 2: Zero-Code Visual Content Sections */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-5">
                  <div className="border-b border-gray-100 pb-3">
                    <h2 className="text-base font-bold text-gray-900">
                      2. Write Your Article Content
                    </h2>
                    <p className="text-xs text-gray-500">
                      Type directly in the boxes below. Use the buttons at the
                      bottom to add headings, paragraphs, photos, or bullet
                      points—no coding needed.
                    </p>
                  </div>

                  {/* Hidden file input for inline block photo upload */}
                  <input
                    ref={blogBlockFileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      const targetId = uploadTargetBlockId;
                      if (f && targetId) {
                        uploadImageForBlog(f, (url) =>
                          updateVisualBlock(targetId, (b) =>
                            b.type === "image" ? { ...b, src: url } : b
                          )
                        );
                      }
                      e.target.value = "";
                    }}
                  />

                  <div className="space-y-4">
                    {blogForm.blocks.map((block, index) => (
                      <div
                        key={block.id}
                        className="rounded-xl border border-gray-200 bg-gray-50/70 p-4 space-y-3"
                      >
                        {/* Block Header Controls */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                            {block.type === "heading" && "Section Heading"}
                            {block.type === "subheading" && "Small Heading"}
                            {block.type === "paragraph" && "Paragraph"}
                            {block.type === "image" && "Photo inside Article"}
                            {block.type === "list" && "Bullet Points List"}
                            {block.type === "quote" && "Highlighted Quote"}
                            {block.type === "callout" &&
                              "Booking Invitation Box"}
                          </span>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={index === 0}
                              onClick={() => moveVisualBlock(index, -1)}
                              title="Move up"
                              className="w-7 h-7 rounded-lg bg-white border border-gray-200 inline-flex items-center justify-center text-gray-600 hover:text-black disabled:opacity-35"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={index === blogForm.blocks.length - 1}
                              onClick={() => moveVisualBlock(index, 1)}
                              title="Move down"
                              className="w-7 h-7 rounded-lg bg-white border border-gray-200 inline-flex items-center justify-center text-gray-600 hover:text-black disabled:opacity-35"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeVisualBlock(block.id)}
                              title="Remove section"
                              className="w-7 h-7 rounded-lg bg-white border border-gray-200 inline-flex items-center justify-center text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Block Input UI */}
                        {block.type === "heading" ||
                        block.type === "subheading" ? (
                          <input
                            type="text"
                            value={block.text}
                            onChange={(e) =>
                              updateVisualBlock(block.id, (b) =>
                                b.type === "heading" || b.type === "subheading"
                                  ? { ...b, text: e.target.value }
                                  : b
                              )
                            }
                            placeholder="Type section heading..."
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-gray-300 text-base font-bold text-gray-900 focus:outline-none focus:border-[#C9A227]"
                          />
                        ) : null}

                        {block.type === "paragraph" ? (
                          <textarea
                            rows={4}
                            value={block.text}
                            onChange={(e) =>
                              updateVisualBlock(block.id, (b) =>
                                b.type === "paragraph"
                                  ? { ...b, text: e.target.value }
                                  : b
                              )
                            }
                            placeholder="Type your paragraph here..."
                            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-gray-300 text-sm leading-relaxed text-gray-900 focus:outline-none focus:border-[#C9A227]"
                          />
                        ) : null}

                        {block.type === "quote" ? (
                          <textarea
                            rows={2}
                            value={block.text}
                            onChange={(e) =>
                              updateVisualBlock(block.id, (b) =>
                                b.type === "quote"
                                  ? { ...b, text: e.target.value }
                                  : b
                              )
                            }
                            placeholder="Type a memorable quote or highlight sentence..."
                            className="w-full px-4 py-2.5 rounded-xl bg-white border-l-4 border-[#C9A227] border border-gray-300 text-sm italic text-gray-900 focus:outline-none"
                          />
                        ) : null}

                        {block.type === "callout" ? (
                          <textarea
                            rows={2}
                            value={block.text}
                            onChange={(e) =>
                              updateVisualBlock(block.id, (b) =>
                                b.type === "callout"
                                  ? { ...b, text: e.target.value }
                                  : b
                              )
                            }
                            placeholder="Invitation message shown above Enquire & Book Tour buttons..."
                            className="w-full px-3.5 py-2.5 rounded-xl bg-amber-50/60 border border-amber-300 text-sm text-gray-900 focus:outline-none"
                          />
                        ) : null}

                        {block.type === "list" ? (
                          <div className="space-y-2">
                            {block.items.map((item, itemIdx) => (
                              <div
                                key={itemIdx}
                                className="flex items-center gap-2"
                              >
                                <span className="w-2 h-2 rounded-full bg-[#C9A227] shrink-0" />
                                <input
                                  type="text"
                                  value={item}
                                  onChange={(e) =>
                                    updateVisualBlock(block.id, (b) => {
                                      if (b.type !== "list") return b;
                                      const next = [...b.items];
                                      next[itemIdx] = e.target.value;
                                      return { ...b, items: next };
                                    })
                                  }
                                  placeholder={`Bullet point ${itemIdx + 1}...`}
                                  className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-gray-300 text-sm text-gray-900 focus:outline-none focus:border-[#C9A227]"
                                />
                                {block.items.length > 1 ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateVisualBlock(block.id, (b) =>
                                        b.type === "list"
                                          ? {
                                              ...b,
                                              items: b.items.filter(
                                                (_, idx) => idx !== itemIdx
                                              )
                                            }
                                          : b
                                      )
                                    }
                                    className="text-xs text-gray-400 hover:text-red-600 px-1.5"
                                  >
                                    Remove
                                  </button>
                                ) : null}
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() =>
                                updateVisualBlock(block.id, (b) =>
                                  b.type === "list"
                                    ? { ...b, items: [...b.items, ""] }
                                    : b
                                )
                              }
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#8A6D12] hover:underline pt-1"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Add another bullet point</span>
                            </button>
                          </div>
                        ) : null}

                        {block.type === "image" ? (
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                            <div className="sm:col-span-5 relative aspect-[16/10] rounded-xl overflow-hidden bg-gray-900 border border-gray-200">
                              <Image
                                unoptimized
                                src={block.src}
                                alt={block.caption || "Article photo"}
                                fill
                                sizes="300px"
                                className="object-cover"
                              />
                            </div>
                            <div className="sm:col-span-7 space-y-2.5">
                              <div className="flex flex-wrap gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setUploadTargetBlockId(block.id);
                                    blogBlockFileRef.current?.click();
                                  }}
                                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#121212] text-white text-xs font-semibold"
                                >
                                  <Upload className="w-3.5 h-3.5 text-[#DFBD4B]" />
                                  <span>Upload Photo</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setPhotoPickerTarget({
                                      kind: "block",
                                      blockId: block.id
                                    })
                                  }
                                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-gray-300 text-xs font-semibold text-gray-800"
                                >
                                  <FolderOpen className="w-3.5 h-3.5 text-[#8A6D12]" />
                                  <span>Choose from Gallery</span>
                                </button>
                              </div>
                              <input
                                type="text"
                                value={block.caption}
                                onChange={(e) =>
                                  updateVisualBlock(block.id, (b) =>
                                    b.type === "image"
                                      ? { ...b, caption: e.target.value }
                                      : b
                                  )
                                }
                                placeholder="Optional caption under this photo..."
                                className="w-full px-3.5 py-2 rounded-xl bg-white border border-gray-300 text-xs text-gray-800 focus:outline-none focus:border-[#C9A227]"
                              />
                            </div>
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>

                  {/* Easy "+ Add Content Section" Buttons */}
                  <div className="pt-3 border-t border-gray-100">
                    <div className="text-xs font-semibold text-gray-500 mb-2.5">
                      Add another section to your article:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => addVisualBlock("paragraph")}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-800"
                      >
                        <Type className="w-3.5 h-3.5" />
                        <span>+ Paragraph</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => addVisualBlock("heading")}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-800"
                      >
                        <Heading2 className="w-3.5 h-3.5" />
                        <span>+ Heading</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => addVisualBlock("image")}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-800"
                      >
                        <ImagePlus className="w-3.5 h-3.5 text-[#8A6D12]" />
                        <span>+ Photo</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => addVisualBlock("list")}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-800"
                      >
                        <List className="w-3.5 h-3.5" />
                        <span>+ Bullet Points</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => addVisualBlock("quote")}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-800"
                      >
                        <Quote className="w-3.5 h-3.5 text-[#8A6D12]" />
                        <span>+ Quote</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => addVisualBlock("callout")}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-800"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#8A6D12]" />
                        <span>+ Booking Box</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Clean Symmetrical Blog Posts List With Search & Category Filter */
              <div className="space-y-5">
                <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-bold text-gray-900">
                        Website Blog Posts ({posts.length})
                      </h2>
                      <p className="text-sm text-gray-600">
                        Click <strong>Edit Post</strong> on any article to
                        update its text or photos, or click{" "}
                        <strong>Write New Blog Post</strong> to publish a new
                        guide live.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={openNewBlogPost}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#C9A227] hover:bg-[#B8961F] text-[#121212] text-sm font-semibold shrink-0 shadow-sm"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Write New Blog Post</span>
                    </button>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setBlogCategoryFilter("all")}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                          blogCategoryFilter === "all"
                            ? "bg-[#121212] text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        All ({posts.length})
                      </button>
                      {BLOG_CATEGORIES.map((cat) => {
                        const cnt = posts.filter(
                          (p) => p.category === cat
                        ).length;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setBlogCategoryFilter(cat)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                              blogCategoryFilter === cat
                                ? "bg-[#121212] text-white"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                          >
                            {cat} ({cnt})
                          </button>
                        );
                      })}
                    </div>

                    <div className="relative w-full lg:w-64 shrink-0">
                      <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="search"
                        value={blogSearch}
                        onChange={(e) => setBlogSearch(e.target.value)}
                        placeholder="Search blog posts..."
                        className="w-full pl-9 pr-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-900 focus:bg-white focus:outline-none focus:border-[#C9A227]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                  {posts
                    .filter((p) => {
                      if (
                        blogCategoryFilter !== "all" &&
                        p.category !== blogCategoryFilter
                      ) {
                        return false;
                      }
                      const q = blogSearch.trim().toLowerCase();
                      if (!q) return true;
                      return (
                        p.title.toLowerCase().includes(q) ||
                        p.excerpt.toLowerCase().includes(q) ||
                        p.category.toLowerCase().includes(q)
                      );
                    })
                    .map((post) => (
                      <div
                        key={post.id}
                        className="h-full bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative aspect-[16/10] bg-gray-900">
                            <Image
                              unoptimized
                              src={post.coverImage}
                              alt={post.title}
                              fill
                              sizes="(max-width: 768px) 100vw, 33vw"
                              className="object-cover"
                            />
                            <div className="absolute top-3 left-3 flex gap-1.5">
                              <span
                                className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                  post.published
                                    ? "bg-emerald-600 text-white"
                                    : "bg-amber-500 text-black"
                                }`}
                              >
                                {post.published ? "Live" : "Draft"}
                              </span>
                              {post.featured ? (
                                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#121212] text-[#DFBD4B]">
                                  Featured
                                </span>
                              ) : null}
                            </div>
                          </div>

                          <div className="p-5 space-y-2">
                            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8A6D12]">
                              {post.category}
                            </div>
                            <h3 className="text-base font-bold text-gray-900 leading-snug line-clamp-2 min-h-[2.75rem]">
                              {post.title}
                            </h3>
                            <p className="text-xs text-gray-500 line-clamp-2 min-h-[2rem]">
                              {post.excerpt}
                            </p>
                          </div>
                        </div>

                      <div className="px-5 py-3.5 bg-gray-50 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditBlogPost(post)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#121212] hover:bg-[#262626] text-white text-xs font-semibold"
                          >
                            <PenSquare className="w-3.5 h-3.5" />
                            <span>Edit Post</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => togglePostFlag(post, "published")}
                            className="px-3 py-2 rounded-xl bg-white border border-gray-200 hover:border-gray-300 text-xs font-semibold text-gray-700"
                          >
                            {post.published ? "Hide" : "Publish"}
                          </button>

                          <button
                            type="button"
                            onClick={() => togglePostFlag(post, "featured")}
                            title="Make top featured post"
                            className={`w-8 h-8 rounded-xl border inline-flex items-center justify-center ${
                              post.featured
                                ? "bg-amber-50 border-[#C9A227] text-[#8A6D12]"
                                : "bg-white border-gray-200 text-gray-400 hover:text-gray-700"
                            }`}
                          >
                            <Star className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <Link
                            href={`/blog/${post.slug}`}
                            target="_blank"
                            title="View live post"
                            className="w-8 h-8 rounded-xl bg-white border border-gray-200 inline-flex items-center justify-center text-gray-700 hover:text-black"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => deleteBlogPost(post)}
                            title="Delete post"
                            className="w-8 h-8 rounded-xl bg-white border border-gray-200 inline-flex items-center justify-center text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          ) : null}

          {/* =============================================================== */}
          {/* SEPARATE SECTIONS: FORM ENQUIRIES vs CHAT USER DATA             */}
          {/* (Identical Options, Filters, CSV Export & Call/WhatsApp/Email)  */}
          {/* =============================================================== */}
          {activeSection === "form-enquiries" ||
          activeSection === "chat-leads" ? (
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3.5">
                {/* Section Header + Search + CSV Download (Identical Options Across Both Tabs) */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-100">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-bold text-gray-900">
                        {activeSection === "chat-leads"
                          ? `Chat User Data (${chatbotLeadCount})`
                          : `Form Enquiries (${formEnquiryCount})`}
                      </h2>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          activeSection === "chat-leads"
                            ? "bg-purple-50 text-purple-700"
                            : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {activeSection === "chat-leads"
                          ? "Live Chatbot Only"
                          : "Contact Form Only"}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      {activeSection === "chat-leads"
                        ? "Visitor names, phone numbers, emails, and event dates captured from the live website chatbot."
                        : "Customer enquiries submitted directly through the Contact & Enquiries page form."}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-60">
                      <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="search"
                        value={enquirySearch}
                        onChange={(e) => setEnquirySearch(e.target.value)}
                        placeholder="Search name, phone, or email..."
                        className="w-full pl-9 pr-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs text-gray-900 focus:bg-white focus:outline-none focus:border-[#C9A227]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        exportRecordsCsv(
                          activeSection === "chat-leads" ? "chat" : "form"
                        )
                      }
                      disabled={activeModeRecords.length === 0}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-800 disabled:opacity-45 shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download CSV</span>
                    </button>
                  </div>
                </div>

                {/* Identical Status Filter Row */}
                <div className="flex flex-wrap items-center gap-1.5">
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
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold ${
                        enquiryFilter === st
                          ? "bg-[#121212] text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {st === "all"
                        ? "All Statuses"
                        : ENQUIRY_STATUS_LABELS[st]}
                    </button>
                  ))}
                </div>
              </div>

              {filteredActiveRecords.length === 0 ? (
                <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center space-y-2">
                  <FileText className="w-8 h-8 text-gray-400 mx-auto" />
                  <h3 className="text-base font-bold text-gray-900">
                    {activeSection === "chat-leads"
                      ? "No chat user records found"
                      : "No contact form enquiries found"}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {activeSection === "chat-leads"
                      ? "Visitors who start a live chat on the website will appear here automatically."
                      : "Enquiries submitted on the Contact page will appear here automatically."}
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {filteredActiveRecords.map((enq) => {
                    const cleanDigits = enq.phone.replace(/\D/g, "");
                    const waDigits =
                      cleanDigits.length === 10
                        ? `91${cleanDigits}`
                        : cleanDigits || ZAMRA_BRAND.contact.whatsappDigits;

                    const customerEmail = (enq.email || "").trim();
                    const mailSubject = `Zamra International Enquiry (${enq.reference})`;
                    const mailBody = [
                      `Dear ${enq.fullName},`,
                      "",
                      `Thank you for connecting with Zamra International Convention & Exhibition Centre, Kalamassery, Kochi (Ref: ${enq.reference}).`,
                      enq.occasion ? `Occasion: ${enq.occasion}` : "",
                      enq.eventDate ? `Preferred Date: ${enq.eventDate}` : "",
                      "",
                      "Please let us know a convenient time to discuss your hall requirements or schedule a venue tour.",
                      "",
                      `Warm regards,`,
                      `Zamra International Bookings Desk`,
                      `${ZAMRA_BRAND.contact.phonePrimary} | ${ZAMRA_BRAND.contact.email}`
                    ]
                      .filter((line, i, arr) => !(line === "" && arr[i - 1] === ""))
                      .join("\n");

                    return (
                      <div
                        key={enq.id}
                        className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                      >
                        <div className="space-y-1.5 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-num font-bold text-gray-800 bg-gray-100 px-2.5 py-0.5 rounded-md">
                              {enq.reference}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-md font-medium ${
                                enq.source === "chat-engine"
                                  ? "bg-purple-50 text-purple-700"
                                  : "bg-emerald-50 text-emerald-700"
                              }`}
                            >
                              {enq.source === "chat-engine"
                                ? `Live Chatbot (${
                                    enq.language === "ml"
                                      ? "മലയാളം"
                                      : "English"
                                  })`
                                : "Contact Form"}
                            </span>
                            <span className="text-gray-400 font-num">
                              {formatDateTime(enq.createdAt)}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
                            <h3 className="text-base font-bold text-gray-900">
                              {enq.fullName}
                            </h3>
                            <span className="font-num text-sm font-semibold text-gray-700">
                              {enq.phone}
                            </span>
                            {customerEmail ? (
                              <a
                                href={`mailto:${customerEmail}?subject=${encodeURIComponent(
                                  mailSubject
                                )}&body=${encodeURIComponent(mailBody)}`}
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#8A6D12] hover:underline break-all"
                              >
                                <Mail className="w-3.5 h-3.5 shrink-0" />
                                <span>{customerEmail}</span>
                              </a>
                            ) : (
                              <span className="text-xs text-gray-400">
                                No email provided
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-gray-600">
                            <span>
                              Occasion:{" "}
                              <strong className="text-gray-900 capitalize">
                                {enq.occasion || "General"}
                              </strong>
                            </span>
                            <span>
                              Preferred Date:{" "}
                              <strong className="font-num text-gray-900">
                                {enq.eventDate || "Flexible"}
                              </strong>
                            </span>
                          </div>

                          {enq.notes ? (
                            <p className="text-xs text-gray-700 bg-gray-50 rounded-xl px-3 py-2 border border-gray-100">
                              {enq.notes}
                            </p>
                          ) : null}
                        </div>

                        {/* Identical Tactile Symbol-First Connect Dock & Status Controls Across Both Form & Chat Tabs */}
                        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                          <div
                            className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[#F4F2ED] border border-black/[0.06] shadow-[inset_0_1.5px_3px_rgba(0,0,0,0.06)]"
                            role="group"
                            aria-label={`Quick connect actions for ${enq.fullName}`}
                          >
                            <a
                              href={`tel:${enq.phone}`}
                              aria-label={`Call ${enq.phone}`}
                              title={`Call ${enq.phone}`}
                              className="w-10 h-10 rounded-full bg-[#C9A227] hover:bg-[#B8961F] text-[#121212] shadow-[0_4px_10px_rgba(201,162,39,0.32),inset_0_1.5px_1px_rgba(255,255,255,0.68)] inline-flex items-center justify-center transition-all hover:-translate-y-0.5 active:scale-90"
                            >
                              <Phone className="w-[17px] h-[17px] stroke-[2.2]" />
                            </a>

                            <a
                              href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                                `Hello ${enq.fullName}, thank you for your enquiry at Zamra International (Ref: ${enq.reference}).`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`WhatsApp ${enq.phone}`}
                              title={`WhatsApp ${enq.phone}`}
                              className="w-10 h-10 rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white shadow-[0_4px_10px_rgba(30,142,75,0.3),inset_0_1.5px_1px_rgba(255,255,255,0.4)] inline-flex items-center justify-center transition-all hover:-translate-y-0.5 active:scale-90"
                            >
                              <WhatsAppIcon className="w-[18px] h-[18px]" />
                            </a>

                            {customerEmail ? (
                              <a
                                href={`mailto:${customerEmail}?subject=${encodeURIComponent(
                                  mailSubject
                                )}&body=${encodeURIComponent(mailBody)}`}
                                aria-label={`Email ${customerEmail}`}
                                title={`Email ${customerEmail}`}
                                className="w-10 h-10 rounded-full bg-white hover:bg-[#C9A227] border border-gray-200 hover:border-[#C9A227] text-[#8A6D12] hover:text-[#121212] shadow-[0_3px_8px_rgba(0,0,0,0.08),inset_0_1.5px_1px_rgba(255,255,255,1)] inline-flex items-center justify-center transition-all hover:-translate-y-0.5 active:scale-90"
                              >
                                <Mail className="w-[17px] h-[17px] stroke-[2.1]" />
                              </a>
                            ) : (
                              <span
                                title="Customer did not enter an email address"
                                aria-label="No email address provided"
                                className="w-10 h-10 rounded-full bg-white/60 border border-gray-200/70 text-gray-300 inline-flex items-center justify-center cursor-not-allowed select-none"
                              >
                                <Mail className="w-[17px] h-[17px]" />
                              </span>
                            )}
                          </div>

                          <select
                            value={enq.status || "new"}
                            onChange={(e) =>
                              handleEnquiryStatusChange(
                                enq.id,
                                e.target.value as EnquiryStatusType
                              )
                            }
                            aria-label="Enquiry status"
                            className={`h-10 px-3.5 rounded-full border text-xs font-semibold focus:outline-none focus:border-[#C9A227] transition-colors cursor-pointer ${
                              (enq.status || "new") === "confirmed"
                                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                                : (enq.status || "new") ===
                                  "site-visit-scheduled"
                                ? "bg-purple-50 border-purple-200 text-purple-900"
                                : (enq.status || "new") === "contacted"
                                ? "bg-sky-50 border-sky-200 text-sky-900"
                                : "bg-amber-50 border-amber-200 text-amber-900"
                            }`}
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

                          <button
                            type="button"
                            onClick={() => handleDeleteEnquiry(enq)}
                            aria-label={`Delete record ${enq.reference}`}
                            title="Delete record"
                            className="w-10 h-10 rounded-full border border-gray-200 bg-white hover:bg-red-50 hover:border-red-200 text-gray-400 hover:text-red-600 inline-flex items-center justify-center transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : null}

          {/* =============================================================== */}
          {/* SECTION 5: SOCIAL MEDIA STRATEGY & 30-DAY CONTENT CALENDAR      */}
          {/* =============================================================== */}
          {activeSection === "social-plan" ? (
            <SocialMediaPlanView
              items={socialItems}
              onStatusChange={handleSocialStatusChange}
              onAddPost={handleAddSocialPost}
              onDeletePost={handleDeleteSocialPost}
            />
          ) : null}

          {/* =============================================================== */}
          {/* SECTION 6: DESIGNED BRAND GUIDELINES & POSTER SPECIMENS         */}
          {/* =============================================================== */}
          {activeSection === "brand-guide" ? <BrandGuideView /> : null}
        </div>
      </div>

      {/* =================================================================== */}
      {/* MODAL 1: ADD / EDIT GALLERY PHOTO (SIMPLE 3-STEP LAYMAN WINDOW)     */}
      {/* =================================================================== */}
      {galleryModalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            editingGalleryId ? "Edit Gallery Photo" : "Add Photo to Gallery"
          }
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm p-4 flex items-center justify-center"
        >
          <div className="w-full max-w-xl max-h-[90vh] bg-white rounded-2xl border border-gray-200 shadow-2xl flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-base sm:text-lg font-bold text-gray-900">
                {editingGalleryId
                  ? "Edit Gallery Photo Details"
                  : "Add New Photo to Website Gallery"}
              </h3>
              <button
                type="button"
                onClick={() => setGalleryModalOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 inline-flex items-center justify-center text-gray-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form
              onSubmit={handleSaveGalleryPhoto}
              className="p-6 overflow-y-auto space-y-5"
            >
              {/* Step 1: Upload Photo */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-900">
                  1. Choose Photo <span className="text-red-500">*</span>
                </label>

                {galSrc ? (
                  <div className="space-y-2.5">
                    <div className="relative aspect-[3/2] rounded-xl overflow-hidden bg-gray-900 border border-gray-200">
                      {galUploading ? (
                        <ZamraBrandLoader
                          variant="overlay"
                          statusText="Optimizing & Uploading Photo..."
                        />
                      ) : null}
                      <Image
                        unoptimized
                        src={galSrc}
                        alt="Preview"
                        fill
                        sizes="520px"
                        className="object-cover"
                      />
                    </div>
                    <button
                      type="button"
                      disabled={galUploading}
                      onClick={() => galleryFileRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-semibold text-gray-800"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>
                        {galUploading
                          ? "Uploading..."
                          : "Choose a Different Photo"}
                      </span>
                    </button>
                  </div>
                ) : (
                  <div className="relative rounded-2xl overflow-hidden">
                    {galUploading ? (
                      <ZamraBrandLoader
                        variant="overlay"
                        statusText="Optimizing & Uploading Photo..."
                      />
                    ) : null}
                    <button
                      type="button"
                      disabled={galUploading}
                      onClick={() => galleryFileRef.current?.click()}
                      className="w-full py-10 px-4 rounded-2xl border-2 border-dashed border-gray-300 hover:border-[#C9A227] bg-gray-50 hover:bg-amber-50/30 flex flex-col items-center justify-center gap-2 text-center transition-colors"
                    >
                      <span className="w-12 h-12 rounded-full bg-amber-100 text-[#8A6D12] inline-flex items-center justify-center">
                        <Upload className="w-5 h-5" />
                      </span>
                      <span className="text-sm font-bold text-gray-900">
                        {galUploading
                          ? "Optimizing & uploading photo..."
                          : "Click here to choose a photo from your computer or phone"}
                      </span>
                      <span className="text-xs text-gray-500">
                        JPG, PNG, or WebP (automatically sized for fast loading)
                      </span>
                    </button>
                  </div>
                )}

                <input
                  ref={galleryFileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleGalleryFilePicked}
                  className="hidden"
                />
              </div>

              {/* Step 2: Category */}
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-900">
                  2. Select Occasion Category
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {GALLERY_CATEGORIES.map((cat) => {
                    const active = galCategory === cat.key;
                    return (
                      <button
                        key={cat.key}
                        type="button"
                        onClick={() => setGalCategory(cat.key)}
                        className={`text-left p-3 rounded-xl border transition-all ${
                          active
                            ? "border-[#C9A227] bg-amber-50/70 ring-1 ring-[#C9A227]"
                            : "border-gray-200 hover:border-gray-300 bg-white"
                        }`}
                      >
                        <div className="text-xs font-bold text-gray-900">
                          {cat.label}
                        </div>
                        <div className="text-[11px] text-gray-500 mt-0.5">
                          {cat.helper}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Title, Hall & Description */}
              <div className="space-y-3.5">
                <label className="block text-sm font-bold text-gray-900">
                  3. Photo Title &amp; Space
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Photo Title <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={galTitle}
                      onChange={(e) => setGalTitle(e.target.value)}
                      placeholder="e.g. Floral Wedding Stage Setup"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:border-[#C9A227]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Hall / Space
                    </label>
                    <select
                      value={galHall}
                      onChange={(e) => setGalHall(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:border-[#C9A227]"
                    >
                      {HALL_CHOICES.map((h) => (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    Short Description (optional)
                  </label>
                  <input
                    type="text"
                    value={galCaption}
                    onChange={(e) => setGalCaption(e.target.value)}
                    placeholder="One short sentence describing what is shown in the photo..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-gray-50 border border-gray-300 text-sm text-gray-900 focus:bg-white focus:outline-none focus:border-[#C9A227]"
                  />
                </div>
              </div>

              {galError ? (
                <p className="text-xs text-red-600 font-medium bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {galError}
                </p>
              ) : null}

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setGalleryModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={galSaving || galUploading}
                  className="px-6 py-2.5 rounded-xl bg-[#C9A227] hover:bg-[#B8961F] text-[#121212] text-xs sm:text-sm font-bold shadow-sm disabled:opacity-50"
                >
                  {galSaving
                    ? "Saving..."
                    : editingGalleryId
                    ? "Save Changes"
                    : "Add to Website Gallery"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {/* =================================================================== */}
      {/* MODAL 2: PICK PHOTO FROM GALLERY FOR BLOG                           */}
      {/* =================================================================== */}
      {photoPickerTarget ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Choose a Photo from Gallery"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm p-4 flex items-center justify-center"
        >
          <div className="w-full max-w-4xl max-h-[85vh] bg-white rounded-2xl border border-gray-200 shadow-2xl flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-gray-900">
                  Choose a Photo from Gallery
                </h3>
                <p className="text-xs text-gray-500">
                  Click any photo below to use it in your blog post.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPhotoPickerTarget(null)}
                className="w-8 h-8 rounded-lg hover:bg-gray-100 inline-flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {galleryItems.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => {
                    const chosenUrl = photo.webp || photo.src;
                    if (photoPickerTarget.kind === "cover") {
                      setBlogForm((prev) => ({
                        ...prev,
                        coverImage: chosenUrl,
                        coverAlt: photo.title
                      }));
                    } else {
                      updateVisualBlock(photoPickerTarget.blockId, (b) =>
                        b.type === "image"
                          ? {
                              ...b,
                              src: chosenUrl,
                              caption: b.caption || photo.title
                            }
                          : b
                      );
                    }
                    setPhotoPickerTarget(null);
                  }}
                  className="group text-left rounded-xl overflow-hidden border border-gray-200 hover:border-[#C9A227] bg-gray-50 transition-all"
                >
                  <div className="relative aspect-[4/3] bg-gray-900">
                    <Image
                      unoptimized
                      src={photo.webp || photo.src}
                      alt={photo.title}
                      fill
                      sizes="220px"
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-2.5">
                    <div className="text-xs font-semibold text-gray-900 line-clamp-1">
                      {photo.title}
                    </div>
                    <div className="text-[11px] text-gray-500">
                      {photo.hall}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* =================================================================== */}
      {/* MODAL 3: LIVE BLOG ARTICLE PREVIEW                                  */}
      {/* =================================================================== */}
      {blogPreviewOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Article Live Preview"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
        >
          <div className="w-full max-w-4xl max-h-[90vh] bg-[#F9F7F4] text-[#1A1A1A] rounded-2xl border border-gray-200 shadow-2xl flex flex-col overflow-hidden">
            <div className="px-6 py-4 bg-[#121212] text-white flex items-center justify-between">
              <span className="text-sm font-semibold">
                Website Preview &bull; {blogForm.category}
              </span>
              <button
                type="button"
                onClick={() => setBlogPreviewOpen(false)}
                className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold"
              >
                Close Preview
              </button>
            </div>

            <div className="p-6 sm:p-10 overflow-y-auto space-y-6">
              <h1 className="font-display text-3xl sm:text-5xl font-medium leading-tight">
                {blogForm.title || "Untitled Blog Post"}
              </h1>
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-black">
                <Image
                  unoptimized
                  src={
                    blogForm.coverImage ||
                    "/img/celebrations/royal-gold-stage.webp"
                  }
                  alt={blogForm.title || "Cover"}
                  fill
                  sizes="800px"
                  className="object-cover"
                />
              </div>
              <ArticleBodyRenderer content={compiledPreviewMarkdown} />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
