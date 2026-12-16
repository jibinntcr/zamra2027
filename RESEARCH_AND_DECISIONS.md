# Zamra International Website Redesign — Research, Verification & Design Decisions

## 1. Sources Checked

| Source | URL / Location | Status & Findings |
| :--- | :--- | :--- |
| **Supplied Project & Assets** | Local repository (`/index.html`, `/facilities.html`, `/gallery.html`, `/contact.html`, `/img/*`) | Inspected all HTML/CSS/JS and visually audited every image. Extracted primary brand gold **`#D4AF36`** (`rgb(212, 175, 54)`) directly from `img/logo.png`. Identified 20+ authentic Zamra photos (night exterior arrival, main convention stage with dual LED screens, gold-and-ivory round-table banquet setup, wooden pergola buffet station, full-capacity convention assembly, inauguration ribbon cutting, and multi-stall B2B apparel trade exhibition). Identified and excluded non-Zamra template/stock images (`facility2.jpg` US "NORWOOD" trade show, `facility5.jpg` US strip-mall 3D render, and leftover barbershop template assets). Fixed false "Kozhikode" location copy in draft HTML. |
| **Existing Website** | `https://www.zamrainternational.com/` & `https://zamrainternational.co.in/` | `zamrainternational.com` currently fails DNS resolution; `zamrainternational.co.in` resolves to a default domain lander page. Flagged for client domain/DNS cutover confirmation. |
| **Official Linktree** | `https://linktr.ee/zamrainternational` | **Verified live.** Bio: *"We offer professionally managed venues to assist you to organize your events"*. Lists four official destinations only: Website, Facebook, Instagram, and Google Maps ("Visit Us"). |
| **Facebook & Instagram** | `facebook.com/zamrainternational` & `instagram.com/zamrainternational/` | Confirmed active social handles (`@zamrainternational`) and geo-tagged event coverage in North Kalamassery. Shows multi-faith grand Kerala weddings & evening receptions, stage florals, sadhya/buffet banquets, textile & lifestyle trade expos, medical/academic conferences, and community conventions. Used for research only; no unapproved social media photos were copied to the site. |
| **Other Social Profiles (YouTube / LinkedIn)** | Public web search | No verified official YouTube channel or LinkedIn company page found (only third-party attendee/videographer uploads on YouTube). Excluded per ownership-confirmation rule. |
| **Google Maps & Local Listings** | `https://goo.gl/maps/3vGiw3vRcnv2FtWg8` (`10.0587644, 76.3594262`) | Verified address: **Plot No. F, GS Business Park, Near Government Medical College, HMT Colony P.O., North Kalamassery, Kochi, Kerala 683503**. Proximity landmarks verified: Govt. Medical College Ernakulam, NUALS, CUSAT, NH 544 corridor, and Kalamassery Metro Station. |
| **Competitor 1: Adlux** | `https://adlux.co.in/` & indexed venue specs | Presents individual named halls with clear sq. ft. and seating capacities, emphasises large-scale dining & parking infrastructure, and dedicates a clear section to on-site air-conditioned deluxe rooms for wedding families and outstation delegates. |
| **Competitor 2: CIAL Trade Fair & Exhibition Centre** | `https://www.cialtradecentre.com/` | Highlights pillarless air-conditioned exhibition floor area (29,000 sq. ft.), breakout meeting halls, parking count, and airport/highway logistics in concise B2B language. |
| **Competitor 3: Lulu Bolgatty (LBICC / Grand Hyatt)** | `https://www.hyatt.com/.../meetings/lbicc` & indexed MICE specs | Balances warm hospitality storytelling for weddings with composed MICE specifications for conventions, highlights dedicated event planning specialists alongside venue hire, and integrates guest accommodation and VIP lounges. |

---

## 2. Key Design & Product Decisions Informed by Research

1. **Unified Three-Pillar Proposition (Venue + Rooms + Event Management):**
   - Linktree's positioning (*"professionally managed venues to assist you to organize your events"*) and LBICC's specialist model informed a clear 3-option enquiry model on the **Events** and **Contact** pages: customers can book **Venue Hire Only**, engage **Zamra Event Management**, or request **Both Venue & Complete Event Production**.
2. **Warm Celebration Palette + Composed Corporate Contrast:**
   - Extracted **`#D4AF36`** directly from `img/logo.png` as the brand gold accent, paired with warm ivory (`#FAF6EE` / `#F3ECE0`) and deep warm obsidian-charcoal (`#141311` / `#1E1C18`) inspired by Zamra's warm amber architectural night facade (`carousel-1.jpg`) and walnut-and-gold hall interiors (`gallery/01.jpg`, `gallery/02.jpg`).
   - Weddings, receptions, and private celebrations carry warm ivory-and-gold editorial warmth; conferences and exhibitions shift into a composed, structured architectural presentation.
3. **Authentic Photography Only + Explicit Asset Flags:**
   - Removed stock/non-Zamra images (`facility2.jpg`, `facility5.jpg`) and corrected inaccurate captions from the old gallery.
   - Added explicit, high-craft **"Approved Photo Needed"** flags in the preview wherever an approved asset is missing from the project (specifically Rooms/Bridal Suites interior photos, Mini Hall wide interior photo, and recent bespoke wedding stage decor photos).
4. **Dedicated Rooms Experience & Separate Room Enquiry:**
   - Following Adlux and LBICC benchmarks, gave **Rooms** its own dedicated page (`rooms.html`) covering on-site Bridal & Groom Suites, VIP/Organiser Rooms, and Event Guest Accommodation support, complete with a direct Room Enquiry path.
5. **Centralised Config & Honest Enquiry Confirmation Flow:**
   - Created `js/site-config.js` so phone numbers, WhatsApp, email, address, social URLs, form webhook endpoint, and gallery metadata can be updated in one place.
   - Replaced the broken `mailto:` form POST with a validated enquiry workflow capturing service requested, occasion, event date, expected guest count, name, and contact details—showing confirmation only after valid submission and clearly displaying the preview endpoint configuration status until Zamra connects its live webhook/inbox handler.

---

## 3. Client Confirmation & Pre-Launch Asset Checklist

### Facts to Confirm Before Publishing Final Numbers
- **Exact Hall Dimensions & Capacities:** Public listings report ~26,000 sq. ft. total convention space, Main Hall capacity up to **3,500 seated / 5,250 floating**, Dining Hall **~800 guests per sitting**, and Parking for **~500 cars & 250 two-wheelers**. Client to confirm exact per-hall sq. ft., ceiling clearance, power load (kVA) for exhibition booths, and exact **Mini Hall** seating capacity.
- **Rooms Inventory & Booking Policy:** Public listings confirm on-site AC/non-AC bridal & guest rooms with dressing and locker facilities. Client to confirm exact number of overnight guest rooms/suites, room categories, check-in/check-out terms, and whether rooms can be booked standalone or exclusively alongside events.
- **Secondary Phone Number:** `+91 98471 44445` is verified across public directories and WhatsApp. Confirm whether `+91 98471 33335` (from previous project footer) remains active.
- **Primary Domain & DNS:** Confirm whether `zamrainternational.com` or `zamrainternational.co.in` will be the canonical production domain (both currently offline/parked) and update canonical/OG URLs accordingly.
- **Enquiry Form Destination:** Configure `enquiryEndpoint` in `js/site-config.js` (e.g., Formspree, Web3Forms, or company CRM/SMTP endpoint routing to `info@zamrainternational.com`).

### Approved Photography Needed Before Launch
1. **Rooms & Suites (3–4 photos):** Interior shots of the Bridal Suite, VIP/Organiser Green Room, and Guest Accommodation beds/ensuite.
2. **Mini Hall (1–2 photos):** Wide interior view set up for an intimate celebration or corporate seminar.
3. **Recent Weddings & Celebrations (4–6 photos):** Client-approved high-resolution photos from recent wedding receptions, mandap/nikah/engagement stage setups featured on `@zamrainternational`.
4. **Daytime Exterior & Parking (1–2 photos):** Wide daytime architectural exterior and full parking forecourt view.
