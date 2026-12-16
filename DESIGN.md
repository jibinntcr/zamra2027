---
version: "1.0"
name: Zamra Venue
colors:
  background: "#F9F7F4"
  surface: "#FFFFFF"
  surface-subtle: "#F3F0EB"
  on-surface: "#1A1A1A"
  muted: "#5C5C5C"
  border: "#E6E1D8"
  accent: "#C9A227"
  accent-hover: "#B8961F"
  accent-deep: "#8A6D12"
  dark-background: "#121212"
  dark-surface: "#1B1B1A"
  dark-surface-elevated: "#232220"
  dark-border: "#2E2C28"
typography:
  display:
    fontFamily: "Playfair Display"
    fontWeight: 500
    headlineScale: "clamp(2.75rem, 5.5vw, 5.5rem)"
    letterSpacing: "-0.025em"
    lineHeight: 1.06
  body:
    fontFamily: "Inter"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  card: 16px
  card-lg: 20px
  button: 999px
spacing:
  baseUnit: 8px
  section: 96px
  sectionLg: 120px
---

# Zamra International Design System (`DESIGN.md`)

Premium contemporary hospitality for **Zamra International Convention & Exhibition Centre** (North Kalamassery, Kochi). Built around warm gold accents on soft stone neutrals, generous architectural breathing room, photography-first storytelling, and an effortless conversion path to **Book Private Tour**.

---

## 1. Color Tokens & Light / Dark Mode Architecture

| Token | Light Mode (Default) | Dark Mode (`html.dark`) | Role & Accessibility |
| :--- | :--- | :--- | :--- |
| `background` | `#F9F7F4` (Warm Off-White) | `#121212` (Deep Charcoal) | Primary page canvas; warm, calm, non-sterile hospitality ground. |
| `surface` | `#FFFFFF` (Pure Crisp Card) | `#1B1B1A` (Charcoal Card) | Primary elevated bento cards, concierge panel, and enquiry form. |
| `surface-subtle` | `#F3F0EB` (Soft Stone Beige) | `#171615` (Muted Charcoal) | Alternating section backgrounds & nested bento modules. |
| `on-surface` | `#1A1A1A` (Rich Charcoal Ink) | `#F5F3EF` (Warm Alabaster) | Primary headlines and key stats (`15.9:1` AAA on `#F9F7F4`). |
| `muted` | `#5C5C5C` (Balanced Neutral) | `#A8A39B` (Warm Stone Grey) | Body paragraphs, captions, and metadata (`6.3:1` AA on `#F9F7F4`). |
| `border` | `#E6E1D8` (Warm Hairline) | `#2E2C28` (Subtle Rim) | Card borders, timeline connectors, and dividers. |
| `accent` | `#C9A227` (Zamra Warm Gold) | `#C9A227` (Zamra Warm Gold) | Primary pill buttons (paired with `#121212` dark text for `8.1:1` AAA contrast), active selection rings, and key highlights. |
| `accent-hover` | `#B8961F` (Burnished Gold) | `#D9B43A` (Luminous Gold) | Hover/active state on primary pill buttons. |
| `accent-deep` | `#8A6D12` (Accessible Gold Ink) | `#E2C15A` (Champagne Text) | Small uppercase eyebrow labels and inline links on light `#F9F7F4` surfaces (`4.65:1` WCAG AA). |

---

## 2. Typography Scale

- **Display Serif (`Playfair Display`, weights `400, 500, 600` + `italic`):**
  - **Hero Headline (`H1`):** `clamp(2.85rem, 5.6vw, 5.5rem)`, line-height `1.05`, tracking `-0.025em`. Italic accent phrase in warm gold shimmer.
  - **Section Title (`H2`):** `clamp(2.15rem, 3.8vw, 3.35rem)`, line-height `1.10`, tracking `-0.02em`.
  - **Bento / Card Title (`H3`):** `1.5rem – 2rem` (`24px – 32px`), line-height `1.20`.
  - **Monumental Capacity Figure:** `clamp(2.5rem, 4vw, 3.75rem)`, weight `600`, tracking `-0.03em`.
- **Body & UI Sans (`Inter`, weights `400, 500, 600`):**
  - **Lead Copy:** `1.125rem` (`18px`), line-height `1.65`, max-width `62ch`.
  - **Body Copy:** `0.9375rem – 1rem` (`15px – 16px`), line-height `1.65`.
  - **Section Eyebrow:** `0.75rem` (`12px`), uppercase, weight `600`, tracking `0.16em`.
  - **Pill Button Label:** `0.8125rem` (`13px`), weight `600`, tracking `0.04em` (clean contemporary sentence/title case or subtle tracked uppercase without visual shouting).

---

## 3. Component & Spatial Rules

1. **Radii:**
   - Cards, Bento Modules & Photo Frames: `16px` (`rounded-2xl`) — up to `20px–24px` (`rounded-[20px]` / `rounded-3xl`) for major hero/walkthrough containers.
   - All Interactive Buttons, Tabs & Badges: `999px` (`rounded-full` pills).
2. **Generous 8px Spatial Rhythm:**
   - Desktop section padding: `96px – 120px` (`py-24` to `py-32`).
   - Mobile section padding: `64px – 80px` (`py-16` to `py-20`).
   - Max container width: `1280px` (`max-w-7xl`) with `24px – 32px` horizontal padding.
3. **Glassmorphism:**
   - Sticky Floating Nav: `bg-[#121212]/80 backdrop-blur-2xl border border-white/12` (preserves untouched gold Zamra logo legibility over both hero photography and `#F9F7F4` light sections).
   - Photo Overlay Badges: `bg-[#121212]/65 backdrop-blur-md border border-white/15 text-white`.
4. **Primary Conversion Path:**
   - Primary CTA across sticky nav, hero, concierge blueprint, and walkthrough banner leads clearly to **“Book Private Tour”** (`/contact?service=site-visit#enquiry-form`) alongside instant date availability & WhatsApp concierge support.
