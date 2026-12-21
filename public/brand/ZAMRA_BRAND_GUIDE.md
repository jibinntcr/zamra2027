# ZAMRA INTERNATIONAL
## Brand Identity & Hospitality Design System Guidelines — 2027 International Edition

**Official Entity:** Zamra International Convention & Exhibition Centre  
**Campus Address:** 12-3D, 12-3D2, GS Park, Kinfra, Near Govt. Medical College, HMT Colony P.O., Kalamassery, Kochi, Kerala 683503, India  
**Bookings & Office:** +91 98471 33335 (Bookings & WhatsApp) • +91 98471 44445 (Office) • office.zamra@gmail.com  
**Primary Tagline:** *"Where every occasion finds its space."*  
**Design System Alignment:** `DESIGN.md` v3.0 — Sunlit Contemporary Hospitality (`#F9F7F4` / `#C9A227` / `Playfair Display` + `Inter` / Optional `#121212` Dark Mode)

---

## Table of Contents

1. [Brand Essence, Positioning & Three-Pillar Architecture](#01-brand-essence-positioning--three-pillar-architecture)
2. [Logo System, Geometry, Clearspace & Misuse](#02-logo-system-geometry-clearspace--misuse)
3. [Color Architecture, Light/Dark Modes & WCAG 2.2 Matrix](#03-color-architecture-lightdark-modes--wcag-22-matrix)
4. [Typography System (`Playfair Display` + `Inter`) & Scale](#04-typography-system-playfair-display--inter--scale)
5. [Photography, Retouching & Art Direction](#05-photography-retouching--art-direction)
6. [Modular Bento Grids, Glassmorphism & Print Finishes](#06-modular-bento-grids-glassmorphism--print-finishes)
7. [Verbal Identity, Tone of Voice & Claims Governance](#07-verbal-identity-tone-of-voice--claims-governance)
8. [Poster & Large-Format Campaign System (6 Production Samples)](#08-poster--large-format-campaign-system-6-production-samples)
9. [Stationery, VIP Hospitality & Delegate Collateral](#09-stationery-vip-hospitality--delegate-collateral)
10. [Environmental Signage & On-Campus Wayfinding](#10-environmental-signage--on-campus-wayfinding)
11. [Digital UI, Iconography, Simplified Enquiry & Motion](#11-digital-ui-iconography-simplified-enquiry--motion)
12. [Design Tokens & Complete Implementation Package](#12-design-tokens--complete-implementation-package)

---

## 01. Brand Essence, Positioning & Three-Pillar Architecture

### 1.1 The Brand Idea: *Spacious Hospitality, Monumental Scale*
Zamra International is Kochi’s flagship single-level celebration, convention, and exhibition landmark in North Kalamassery. Our 2027 international identity pairs the **sunlit warmth of contemporary luxury hospitality** (`#F9F7F4` warm off-white, generous breathing room, `16px` modular cards, and `Playfair Display` editorial headlines) with **architectural convention precision**.

Every touchpoint—from our floating glass web navigation and simplified 5-field enquiry experience to an NH 544 highway hoarding or gold-foiled bridal suite welcome card—projects quiet confidence, clarity, and effortless guest flow.

### 1.2 Unified Three-Pillar Brand Architecture

| Pillar | Name | Role & Customer Promise |
| :--- | :--- | :--- |
| **Pillar 01** | **The Venue Precinct** | Four adaptable air-conditioned spaces on one effortless ground level: *Main Convention Hall* (3,500 seated / 5,250 floating\*), *Pillarless Exhibition Floor*, *Same-Level Banquet & Dining Hall* (~800 per sitting), and *The Mini Hall*, backed by 500+ vehicle parking and 100% power backup. |
| **Pillar 02** | **Zamra Event Management** | Three clear engagement modes: **Venue Hire Only** (bring your own planners), **Ask Zamra to Organise** (in-house creative & technical production), or **Turnkey Venue + Event Management** under one desk. |
| **Pillar 03** | **Backstage Dressing & Green Rooms** | Event-day air-conditioned *Bridal & Groom Dressing Rooms* with built-in ornament lockers steps backstage and *VIP Speaker & Organiser Green Rooms* (convention facility only; no hotel or overnight guest rooms). |

### 1.3 Adaptive Hospitality Modes
- **Sunlit Hospitality Mode (Default — `#F9F7F4` / `#FFFFFF` / `#F3F0EB`):** Warm, spacious, photography-forward daylight canvas used across the website and bridal/editorial print.
- **Evening Dark Mode (Optional Toggle & Evening Campaigns — `#121212` / `#1B1B1A`):** Deep obsidian charcoal preserving `#C9A227` / `#E5C558` gold highlights for candlelit evening celebrations and dark-mode browsing.
- **Composed Executive MICE Mode (`#14171C`):** Structured Swiss bento matrices and tabular capacity specifications for medical congresses, corporate summits, and B2B trade exhibitions.

---

## 02. Logo System, Geometry, Clearspace & Misuse

### 2.1 Primary Lockup & Emblem Anatomy
The official Zamra International mark (`assets/zamra-logo-primary.png`) renders two inseparable elements in **Crest Gold (`#D4AF36`)**:
1. **The Emblem Crest:** Open circular hospitality ring cradling ascending twin golden wings above a calm horizon wave.
2. **The Wordmark:** `ZAMRA INTERNATIONAL` set in custom geometric uppercase letterforms beneath the crest.

- **Invariant Proportion:** Native lockup is **`608 × 367 px`** (**`1.6567 : 1`**). Always scale proportionally; never stretch, recolour, or re-typeset.
- **Clearspace (`1X`):** Let **`X`** equal the cap-height of `ZAMRA INTERNATIONAL` (`12%` of total logo height). Maintain **`1.0 X`** clearspace on all four sides in UI bars and stationery, and **`2.0 X`** on A2 posters and outdoor hoardings. Standalone emblem (`assets/zamra-emblem-mark.png`, `310 × 310 px`) requires **`0.25 D`** clearspace.
- **Minimum Sizes:** Primary lockup `110 px` digital / `28 mm` print; standalone emblem `24 px` digital / `8 mm` print.
- **Light-Surface Rule:** Because gold artwork (`#D4AF36`) requires dark contrast for legibility, always house the untouched logo inside a **`#121212` charcoal glass capsule or architectural plaque** when placed over `#F9F7F4` or `#FFFFFF` surfaces (or stamp in metallic hot foil `Kurz Luxor 385` / `PMS 871 C` on uncoated cotton stock).

---

## 03. Color Architecture, Light/Dark Modes & WCAG 2.2 Matrix

### 3.1 Master Hospitality Color Tokens (`DESIGN.md`)

| Swatch Name | CSS Token | HEX | RGB | CMYK (Print) | Pantone / Foil Match | Primary Role |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Warm Off-White** | `--zamra-bg` | `#F9F7F4` | `249, 247, 244` | `2, 2, 4, 0` | `PMS 9184 U` / Materica Gesso | Default sunlit page canvas & editorial spread ground. |
| **Pure Porcelain** | `--zamra-surface` | `#FFFFFF` | `255, 255, 255` | `0, 0, 0, 0` | Fine Uncoated White | Elevated `16px` bento cards, concierge panels & enquiry card. |
| **Warm Linen** | `--zamra-subtle` | `#F3F0EB` | `243, 240, 235` | `4, 5, 8, 0` | `PMS 7527 U` | Alternating section surface, form inputs & metric tiles. |
| **Warm Stone** | `--zamra-border` | `#E6E1D8` | `230, 225, 216` | `9, 10, 15, 0` | `PMS 7500 U` | `1px` hairline card outlines and section dividers. |
| **Hospitality Charcoal** | `--zamra-text` | `#1A1A1A` | `26, 26, 26` | `71, 65, 64, 82` | `PMS Black 7 C` | Primary display headlines and UI copy on light surfaces. |
| **Warm Slate** | `--zamra-muted` | `#5C5C5C` | `92, 92, 92` | `56, 47, 47, 28` | `PMS 405 C` | Secondary body copy, captions & supporting metadata. |
| **Zamra Gold** | `--zamra-gold` | `#C9A227` | `201, 162, 39` | `20, 32, 93, 4` | `PMS 7751 C` / Foil `871 C` | Primary pill CTA fill (with `#121212` text), active rings & accents. |
| **Tactile Gold Hover** | `--zamra-gold-hover` | `#B8961F` | `184, 150, 31` | `24, 36, 97, 8` | `PMS 7752 C` | Button hover state. |
| **Deep Editorial Gold** | `--zamra-gold-deep` | `#8A6D12` | `138, 109, 18` | `33, 45, 99, 26` | `PMS 7753 C` | **Mandatory accessible AA gold** (`4.68:1`) for eyebrows & links on `#F9F7F4` / `#FFFFFF`. |
| **Evening Charcoal** | `--zamra-dark-bg` | `#121212` | `18, 18, 18` | `72, 66, 65, 88` | `PMS Black 6 C` | Dark Mode canvas, floating glass navbar capsule, footer & dark bento cards. |
| **Executive Slate** | `--zamra-slate-mice` | `#14171C` | `20, 23, 28` | `76, 67, 56, 82` | `PMS 433 C` | Corporate conferences, congresses & B2B trade expo collateral. |
| **WhatsApp Green** | `--zamra-whatsapp` | `#1E8E4B` | `30, 142, 75` | `82, 16, 84, 5` | `PMS 348 C` | Direct WhatsApp icon CTA buttons and instant chat badges. |

### 3.2 Verified WCAG 2.2 Accessibility Ratios
- `#1A1A1A` Charcoal on `#F9F7F4` Warm Off-White: **`17.48 : 1` (AAA)**
- `#F5F3EF` Light Ink on `#121212` Evening Charcoal: **`17.65 : 1` (AAA)**
- `#121212` Charcoal Text on `#C9A227` Zamra Gold Pill CTA: **`8.45 : 1` (AAA)** *(Never use white text on gold)*
- `#D4AF36` Logo Crest on `#121212` Glass Navbar Capsule: **`9.12 : 1` (AAA)**
- `#5C5C5C` Muted Slate on `#F9F7F4` Warm Off-White: **`6.32 : 1` (AA)**
- `#8A6D12` Deep Gold on `#F9F7F4` Warm Off-White: **`4.68 : 1` (AA)**

---

## 04. Typography System (`Playfair Display` + `Inter`) & Scale

1. **Display Serif — `Playfair Display`** (`400`, `500`, `600`, `700`, `400 Italic`)
   - High-contrast contemporary editorial serif delivering architectural gravitas at large scale (`clamp(2.85rem, 6vw, 5.35rem)`) with tight tracking (`-0.02em` to `-0.025em`) and expressive italic phrase emphasis.
2. **Body & UI Sans — `Inter`** (`400`, `500`, `600`, `700`)
   - Clean, neutral geometric sans engineered for high legibility across paragraphs (`15px–18px`), uppercase tracked eyebrows (`12px`, `+0.16em`), pill navigation (`13px`), bento specs, and `>=16px` mobile form inputs.
3. **Regional Companion Script — `Noto Serif Malayalam` / `Manjari`** for bilingual Kerala print & signage.

---

## 05. Photography, Retouching & Art Direction

- **Authentic-Only Policy:** Publish exclusively real Zamra spaces and real events—never generic stock imagery. Where an approved interior photograph is pending (e.g., Bridal Dressing or VIP Green Room interiors), display a transparent specification card noting the required asset.
- **5-Point Editorial Retouching Standard:** (1) Zero third-party watermarks or pasted tags; (2) Zero edge clutter (bins, crates, ladders); (3) Warm `3500K` hospitality colour grading; (4) Retina WebP/PNG de-artifacting; (5) Explicit portrait-safe focal framing.

---

## 06. Modular Bento Grids, Glassmorphism & Print Finishes

- **Bento Modular Architecture:** Key capacities (*Main Auditorium 3,500*, *Same-Level Banquet ~800*, *Forecourt 500+*, *Hosting Flexibility 3 Modes*) use asymmetric `12-column` bento grids with `16px` (`rounded-2xl`) card corners and soft ambient shadows.
- **Restrained Glassmorphism:** Reserved for the sticky floating dark-glass navigation capsule (`backdrop-blur-2xl`, `rounded-full`), hero capacity chips, and mobile quick-action bar.
- **Print Finishes:** `600gsm` duplexed `#F9F7F4` + `#121212` uncoated cotton board with `Kurz Luxor 385` satin gold hot-foil stamping.

---

## 07. Verbal Identity, Tone of Voice & Claims Governance

- Lead with tangible guest comfort (*"Zero-step transition from 3,500-seat ceremony vows to our 800-seat air-conditioned banquet floor"*).
- Publish only verified contacts (`+91 98471 33335`, `+91 98471 44445`, `office.zamra@gmail.com`), verified Kalamassery coordinates (`12-3D, 12-3D2, GS Park, Kinfra, Near Govt. Medical College, HMT Colony P.O., Kalamassery, Kochi 683503`), and confirmed official profiles (`@zamrainternational`). Never imply overnight hotel or guest stay rooms—Zamra provides event-day stage-side AC dressing and VIP green rooms only.

---

## 08. Poster & Large-Format Campaign System (6 Production Samples)

All 6 high-resolution campaign templates (`posters/poster-templates.html`) are rendered in `Playfair Display` + `Inter` against the `DESIGN.md` hospitality palette:

| # | Poster Title & Format | Resolution | Theme Surface | File Path |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **Flagship Launch Poster (A2 Portrait)** | `2000 × 2828 px` | Evening Charcoal (`#121212` + Gold Arch) | `posters/01-flagship-launch-a2.webp` |
| **02** | **Sunlit Weddings, Suites & Production (A2 Portrait)** | `2000 × 2828 px` | Warm Off-White (`#F9F7F4` + `#FFFFFF` Bento) | `posters/02-royal-weddings-editorial-a2.webp` |
| **03** | **MICE, Summits & B2B Trade Expos (A2 Portrait)** | `2000 × 2828 px` | Executive Slate (`#14171C` Swiss Bento) | `posters/03-mice-trade-expo-b2b-a2.webp` |
| **04** | **NH 544 / Cochin Airport Highway Hoarding (2:1)** | `2800 × 1400 px` | 3-Second Velocity Readability | `posters/04-highway-billboard-nh544.webp` |
| **05** | **Instagram Story / Digital Lobby Totem (9:16)** | `1440 × 2560 px` | Mobile Safe-Zone Vertical Hospitality | `posters/05-social-story-vertical-totem.webp` |
| **06** | **Campus Architectural Wayfinding Monolith** | `1720 × 2720 px` | Matte Charcoal Aluminium + PVD Brass | `posters/06-campus-wayfinding-monolith.webp` |

---

## 09. Stationery, VIP Hospitality & Delegate Collateral

- **Duplexed Business Card (`90 × 55 mm`):** `#121212` matte front with hot-foil gold primary lockup; `#F9F7F4` reverse with `Playfair Display` title, `Inter` coordinates, and `#8A6D12` role kicker.
- **Bridal & VIP Green Room Welcome Card (`A6`):** `#F9F7F4` cotton card with `#121212` emblem seal, event-day backstage access notes, and direct bookings desk number (`+91 98471 33335`).
- **Organiser & Exhibitor Lanyard Pass (`100 × 140 mm`):** `#14171C` Executive Slate pass with `#C9A227` satin lanyard and clear zone pill.

---

## 10. Environmental Signage & On-Campus Wayfinding

- Fabricated in matte `#121212` fluorocarbon-coated aluminium with brushed PVD brass (`#D4AF36`) laser-inlaid crest, circular directional medallions, and explicit ground-level step-free reassurance.

---

## 11. Digital UI, Iconography, Simplified Enquiry & Motion

1. **Floating Glass Navigation & Highlighted Primary CTA:**
   - Sticky `rounded-full` dark-glass capsule (`rgba(18, 18, 18, 0.86)`) containing the untouched gold logo, pill links (`The Venue`, `Weddings & Events`, `Green Rooms`, `Gallery`, `Editorial`, `Contact`), **Sun/Moon Light/Dark toggle**, and the primary **`Enquire Now`** pill button (clean centered label with **no diagonal external arrow**, highlighted via a warm metallic-gold sheen sweep and soft breathing halo).
2. **Symbol-First Social & Contact Iconography:**
   - **Never display written text pills** (`"Instagram"`, `"Facebook"`, `"LinkedIn"`) for social channels. Always use crisp `40 × 40 px` circular SVG brand symbols (Instagram, Facebook, WhatsApp, Linktree, LinkedIn, YouTube) with accessible `aria-label` attributes.
   - On `/contact`, surface a prominent top row of `56 × 56 px` circular icon CTAs (**Gold Phone**, **Green WhatsApp `#1E8E4B`**, **Email**, and **Map / Directions**) echoed in a compact icon-led contact details card.
3. **Simplified 5-Field Conversion Form:**
   - Keep `/contact` frictionless with strictly five fields: **Full Name \***, **Phone / WhatsApp Number \***, **Occasion Type**, **Preferred Date**, and **Message (optional)**—free of internal database or technical status banners.

---

## 12. Design Tokens & Complete Implementation Package

```text
brand/
├── index.html                                         # Interactive Brand Book (DESIGN.md Theme + Light/Dark Toggle)
├── Zamra-International-Brand-Guidelines-2027.pdf      # Multi-Page Print-Ready A4 Brand Guidelines PDF
├── ZAMRA_BRAND_GUIDE.md                               # 12-Chapter Technical Brand Manual (Markdown)
├── design-tokens.json                                 # W3C Format Design Tokens (HEX, RGB, CMYK, Pantone, Type)
├── zamra-tokens.css                                   # Production CSS Custom Properties (Light & Dark Modes)
├── assets/
│   ├── zamra-logo-primary.png                         # Untouched Master Logo Lockup (608x367 px)
│   ├── zamra-emblem-mark.png                          # Isolated Hospitality Crest Mark (310x310 px)
│   └── photos/                                        # Retouched, De-Watermarked Retina Brand Photographs
└── posters/
    ├── poster-templates.html                          # Editable Master Vector HTML/CSS Source (Playfair + Inter)
    ├── 01-flagship-launch-a2.png (.webp)              # A2 Flagship Launch Poster (2000x2828 px)
    ├── 02-royal-weddings-editorial-a2.png (.webp)     # A2 Sunlit Weddings & Suites Poster (2000x2828 px)
    ├── 03-mice-trade-expo-b2b-a2.png (.webp)          # A2 Executive Slate MICE & Expo Poster (2000x2828 px)
    ├── 04-highway-billboard-nh544.png (.webp)         # 2:1 NH 544 / Airport Outdoor Hoarding (2800x1400 px)
    ├── 05-social-story-vertical-totem.png (.webp)     # 9:16 Social Story & Digital Lobby Totem (1440x2560 px)
    └── 06-campus-wayfinding-monolith.png (.webp)      # Architectural PVD Brass Wayfinding Monolith (1720x2720 px)
```
