"use client";

import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";

export function ArticleShareBar({
  title,
  url
}: {
  title: string;
  url: string;
}) {
  const [copied, setCopied] = useState(false);

  const waShareHref = `https://wa.me/?text=${encodeURIComponent(
    `${title} — ${url}`
  )}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback no-op
    }
  }

  async function handleNativeShare() {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // User cancelled or share unsupported
      }
    }
    await handleCopy();
  }

  return (
    <div className="rounded-2xl bg-zamra-surface border border-zamra-border px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 shadow-sm">
      <div className="space-y-0.5">
        <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-zamra-gold-deep block">
          Planning Together With Family?
        </span>
        <span className="text-sm font-medium text-zamra-text block">
          Share this venue guide in your family WhatsApp group
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <a
          href={waShareHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[#1E8E4B] hover:bg-[#17733C] text-white text-xs font-semibold tracking-[0.04em] shadow-sm transition-colors"
        >
          <WhatsAppIcon className="w-3.5 h-3.5" />
          <span>Share on WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-zamra-subtle hover:bg-zamra-gold/15 border border-zamra-border hover:border-zamra-gold text-xs font-semibold text-zamra-text transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>Link Copied</span>
            </>
          ) : (
            <>
              <Link2 className="w-3.5 h-3.5 text-zamra-gold-deep" />
              <span>Copy Link</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleNativeShare}
          aria-label="Share article"
          title="Share article"
          className="w-10 h-10 rounded-full bg-zamra-subtle hover:bg-zamra-gold/15 border border-zamra-border hover:border-zamra-gold text-zamra-text inline-flex items-center justify-center transition-colors"
        >
          <Share2 className="w-3.5 h-3.5 text-zamra-gold-deep" />
        </button>
      </div>
    </div>
  );
}
