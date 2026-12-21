"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Calendar,
  Check,
  Copy,
  Film,
  Plus,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
  X
} from "lucide-react";
import {
  SOCIAL_KPI_TARGETS,
  SOCIAL_PLATFORM_PLAYBOOK,
  SOCIAL_STRATEGY_PILLARS,
  type SocialCampaignItem,
  type SocialPlatform,
  type SocialPostStatus
} from "@/data/social-plan-seed";

const STATUS_BADGE: Record<
  SocialPostStatus,
  { label: string; cls: string }
> = {
  planned: {
    label: "Planned",
    cls: "bg-amber-50 text-amber-800 border-amber-200"
  },
  "in-production": {
    label: "Filming / Editing",
    cls: "bg-blue-50 text-blue-800 border-blue-200"
  },
  published: {
    label: "Published",
    cls: "bg-emerald-50 text-emerald-800 border-emerald-200"
  }
};

const ASSET_CHOICES = [
  {
    label: "Sculptural Gold Wave Stage",
    src: "/img/zamra-stages/sculptural-gold-wave-stage.webp"
  },
  {
    label: "Champagne Mughlai Arches",
    src: "/img/zamra-stages/champagne-mughlai-arches.webp"
  },
  {
    label: "Sage & Gold Lantern Arches",
    src: "/img/zamra-stages/sage-gold-lantern-arches.webp"
  },
  {
    label: "Crimson Velvet Rose Stage",
    src: "/img/zamra-stages/velvet-crimson-rose-stage.webp"
  },
  {
    label: "Step-Free Banquet Pavilion",
    src: "/img/celebrations/draped-banquet-pavilion.webp"
  },
  {
    label: "Grand Twilight Facade & Forecourt",
    src: "/img/celebrations/zamra-grand-facade-4k.webp"
  },
  {
    label: "Pillarless Exhibition Floor",
    src: "/img/webp/gallery-13.webp"
  },
  {
    label: "Main Auditorium Conference Plenary",
    src: "/img/webp/carousel-2.webp"
  }
] as const;

export function SocialMediaPlanView({
  items,
  onStatusChange,
  onAddPost,
  onDeletePost
}: {
  items: SocialCampaignItem[];
  onStatusChange: (id: string, status: SocialPostStatus) => Promise<void>;
  onAddPost: (payload: Omit<SocialCampaignItem, "id">) => Promise<void>;
  onDeletePost: (id: string) => Promise<void>;
}) {
  const [weekFilter, setWeekFilter] = useState<"all" | 1 | 2 | 3 | 4>("all");
  const [platformFilter, setPlatformFilter] = useState<"all" | SocialPlatform>(
    "all"
  );
  const [copiedId, setCopiedId] = useState<string>("");

  const [addOpen, setAddOpen] = useState(false);
  const [newWeek, setNewWeek] = useState<1 | 2 | 3 | 4>(1);
  const [newDay, setNewDay] = useState("Week 1 • Fri");
  const [newPlatform, setNewPlatform] =
    useState<SocialPlatform>("Instagram Reels");
  const [newPillar, setNewPillar] = useState<SocialCampaignItem["pillar"]>(
    "Couture Weddings & Stage Décor"
  );
  const [newTitle, setNewTitle] = useState("");
  const [newAsset, setNewAsset] = useState<string>(ASSET_CHOICES[0].src);
  const [newShot, setNewShot] = useState("");
  const [newCaption, setNewCaption] = useState("");
  const [newHashtags, setNewHashtags] = useState(
    "#ZamraInternational #KochiWeddings #MarriageVenueInKochi #Kalamassery"
  );
  const [newCta, setNewCta] = useState("Book a Private Venue Walkthrough");
  const [saving, setSaving] = useState(false);

  const filtered = items.filter((item) => {
    if (weekFilter !== "all" && item.week !== weekFilter) return false;
    if (platformFilter !== "all" && item.platform !== platformFilter)
      return false;
    return true;
  });

  const publishedCount = items.filter((i) => i.status === "published").length;
  const prodCount = items.filter((i) => i.status === "in-production").length;
  const plannedCount = items.filter((i) => i.status === "planned").length;

  async function copyCaptionPack(item: SocialCampaignItem) {
    try {
      await navigator.clipboard.writeText(
        `${item.caption}\n\n${item.hashtags}`
      );
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((c) => (c === item.id ? "" : c)), 2200);
    } catch {}
  }

  async function handleCreateSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (newTitle.trim().length < 3 || newCaption.trim().length < 8) return;
    setSaving(true);
    try {
      await onAddPost({
        week: newWeek,
        dayLabel: newDay.trim() || `Week ${newWeek}`,
        pillar: newPillar,
        platform: newPlatform,
        title: newTitle.trim(),
        visualAsset: newAsset,
        shotDirection:
          newShot.trim() || "4K venue & stage highlight showcase.",
        caption: newCaption.trim(),
        hashtags: newHashtags.trim(),
        cta: newCta.trim() || "Book a Private Venue Walkthrough",
        status: "planned"
      });
      setNewTitle("");
      setNewShot("");
      setNewCaption("");
      setAddOpen(false);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* 1. Executive Header Banner */}
      <div className="rounded-3xl bg-[#11100E] zamra-jaali-pattern text-white border border-[#C9A227]/40 p-7 sm:p-9 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9A227]/15 border border-[#C9A227]/40 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5DC84]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Zamra Digital &amp; Social Media Playbook • 2026–2027</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium leading-tight">
              Social Media Strategy &amp; 30-Day Content Calendar
            </h2>
            <p className="text-sm text-white/75 leading-relaxed">
              Engineered around Kochi families, NRI wedding hosts, corporate
              conference committees, and exhibition organisers—driving direct
              WhatsApp enquiries, phone calls (+91 98471 33335), and guided
              campus walkthroughs at GS Park, Kinfra.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="rounded-2xl bg-white/[0.06] border border-white/10 px-4 py-2.5 text-xs">
              <span className="text-white/55 block">Campaign Progress</span>
              <span className="font-num font-bold text-[#F5DC84] text-sm">
                {publishedCount} Published &bull; {prodCount} Filming &bull;{" "}
                {plannedCount} Planned
              </span>
            </div>
            <button
              type="button"
              onClick={() => setAddOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C9A227] hover:bg-[#D8B338] text-[#11100E] text-xs font-bold uppercase tracking-[0.12em] transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Campaign Post</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Four Content Pillars (40 / 25 / 20 / 15 Mix) */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
            <Target className="w-4 h-4 text-[#8A6B10]" />
            <span>4 Core Content Pillars &amp; Audience Mix</span>
          </h3>
          <span className="text-xs text-gray-500">
            Guardrail: Zero public tariff/rent quotes • Highlight event-day AC
            dressing suites (no hotel room claims)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SOCIAL_STRATEGY_PILLARS.map((p) => (
            <div
              key={p.code}
              className="rounded-2xl bg-white border border-gray-200 p-5 space-y-2.5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#8A6B10]">
                  Pillar {p.code}
                </span>
                <span className="font-num text-sm font-bold px-2.5 py-0.5 rounded-full bg-[#F8F5EF] border border-[#C9A227]/40 text-[#11100E]">
                  {p.share}
                </span>
              </div>
              <h4 className="font-display text-lg font-semibold text-gray-900 leading-snug">
                {p.name}
              </h4>
              <div className="text-[11px] font-semibold text-gray-700">
                Target: {p.audience}
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">{p.focus}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Platform Cadence + Monthly KPI Targets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl bg-white border border-gray-200 p-6 space-y-4 shadow-sm">
          <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
            <Film className="w-4 h-4 text-[#8A6B10]" />
            <span>Channel Cadence &amp; Format Architecture</span>
          </h3>
          <div className="divide-y divide-gray-100">
            {SOCIAL_PLATFORM_PLAYBOOK.map((ch) => (
              <div
                key={ch.platform}
                className="py-3 first:pt-0 last:pb-0 space-y-1"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-gray-900">
                    {ch.platform}
                  </span>
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F8F5EF] text-[#8A6B10] border border-[#C9A227]/30">
                    {ch.cadence}
                  </span>
                </div>
                <div className="text-xs font-medium text-gray-700">
                  Formats: {ch.formats}
                </div>
                <div className="text-xs text-gray-500">Outcome: {ch.goal}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white border border-gray-200 p-6 space-y-4 shadow-sm">
          <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#8A6B10]" />
            <span>Monthly Performance Benchmarks</span>
          </h3>
          <div className="space-y-3">
            {SOCIAL_KPI_TARGETS.map((k) => (
              <div
                key={k.metric}
                className="rounded-xl bg-[#F8F5EF]/80 border border-[#E2DBD0] p-3.5 space-y-0.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-gray-700">
                    {k.metric}
                  </span>
                  <span className="font-num text-xs font-bold text-[#8A6B10]">
                    {k.target}
                  </span>
                </div>
                <p className="text-[11px] text-gray-500">{k.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Actionable 4-Week Content Calendar with Copy-Ready Captions & Persistent Status */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#8A6B10]" />
            <span>
              30-Day Execution Calendar ({filtered.length} Posts Shown)
            </span>
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            {(["all", 1, 2, 3, 4] as const).map((wk) => (
              <button
                key={String(wk)}
                type="button"
                onClick={() => setWeekFilter(wk)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  weekFilter === wk
                    ? "bg-[#11100E] text-[#F5DC84]"
                    : "bg-white border border-gray-200 text-gray-700 hover:border-[#C9A227]"
                }`}
              >
                {wk === "all" ? "All 4 Weeks" : `Week ${wk}`}
              </button>
            ))}

            <select
              value={platformFilter}
              onChange={(e) =>
                setPlatformFilter(e.target.value as "all" | SocialPlatform)
              }
              aria-label="Filter by social platform"
              className="px-3 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-semibold text-gray-700 focus:outline-none focus:border-[#C9A227]"
            >
              <option value="all">All Platforms</option>
              <option value="Instagram Reels">Instagram Reels</option>
              <option value="Instagram Carousel">Instagram Carousel</option>
              <option value="Facebook & NRI">Facebook &amp; NRI</option>
              <option value="LinkedIn B2B">LinkedIn B2B</option>
              <option value="YouTube Shorts & Maps">
                YouTube Shorts &amp; Maps
              </option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((item) => {
            const st = STATUS_BADGE[item.status] || STATUS_BADGE.planned;
            const isCustom = item.id.startsWith("soc_custom_");
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-gray-200 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 bg-[#11100E]">
                    <Image
                      src={item.visualAsset}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/25" />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#C9A227]/45 text-[10.5px] font-semibold text-[#F5DC84]">
                        {item.dayLabel} &bull; {item.platform}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-semibold ${st.cls}`}
                      >
                        {st.label}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                      <span className="text-[10px] uppercase tracking-[0.14em] text-[#F5DC84] font-semibold block">
                        {item.pillar}
                      </span>
                      <h4 className="font-display text-lg font-medium leading-snug">
                        {item.title}
                      </h4>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="rounded-xl bg-[#F8F5EF] border border-[#E2DBD0] px-3.5 py-2.5 text-xs text-gray-700">
                      <strong className="text-gray-900">
                        Visual / Reel Direction:{" "}
                      </strong>
                      {item.shotDirection}
                    </div>

                    <div className="text-xs text-gray-700 leading-relaxed whitespace-pre-line">
                      {item.caption}
                    </div>

                    <div className="text-[11px] text-[#8A6B10] font-medium leading-relaxed">
                      {item.hashtags}
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-gray-50 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor={`status-${item.id}`}
                      className="sr-only"
                    >
                      Post status
                    </label>
                    <select
                      id={`status-${item.id}`}
                      value={item.status}
                      onChange={(e) =>
                        onStatusChange(
                          item.id,
                          e.target.value as SocialPostStatus
                        )
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-white border border-gray-300 text-xs font-semibold text-gray-800 focus:outline-none focus:border-[#C9A227]"
                    >
                      <option value="planned">Planned</option>
                      <option value="in-production">Filming / Editing</option>
                      <option value="published">Published</option>
                    </select>

                    {isCustom ? (
                      <button
                        type="button"
                        onClick={() => onDeletePost(item.id)}
                        title="Delete custom post"
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    onClick={() => copyCaptionPack(item)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#11100E] hover:bg-[#24221D] text-white text-xs font-semibold transition-colors"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Copied Caption &amp; Tags</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#F5DC84]" />
                        <span>Copy Caption + Tags</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Custom Campaign Post Modal */}
      {addOpen ? (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-200 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-base font-bold text-gray-900">
                Add Social Media Campaign Post
              </h3>
              <button
                type="button"
                onClick={() => setAddOpen(false)}
                aria-label="Close modal"
                className="p-1 rounded-lg hover:bg-gray-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Week
                  </label>
                  <select
                    value={newWeek}
                    onChange={(e) => {
                      const w = Number(e.target.value) as 1 | 2 | 3 | 4;
                      setNewWeek(w);
                      setNewDay(`Week ${w} • Fri`);
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-medium"
                  >
                    <option value={1}>Week 1</option>
                    <option value={2}>Week 2</option>
                    <option value={3}>Week 3</option>
                    <option value={4}>Week 4</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Day / Slot Label
                  </label>
                  <input
                    type="text"
                    value={newDay}
                    onChange={(e) => setNewDay(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Platform &amp; Format
                  </label>
                  <select
                    value={newPlatform}
                    onChange={(e) =>
                      setNewPlatform(e.target.value as SocialPlatform)
                    }
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-medium"
                  >
                    <option value="Instagram Reels">Instagram Reels</option>
                    <option value="Instagram Carousel">
                      Instagram Carousel
                    </option>
                    <option value="Facebook & NRI">Facebook &amp; NRI</option>
                    <option value="LinkedIn B2B">LinkedIn B2B</option>
                    <option value="YouTube Shorts & Maps">
                      YouTube Shorts &amp; Maps
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Visual Reference Photo
                  </label>
                  <select
                    value={newAsset}
                    onChange={(e) => setNewAsset(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-medium"
                  >
                    {ASSET_CHOICES.map((a) => (
                      <option key={a.src} value={a.src}>
                        {a.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Content Pillar
                </label>
                <select
                  value={newPillar}
                  onChange={(e) =>
                    setNewPillar(
                      e.target.value as SocialCampaignItem["pillar"]
                    )
                  }
                  className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs font-medium"
                >
                  <option value="Couture Weddings & Stage Décor">
                    Couture Weddings &amp; Stage Décor
                  </option>
                  <option value="Step-Free Comfort & Family Flow">
                    Step-Free Comfort &amp; Family Flow
                  </option>
                  <option value="Conferences, Medical & Expos">
                    Conferences, Medical &amp; Expos
                  </option>
                  <option value="Walkthroughs & Availability">
                    Walkthroughs &amp; Availability
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Post / Reel Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Evening Chandelier Stage Transformation"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Shot / Reel Direction
                </label>
                <input
                  type="text"
                  placeholder="Camera movement, hook, or slide order..."
                  value={newShot}
                  onChange={(e) => setNewShot(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Post Caption *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Write caption copy..."
                  value={newCaption}
                  onChange={(e) => setNewCaption(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Hashtags
                  </label>
                  <input
                    type="text"
                    value={newHashtags}
                    onChange={(e) => setNewHashtags(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Call to Action
                  </label>
                  <input
                    type="text"
                    value={newCta}
                    onChange={(e) => setNewCta(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAddOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-300 text-xs font-semibold text-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl bg-[#11100E] hover:bg-[#24221D] text-[#F5DC84] text-xs font-bold uppercase tracking-[0.12em] disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save to Calendar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
