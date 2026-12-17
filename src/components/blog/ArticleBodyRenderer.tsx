import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

function renderInlineSpans(text: string) {
  const tokens = text.split(/(\*\*(?:(?!\*\*).)+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-zamra-text">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
      return (
        <em key={idx} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{token}</span>;
  });
}

export function ArticleBodyRenderer({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i++;
      continue;
    }

    // Callout block :::callout ... :::
    if (line.startsWith(":::callout")) {
      const calloutLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith(":::")) {
        if (lines[i].trim()) calloutLines.push(lines[i].trim());
        i++;
      }
      i++; // consume closing :::
      blocks.push(
        <div
          key={`callout-${i}`}
          className="my-8 rounded-2xl bg-zamra-subtle border border-zamra-gold/40 p-6 sm:p-8 space-y-4"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-zamra-gold-deep">
            <Sparkles className="w-4 h-4" />
            <span>Zamra North Kalamassery Concierge</span>
          </div>
          <p className="text-sm sm:text-base text-zamra-text leading-relaxed">
            {renderInlineSpans(calloutLines.join(" "))}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zamra-gold hover:bg-zamra-gold-hover text-[#121212] text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>Enquire About Availability</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact?service=site-visit#enquiry-form"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zamra-surface border border-zamra-border hover:border-zamra-gold text-zamra-text text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>Book a Venue Tour</span>
            </Link>
          </div>
        </div>
      );
      continue;
    }

    // Image ![Alt](url)
    const imgMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const [, alt, src] = imgMatch;
      blocks.push(
        <figure key={`img-${i}`} className="my-9 space-y-2.5">
          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#121212] border border-zamra-border shadow-card">
            <Image
              src={src.trim()}
              unoptimized={!src.trim().startsWith("/img/")}
              alt={alt || "Zamra International event photograph"}
              fill
              sizes="(max-width: 1024px) 100vw, 820px"
              className="object-cover"
            />
          </div>
          {alt ? (
            <figcaption className="text-xs text-zamra-muted italic px-1">
              {alt}
            </figcaption>
          ) : null}
        </figure>
      );
      i++;
      continue;
    }

    // Heading 2
    if (line.startsWith("## ")) {
      blocks.push(
        <h2
          key={`h2-${i}`}
          className="font-display text-2xl sm:text-3xl font-medium leading-[1.18] tracking-[-0.015em] text-zamra-text pt-6 pb-1"
        >
          {renderInlineSpans(line.slice(3).trim())}
        </h2>
      );
      i++;
      continue;
    }

    // Heading 3
    if (line.startsWith("### ")) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="font-display text-xl sm:text-2xl font-medium leading-snug text-zamra-text pt-4"
        >
          {renderInlineSpans(line.slice(4).trim())}
        </h3>
      );
      i++;
      continue;
    }

    // Pull-quote > ...
    if (line.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(
        <blockquote
          key={`q-${i}`}
          className="my-8 pl-6 sm:pl-7 border-l-2 border-zamra-gold py-1"
        >
          <p className="font-display italic text-xl sm:text-2xl text-zamra-text leading-relaxed">
            {renderInlineSpans(quoteLines.join(" "))}
          </p>
        </blockquote>
      );
      continue;
    }

    // Bullet list - ... or * ...
    if (/^[-•]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-•]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-•]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={`ul-${i}`} className="my-4 space-y-2.5 pl-1">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-base text-zamra-muted leading-relaxed"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-zamra-gold mt-2.5 shrink-0" />
              <span>{renderInlineSpans(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Numbered list 1. ...
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol key={`ol-${i}`} className="my-4 space-y-2.5 pl-1">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 text-base text-zamra-muted leading-relaxed"
            >
              <span className="w-6 h-6 rounded-full bg-zamra-subtle border border-zamra-border text-xs font-semibold text-zamra-gold-deep inline-flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <span>{renderInlineSpans(item)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular paragraph (merge consecutive plain lines)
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

    blocks.push(
      <p
        key={`p-${i}`}
        className="text-base sm:text-[17px] text-zamra-muted leading-[1.82]"
      >
        {renderInlineSpans(paraLines.join(" "))}
      </p>
    );
  }

  return <div className="space-y-5">{blocks}</div>;
}
