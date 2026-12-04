# Design Spec — 2027 Kinetic Spatial Sanctuary (`clinic-atlas`)

**Date:** 2026-12-04  
**Status:** Ready for Spec Review  
**Target Codebase:** `C:\Users\ayoub\.gemini\antigravity\scratch\clinic-atlas` (Next.js 16, React 19, Tailwind CSS v4)  
**Awwwards MCP Benchmarks:** *Floema* (Site of the Day, 7.65/10), *ERA Residence* (Site of the Day, 7.61/10), *Zeyra Glow* (Honorable Mention, 2026), *Odyssée* (Site of the Day, 7.38/10)

---

## 1. Objective & Design Philosophy

Replace the V2 editorial layout with a **2027-caliber, customer-centric private clinic flagship** ("Kinetic Spatial Sanctuary") across all 4 multi-tenant Moroccan clinics (`victoria`, `lamalem`, `florida`, `physio-bouskoura`), maintaining full **FR / العربية (`dir="rtl"`)** parity and instant **WhatsApp + Phone** patient conversion.

### Explicit Anti-Slop Rules
- **Eliminate 2024/2025 AI editorial clichés:** No warm cream (`#F6F4F2`) background, no italic serif accent headlines, no ALL-CAPS tracked monospace eyebrows above every heading, no `.01`–`.06` hairline-list tropes, no arrow suffixes (`→`) appended to every CTA label, and no identical SaaS card grids.
- **Customer-First Architecture:** Every section answers real patient questions in plain language (*"Can I be seen quickly if I'm in pain?"*, *"Will it hurt?"*, *"Do you take CNOPS / AMO / private mutuelle?"*, *"How do I reach the clinic?"*) before asking for commitment.

---

## 2. Visual System & Bilingual Typography

### Color Tokens
- **Daylight Canvas (`--bg-canvas`):** `#F7F8FA` (Porcelain Mist) and `#FFFFFF` (Pure Surface)
- **Subtle Mineral Tint (`--bg-subtle`):** `#EEF1F4`
- **Primary Ink (`--ink-primary`):** `#0B131E` (Deep Architectural Slate)
- **Secondary Ink (`--ink-secondary`):** `#4B5565`
- **Border Hairline (`--border-subtle`):** `#E1E6EC`
- **Precision Dark Band (`--bg-dark`):** `#071A18` (Mineral Obsidian-Teal) with `#F3F6F5` text and `#94B2AC` muted labels
- **Per-Clinic Mineral Accents (`--clinic-accent`):**
  - `victoria` / `florida`: `#0D9488` (Mineral Teal)
  - `lamalem`: `#0F766E` (Deep Lagoon Teal)
  - `physio-bouskoura`: `#059669` (Botanical Emerald)

### Typography (`src/app/layout.tsx` & `src/app/globals.css`)
- **Latin Display & UI (`fr`):** `Bricolage_Grotesque` (display headings, weights `500`, `600`, `700`, tight `-0.035em` tracking) paired with `Plus_Jakarta_Sans` (body/UI, weights `400`, `500`, `600`, line-height `1.6`).
- **Arabic Display & UI (`ar` / `dir="rtl"`):** `IBM_Plex_Sans_Arabic` (weights `400`, `500`, `600`, `700`) with balanced line-height (`1.7` body, `1.28` display) and `dir="ltr"` isolation on phone numbers and coordinates.

---

## 3. Smooth Scroll & Motion Runtime (`Lenis` + `GSAP ScrollTrigger`)

- **Dependencies:** Install `lenis` alongside existing `gsap` and `@gsap/react`.
- **Smooth Scroll Provider (`src/components/smooth-scroll-provider.tsx`):**
  - Initializes `Lenis` (`lerp: 0.085`, `smoothWheel: true`) only when `(prefers-reduced-motion: no-preference)` matches.
  - Bridges `lenis.on("scroll", ScrollTrigger.update)` and drives `lenis.raf(time * 1000)` via `gsap.ticker.add(...)` with `gsap.ticker.lagSmoothing(0)` so scroll-linked scrubs never jitter or drift.
  - Cleans up `lenis.destroy()` and ticker listeners on unmount.
  - Exposes a `scrollToTarget(selectorOrId)` helper so anchor links (`#parcours`, `#soins`, `#precision`, `#rdv`) and treatment CTAs glide smoothly under Lenis.
- **Motion Choreography (`gsap.matchMedia()`):**
  - Strictly compositor-safe properties (`transform`, `opacity`, `clip-path`).
  - Zero `ScrollTrigger` animations under `prefers-reduced-motion: reduce`.

---

## 4. Section Architecture & Customer-Centric Flows

### 1. Floating Pill Navigation (`src/components/floating-nav.tsx`)
- **Left:** Clinic monogram mark + clinic name + live neighborhood pill with subtle pulse dot (`Ouvert` / `مفتوح`).
- **Center (Desktop):** *Floema*-style linked floating pill cluster (`Soins`, `Parcours`, `Standards`, `Rendez-vous`) with smooth-scroll links.
- **Right:** `FR | العربية` segmented toggle + primary `"Prendre RDV"` / `"حجز موعد"` pill CTA.

### 2. Scroll-Scrubbed Spatial Hero (`src/components/spatial-hero.tsx`)
- **Above the fold:** Calm, oversized patient-centric headline (`Bricolage_Grotesque`, sentence case, zero italics), verified Google rating summary (when `clinic.rating !== null`), concise clinical promise (`clinic.taglineFr` / `taglineAr`), and two immediate actions: **WhatsApp RDV** and **Appeler** (`tel:` link).
- **Scrub-Zoom Cinema Portal:** Framed below/beside the statement sits our looping clinic reel (`dental-reel.mp4` / `physio-reel.mp4` with `poster` image for instant LCP and play/pause accessibility control). As the patient scrolls, `GSAP ScrollTrigger` (`scrub: true`) gently scales the portal from `0.94` to `1.0` and softens border-radius (`28px` → `16px`) for an unmistakable 2027 spatial depth effect.
- **Floating Live Concierge Dock (Desktop bottom-right):** Compact glass pill (`"Besoin d'un créneau aujourd'hui ? Réponse ~2 min"`) that scrolls smoothly to `#rdv` or can be dismissed cleanly.

### 3. Customer-Centric Intent Triage & Care Pathways (`src/components/care-triage.tsx`)
- **Problem solved:** Patients often don't know medical taxonomy ("Implantologie" vs "Parodontologie") — they know how they feel or what they want.
- **4 Patient Intent Filters** (adapted dynamically for `dental` vs `physio` in `src/config/clinics.ts` & `src/config/i18n.ts`):
  - **Dental:** *Tous les soins* / *Douleur & Urgence* / *Contrôle & Hygiène* / *Esthétique & Alignement*
  - **Physio:** *Tous les soins* / *Douleur aiguë & Dos* / *Sport & Récupération* / *Post-opératoire & Mobilité*
- Selecting an intent dynamically filters/highlights matching treatments, displays **patient-relevant metadata** (typical session duration, comfort/anesthesia protocol, CNOPS/AMO/Mutuelle eligibility), and lets the user click **"Choisir ce soin"** to pre-populate the WhatsApp booking builder and scroll smoothly to `#rdv`.

### 4. Sticky Reassurance + Scrolling Visual Stack (`src/components/patient-journey.tsx`)
- Inspired by *Floema*'s sticky-narrative layout:
  - **Sticky Left Column (`lg:sticky lg:top-28`):** Answers the top 3 anxieties of Moroccan private-clinic patients:
    1. *Confort & Sans Douleur* (gentle anesthesia / progressive manual therapy)
    2. *Transparence & Devis Clair* (treatment plan explained before any intervention)
    3. *Mutuelles & CNOPS / AMO* (standardized reimbursement dossiers provided)
  - **Scrolling Right Stack:** Showcases our bespoke generated local media (`/media/pillar-3d-scan.jpg`, `/media/pillar-sterilization.jpg`, `/media/pillar-lounge.jpg`, `/media/treatment-aligners.jpg` or `/media/treatment-physio-manual.jpg`) with subtle vertical parallax and clean captions.

### 5. Dark Precision Chapter (`src/components/precision-chapter.tsx`)
- Full-bleed `#071A18` high-contrast architectural band breaking up the white canvas rhythm:
  - Highlights the clinic's 3 technical & clinical standards (`t.standardsSection.pillarsDental` / `pillarsPhysio`) in crisp dark-surface cards with architectural hairline borders (`rgba(255,255,255,0.12)`), plus verified Google rating & patient trust metrics.

### 6. Frictionless Concierge Booking, Location & Mobile Bar (`src/components/concierge-booking.tsx`)
- 2-column layout:
  - **Left:** Interactive WhatsApp appointment builder (Patient Name, Care Pathway pre-synced from Care Triage, Preferred Day: *Aujourd'hui / Demain / Cette semaine*, Preferred Slot: *Matin / Après-midi*, live bilingual WhatsApp message preview, and direct `wa.me` launch).
  - **Right:** Clinic address, weekday + Saturday hours, `dir="ltr"` phone link, Google Maps directions link, and embedded map.
- **Footer:** Clean copyright + expandable/dismissible `Demo: <slug>` switcher pill for pitching all 4 clinics (`victoria`, `lamalem`, `florida`, `physio-bouskoura`).
- **Sticky Mobile Bottom Bar (`< md`):** Fixed 2-button bar (`Appeler` + `WhatsApp RDV`) with safe-area padding.

---

## 5. Multi-Tenancy & Verification Gates

1. **Multi-Tenancy Coverage:** All 4 slugs (`victoria`, `lamalem`, `florida`, `physio-bouskoura`) render unique doctor/clinic names, specialties, neighborhoods, phone numbers, accent colors, and category-specific (`dental` vs `physio`) videos, imagery, and triage pathways.
2. **Build & Static Gates:** `npx tsc --noEmit`, `npm run lint`, `npm run build` (`0` errors).
3. **Browser & Visual QA (Playwright / Chrome DevTools):**
   - Inspect `1440×900` Desktop and `390×844` Mobile across `victoria` and `physio-bouskoura`.
   - Verify **FR ↔ العربية (`dir="rtl"`)** layout mirroring, `Lenis` smooth scroll + `ScrollTrigger` scrub transitions, `<video>` playback + `poster` load, all local `/media/*.jpg` images (`naturalWidth > 0`), `0` horizontal overflow, and `0` console errors.
