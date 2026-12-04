# North-X Interior Exterior (`@north_xinteriors`)

High-converting, luxury minimalist Next.js App Router website built from the **North-X Master Arch-Prompt** for homeowners searching for **Best Interior Designer in North Delhi** and **Best Exterior Designer in North Delhi**.

## Implemented Features
- **Hero Flashing Project Showcase:** 6 North Delhi projects across Model Town, Pitampura, Civil Lines, Ashok Vihar, Rohini, and Shalimar Bagh with H1 local SEO targeting.
- **Company Profile & Core Services Grid:** Turnkey With-Material Construction, Exterior Facade Design & Execution, and Bespoke Residential Interiors.
- **Interactive Turnkey Cost Estimator:** Instant ballpark range across 2BHK–Villa, Essential/Premium/Luxury tiers, and Interior/Exterior/Turnkey scopes with BOQ lead capture.
- **Material Standards Matrix:** Interactive brand comparison table (UltraTech/Tata Tiscon, Century/Greenply BWP, Hettich/Hafele/Blum, Havells/Schneider, Jaquar/Kohler, Jindal/Saint-Gobain).
- **Hyper-Local North Delhi Hubs:** Locality tabs, live site counts, testimonials, `@north_xinteriors` walkthrough links, and an interactive Before/After facade renovation slider.
- **2-Step Inquiry Form & AI Consultant Chatbot:** Validated 10-digit Indian mobile capture, pre-filled floating WhatsApp CTA, and mobile sticky Call / WhatsApp / Get Quote bar.
- **Google Sheets Sync & Private Admin Analytics:** `/api/submit-inquiry`, `/api/analytics/track`, `/api/chat`, and password-protected `/admin/analytics` (no public visitor badge).

## Local Setup
1. Install Node.js 20+ (LTS) if not already installed on this machine.
2. Copy `.env.example` to `.env.local` and configure optional keys (`GOOGLE_SHEETS_WEBHOOK_URL`, `GEMINI_API_KEY`, `ADMIN_ANALYTICS_KEY`).
3. Install dependencies and start the dev server:
   ```bash
   npm install
   npm run dev
   ```
4. Open `http://localhost:3000` (and `http://localhost:3000/admin/analytics` for private telemetry).
