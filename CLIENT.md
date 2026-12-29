# CLIENT.md — Ekdant Dental Clinic (Pre-Sale Static Demo)

## Business
- **Name:** Ekdant Dental Clinic (Storefront signboard: *Ekdant Dental & Implant Clinic* / *एकदंत दातों का अस्पताल*)
- **Address:** SKIT College Rd, Shiv Officers Colony, Shiksha Vihar, Jagatpura, Jaipur 302017

## Verified Facts (SEEN — Google Maps & Uploaded Storefront Photos)
- **Google Rating:** 4.9★ (455+ Google Reviews)
- **Timings:** Mon–Sun, 9:00 AM – 2:00 PM & 5:00 PM – 9:00 PM
- **Current Web Presence:** No website currently linked on Google Maps
- **Signboard Phone (SEEN on storefront — NOT wired in demo):** `8003232107` (demo uses placeholder `DEMO_PHONE` / `DEMO_WHATSAPP`)
- **Practitioners Listed on Storefront Door (SEEN):**
  - Dr. Susheel Tanwar — BDS (Dental Surgeon)
  - Dr. Deepak Singh — MDS (Oral Radiologist and Implantologist)
  - *(Photos, full bios, and consultation timings marked `Pending Clinic Approval`)*
- **Services Listed on Storefront Door (SEEN):** Root Canal Treatment, Scaling & Polishing, Surgical Extraction, Crown & Bridge, Veneers, Orthodontic Treatment, Teeth Whitening, Smile Designing, Dental Implants

## Brand Palette (Extracted from Uploaded Signboard Photos)
- **Background:** `#FFFFFF`
- **Surface:** `#F4F7FB` (soft cool tint)
- **Primary Brand Blue:** `#1B4F91` (Ekdant signboard cobalt blue)
- **Deep Navy:** `#0F2952` (illuminated night signboard navy)
- **Accent Cyan:** `#0EA5C6` (logo tooth swoosh accent, used sparingly)
- **Headings:** `#0F172A`
- **Body:** `#475569`
- **WhatsApp CTA:** `#15803D` (high-contrast accessible green)

## Phase
- **Stage:** Pre-sale static demo (unpaid, throwaway—production will be built separately if won).
- **Priority:** Speed, visual polish, and zero bugs on mobile (375px / 390px) and desktop (1280px).

## Demo Scope (MUST)
- Sticky Top Navbar with **Home**, **Services** dropdown (8 services), **Meet Our Team**, **Results & Reviews**, and **Book Appointment** button
- Persistent scroll-along Booking + Call controls (fixed bottom bar on mobile, floating card on desktop)
- Minimalist Homepage with notice strip, hero + 4.9★ Google badge + WhatsApp/Call CTAs, 8-service grid, clinic standards, Google Reviews preview, Location & Timings, and `#book` booking form
- 8 dedicated static service pages (`/services/[slug]`) with step-by-step procedure, `9:16` `PortraitVideoSlot`, `FaqAccordion`, related services, breadcrumbs, and pre-selected booking form
- `/team` page with verified storefront practitioner names/degrees and `Pending Clinic Approval` placeholders for photos & bios
- `/results` page with Google Reviews summary and `Pending Clinic Approval` placeholders for real patient review quotes & before/after gallery
- `wa.me` pre-filled WhatsApp booking form pointing to `DEMO_WHATSAPP = "91XXXXXXXXXX"` and `DEMO_PHONE = "+91XXXXXXXXXX"`, with **"Copy Booking Message"** + **"Call Clinic"** fallback

## Out of Scope (CUT)
- Custom backend or admin panel
- Paid WhatsApp API
- Home address field or medical condition/history fields in booking form
- Guessed prices, fake patient testimonials, fake before/after photos, or invented doctor details
