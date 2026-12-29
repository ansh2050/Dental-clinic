# AGENTS.md — Development & Guardrail Rules

## Tech Stack
- **Framework:** Next.js (App Router)
- **Static Export:** `output: 'export'` (for Cloudflare Pages static hosting) with `images: { unoptimized: true }` and `trailingSlash: true`
- **Language:** TypeScript
- **Styling:** Tailwind CSS + `lucide-react` icons
- **Motion:** Smooth subtle CSS transitions only—no heavy animation libraries.

## Brand & Design Rules
- Use the restrained minimalist palette extracted from the uploaded Ekdant Dental & Implant Clinic signboard photos (`#FFFFFF` bg, `#F4F7FB` surface, `#1B4F91` primary cobalt, `#0F2952` deep navy, `#0EA5C6` cyan accent, `#0F172A` headings, `#475569` body, `#15803D` WhatsApp CTA).
- Build **mobile-first (375px & 390px)** first, then adapt cleanly for **desktop (1280px)**.
- Zero horizontal scroll (`scrollWidth <= clientWidth`) on every route.
- Minimum `44px` tap target height for all interactive controls on mobile.
- Persistent bottom mobile bar must never cover footer links or the booking form submit button (`pb-24` / `pb-28` safe spacing).

## Truth, Ethics & Privacy Rules
- Clinic name is **Ekdant Dental Clinic** (NOT Eknath/Ekdantam).
- Verified facts ONLY: SKIT College Rd, Shiv Officers Colony, Shiksha Vihar, Jagatpura, Jaipur 302017 | **4.9★ (455+ Google Reviews)** | **Mon–Sun, 9:00 AM – 2:00 PM & 5:00 PM – 9:00 PM**.
- Only list doctor names & degrees verified from the clinic's own uploaded storefront photo (Dr. Susheel Tanwar, BDS; Dr. Deepak Singh, MDS). Mark missing photos, bios, review quotes, and before/after cases clearly as **`Pending Clinic Approval`**.
- **NEVER** invent doctor names, degrees, clinic prices, fake reviews, fake before/after photos, or unverified medical claims.
- The booking form collects **ONLY**:
  1. Full Name
  2. Phone Number
  3. Service Needed
  4. Preferred Day/Time Slot
  5. Short consent checkbox
  *(Never ask for home address or medical condition/history.)*

## Demo Wiring, Safety & Fallbacks
- Point `wa.me` and `tel:` to a single config constant in `src/data/clinic.ts` (`DEMO_WHATSAPP = "91XXXXXXXXXX"`, `DEMO_PHONE = "+91XXXXXXXXXX"`).
- No secrets or API keys anywhere in the repo.
- Always include a fallback (**"Copy Booking Message"** + **"Call Clinic"**) if WhatsApp (`wa.me`) does not open.
- Git commit after every passing milestone and output the mandatory **MILESTONE REPORT**.
