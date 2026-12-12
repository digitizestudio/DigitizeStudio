# Web Service Portfolio — Design System & Architecture Specification

> **Design Reference:** [Unimatic Watches](https://www.unimaticwatches.com) (audited across Homepage, Desktop Megamenu, Mobile Drawer, Collection Page `/collections/classic`, and Product Detail Page `/products/uwk-uc1`)
> **Target Product:** Minimalist, utilitarian, Swiss-industrial **Web Service & Digital Product Studio Portfolio**
> **Design Philosophy:** Ultra-restrained monochrome architecture (`#F6F6F6` canvas, `#000000` ink, `#FFFFFF` cards), frosted-glass floating chrome (`backdrop-filter: blur(30px)`), razor-sharp dual typography (`Helvetica Neue` + `JetBrains Mono`), hairline-divided technical grids, and a single electric chartreuse (`#AFFF00`) live-status micro-accent.

---

## 1. Typography System & Micro-Text Legibility

### 1.1 Font Families (Exact Pair from Unimatic)

| Role | Font Family | Weights Used | CSS Variable / Fallback Stack |
| :--- | :--- | :--- | :--- |
| **Primary UI & Editorial Sans** | **Helvetica Neue** | `400` (Regular), `700` (Bold) | `--font-sans: "Helvetica Neue", "Helvetica", Arial, sans-serif;` |
| **Technical, Nav & Micro Mono** | **JetBrains Mono** | `400` (Regular), `700` (Bold) | `--font-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;` |

> **Open-Source / Web-Safe Alternative for Helvetica Neue:** If licensing self-hosted `Helvetica Neue` `.woff2` files is not preferred, **Inter** or **Nimbus Sans / Neue Haas Grotesk / Plus Jakarta Sans** can substitute for `--font-sans`, while **JetBrains Mono** is free and open-source (Google Fonts / self-hosted `.woff2`). Keeping `JetBrains Mono` is essential to preserving the signature clarity and utilitarian character.

### 1.2 Why Unimatic's Small Typography (`8px`–`12px`) Looks Exceptionally Crisp

1. **Integer `10px` Root Base (`1rem = 10px`):**
   Setting `html { font-size: 10px; -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }` eliminates sub-pixel fractional rounding across small sizes (`0.8rem = 8px`, `1.0rem = 10px`, `1.2rem = 12px`).
2. **Grayscale Antialiased Rendering:**
   `body` applies `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;` so regular (`400`) strokes do not visually bloat or suffer subpixel color fringing on `#F6F6F6` and frosted-glass surfaces.
3. **Code-Engineered Monospace (`JetBrains Mono`):**
   All micro-copy (`8px`–`12px`)—navigation links, tech tags, telemetry, KPI labels, timestamps, form labels, and metadata—uses **JetBrains Mono**, designed specifically for high-legibility small-point rendering with a tall x-height, wide open counters, and uniform stroke weight.
4. **Slashed Zero OpenType Feature + Uppercase Lock:**
   Technical labels and metadata apply `font-feature-settings: "zero" 1;` alongside `text-transform: uppercase;`. Uniform cap-height glyphs prevent ascender/descender collisions at `8px`–`10px`, while slashed zeros give reference codes, metrics, and dates a precision-instrument feel.
5. **Explicit Line-Height & Tracking Calibration:**
   Instead of browser `line-height: normal`, the system locks `--lh-text: 1.221` (sans) and `--lh-mono: 1.32` (mono). Tight tracking (`-0.02em`) is applied **only** to bold headings (`16px`–`24px`), while body and monospace copy remain at `letter-spacing: 0`.

### 1.3 Exact Type Scale

| Token / Class | Family | Desktop (`1rem=10px`) | Mobile (`<=767px`) | Weight | Line Height | Tracking | Transform & Features | Portfolio Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `.t-title-l` | Helvetica Neue | `2.4rem` (`24px`) | `1.8rem` (`18px`) | `700` | `1.221` | `-0.02em` | `none` | Hero card H1, Page Hero H1, Spec Explorer group headings |
| `.t-subtitle` | Helvetica Neue | `1.6rem` (`16px`) | `1.4rem` (`14px`) | `700` | `1.221` | `-0.02em` | `none` | Case study H1, Pillar card titles, Footer column headings, Starting price/metric |
| `.t-body` | Helvetica Neue | `1.2rem` (`12px`) | `1.2rem` (`12px`) | `400` | `1.221` | `0` | `none` | Body copy, Button labels, Inputs, Spec values, FAQ answers |
| `.t-product` | Helvetica Neue | `1.2rem` (`12px`) | `1.0rem` (`10px`) | `400` | `2.6rem` (`26px`) | `0` | `none` | Project/Service card title & scope/price row |
| `.t-mono` | JetBrains Mono | `1.2rem` (`12px`) | `1.2rem` (`12px`) | `400` | `1.32` | `0` | `uppercase` (nav/mega) | Top nav links, Megamenu items, Mobile drawer rows, Boxed slider controls |
| `.t-mono-product` | JetBrains Mono | `1.2rem` (`12px`) | `1.0rem` (`10px`) | `400` | `2.6rem` (`26px`) | `0` | `"zero" 1` | Card sub-rows (service category, year/edition, client sector) |
| `.t-eyebrow` | JetBrains Mono | `1.0rem` (`10px`) | `1.0rem` (`10px`) | `400` | `1.32` | `0` | `uppercase`, `"zero" 1` | Spec table headers, Breadcrumbs, Telemetry bar, Trust/SLA lines, Form labels |
| `.t-tag` | JetBrains Mono | `0.8rem` (`8px`) | `0.8rem` (`8px`) | `400` | `1.32` | `0` | `uppercase`, `"zero" 1` | Image overlay micro-badges (`NEXT.JS · EDGE`, `WEB APP`, `2026`) |

---

## 2. Color Palette, Neutral Ramp & Glassmorphism Tokens

### 2.1 Core Solid Tokens

| Token | Hex | Role |
| :--- | :--- | :--- |
| `--color-bg` | `#F6F6F6` | Global page canvas background (warm-neutral industrial off-white) |
| `--color-ink` | `#000000` | Primary CTA fill, active pill fill, high-contrast headlines & focus outlines |
| `--color-white` | `#FFFFFF` | Pillar cards, inverted text on dark CTAs, anchor pills default fill |
| `--color-tag-ink` | `#222222` | High-contrast micro-tag text on light glass badges |
| `--color-media` | `#D9D9D9` | Image/video loading placeholder surface |
| `--color-accent` | `#AFFF00` | **Single electric chartreuse micro-accent** — used strictly for the `7px` pulsing availability/status dot in the top-right header pill (with `box-shadow: 0 0 6px 2px rgba(175, 255, 0, 0.70)`) |

### 2.2 Opacity-Based Neutral & Surface Scale

| Token | RGBA Value | Rendered Equivalent on `#F6F6F6` | Usage |
| :--- | :--- | :--- | :--- |
| `--color-ink-70` | `rgba(0, 0, 0, 0.70)` | `#4A4A4A` | Primary body copy, UI headings, footer titles, form input text |
| `--color-ink-50` | `rgba(0, 0, 0, 0.50)` | `#7B7B7B` | Secondary copy, bullet highlights, muted subtitles |
| `--color-ink-40` | `rgba(0, 0, 0, 0.40)` | `#949494` | Input placeholders, dimmed inactive category icons |
| `--color-ink-30` | `rgba(0, 0, 0, 0.30)` | `#ACACAC` | Ghost button border, inactive spec selector items, counter metadata |
| `--color-border` | `rgba(0, 0, 0, 0.20)` | `#C5C5C5` | Boxed slider controls, interactive borders |
| `--color-hairline` | `rgba(0, 0, 0, 0.15)` | `#D1D1D1` | Card metadata dividers, FAQ rows, spec tables, USP top rule |
| `--color-surface` | `rgba(0, 0, 0, 0.05)` | `#EAEAEA` | Project card media frames, gallery frames |
| `--color-blueprint` | `rgba(0, 0, 0, 0.02)` | `#F1F1F1` | Technical architecture / wireframe blueprint panel |
| `--color-band-soft` | `color-mix(in srgb, #000 6%, #fff)` | `#F0F0F0` | Press / Client quotes band & Footer utility bar |
| `--color-scrim-soft` | `rgba(0, 0, 0, 0.35)` | — | Desktop megamenu backdrop dim |
| `--color-scrim` | `rgba(0, 0, 0, 0.60)` | — | Mobile / filter drawer backdrop dim |
| `--color-white-70` | `rgba(255, 255, 255, 0.70)` | — | Text and breadcrumbs overlaid on dark hero photography/video |
| `--color-white-54` | `rgba(255, 255, 255, 0.54)` | — | Live city/time telemetry overlaid on dark hero |

### 2.3 Frosted-Glass Chrome System

| Token | Value | Blur Token | Usage |
| :--- | :--- | :--- | :--- |
| `--color-glass-80` | `rgba(255, 255, 255, 0.80)` | `blur(15px)` | Interactive toggle tracks (Light/Dark UI preview switch) |
| `--color-glass-60` | `rgba(255, 255, 255, 0.60)` | `blur(30px)` / `blur(15px)` | Header nav pills, Hero overlay card, Megamenu, Mobile drawer, `.btn--secondary`, Sticky Case Study panel, Sticky bottom bar, Contact/Newsletter card |
| `--color-glass-40` | `rgba(255, 255, 255, 0.40)` | `blur(15px)` | Overlay tags (`.tag`), Megamenu link hover pill |
| `--color-glass-30` | `rgba(255, 255, 255, 0.30)` | `blur(15px)` | Form text inputs, Drawer pills, Nav link hover state, Accordion option rows |
| `--color-glass-10` | `rgba(255, 255, 255, 0.10)` | `blur(15px)` | Subtle translucent image corner tags |

---

## 3. Buttons, Controls & Form Inputs

### 3.1 Signature `.btn` Component (with Shrinking Dot Micro-Interaction)

Every primary, secondary, and ghost button shares Unimatic's unmistakable industrial geometry and tactile left indicator circle:

- **Layout:** `display: inline-flex; align-items: center; justify-content: flex-start; gap: 0.8rem;`
- **Dimensions:** `padding: 1.0rem 0.8rem; min-height: 3.9rem (39px); border-radius: 0.6rem (6px);`
- **Typography:** `font-family: var(--font-sans); font-size: 1.2rem; font-weight: 400; line-height: 1.221; white-space: nowrap;`
- **Signature Dot (`.btn__dot`):** `width: 1.9rem; height: 1.9rem; border-radius: 50%; flex-shrink: 0; transition: transform 220ms ease;`
  - **Hover State:** `.btn:hover .btn__dot { transform: scale(calc(11 / 19)); }` — smoothly shrinks the `19px` circle down to `11px` (`0.5789`).
- **Split Label Layout (`.btn__labels`):** `display: flex; justify-content: space-between; width: 100%;` — places action text left (`Start a Project` / `Book Discovery`) and right-aligned metric/cost/timeline (`$4.5k+` / `4 WKS` / `FREE`).

| Variant | Background | Text Color | Dot Style | Backdrop / Border |
| :--- | :--- | :--- | :--- | :--- |
| **`.btn--primary`** | `#000000` | `#FFFFFF` | Solid `#FFFFFF` `19px` circle | `backdrop-filter: blur(30px)` |
| **`.btn--secondary`** | `rgba(255, 255, 255, 0.60)` | `#000000` | `1px solid #000000` hollow `19px` circle | `backdrop-filter: blur(30px)` |
| **`.btn--ghost`** | `transparent` | `rgba(0, 0, 0, 0.70)` | `1px solid rgba(0, 0, 0, 0.30)` hollow `19px` circle | `box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.30)` |

### 3.2 Utility Controls, Anchor Pills & Links

- **Boxed Mono Controls (`.slider__ctrl--boxed` — `PREV` / `NEXT` / `VIEW ALL`):**
  `height: 2.1rem; padding: 0.3rem 1.4rem; border: 1px solid rgba(0, 0, 0, 0.20); border-radius: 0.4rem; font-family: var(--font-mono); font-size: 1.0rem–1.2rem; text-transform: uppercase;`
  - **Hover:** `#000000` bg, `#FFFFFF` text.
  - **Disabled:** `opacity: 0.35; pointer-events: none;`.
- **Section Anchor Pills (`Specs` / `Gallery` / `Focus`):**
  3 equal-width flex pills, `height: 3.0rem`, `border-radius: 0.4rem`, `#FFFFFF` background, `rgba(0, 0, 0, 0.70)` text → inverts to `#000000` bg / `#FFFFFF` text on hover or active.
- **Underlined Text Links:**
  `text-decoration: underline; text-underline-offset: 0.3rem;` (used for `Read more`, `Download Brief`, `Save / Bookmark`, and inline actions).
- **Custom Filter Checkboxes:**
  `14px × 14px`, `border-radius: 2px`, `background: rgba(0, 0, 0, 0.14)` unchecked → `#000000` fill with crisp `#FFFFFF` checkmark when checked.

### 3.3 Frosted-Glass Inquiry / Newsletter Form

- **Card Container:** `padding: 0.8rem; border-radius: 0.8rem; background: rgba(255, 255, 255, 0.60); backdrop-filter: blur(30px);`
- **Labels:** `JetBrains Mono`, `1.0rem`, `uppercase`, `font-feature-settings: "zero" 1;`.
- **Inputs (`Name`, `Company / Email`, `Project Scope`):**
  `height: 3.9rem; padding: 1.0rem 0.8rem; border: 0; border-radius: 0.6rem; background: rgba(255, 255, 255, 0.30); backdrop-filter: blur(15px); font-size: 1.2rem; color: rgba(0, 0, 0, 0.70);`
  - Placeholder: `color: rgba(0, 0, 0, 0.40);`
  - Focus: `outline: 2px solid #000000; outline-offset: -2px;`
- **Submit Button:** `height: 3.9rem; width: 100%; padding: 1.0rem 0.8rem; border-radius: 0.6rem; background: rgba(0, 0, 0, 0.70); backdrop-filter: blur(15px); color: #FFFFFF;` with the signature `19px` white dot that shrinks to `11px` on hover.

---

## 4. Header, Navigation Megamenu & Mobile Drawer

### 4.1 Fixed Floating Header (`.header`)

- **Positioning:** `position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 1.6rem 2.4rem 0; pointer-events: none;` (interactive children re-enable `pointer-events: auto`). Automatically slides/hides nav pills on downward scroll (`.is-nav-hidden`) and reveals on upward scroll.
- **Left Wordmark (`.logo-blend`):**
  `height: 1.9rem (19px)` minimal geometric SVG wordmark anchored at `left: 2.4rem` (`1.2rem` mobile) using **`mix-blend-mode: difference`** (`#FFFFFF` SVG vector), ensuring automatic high contrast over both dark hero videos and `#F6F6F6` light canvas sections.
- **Center-Left Primary Nav Pill (`>= 1100px`, offset `15.1rem` from left):**
  - `min-width: 53.3rem; height: ~3.6rem; padding: 1.0rem 2.0rem; gap: 2.4rem; border-radius: 0.8rem; background: rgba(255, 255, 255, 0.60); backdrop-filter: blur(15px);`
  - **Portfolio Nav Items (`JetBrains Mono`, `1.2rem`, uppercase):**
    `WORK` · `SERVICES` · `SYSTEMS` · `PROCESS` · `STUDIO` · `JOURNAL`
  - Active/hover state wraps the link in a tight frosted inner pill (`rgba(255, 255, 255, 0.30)` → `0.60`, `border-radius: 0.4rem`).
- **Right Utility Action Pill (`>= 1100px`, `min-width: 33.0rem`):**
  - Same glass pill styling (`rgba(255, 255, 255, 0.60)`, `blur(15px)`, `radius: 0.8rem`).
  - **Portfolio Utility Items (`JetBrains Mono`, `1.2rem`, uppercase):**
    `SEARCH` · `CAPABILITIES` · `AVAILABLE` *(with pulsing `7px` `#AFFF00` dot — clicks straight to Project Inquiry / Booking)*

### 4.2 Desktop Megamenu (Triggered by `SERVICES` or `WORK`)

- **Backdrop:** Full-viewport `rgba(0, 0, 0, 0.35)` dim scrim.
- **Grid Alignment:** Exact 4-column match with header (`grid-template-columns: 15.1rem 53.3rem 1fr 33.0rem;`) so the dropdown aligns pixel-for-pixel beneath the nav and utility pills.
- **Col 2 — Directory Glass Card (`53.3rem` wide, `padding: 0.8rem`, `radius: 0.8rem`, `rgba(255,255,255,0.60)`, `blur(30px)`):**
  - **Left Column (`CORE WEB SERVICES`):**
    - `ALL WEB SERVICES`
    - `– WS1 · PRODUCT & SAAS APPS`
    - `– WS2 · MARKETING & EDITORIAL SITES`
    - `– WS3 · HEADLESS E-COMMERCE`
    - `– WS4 · DESIGN SYSTEMS & UI KITS`
    - *(Group 2):* `CASE STUDIES` · `OPEN SOURCE` · `PRICING GUIDE`
  - **Right Column (`SPECIALIZED ENGINEERING`):**
    - `ALL TECHNICAL SOLUTIONS`
    - `– TS1 · AI & AGENT INTERFACES`
    - `– TS2 · PERFORMANCE & CWV AUDIT`
    - `– TS3 · CMS & API ARCHITECTURE`
    - `– TS4 · INTERACTIVE 3D / MOTION`
    - *(Static Label)* `BESPOKE ENGAGEMENTS` + hollow-circle items: `DEDICATED PRODUCT TEAM`, `TECHNICAL DISCOVERY SPRINT`
  - **Dropdown Footer:** Full-width `.btn--primary.btn--block` CTA (`EXPLORE ALL SERVICES & WORK`).
- **Col 4 — Featured Campaign Glass Promo Card (`33.0rem` wide):**
  - Highlights the newest flagship launch (e.g., `Featured Launch: FinTech OS v2`), crisp thumbnail, and `View Case Study` link.

### 4.3 Compact / Mobile Header & Drawer (`<= 1099px`)

- **Top Bar:** Left `mix-blend-mode: difference` wordmark + right `MENU` and `INQUIRE` (with `#AFFF00` dot) frosted pills (`border-radius: 0.6rem`).
- **Slide-Over Drawer (`.drawer`):** `33.0rem` wide on tablet, `100vw` on mobile, `background: rgba(255, 255, 255, 0.60)`, `backdrop-filter: blur(30px)` over `rgba(0, 0, 0, 0.60)` scrim.
  - Drill-down navigation with uppercase mono breadcrumb trail (`SERVICES /`), frosted `BACK` pill, full-width uppercase rows with right arrows (`→`), and bottom pinned `Search` / `Capabilities PDF` / `Book Call` controls.

---

## 5. Footer & Live Telemetry Bar

### 5.1 Pre-Footer Inquiry / Newsletter Banner (`.footer-banner`)

- **Layout:** `min-height: 43.8rem` desktop (`89.7rem` mobile), full-bleed atmospheric studio/hardware/interface visual background.
- **Anchored Bottom-Right Glass Card (`padding: 3.3rem 2.4rem`):** Frosted-glass Quick Project Brief / Dispatch signup card (Name, Email, Scope/Message, `.btn--primary`-style dark submit button with shrinking white dot).

### 5.2 Primary Footer Directory (`.footer`)

- **Canvas:** `#F6F6F6`, `min-height: 27.7rem`, `padding: 4.8rem 2.4rem 3.2rem`.
- **Grid:** 4 equal columns on desktop (2×2 grid on mobile):
  1. **Services** (`Web Applications`, `Marketing Sites`, `Headless Commerce`, `Design Systems`, `AI Interfaces`)
  2. **Work** (`All Case Studies`, `Featured Launches`, `Experiments`, `Client Results`)
  3. **Studio** (`About Us`, `Process & SLA`, `Pricing & Retainers`, `FAQ`, `Book a Call`)
  4. **Connect** (`GitHub`, `X / Twitter`, `LinkedIn`, `Dribbble`, `Email`)
- **Typography:** Column headings `1.6rem` bold (`rgba(0,0,0,0.70)`, `height: 5.3rem`); stacked links `1.2rem` regular (`rgba(0,0,0,0.70)` → `#000000` on hover).

### 5.3 Bottom Utility & Telemetry Bar (`.footer-utilities`)

- **Surface:** `#F0F0F0` (`rgba(217, 217, 217, 0.20)` over `#F6F6F6`), `min-height: 15.9rem`, 4-column grid:
  - **Col 1 — Live Studio Telemetry (`1.0rem` `JetBrains Mono`, uppercase, `"zero" 1`):**
    `20:49 BST · DHAKA / REMOTE · Q2 SLOTS OPEN · 26°C` (live updating local studio clock + availability indicator).
  - **Col 2 — Legal:** Vertical stack (`Privacy Policy`, `Terms of Engagement`, `Cookie Notice`).
  - **Col 3 — Currency / Region Selector:** Minimal native `<select>` (`USD $` / `EUR €` / `GBP £` / `BDT ৳`) for transparent service rate estimates.
  - **Col 4 — Colophon:** `Engineered in-house · © 2026 [Studio Name]`.

---

## 6. Page-by-Page Architecture (Unimatic → Web Service Portfolio Mapping)

### Page A: Homepage (`/`)

| # | Unimatic Section | Portfolio Equivalent | Layout, Grid & Interaction Specs |
| :-: | :--- | :--- | :--- |
| **1** | **Full-Bleed Hero (`.hero`, `88.4rem`)** | **Flagship Showreel / Studio Hero** | `#000000` backdrop with silent ambient looping UI/product reel. **Bottom-left (`.hero__intro`, `35.6rem` wide):** `rgba(255,255,255,0.70)` concise studio positioning + live city/time/availability mono telemetry (`rgba(255,255,255,0.54)`). **Bottom-right (`.hero__card`, `>=34rem`, frosted glass `blur(30px)`, `radius: 8px`):** Micro-tags (`WEB SERVICES · EDITION 2026`), subtitle, `24px` bold H1 (`Digital Products Built Like Precision Instruments`), and side-by-side `.btn--secondary` (`Explore Services`) + `.btn--primary` (`Start a Project`). |
| **2** | **New Arrivals 4-Col Carousel (`.slider`)** | **Recent Launches / Selected Work** | 4-column horizontal snap-scroll track (`gap: 1.2rem`, showing 4 cards + `2.4rem` peek of 5th card). Header row shows `SELECTED WORK`, counter `4/10`, `VIEW ALL`, and boxed `PREV` / `NEXT` controls. Cards use `330/500` rounded (`8px`) `#EAEAEA` frames with top-left `8px` mono stack tags (`NEXT.JS · 99 CWV`), hover frame swap (desktop → mobile UI preview), hairline-separated Title + Timeline/Year, Service Type, and Client Sector + tech stack color/theme dots. |
| **3** | **2×2 Category Bento (`.editorial__tile`)** | **4 Core Practice Pillars** | 2×2 full-bleed dark editorial/interface tiles: **Web Applications**, **Brand & Marketing Sites**, **Headless Commerce**, **Design Systems**. Top-left white-70% title + 1-line outcome statement; subtle scale hover. |
| **4** | **Interactive Classic/Toolwatch Spec Explorer (`.prodrow`)** | **Interactive Service Architecture Explorer** | 4-column asymmetric grid: **Col 1** sticky glass card (`rgba(255,255,255,0.60)`, `padding: 1.2rem`, `radius: 8px`) with two selectable groups (`Core Services`: `WS1`–`WS4`; `Technical Sprints`: `TS1`–`TS4`; `24px` bold, active `#000` vs inactive `opacity: 0.3`). **Cols 2–3:** Large clean UI/system mockup on `#F6F6F6` that crossfades on selection. **Col 4:** Vertically grouped technical specs (`Stack`, `Architecture`, `Performance Target`, `Deliverables`, `Timeline`, `Support`) in `10px` uppercase mono headers + `12px` body copy, ending with `.btn--primary` (`Explore WS1 Product Apps`). |
| **5** | **3-Column Quality Pillars** | **Engineering Standards** | 3 equal `#FFFFFF` cards on `#F6F6F6` (`98+ Core Web Vitals Verified`, `WCAG AA Accessible & Tested`, `Zero-Bloat Hand-Crafted Code`) with rounded (`6px`) macro UI/code visuals, `16px` bold titles, and muted body copy. |
| **6** | **Newsletter Banner + Footer** | **Project Brief Banner + Footer** | Full-bleed banner with bottom-right frosted inquiry card → 4-col footer → `#F0F0F0` live telemetry bar. |

---

### Page B: Work & Services Directory (`/work` & `/services` — modeled on `/collections/classic`)

1. **Page Hero (`.page-hero`, `42.1rem` height):** Dark visual banner with `HOME / WORK` breadcrumb (`10px` mono, white-70%), `24px` bold H1 (`Selected Client Work` or `Web Engineering Services`), live telemetry, and count (`12 PROJECTS` / `8 SERVICES`).
2. **Fixed Floating Filter & Sort Bar:** Anchored top-right (`width: 33.0rem`, below header), pairing `Filter by` (`.btn--primary` `#000`) and `Sort by` (`.btn--secondary` frosted glass). Opens a frosted filter drawer with `14px` monochrome checkboxes (Filter by Industry, Service Type, Tech Stack, Year).
3. **Minimalist Wireframe Category Strip (`.collection-cats`):** Centered horizontal row (`gap: 4.8rem`, `padding-top: 5.4rem`) of 4 ultra-thin `1px` architectural wireframe SVG icons (`WS1 · WEB APP`, `WS2 · SITE`, `WS3 · COMMERCE`, `WS4 · SYSTEM`; `16.3rem` wide, `60%` opacity → `100%` on hover, inactive dim to `40%`).
4. **4-Column Work / Service Card Grid (`.collection-grid__list`):** `4 cols` desktop (`gap: 2.4rem` H / `3.1rem` V), `2 cols` mobile (`<=767px`). Each card mirrors the exact Unimatic card anatomy:
   - `330/500` rounded (`8px`) `#EAEAEA` media frame
   - Top-left `8px` mono tech tag (`REACT · TYPESCRIPT`) + Top-right category tag (`SAAS`)
   - Hairline-divided metadata rows below:
     - Row 1: Project/Service Title (left) + Timeline or Starting Rate (right)
     - Row 2: Client / Archetype (`FinTech Platform`)
     - Row 3: Ref Code & Outcome (`REF. PRJ-04 · +42% CONV`)
5. **Clamped Editorial Positioning Block (`.collection-description`):** `max-width: 72.0rem` studio approach copy clamped to 5 lines with an underlined `Read more` toggle.
6. **FAQ Accordion (`.pdp-faq`):** 4-col layout (`FAQ` label in Col 1; expandable `+`/`−` hairline rows in Cols 2–3).
7. **3-Column SLA / Guarantee Strip (`.collection-usp`):** Top `1px` hairline rule + 3 centered blocks (`26.1rem` max-width): `Full Code & IP Ownership`, `30-Day Post-Launch Warranty`, `Fixed Milestones & Transparent Scope`.

---

### Page C: Case Study / Service Detail Page (`/work/[slug]` or `/services/[slug]` — modeled on `/products/uwk-uc1`)

1. **Above-the-Fold 4-Column Split (`.pdp__layout`, `gap: 2.4rem`):**
   - **Left Visual Gallery (Cols 1–3, flush-left `-2.4rem`):** Vertical stack of `1:1` rounded (`8px`) `#EAEAEA` showcase frames (`gap: 2.4rem`).
     - **Signature Interactive Twist (adapted from Unimatic's Day/Night Lume Switch):** The lead frame features a `30px × 15px` frosted glass **Light / Dark Mode UI Toggle** (or **Wireframe / Final UI Toggle**) with an `11px` `#000` knob that crossfades (`900ms`) between two renderings of the project!
   - **Right Sticky Action & Info Panel (Col 4, `position: sticky; top: 6.8rem`):** Stacked frosted-glass modules (`rgba(255,255,255,0.60)`, `blur(30px)`, `radius: 6px`, `gap: 1.2rem`):
     - *Info Card:* `10px` mono tags (`NEXT.JS · 6 WEEKS`), `16px` bold H1 (`Aurora FinTech — Web Platform`), `16px` bold scope/metric (`$8,500` or `+64% SPEED`) + `10px` mono `FIXED SCOPE · FULL IP`, 4 sibling case-study/package thumbnails (`>=44px`, `1:1`, `radius: 6px`), 3 concise bulleted deliverables (`4px` circular bullets), and `Ref. PRJ-UC1 · Live in Production` row.
     - *Expandable Scope Add-On Accordion (adapted from Accessory Upsell):* `Add Optional Module` (`None Selected / +0 WKS`, `+4` options) expanding frosted radio rows (`CMS Setup`, `Design System Docs`, `SEO & Analytics`, `Monthly Retainer`) that invert to `#000000` when selected.
     - *Actions & Anchors:* Centered underlined mono `LAUNCH LIVE SITE ↗` (or `SAVE TO BRIEF`), full-width `.btn--primary` (`Request Similar Project | 6 WKS`), `10px` uppercase mono trust lines (`Weekly Demos`, `98+ Lighthouse Guarantee`, `Full Source Handoff`), and 3 equal-width anchor pills (`Specs`, `Gallery`, `Focus`).
2. **Technical Architecture Blueprint (`#specs`):**
   - **Cols 1–2:** `rgba(0,0,0,0.02)` (`#F1F1F1`) rounded (`8px`) panel showcasing a clean `2:1` system architecture diagram / responsive wireframe blueprint + `.btn--ghost` (`Download Architecture PDF`).
   - **Cols 3–4:** Hairline-divided specification table with expandable `Overview` row + structured rows: `Frontend Stack`, `Backend & API`, `Performance (CWV)`, `Accessibility`, `Integrations`, `Deliverables`.
3. **Full-Bleed Outcome & KPI Scroll Showcase (`.pdp-edi`):**
   - Full-viewport (`100svh`) sticky interactive walkthrough video / macro UI imagery overlaid in **Column 4** by stacked frosted-glass KPI cards (`0.7s LCP`, `100/100 Perf`, `+42% Signups`, `99.99% Uptime`, `WCAG AA`, `6 Weeks`) + dark `Book a Similar Build` CTA.
4. **Interactive Feature Filmstrip Switcher (`#focus`):**
   - 4-col showcase: **Col 1** vertical pill selectors (`Architecture`, `Interaction Design` active `#000`, `Performance Tuning`, `Design System`), **Cols 2–3** `1:1` smooth vertical-sliding media track (`1000ms cubic-bezier(1, 0, 0, 1)`), **Col 4** sticky engineering commentary.
5. **Project / Service FAQ (`.pdp-faq`):** 4-col layout (Col 1 `FAQ`, Cols 2–3 expandable hairline rows, Col 4 sticky `1:1` detail frame).
6. **Client Testimonials Band (`.pdp-press`):** `#F0F0F0` full-bleed strip (`What clients say`) with clickable client company tabs, monochrome client logo (`mix-blend-mode: darken`), and verified executive quote.
7. **Related Case Studies Slider (`.pdp-related`):** `Explore more work` (`4/7`, `View all`, `Prev` / `Next`) 4-column horizontal card carousel.
8. **Persistent Floating Sticky Bottom Bar (`.pdp-stickybar`):** `position: sticky; bottom: 2.5rem; z-index: 30; background: rgba(255,255,255,0.60); backdrop-filter: blur(30px); border-radius: 0.6rem;` showing `70px × 47px` project thumbnail, title, `Specs / Gallery / Focus` jump tabs, and primary `.btn--primary` CTA.

---

## 7. Production-Ready CSS Design Tokens (`tokens.css`)

```css
:root {
  /* Typography */
  --font-sans: "Helvetica Neue", "Helvetica", Arial, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;

  --lh-text: 1.221;
  --lh-mono: 1.32;
  --lh-mono-card: 2.6rem;
  --tracking-tight: -0.02em;

  /* Core Colors */
  --color-bg: #f6f6f6;
  --color-ink: #000000;
  --color-white: #ffffff;
  --color-tag-ink: #222222;
  --color-media: #d9d9d9;
  --color-accent: #afff00;

  /* Neutral Alpha Scale */
  --color-ink-70: rgba(0, 0, 0, 0.7);
  --color-ink-50: rgba(0, 0, 0, 0.5);
  --color-ink-40: rgba(0, 0, 0, 0.4);
  --color-ink-30: rgba(0, 0, 0, 0.3);
  --color-border: rgba(0, 0, 0, 0.2);
  --color-hairline: rgba(0, 0, 0, 0.15);
  --color-surface: rgba(0, 0, 0, 0.05);
  --color-blueprint: rgba(0, 0, 0, 0.02);
  --color-band-soft: #f0f0f0;

  /* On-Dark / Scrims */
  --color-white-70: rgba(255, 255, 255, 0.7);
  --color-white-54: rgba(255, 255, 255, 0.54);
  --color-scrim-soft: rgba(0, 0, 0, 0.35);
  --color-scrim: rgba(0, 0, 0, 0.6);

  /* Glassmorphism */
  --color-glass-80: rgba(255, 255, 255, 0.8);
  --color-glass-60: rgba(255, 255, 255, 0.6);
  --color-glass-40: rgba(255, 255, 255, 0.4);
  --color-glass-30: rgba(255, 255, 255, 0.3);
  --color-glass-10: rgba(255, 255, 255, 0.1);
  --blur-glass: 30px;
  --blur-glass-soft: 15px;

  /* Radii & Spacing (1rem = 10px) */
  --radius-sm: 0.4rem;
  --radius-md: 0.6rem;
  --radius-lg: 0.8rem;
  --gutter: 2.4rem;
  --gap-grid: 2.4rem;
  --gap-carousel: 1.2rem;

  /* Motion */
  --ease-ui: 220ms ease;
  --ease-filmstrip: 1000ms cubic-bezier(1, 0, 0, 1);
  --ease-crossfade: 900ms ease;
}

html {
  font-size: 10px;
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}

body {
  background-color: var(--color-bg);
  color: var(--color-ink-70);
  font-family: var(--font-sans);
  font-size: 1.2rem;
  line-height: var(--lh-text);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.mono-crisp {
  font-family: var(--font-mono);
  line-height: var(--lh-mono);
  letter-spacing: 0;
  text-transform: uppercase;
  font-feature-settings: "zero" 1;
}
```

---

## 8. Responsive Breakpoints & Implementation Checklist

- **Desktop Full (`>= 1100px`):** 4-column architectural grid, floating dual-pill header (`533px` nav + `330px` actions), 4-col megamenu, 4-col card grids, sticky right Case Study panel (`top: 68px`), and persistent floating bottom bar.
- **Tablet (`768px` – `1099px`):** Switches to compact top-right `MENU` + `INQUIRE` pills with `330px` glass slide-over drawer; maintains multi-column grids.
- **Mobile (`<= 767px`):** `100vw` glass drawer, 2-column compact work/service card grids with stacked metadata, `1.8rem` H1 / `1.4rem` subtitles / `1.0rem` card rows, full-width stacked sticky actions.

### Ready-for-Design Next Decisions
Before scaffolding the code, confirm:
1. **Tech Stack:** Next.js (App Router + Tailwind/CSS Modules), Astro, or Vite + React?
2. **Studio Brand & Copy:** Studio/agency name, location (for the live telemetry bar), and 4–6 flagship web services or projects to seed the initial build.
3. **Interactive Signatures to Include First:** Floating frosted-glass header + megamenu, shrinking-dot buttons, interactive Service Architecture Explorer on Homepage, and the Light/Dark UI preview toggle on Case Study pages.

---

## 9. Human-Crafted "Unslop" Guardrails & Serena Workflow

To ensure the finished portfolio reads unmistakably like a **human-crafted developer, digital service provider, and digital marketing studio**—never a generic AI-generated template—every build step follows two installed project skills:

- **Unslop Skill:** [`.agents/skills/unslop/SKILL.md`](./.agents/skills/unslop/SKILL.md)
- **Serena Skill + MCP Server:** [`.agents/skills/serena/SKILL.md`](./.agents/skills/serena/SKILL.md) (configured globally in `~/.gemini/config/mcp_config.json`)

### 9.1 Hybrid Positioning: Developer + Digital Provider + Growth Marketer

| Practice Group | Ref Code | Concrete Service Offerings | Measurable Output Shown on Cards / Case Studies |
| :--- | :--- | :--- | :--- |
| **Web Engineering (`WS`)** | `WS1`–`WS4` | Custom Web Apps (Next.js/React), High-Speed Marketing Sites, Headless E-Commerce, Scalable Design Systems | `LCP < 0.9s`, `99 Lighthouse`, `4–6 WKS`, `FULL IP` |
| **Digital Marketing & Growth (`GM`)** | `GM1`–`GM4` | Conversion Rate Optimization (CRO) & Funnels, Technical SEO & Core Web Vitals, Paid Acquisition Landing Systems, Analytics & Attribution (`GA4` / Server-Side Tracking) | `+38% LEAD RATE`, `2.8x ROAS`, `TRACKING AUDIT`, `FUNNEL ARCH` |

### 9.2 Unslop Anti-AI Checklist (Mandatory for Every Component)

- **Zero AI Visual Clichés:** No purple/indigo mesh gradients, no glowing radial hero blobs, no emoji bullet points, no generic icon-in-colored-circle 3-column feature grids, no `rounded-3xl` floating shadows, and no fake `"✨ AI-Powered"` badge spam.
- **Architectural Restraint:** Strict monochrome (`#F6F6F6` / `#000000` / `#FFFFFF` + hairline dividers `rgba(0,0,0,0.15)`), surgical use of `#AFFF00` strictly on the `7px` live availability dot, and frosted glass (`blur(15px–30px)`) reserved exclusively for floating chrome (header pills, megamenu/drawer, sticky panels, overlaid cards).
- **Direct Human Copy:** Ban buzzwords (*delve, seamlessly, elevate, cutting-edge, unlock, revolutionize*). Write concise, factual statements pairing engineering craft with real commercial/marketing outcomes (e.g., *"Built, tracked, and tuned for conversion—not just aesthetics."*).
- **Real Code & Data Discipline (Serena):** Once the codebase is scaffolded and Serena MCP is active, use symbol-level search (`get_symbols_overview`, `find_symbol`, `find_referencing_symbols`) and `.serena/memories/` to keep components, design tokens, and portfolio data modular, DRY, and strictly typed.

