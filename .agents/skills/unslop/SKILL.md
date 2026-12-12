---
name: unslop
description: >-
  Anti-AI-slop design director, copy humanizer, and minimal frontend auditor.
  Use whenever designing, writing copy for, building, or reviewing web UIs so
  the output looks unmistakably human-crafted, restrained, and intentional—never
  like a generic AI template.
---

# Unslop — Minimal, Human-Crafted Frontend & Copy Standard

Reject generic AI-generated aesthetics ("slop") in layout, visual styling, copy, and component code. Every element must earn its place through utility, proportion, and typography.

## 1. Visual & Layout Anti-Slop Rules

### Strictly Banned ("AI Tells")
- **NO** purple/indigo/blue mesh gradients, glowing background orbs, radial hero blobs, or multi-stop gradient text (`bg-clip-text`).
- **NO** decorative sparkles, rocket/fire/brain emojis as labels or bullet points, or generic `lucide` icon-in-a-colored-circle feature grids.
- **NO** nested card-inside-card-inside-card wrappers when a hairline border (`1px solid rgba(0,0,0,0.15)`), whitespace, or clean typographic table is clearer.
- **NO** fake pill-badge spam above every heading (`"✨ AI-Powered"`, `"🚀 Next-Gen"`, `"⚡ Blazing Fast"`).
- **NO** stock SaaS clichés: floating fake 3D dashboards, generic overlapping testimonial avatars, inflated vanity counters (`"10,000+ Happy Clients"`), or 3-tier pricing tables with a glowing "Most Popular" purple ribbon.
- **NO** oversized cartoonish rounding (`rounded-3xl`) or heavy drop shadows (`shadow-2xl`). Keep radii tight and industrial (`4px`, `6px`, `8px`) and rely on surface contrast and hairlines.

### Required Human-Crafted Minimalism (Unimatic-Aligned)
- **Strict Monochrome + 1 Surgical Accent:** Build on `#F6F6F6` canvas, `#000000` primary ink, `#FFFFFF` cards, and opacity-stepped neutrals (`rgba(0,0,0,0.70/0.50/0.30/0.15/0.05)`). Restrict `#AFFF00` strictly to the single `7px` live availability dot in the top-right action pill—nowhere else.
- **Typography-First Hierarchy:** Separate roles through exact size, weight (`400` vs `700`), and family (`Helvetica Neue` for editorial/UI vs `JetBrains Mono` uppercase + slashed zero `"zero" 1` for metadata), never through rainbow accent colors.
- **Intentional Frosted Chrome Only:** Apply `backdrop-filter: blur(15px–30px)` ONLY to floating navigation pills, megamenu/drawers, sticky detail panels, and overlaid hero/footer cards—never on arbitrary body sections.
- **Asymmetric, Architectural Grids:** Prefer 4-column asymmetric splits (`Cols 1–3` visual + `Col 4` sticky inspector, or `Col 1` selector + `Cols 2–3` media + `Col 4` specs) over symmetrical 3-column boilerplate rows.
- **Tactile Micro-Interactions over Flashy Motion:** Favor disciplined, physical transitions (the `19px → 11px` shrinking button dot at `220ms ease`, smooth `900ms` Light/Dark UI crossfades, crisp `#000`/`#FFF` state inversions) over bouncy spring gimmicks.

## 2. Copy & Prose Humanization Rules

### Banned AI Vocabulary & Phrasing
Never ship generic copy containing: *delve, elevate, seamlessly, cutting-edge, unlock your potential, game-changer, transform your digital presence, craft bespoke digital experiences, leverage, empower, holistic, synergy, revolutionize, supercharge*.

### Human Studio Voice
- Write like an experienced **developer, digital provider, and growth marketer** talking directly to a founder or product lead.
- Lead with **concrete deliverables, real constraints, and measurable outcomes**:
  - Bad: *"We seamlessly craft cutting-edge web experiences to elevate your brand."*
  - Good: *"Fast marketing sites, conversion funnels, and custom web apps—designed, built, and shipped in 4–6 weeks."*
- Use specific technical/marketing identifiers (`REF. PRJ-01`, `NEXT.JS · STRIPE · GA4`, `LCP 0.8s`, `+38% LEAD RATE`) instead of vague adjectives.
- Vary sentence rhythm; keep headlines punchy (`4–8 words`) and body copy direct (`1–2 sentences` per block).

## 3. Code & Component Cleanliness
- No dead wrapper `<div>` layers, no unused CSS variables, no bloated animation libraries for simple CSS transitions.
- Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<dl>` for spec tables, `<footer>`) with keyboard-accessible focus rings (`outline: 2px solid #000000; outline-offset: -2px;`).
- Zero placeholder `Lorem ipsum` or generic `Acme Corp` stubs—every component uses realistic, domain-authentic developer + digital marketing portfolio data.

## 4. Pre-Ship Unslop Audit Checklist
Before finishing any page or component, verify:
1. **The Squint Test:** Does the page read cleanly through proportion, alignment, and monochrome contrast without relying on color tricks?
2. **The Box Purge:** Can any border, card background, or badge be removed while making the hierarchy sharper?
3. **The Copy Scan:** Zero banned AI buzzwords, zero emojis in UI chrome, every claim concrete and grounded.
4. **The Craft Check:** Are `1rem = 10px`, `-webkit-font-smoothing: antialiased`, `JetBrains Mono` `"zero" 1`, hairlines (`0.15`), and button dot hover transitions intact?
