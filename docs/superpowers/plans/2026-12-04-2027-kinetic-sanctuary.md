# 2027 Kinetic Spatial Sanctuary Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the clinic demo platform (`clinic-atlas`) into a 2027-caliber, customer-centric **Kinetic Spatial Sanctuary** with `Lenis` + `GSAP ScrollTrigger` smooth scrolling, intent-based care triage, sticky patient reassurance storytelling, a dark precision chapter, and full FR / العربية (RTL) parity across all 4 Moroccan clinics.

**Architecture:** Install `lenis` and introduce a dedicated `SmoothScrollProvider` bridging Lenis RAF ticks into `GSAP.ticker` and `ScrollTrigger.update()`. Refactor the V2 visual system (`Bricolage_Grotesque` + `Plus_Jakarta_Sans` + `IBM_Plex_Sans_Arabic`, `#F7F8FA` daylight canvas + `#071A18` dark precision chapter) and decompose the page into 6 focused client components wired through a single coordinated `ClinicLanding` state (`locale`, `selectedIntent`, `selectedTreatmentId`).

**Tech Stack:** Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, `lenis`, `gsap`, `@gsap/react`, `lucide-react`, Playwright / Chrome DevTools for visual QA.

**Spec:** [2026-12-04-2027-kinetic-sanctuary-design.md](file:///C:/Users/ayoub/.gemini/antigravity/scratch/clinic-atlas/docs/superpowers/specs/2026-12-04-2027-kinetic-sanctuary-design.md)

## Global Constraints
- Strictly eliminate 2024/2025 AI editorial clichés: zero `#F6F4F2` cream canvas, zero italic serif display headings, zero ALL-CAPS tracked monospace eyebrows, zero `.01`–`.06` hairline rows, zero `→` appended to button labels.
- Preserve `?client=<slug>` multi-tenancy across `victoria`, `lamalem`, `florida`, and `physio-bouskoura` with dynamic accent colors and category-specific (`dental` vs `physio`) copy, media, and triage intents.
- Maintain full bilingual parity (`fr` / `ar`) with dynamic `document.documentElement.lang` and `dir="rtl"` / `"ltr"`, isolating `tel:` numbers and coordinates with `dir="ltr"`.
- Gate all `Lenis` smooth scrolling and `GSAP ScrollTrigger` animations inside `(prefers-reduced-motion: no-preference)`.
- Use only local generated media under `/media/` (`dental-hero.jpg`, `physio-hero.jpg`, `dental-reel.mp4`, `physio-reel.mp4`, `pillar-3d-scan.jpg`, `pillar-sterilization.jpg`, `pillar-lounge.jpg`, `treatment-aligners.jpg`, `treatment-physio-manual.jpg`).

## Review Focus
- `Lenis` + `ScrollTrigger` memory leak or scroll drift when switching clinics (`key={clinic.slug}`) or toggling `FR` ↔ `العربية`: verify clean teardown (`lenis.destroy()`, `gsap.ticker.remove(...)`, `ctx.revert()`).
- `prefers-reduced-motion: reduce`: verify hero cinema portal renders at `scale: 1` and zero scroll-scrubbed transforms trap content offscreen or invisible (`opacity: 0`).
- RTL (`dir="rtl"`) mirroring on `1440×900` desktop and `390×844` mobile: verify floating nav pills, sticky reassurance panel, care triage filters, and phone numbers (`dir="ltr"`) never cause horizontal overflow (`scrollWidth <= innerWidth`).
- Pre-selection sync between `CareTriage` and `ConciergeBooking`: clicking "Choisir ce soin" / "اختيار هذا العلاج" must update `selectedTreatmentId`, sync the `<select>` and live WhatsApp preview, and smoothly scroll to `#rdv`.
- Multi-tenant fallback & null ratings: verify `physio-bouskoura` (`rating: null`, `reviewCount: null`) renders cleanly without empty rating pills or undefined errors, and invalid `?client=unknown` falls back safely.

---

### Task 1: Dependencies, Typography, Color System & Smooth Scroll Runtime

**Files:**
- Modify: `package.json` (install `lenis`)
- Modify: `src/app/layout.tsx`
- Modify: `src/app/globals.css`
- Modify: `src/app/page.tsx`
- Create: `src/components/smooth-scroll-provider.tsx`

**Interfaces:**
- Produces `SmoothScrollProvider({ children }: { children: React.ReactNode })` and `useSmoothScroll(): { scrollTo: (target: string | HTMLElement) => void }` in `src/components/smooth-scroll-provider.tsx`.

- [ ] **Step 1: Install `lenis` in project root**
  Run `npm install lenis` in `C:\Users\ayoub\.gemini\antigravity\scratch\clinic-atlas`.
  Expected: `lenis` added to `package.json` and `package-lock.json`, exit code 0.

- [ ] **Step 2: Update typography & surface tokens in `src/app/layout.tsx`, `src/app/globals.css`, and `src/app/page.tsx`**
  - Replace `Instrument_Serif` / `Figtree` with `Bricolage_Grotesque` (`--font-display`), `Plus_Jakarta_Sans` (`--font-sans`), `IBM_Plex_Sans_Arabic` (`--font-arabic`), and `Geist_Mono` (`--font-mono`).
  - Set daylight canvas `#F7F8FA`, surface `#FFFFFF`, subtle `#EEF1F4`, primary ink `#0B131E`, secondary ink `#4B5565`, dark precision `#071A18`, and `themeColor: "#F7F8FA"`.
  - Update `Suspense` fallback background in `src/app/page.tsx` to `#F7F8FA`.

- [ ] **Step 3: Implement `SmoothScrollProvider` and `useSmoothScroll` in `src/components/smooth-scroll-provider.tsx`**
  - Create a React Context exposing `scrollTo(target)`.
  - Inside `useEffect`, check `window.matchMedia("(prefers-reduced-motion: reduce)").matches`. If reduced motion is off, instantiate `new Lenis({ lerp: 0.085, smoothWheel: true })`, register `ScrollTrigger`, sync `lenis.on("scroll", ScrollTrigger.update)`, drive `lenis.raf(time * 1000)` on `gsap.ticker`, and set `gsap.ticker.lagSmoothing(0)`.
  - Implement `scrollTo`: use `lenisRef.current?.scrollTo(target, { offset: -88 })` when active, falling back to `document.querySelector(target)?.scrollIntoView({ behavior: "auto" })`.
  - Clean up `gsap.ticker.remove`, `lenis.destroy()`, and ref on unmount.

- [ ] **Step 4: Verify compilation**
  Run: `npx tsc --noEmit`
  Expected: 0 errors in `layout.tsx`, `globals.css`, `page.tsx`, and `smooth-scroll-provider.tsx`.

- [ ] **Step 5: Commit Task 1**
  Commit `package.json`, `package-lock.json`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/components/smooth-scroll-provider.tsx`.

---

### Task 2: Patient-Centric Data Model & Bilingual Copy (`clinics.ts` + `i18n.ts`)

**Files:**
- Modify: `src/config/clinics.ts`
- Modify: `src/config/i18n.ts`

**Interfaces:**
- Produces `CareIntentId = "all" | "urgent" | "prevention" | "aesthetic"` (and physio equivalents mapped uniformly via `intent: CareIntentId` on `TreatmentItem`).
- Adds patient-centric fields to `TreatmentItem`: `intent: Exclude<CareIntentId, "all">`, `durationFr: string`, `durationAr: string`, `comfortNoteFr: string`, `comfortNoteAr: string`.
- Extends `Dictionary` in `src/config/i18n.ts` with `triageSection` (intent pill labels for `dental` and `physio`, coverage badge, select CTA), `reassuranceSection` (3 anxiety-relief chapters: Pain-free protocol, Clear upfront quote, CNOPS/AMO/Mutuelle), and `conciergeDock` (live WhatsApp reply indicator).

- [ ] **Step 1: Extend `TreatmentItem` and `DENTAL_TREATMENTS` / `PHYSIO_TREATMENTS` in `src/config/clinics.ts`**
  Add `CareIntentId` type and populate `intent`, `durationFr/Ar`, and `comfortNoteFr/Ar` on every treatment item (6 dental + 6 physio).

- [ ] **Step 2: Extend `Dictionary` and `DICTIONARIES` (`fr` and `ar`) in `src/config/i18n.ts`**
  Add `triageSection`, `reassuranceSection`, and `conciergeDock` with natural, patient-friendly French and Arabic copy (no ALL-CAPS decorative jargon).

- [ ] **Step 3: Verify TypeScript**
  Run: `npx tsc --noEmit`
  Expected: 0 errors in `src/config/clinics.ts` and `src/config/i18n.ts`.

- [ ] **Step 4: Commit Task 2**
  Commit `src/config/clinics.ts` and `src/config/i18n.ts`.

---

### Task 3: Floating Pill Navigation & Spatial Scrub-Zoom Hero

**Files:**
- Create: `src/components/floating-nav.tsx`
- Create: `src/components/spatial-hero.tsx`

**Interfaces:**
- `FloatingNav({ clinic, locale, t, onToggleLocale }: FloatingNavProps)` — uses `useSmoothScroll().scrollTo` for `#soins`, `#parcours`, `#precision`, `#rdv`.
- `SpatialHero({ clinic, locale, t }: SpatialHeroProps)` — renders primary patient headline, verified Google trust badge (only when `clinic.rating !== null`), instant WhatsApp + `tel:` CTAs, scroll-scrubbed cinema video portal (`poster={clinic.heroImage}`, `<source src={clinic.heroVideo} />`, play/pause toggle), and floating bottom-right live concierge dock (dismissible, jumps to `#rdv`).

- [ ] **Step 1: Implement `FloatingNav` in `src/components/floating-nav.tsx`**
  Linked floating pill cluster (`#soins`, `#parcours`, `#precision`, `#rdv`), clinic monogram + live status pill, `FR | العربية` segmented switcher, and primary RDV CTA.

- [ ] **Step 2: Implement `SpatialHero` in `src/components/spatial-hero.tsx`**
  - Expressive `Bricolage_Grotesque` / `IBM_Plex_Sans_Arabic` headline, calm patient promise, instant WhatsApp (`#rdv`) and `tel:` actions.
  - Cinema video portal with `useGSAP` + `gsap.matchMedia()` scrub-zoom (`scale: 0.94 -> 1`, `borderRadius: 28 -> 16`) linked to `ScrollTrigger` under `(prefers-reduced-motion: no-preference)`.
  - Dismissible bottom-right floating live concierge dock (`hidden md:flex`) using `scrollTo("#rdv")`.

- [ ] **Step 3: Verify TypeScript**
  Run: `npx tsc --noEmit`
  Expected: 0 errors in `floating-nav.tsx` and `spatial-hero.tsx`.

- [ ] **Step 4: Commit Task 3**
  Commit `src/components/floating-nav.tsx` and `src/components/spatial-hero.tsx`.

---

### Task 4: Customer-Centric Care Triage & Sticky Patient Journey

**Files:**
- Create: `src/components/care-triage.tsx`
- Create: `src/components/patient-journey.tsx`

**Interfaces:**
- `CareTriage({ clinic, locale, t, selectedTreatmentId, onSelectTreatment }: CareTriageProps)` — renders the 4 intent filter pills (`all` + 3 clinical intents), filters `clinic.treatments`, displays duration + comfort protocol + CNOPS/AMO badge + bespoke treatment photography, and triggers `onSelectTreatment(item.id)` + smooth scroll to `#rdv`.
- `PatientJourney({ clinic, locale, t }: PatientJourneyProps)` — 2-column sticky-left reassurance narrative (3 patient-anxiety chapters) + scrolling right visual stack using `/media/pillar-3d-scan.jpg`, `/media/pillar-sterilization.jpg`, `/media/pillar-lounge.jpg`, and category treatment visual with subtle compositor-safe parallax under `gsap.matchMedia()`.

- [ ] **Step 1: Implement `CareTriage` in `src/components/care-triage.tsx`**
  Interactive intent tabs with active count/state, responsive spatial cards with bespoke local images (`next/image`), duration/comfort chips, and 1-click "Choisir ce soin" / "اختيار هذا العلاج" action.

- [ ] **Step 2: Implement `PatientJourney` in `src/components/patient-journey.tsx`**
  Left `lg:sticky lg:top-28` reassurance narrative answering pain, pricing transparency, and CNOPS/AMO mutuelle coverage; right column vertical photography stack with subtle GSAP parallax (`yPercent` transform only).

- [ ] **Step 3: Verify TypeScript**
  Run: `npx tsc --noEmit`
  Expected: 0 errors in `care-triage.tsx` and `patient-journey.tsx`.

- [ ] **Step 4: Commit Task 4**
  Commit `src/components/care-triage.tsx` and `src/components/patient-journey.tsx`.

---

### Task 5: Dark Precision Chapter, Concierge Booking & Page Orchestration

**Files:**
- Create: `src/components/precision-chapter.tsx`
- Create: `src/components/concierge-booking.tsx`
- Modify: `src/components/clinic-landing.tsx`
- Delete obsolete V2 components: `src/components/editorial-nav.tsx`, `src/components/hero-section.tsx`, `src/components/treatment-index.tsx`, `src/components/standards-triptych.tsx`, `src/components/booking-concierge.tsx`

**Interfaces:**
- `PrecisionChapter({ clinic, locale, t }: PrecisionChapterProps)` — `#071A18` dark contrast chapter presenting `t.standardsSection.pillarsDental` / `pillarsPhysio` and verified rating/trust metrics.
- `ConciergeBooking({ clinic, locale, t, selectedTreatmentId, onSelectTreatment }: ConciergeBookingProps)` — interactive WhatsApp booking form (Patient Name, synced Treatment `<select>`, Day selector `today | tomorrow | week`, Slot selector `morning | afternoon`, live preview using `getWhatsAppPreviewText`, direct `buildWhatsAppBookingUrl` CTA), clinic schedule & Google Maps embed, footer with expandable `Demo: <slug>` switcher, and sticky mobile bottom action bar.
- `ClinicLanding({ clinic }: { clinic: ClinicProfile })` — wraps layout in `SmoothScrollProvider` and orchestrates `FloatingNav`, `SpatialHero`, `CareTriage`, `PatientJourney`, `PrecisionChapter`, and `ConciergeBooking`.

- [ ] **Step 1: Implement `PrecisionChapter` in `src/components/precision-chapter.tsx`**
  Dark `#071A18` architectural band with crisp `#F3F6F5` typography and subtle hairline cards (`border-white/12`).

- [ ] **Step 2: Implement `ConciergeBooking` in `src/components/concierge-booking.tsx`**
  Wire `buildWhatsAppBookingUrl` and `getWhatsAppPreviewText` from `src/config/i18n.ts`, include day + slot selectors, Google Maps embed + directions link, footer demo switcher, and sticky mobile bar.

- [ ] **Step 3: Wire `ClinicLanding` in `src/components/clinic-landing.tsx` and delete superseded V2 files**
  Connect `SmoothScrollProvider`, all 5 sections, `locale`/`dir` sync, and remove the 5 old V2 component files.

- [ ] **Step 4: Verify TypeScript, Lint, and Production Build**
  Run: `npx tsc --noEmit; npm run lint; npm run build`
  Expected: All 3 commands exit with code 0, 0 errors, 0 warnings.

- [ ] **Step 5: Commit Task 5**
  Commit all component changes and deletions.

---

### Task 6: Visual, Functional & Multi-Tenant Browser QA + Push

**Files:**
- Verify live local app (`http://localhost:3000`) via Playwright MCP / browser inspection across `victoria` and `physio-bouskoura`.

- [ ] **Step 1: Verify Desktop (`1440×900`) & Mobile (`390×844`) across `victoria` & `physio-bouskoura`**
  - Confirm `0` console errors, `0` failed network requests, all `/media/*.jpg` `naturalWidth > 0`, `<video>` loaded cleanly, and `scrollWidth <= innerWidth`.
  - Test interactive Care Triage filtering + "Choisir ce soin" sync into `#rdv` WhatsApp message preview.
  - Toggle `FR` ↔ `العربية` and confirm `dir="rtl"` mirroring and `dir="ltr"` phone formatting.

- [ ] **Step 2: Fix any visual/layout issues discovered during browser QA and re-verify**

- [ ] **Step 3: Push final verified `main` branch to `https://github.com/Hbilman88/clinic-atlas`**
  Run: `git push origin main`
  Expected: Clean push to `origin/main`.
