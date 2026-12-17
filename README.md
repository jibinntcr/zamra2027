# Zamra International Convention & Exhibition Centre — Next.js + MongoDB

Modernized, international-grade Next.js App Router website for **Zamra International Convention & Exhibition Centre** in North Kalamassery, Kochi, Kerala—uniting **pillarless convention & exhibition halls, step-free dining, event decoration, and event management**.

## Tech Stack
- **Framework:** Next.js 15 (App Router, Server & Client Components, TypeScript, `next/image`, `next/font`)
- **Database:** MongoDB via Mongoose (`src/lib/mongodb.ts`, `src/models/Enquiry.ts`, `src/models/Hall.ts`, `src/models/GalleryItem.ts`) with automatic local preview persistence fallback (`.data/enquiries.json`) when `MONGODB_URI` is not yet set
- **Styling & Motion:** Tailwind CSS + Framer Motion (`<MotionConfig reducedMotion="user">`) + HTML5 golden bokeh celebration canvas

## Routes
- `/` — Flagship Celebrative Landing Page (Multi-scene live atmosphere hero + chandelier gold bokeh canvas, live MongoDB Date & Celebration Concierge dock, marquee, asymmetric 3-pillar bento, interactive Occasion Mood Transformer, 4-step Guest Journey, and interactive Guest-Count Space Configurator)
- `/venue` — The Venue (Main Convention Hall, Pillarless Exhibition Hall, Same-Level Banquet Dining Zone, The Mini Hall, interactive seating explorer, capacity table, Kalamassery parking & transit grid)
- `/events` — Events & Turnkey Management (3 Engagement Models: Venue Only, Venue + Event Management, Ask Zamra to Organise; warm celebration section + composed corporate/MICE section)
- `/rooms` — Event-Day Bridal Dressing & VIP Green Rooms (stage-side AC dressing rooms with lockers and backstage speaker green rooms; no hotel or guest rooms)
- `/gallery` — Occasion Gallery (Filterable authentic Zamra photography with accessible keyboard/touch Lightbox)
- `/contact` — Contact & Enquiries (Verified phone & WhatsApp concierge, Google Maps directions, Site Visit quick trigger, live date availability check, and MongoDB-backed enquiry form)

## API Endpoints
- `POST /api/enquiries` — Validates and saves venue, event management, room, and site-visit enquiries to MongoDB
- `GET /api/availability?date=YYYY-MM-DD&space=...` — Checks existing date demand in MongoDB
- `GET /api/halls` & `GET /api/gallery` — Seeds and queries MongoDB collections
- `GET /api/health` — Reports live MongoDB connection status

## Getting Started
1. Copy `.env.example` to `.env.local` and set your `MONGODB_URI`:
   ```bash
   cp .env.example .env.local
   ```
2. Run development or production server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

## SEO and deployment

- Production canonicals, the sitemap, social URLs and structured data use `NEXT_PUBLIC_SITE_URL`. It defaults to `https://zamra2027.vercel.app`. When switching domains, set it in Vercel before rebuilding and permanently redirect the old hostname.
- `/rooms` is the canonical route for event-day dressing and green rooms. Venue schema lists these facilities, the 3,500 seated and 5,250 floating capacity options, and the same-level banquet. Publish opening hours in the structured data once confirmed. `/brand` serves the existing standalone visual guide with its own metadata.
- The sitemap includes public pages and published articles. Update the relevant fixed-page date in `src/app/sitemap.ts` when a page changes substantially. Article dates come from the publishing backend.
- Next.js now serves responsive sizes for bundled photos. Original files to monitor include `royal-gold-stage.webp` (279 KiB), `chandelier-aisle-arch.webp` (285 KiB), `golden-lattice-chandeliers.webp` (336 KiB), `blossom-welcome-promenade.webp` (323 KiB), and `chandelier-gala-banquet.webp` (352 KiB). Compress future CMS uploads before publishing and provide alt text that describes the image. CMS URLs outside `/img/` keep their original delivery path.
- After deployment, check the production `/robots.txt` and `/sitemap.xml` and inspect the canonical and JSON-LD in raw HTML. In Google Search Console, submit `https://zamra2027.vercel.app/sitemap.xml` under Sitemaps and use URL Inspection for the home and venue pages. Check structured data with Google's Rich Results Test and measure mobile LCP in PageSpeed Insights.
