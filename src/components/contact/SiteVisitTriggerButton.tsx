"use client";

import { ArrowUpRight } from "lucide-react";

export function SiteVisitTriggerButton({
  label = "Schedule a Site Visit",
  variant = "gold"
}: {
  label?: string;
  variant?: "gold" | "dark";
}) {
  return (
    <button
      type="button"
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent("zamra:select-service", { detail: "site-visit" })
        );
        const el = document.getElementById("enquiry-form");
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }}
      className={
        variant === "gold"
          ? "inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.15em] transition-colors"
          : "w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-[4px] bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.15em] transition-colors"
      }
    >
      <span>{label}</span>
      <ArrowUpRight className="w-4 h-4" />
    </button>
  );
}
