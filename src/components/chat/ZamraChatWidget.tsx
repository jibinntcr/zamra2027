"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MessageSquareText, X } from "lucide-react";

const ZamraChatPanel = dynamic(() => import("./ZamraChatPanel"), {
  ssr: false
});

function preloadChatPanel() {
  void import("./ZamraChatPanel");
}

export function ZamraChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  useEffect(() => {
    const onToggle = () => {
      setHasOpened(true);
      setOpen((v) => !v);
    };
    window.addEventListener("zamra:toggle-chat", onToggle);
    return () => window.removeEventListener("zamra:toggle-chat", onToggle);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (pathname?.startsWith("/zadmin")) {
    return null;
  }

  return (
    <div className="fixed bottom-[72px] md:bottom-6 right-3 sm:right-6 z-40 flex flex-col items-end pointer-events-none">
      {hasOpened ? (
        <ZamraChatPanel open={open} onClose={() => setOpen(false)} />
      ) : null}

      {/* Floating Concierge Launcher — Shown on tablet/desktop (mobile launches cleanly from top navbar icon) */}
      <button
        type="button"
        onMouseEnter={preloadChatPanel}
        onFocus={preloadChatPanel}
        onClick={() => {
          setHasOpened(true);
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-label={
          open
            ? "Close Zamra Chat Concierge"
            : "Open Zamra Chat Concierge (English & Malayalam)"
        }
        className="hidden md:inline-flex pointer-events-auto group items-center gap-2.5 pl-3.5 pr-5 min-h-[52px] rounded-full bg-[#11100E]/95 backdrop-blur-md text-white border border-zamra-gold/60 hover:border-zamra-gold shadow-2xl transition-all hover:-translate-y-0.5"
      >
        <span className="relative w-8 h-8 rounded-full bg-zamra-gold text-[#11100E] inline-flex items-center justify-center shrink-0">
          {open ? (
            <X className="w-4 h-4" />
          ) : (
            <MessageSquareText className="w-4 h-4" />
          )}
          {!open ? (
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#11100E]" />
          ) : null}
        </span>
        <span className="hidden sm:block text-left">
          <span className="block text-xs sm:text-[13px] font-semibold leading-tight text-white">
            {open ? "Close Chat" : "Ask Zamra"}
          </span>
          <span className="block text-[10px] font-medium text-zamra-gold-light leading-tight">
            EN &bull; മലയാളം
          </span>
        </span>
      </button>
    </div>
  );
}
