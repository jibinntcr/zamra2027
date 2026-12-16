"use client";

import { Footprints } from "lucide-react";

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
          ? "inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.12em] shadow-gold transition-all"
          : "w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-light text-zamra-obsidian text-xs font-bold uppercase tracking-[0.12em] transition-all"
      }
    >
      <Footprints className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );
}
