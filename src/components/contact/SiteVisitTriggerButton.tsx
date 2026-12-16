"use client";

import { ArrowUpRight } from "lucide-react";

export function SiteVisitTriggerButton({
  label = "Book Private Tour",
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
          ? "inline-flex items-center justify-center gap-2 min-h-[48px] px-7 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
          : "w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-sm font-semibold shadow-gold transition-all"
      }
    >
      <span>{label}</span>
      <ArrowUpRight className="w-4 h-4" />
    </button>
  );
}
