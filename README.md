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
